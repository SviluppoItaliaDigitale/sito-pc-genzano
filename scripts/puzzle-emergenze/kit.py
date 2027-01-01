"""Kit di disegno delle scene del «Puzzle delle emergenze»: funzioni che restituiscono pezzi di SVG.
Uguale per tutti gli enti: niente loghi, nomi o colori di un ente qui dentro. Scena di 1600 x 1200 unità, solo vettori:
niente filtri, niente caratteri esterni (le scritte diventano tracciati), così il puzzle resta nitido fino al 4K."""
import math
import random
from functools import lru_cache
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

L, A = 1600, 1200
FONT = {'percorso': Path(__file__).resolve().parents[1] / 'mappe_meteo_pro/fonts/TitilliumWeb-Bold.ttf', 'peso': None}
_defs = []
R = random.Random(7)


def n(v):
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s


def inizia(seme):
    _defs.clear()
    R.seed(seme)


def _hex(c):
    c = c.lstrip('#')
    return [int(c[i:i + 2], 16) for i in (0, 2, 4)] if len(c) == 6 else [int(k * 2, 16) for k in c]


def misto(a, b, t):
    x, y = _hex(a), _hex(b)
    return '#' + ''.join(f'{round(p + (q - p) * t):02x}' for p, q in zip(x, y))


def scuro(c, t=.22):
    return misto(c, '#101a3a', t)


def chiaro(c, t=.25):
    return misto(c, '#ffffff', t)


def sfuma(stops, x1=0, y1=0, x2=0, y2=1, raggio=False, unita=False):
    i = f'g{len(_defs)}'
    s = ''.join(f'<stop offset="{n(o * 100)}%" stop-color="{c[0] if isinstance(c, tuple) else c}"' + (f' stop-opacity="{c[1]}"' if isinstance(c, tuple) else '') + '/>' for o, c in stops)
    u = ' gradientUnits="userSpaceOnUse"' if unita else ''
    _defs.append(f'<radialGradient id="{i}">{s}</radialGradient>' if raggio else f'<linearGradient id="{i}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"{u}>{s}</linearGradient>')
    return f'url(#{i})'


def documento(corpo):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{L}" height="{A}" viewBox="0 0 {L} {A}"><defs>' + ''.join(_defs) + '</defs>' + corpo + '</svg>\n')


# ---- forme di base
def P(d, f='none', **k):
    return f'<path d="{d}" fill="{f}"{_at(k)}/>'


def _at(k):
    nomi = {'s': 'stroke', 'w': 'stroke-width', 'sw': 'stroke-width', 'o': 'opacity', 'cap': 'stroke-linecap', 'giunti': 'stroke-linejoin', 't': 'transform', 'tratto': 'stroke-dasharray'}
    return ''.join(f' {nomi.get(a, a)}="{n(v) if isinstance(v, float) else v}"' for a, v in k.items() if v is not None)


def rett(x, y, w, h, f, r=0, **k):
    return f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}"' + (f' rx="{n(r)}"' if r else '') + f' fill="{f}"{_at(k)}/>'


def cer(x, y, r, f, **k):
    return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="{f}"{_at(k)}/>'


def ell(x, y, a, b, f, **k):
    return f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(a)}" ry="{n(b)}" fill="{f}"{_at(k)}/>'


def poli(pt, f, **k):
    return P('M' + 'L'.join(f'{n(a)} {n(b)}' for a, b in pt) + 'Z', f, **k)


def linea(pt, c, w, **k):
    k.setdefault('cap', 'round')
    k.setdefault('giunti', 'round')
    return P('M' + 'L'.join(f'{n(a)} {n(b)}' for a, b in pt), 'none', s=c, w=w, **k)


def curva(pt):
    """Tracciato morbido per i punti dati (Catmull-Rom)."""
    d = f'M{n(pt[0][0])} {n(pt[0][1])}'
    for i in range(len(pt) - 1):
        p0, p1, p2, p3 = pt[max(0, i - 1)], pt[i], pt[i + 1], pt[min(len(pt) - 1, i + 2)]
        d += f'C{n(p1[0] + (p2[0] - p0[0]) / 6)} {n(p1[1] + (p2[1] - p0[1]) / 6)} {n(p2[0] - (p3[0] - p1[0]) / 6)} {n(p2[1] - (p3[1] - p1[1]) / 6)} {n(p2[0])} {n(p2[1])}'
    return d


def gr(s, x=0, y=0, sc=1, rot=0, flip=False, **k):
    t = ''
    if x or y:
        t += f'translate({n(x)} {n(y)})'
    if rot:
        t += f'rotate({n(rot)})'
    if flip or sc != 1:
        t += f'scale({"-" if flip else ""}{sc:.3g} {sc:.3g})' if flip else f'scale({sc:.3g})'
    return f'<g{f" transform={chr(34)}{t}{chr(34)}" if t else ""}{_at(k)}>{s}</g>'


def ombra(x, y, a, b, o=.3):
    if not hasattr(ombra, 'id') or ombra.id not in ''.join(_defs[:0] + [d[:40] for d in _defs]):
        ombra.id = 'idombra'
        _defs.append('<radialGradient id="idombra"><stop offset="0%" stop-color="#0b1d33"/><stop offset="55%" stop-color="#0b1d33" stop-opacity=".62"/><stop offset="100%" stop-color="#0b1d33" stop-opacity="0"/></radialGradient>')
    return ell(x, y, a, b, 'url(#idombra)', o=o)


# ---- scritte: diventano tracciati
@lru_cache(maxsize=4)
def _font(p, peso):
    f = TTFont(p)
    if peso:
        from fontTools.varLib import instancer
        f = instancer.instantiateVariableFont(f, {'wght': peso})
    return f, f.getGlyphSet(), f.getBestCmap()


def scritta(t, x, y, corpo, colore, centro=True, largo=None, **k):
    f, gs, cm = _font(str(FONT['percorso']), FONT['peso'])
    u = corpo / f['head'].unitsPerEm
    pen, px = SVGPathPen(gs, ntos=lambda v: n(v)), 0
    largh = sum(gs[cm[ord(c)]].width for c in t) * u
    if largo and largh > largo:
        u *= largo / largh
        largh = largo
    x0 = x - largh / 2 if centro else x
    for c in t:
        g = cm[ord(c)]
        gs[g].draw(TransformPen(pen, (u, 0, 0, -u, x0 + px, y)))
        px += gs[g].width * u
    return P(pen.getCommands(), colore, **k)


# ---- figure umane. Misure per una persona alta 300; i piedi stanno in (0, 0), y negativa verso l'alto.
PELLI = ['#f2c6a0', '#e6b088', '#c98a5e', '#9a6440', '#f6d2b4', '#7c4e32']


def caps(p, q, w1, w2, c, om=None):
    """Arto fra due punti, più largo all'inizio; «om» è la tinta in ombra sul bordo."""
    dx, dy = q[0] - p[0], q[1] - p[1]
    d = math.hypot(dx, dy) or 1
    ux, uy = -dy / d, dx / d

    def f(k, ox, oy, col):
        a, b = w1 * k / 2, w2 * k / 2
        return P(f'M{n(p[0] + ux * a + ox)} {n(p[1] + uy * a + oy)}L{n(q[0] + ux * b + ox)} {n(q[1] + uy * b + oy)}A{n(b)} {n(b)} 0 0 0 {n(q[0] - ux * b + ox)} {n(q[1] - uy * b + oy)}L{n(p[0] - ux * a + ox)} {n(p[1] - uy * a + oy)}A{n(a)} {n(a)} 0 0 0 {n(p[0] + ux * a + ox)} {n(p[1] + uy * a + oy)}Z', col)
    return f(1, 0, 0, om or scuro(c, .2)) + f(.8, -.07 * w1, -.05 * w1, c)


def banda(p, q, t, w, lar, c):
    """Fascia di traverso su un arto, al punto t (0-1)."""
    x, y = p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t
    d = math.hypot(q[0] - p[0], q[1] - p[1]) or 1
    ux, uy = (q[0] - p[0]) / d, (q[1] - p[1]) / d
    nx, ny = -uy * w / 2, ux * w / 2
    a, b = ux * lar / 2, uy * lar / 2
    return poli([(x + nx - a, y + ny - b), (x + nx + a, y + ny + b), (x - nx + a, y - ny + b), (x - nx - a, y - ny - b)], c)


def mano(x, y, ang, tipo='aperta', c='#f2c6a0', sc=1, pollice=-1):
    """Mano con cinque dita distinte. L'asse x va verso la punta delle dita; «pollice» dice da che lato sta."""
    if tipo == 'nessuna':
        return ''
    om = scuro(c, .34)
    v = pollice

    def dito(x0, y0, a, lu, w=4.2):
        r = math.radians(a)
        x1, y1 = x0 + math.cos(r) * lu, y0 + math.sin(r) * lu
        return [(x0, y0), (x1, y1)], w
    if tipo == 'aperta':
        dita = [dito(11, v * 5.2, v * 17, 11.5), dito(12, v * 1.9, v * 5, 13.5), dito(12, -v * 1.7, -v * 6, 12.5), dito(10.5, -v * 5.2, -v * 19, 9.5, 3.8), dito(3, v * 6, v * 58, 10.5, 4.6)]
    elif tipo == 'piatta':
        dita = [dito(10, v * 5.1, v * 2, 12), dito(10, v * 1.8, 0, 14), dito(10, -v * 1.6, 0, 13), dito(10, -v * 4.9, -v * 3, 10, 3.8), dito(3, v * 6, v * 38, 10.5, 4.6)]
    elif tipo == 'punta':
        dita = [dito(10, v * 5, v * 2, 15), dito(8.5, v * 1.7, 0, 5), dito(8.5, -v * 1.7, 0, 4.6), dito(8, -v * 5, 0, 4, 3.8), dito(4, v * 5.4, v * 12, 8, 4.4)]
    else:  # presa: quattro dita chiuse attorno all'oggetto e il pollice di traverso
        dita = [dito(7.5, v * 5.9, 0, 6.5), dito(8, v * 2, 0, 7), dito(8, -v * 1.9, 0, 6.6), dito(7.5, -v * 5.7, 0, 5.4, 3.7), dito(1, v * 7.6, v * 22, 9, 4.6)]
    s = rett(-3, -7.6, 16, 15.2, om, 5.5) + rett(-2.4, -6.8, 14.6, 13.4, c, 5)
    # un dito alla volta, bordo e colore: così restano distinti anche quando sono accostati
    s += ''.join(linea(p, om, w + 1.5) + linea(p, c, w) for p, w in dita)
    return gr(s, x, y, sc, ang)


def mani_rcp(x, y, c='#f2c6a0', sc=1):
    """Le due mani della rianimazione: una sull'altra, dita intrecciate e rivolte verso chi guarda, pollici verso l'interno. (x, y) è il calcagno della mano sotto."""
    def d(pt, w, k):
        return linea(pt, scuro(k, .36), w + 1.5) + linea(pt, k, w)
    sotto, om = scuro(c, .12), scuro(c, .36)
    s = ''.join(d([(a, 8), (a * 1.12, 25 - abs(a) * .25)], 4.3, sotto) for a in (-9.6, -4.4, .8, 6)) + d([(-6, 1), (-13.5, 8)], 4.6, sotto)
    s += rett(-9.6, -7, 19.2, 18, om, 6) + rett(-8.8, -6.2, 17.6, 16.4, c, 5.4)
    s += ''.join(d([(a, 7), (a * 1.1, 18.5 - abs(a) * .2)], 4.3, c) for a in (-7, -1.8, 3.4, 8.6)) + d([(6, 0), (13.5, 6.5)], 4.6, c)
    return gr(s, x, y, sc)


CAPELLI = {'nero': '#2a2326', 'bruno': '#4a3226', 'castano': '#7a4f2f', 'biondo': '#d9a441', 'rosso': '#a8482a', 'grigio': '#b9bcc2', 'bianco': '#eceef1'}


