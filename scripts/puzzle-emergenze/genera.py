#!/usr/bin/env python3
"""Scrive scene, miniature e copertina del «Puzzle delle emergenze» nel pacchetto di un ente.

  python3 scripts/puzzle-emergenze/genera.py                                     scene della Protezione Civile di Genzano
  python3 scripts/puzzle-emergenze/genera.py --scene FILE.py --gioco CARTELLA    scene di un altro ente, nella cartella del suo gioco
  … --solo alluvione,terremoto    soltanto queste      … --controlla    dice se i file pubblicati sono quelli dei disegni

Servono fonttools, pillow e Playwright (miniature e copertina). Ogni scena è deterministica: stesso disegno, stesso file."""
import argparse
import importlib.util
import io
import os
import sys
from pathlib import Path

QUI = Path(__file__).resolve().parent
sys.path.insert(0, str(QUI))
import kit  # noqa: E402


def carica(f):
    spec = importlib.util.spec_from_file_location('scene', f)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def immagini(gioco, nomi, copertina, scheda):
    from PIL import Image
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)

        def foto(corpo, w, h):
            pg = b.new_page(viewport={'width': w, 'height': h})
            pg.set_content('<!DOCTYPE html><style>body{margin:0;overflow:hidden}svg{display:block}</style>' + corpo)
            im = Image.open(io.BytesIO(pg.screenshot())).convert('RGB')
            pg.close()
            return im
        for k in nomi:
            svg = (gioco / 'ente/scene' / f'{k}.svg').read_text(encoding='utf-8')
            foto(svg, kit.L, kit.A).resize((480, 360), Image.LANCZOS).save(gioco / 'ente/mini' / f'{k}.jpg', quality=84, optimize=True, progressive=True)
        if copertina:
            im = foto(copertina(lambda k: (gioco / 'ente/scene' / f'{k}.svg').read_text(encoding='utf-8')), 1600, 900)
            im.save(gioco / 'img/copertina.jpg', quality=84, optimize=True, progressive=True)
            if scheda:
                im.resize((640, 360), Image.LANCZOS).save(gioco / 'img/scheda.jpg', quality=86, optimize=True)
        b.close()


def main():
    a = argparse.ArgumentParser()
    a.add_argument('--scene', default=str(QUI / 'scene_pc.py'))
    a.add_argument('--gioco', default=str(QUI.parents[1] / 'static/giochi/primaria/puzzle-emergenze'))
    a.add_argument('--solo')
    a.add_argument('--controlla', action='store_true')
    o = a.parse_args()
    gioco, m = Path(o.gioco), carica(o.scene)
    nomi = o.solo.split(',') if o.solo else list(m.SCENE)
    diversi = []
    for d in ('ente/scene', 'ente/mini', 'img'):
        (gioco / d).mkdir(parents=True, exist_ok=True)
    for k in nomi:
        svg, f = m.SCENE[k](), gioco / 'ente/scene' / f'{k}.svg'
        if o.controlla:
            if not f.exists() or f.read_text(encoding='utf-8') != svg:
                diversi.append(k)
            continue
        f.write_text(svg, encoding='utf-8')
        print(f'{k}: {len(svg) // 1024} KB')
    if o.controlla:
        print('Scene uguali ai disegni' if not diversi else 'Da rigenerare: ' + ', '.join(diversi))
        return 1 if diversi else 0
    immagini(gioco, nomi, None if o.solo else getattr(m, 'copertina', None), getattr(m, 'SCHEDA', True))
    return 0


if __name__ == '__main__':
    sys.exit(main())
