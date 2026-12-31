#!/usr/bin/env python3
"""Disegna img/copertina.jpg (1600 × 900) e img/scheda.jpg (640 × 360): il tabellone vero, in prospettiva, con i mezzi e il dado.
Nessun marchio nell'immagine. Serve solo se cambia il tabellone:  python3 scripts/giro-emergenza/copertina.py"""
import io
import json
import os
import sys
from pathlib import Path

QUI = Path(__file__).resolve().parent
sys.path.insert(0, str(QUI))
from pedine import pedina  # noqa: E402
from tabellone import VISTA, tabellone  # noqa: E402

FONT = (QUI.parent / 'mappe_meteo_pro/fonts/TitilliumWeb-Bold.ttf').as_uri()


def mezzo(i, x, y, w):
    ombra = '<ellipse cx="48" cy="55" rx="46" ry="6" fill="#0d2a3f" opacity=".35"/>'
    return f'<svg viewBox="0 0 96 64" style="position:absolute;left:{x}px;top:{y}px;width:{w}px">{ombra}{pedina(i)}</svg>'


def pagina():
    d = json.loads((QUI / 'data.json').read_text(encoding='utf-8'))
    punti = ''.join(f'<circle cx="{26 + 24 * (k % 3)}" cy="{24 + 24 * (k // 3)}" r="8.5" fill="#183951"/>' for k in (0, 2, 3, 5, 6, 8))
    dado = ('<svg viewBox="0 0 104 108" style="position:absolute;left:528px;top:196px;width:122px;transform:rotate(-11deg)"><ellipse cx="54" cy="98" rx="48" ry="9" fill="#0d2a3f" opacity=".35"/>'
            f'<rect x="6" y="10" width="88" height="88" rx="18" fill="#93a6b7"/><rect x="6" y="4" width="88" height="86" rx="18" fill="#fff" stroke="#183951" stroke-width="4"/>{punti}</svg>')
    return (f"<style>@font-face{{font-family:T;src:url({FONT})}}body{{margin:0;width:1600px;height:900px;overflow:hidden;position:relative;background:#cfe6c2;font-family:T}}"
            ".t{position:absolute;left:40px;top:-150px;width:1520px;transform-origin:50% 0;transform:perspective(2300px) rotateX(42deg)}</style>"
            f'<svg class="t" viewBox="{VISTA}">{tabellone(d)}</svg>'
            + mezzo(1, 1010, 20, 190) + mezzo(3, 330, 60, 210) + mezzo(2, 1090, 330, 270) + mezzo(0, 330, 300, 330) + dado)


def main():
    from PIL import Image
    from playwright.sync_api import sync_playwright
    fuori = QUI.parents[1] / 'static/giochi/primaria/giro-dell-emergenza/img'
    fuori.mkdir(parents=True, exist_ok=True)
    tmp = fuori / '.copertina.html'
    tmp.write_text('<!DOCTYPE html><meta charset="utf-8">' + pagina(), encoding='utf-8')
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
            pg = b.new_page(viewport={'width': 1600, 'height': 900})
            pg.goto(tmp.as_uri())
            pg.evaluate('document.fonts.ready')
            im = Image.open(io.BytesIO(pg.screenshot())).convert('RGB')
            b.close()
    finally:
        tmp.unlink()
    im.save(fuori / 'copertina.jpg', quality=84, optimize=True, progressive=True)
    im.crop((160, 0, 1440, 720)).resize((640, 360), Image.LANCZOS).save(fuori / 'scheda.jpg', quality=86, optimize=True)
    print('[ok] img/copertina.jpg e img/scheda.jpg')


if __name__ == '__main__':
    main()