def testa(x, y, rot=0, sg=0, pelle='#f2c6a0', cap='bruno', taglio='corto', copri=None, umore='lieto', barba=None, occhiali=False, anziano=False, copri_c='#c4242b', guance=True, sc=1, chiusi=False, maschera=False):
    """Testa centrata in (x, y), raggio circa 25. «sg» da -1 a 1: verso dove guarda (±1 quasi di profilo)."""
    h, hs = CAPELLI.get(cap, cap), scuro(CAPELLI.get(cap, cap), .3)
    om, lab = scuro(pelle, .2), misto(pelle, '#a02c2c', .55)
    g = sg * 9
    s = ''
    if taglio == 'lungo':
        s += P('M-27 -6C-32 -38 32 -38 27 -6C31 18 29 34 23 40C10 46 -10 46 -23 40C-29 34 -31 18 -27 -6Z', hs) + P('M-9.5 18H9.5L11 40Q0 47 -11 40Z', scuro(pelle, .16))
    if taglio == 'caschetto':
        s += P('M-28 -4C-32 -38 32 -38 28 -4C31 12 28 20 24 23L-24 23C-28 20 -31 12 -28 -4Z', hs)
    if taglio == 'coda':
        cx = -24 if sg >= 0 else 24
        s += P(f'M{cx * .8} -18C{cx * 1.9} -22 {cx * 2.1} 10 {cx * 1.5} 26C{cx * 1.35} 12 {cx * 1.2} 2 {cx * .7} -4Z', hs)
    if taglio == 'ricci':
        s += ''.join(cer(math.cos(a) * 23, -7 + math.sin(a) * 21, 10, hs if k % 2 else h) for k, a in enumerate([i * .52 for i in range(5, 14)] + [2.2, .9]))
    if taglio == 'velo':
        s += P(f'M-30 -2C-34 -40 34 -40 30 -2C31 22 36 40 30 50C12 58 -12 58 -30 50C-36 40 -31 22 -30 -2Z', hs)
    # orecchie, collo in ombra, viso
    if taglio not in ('lungo', 'caschetto', 'velo'):
        if sg < .8:
            s += ell(-24 + g * .35, 2, 5, 7, om) + ell(-23.4 + g * .35, 2, 3.4, 5, pelle)
        if sg > -.8:
            s += ell(24 + g * .35, 2, 5, 7, om) + ell(23.4 + g * .35, 2, 3.4, 5, pelle)
    s += P('M-23.5 -6C-24 -30 24 -30 23.5 -6C24 12 15 27 0 28C-15 27 -24 12 -23.5 -6Z', om)
    s += P('M-23 -7C-23.5 -30 21.5 -30 21 -7C21.5 11 13 25.6 -1 26C-15 25.6 -23.5 11 -23 -7Z', pelle)
    if abs(sg) >= .9:  # quasi di profilo: il naso sporge
        q = 1 if sg > 0 else -1
        s += P(f'M{q * 21} -4C{q * 25} 1 {q * 31} 7 {q * 29} 10C{q * 27} 12 {q * 23} 11 {q * 20} 10Z', pelle)
    if guance:
        s += ell(-12 + g, 9, 5, 3.4, '#e0605a', o=.28) + ell(12 + g, 9, 5, 3.4, '#e0605a', o=.28)
    ly = 0
    for q in (-1, 1):
        ex = q * 8.6 + g
        if abs(sg) >= .9 and q * sg < 0:
            ex = q * 3 + g
        if chiusi:
            s += P(f'M{n(ex - 4)} {ly}Q{n(ex)} {ly + 3.6} {n(ex + 4)} {ly}', 'none', s='#2b2430', w=1.8, cap='round')
        else:
            s += ell(ex, ly, 3.1, 4, '#2b2430') + cer(ex + 1.1, ly - 1.4, 1.1, '#fff')
        alza = {'preoccupato': (-9.5, -11.5), 'attento': (-10, -10.5)}.get(umore, (-10.5, -10.5))
        e, i = alza
        s += P(f'M{n(ex - q * 4.6)} {i if True else e}Q{n(ex)} {n((i + e) / 2 - 2)} {n(ex + q * 4.6)} {e}', 'none', s=hs if cap not in ('bianco', 'grigio') else '#8d929b', w=2.2, cap='round')
    if abs(sg) < .9:
        s += P(f'M{n(g * 1.15 - .5)} 3Q{n(g * 1.15 + 3)} 9 {n(g * 1.15 - 1)} 10', 'none', s=om, w=1.9, cap='round')
    bx = g * .95
    if barba:
        b = CAPELLI.get(barba, barba)
        s += P('M-22.5 1C-21 20 -12 27.5 -1 28C12 27.5 21 18 21.5 1C17 10 12 9 7 10.5Q0 13 -7 10.5C-12 9 -18 10 -22.5 1Z', b)
    if umore == 'lieto':
        s += P(f'M{n(bx - 7)} 14.5Q{n(bx)} 22.5 {n(bx + 7)} 14.5Q{n(bx)} 17.2 {n(bx - 7)} 14.5Z', '#fff', s=lab, w=1.5, giunti='round')
    elif umore == 'parla':
        s += ell(bx, 16.5, 4.6, 4, '#7c2530') + ell(bx, 18.6, 2.9, 1.5, '#e2797b')
    elif umore == 'preoccupato':
        s += P(f'M{n(bx - 5)} 18Q{n(bx)} 14.4 {n(bx + 5)} 18', 'none', s=lab, w=2, cap='round')
    else:
        s += P(f'M{n(bx - 5)} 16Q{n(bx)} 18 {n(bx + 5)} 16', 'none', s=lab, w=2, cap='round')
    if anziano:
        s += P(f'M{n(g - 15)} 5q-3 1 -4 3M{n(g + 15)} 5q3 1 4 3M{n(bx - 9)} 11q-2 3 -1 6M{n(bx + 9)} 11q2 3 1 6', 'none', s=om, w=1.3, cap='round')
    if occhiali:
        for q in (-1, 1):
            s += cer(q * 8.8 + g, 0, 7, '#ffffff', s='#33405a', w=1.8, **{'fill-opacity': .22})
        s += linea([(g - 1.8, -1), (g + 1.8, -1)], '#33405a', 1.8)
    # capelli davanti
    if taglio in ('corto', 'coda') and not copri:
        s += P(f'M-24.5 -2C-29 -37 29 -37 24.5 -2C23 -9 21 -13 17 -16C7 -13 -5 -13 {n(-12 + g * .4)} -19C-17 -15 -22 -10 -24.5 -2Z', h)
        s += P('M-18 -22C-9 -31 9 -31 17 -23C8 -27 -8 -27 -18 -22Z', chiaro(h, .22), o=.8)
    if taglio == 'rasato' and not copri:
        s += P('M-24 -4C-27 -34 27 -34 24 -4C21 -16 12 -20 0 -20C-12 -20 -21 -16 -24 -4Z', h, o=.9)
    if taglio == 'pelato':
        s += P('M-25 2C-28 -8 -26 -14 -22 -17C-21 -10 -22 -4 -22 2ZM25 2C28 -8 26 -14 22 -17C21 -10 22 -4 22 2Z', h) + ell(-7, -21, 8, 3.4, '#fff', o=.28)
    if taglio in ('lungo', 'caschetto') and not copri:
        s += P(f'M-27 2C-31 -38 31 -38 27 2C25 -8 20 -15 {n(8 + g)} -20C-2 -12 -18 -12 -23 -6C-25 -3 -26 -1 -27 2Z', h) + P('M-15 -25C-5 -32 10 -31 18 -23C8 -27 -4 -28 -15 -25Z', chiaro(h, .25), o=.8)
    if taglio == 'ricci' and not copri:
        s += ''.join(cer(a, b, 8.4, h) for a, b in ((-17, -19), (-6, -25), (6, -25), (17, -19), (-23, -10), (23, -10)))
    if taglio == 'velo':
        s += P('M-26 2C-31 -36 31 -36 26 2C25 -10 17 -21 0 -21C-17 -21 -25 -10 -26 2Z', h) + P('M-25 6C-22 24 -12 32 0 32C12 32 22 24 25 6C31 24 34 40 30 50C12 57 -12 57 -30 50C-34 40 -31 24 -25 6Z', h) + P('M-22 34C-8 44 10 43 24 32', 'none', s=hs, w=1.6)
    cc, cs = copri_c, scuro(copri_c, .28)
    if copri == 'casco':  # casco di protezione con sottogola e visiera corta
        s += P('M-22 6Q-20 25 0 30Q20 25 22 6', 'none', s='#2b3038', w=2.4)
        s += P('M-28 -7C-29 -41 29 -41 28 -7Z', cs) + P('M-28 -7C-29 -41 22 -41 22 -7Z', cc) + P(f'M-31 -8Q{n(g * 1.3)} -15 31 -8Q32 -4 29 -3.4Q{n(g * 1.3)} -10 -29 -3.4Q-32 -4 -31 -8Z', cs)
        s += P('M-6 -33.4Q0 -35 6 -33.4L5 -11.6Q0 -12 -5 -11.6Z', chiaro(cc, .3)) + P('M-21 -19C-18 -28 -12 -31 -9 -32', 'none', s='#fff', w=2.6, cap='round', o=.75)
    if maschera:  # occhiali di protezione alzati sul casco
        s += P('M-28.5 -20Q0 -30 28.5 -20L28 -13Q0 -23 -28 -13Z', '#2b3038') + P(f'M{n(-15 + g)} -27Q{n(g)} -32 {n(15 + g)} -27L{n(14 + g)} -15Q{n(g + 4)} -14 {n(g)} -17Q{n(g - 4)} -14 {n(-14 + g)} -15Z', '#22262e') + P(f'M{n(-12 + g)} -25Q{n(g)} -29 {n(12 + g)} -25L{n(11 + g)} -17.5Q{n(g + 4)} -17 {n(g)} -20Q{n(g - 4)} -17 {n(-11 + g)} -17.5Z', '#f0b456') + P(f'M{n(-8 + g)} -24l-2 5M{n(-3 + g)} -25l-2 5', 'none', s='#fff', w=1.8, cap='round', o=.8)
    if copri == 'cappello':  # cappellino con visiera
        q = 1 if sg >= 0 else -1
        s += P('M-26 -6C-29 -37 29 -37 26 -6Q0 -14 -26 -6Z', cc) + P('M8 -31C22 -28 27 -18 26 -6Q18 -10 12 -10.6Z', cs, o=.7)
        s += P(f'M{n(-20 + g)} -9Q{n(g + q * 6)} -17 {n(22 + g)} -9Q{n(26 + g + q * 8)} -3 {n(20 + g + q * 6)} -2.6Q{n(g + q * 6)} -9 {n(-18 + g + q * 2)} -3Q{n(-24 + g)} -5 {n(-20 + g)} -9Z', cs)
    if copri == 'paglia':
        s += ell(0, -11, 43, 10, '#c99b4c') + ell(0, -13, 42, 9, '#ecc878') + P('M-23 -14C-22 -40 22 -40 23 -14Q0 -7 -23 -14Z', '#ecc878') + P('M-23.4 -17Q0 -10 23.4 -17L23 -12Q0 -5.5 -23 -12Z', cc)
    if copri == 'cuffia':
        s += P('M-26 -4C-29 -39 29 -39 26 -4Q0 -12 -26 -4Z', cc) + P('M-27 -4Q0 -13 27 -4L26 -12Q0 -20 -26 -12Z', chiaro(cc, .3)) + cer(0, -35, 6, chiaro(cc, .45))
    return gr(s, x, y, sc, rot)


def busto(a, b, ws, wv, c, colletto=None):
    """Torso fra il bacino «a» e la base del collo «b»; ws larghezza delle spalle, wv dei fianchi."""
    dx, dy = b[0] - a[0], b[1] - a[1]
    d = math.hypot(dx, dy)
    ux, uy = dx / d, dy / d
    px, py = -uy, ux

    def q(t, l):
        return f'{n(a[0] + ux * d * t + px * l)} {n(a[1] + uy * d * t + py * l)}'

    def forma(k, sp):
        s, v = ws / 2 * k, wv / 2 * k
        return (f'M{q(1.03, -s * .32 + sp)}C{q(1.0, -s * .75 + sp)} {q(.98, -s + sp)} {q(.86, -s * 1.02 + sp)}C{q(.6, -s * .92 + sp)} {q(.4, -v * .9 + sp)} {q(-.06, -v * 1.06 + sp)}'
                f'Q{q(-.12, sp)} {q(-.06, v * 1.06 + sp)}C{q(.4, v * .9 + sp)} {q(.6, s * .92 + sp)} {q(.86, s * 1.02 + sp)}C{q(.98, s + sp)} {q(1.0, s * .75 + sp)} {q(1.03, s * .32 + sp)}Z')
    lato = -1 if py * 1 >= 0 or px < 0 else 1
    lato = 1 if px < 0 else -1
    return P(forma(1, 0), scuro(c, .2)) + P(forma(.88, lato * ws * .045), c)


def sulbusto(a, b, t, l):
    dx, dy = b[0] - a[0], b[1] - a[1]
    d = math.hypot(dx, dy)
    return a[0] + dx * t - dy / d * l * -1 * -1, a[1] + dy * t + dx / d * l


STIVALE = '#2a2d35'


