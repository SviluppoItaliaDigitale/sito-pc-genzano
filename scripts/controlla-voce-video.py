#!/usr/bin/env python3
"""Riascolta la voce di un video del sito e la confronta parola per parola con i suoi sottotitoli (.vtt).

Nasce il 30/11/2026: cinque video 3D erano usciti con parole storpiate dalla voce sintetica («COC» letto
«ci-o-ci», «radiomatori», «compatente», «stuffe», «semplicine», «vità») e nessun controllo li aveva sentiti.
Va eseguito su ogni video nuovo o rifatto PRIMA della pubblicazione e prima di programmarlo sui social.

Uso (venv con faster-whisper, numpy, num2words, transformers, torch, fuori dal repository; espeak-ng da apt):
  python3 scripts/controlla-voce-video.py static/video/NOME.mp4 [altri.mp4] [--soglia 0.9] [--testi voce.txt]

Due controlli per frase:
- PAROLE: il riconoscitore vocale (faster-whisper) confrontato con il sottotitolo. Da solo non basta: il
  riconoscitore «corregge» ciò che sente e scrive «pile» anche quando la voce dice «paile» (30/11/2026).
- FONEMI: un riconoscitore di suoni (wav2vec2 xlsr-53 espeak) confrontato con la pronuncia italiana attesa
  (espeak-ng, dal testo della voce se c'è --testi, altrimenti dal sottotitolo). Segnala i suoni in più o
  diversi parola per parola; e/ɛ, o/ɔ, s/z e le doppie non si distinguono e non contano.
Il .vtt è quello con lo stesso nome (senza -16x9). Esce 1 se una frase è sotto soglia o contiene parole
che non sono nel sottotitolo: le righe segnalate vanno riascoltate e, se sbagliate, rifatte dopo il controllo
sul DiPI (agente controllo-pronuncia). Il riconoscitore può sbagliare anche lui: decide l'ascolto.
"""
import sys, re, difflib, unicodedata, subprocess, argparse
from pathlib import Path


def norm(s):
    from num2words import num2words
    s = s.lower().replace("’", "'")
    s = s.replace("protezionecivilegenzano.it", "protezione civile genzano punto it").replace(".it", " punto it")
    s = re.sub(r"\b500ª", "cinquecentesima", s)
    s = re.sub(r"\b(\d)[\s\-,]+(\d)[\s\-,]+(\d)\b",
               lambda m: " ".join(num2words(int(x), lang="it") for x in m.groups()), s)
    s = re.sub(r"\b112\b", "uno uno due", s)
    s = re.sub(r"\bil uno uno due", "l uno uno due", s)  # «il 112» si legge «l'uno, uno, due»
    s = re.sub(r"\d+", lambda m: num2words(int(m.group()), lang="it"), s)
    s = "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")
    s = re.sub(r"[^a-z' ]", " ", s).replace("'", " ")
    rep = {"sms": ["esse", "emme", "esse"], "coq": ["coc"], "kok": ["coc"], "cok": ["coc"]}
    out = []
    for x in s.split():
        out += rep.get(x, [x])
    return out


CLASSI = [("eɛ", "E"), ("oɔ", "O"), ("sz", "S"), ("nŋm", "N"), ("ij", "I"), ("uw", "U"), ("rɾ", "R"), ("ɡg", "G")]


def fonemi_puliti(p):
    p = p.replace("ˈ", "").replace("ˌ", "").replace("ː", "").replace("ɪ", "i").replace("ʊ", "u").replace("ɑ", "a")
    p = p.replace("tʃ", "ʧ").replace("dʒ", "ʤ").replace("ts", "ʦ").replace("dz", "ʣ").replace(" ", "")
    out = []
    for c in p:
        if not c.strip() or c in "-_.,'":
            continue
        for gruppo, k in CLASSI:
            if c in gruppo:
                c = k
                break
        if out and out[-1] == c:
            continue
        if c == "S" and out and out[-1] in "dt":  # «d»+«z» e «t»+«s» sono la z sonora e sorda
            out[-1] = "ʣ" if out[-1] == "d" else "ʦ"
            continue
        out.append(c)
    return out


def fonemi_attesi(testo):
    """Fonemi attesi parola per parola: (fonemi, indice della parola di ciascuno, parole)."""
    testo = re.sub(r"\b112\b", "uno uno due", testo)
    parole = re.findall(r"[^\W\d_]+|\d+", testo.replace("'", " "))
    fon, chi = [], []
    for i, w in enumerate(parole):
        o = subprocess.run(["espeak-ng", "-v", "it", "-q", "--ipa", w], capture_output=True, text=True).stdout
        f = fonemi_puliti(o)
        if fon and f and fon[-1] == f[0]:
            f = f[1:]
        fon += f
        chi += [i] * len(f)
    return fon, chi, parole


