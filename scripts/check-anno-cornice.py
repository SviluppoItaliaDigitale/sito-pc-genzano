#!/usr/bin/env python3
"""L'anno inciso nella cornice delle immagini degli articoli è quello della data di pubblicazione?

Richiesta di Alessandro del 30/12/2026: «Accertati che l'anno 2026 cambi in 2027», «Nelle grafiche», «Anche il
microtesto». Legge l'anno dai bordi dell'immagine (anno_inciso in scripts/microtesto_cornice.py) e lo confronta con la
data dell'articolo, ora di Roma. Guarda solo gli articoli dal 2027 in poi: quelli del 2026 e di prima sono archivio e
non si rifanno.

  python3 scripts/check-anno-cornice.py --da-git origin/main   # articoli e immagini toccati dal ramo (sulle PR)
  python3 scripts/check-anno-cornice.py --tutte                # tutti gli articoli e il materiale social dal 2027
  python3 scripts/check-anno-cornice.py content/comunicazioni/2027-01-02-….md

Uscita 1 se un anno è sbagliato o non si legge. Si ripara con:
  python3 scripts/genera-cover.py --force content/comunicazioni/<articolo>.md"""
import argparse
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from anno_grafica import anno  # noqa: E402
from microtesto_cornice import anno_inciso  # noqa: E402

RADICE = Path(__file__).resolve().parent.parent
ARTICOLI = RADICE / "content" / "comunicazioni"
DAL = 2027   # primo anno controllato

_PRIMA = "copertina fatta prima della cornice di microtesto: non porta nessun anno"
# Immagini che restano come sono, con il motivo. Una riga in più solo per una grafica già pubblicata o storica.
ECCEZIONI = {
    "static/images/2027-01-12-haiti-2010-cooperazione-internazionale-emergenza.webp": _PRIMA,
    "static/images/2027-01-13-avezzano-1915-terremoto-marsica.webp": _PRIMA,
    "static/images/2027-01-14-belice-1968-terremoto-ricostruzione-lunga.webp": _PRIMA,
    "static/images/2027-01-18-rigopiano-2017-allerta-neve-valanga.webp": _PRIMA,
    "static/images/2027-02-06-turchia-siria-2023-terremoto-cooperazione-italiana.webp": _PRIMA,
    "static/images/2027-02-24-protezione-civile-fiction-tv-ambra-angiolini.webp": _PRIMA,
}


def campo(testata: str, nome: str) -> str:
    m = re.search(rf"^{nome}:[ \t]*(.*?)[ \t]*$", testata, re.M)
    return re.sub(r"\s+#.*$", "", m[1]).strip("\"'") if m else ""


def copertina(articolo: Path) -> tuple[Path, int] | None:
    """(immagine, anno atteso) di un articolo dal 2027, None per gli altri."""
    m = re.match(r"---\n(.*?)\n---", articolo.read_text(encoding="utf-8"), re.S)
    if not m or not campo(m[1], "date"):
        return None
    atteso = anno(campo(m[1], "date"))
    immagine = campo(m[1], "image")
    if atteso < DAL or not immagine.startswith("/images/"):
        return None
    return RADICE / "static" / immagine.lstrip("/"), atteso


def materiale_social() -> list[tuple[Path, int]]:
    return [(f, int(f.parent.name[:4])) for f in sorted((RADICE / "social-bozze").glob("20*/*/20*/*.jpg"))
            if int(f.parent.name[:4]) >= DAL]


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("articoli", nargs="*", type=Path)
    ap.add_argument("--da-git", metavar="BASE", help="solo articoli e immagini cambiati rispetto a BASE")
    ap.add_argument("--tutte", action="store_true")
    a = ap.parse_args()
    if not (a.articoli or a.da_git or a.tutte):
        ap.error("indica un articolo, --da-git BASE o --tutte")

    toccati = None
    if a.articoli:
        scelti = a.articoli
    else:
        scelti = sorted(ARTICOLI.glob("*.md"))
        if a.da_git:
            r = subprocess.run(["git", "diff", "--name-only", "-z", "--diff-filter=d", f"{a.da_git}...HEAD"],
                               cwd=RADICE, capture_output=True, text=True, check=True)
            toccati = set(r.stdout.split("\0"))

    def nome(f: Path) -> str:
        return f.resolve().relative_to(RADICE).as_posix()

    da_vedere: dict[tuple[Path, int], None] = {}
    problemi = []
    for f in scelti:
        try:
            c = copertina(f)
        except ValueError as e:
            problemi.append(f"{f}: data scritta male ({e})")
            continue
        if c and (toccati is None or nome(f) in toccati or nome(c[0]) in toccati):
            da_vedere[c] = None
    if not a.articoli:
        da_vedere.update({c: None for c in materiale_social() if toccati is None or nome(c[0]) in toccati})

    giuste = saltate = 0
    for immagine, atteso in da_vedere:
        n = nome(immagine)
        if n in ECCEZIONI:
            saltate += 1
            print(f"eccezione: {n} ({ECCEZIONI[n]})")
        elif not immagine.is_file():
            problemi.append(f"{n}: il file non c'è")
        else:
            letto, forza, distacco = anno_inciso(Image.open(immagine))
            if letto == atteso:
                giuste += 1
            elif letto:
                problemi.append(f"{n}: nella cornice c'è {letto}, l'articolo esce nel {atteso}")
            else:
                problemi.append(f"{n}: nella cornice non si legge l'anno {atteso} "
                                f"(cornice {forza:.2f}, cifre {distacco:.2f})")
    for p in problemi:
        print(f"::error::{p}")
    if problemi:
        print("Per una copertina: python3 scripts/genera-cover.py --force content/comunicazioni/<articolo>.md")
    print(f"Anno nella cornice: {len(da_vedere)} immagini, {giuste} giuste, {saltate} eccezioni, {len(problemi)} problemi")
    return 1 if problemi else 0


if __name__ == "__main__":
    sys.exit(main())