def scarpa(p, ang, c=STIVALE, sc=1, verso=1, suola='#15171c'):
    s = P('M-8 -13L8 -13L9 -4C17 -2 25 1 26 8L26 11L-10 11L-10 -2Z', c) + rett(-10.5, 9, 37, 4.4, suola, 2) + P('M2 -6l7 2M2 -10l7 1', 'none', s=chiaro(c, .4), w=1.5, cap='round')
    return gr(f'<g transform="scale({verso} 1)">{s}</g>', p[0], p[1], sc, ang)


def persona(x, y, s=1, flip=False, vista='f', anca=(0, -140), collo=(0, -232), bs=None, bd=None, gs=None, gd=None, t=None, abito=None, dietro='', mezzo='', davanti='', tra='', dx_testa=0, dy_testa=0, ombrina=True, larg=None):
    """Una persona. bs/bd: braccio sinistro/destro sullo schermo = (gomito, polso, tipo mano, angolo mano, pollice, 'dietro' facoltativo).
    gs/gd: gamba = (ginocchio, caviglia, angolo scarpa, verso). «abito»: colori e dettagli."""
    ab = {'maglia': '#3f74b5', 'pant': '#33476b', 'manica': 'lunga', 'pelle': PELLI[0], 'guanti': None, 'scarpe': STIVALE, 'fasce': None, 'fascia2': None, 'gilet': None, 'gonna': None, 'petto': None, 'spalline': None, 'cintura': None, 'grem': None, 'zip': True}
    ab.update(abito or {})
    W = larg or (70 if vista == 'f' else 50)
    ux, uy = collo[0] - anca[0], collo[1] - anca[1]
    d = math.hypot(ux, uy)
    px, py = -uy / d, ux / d
    sp = W / 2 - 8
    bx, by = anca[0] + ux * .9, anca[1] + uy * .9
    sS, sD = (bx - px * sp, by - py * sp), (bx + px * sp, by + py * sp)
    aS, aD = (anca[0] - px * 12.5, anca[1] - py * 12.5), (anca[0] + px * 12.5, anca[1] + py * 12.5)
    bs = bs or ((-44, -186), (-46, -140), 'piatta', 92, 1)
    bd = bd or ((44, -186), (46, -140), 'piatta', 88, -1)
    gs = gs or ((-15, -74), (-16, -12), 0, -1)
    gd = gd or ((15, -74), (16, -12), 0, 1)
    pel, pan = ab['pelle'], ab['pant']

    def gamba(o, g, buio):
        c = scuro(pan, .12) if buio else pan
        k, a, ang, v = g
        r = caps(o, k, 27, 22, c) + caps(k, a, 22, 17, c)
        if ab['gonna']:
            r = caps(o, k, 20, 16, pel) + caps(k, a, 16, 11, pel)
        if ab['fasce'] and not ab.get('solobusto'):
            r += banda(k, a, .38, 21, 7, ab['fasce']) + banda(k, a, .56, 20, 7, ab['fasce'])
            if ab.get('ginocchio'):
                r += banda(o, k, .86, 24, 17, ab['ginocchio'])
        return r + scarpa(a, ang, ab['scarpe'], .92, v)

    def braccio(o, b):
        e, w, tipo, ang, pol = b[:5]
        c = ab['manica_c'] if ab.get('manica_c') else ab['maglia']
        corta = ab['manica'] == 'corta'
        r = caps(o, e, 23, 18, c)
        r = (caps(o, e, 17, 14, pel) + caps(o, (o[0] + (e[0] - o[0]) * .62, o[1] + (e[1] - o[1]) * .62), 24, 22, c)) if corta else r
        r += caps(e, w, 14, 10.5, pel) if corta else caps(e, w, 18, 14, c)
        if ab['fasce'] and not corta:
            r += banda(e, w, .3, 17, 6, ab['fasce']) + banda(e, w, .52, 16, 6, ab['fasce'])
        if not corta and not ab['guanti']:
            r += banda(e, w, .97, 14.5, 5, scuro(c, .3))
        m = mano(w[0], w[1], ang, tipo, ab['guanti'] or pel, 1, pol)
        if ab['guanti']:
            m += banda(e, w, 1.0, 15, 7, scuro(ab['guanti'], .25))
        return r + m

    def sta_dietro(b):
        return len(b) > 5 and b[5] == 'dietro'
    out = ombra(0, 2, 62, 11, .38) if ombrina else ''
    out += dietro
    if sta_dietro(bs):
        out += braccio(sS, bs)
    if sta_dietro(bd):
        out += braccio(sD, bd)
    out += gamba(aS, gs, vista != 'f') + gamba(aD, gd, False)
    if ab['gonna']:
        out += poli([(anca[0] - 24, anca[1] - 6), (anca[0] + 24, anca[1] - 6), (anca[0] + 34, anca[1] + 62), (anca[0] - 34, anca[1] + 62)], ab['gonna']) + poli([(anca[0] + 6, anca[1] - 6), (anca[0] + 24, anca[1] - 6), (anca[0] + 34, anca[1] + 62), (anca[0] + 12, anca[1] + 62)], scuro(ab['gonna'], .18))
    # collo
    nx, ny = collo[0] + ux / d * 10 + dx_testa * .4, collo[1] + uy / d * 10
    out += caps((collo[0] - ux / d * 6, collo[1] - uy / d * 6), (nx, ny), 21, 19, scuro(pel, .16), scuro(pel, .3))
    out += busto(anca, collo, W, W * .76 if vista == 'f' else W * .84, ab['maglia'])
    lx, ly = ux / d, uy / d

    def bp(tt, l):
        return anca[0] + ux * tt + px * l, anca[1] + uy * tt + py * l
    if ab['spalline']:
        out += poli([bp(.99, -W * .46), bp(1.02, -W * .1), bp(.78, -W * .1), bp(.74, -W * .5)], ab['spalline']) + poli([bp(.99, W * .46), bp(1.02, W * .1), bp(.78, W * .1), bp(.74, W * .5)], scuro(ab['spalline'], .12))
    if ab['gilet']:
        g = ab['gilet']
        out += poli([bp(1.0, -W * .34), bp(1.0, -W * .12), bp(.72, -1), bp(1.0, W * .12), bp(1.0, W * .34), bp(.7, W * .4), bp(.05, W * .41), bp(-.03, W * .4), bp(-.03, -W * .4), bp(.05, -W * .41), bp(.7, -W * .4)], g)
    if ab['fasce'] and not ab.get('solobraccia'):
        for tt in (.2, .36):
            out += banda(bp(tt - .05, 0), bp(tt + .05, 0), .5, W * .79, 7.4, ab['fasce'])
    if ab['fascia2']:
        out += banda(bp(.23, 0), bp(.33, 0), .5, W * .79, 7.4, ab['fascia2'])
    if ab['zip'] and vista == 'f':
        out += linea([bp(.0, 0), bp(.95, 0)], scuro(ab['maglia'] if not ab['gilet'] else ab['gilet'], .35), 1.6)
    if ab['petto'] and vista == 'f':
        out += scritta(ab['petto'][0], *bp(.62, W * .17), ab['petto'][2] if len(ab['petto']) > 2 else 7.5, ab['petto'][1], largo=W * .3)
    if ab['cintura']:
        out += banda(bp(-.02, 0), bp(.06, 0), .5, W * .8, 8, ab['cintura'])
    if ab['grem']:
        out += poli([bp(.78, -W * .2), bp(.78, W * .2), bp(.3, W * .36), bp(-.45, W * .42), bp(-.45, -W * .42), bp(.3, -W * .36)], ab['grem']) + linea([bp(.78, -W * .2), bp(1.0, -W * .16)], ab['grem'], 4) + linea([bp(.78, W * .2), bp(1.0, W * .16)], ab['grem'], 4)
    if vista == 'f' and not ab.get('scollo'):
        out += poli([bp(1.04, -9), bp(1.04, 9), bp(.93, 0)], ab.get('colletto') or scuro(ab['maglia'], .3))
    out += mezzo
    hx, hy = collo[0] + lx * 33 + dx_testa, collo[1] + ly * 33 + dy_testa
    tt = dict(t or {})
    tt.setdefault('pelle', pel)
    out += testa(hx, hy, **tt)
    out += tra
    if not sta_dietro(bs):
        out += braccio(sS, bs)
    if not sta_dietro(bd):
        out += braccio(sD, bd)
    return gr(out + davanti, x, y, s, flip=flip)


# ---- paesaggio
def cielo(c1, c2, c3=None, h=A):
    return rett(0, 0, L, h, sfuma([(0, c1), (.6, c2), (1, c3 or c2)]))


def nuvola(x, y, s=1, c='#ffffff', o=1):
    om = misto(c, '#5f7fa8', .28)
    f = 'M0 0C-46 2 -50 -44 -10 -44C-4 -80 56 -84 68 -48C98 -62 130 -34 112 -12C124 0 110 2 100 0Z'
    return gr(P(f, om, t='translate(3 5)') + P(f, c) + P('M-30 -22C-28 -38 -12 -42 0 -36C4 -62 34 -72 50 -56C30 -58 16 -46 12 -28C0 -32 -18 -32 -30 -22Z', chiaro(c, .45), o=.55), x, y, s, o=o)


def monti(y, alt, c, passo=160, seme=1, h=A):
    r = random.Random(seme)
    pt = [(-60, y)]
    x = -60
    while x < L + 120:
        x += passo * r.uniform(.6, 1.3)
        pt.append((x, y - alt * r.uniform(.25, 1)))
    return P(curva(pt) + f'L{L + 140} {h}L-60 {h}Z', c)


def chioma(x, y, r, c, k=8, rr=None):
    """Chioma a ciuffi con luce in alto a sinistra."""
    rr = rr or R
    s = ''.join(cer(x + math.cos(a) * r * .62 + 2, y + math.sin(a) * r * .5 + 4, r * rr.uniform(.42, .56), scuro(c, .3)) for a in [i * 6.283 / k for i in range(k)])
    s += ''.join(cer(x + math.cos(a) * r * .55, y + math.sin(a) * r * .44, r * rr.uniform(.4, .54), c if i % 2 else misto(c, '#16351f', .1)) for i, a in enumerate([i * 6.283 / k + .3 for i in range(k)]))
    s += cer(x, y, r * .6, c) + ''.join(cer(x + r * rr.uniform(-.55, .25), y - r * rr.uniform(.0, .6), r * rr.uniform(.13, .24), chiaro(c, .2), o=.75) for _ in range(5))
    s += ''.join(P(f'M{n(x + r * rr.uniform(-.7, .7))} {n(y + r * rr.uniform(-.5, .6))}q4 -6 9 -1', 'none', s=scuro(c, .28), w=2, cap='round', o=.6) for _ in range(6))
    return s


def albero(x, y, s=1, c='#4f8b42', alt=150):
    t = '#7a5638'
    return ombra(x + 12 * s, y, 74 * s, 12 * s, .32) + gr(P(f'M-11 0C-7 -40 -8 -70 -9 -{alt}L9 -{alt}C8 -70 8 -40 14 0Z', scuro(t, .25)) + P(f'M-11 0C-7 -40 -8 -70 -9 -{alt}L2 -{alt}C0 -70 1 -40 2 0Z', t) + linea([(0, -alt * .7), (26, -alt * .98)], t, 7) + chioma(0, -alt - 34, 72, c), x, y, s)


def cipresso(x, y, s=1, c='#2f5f3c'):
    return ombra(x + 6 * s, y, 26 * s, 6 * s, .3) + gr(rett(-4, -16, 8, 18, '#6a4a30') + P('M0 -190C20 -130 26 -60 16 -12Q0 -4 -16 -12C-26 -60 -18 -130 0 -190Z', scuro(c, .22)) + P('M-1 -188C12 -130 16 -60 5 -10Q-8 -6 -15 -13C-24 -60 -17 -130 -1 -188Z', c) + ''.join(P(f'M{a} {b}q5 -9 9 -15', 'none', s=chiaro(c, .2), w=2, cap='round') for a, b in ((-10, -40), (-2, -70), (-8, -100), (0, -130), (2, -36))), x, y, s)


