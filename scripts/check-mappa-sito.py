#!/usr/bin/env python3
"""Controllo della mappa del sito costruita (public/mappa-sito/index.html).

Dal 07/12/2026 la mappa la compone lo shortcode mappa-sito a ogni build.
Questo controllo verifica sulla build che: ogni pagina della sitemap compaia
nella mappa (salvo articoli di comunicazioni/, puntate del podcast e file
JSON, che hanno archivio e feed propri); ogni collegamento della mappa porti
a un file della build; nessuna pagina compaia due volte. Gira in
validate-pr.yml, bloccante.

Uso:
    python3 scripts/check-mappa-sito.py --public public
Exit code: 0 se tutto è a posto, 1 se c'è almeno un errore.
"""
import argparse
import collections
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

ESCLUSI = (
    re.compile(r"^/$"),                  # home: è il punto di partenza
    re.compile(r"^/mappa-sito/$"),       # la mappa stessa
    re.compile(r"^/comunicazioni/.+"),   # articoli: archivio e feed
    re.compile(r"^/podcast/.+"),         # puntate: pagina /podcast/
    re.compile(r"\.json$"),
)


def norm(url, base):
    url = url.split("#", 1)[0].split("?", 1)[0]
    if base and url.startswith(base + "/"):
        url = url[len(base):]
    return url or "/"


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--public", type=Path, required=True, help="cartella della build Hugo")
    args = parser.parse_args()

    pagina = args.public / "mappa-sito" / "index.html"
    sitemap = args.public / "sitemap.xml"
    errori = []
    if not pagina.exists() or not sitemap.exists():
        print(f"❌ Manca {pagina if not pagina.exists() else sitemap}: costruisci il sito prima del controllo.")
        return 1

    testo = pagina.read_text(encoding="utf-8")
    inizio = re.search(r'class="?mappa-sito"?[ >]', testo)
    fine = testo.find("Questa mappa si compone da sola")
    if not inizio or fine < 0:
        print("❌ La pagina della mappa non contiene il blocco generato dallo shortcode mappa-sito.")
        return 1
    blocco = testo[inizio.start():fine]
    hrefs = [h for h in re.findall(r'href="?(/[^"\s>]*)', blocco) if not h.startswith("//")]

    # La build per GitHub Pages mette la sottocartella davanti a ogni indirizzo.
    prefissi = collections.Counter(h.split("/")[1] for h in hrefs if h.count("/") > 1)
    base = ""
    if prefissi:
        primo, quante = prefissi.most_common(1)[0]
        if quante == len(hrefs) and not (args.public / primo).exists():
            base = "/" + primo

    collegamenti = [norm(h, base) for h in hrefs]
    for url, volte in collections.Counter(collegamenti).items():
        if volte > 1:
            errori.append(f"la pagina {url} compare {volte} volte nella mappa")

    for url in sorted(set(collegamenti)):
        file = args.public / url.lstrip("/")
        if url.endswith("/"):
            file = file / "index.html"
        if not file.exists():
            errori.append(f"il collegamento {url} porta a una pagina che non esiste")

    presenti = set(collegamenti)
    locs = re.findall(r"<loc>([^<]+)</loc>", sitemap.read_text(encoding="utf-8"))
    for loc in locs:
        url = norm(urlparse(loc).path, base)
        if any(r.search(url) for r in ESCLUSI):
            continue
        if url not in presenti:
            errori.append(f"la pagina {url} è nella sitemap ma non nella mappa del sito")

    if errori:
        print(f"❌ {len(errori)} problemi nella mappa del sito:")
        for e in errori:
            print("  -", e)
        print("\nLa mappa la compone themes/flavour-pcgenzano/layouts/shortcodes/mappa-sito.html: "
              "una pagina che deve restarne fuori ha mappa_sito: false nel frontmatter.")
        return 1
    print(f"✅ Mappa del sito: {len(presenti)} pagine, nessun doppione, nessun collegamento rotto, "
          f"tutte le {len(locs)} voci della sitemap coperte (salvo articoli, puntate e JSON).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
