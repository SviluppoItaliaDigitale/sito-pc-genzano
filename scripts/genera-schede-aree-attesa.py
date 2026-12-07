#!/usr/bin/env python3
"""Mappe e codici QR delle schede stampabili delle aree di attesa.

Per ogni area di attesa (tipo AA) di data/aree_emergenza.yaml scrive:
  static/aree-attesa/mappe/<id>.png  mappa della zona (tessere OpenStreetMap,
                                     zoom 17) con il punto dell'area segnato
  static/aree-attesa/qr/<id>.svg     codice QR verso la scheda online
                                     (/aree-attesa/schede/#<id minuscolo>)
Le schede le compone lo shortcode schede-aree-attesa dagli stessi dati.

Le tessere si scaricano una volta sola, con un User-Agent che dichiara il sito,
come chiede la politica d'uso delle tessere di OpenStreetMap; la mappa porta
l'attribuzione «© OpenStreetMap contributors» (dati ODbL).

Uso:
  python3 scripts/genera-schede-aree-attesa.py          # solo i file mancanti
  python3 scripts/genera-schede-aree-attesa.py --force  # rifà tutto (dopo un
                                                        # cambio di coordinate)
  python3 scripts/genera-schede-aree-attesa.py --check  # esce con 1 se manca
                                                        # un file
Dipendenze: pip install pyyaml pillow segno
"""
from __future__ import annotations

import argparse
import io
import math
import sys
import time
import urllib.request
from pathlib import Path

import yaml
from PIL import Image, ImageDraw, ImageFont

RADICE = Path(__file__).resolve().parent.parent
DATI = RADICE / "data" / "aree_emergenza.yaml"
DIR_MAPPE = RADICE / "static" / "aree-attesa" / "mappe"
DIR_QR = RADICE / "static" / "aree-attesa" / "qr"
FONT = RADICE / "static/vendor/bootstrap-italia/fonts/Titillium_Web/titillium-web-v10-latin-ext_latin-700.ttf"
FONT_REG = RADICE / "static/vendor/bootstrap-italia/fonts/Titillium_Web/titillium-web-v10-latin-ext_latin-regular.ttf"
SITO = "https://www.protezionecivilegenzano.it"
TESSERE = "https://tile.openstreetmap.org/{z}/{x}/{y}.png"
USER_AGENT = "sito-pc-genzano (schede aree di attesa; https://www.protezionecivilegenzano.it/)"
ZOOM = 17
LARGHEZZA, ALTEZZA = 1000, 620
BLU = (0, 51, 102)


def aree_attesa() -> list[dict]:
    dati = yaml.safe_load(DATI.read_text(encoding="utf-8"))
    return [a for a in dati["aree"] if a["tipo"] == "AA"]


def pixel_globali(lat: float, lon: float, z: int) -> tuple[float, float]:
    n = 256 * 2 ** z
    x = (lon + 180) / 360 * n
    lr = math.radians(lat)
    y = (1 - math.log(math.tan(lr) + 1 / math.cos(lr)) / math.pi) / 2 * n
    return x, y


_cache: dict[tuple[int, int], Image.Image] = {}


def tessera(x: int, y: int) -> Image.Image:
    if (x, y) not in _cache:
        req = urllib.request.Request(TESSERE.format(z=ZOOM, x=x, y=y), headers={"User-Agent": USER_AGENT})
        with urllib.request.urlopen(req, timeout=30) as r:
            _cache[(x, y)] = Image.open(io.BytesIO(r.read())).convert("RGB")
        time.sleep(0.2)
    return _cache[(x, y)]


def mappa(area: dict, dest: Path) -> None:
    cx, cy = pixel_globali(area["lat"], area["lon"], ZOOM)
    x0, y0 = cx - LARGHEZZA / 2, cy - ALTEZZA / 2
    img = Image.new("RGB", (LARGHEZZA, ALTEZZA), (230, 230, 230))
    for tx in range(int(x0 // 256), int((x0 + LARGHEZZA) // 256) + 1):
        for ty in range(int(y0 // 256), int((y0 + ALTEZZA) // 256) + 1):
            img.paste(tessera(tx, ty), (int(tx * 256 - x0), int(ty * 256 - y0)))
    d = ImageDraw.Draw(img)
    px, py = LARGHEZZA / 2, ALTEZZA / 2
    # Segno dell'area: cerchio blu con bordo bianco e codice in un'etichetta.
    d.ellipse([px - 17, py - 17, px + 17, py + 17], fill=(255, 255, 255))
    d.ellipse([px - 13, py - 13, px + 13, py + 13], fill=BLU)
    d.ellipse([px - 5, py - 5, px + 5, py + 5], fill=(255, 255, 255))
    f = ImageFont.truetype(str(FONT), 34)
    testo = area["id"]
    bx = d.textbbox((0, 0), testo, font=f)
    w, h = bx[2] - bx[0], bx[3] - bx[1]
    lx, ly = px + 24, py - h - 30
    d.rectangle([lx - 10, ly - 8, lx + w + 10, ly + h + 14], fill=BLU, outline=(255, 255, 255), width=3)
    d.text((lx - bx[0], ly - bx[1] + 2), testo, font=f, fill=(255, 255, 255))
    # Attribuzione obbligatoria dei dati OpenStreetMap.
    fa = ImageFont.truetype(str(FONT_REG), 20)
    att = "© OpenStreetMap contributors"
    ba = d.textbbox((0, 0), att, font=fa)
    aw, ah = ba[2] - ba[0], ba[3] - ba[1]
    d.rectangle([LARGHEZZA - aw - 16, ALTEZZA - ah - 14, LARGHEZZA, ALTEZZA], fill=(255, 255, 255))
    d.text((LARGHEZZA - aw - 8 - ba[0], ALTEZZA - ah - 8 - ba[1]), att, font=fa, fill=(40, 40, 40))
    img = img.quantize(colors=128, method=Image.Quantize.MEDIANCUT)
    img.save(dest, optimize=True)


def qr(area: dict, dest: Path) -> None:
    import segno

    url = f"{SITO}/aree-attesa/schede/#{area['id'].lower()}"
    segno.make(url, error="m").save(str(dest), scale=4, border=2, dark="#003366", xmldecl=False, svgns=True)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    mancanti = []
    DIR_MAPPE.mkdir(parents=True, exist_ok=True)
    DIR_QR.mkdir(parents=True, exist_ok=True)
    for area in aree_attesa():
        for dest, fai in ((DIR_MAPPE / f"{area['id']}.png", mappa), (DIR_QR / f"{area['id']}.svg", qr)):
            if dest.exists() and not a.force:
                continue
            if a.check:
                mancanti.append(dest.relative_to(RADICE))
                continue
            fai(area, dest)
            print("scritto", dest.relative_to(RADICE))
    if mancanti:
        print("Mancano:", *mancanti, sep="\n  ")
        print("Eseguire: python3 scripts/genera-schede-aree-attesa.py")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
