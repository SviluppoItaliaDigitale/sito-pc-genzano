#!/usr/bin/env python3
"""
Genera cover grafiche istituzionali per gli articoli del sito.
- Sfondo: gradiente blu istituzionale + accent color per badge
- Titolo dell'articolo centrato (safe-zone composer Facebook mobile)
- Fascia blu istituzionale inferiore con logo + dicitura

Composizione in Python+Pillow (non ImageMagick) per essere cross-platform e
indipendente dalla fragilità ImageMagick v6/v7 (delegate WebP, font discovery,
sintassi diversa). Stessa scelta gia' adottata per applica-fascia-foto.py.
Dipendenze: python3-pil (Pillow). Font: Titillium Web dal repo (come le grafiche
social), con Liberation Sans (fonts-liberation) come ripiego.

Uso:
    python3 scripts/genera-cover.py content/comunicazioni/2026-04-21-kit-emergenza-domestico-guida-pratica.md
    python3 scripts/genera-cover.py --all
    python3 scripts/genera-cover.py --all --force
    python3 scripts/genera-cover.py --out-dir /tmp/prove <articolo.md>   # prova, non tocca static/

Ogni cover porta lungo i bordi una cornice di microtesto con la provenienza
(scripts/microtesto_cornice.py): invisibile da lontano, leggibile ingrandendo.
L'anno è quello del campo `date:` dell'articolo, ora di Roma.
"""

import argparse
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, str(Path(__file__).resolve().parent))
from microtesto_cornice import anno_uscita, cornice_microtesto  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT / "content" / "comunicazioni"
IMAGES_DIR = ROOT / "static" / "images"
LOGO = IMAGES_DIR / "logo-pc-genzano.png"

PRIMARY = "#003366"
PRIMARY_DARK = "#001a33"
WHITE = "#ffffff"

# Palette ufficiale delle categorie (rule 02, la stessa del sito e delle
# grafiche social): bianco su questi colori >= 4,5:1 (WCAG AA).
BADGE_COLORS = {
    "Allerta": "#d9364f",
    "Emergenza": "#7f1d1d",
    "Avviso": "#b45309",
    "Prevenzione": "#15803d",
    "Informazione": "#075985",
    "Formazione": "#7c3aed",
    "Evento": "#c026d3",
    "Volontariato": "#b45309",
    "Attività": "#0e7490",
    "Radiocomunicazioni": "#0369a1",
    "Esercitazione": "#c2410c",
    "Aggiornamento": "#4338ca",
    "Comunicazione": "#003366",  # come lo sfondo: si contorna (vedi sotto)
}

W, H = 1200, 630
BAND_H = 100

# Liberation Sans: ricerca robusta del file TTF su Linux/CI/macOS/Windows.
_FONT_DIRS = [
    "/usr/share/fonts/truetype/liberation",
    "/usr/share/fonts/truetype/liberation2",
    "/usr/share/fonts/liberation",
    "/usr/share/fonts/TTF",
    "/usr/share/fonts/truetype/dejavu",
    "/Library/Fonts",
    "/System/Library/Fonts/Supplemental",
    "C:/Windows/Fonts",
]
_FONT_FILES = {
    True: ["LiberationSans-Bold.ttf", "DejaVuSans-Bold.ttf", "Arial Bold.ttf", "arialbd.ttf"],
    False: ["LiberationSans-Regular.ttf", "DejaVuSans.ttf", "Arial.ttf", "arial.ttf"],
}
_font_cache: dict = {}


# Font ufficiale del design system .italia, già nel repo (come le grafiche
# social): le cover parlano con la stessa voce del sito. Liberation Sans resta
# come ripiego se il file mancasse.
TITILLIUM_DIR = ROOT / "static" / "vendor" / "bootstrap-italia" / "fonts" / "Titillium_Web"


