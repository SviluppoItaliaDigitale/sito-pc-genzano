#!/usr/bin/env python3
"""Le dimensioni scritte in data/risorse_pronte.yaml devono corrispondere ai file veri.

Nasce il 02/01/2027: due video sostituiti con versioni quattro volte più pesanti
mostravano ancora il peso vecchio nella pagina Risorse pronte. Tolleranza 12%,
perché il catalogo usa sia i megabyte decimali sia quelli binari.
Uso: python3 scripts/check-dimensioni-risorse.py   (uscita 1 se qualcosa non torna)
"""
import re
import sys
from pathlib import Path

import yaml

RADICE = Path(__file__).resolve().parent.parent
UNITA = {"KB": 1e3, "MB": 1e6, "GB": 1e9}


def voci(nodo):
    """Ogni dizionario, a qualunque livello, che ha insieme un file e una dimensione."""
    if isinstance(nodo, dict):
        if nodo.get("dimensione"):
            yield nodo
        for v in nodo.values():
            yield from voci(v)
    elif isinstance(nodo, list):
        for v in nodo:
            yield from voci(v)


errori, viste = [], 0
for v in voci(yaml.safe_load((RADICE / "data/risorse_pronte.yaml").read_text(encoding="utf-8"))):
    percorso = next((x for x in v.values() if isinstance(x, str) and re.match(r"/[^/].*\.\w+$", x)), None)
    m = re.match(r"([\d.,]+) ?(KB|MB|GB)", str(v["dimensione"]))
    if not percorso or not m:
        continue
    viste += 1
    file = RADICE / "static" / percorso.lstrip("/")
    if not file.exists():
        errori.append(f"{percorso}: il file non c'è")
        continue
    vera = file.stat().st_size
    detta = float(m.group(1).replace(",", ".")) * UNITA[m.group(2)]
    if abs(vera - detta) > vera * 0.12:
        errori.append(f"{percorso}: il catalogo dice {v['dimensione']}, il file pesa {vera / 1e6:.1f} MB")

if not viste:
    errori.append("nessuna dimensione letta: lo schema del catalogo è cambiato")
print("\n".join(errori) if errori else f"Dimensioni del catalogo a posto: {viste} file controllati.")
sys.exit(1 if errori else 0)
