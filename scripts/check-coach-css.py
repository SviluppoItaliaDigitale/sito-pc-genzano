#!/usr/bin/env python3
"""
Controlla che ogni pagina statica che carica coach.js (i «Consigli per giocare») carichi anche
coach.css: senza il foglio di stile il pannello compare in fondo alla pagina come testo nudo.
Nato il 17/12/2026, dopo Fuga dal terremoto e Brigata anti-incendio pubblicati senza coach.css.
Uso: python3 scripts/check-coach-css.py   (esce 1 se una pagina non lo carica)
"""
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parent.parent
mancanti = [str(p.relative_to(RADICE)) for p in sorted((RADICE / "static").rglob("*.html"))
            if "coach.js" in (t := p.read_text(encoding="utf-8", errors="ignore")) and "coach.css" not in t]
for m in mancanti:
    print(f"❌ {m}: carica coach.js ma non /giochi/assets/css/coach.css")
print("✅ coach.css presente in tutte le pagine con coach.js" if not mancanti else f"{len(mancanti)} pagine da correggere")
sys.exit(1 if mancanti else 0)
