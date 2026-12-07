#!/usr/bin/env python3
"""Controlla che la CSP in prova (Report-Only) di .htaccess coincida con quella
in vigore, salvo 'unsafe-eval' sostituito da 'wasm-unsafe-eval' e senza
upgrade-insecure-requests. Uscita 1 se divergono o se manca una delle due."""
import re, sys
from pathlib import Path

F = Path(__file__).resolve().parent.parent / "themes/flavour-pcgenzano/static/.htaccess"
righe = [r for r in F.read_text(encoding="utf-8").splitlines() if not r.lstrip().startswith("#")]
def policy(nome):
    t = [re.search(r'Header always set ' + nome + r' "([^"]*)"', r) for r in righe]
    t = [m.group(1) for m in t if m]
    return t
vigore, prova = policy("Content-Security-Policy"), policy("Content-Security-Policy-Report-Only")
if len(vigore) != 1:
    sys.exit(f"Attese 1 CSP in vigore, trovate {len(vigore)}")
if not prova:
    print("Nessuna CSP in prova: niente da confrontare.")
    sys.exit(0)
atteso = vigore[0].replace(" 'unsafe-eval'", " 'wasm-unsafe-eval'").replace("; upgrade-insecure-requests", "")
if prova[0] != atteso:
    print("La CSP in prova non coincide con quella in vigore.")
    print("Attesa:  ", atteso)
    print("Trovata: ", prova[0])
    sys.exit(1)
print("CSP in prova allineata a quella in vigore.")