def confronta_fonemi(testo, sentiti):
    exp, chi, parole = fonemi_attesi(testo)
    sm = difflib.SequenceMatcher(None, exp, sentiti, autojunk=False)
    problemi = []
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            continue
        if op == "insert":
            w = parole[chi[i1 - 1]] if i1 > 0 else parole[0]
        else:
            w = parole[chi[i1]]
        if op == "delete" and i2 - i1 == 1 and (i1 == 0 or i2 >= len(chi) or chi[i1 - 1] != chi[i1] or chi[i2] != chi[i1]):
            continue  # un suono perso al confine fra due parole è quasi sempre una fusione; dentro la parola no («radiomatori»)
        problemi.append(f"{w}: {''.join(exp[i1:i2]) or '∅'}→{''.join(sentiti[j1:j2]) or '∅'}")
    return sm.ratio(), problemi


def cues(vtt):
    t = vtt.read_text(encoding="utf-8")
    r = []
    for m in re.finditer(r"(\d+):(\d+):([\d.]+) --> (\d+):(\d+):([\d.]+)\n(.+?)(?:\n\n|\Z)", t, re.S):
        g = m.groups()
        a = int(g[0]) * 3600 + int(g[1]) * 60 + float(g[2])
        b = int(g[3]) * 3600 + int(g[4]) * 60 + float(g[5])
        r.append((a, b, g[6].strip()))
    return r


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video", nargs="+")
    ap.add_argument("--soglia", type=float, default=0.9)
    ap.add_argument("--testi", help="testo letto dalla voce, una riga per frase (motion/voce/NOME/testi.txt)")
    a = ap.parse_args()
    import numpy as np
    from faster_whisper import WhisperModel
    m = WhisperModel("medium", device="cpu", compute_type="int8")
    import torch
    from transformers import AutoProcessor, AutoModelForCTC
    pf = AutoProcessor.from_pretrained("facebook/wav2vec2-xlsr-53-espeak-cv-ft")
    mf = AutoModelForCTC.from_pretrained("facebook/wav2vec2-xlsr-53-espeak-cv-ft").eval()

    def ipa(pezzo):
        with torch.no_grad():
            ids = mf(pf(pezzo, sampling_rate=16000, return_tensors="pt").input_values).logits.argmax(-1)
        return fonemi_puliti(pf.batch_decode(ids)[0])
    errori = 0
    for v in map(Path, a.video):
        vtt = Path(re.sub(r"-16x9$", "", str(v.with_suffix(""))) + ".vtt")
        pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(v), "-vn", "-ac", "1", "-ar", "16000", "-f", "s16le", "-"],
                             capture_output=True, check=True).stdout
        audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
        print(f"== {v.name}")
        cs = cues(vtt)
        voce = Path(a.testi).read_text(encoding="utf-8").strip().splitlines() if a.testi and len(a.video) == 1 else None
        for i, (t0, t1, testo) in enumerate(cs):
            # ogni frase si trascrive da sola, dal suo inizio a quello della seguente: sul file intero
            # il riconoscitore salta parole e sposta i confini
            fine = cs[i + 1][0] - 0.1 if i + 1 < len(cs) else len(audio) / 16000
            pezzo = audio[int(max(0, t0 - 0.3) * 16000):int(fine * 16000)]
            segs, _ = m.transcribe(pezzo, language="it", beam_size=5, word_timestamps=True)
            sentite = [w for s in segs for w in s.words]
            exp, hyp = norm(testo), norm(" ".join(w.word for w in sentite))
            sm = difflib.SequenceMatcher(None, exp, hyp, autojunk=False)
            diff = [(exp[i1:i2], hyp[j1:j2]) for op, i1, i2, j1, j2 in sm.get_opcodes() if op != "equal"]
            fr, fp = confronta_fonemi(voce[i] if voce else testo, ipa(pezzo))
            ok = sm.ratio() >= a.soglia and not diff and not fp
            if not ok:
                errori += 1
            print(f"{'OK ' if ok else 'DA RIASCOLTARE'} {t0:6.2f} parole {sm.ratio():.2f} fonemi {fr:.2f} | {testo}"
                  + ("" if not (diff or sm.ratio() < a.soglia) else f"\n      sentito: {' '.join(w.word.strip() for w in sentite)}\n      differenze: {diff}")
                  + ("" if not fp else f"\n      fonemi: {'; '.join(fp)}"))
    sys.exit(1 if errori else 0)


if __name__ == "__main__":
    main()