def pino(x, y, s=1, c='#3f7a45'):
    """Pino domestico, a ombrello."""
    t = '#8a5f42'
    r = ombra(x + 10 * s, y, 60 * s, 9 * s, .3)
    f = P('M-8 0C-4 -60 -10 -110 -4 -170L6 -170C4 -110 6 -60 9 0Z', t) + P('M2 0C4 -60 1 -110 2 -170L6 -170C4 -110 6 -60 9 0Z', scuro(t, .25)) + linea([(0, -130), (-38, -186)], t, 6) + linea([(0, -140), (38, -188)], t, 6) + linea([(0, -150), (4, -196)], t, 6)
    f += ''.join(ell(a, b + 7, q, w, scuro(c, .28)) for a, b, q, w in ((-46, -192, 46, 20), (46, -194, 46, 20), (0, -204, 62, 28))) + ''.join(ell(a, b, q, w, c) for a, b, q, w in ((-46, -196, 46, 19), (46, -198, 46, 19), (0, -210, 62, 27)))
    f += ''.join(ell(a, b, q, w, chiaro(c, .18), o=.8) for a, b, q, w in ((-52, -204, 18, 6), (-8, -224, 26, 8), (40, -207, 18, 6)))
    return r + gr(f, x, y, s)


def cespuglio(x, y, s=1, c='#5c9a48', fiori=None):
    f = ''.join(cer(a, b + 3, r, scuro(c, .28)) for a, b, r in ((-30, -14, 20), (30, -13, 19), (0, -22, 26))) + ''.join(cer(a, b, r, c) for a, b, r in ((-30, -17, 18), (30, -16, 17), (0, -26, 24))) + ''.join(cer(a, b, 6, chiaro(c, .22), o=.8) for a, b in ((-34, -25), (-6, -38), (24, -24), (8, -22)))
    if fiori:
        f += ''.join(cer(a, b, 3.6, fiori) + cer(a, b, 1.4, '#fff3b0') for a, b in ((-38, -14), (-20, -24), (-4, -14), (12, -33), (26, -12), (38, -20)))
    return ombra(x, y, 56 * s, 9 * s, .3) + gr(f, x, y, s)