def _font_path(bold: bool) -> str | None:
    tit = TITILLIUM_DIR / f"titillium-web-v10-latin-ext_latin-{'700' if bold else 'regular'}.ttf"
    if tit.is_file():
        return str(tit)
    for d in _FONT_DIRS:
        for name in _FONT_FILES[bold]:
            p = Path(d) / name
            if p.exists():
                return str(p)
    for name in _FONT_FILES[bold]:  # fallback: lascia risolvere a fontconfig
        try:
            ImageFont.truetype(name, 10)
            return name
        except Exception:
            continue
    return None


def font(bold: bool, size: int) -> ImageFont.FreeTypeFont:
    key = (bold, size)
    if key not in _font_cache:
        path = _font_path(bold)
        if path is None:
            print("[warn] font Liberation Sans non trovato, uso il font di default Pillow",
                  file=sys.stderr)
            _font_cache[key] = ImageFont.load_default()
        else:
            _font_cache[key] = ImageFont.truetype(path, size)
    return _font_cache[key]


def _rgb(value: str) -> tuple:
    value = value.lstrip("#")
    return tuple(int(value[i:i + 2], 16) for i in (0, 2, 4))


def parse_frontmatter(md_path: Path) -> dict:
    text = md_path.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---", text, re.DOTALL)
    if not m:
        return {}
    fm = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            fm[k.strip()] = v.strip().strip('"').strip("'")
    return fm


def _wrap_words(title: str, max_chars: int) -> list:
    words = title.split()
    lines = []
    cur = ""
    for w in words:
        if len(cur) + len(w) + 1 <= max_chars:
            cur = (cur + " " + w).strip()
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def fit_title(title: str):
    """Auto-fit: il titolo INTERO deve sempre starci, senza mai essere troncato.
    Ritorna (corpo, interlinea, righe).
    - Titoli che entrano in <=4 righe a corpo 50 restano IDENTICI a prima.
    - Titoli piu' lunghi riducono progressivamente corpo e interlinea (e usano
      piu' righe) finche' il blocco sta nello spazio verticale disponibile.
    Cosi' la fine del titolo non viene mai scartata (era il vecchio bug del
    cap a 4 righe)."""
    BOX_H = 372  # spazio verticale per il blocco titolo (tra badge e banda)
    base = _wrap_words(title, 24)
    if len(base) <= 4:
        return 50, 16, base
    for size in (46, 42, 38, 34, 30, 28):
        interline = round(size * 16 / 50)
        max_chars = round(24 * 50 / size)  # font piu' piccolo => piu' caratteri/riga
        lines = _wrap_words(title, max_chars)
        if len(lines) * (size + interline) <= BOX_H:
            return size, interline, lines
    # estremo improbabile: corpo minimo, titolo comunque integro
    return 28, 9, _wrap_words(title, round(24 * 50 / 28))


def slug_from_filename(path: Path) -> str:
    return path.stem


def output_path(md_path: Path, out_dir: Path | None = None) -> Path:
    return (out_dir or IMAGES_DIR) / f"{md_path.stem}.webp"


