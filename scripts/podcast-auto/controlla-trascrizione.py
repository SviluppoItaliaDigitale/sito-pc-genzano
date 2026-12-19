#!/usr/bin/env python3
"""controlla-trascrizione.py — Primo filtro automatico su una puntata trascritta.

Blocca subito gli errori già visti nelle puntate scartate del 15/11/2026 (rischio
sismico): numeri e numeri di telefono che le fonti non contengono, riferimenti al
lavoro sulle fonti («i documenti», «i manuali»), parole assolute o intensificazioni.
Non sostituisce il controllo frase per frase (README, passo 5): lo precede.
Uso: controlla-trascrizione.py ID   → esce con 1 se trova anche un solo problema.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

LAVORO = Path.home() / "podcast-lavoro"

# Parole che non devono mai comparire (processo, strumenti, intensificazioni).
VIETATE = [
    r"\bdocument[io]\b", r"\bmanual[ei]\b", r"\blinee guida\b", r"\bfont[ei]\b",
    r"\bnotebook", r"intelligenza artificiale", r"\bgarantit", r"in assoluto",
    r"per nessun motivo", r"caratteri cubitali", r"\bmateriali che\b",
    r"esplorazione profonda", r"\bdeep dive\b", r"\bpodcast generat",
    # Intensificazioni trovate nelle puntate scartate (17-18/11/2026).
    r"\bfondamental", r"\bimportantissim", r"\bpochissim", r"alla lettera", r"\baffatto\b", r"\bdrasticament",
    # Istruzioni lette ad alta voce (18/11/2026).
    r"si pronuncia", r"regole obbligatorie", r"le istruzioni",
]
# Parole assolute: ammesse solo se presenti anche nelle fonti.
ASSOLUTE = [r"\bsempre\b", r"\bmai\b", r"\bcertamente\b", r"\binevitabilmente\b", r"\bsalvavit"]
# Numeri in lettere e unità per il controllo delle quantità (04/12/2026).
NUMERI = {"due": 2, "tre": 3, "quattro": 4, "cinque": 5, "sei": 6, "sette": 7, "otto": 8,
          "nove": 9, "dieci": 10, "dodici": 12, "quindici": 15, "venti": 20, "trenta": 30}
UNITA = (r"giorni|litri|ore|minuti|settimane|mesi|anni|metri|centimetri|chilometri|"
         r"gradi|persone|volte")


def norm(s: str) -> str:
    return re.sub(r"\s+", " ", s.lower())


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    cartella = LAVORO / sys.argv[1]
    testo = norm((cartella / "trascrizione-grezza.txt").read_text(encoding="utf-8"))
    fonte = norm((cartella / "fonte.md").read_text(encoding="utf-8"))
    cifre_fonte = re.sub(r"[ .\-/]", "", fonte)
    problemi: list[str] = []

    def contesto(m: re.Match) -> str:
        return testo[max(0, m.start() - 60):m.end() + 60]

    for pat in VIETATE:
        for m in re.finditer(pat, testo):
            # I documenti e l'apriscatole del kit di emergenza sono consigli, non il
            # lavoro sulle fonti: «copie dei documenti», «documenti di identità»,
            # «documenti e vestiti», «apriscatole manuale» (18/11/2026).
            if "document" in pat and (
                re.search(r"cop(ia|ie) de(i|gli) $", testo[max(0, m.start() - 12):m.start()])
                or re.match(r"[ ,]*(d'|di |e (dei |i |le )?)?(identit|tessere|contant|vestit|carta|denaro|soldi)",
                            testo[m.end():m.end() + 30])):
                continue
            # «Segui solo fonti ufficiali» è un consiglio delle pagine, non il processo.
            if "font" in pat and testo[m.end():m.end() + 10].startswith(" ufficial"):
                continue
            # «Una fonte di calore alternativa» è un consiglio delle pagine su neve e
            # gelo, ammesso solo se la frase sta anche nelle pagine (25/11/2026).
            if "font" in pat and testo[m.end():m.end() + 10].startswith(" di calore") and "di calore" in fonte:
                continue
            # Anche le storpiature del riconoscimento vocale («priscatola», «prescatola»,
            # 04/12/2026) se la pagina dice «apriscatole manuale».
            if "manual" in pat and re.search(r"scatol[ae] $", testo[max(0, m.start() - 12):m.start()]) \
                    and "apriscatole manuale" in fonte:
                continue
            # «Come dicono le istruzioni del produttore» (rilevatore di monossido) è un
            # consiglio delle pagine, non le istruzioni lette ad alta voce: ammesso solo
            # se la frase sta anche nelle pagine (19/12/2026).
            if "istruzioni" in pat and testo[m.end():m.end() + 15].startswith(" del produttore") \
                    and "istruzioni del produttore" in fonte:
                continue
            problemi.append(f"parola vietata «{m.group(0)}»: …{contesto(m)}…")
    for pat in ASSOLUTE:
        n_t, n_f = len(re.findall(pat, testo)), len(re.findall(pat, fonte))
        if n_t and not n_f:
            for m in re.finditer(pat, testo):
                problemi.append(f"parola assoluta assente dalle fonti «{m.group(0)}»: …{contesto(m)}…")
    # Numeri: ogni numero di due o più cifre (anche spezzato da trattini o spazi,
    # come i telefoni) deve comparire nelle fonti. Il 112 è sempre ammesso.
    for m in re.finditer(r"\d[\d .\-]*\d", testo):
        num = re.sub(r"[ .\-]", "", m.group(0))
        if re.fullmatch(r"(112)+", num) or num in cifre_fonte:
            continue
        problemi.append(f"numero assente dalle fonti «{m.group(0).strip()}»: …{contesto(m)}…")
    # Quantità con numero in lettere o di una cifra («sette giorni», «7 giorni»):
    # la stessa quantità, in cifre o in lettere, deve stare nelle fonti. Nato dal
    # kit di emergenza del 04/12/2026 («farmaci per almeno sette giorni», la pagina
    # dice «per alcuni giorni»), che il controllo dei soli numeri a due cifre non vedeva.
    for m in re.finditer(r"\b(" + "|".join(NUMERI) + r"|\d)\s+(" + UNITA + r")\b", testo):
        n, unita = m.group(1), m.group(2)
        cifra = n if n.isdigit() else str(NUMERI[n])
        parola = n if not n.isdigit() else next((k for k, v in NUMERI.items() if str(v) == n), n)
        if re.search(rf"\b({cifra}|{parola})\s+{unita}\b", fonte):
            continue
        problemi.append(f"quantità assente dalle fonti «{m.group(0)}»: …{contesto(m)}…")

    if problemi:
        print(f"{len(problemi)} problemi nella trascrizione di {sys.argv[1]}:")
        for p in problemi:
            print(" -", p)
        return 1
    print(f"Nessun problema automatico in {sys.argv[1]}: ora il controllo frase per frase.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