def erba(x0, y0, x1, y1, q, c='#4c8a3e', fiori=(), sc=1):
    """Ciuffi d'erba e fiorellini sparsi in un rettangolo: danno a ogni pezzo il suo segno."""
    s = {}
    for _ in range(q):
        x, y = R.uniform(x0, x1), R.uniform(y0, y1)
        k = (0.7 + .8 * (y - y0) / max(1, y1 - y0)) * sc
        col = R.choice([c, chiaro(c, .2), scuro(c, .2)])
        s.setdefault(col, []).append(f'M{n(x)} {n(y)}q{n(-3 * k)} {n(-8 * k)} {n(-7 * k)} {n(-11 * k)}M{n(x + 2)} {n(y)}q0 {n(-9 * k)} {n(1 * k)} {n(-15 * k)}M{n(x + 4)} {n(y)}q{n(3 * k)} {n(-7 * k)} {n(8 * k)} {n(-10 * k)}')
    o = ''.join(P(''.join(v), 'none', s=k, w=2.4 * sc, cap='round') for k, v in s.items())
    for col in fiori:
        for _ in range(max(3, q // 9)):
            x, y = R.uniform(x0, x1), R.uniform(y0, y1)
            k = (0.8 + .7 * (y - y0) / max(1, y1 - y0)) * sc
            o += ''.join(cer(x + math.cos(a) * 3.6 * k, y + math.sin(a) * 3.6 * k, 2.5 * k, col) for a in (0, 1.26, 2.51, 3.77, 5.03)) + cer(x, y, 2.1 * k, '#f7c531')
    return o


def sasso(x, y, s=1, c='#a9a79f'):
    return gr(ombra(3, 2, 30, 7, .35) + P('M-26 0C-28 -14 -14 -24 2 -23C18 -22 28 -10 26 0Z', scuro(c, .2)) + P('M-24 -3C-24 -14 -12 -22 2 -21C10 -20 14 -12 6 -8C-4 -3 -14 -5 -24 -3Z', c), x, y, s)


def tetto(x, y, w, h, c='#c0603f', sb=10):
    """Falda di tegole viste di fronte, a trapezio."""
    o = poli([(x - sb, y), (x + w + sb, y), (x + w - w * .07, y - h), (x + w * .07, y - h)], c)
    righe = max(3, int(h / 11))
    d = ''
    for i in range(righe):
        t = i / righe
        yy, xa, xb = y - h * t, x - sb + (w * .07 + sb) * t, x + w + sb - (w * .07 + sb) * t
        k = max(3, int((xb - xa) / 15))
        p = (xb - xa) / k
        d += f'M{n(xa)} {n(yy)}' + ''.join(f'q{n(p / 2)} {n(7)} {n(p)} 0' for _ in range(k))
    return o + P(d, 'none', s=scuro(c, .32), w=2) + rett(x - sb, y - 1, w + 2 * sb, 7, scuro(c, .45), 2) + rett(x + w * .07 - 3, y - h - 6, w * .86 + 6, 9, chiaro(c, .12), 4)


def finestra(x, y, w=34, h=46, persiane='#4c7a55', luce=False, fiori=True):
    v = sfuma([(0, '#fff0b3'), (1, '#f4bf55')]) if luce else sfuma([(0, '#9fc9e6'), (1, '#4d7fa6')])
    s = rett(x - 4, y - 4, w + 8, h + 8, '#f7f1e4', 2) + rett(x, y, w, h, v) + linea([(x + w / 2, y), (x + w / 2, y + h)], '#f7f1e4', 3) + linea([(x, y + h * .4), (x + w, y + h * .4)], '#f7f1e4', 3) + P(f'M{n(x + 4)} {n(y + h * .36)}l{n(w * .28)} {n(-h * .26)}', 'none', s='#fff', w=3, o=.55)
    if persiane:
        p = w * .46
        for q in (x - 6 - p, x + w + 6):
            s += rett(q, y - 3, p, h + 6, persiane, 2) + P(''.join(f'M{n(q + 3)} {n(y + 3 + k * 6)}h{n(p - 6)}' for k in range(int((h - 2) / 6))), 'none', s=scuro(persiane, .3), w=1.6)
    s += rett(x - 8, y + h + 4, w + 16, 5, '#e2d6bd', 1)
    if fiori:
        s += rett(x - 4, y + h - 5, w + 8, 10, '#a85a34', 2) + ''.join(cer(x - 1 + k * (w + 2) / 6, y + h - 8 - (k % 2) * 4, 4.4, '#4f8b42') + cer(x + k * (w + 2) / 6, y + h - 11 - (k % 2) * 3, 2.8, R.choice(['#e04848', '#f2a9c0', '#ffffff', '#f0c02f'])) for k in range(7))
    return s


def porta(x, y, w=40, h=78, c='#7a4a2c'):
    return rett(x - 5, y - h - 5, w + 10, h + 5, '#efe4cd', 2) + rett(x, y - h, w, h, c) + rett(x + 5, y - h + 7, w / 2 - 8, h * .38, scuro(c, .22), 2) + rett(x + w / 2 + 3, y - h + 7, w / 2 - 8, h * .38, scuro(c, .22), 2) + rett(x + 5, y - h * .48, w / 2 - 8, h * .4, scuro(c, .22), 2) + rett(x + w / 2 + 3, y - h * .48, w / 2 - 8, h * .4, scuro(c, .22), 2) + cer(x + w / 2 + 5, y - h * .48, 2.8, '#f0c96a')


def casa(x, y, w=190, piani=2, c='#eccb9a', tc='#c0603f', pers='#4c7a55', luci=0, col=None, conporta=True, camino=True, fiori=True):
    h = piani * 78 + 14
    s = ombra(x + w / 2 + 12, y + 2, w * .62, 11, .3)
    s += rett(x, y - h, w, h, sfuma([(0, chiaro(c, .16)), (1, c)], 0, 0, 1, 1)) + rett(x + w * .86, y - h, w * .14, h, scuro(c, .2), o=.45) + rett(x, y - 15, w, 15, scuro(c, .28))
    s += ''.join(rett(R.uniform(x + 6, x + w - 26), R.uniform(y - h + 8, y - 26), 15, 6, scuro(c, .14), 1, o=.6) for _ in range(6))
    col = col or max(2, int(w / 78))
    p = w / col
    for r in range(piani):
        for k in range(col):
            if r == 0 and conporta and k == col // 2:
                s += porta(x + p * (k + .5) - 20, y, 40, 72, R.choice(['#7a4a2c', '#2f5d72', '#5a6b3a']))
                continue
            s += finestra(x + p * (k + .5) - 14, y - 78 * r - 64, 28, 38, pers, R.random() < luci, fiori and r > 0)
    if camino:
        s += rett(x + w * .68, y - h - 66, 22, 44, '#b98058') + rett(x + w * .68 - 4, y - h - 71, 30, 9, '#8c5a3a', 2)
    return s + tetto(x, y - h, w, 50, tc)


def lampione(x, y, s=1, acceso=False):
    f = rett(-9, -8, 18, 8, '#3a4652', 2) + rett(-3, -150, 6, 145, '#4b5865') + rett(-3, -150, 2, 145, '#7f8c99') + P('M0 -148C2 -172 26 -176 34 -164', 'none', s='#4b5865', w=5) + P('M24 -166L46 -166L41 -148L29 -148Z', '#ffe9a6' if acceso else '#dfe8ee') + P('M22 -166L48 -166L42 -176L28 -176Z', '#3a4652')
    if acceso:
        f = ell(35, -150, 90, 80, sfuma([(0, ('#ffe59a', .6)), (1, ('#ffe59a', 0))], raggio=True)) + f
    return ombra(x, y, 18 * s, 5 * s, .3) + gr(f, x, y, s)


def staccionata(x0, x1, y, h=46, c='#b88a5c', passo=46):
    s = linea([(x0, y - h * .72), (x1, y - h * .72)], c, 7) + linea([(x0, y - h * .34), (x1, y - h * .34)], scuro(c, .12), 7)
    x = x0
    while x <= x1:
        s += rett(x - 5, y - h, 10, h + 3, scuro(c, .25), 2) + rett(x - 5, y - h, 6, h + 3, c, 2)
        x += passo
    return s


def pioggia(q, x0=0, y0=0, x1=L, y1=A, c='#dcebf8', o=.55, lu=46, pend=.28):
    a, b = '', ''
    for i in range(q):
        x, y, k = R.uniform(x0, x1), R.uniform(y0, y1), R.uniform(.5, 1)
        t = f'M{n(x)} {n(y)}l{n(-lu * k * pend)} {n(lu * k)}'
        if i % 2:
            a += t
        else:
            b += t
    return P(a, 'none', s=c, w=2.6, cap='round', o=o) + P(b, 'none', s=c, w=1.6, cap='round', o=o * .75)


def pozza(x, y, a, b, c='#6f93ad'):
    return ell(x, y, a, b, scuro(c, .25)) + ell(x, y - 1.5, a * .95, b * .88, c) + P(f'M{n(x - a * .6)} {n(y - b * .2)}q{n(a * .3)} {n(-b * .4)} {n(a * .6)} 0M{n(x - a * .1)} {n(y + b * .35)}q{n(a * .25)} {n(-b * .3)} {n(a * .55)} 0', 'none', s='#e9f4fb', w=2.4, cap='round', o=.8)


def casetta(x, y, s=.4, w=190, piani=2, c='#eccb9a', **k):
    return gr(casa(0, 0, w, piani, c, **k), x, y, s)


def chiesa(x, y, s=1, c='#ecd9b4', tc='#b9573a'):
    f = rett(-70, -120, 140, 120, c) + rett(40, -120, 30, 120, scuro(c, .18), o=.5) + poli([(-82, -118), (0, -176), (82, -118)], tc) + poli([(-60, -120), (0, -160), (60, -120)], chiaro(c, .2)) + cer(0, -136, 12, '#5f86a3', s='#f7f1e4', w=3) + porta(-18, 0, 36, 62)
    f += rett(74, -210, 46, 210, chiaro(c, .1)) + rett(106, -210, 14, 210, scuro(c, .2), o=.5) + rett(84, -192, 26, 34, '#4b4038', 12) + P('M90 -166c0 -18 14 -18 14 0Z', '#d8a73f') + poli([(68, -208), (97, -262), (126, -208)], tc) + linea([(97, -262), (97, -284)], '#5b5247', 3) + linea([(90, -276), (104, -276)], '#5b5247', 3) + cer(97, -132, 11, '#fffdf6', s='#5b5247', w=2.4) + linea([(97, -132), (97, -139)], '#5b5247', 2) + linea([(97, -132), (102, -130)], '#5b5247', 2)
    return ombra(x + 20 * s, y, 110 * s, 9 * s, .25) + gr(f, x, y, s)


def prato(y0, y1, c, q=26):
    """Campi a strisce e macchie sulla collina: tolgono il vuoto al fondale."""
    s = ''
    for _ in range(q):
        x, y = R.uniform(-40, 1600), R.uniform(y0, y1)
        a, b = R.uniform(40, 130), R.uniform(8, 20)
        s += ell(x, y, a, b, R.choice([chiaro(c, .12), scuro(c, .1), misto(c, '#d9c26a', .25)]), o=.6)
    for _ in range(q // 3):
        x, y = R.uniform(0, 1500), R.uniform(y0, y1)
        s += P(''.join(f'M{n(x)} {n(y + k * 6)}q40 {-8 - k} 90 0' for k in range(4)), 'none', s=scuro(c, .22), w=2, o=.5)
    return s


def fiamma(x, y, s=1):
    return gr(P('M0 0C-30 -4 -30 -34 -16 -50C-16 -38 -8 -36 -8 -46C-10 -68 4 -84 14 -96C10 -72 30 -62 28 -34C27 -12 18 0 0 0Z', '#e2452b') + P('M2 0C-18 -4 -18 -26 -8 -36C-6 -28 0 -30 0 -40C2 -54 8 -60 12 -66C10 -50 22 -42 20 -24C19 -8 12 0 2 0Z', '#f5932b') + P('M4 0C-8 -4 -6 -18 2 -28C4 -36 6 -38 8 -40C8 -30 14 -24 13 -14C12 -4 10 0 4 0Z', '#ffe06b'), x, y, s)


def fumo(x, y, s=1, c='#8d8f98', o=.85, k=9, verso=1):
    a = ''
    for i in range(k):
        q = i / k
        a += cer(x + verso * (q * 210 + R.uniform(-14, 14)) * s, y - (q * 300 + R.uniform(-10, 10)) * s, (26 + q * 66) * s, misto(scuro(c, .25), chiaro(c, .35), q), o=o * (1 - q * .45))
    return a


def elicottero(x, y, s=1, c='#d3202a', benna=True):
    f = ell(0, -62, 190, 6, '#4b5865', o=.5) + linea([(-180, -62), (180, -62)], '#39414d', 4) + rett(-5, -66, 10, 24, '#39414d')
    f += P('M58 -22L210 -34L214 -24L66 10Z', c) + P('M196 -34L214 -74L228 -72L220 -24Z', scuro(c, .2)) + cer(216, -44, 20, 'none', s='#39414d', w=3) + linea([(204, -58), (228, -30)], '#39414d', 3)
    f += P('M-96 4C-96 -30 -60 -46 -10 -46C44 -46 74 -30 74 -4C74 24 30 34 -20 34C-70 34 -96 26 -96 4Z', scuro(c, .22)) + P('M-96 2C-96 -30 -60 -46 -10 -46C44 -46 74 -30 74 -6C50 20 -60 24 -96 2Z', c)
    f += vetro([(-90, -2), (-72, -32), (-38, -38), (-38, -2)]) + vetro([(-28, -38), (2, -38), (2, -6), (-28, -6)]) + rett(-88, 8, 158, 9, '#fff') + linea([(-70, 50), (56, 50)], '#39414d', 5) + linea([(-46, 32), (-50, 50)], '#39414d', 4) + linea([(30, 32), (36, 50)], '#39414d', 4)
    if benna:
        f += linea([(-4, 34), (-4, 150)], '#39414d', 2.4) + linea([(-4, 130), (-26, 158)], '#39414d', 2) + linea([(-4, 130), (18, 158)], '#39414d', 2) + P('M-32 156L24 156L16 206L-24 206Z', '#e2452b') + P('M8 156L24 156L16 206L4 206Z', '#a82e1b') + ell(-4, 156, 28, 6, '#7fb9dc')
    return gr(f, x, y, s)


# ---- mezzi
def ruota(x, y, r=38, c='#c8ced6'):
    s = cer(x, y, r, '#1b1e24') + cer(x, y, r * .93, '#2c3038') + cer(x, y, r * .64, '#14161b') + cer(x, y, r * .6, c) + cer(x, y, r * .5, scuro(c, .18))
    s += ''.join(linea([(x + math.cos(a) * r * .14, y + math.sin(a) * r * .14), (x + math.cos(a) * r * .52, y + math.sin(a) * r * .52)], c, r * .17) for a in [i * 1.2566 - 1.57 for i in range(5)])
    return s + cer(x, y, r * .15, '#5c6672') + P(''.join(f'M{n(x + math.cos(a) * r * .8)} {n(y + math.sin(a) * r * .8)}L{n(x + math.cos(a) * r * .95)} {n(y + math.sin(a) * r * .95)}' for a in [i * .524 for i in range(12)]), 'none', s='#454b56', w=3)


def vetro(pt, c1='#b8dcf0', c2='#4f7d9c'):
    xs = [p[0] for p in pt]
    ys = [p[1] for p in pt]
    s = poli(pt, sfuma([(0, c1), (1, c2)], 0, 0, .6, 1), s='#27303c', w=3, giunti='round')
    w, h = max(xs) - min(xs), max(ys) - min(ys)
    cx, cy = min(xs) + w * .36, min(ys) + h * .22
    return s + P(f'M{n(cx)} {n(cy)}l{n(-h * .2)} {n(h * .5)}M{n(cx + w * .16)} {n(cy)}l{n(-h * .26)} {n(h * .62)}', 'none', s='#fff', w=4, cap='round', o=.55)


def lampeggiante(x, y, w=70, c='#2f7bff', acceso=True):
    s = ''
    if acceso:
        s += ell(x + w / 2, y - 6, w * 1.1, 46, sfuma([(0, ('#7fb4ff', .75)), (1, ('#7fb4ff', 0))], raggio=True))
    return s + rett(x - 3, y - 3, w + 6, 6, '#39414d', 2) + rett(x, y - 16, w, 15, c, 6) + rett(x + 6, y - 14, w * .3, 4, '#d8e9ff', 2, o=.9) + rett(x + w * .44, y - 16, w * .12, 15, '#e9eef5')


def pickup(x, y, s=1, flip=False, c='#c4242b', fascia='#ffffff', testo=None, testo_c='#ffffff', tetto_c=None, carico='', acceso=True):
    """Fuoristrada con cassone, di fianco, muso a destra; y è la strada. Lungo circa 420."""
    o = scuro(c, .24)
    b = ombra(212, 2, 250, 16, .5) + carico
    b += P('M4 -52L4 -112Q4 -120 12 -120L150 -120L150 -52Z', o) + P('M4 -60L4 -112Q4 -120 12 -120L150 -120L150 -60Z', c) + rett(2, -124, 150, 8, scuro(c, .4), 3)
    b += P('M146 -46L146 -128C150 -170 158 -184 176 -188L262 -188C278 -187 290 -172 308 -132L388 -120C412 -114 420 -98 420 -76L420 -46Z', o)
    b += P('M146 -56L146 -128C150 -170 158 -184 176 -188L262 -188C278 -187 290 -172 308 -132L388 -120C410 -114 417 -98 417 -80L400 -60Z', c)
    if tetto_c:
        b += P('M152 -152C157 -180 162 -186 176 -189L262 -189C276 -188 284 -178 296 -154Z', tetto_c)
    b += vetro([(160, -134), (168, -172), (212, -176), (212, -134)]) + vetro([(222, -134), (222, -176), (260, -175), (284, -134)])
    b += P('M216 -184L216 -54M150 -128L306 -128M300 -56L300 -126', 'none', s=scuro(c, .45), w=2.4) + rett(190, -118, 17, 6, '#22262d', 3) + rett(270, -118, 17, 6, '#22262d', 3)
    b += rett(4, -104, 412, 14, fascia) + P(''.join(f'M{k} -104l10 0l-8 14l-10 0Z' for k in range(20, 410, 30)), misto(fascia, c, .55), o=.8)
    if testo:
        b += gr(scritta(testo, 0, 0, 20, testo_c, largo=130), 222, -66, flip=flip)
    b += P('M388 -110L412 -104L416 -90L392 -94Z', '#fff6d2', s='#39414d', w=2) + rett(2, -96, 9, 22, '#e23a30', 2) + rett(394, -62, 32, 17, '#2a2f38', 5) + rett(-4, -62, 28, 15, '#2a2f38', 5)
    b += P('M290 -138l16 -6l6 14l-16 4Z', '#2a2f38') + rett(140, -48, 150, 8, '#2a2f38', 3)
    b += P('M40 -44a46 46 0 0 1 92 0ZM306 -44a46 46 0 0 1 92 0Z', '#15181d') + ruota(86, -36, 36) + ruota(352, -36, 36) + lampeggiante(186, -190, 62, acceso=acceso)
    return gr(b, x + (420 * s if flip else 0), y, s, flip=flip)


def autobotte(x, y, s=1, flip=False, c='#c4242b', testo=None, testo_c='#ffffff', fascia='#f3f5f8', acceso=True):
    """Camion con cisterna antincendio, muso a destra. Lungo circa 640."""
    o = scuro(c, .24)
    b = ombra(320, 2, 360, 20, .5) + rett(8, -78, 620, 22, '#2a2f38', 4)
    b += rett(6, -232, 424, 160, o, 12) + rett(6, -232, 424, 148, c, 12) + rett(6, -232, 424, 14, chiaro(c, .25), 7)
    for k in range(3):  # serrande
        xx = 24 + k * 96
        b += rett(xx, -198, 84, 92, '#8b96a3', 5) + rett(xx + 3, -195, 78, 86, '#cfd6de', 4) + P(''.join(f'M{xx + 5} {-188 + j * 9}h74' for j in range(9)), 'none', s='#9aa6b3', w=2) + rett(xx + 28, -116, 28, 6, '#5d6874', 3)
    b += rett(318, -196, 100, 88, scuro(c, .42), 6) + cer(346, -150, 19, '#d7dde4', s='#5d6874', w=5) + cer(346, -150, 6, '#5d6874') + ''.join(cer(386 + 18 * (k % 2), -176 + 24 * (k // 2), 6.5, '#e8edf2', s='#5d6874', w=2.5) for k in range(6))
    b += rett(6, -100, 424, 15, fascia) + P(''.join(f'M{k} -100l11 0l-9 15l-11 0Z' for k in range(24, 420, 32)), misto(fascia, c, .6), o=.85)
    b += linea([(30, -248), (404, -248)], '#9fb0c0', 5) + linea([(30, -258), (404, -258)], '#c9d3dd', 5) + ''.join(linea([(k, -258), (k, -234)], '#9fb0c0', 4) for k in range(40, 404, 40))
    b += P('M438 -56L438 -214Q440 -236 462 -236L560 -236C590 -236 602 -218 612 -170L632 -140Q636 -130 636 -116L636 -56Z', o) + P('M438 -66L438 -214Q440 -236 462 -236L556 -236C586 -236 597 -218 606 -170L626 -140L626 -66Z', c)
    b += vetro([(456, -158), (456, -216), (516, -216), (516, -158)]) + vetro([(530, -158), (530, -216), (562, -216), (596, -158)]) + P('M522 -230L522 -62M448 -150L612 -150', 'none', s=scuro(c, .45), w=3) + rett(490, -140, 20, 7, '#22262d', 3)
    if testo:
        b += gr(scritta(testo, 0, 0, 20, testo_c, largo=100), 496, -104, flip=flip)
    b += P('M602 -118L634 -114L634 -94L602 -98Z', '#fff6d2', s='#39414d', w=2) + rett(588, -74, 54, 24, '#e9edf1', 5) + rett(588, -60, 54, 10, '#aab4bf', 3) + rett(0, -84, 10, 26, '#e23a30', 2) + P('M604 -176l20 -4l2 40l-16 2Z', '#2a2f38')
    b += ''.join(P(f'M{k - 56} -50a56 54 0 0 1 112 0Z', '#15181d') + ruota(k, -42, 42) for k in (88, 196, 534)) + lampeggiante(470, -238, 84, acceso=acceso)
    return gr(b, x + (640 * s if flip else 0), y, s, flip=flip)


def auto(x, y, s=1, flip=False, c='#3f84c4', bagagli=False):
    o = scuro(c, .24)
    b = ombra(150, 2, 180, 12, .45) + P('M6 -34C4 -62 10 -70 36 -76L74 -116Q82 -124 96 -124L182 -124Q196 -124 206 -114L240 -78C280 -74 296 -66 296 -44L296 -30L6 -30Z', o) + P('M6 -40C4 -62 10 -70 36 -76L74 -116Q82 -124 96 -124L182 -124Q196 -124 206 -114L240 -78C280 -74 294 -66 294 -48L280 -38Z', c)
    b += vetro([(58, -80), (86, -112), (134, -112), (134, -80)]) + vetro([(144, -80), (144, -112), (186, -112), (216, -80)]) + P('M139 -118L139 -36M44 -74L240 -74', 'none', s=scuro(c, .45), w=2) + rett(112, -66, 15, 5, '#22262d', 2) + rett(200, -66, 15, 5, '#22262d', 2)
    b += P('M268 -66L292 -58L292 -48L270 -54Z', '#fff6d2', s='#39414d', w=1.6) + rett(4, -62, 9, 15, '#e23a30', 2) + rett(276, -40, 26, 12, '#2a2f38', 4) + rett(0, -40, 24, 12, '#2a2f38', 4)
    if bagagli:
        b += linea([(84, -128), (196, -128)], '#39414d', 5) + rett(90, -156, 46, 27, '#a85a34', 4) + rett(142, -150, 46, 21, '#3b6f9c', 4) + rett(108, -161, 12, 6, '#5a3522', 2)
    b += P('M34 -30a34 34 0 0 1 68 0ZM204 -30a34 34 0 0 1 68 0Z', '#15181d') + ruota(68, -27, 27) + ruota(238, -27, 27)
    return gr(b, x + (300 * s if flip else 0), y, s, flip=flip)


def cono(x, y, s=1):
    return ombra(x, y, 24 * s, 6 * s, .35) + gr(rett(-20, -6, 40, 8, '#b8331f', 2) + P('M-13 -6L-3.5 -54Q0 -58 3.5 -54L13 -6Z', '#e2452b') + P('M-10.6 -18L10.6 -18L8.6 -28L-8.6 -28ZM-7.4 -34L7.4 -34L5.6 -43L-5.6 -43Z', '#fff') + P('M-8 -10L-1 -50', 'none', s='#ff9a80', w=3, o=.7), x, y, s)


def transenna(x, y, s=1, c='#d3202a'):
    f = linea([(8, 0), (16, -72)], '#8793a0', 6) + linea([(24, 0), (16, -72)], '#aab5c0', 6) + linea([(120, 0), (128, -72)], '#8793a0', 6) + linea([(136, 0), (128, -72)], '#aab5c0', 6)
    for yy in (-68, -38):
        f += rett(0, yy, 144, 20, '#fff', 3) + P(''.join(f'M{k} {yy}h17l-12 20h-17Z' for k in range(14, 140, 34)), c)
    return ombra(x + 72 * s, y, 84 * s, 7 * s, .35) + gr(f, x, y, s)


# ---- animali
def cane(x, y, s=1, flip=False, c='#b9813f', pett='#1c2b52', corre=False):
    o = scuro(c, .25)
    f = ombra(0, 2, 62, 8, .35) + P('M-50 -52C-74 -60 -80 -78 -74 -92C-64 -84 -60 -72 -42 -62Z', o)
    for a, b, k in (((-38, -40), (-46 if corre else -40, 0), o), ((34, -40), (48 if corre else 30, 0), o), ((-30, -40), (-20 if corre else -28, 0), c), ((42, -40), (30 if corre else 42, 0), c)):
        f += caps(a, b, 15, 9, k) + ell(b[0] + 4, b[1] - 2, 8, 4.4, k)
    f += P('M-54 -52C-56 -74 -30 -78 0 -74C30 -80 52 -76 54 -54C54 -38 34 -34 0 -38C-30 -32 -52 -34 -54 -52Z', o) + P('M-52 -54C-52 -73 -28 -76 0 -72C30 -78 50 -74 51 -56C30 -46 -20 -44 -52 -54Z', c)
    f += P('M36 -62L48 -96L70 -84L56 -48Z', c) + P('M44 -94C44 -114 70 -120 80 -104L102 -98C108 -94 104 -84 96 -84L74 -80C58 -76 44 -80 44 -94Z', c) + P('M50 -104C40 -108 34 -88 42 -76C52 -78 58 -92 58 -102Z', o) + cer(76, -101, 2.8, '#1c1a20') + cer(77, -102, .9, '#fff') + ell(102, -95, 4.6, 3.6, '#1c1a20') + P('M84 -85q8 2 13 -3', 'none', s='#6a3b2a', w=1.8, cap='round') + P('M78 -82q2 9 7 8q4 -2 2 -9Z', '#e0697a')
    if pett:
        f += P('M14 -76L32 -77L34 -38L16 -38Z', pett) + P('M30 -74L54 -62L50 -54L30 -62Z', pett) + rett(15, -60, 18, 6, '#eef1f4') + cer(20, -78, 3, '#c8ced6') + linea([(40, -70), (52, -84)], '#d3202a', 4)
    return gr(f, x, y, s, flip=flip)


def gatto(x, y, s=1, c='#8a8f99', flip=False):
    o = scuro(c, .25)
    f = ombra(0, 1, 30, 6, .3) + P('M18 -6C42 -4 40 -34 28 -40', 'none', s=o, w=7, cap='round') + P('M-20 0C-24 -28 -14 -44 2 -44C20 -42 26 -20 22 0Z', o) + P('M-20 0C-22 -28 -14 -42 0 -43C10 -40 12 -20 8 0Z', c)
    f += gr(P('M-20 -62L-18 -80L-8 -70L2 -70L12 -80L14 -60C14 -46 -20 -46 -20 -62Z', c) + P('M-16 -74L-15 -66L-11 -69ZM9 -74L9 -66L5 -69Z', '#e7a3a8') + cer(-9, -60, 2.5, '#22301f') + cer(4, -60, 2.5, '#22301f') + P('M-4.5 -55.5l2 2l2 -2Z', '#d0737d') + P('M-16 -55h-9M-16 -52l-8 2M10 -55h9M10 -52l8 2', 'none', s='#fff', w=1.2, o=.8), 0, 15) + ''.join(ell(k, -2, 6, 4, chiaro(c, .25)) for k in (-12, 2))
    return gr(f, x, y, s, flip=flip)


def uccelli(pt, c='#3b4d61'):
    return P(''.join(f'M{x - 13 * k} {y}q{6 * k} {-9 * k} {13 * k} 0q{7 * k} {-9 * k} {13 * k} 0' for x, y, k in pt), 'none', s=c, w=3, cap='round')


def farfalla(x, y, c='#f0c02f', s=1):
    return gr(ell(-6, -5, 6, 7, c) + ell(6, -5, 6, 7, c) + ell(-4, 5, 4, 5, scuro(c, .15)) + ell(4, 5, 4, 5, scuro(c, .15)) + linea([(0, -8), (0, 8)], '#3a2a20', 2), x, y, s, 15)


# ---- interni e oggetti
def pavimento(y, c='#c98f5c', righe=7, h=A):
    """Parquet in leggera prospettiva."""
    s = rett(0, y, L, h - y, sfuma([(0, scuro(c, .18)), (1, c)]))
    yy, k, d = y, 0, ''
    while yy < h:
        passo = 22 + k * 9
        d += f'M0 {n(yy)}H{L}'
        x = R.uniform(-200, 0)
        while x < L:
            x += R.uniform(170, 330)
            d += f'M{n(x)} {n(yy)}v{n(passo)}'
            if R.random() < .5:
                s += rett(x, yy, R.uniform(90, 200), passo, R.choice([chiaro(c, .1), scuro(c, .1), misto(c, '#a8683c', .3)]), o=.55)
        yy += passo
        k += 1
    return s + P(d, 'none', s=scuro(c, .32), w=2, o=.7)


def mattonelle(y, c1='#e8ecef', c2='#d3dbe1', h=A, px=800):
    s = rett(0, y, L, h - y, c1)
    righe, yy, k = [], y, 0
    while yy < h:
        p = 20 * 1.42 ** k
        righe.append((yy, min(h, yy + p)))
        yy += p
        k += 1
    for r, (a, b) in enumerate(righe):
        fa, fb = (a - y + 90) / 90, (b - y + 90) / 90
        for i in range(-14, 14):
            if (i + r) % 2:
                xa, xb = px + i * 62 * fa, px + (i + 1) * 62 * fa
                xc, xd = px + (i + 1) * 62 * fb, px + i * 62 * fb
                if max(xa, xb, xc, xd) > 0 and min(xa, xb, xc, xd) < L:
                    s += poli([(max(-5, min(L + 5, q)), w) for q, w in ((xa, a), (xb, a), (xc, b), (xd, b))], c2)
    return s


def quadro(x, y, w, h, dentro, c='#8a5f3c'):
    return rett(x + 4, y + 5, w, h, '#0b1d33', 2, o=.18) + rett(x, y, w, h, c, 2) + rett(x + 5, y + 5, w - 10, h - 10, '#fffdf6') + dentro


def libreria(x, y, w, h, piani=4, c='#a4703f'):
    s = ombra(x + w / 2, y + 2, w * .56, 9, .3) + rett(x, y - h, w, h, scuro(c, .28), 4) + rett(x, y - h, w, 9, c, 3)
    p = h / piani
    tinte = ['#c8443c', '#3a78b0', '#e0ad3e', '#4e8f57', '#7b5a46', '#e9e2d2', '#2f5d72', '#a8433f', '#8fb5cf']
    for k in range(piani):
        yb = y - h + p * (k + 1) - 7
        s += rett(x + 7, yb, w - 14, 7, c)
        q = x + 12
        while q < x + w - 22:
            r = R.random()
            lw, lh = R.uniform(8, 15), p * R.uniform(.52, .76)
            if r < .84:
                t = R.choice(tinte)
                s += rett(q, yb - lh, lw, lh, t, 1) + rett(q + 2, yb - lh * .82, lw - 4, 4, chiaro(t, .5))
                q += lw + 1.5
            elif r < .92 and q < x + w - 60:
                s += P(f'M{n(q + 4)} {n(yb)}l4 -16h16l4 16Z', '#b85f38') + chioma(q + 16, yb - 28, 15, '#5c9a48', 6)
                q += 36
            else:
                q += 14
    return s + rett(x, y - h, 7, h, c, 2) + rett(x + w - 7, y - h, 7, h, scuro(c, .12), 2)


def pianta(x, y, s=1, vaso='#c0603f', c='#4f9150'):
    f = ''.join(P(f'M0 -44C{n(a * .3)} {n(b * .6 - 44)} {n(a * .7)} {n(b - 50)} {a} {b - 44}C{n(a * .9 + 8)} {n(b * .5 - 30)} {n(a * .4 + 6)} {n(b * .3 - 40)} 0 -44Z', t) for a, b, t in ((-50, -46, scuro(c, .2)), (50, -52, scuro(c, .2)), (-34, -86, c), (32, -92, c), (0, -108, chiaro(c, .1)), (-58, -14, c), (56, -18, chiaro(c, .1))))
    return ombra(x, y, 40 * s, 8 * s, .3) + gr(f + P('M-24 -46L24 -46L17 0L-17 0Z', vaso) + P('M4 -46L24 -46L17 0L2 0Z', scuro(vaso, .2)) + rett(-28, -54, 56, 12, chiaro(vaso, .12), 3), x, y, s)


def sedia(x, y, s=1, c='#3a78b0', flip=False, om=True):
    f = linea([(-28, 0), (-24, -58)], '#8793a0', 6) + linea([(28, 0), (24, -58)], '#8793a0', 6) + linea([(-20, -4), (-18, -56)], '#aab5c0', 4) + rett(-34, -66, 68, 12, scuro(c, .15), 5) + rett(-34, -69, 68, 9, c, 4) + linea([(-28, -66), (-32, -130)], '#8793a0', 6) + rett(-37, -138, 11, 54, c, 5)
    return gr((ombra(0, 2, 44, 7, .32) if om else '') + f, x, y, s, flip=flip)


def tavolo(x, y, w, h=92, c='#b67a48', sp=14, gambe=True):
    s = ombra(x + w / 2, y + 2, w * .58, 12, .32)
    if gambe:
        for q in (x + 14, x + w - 28):
            s += rett(q, y - h + sp, 14, h - sp, scuro(c, .28), 2) + rett(q, y - h + sp, 7, h - sp, scuro(c, .1), 2)
    return s + rett(x, y - h, w, sp, scuro(c, .2), 4) + rett(x, y - h - 3, w, sp - 3, c, 4) + rett(x + 10, y - h - 1, w * .4, 3, chiaro(c, .35), 1, o=.7)


def finestrone(x, y, w, h, dentro, tenda=None):
    """Finestra grande dall'interno, con ciò che si vede fuori (ritagliato)."""
    i = f'c{len(_defs)}'
    _defs.append(f'<clipPath id="{i}"><rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}"/></clipPath>')
    s = rett(x - 14, y - 14, w + 28, h + 28, '#f5efe2', 4) + f'<g clip-path="url(#{i})">{dentro}</g>' + P(f'M{n(x + w * .1)} {n(y + h * .55)}l{n(w * .16)} {n(-h * .42)}M{n(x + w * .18)} {n(y + h * .62)}l{n(w * .2)} {n(-h * .5)}', 'none', s='#fff', w=9, cap='round', o=.24)
    s += linea([(x + w / 2, y), (x + w / 2, y + h)], '#f5efe2', 10, cap='butt') + linea([(x, y + h * .36), (x + w, y + h * .36)], '#f5efe2', 7, cap='butt') + rett(x - 24, y + h + 12, w + 48, 13, '#e6dcc6', 3) + P(f'M{n(x - 14)} {n(y + h + 14)}h{n(w + 28)}', 'none', s='#c4b798', w=2)
    if tenda:
        t2 = scuro(tenda, .18)
        for q, v in ((x - 20, 1), (x + w + 20, -1)):
            s += P(f'M{n(q)} {n(y - 26)}C{n(q + v * 46)} {n(y + h * .3)} {n(q + v * 20)} {n(y + h * .6)} {n(q + v * 6)} {n(y + h + 34)}L{n(q - v * 34)} {n(y + h + 34)}L{n(q - v * 34)} {n(y - 26)}Z', tenda) + P(f'M{n(q - v * 14)} {n(y - 22)}C{n(q + v * 10)} {n(y + h * .3)} {n(q - v * 8)} {n(y + h * .6)} {n(q - v * 14)} {n(y + h + 32)}', 'none', s=t2, w=4)
        s += linea([(x - 62, y - 28), (x + w + 62, y - 28)], '#8a5f3c', 9) + cer(x - 64, y - 28, 8, '#a4703f') + cer(x + w + 64, y - 28, 8, '#a4703f')
    return s


def tenda_campo(x, y, w=300, h=150, c='#3f74b5', s=1, aperta=True):
    """Tenda da campo a falde, vista di tre quarti."""
    o = scuro(c, .25)
    f = ombra(w / 2, 4, w * .62, 16, .4)
    f += poli([(0, 0), (16, -h * .62), (w * .34, -h), (w * .68, -h * .62), (w * .68, 0)], chiaro(c, .1)) + poli([(w * .34, -h), (w * .9, -h * .98), (w * 1.06, -h * .6), (w * .68, -h * .62)], c) + poli([(w * .68, -h * .62), (w * 1.06, -h * .6), (w * 1.04, 0), (w * .68, 0)], o)
    f += poli([(-8, -h * .58), (w * .34, -h - 6), (w * .34, -h + 7), (2, -h * .55)], scuro(c, .1)) + poli([(w * .34, -h - 6), (w * .7, -h * .58), (w * .68, -h * .52), (w * .34, -h + 7)], o)
    for k in range(2):
        xx = w * (.74 + k * .15)
        f += rett(xx, -h * .46, w * .1, h * .2, '#dcebf5', 3) + P(f'M{n(xx + w * .05)} {n(-h * .46)}v{n(h * .2)}M{n(xx)} {n(-h * .36)}h{n(w * .1)}', 'none', s='#8fa9bd', w=2)
    if aperta:
        f += poli([(w * .2, 0), (w * .26, -h * .6), (w * .42, -h * .6), (w * .48, 0)], '#22304a') + poli([(w * .2, 0), (w * .26, -h * .6), (w * .29, -h * .58), (w * .26, -h * .2), (w * .15, 0)], chiaro(c, .25)) + poli([(w * .48, 0), (w * .42, -h * .6), (w * .39, -h * .58), (w * .43, -h * .2), (w * .54, 0)], chiaro(c, .25)) + ell(w * .34, -h * .1, w * .07, h * .08, '#f2c84f', o=.55)
    f += linea([(4, -h * .56), (-34, 2)], '#e9e2cf', 2.4) + linea([(w * 1.05, -h * .58), (w * 1.18, 2)], '#e9e2cf', 2.4) + linea([(w * .34, -h), (w * .9, -h * .98)], chiaro(c, .4), 3)
    return gr(f, x, y, s)


def bandierina(x, y, h, c1='#2e9e4f', c2='#ffffff', c3='#d8261c'):
    w = h * .2
    return linea([(x, y), (x, y - h)], '#9aa6b3', 5) + cer(x, y - h - 4, 5, '#f0c96a') + ''.join(P(f'M{n(x + 3 + i * w)} {n(y - h + (0, 4, 1)[i])}q{n(w / 2)} {n((5, -4, 4)[i])} {n(w)} {n((4, -3, 3)[i])}v{n(h * .34)}q{n(-w / 2)} {n((4, -4, 5)[i])} {n(-w)} {n((-4, 3, -3)[i])}Z', c) for i, c in enumerate((c1, c2, c3)))


def telefono(x, y, s=1, rot=0, testo=None, c='#22262e'):
    f = rett(-13, -25, 26, 50, c, 5) + rett(-10.5, -20, 21, 38, '#dff1ff', 2)
    if testo:
        f += scritta(testo, 0, 3, 13, '#c4242b', largo=18)
    return gr(f, x, y, s, rot)


def radio(x, y, s=1, rot=0, c='#22262e'):
    return gr(rett(-3, -40, 5, 22, '#15171c', 2) + rett(-9, -20, 18, 38, c, 4) + rett(-6, -15, 12, 9, '#9fd4a8', 1) + P('M-5 0h10M-5 4h10M-5 8h10', 'none', s='#59616e', w=1.8) + cer(6, -22, 2.6, '#e2452b'), x, y, s, rot)


# ---- soccorso sanitario e corsi
def ambulanza(x, y, s=1, flip=False, c='#f7ee86', c2='#1f9fd8', c3='#003f85', rosso='#d3202a', scritta1=None, logo='', acceso=True, portelloni=False):
    """Ambulanza di fianco, muso a destra, lunga circa 620. «logo» è un pezzo di SVG già pronto, mai girato."""
    o = scuro(c, .2)
    b = ombra(310, 2, 350, 20, .5)
    b += P('M6 -60L6 -262Q8 -288 34 -290L400 -292C440 -292 470 -262 500 -206L584 -176Q612 -166 614 -132L616 -60Z', o) + P('M6 -70L6 -262Q8 -288 34 -290L400 -292C438 -292 466 -262 494 -204L578 -174Q604 -164 606 -136L600 -76Z', c)
    b += P('M6 -270Q10 -288 34 -290L400 -292C414 -292 428 -288 440 -279L6 -272Z', chiaro(c, .6))
    b += rett(6, -138, 602, 20, rosso) + rett(6, -116, 604, 9, c3)
    b += ''.join(P(f'M{k} -272l26 0l-52 134l-26 0Z', col) for k, col in ((96, c2), (130, c3), (164, c2))) + ''.join(P(f'M{k} -107l20 0l-18 47l-20 0Z', col) for k, col in ((70, c2), (98, c3)))
    b += vetro([(196, -184), (196, -252), (300, -252), (300, -184)], '#d8ecf6', '#8db9d2') + vetro([(392, -176), (392, -256), (424, -256), (424, -176)]) + vetro([(434, -176), (434, -256), (446, -250), (486, -196), (486, -176)])
    st = ''.join(gr(rett(-5.5, -25, 11, 50, '#0b63b0'), 0, 0, 1, a) for a in (0, 60, 120)) + linea([(0, -19), (0, 19)], '#fff', 2.4) + P('M-4 -12q9 3 4 8t4 9t-6 7', 'none', s='#fff', w=2)
    b += gr(st, 248, -218, .98) + P('M312 -286V-62M186 -286V-62M384 -284V-62M492 -200V-66', 'none', s=scuro(c, .4), w=2.4) + rett(322, -168, 22, 7, '#22262d', 3) + rett(398, -160, 20, 7, '#22262d', 3)
    if scritta1:
        b += gr(scritta(scritta1, 0, 0, 25, c3, largo=178), 278, -76, flip=flip)
    if logo:
        b += gr(logo, 348, -222, flip=flip)
    b += P('M560 -160L596 -150L600 -126L566 -132Z', '#fff6d2', s='#39414d', w=2) + rett(0, -182, 11, 46, '#e23a30', 2) + rett(566, -84, 56, 26, '#39414d', 7) + rett(-6, -84, 40, 22, '#39414d', 6) + P('M494 -200l20 -4l4 30l-18 4Z', '#2a2f38') + rett(196, -62, 250, 9, '#39414d', 3)
    b += ''.join(P(f'M{k - 54} -56a54 52 0 0 1 108 0Z', '#15181d') + ruota(k, -40, 40) for k in (120, 510)) + lampeggiante(372, -290, 80, acceso=acceso) + lampeggiante(36, -288, 44, acceso=False)
    if portelloni:
        b += P('M6 -272L-52 -262L-52 -74L6 -66Z', misto(c, '#ffffff', .35)) + P('M-44 -250L-4 -256L-4 -180L-44 -178Z', '#a9cfe2', s='#39414d', w=2.4) + rett(-52, -140, 58, 18, rosso)
    return gr(b, x + (620 * s if flip else 0), y, s, flip=flip)


def barella(x, y, s=1, telo='#1f7fc0', paziente='', flip=False, cinture=(150, 236)):
    """Barella con ruote e schienale alzato; il paziente ha la testa a sinistra e le cinture allacciate."""
    f = ombra(150, 4, 190, 12, .4)
    f += linea([(60, -14), (196, -86)], '#8793a0', 9) + linea([(240, -14), (104, -86)], '#aab5c0', 9) + linea([(46, -18), (256, -18)], '#8793a0', 8)
    f += ''.join(cer(q, -12, 15, '#22262e') + cer(q, -12, 6, '#c8ced6') for q in (56, 246)) + rett(0, -98, 312, 13, '#697581', 6) + rett(-20, -94, 24, 7, '#39414d', 3) + rett(308, -94, 26, 7, '#39414d', 3)
    f += P('M92 -98L2 -168Q-8 -178 4 -184L18 -184L118 -112L312 -112Q320 -112 320 -104L320 -98Z', '#2b4a78') + P('M96 -110L12 -178Q24 -188 36 -180L126 -118L312 -118Q318 -116 316 -110Z', '#e9f1f7')
    f += paziente
    f += P('M110 -132C140 -158 180 -156 214 -148C260 -152 296 -146 312 -128L316 -108L112 -108Z', scuro(telo, .18)) + P('M110 -134C140 -158 180 -156 214 -150C254 -152 290 -148 306 -132C250 -124 170 -124 112 -116Z', telo)
    f += ''.join(P(f'M{k} {-152 + j}Q{k + 9} -130 {k + 4} -104', 'none', s='#22262e', w=7) + rett(k + 1, -134, 13, 10, '#c8ced6', 2) for k, j in ((k, -2 if k < 200 else 2) for k in cinture))
    f += linea([(96, -128), (186, -128)], '#c8ced6', 5) + linea([(104, -128), (104, -98)], '#c8ced6', 4) + linea([(178, -128), (178, -98)], '#c8ced6', 4)
    return gr(f, x + (300 * s if flip else 0), y, s, flip=flip)


def manichino(x, y, s=1, placche=False, filo=''):
    """Torso da addestramento supino, testa a destra: il lato sinistro del torace è quello vicino a chi guarda.
    Placche del defibrillatore: sotto la clavicola destra (lato lontano) e sul fianco sinistro, sotto l'ascella."""
    p, o = '#e9c3a2', '#c99a78'
    f = ombra(0, 34, 190, 16, .35)
    f += P('M118 -34C136 -40 146 -38 156 -36L156 24C146 26 136 28 118 24Z', o)  # collo
    f += P('M-160 -44C-120 -58 -60 -56 -10 -60C50 -66 96 -72 120 -50C132 -30 132 22 122 40C96 58 50 52 -10 46C-60 42 -120 46 -160 34C-172 10 -172 -20 -160 -44Z', o)
    f += P('M-158 -46C-120 -58 -60 -56 -10 -60C50 -66 96 -72 118 -50C128 -30 126 8 118 24C90 38 50 32 -10 28C-60 24 -120 26 -160 18C-168 -4 -168 -26 -158 -46Z', p)
    f += P('M60 -14C20 -18 -40 -18 -96 -12', 'none', s=o, w=3, cap='round') + P('M56 -40C40 -44 26 -40 18 -32M56 12C40 18 26 14 18 6', 'none', s=o, w=3, cap='round') + cer(34, -40, 4, '#b97f63') + cer(34, 14, 4, '#b97f63') + cer(-112, -12, 4, o)
    f += rett(-176, -48, 26, 86, '#39414d', 6)
    # testa reclinata indietro
    f += gr(testa(0, 0, 90, 0, p, '#8a6a50', 'rasato', umore='serio', guance=False, chiusi=True, sc=1.5), 196, -8)
    if placche:
        def pl(a, b, r, w, h):
            return gr(rett(-w / 2, -h / 2, w, h, '#f4f6f8', 9, s='#9aa6b3', sw=2.4) + rett(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, '#cfe4f2', 5) + P('M3 -11L-7 2H0L-3 11L7 -2H0Z', '#d3202a'), a, b, 1, r)
        f += filo + pl(86, -42, 12, 42, 34) + pl(4, 38, 6, 56, 30)
    return gr(f, x, y, s)


def dae(x, y, s=1):
    """Defibrillatore: custodia verde con il cuore e il fulmine (segnale ISO 7010 E010)."""
    c = 'M0 17C-26 0 -24 -20 -10 -20C-3 -20 0 -14 0 -11C0 -14 3 -20 10 -20C24 -20 26 0 0 17Z'
    return gr(ombra(0, 2, 66, 8, .35) + rett(-56, -78, 112, 80, '#0d6b3f', 12) + rett(-56, -78, 112, 68, '#14864f', 12) + P(c, '#fff', t='translate(-16 -42) scale(1.25)') + P('M3 -13L-7 2H0L-3 13L7 -2H0Z', '#14864f', t='translate(-16 -43) scale(1.1)') + rett(20, -66, 26, 20, '#0a2f1d', 3) + P('M23 -56h5l3 -6l4 11l3 -5h5', 'none', s='#7fe08a', w=2) + cer(33, -30, 9, '#f2e433', s='#0a4f2f', w=2) + P('M-18 -78v-8q0 -6 6 -6h24q6 0 6 6v8', 'none', s='#0a4f2f', w=7), x, y, s)


def panchina(x, y, w=190, c='#9a6a42', s=1):
    f = ombra(w / 2, 2, w * .6, 9, .4) + ''.join(rett(0, -84 + k * 15, w, 11, c, 3) for k in range(3)) + rett(-5, -40, w + 10, 12, chiaro(c, .1), 3) + rett(-5, -30, w + 10, 5, scuro(c, .3), 2) + ''.join(rett(q, -82, 9, 82, '#39414d', 2) for q in (12, w - 22))
    return gr(f, x, y, s)


def ponte(x, y, w, h, archi=5, c='#c9b694'):
    """Viadotto ad arcate."""
    p = w / archi
    f = rett(0, -h, w, h * .2, chiaro(c, .1)) + rett(-6, -h - 7, w + 12, 9, scuro(c, .2))
    d = f'M0 {n(-h * .82)}H{n(w)}V0'
    for k in range(archi - 1, -1, -1):
        a, b = k * p + p * .14, (k + 1) * p - p * .14
        d += f'H{n(b)}V{n(-h * .36)}A{n((b - a) / 2)} {n((b - a) / 2)} 0 0 0 {n(a)} {n(-h * .36)}V0'
    f += P(d + 'H0Z', c) + P(''.join(f'M{n(k * p + 4)} {n(-h * .6 + j * 14)}h{n(p * .14)}' for k in range(1, archi) for j in range(int(h * .55 / 14))), 'none', s=scuro(c, .25), w=2)
    return gr(f, x, y)


def cupola(x, y, s=1, c='#efe0c0', tc='#7f97a8'):
    """Chiesa a pianta centrale con cupola."""
    f = rett(-90, -96, 180, 96, c) + rett(40, -96, 50, 96, scuro(c, .18), o=.5) + poli([(-62, -96), (0, -130), (62, -96)], chiaro(c, .3)) + rett(-70, -146, 140, 50, chiaro(c, .1)) + P('M-76 -146C-74 -226 74 -226 76 -146Z', tc) + P('M10 -205C50 -200 74 -180 76 -146H30C30 -176 22 -196 10 -205Z', scuro(tc, .2)) + P('M-46 -146C-44 -180 -24 -198 -4 -205M0 -146V-206M46 -146C44 -180 24 -198 4 -205', 'none', s=chiaro(tc, .3), w=2.6) + rett(-13, -232, 26, 28, c) + P('M-16 -232C-14 -250 14 -250 16 -232Z', tc) + linea([(0, -246), (0, -268)], '#5b5247', 3) + linea([(-7, -260), (7, -260)], '#5b5247', 3)
    f += ''.join(rett(q, -92, 12, 92, chiaro(c, .35)) for q in (-52, -22, 12, 42)) + porta(-14, 0, 28, 54) + ''.join(rett(q, -136, 14, 26, '#5f86a3', 7) for q in (-46, -7, 32))
    return ombra(x, y, 130 * s, 10 * s, .28) + gr(f, x, y, s)


def fontana(x, y, s=1, c='#cfc4ae'):
    f = ombra(0, 6, 150, 16, .35) + P('M-130 -36C-126 8 126 8 130 -36Z', scuro(c, .2)) + P('M-130 -36C-126 2 60 6 96 -10L96 -36Z', c) + ell(0, -36, 130, 20, scuro(c, .3)) + ell(0, -37, 120, 15, '#7fc4e8') + rett(-13, -128, 26, 94, c) + rett(3, -128, 10, 94, scuro(c, .2)) + P('M-56 -128C-50 -106 50 -106 56 -128Z', c) + ell(0, -128, 56, 9, '#9fd6f0')
    f += P('M0 -150C-10 -190 -50 -180 -58 -130M0 -150C10 -190 50 -180 58 -130M0 -160C-4 -190 -26 -190 -30 -140M0 -160C4 -190 26 -190 30 -140M-54 -122C-70 -100 -74 -70 -76 -40M54 -122C70 -100 74 -70 76 -40', 'none', s='#c9ecfb', w=5, cap='round', o=.95) + P('M-90 -36q20 -6 40 0M40 -34q20 -6 44 0', 'none', s='#fff', w=3, cap='round')
    return gr(f, x, y, s)


def sole(x, y, r=60):
    return cer(x, y, r * 2.6, sfuma([(0, ('#fff3a8', .85)), (.4, ('#ffe97a', .4)), (1, ('#ffe97a', 0))], raggio=True)) + ''.join(linea([(x + math.cos(a) * r * 1.25, y + math.sin(a) * r * 1.25), (x + math.cos(a) * r * (1.6 + .16 * (k % 2)), y + math.sin(a) * r * (1.6 + .16 * (k % 2)))], '#fcd535', r * .13) for k, a in enumerate([i * .5236 for i in range(12)])) + cer(x, y, r, '#fcd535') + cer(x - r * .14, y - r * .14, r * .8, '#ffe97a')


def sportina(x, y, s=1, c='#e9dcc0'):
    """Borsa della spesa con pane, verdura e latte."""
    f = ombra(0, 2, 40, 6, .3) + gr(rett(-8, -56, 15, 62, '#dba35a', 7) + P('M-5 -44l9 5M-5 -30l9 5M-5 -16l9 5', 'none', s='#a8703a', w=2.6), -14, -60, 1, -10) + ''.join(P(f'M6 -56Q{a} -84 {b} -104Q{a + 14} -84 14 -56Z', k) for a, b, k in ((2, -2, '#4e8f57'), (14, 16, '#63a860'), (26, 32, '#4e8f57'))) + rett(14, -84, 22, 34, '#fff', 2) + rett(14, -74, 22, 11, '#1f7fc0') + cer(-20, -62, 11, '#d3402f')
    return gr(f + P('M-38 -60H38L32 0H-32Z', c) + P('M12 -60H38L32 0H14Z', scuro(c, .14)) + P('M-16 -60C-16 -34 16 -34 16 -60', 'none', s=scuro(c, .4), w=5), x, y, s)


# ---- particolari che danno un segno ai riquadri altrimenti vuoti (a 64 pezzi ogni tessera deve riconoscersi)
def mongolfiera(x, y, s=1, c1='#d3402f', c2='#f5d742'):
    f = P('M0 -62C-46 -62 -56 -22 -38 8C-28 24 -14 34 -10 42H10C14 34 28 24 38 8C56 -22 46 -62 0 -62Z', c1) + P('M0 -62C-22 -56 -24 -20 -16 10C-12 24 -6 34 -4 42H4C6 34 12 24 16 10C24 -20 22 -56 0 -62Z', c2) + P('M28 -50C48 -34 50 -10 38 8C28 24 14 34 10 42H4C22 20 34 -12 28 -50Z', scuro(c1, .25), o=.6)
    return gr(f + linea([(-9, 42), (-8, 56)], '#6a4a30', 1.6) + linea([(9, 42), (8, 56)], '#6a4a30', 1.6) + rett(-10, 55, 20, 14, '#9a6a42', 3), x, y, s)


def aereo(x, y, s=1, c='#ffffff'):
    return gr(linea([(-190, 20), (-46, 5)], '#ffffff', 5, o=.65) + linea([(-150, 24), (-46, 10)], '#ffffff', 3, o=.5) + P('M-44 2L-54 -18H-44L-30 -2Z', '#3a78b0') + P('M-48 2C-20 -8 30 -10 46 -2C52 2 46 8 30 9L-36 12C-46 12 -50 6 -48 2Z', c) + P('M4 4L-18 28H-8L22 6Z', '#c3ccd6') + P('M-22 1h44', 'none', s='#6f9fbd', w=2.6, tratto='4 4'), x, y, s, -6)


def aquilone(x, y, s=1, c1='#d3402f', c2='#3a78b0'):
    return gr(P('M0 -40L26 0L0 46L-26 0Z', c1) + P('M0 -40L26 0H-26Z', c2) + P('M0 -40V46M-26 0H26', 'none', s='#fff', w=2) + P('M0 46q16 18 0 36t4 36', 'none', s='#5b6b7c', w=2) + ''.join(P(f'M{a} {b}l-9 -6v12l18 -12v12Z', c) for a, b, c in ((7, 66, '#f5d742'), (-2, 92, c1))), x, y, s, 18)


def radiatore(x, y, w=150, h=96):
    return ''.join(rett(x + k * 19, y - h, 15, h - 12, '#f4f6f8', 6, s='#c3ccd6', sw=2) for k in range(int(w / 19))) + rett(x - 6, y - h + 10, w + 4, 6, '#dfe5ea', 3) + rett(x - 6, y - 28, w + 4, 6, '#dfe5ea', 3) + cer(x - 8, y - h + 13, 7, '#c9202a')


def lampada(x, y, h=300, c='#f0d98a'):
    return ombra(x, y, 40, 7, .3) + ell(x, y - 4, 34, 8, '#5d4630') + linea([(x, y - 6), (x, y - h + 40)], '#7a5b3c', 7) + ell(x, y - h + 60, 120, 90, sfuma([(0, ('#ffe9a6', .6)), (1, ('#ffe9a6', 0))], raggio=True)) + P(f'M{x - 52} {y - h + 62}L{x - 30} {y - h}H{x + 30}L{x + 52} {y - h + 62}Z', c) + P(f'M{x + 12} {y - h}H{x + 30}L{x + 52} {y - h + 62}H{x + 20}Z', scuro(c, .14))


def tombino(x, y, s=1):
    return gr(ell(0, 0, 46, 15, '#5b6570') + ell(0, -1, 41, 12.5, '#6f7a87') + P('M-28 -4h56M-34 1h68M-26 6h52', 'none', s='#4b5560', w=2.6), x, y, s)


def piccione(x, y, s=1, c='#8d98a8', flip=False):
    return gr(ombra(0, 2, 26, 5, .35) + linea([(-3, -6), (-4, 0)], '#c9505a', 2.4) + linea([(4, -6), (4, 0)], '#c9505a', 2.4) + P('M-34 -14C-20 -32 8 -32 16 -24C18 -40 34 -40 34 -30C34 -16 18 -4 0 -6C-14 -6 -26 -10 -34 -14Z', c) + P('M-26 -15C-12 -26 6 -24 10 -18C0 -10 -14 -10 -26 -15Z', scuro(c, .25)) + P('M14 -24C17 -30 22 -30 26 -24L20 -18Z', '#4f8b7a') + P('M33 -31l8 3l-8 2Z', '#e0c060') + cer(27, -32, 1.8, '#22262e'), x, y, s, flip=flip)


def balla(x, y, s=1):
    return ombra(x, y, 44 * s, 7 * s, .3) + gr(rett(-38, -50, 76, 50, '#d9b650', 22) + ell(-22, -25, 20, 25, '#ecd07a') + ''.join(ell(-22, -25, r, r * 1.25, 'none', s='#b9933a', w=2) for r in (5, 10, 15)) + P('M4 -48q12 22 0 46M20 -46q10 20 0 42', 'none', s='#b9933a', w=2.4), x, y, s)
