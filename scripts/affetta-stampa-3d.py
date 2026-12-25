#!/usr/bin/env python3
"""Prepara i file di /stampa-3d/ con un programma di stampa vero (PrusaSlicer), come per stamparli.

  python3 scripts/affetta-stampa-3d.py [ID ...]    senza ID: tutti gli oggetti (primo e ultimo nominativo, più gli altri pezzi)
  … --da-git origin/main                           in più, ogni STL aggiunto o cambiato rispetto a quel ramo

Esce con 1 se un file non si prepara o se il programma avvisa di un problema non previsto in «NOTI».
Il bordo di adesione («brim») è quello dichiarato in data/stampa_3d.yaml (bordo_adesione): se manca e serve,
il programma lo dice («Low bed adhesion») e il controllo diventa rosso. Non sostituisce una stampa di prova.
"""
import re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import yaml

RADICE = Path(__file__).resolve().parents[1]
DATI = yaml.safe_load((RADICE / "data/stampa_3d.yaml").read_text(encoding="utf-8"))
AVVISI = re.compile(r"low bed adhesion|loose extrusions|floating object part|floating bridge anchors|long bridging extrusions|"
                    r"collapsing|exceeds|empty layer|outside of the print", re.I)
# Avvisi guardati a uno a uno il 24/12/2026: ponti che il disegno prevede. Ogni altro avviso è un errore.
NOTI = {
    "long bridging extrusions": re.compile(r"^(cover-iphone-|vassoio|portablocco-)"),   # tasche dei tasti profonde 0,55 mm; canali a T, bordi di 1,35 mm
    "floating bridge anchors": re.compile(r"^capsula-vite/tappo"),                        # inizio del filetto
    # il perno della cerniera poggia da solo (3,4 mm) finché non incontra l'anello, a 3,7 mm. Lo stesso avviso esce sulla clip
    # già stampata da altri da cui viene il gioco (perno da 2,8 mm). Niente bordo di adesione: salderebbe i bracci (25/12/2026)
    "low bed adhesion": re.compile(r"^clip-sacchetti/"),
}


def prova(voce):
    o, f = voce
    nome = f"{o['id']}/{f.name}"
    with tempfile.TemporaryDirectory() as t:
        g = Path(t) / "p.gcode"
        r = subprocess.run(["prusa-slicer", "-g", "--nozzle-diameter", "0.4", "--layer-height", "0.2", "--first-layer-height", "0.2",
                            "--fill-pattern", "rectilinear", "--fill-density", "100%", "--perimeters", "3", "--skirts", "0",
                            "--brim-width", str(o.get("bordo_adesione", 0)), "--bed-shape", "0x0,270x0,270x270,0x270",
                            "--max-print-height", "250", "--center", "135,135", "--gcode-flavor", "marlin2",
                            "-o", str(g), str(f)], capture_output=True, text=True, timeout=600)
        testo = r.stdout + r.stderr
        if not g.exists():
            return f"{nome}: non si prepara: {testo.strip()[-200:]}"
    male = {a.lower() for a in AVVISI.findall(testo)}
    male = {a for a in male if not (a in NOTI and NOTI[a].search(nome))}
    return f"{nome}: {', '.join(sorted(male))}" if male else None


def main():
    nom, scelti, lavori, cambiati = DATI["nominativi"], sys.argv[1:], [], []
    if "--da-git" in scelti:
        i = scelti.index("--da-git")
        base = scelti[i + 1]
        del scelti[i:i + 2]
        r = subprocess.run(["git", "-C", str(RADICE), "diff", "--name-only", "--diff-filter=d", base, "--", "static/stampa-3d/*.stl"],
                           capture_output=True, text=True, check=True)
        cambiati = [Path(x) for x in r.stdout.split()]
    for o in DATI["oggetti"]:
        if scelti and o["id"] not in scelti:
            continue
        file = [f"alfa-{n:03d}.stl" for n in (nom["primo"], nom["ultimo"])]
        file += [p["file"] for p in ([o["secondo_pezzo"]] if o.get("secondo_pezzo") else []) + (o.get("altri_pezzi") or [])]
        # il bordo dei pezzi in più vale solo per quello che ne ha bisogno, ma non toglie nulla agli altri
        montato = ((o.get("anteprima") or {}).get("insieme") or {}).get("file")      # solo per la vista: non si stampa
        file += [c.name for c in cambiati if c.parent.name == o["id"] and c.name not in file and not ("montato" in c.name and c.name == montato)]
        lavori += [(o, RADICE / "static/stampa-3d" / o["id"] / f) for f in file]
    with ThreadPoolExecutor(4) as ex:
        errori = [e for e in ex.map(prova, lavori) if e]
    print("\n".join("❌ " + e for e in errori) or f"✅ {len(lavori)} file preparati con PrusaSlicer senza avvisi nuovi")
    return 1 if errori or not lavori else 0


if __name__ == "__main__":
    sys.exit(main())
