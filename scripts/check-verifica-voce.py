#!/usr/bin/env python3
"""Blocca una pull request che aggiunge o cambia un video con voce senza la revisione della pronuncia.

Nasce il 30/11/2026: cinque video 3D sono usciti con pronunce sbagliate («pile» detto «paile», «sensa»,
«punto» letto alla fine delle frasi) senza che l'agente controllo-pronuncia li avesse rivisti.

Per ogni file static/video/AAAA-MM-GG-NOME-video[-3d][-16x9].mp4 cambiato rispetto a BASE serve
motion/voce/NOME[-3d]/verifica-voce.md con:
  - la riga «APPROVATO PRONUNCIA» scritta dopo la revisione dell'agente controllo-pronuncia;
  - la riga «sha256 <impronta> <nome del file>» per ESATTAMENTE quel file (l'approvazione vale per un
    file solo: se l'audio cambia, l'impronta non torna più e la revisione va rifatta);
  - l'esito di scripts/controlla-voce-video.py (parole e fonemi) su quel file.
Uso: python3 scripts/check-verifica-voce.py --da-git origin/main   (solo libreria standard)
"""
import argparse, hashlib, re, subprocess, sys
from pathlib import Path

NOME = re.compile(r"^static/video/\d{4}-\d{2}-\d{2}-(?P<n>.+?)-video(?P<d>-3d)?(?:-16x9)?\.mp4$")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--da-git", required=True)
    a = ap.parse_args()
    out = subprocess.run(["git", "diff", "--name-only", "--diff-filter=AM", f"{a.da_git}...HEAD", "--", "static/video/"],
                         capture_output=True, text=True, check=True).stdout.split()
    errori = []
    for f in out:
        m = NOME.match(f)
        if not m:
            continue
        cartella = Path("motion/voce") / (m["n"] + (m["d"] or ""))
        ver = cartella / "verifica-voce.md"
        impronta = hashlib.sha256(Path(f).read_bytes()).hexdigest()
        if not ver.exists():
            errori.append(f"{f}: manca {ver} (revisione dell'agente controllo-pronuncia)")
            continue
        t = ver.read_text(encoding="utf-8")
        if "APPROVATO PRONUNCIA" not in t:
            errori.append(f"{f}: {ver} non contiene «APPROVATO PRONUNCIA»")
        if f"sha256 {impronta} {Path(f).name}" not in t:
            errori.append(f"{f}: {ver} non approva questo file (sha256 {impronta}): audio cambiato dopo la revisione")
        if "controlla-voce-video" not in t:
            errori.append(f"{f}: {ver} non riporta l'esito di scripts/controlla-voce-video.py")
    for e in errori:
        print(f"::error::{e}")
    if errori:
        sys.exit(1)
    print("Revisione della voce presente per tutti i video cambiati.")


if __name__ == "__main__":
    main()