def generate_cover(md_path: Path, force: bool = False,
                   out_dir: Path | None = None) -> Path | None:
    fm = parse_frontmatter(md_path)
    if not fm:
        print(f"[skip] {md_path.name}: no frontmatter")
        return None

    title = fm.get("title", md_path.stem)
    badge = fm.get("badge", "Informazione")
    out = output_path(md_path, out_dir)

    if out.exists() and not force:
        print(f"[exists] {out.name}")
        return out

    accent = _rgb(BADGE_COLORS.get(badge, PRIMARY))
    primary = _rgb(PRIMARY)
    primary_dark = _rgb(PRIMARY_DARK)
    white = _rgb(WHITE)

    img = Image.new("RGB", (W, H))
    d = ImageDraw.Draw(img, "RGBA")

    # Gradiente verticale PRIMARY -> PRIMARY_DARK (una linea per riga)
    for y in range(H):
        t = y / (H - 1)
        d.line([(0, y), (W, y)], fill=(
            round(primary[0] + (primary_dark[0] - primary[0]) * t),
            round(primary[1] + (primary_dark[1] - primary[1]) * t),
            round(primary[2] + (primary_dark[2] - primary[2]) * t),
        ))

    # Accent line in alto + decorazione diagonale in alto a destra
    d.rectangle([0, 0, W, 8], fill=accent)
    d.polygon([(W - 180, 0), (W, 0), (W, 220), (W - 20, 220)], fill=accent)

    # Badge pill
    # Larghezza misurata sul testo vero (prima era stimata a 12 px per
    # lettera e le parole lunghe, come AGGIORNAMENTO, uscivano dal riquadro).
    badge_font = font(True, 22)
    badge_w = round(d.textlength(badge.upper(), font=badge_font)) + 2 * 22
    # Un badge dello stesso blu dello sfondo sparirebbe: lo si contorna.
    contorno = (255, 255, 255, 140) if accent == primary else None
    d.rounded_rectangle([80, 70, 80 + badge_w, 120], radius=10, fill=accent,
                        outline=contorno, width=2 if contorno else 0)
    d.text((80 + badge_w / 2, 95), badge.upper(), font=badge_font,
           fill=white, anchor="mm")

    # Linea separatrice sopra la banda
    d.rectangle([80, H - BAND_H - 30, 1120, H - BAND_H - 29], fill=(255, 255, 255, 38))

    # Titolo centrato (safe-zone composer Facebook mobile: incident 16/05/2026
    # "preview Giro d'Italia tagliata ai lati" quando il titolo era a sinistra).
    # Auto-fit: il titolo intero deve sempre starci, mai troncato in fondo.
    title_size, interline, lines = fit_title(title)
    line_h = title_size + interline
    cy = (H // 2) - 30 - (line_h * len(lines)) // 2 + line_h // 2
    for i, ln in enumerate(lines):
        d.text((W / 2, cy + i * line_h), ln, font=font(True, title_size),
               fill=white, anchor="mm")

    # Banda blu inferiore + linea chiara di stacco
    d.rectangle([0, H - BAND_H, W, H], fill=primary)
    d.rectangle([0, H - BAND_H, W, H - BAND_H + 2], fill=(255, 255, 255, 64))

    # Testo nella banda
    d.text((180, H - BAND_H + 22), "PROTEZIONE CIVILE", font=font(True, 26),
           fill=white, anchor="la")
    d.text((180, H - BAND_H + 60), "Gruppo Comunale Volontari — Genzano di Roma",
           font=font(False, 16), fill=(255, 255, 255, 217), anchor="la")

    # Logo nella banda
    if LOGO.exists():
        logo = Image.open(LOGO).convert("RGBA").resize((72, 72))
        img.paste(logo, (90, H - BAND_H + 15), logo)

    # Cornice di microtesto anti-appropriazione sui 4 bordi (decorativa,
    # fuori dall'area del titolo, della banda testuale e del logo).
    img = cornice_microtesto(img, corpo=8, anno=anno_uscita(fm.get("date"), md_path))

    # Export WebP, ricomprimi progressivamente se supera 200 KB
    quality = 85
    img.save(out, "WEBP", quality=quality, method=6)
    while out.stat().st_size > 200 * 1024 and quality > 40:
        quality -= 10
        img.save(out, "WEBP", quality=quality, method=6)

    print(f"[ok] {out.name}  ({out.stat().st_size // 1024} KB)")
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("paths", nargs="*", help="md files (if empty, use --all)")
    ap.add_argument("--all", action="store_true", help="process every article")
    ap.add_argument("--force", action="store_true", help="regenerate existing")
    ap.add_argument("--out-dir", type=Path, default=None,
                    help="cartella di uscita alternativa (prove); default static/images")
    args = ap.parse_args()
    if args.out_dir:
        args.out_dir.mkdir(parents=True, exist_ok=True)

    if args.all:
        targets = sorted(CONTENT_DIR.glob("*.md"))
    else:
        targets = [Path(p) for p in args.paths]

    if not targets:
        ap.print_help()
        sys.exit(1)

    for md in targets:
        if not md.exists():
            print(f"[skip] {md} not found")
            continue
        generate_cover(md, force=args.force, out_dir=args.out_dir)


if __name__ == "__main__":
    main()
