#!/usr/bin/env python3
"""Scrive scene, miniature e copertina del «Puzzle delle emergenze» nel pacchetto di un ente.

  python3 scripts/puzzle-emergenze/genera.py                                     scene della Protezione Civile di Genzano
  python3 scripts/puzzle-emergenze/genera.py --scene FILE.py --gioco CARTELLA    scene di un altro ente, nella cartella del suo gioco
  … --solo alluvione,terremoto    soltanto queste      … --controlla    dice se i file pubblicati sono quelli dei disegni

Servono fonttools, pillow e Playwright (miniature e copertina). Ogni scena è deterministica: stesso disegno, stesso file."""
import argparse
import base64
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


COPERTINA = '''<canvas id="c" width="3200" height="1800" style="width:1600px;height:900px;display:block"></canvas><script>
// La scena scelta, quasi finita: quattro pezzi sono ancora sollevati sopra il loro posto.
window.fatta = new Promise(function (ok) { var im = new Image(); im.onload = function () {
  var g = document.getElementById('c').getContext('2d'), N = 6, w = 1600 / N, h = 1200 / N, SU = %d; g.scale(2, 2); g.drawImage(im, 0, -SU, 1600, 1200);
  var seme = 5; function caso() { seme = (seme * 16807) %% 2147483647; return seme / 2147483647; }
  var O = [], V = [], r, c; for (r = 0; r <= N; r++) { O.push([]); V.push([]); for (c = 0; c <= N; c++) { O[r].push(caso() < .5 ? -1 : 1); V[r].push(caso() < .5 ? -1 : 1); } }
  function lato(s, x, y, L, asse, verso) { var m = h, t = .094 * m, q = [[0, 0], [.2 * L, 0], [L / 2, -t * s], [L / 2 - t, t * s], [L / 2 - 2 * t, 3 * t * s], [L / 2 + 2 * t, 3 * t * s], [L / 2 + t, t * s], [L / 2, -t * s], [.8 * L, 0], [L, 0]].map(function (p) { return asse ? [x + p[1], y + p[0]] : [x + p[0], y + p[1]]; }); if (verso < 0) q.reverse(); for (var i = 1; i < 10; i += 3) g.bezierCurveTo(q[i][0], q[i][1], q[i + 1][0], q[i + 1][1], q[i + 2][0], q[i + 2][1]); }
  function sagoma(r, c) { var x = c * w, y = r * h; g.beginPath(); g.moveTo(x, y); lato(O[r][c], x, y, w, 0, 1); lato(V[r][c + 1], x + w, y, h, 1, 1); lato(O[r + 1][c], x, y + h, w, 0, -1); lato(V[r][c], x, y, h, 1, -1); }
  g.save(); g.translate(0, -SU); for (r = 0; r < N; r++) for (c = 0; c < N; c++) { sagoma(r, c); g.strokeStyle = 'rgba(0,20,50,.34)'; g.lineWidth = 2.4; g.stroke(); g.save(); g.translate(1.6, 1.6); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1.6; g.stroke(); g.restore(); }
  var via = %s;
  via.forEach(function (p) { sagoma(p[0], p[1]); g.fillStyle = '%s'; g.fill(); g.strokeStyle = 'rgba(0,20,50,.55)'; g.lineWidth = 3; g.stroke(); });
  via.forEach(function (p) { var x = (p[1] + .5) * w, y = (p[0] + .5) * h; g.save(); g.translate(x + p[2], y + p[3]); g.rotate(p[4]); g.scale(1.1, 1.1); g.translate(-x, -y); sagoma(p[0], p[1]); g.save(); g.shadowColor = 'rgba(0,15,40,.55)'; g.shadowBlur = 50; g.shadowOffsetY = 34; g.fillStyle = '#fff'; g.fill(); g.restore(); g.save(); g.clip(); g.drawImage(im, 0, 0, 1600, 1200); g.restore(); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 6; g.stroke(); g.restore(); });
  g.restore(); setTimeout(ok, 50); }; im.src = '%s'; });
</script>'''


def immagini(gioco, nomi, cop, scheda):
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
        if cop:
            pg = b.new_page(viewport={'width': 1600, 'height': 900})
            dati = base64.b64encode((gioco / 'ente/scene' / f"{cop['scena']}.svg").read_bytes()).decode()
            pg.set_content('<!DOCTYPE html><style>body{margin:0}</style>' + COPERTINA % (cop['su'], cop['pezzi'], cop['tavolo'], 'data:image/svg+xml;base64,' + dati))
            pg.evaluate('window.fatta')
            im = Image.open(io.BytesIO(pg.screenshot())).convert('RGB')
            im.save(gioco / 'img/copertina.jpg', quality=82, optimize=True, progressive=True)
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
    immagini(gioco, nomi, None if o.solo and o.solo != m.COPERTINA['scena'] else m.COPERTINA, getattr(m, 'SCHEDA', True))
    return 0


if __name__ == '__main__':
    sys.exit(main())
