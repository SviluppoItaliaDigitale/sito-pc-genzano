#!/usr/bin/env python3
"""Tre copertine illustrate di /giochi/ (Protezione Civile di Genzano): quiz-preparazione, quizpc, accademia.
Disegni originali 1600 x 900, con i pezzi di kit.py e scene_pc_pezzi.py (scripts/puzzle-emergenze).

  python3 adulti.py CARTELLA [--solo quizpc]     scrive CARTELLA/<id>.svg e <id>.jpg (640 x 360, qualità 86)

I soggetti stanno nel 60% centrale (x 320-1280), perché la scheda può essere tagliata ai lati. Serve Playwright per i JPEG."""
import io
import math
import os
import random
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'puzzle-emergenze'))
import kit  # noqa: E402
from scene_pc_pezzi import *  # noqa: E402,F403
from scene_pc_pezzi import ARG, BLU, DIV  # noqa: E402

LA, AL = 1600, 900
ALT = {
    'quiz-preparazione': 'Sera, in cucina: nonna, genitori e due figli attorno al tavolo preparano il piano di famiglia con la pianta della casa, una torcia accesa, la radio e lo zaino aperto.',
    'quizpc': 'Volontari in divisa rispondono a un quiz su fogli e tablet, mentre un formatore indica alla lavagna il disegno del ciclo dell’emergenza.',
    'accademia': 'In un giardino dei Castelli un’educatrice mostra a due genitori e a un ragazzo un plastico con casa, collina, fiume e bosco.',
}


# ---- comuni
def foglio(corpo):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{LA}" height="{AL}" viewBox="0 0 {LA} {AL}"><defs>' + ''.join(kit._defs) + '</defs>' + corpo + '</svg>\n'


def luce(x, y, a, b, c='#ffd98a', o=.7):
    """Alone di luce morbida."""
    return ell(x, y, a, b, sfuma([(0, (c, o)), (.45, (c, round(o * .45, 3))), (1, (c, 0))], raggio=True))


def vignetta(c='#2a1408', o=.5):
    """Angoli più scuri: portano l'occhio al centro."""
    return rett(0, 0, LA, AL, sfuma([(0, (c, 0)), (.6, (c, 0)), (1, (c, o))], raggio=True))


def quad(q):
    """Dal quadrato unitario (u, v) al quadrilatero q (alto sinistra, alto destra, basso destra, basso sinistra)."""
    a, b, c, d = q

    def f(u, v):
        return tuple((a[i] * (1 - u) + b[i] * u) * (1 - v) + (d[i] * (1 - u) + c[i] * u) * v for i in (0, 1))
    return f


def sagoma(pt, dentro):
    i = f'c{len(kit._defs)}'
    kit._defs.append(f'<clipPath id="{i}"><path d="{pt}"/></clipPath>')
    return f'<g clip-path="url(#{i})">{dentro}</g>'


def pieni(s):
    """Toglie la velatura chiara sui capelli: contro il cielo sembrerebbe trasparente."""
    return re.sub(r'<path d="M-1[58] -2[25]C[^>]*/>', '', s)


def figura(x, y, s, bs, bd, collo=(0, -232), vista='f', fino=None, **k):
    """Persona a mezzo busto: restituisce (corpo, braccia) così le mani possono stare sopra il tavolo.
    bs, bd: ((gomito), (polso), mano, angolo, pollice) con gomito e polso nelle misure della scena; sotto «fino» la figura non si vede (la copre il banco)."""
    def loc(b):
        return (((b[0][0] - x) / s, (b[0][1] - y) / s), ((b[1][0] - x) / s, (b[1][1] - y) / s), *b[2:])
    bs, bd = loc(bs), loc(bd)
    corpo = pieni(persona(x, y, s, bs=bs, bd=bd, collo=collo, ombrina=False, vista=vista, **k))
    if fino:
        corpo = ritaglio(0, 0, LA, fino, corpo)
    ab = {'maglia': '#3f74b5', 'manica': 'lunga', 'pelle': PELLI[0], 'fasce': None, **(k.get('abito') or {})}
    ux, uy = collo[0], collo[1] + 140
    d = math.hypot(ux, uy)
    px, py, sp = -uy / d, ux / d, 27
    bx, by = ux * .9, -140 + uy * .9

    def braccio(o, b):
        e, w, tipo, ang, pol = b[:5]
        c, pel = ab['maglia'], ab['pelle']
        if ab['manica'] == 'corta':
            r = caps(o, e, 17, 14, pel) + caps(o, (o[0] + (e[0] - o[0]) * .62, o[1] + (e[1] - o[1]) * .62), 24, 22, c) + caps(e, w, 14, 10.5, pel)
        else:
            r = caps(o, e, 23, 18, c) + caps(e, w, 18, 14, c)
            if ab['fasce']:
                r += banda(e, w, .3, 17, 6, ab['fasce']) + banda(e, w, .52, 16, 6, ab['fasce'])
            r += banda(e, w, .97, 14.5, 5, scuro(c, .3))
        return r + mano(w[0], w[1], ang, tipo, pel, 1, pol)
    return corpo, gr(braccio((bx - px * sp, by - py * sp), bs) + braccio((bx + px * sp, by + py * sp), bd), x, y, s)


def casupola(x, y, w, h, c, tc, r, luci, grad='#7a3b28'):
    s = rett(x, y - h, w, h, c) + rett(x + w * .68, y - h, w * .32, h, scuro(c, .22), o=.6)
    s += poli([(x - 3, y - h), (x + w * .22, y - h - w * .3), (x + w * .8, y - h - w * .3), (x + w + 3, y - h)], tc) + poli([(x + w * .6, y - h), (x + w * .6, y - h - w * .3), (x + w * .8, y - h - w * .3), (x + w + 3, y - h)], scuro(tc, .18))
    k = max(1, int(w / 17))
    for a in range(k):
        for b in range(max(1, int(h / 24))):
            s += rett(x + w * (a + .5) / k - 3, y - h + 7 + b * 20, 6, 9, '#ffd76a' if r.random() < luci else '#5b5560', .6)
    return s


def borgo(cx, base, w, h, seme=3, luci=0, tinte=('#efd3a2', '#e7b98a', '#dfa27c', '#f0dfba', '#d9b48c'), tetti=('#b9583a', '#a84d34', '#c46a45'), verde='#5d7a42', file=5):
    """Paese dei Castelli arroccato: file di case una sull'altra, campanile e torre."""
    r = random.Random(seme)
    s = P(f'M{n(cx - w * .72)} {n(base + 30)}C{n(cx - w * .5)} {n(base - h * .5)} {n(cx - w * .25)} {n(base - h * .95)} {n(cx)} {n(base - h * .95)}S{n(cx + w * .5)} {n(base - h * .5)} {n(cx + w * .74)} {n(base + 30)}Z', verde)
    t = tinte[3]
    s += rett(cx + w * .07, base - h * 1.42, w * .055, h * .6, t) + rett(cx + w * .107, base - h * 1.42, w * .018, h * .6, scuro(t, .25)) + poli([(cx + w * .06, base - h * 1.41), (cx + w * .0975, base - h * 1.6), (cx + w * .135, base - h * 1.41)], tetti[0]) + rett(cx + w * .083, base - h * 1.34, w * .026, h * .1, '#4b3a3a', 3)
    q = tinte[4]
    s += rett(cx - w * .17, base - h * 1.25, w * .09, h * .45, q) + rett(cx - w * .11, base - h * 1.25, w * .03, h * .45, scuro(q, .2)) + ''.join(rett(cx - w * .175 + i * w * .025, base - h * 1.3, w * .016, h * .07, q) for i in range(4))
    for i in range(file):
        y = base - h * .74 + h * .74 * (i + .35) / file
        m = w * .5 * math.sqrt((i + .9) / file)
        x = cx - m + r.uniform(-8, 8)
        while x < cx + m - 14:
            a = r.uniform(.055, .1) * w
            if r.random() < .14:
                s += ell(x + 9, y - 10, 13, 15, scuro(verde, r.uniform(.1, .35)))
                x += 15
                continue
            s += casupola(x, y + r.uniform(-4, 6), a, h * r.uniform(.2, .32), r.choice(tinte), r.choice(tetti), r, luci)
            x += a * r.uniform(.86, 1.08)
    for _ in range(int(w / 16)):
        a = r.uniform(-.62, .64)
        s += ell(cx + a * w, base + r.uniform(0, 16), r.uniform(12, 24), r.uniform(10, 18), scuro(verde, r.uniform(0, .3)))
    return s


def filari(x0, x1, y0, y1, c, k=7):
    """Vigna in prospettiva: filari curvi."""
    return ''.join(P(f'M{n(x0 + (x1 - x0) * i / k)} {y1}Q{n(x0 + (x1 - x0) * (i + .35) / k)} {n((y0 + y1) / 2)} {n((x0 + x1) / 2 + (i - k / 2) * (x1 - x0) * .07)} {y0}', 'none', s=c, w=7, cap='round', tratto='10 5', o=.8) for i in range(k + 1))


def travi(y, h, c='#5d3a24', quante=5):
    s = rett(0, y, LA, h, c) + rett(0, y + h - 7, LA, 7, scuro(c, .4))
    for i in range(quante):
        x = (i + .5) * LA / quante
        k = (x - 800) * .1
        s += poli([(x - 26 + k, 0), (x + 26 + k, 0), (x + 24, y + h + 14), (x - 24, y + h + 14)], scuro(c, .12)) + poli([(x - 26 + k, 0), (x - 12 + k, 0), (x - 12, y + h + 14), (x - 24, y + h + 14)], chiaro(c, .1))
    return s


def intonaco(y1, c, seme, q=46):
    """Muro caldo, con macchie e qualche pietra a vista."""
    r = random.Random(seme)
    s = rett(0, 0, LA, y1, sfuma([(0, scuro(c, .2)), (.5, c), (1, chiaro(c, .06))]))
    for _ in range(q):
        s += ell(r.uniform(0, LA), r.uniform(30, y1), r.uniform(30, 120), r.uniform(12, 40), r.choice([chiaro(c, .14), scuro(c, .08), misto(c, '#c98a52', .3)]), o=.28)
    return s


def pietre(x, y, righe, seme, c='#b59a7a'):
    r = random.Random(seme)
    s = ''
    for i in range(righe):
        q = x + r.uniform(-16, 10)
        for _ in range(r.choice((2, 3))):
            w = r.uniform(32, 56)
            k = r.choice([c, scuro(c, .12), chiaro(c, .12), misto(c, '#a8683c', .25)])
            s += rett(q, y + i * 27, w, 23, scuro(k, .28), 8) + rett(q, y + i * 27, w - 3, 19, k, 8)
            q += w + 4
    return s


def spunta(x, y, s=1, c='#1f9a55', w=8):
    return P(f'M{n(x - 11 * s)} {n(y)}L{n(x - 2 * s)} {n(y + 10 * s)}L{n(x + 15 * s)} {n(y - 13 * s)}', 'none', s=c, w=w * s, cap='round', giunti='round')


def matita(x, y, s=1, rot=0, c='#e0a52e'):
    """La punta sta in (x, y); il corpo va verso destra."""
    return gr(poli([(0, 0), (13, -5), (13, 5)], '#f0d2a4') + poli([(0, 0), (5, -2), (5, 2)], '#2b2430') + rett(13, -5, 62, 10, c, 1) + rett(13, 1, 62, 4, scuro(c, .25)) + rett(75, -5, 9, 10, '#d9736a', 2), x, y, s, rot)


def questionario(q, segni, c='#3a78b0', largo=.13):
    """Foglio o schermo con domande: una riga grigia, caselle grandi e spunte; nessuna scritta."""
    f = quad(q)
    s, righe = '', len(segni)
    for i, ok in enumerate(segni):
        v = (i + .5) / righe
        a, b = largo, .28 / righe
        s += poli([f(.1, v - b), f(.1 + a, v - b), f(.1 + a, v + b), f(.1, v + b)], '#ffffff', s=c, sw=3.4, giunti='round')
        x, y = f(.1 + a / 2, v)
        lung = math.dist(f(0, v), f(1, v))
        if ok:
            s += spunta(x + lung * .01, y - 2, lung * a / 30, '#1f9a55' if ok == 1 else '#d3402f')
        s += linea([f(.34, v - b * .45), f(.88 - .1 * (i % 2), v - b * .45)], '#8a97a6', max(3, lung * .02)) + linea([f(.34, v + b * .6), f(.7 + .08 * (i % 2), v + b * .6)], '#bcc5cf', max(3, lung * .02))
    return s


# ---- 1. quiz-preparazione: la sera, il piano di famiglia
def zaino_aperto(x, y, s=1, c='#4f7f4a'):
    """Zaino verde oliva, aperto: spuntano coperta, borraccia e una giacca."""
    sc = scuro(c, .3)
    f = ombra(0, 4, 112, 16, .5)
    f += rett(-66, -226, 74, 70, '#3a78b0', 16) + P('M-66 -204h74M-66 -186h74', 'none', s='#9cc6e4', w=6) + gr(rett(-15, -70, 30, 74, '#c9d3dc', 8) + rett(6, -66, 9, 68, '#98a6b4', 4) + rett(-10, -84, 20, 18, '#d3402f', 4), 42, -166, 1, 8)
    f += P('M-88 0C-102 -60 -100 -150 -80 -176H80C100 -150 102 -60 88 0Q0 12 -88 0Z', sc) + P('M-82 -3C-94 -60 -92 -146 -74 -172H56C50 -110 54 -50 62 2Q-10 8 -82 -3Z', c)
    f += P('M-82 -176Q0 -152 82 -176L78 -160Q0 -136 -78 -160Z', chiaro(c, .18)) + rett(-58, -92, 112, 74, sc, 14) + rett(-58, -96, 112, 72, chiaro(c, .1), 14) + P('M-46 -74h88', 'none', s=sc, w=5) + rett(26, -80, 9, 18, '#f0c96a', 3)
    f += P('M-84 -150q-34 30 -24 96M84 -150q34 30 24 96', 'none', s=sc, w=13, cap='round')
    return gr(f, x, y, s)


def radiolina(x, y, s=1):
    f = ombra(0, 3, 84, 11, .4) + linea([(52, -92), (70, -176)], '#4b5560', 4.5) + cer(70, -176, 5.5, '#39414d') + P('M-52 -92q52 -36 104 0', 'none', s='#8a4a2a', w=8)
    f += rett(-74, -94, 148, 96, '#7c3a22', 13) + rett(-74, -96, 148, 90, '#b85a34', 13) + cer(-32, -50, 31, '#3a2a24') + ''.join(cer(-32 + a * 11, -50 + b * 11, 3, '#c9a06a') for a in (-2, -1, 0, 1, 2) for b in (-2, -1, 0, 1, 2) if a * a + b * b < 6)
    f += rett(10, -82, 54, 26, '#ffe9a6', 4) + linea([(40, -80), (40, -58)], '#d3402f', 3) + P('M16 -62v-8M25 -62v-12M34 -62v-8M49 -62v-12M58 -62v-8', 'none', s='#6a4a30', w=2.4) + cer(24, -32, 10, '#f0d9a8') + cer(50, -32, 10, '#f0d9a8') + cer(24, -32, 4, '#8a5f3c') + cer(50, -32, 4, '#8a5f3c')
    return gr(f, x, y, s)


def pianta_casa(q):
    """La pianta della casa disegnata a mano: stanze, porte, percorso verde verso l'uscita e il punto di ritrovo sotto l'albero."""
    f = quad(q)

    def l(pt, c='#2f5d9a', w=6):
        return linea([f(*p) for p in pt], c, w)
    s = poli([(a + 6, b + 9) for a, b in q], '#3a1d0c', o=.35) + poli(q, '#fffaf0') + poli([f(0, .93), f(1, .93), f(1, 1), f(0, 1)], '#eadfc6')
    s += poli([f(.07, .1), f(.38, .1), f(.38, .48), f(.07, .48)], '#fbe3a8') + poli([f(.38, .1), f(.7, .1), f(.7, .48), f(.38, .48)], '#cfe6f2') + poli([f(.07, .48), f(.46, .48), f(.46, .88), f(.07, .88)], '#f6cdbb') + poli([f(.46, .48), f(.7, .48), f(.7, .88), f(.46, .88)], '#d8ecc8')
    s += l([(.07, .1), (.7, .1), (.7, .58)]) + l([(.7, .78), (.7, .88), (.07, .88), (.07, .1)]) + l([(.38, .1), (.38, .32)]) + l([(.07, .48), (.2, .48)]) + l([(.3, .48), (.54, .48)]) + l([(.64, .48), (.7, .48)]) + l([(.46, .48), (.46, .6)]) + l([(.46, .76), (.46, .88)])
    # letto, tavolo, divano
    s += poli([f(.1, .15), f(.22, .15), f(.22, .34), f(.1, .34)], '#ffffff', s='#2f5d9a', sw=3.4) + l([(.1, .21), (.22, .21)], w=3.4) + ell(*f(.55, .25), 27, 12, '#ffffff', s='#2f5d9a', w=3.4) + poli([f(.11, .7), f(.34, .7), f(.34, .82), f(.11, .82)], '#ffffff', s='#2f5d9a', sw=3.4)
    # percorso e albero
    p = [f(*a) for a in ((.25, .38), (.26, .58), (.42, .68), (.62, .68), (.8, .68))]
    s += P(curva(p), 'none', s='#1f9a55', w=9, cap='round', tratto='20 13') + poli([f(.79, .58), f(.86, .68), f(.79, .78)], '#1f9a55', s='#1f9a55', sw=5, giunti='round')
    x, y = f(.9, .42)
    s += rett(x - 4, y - 2, 8, 28, '#8a5f3c') + cer(x, y - 14, 24, '#4f9a52') + cer(x - 8, y - 20, 9, '#7cc07a') + P(f'M{n(x - 30)} {n(y + 30)}q30 10 60 0', 'none', s='#d3402f', w=5, cap='round')
    return s


def quiz_preparazione():
    kit.inizia(501)
    s = intonaco(640, '#c98f5e', 2) + pietre(-20, 430, 6, 4) + pietre(1470, 90, 8, 5)
    # finestra sul paese all'imbrunire
    v = rett(500, 60, 620, 330, sfuma([(0, '#2d3a6e'), (.45, '#7a5a8c'), (.75, '#e58a62'), (1, '#f8c67a')])) + ''.join(cer(x, y, r, '#fff6d8') for x, y, r in ((560, 92, 2.4), (640, 84, 2), (700, 118, 2.4), (905, 88, 2), (1010, 102, 2.6), (1060, 140, 2))) + cer(1030, 126, 0, '#fff')
    v += P(f'M500 300C570 250 640 270 700 262S860 236 940 262S1060 250 1120 270V400H500Z', '#6a5480') + P('M500 330C600 290 700 310 800 300S1020 290 1120 312V400H500Z', '#544a68')
    v += borgo(806, 372, 330, 150, 8, .62, ('#b98a7a', '#a6787a', '#96686c', '#c79a80', '#8f6a74'), ('#7a3f3c', '#6a3638', '#8a4a40'), '#3c4a45', 5) + P('M500 372C620 350 720 384 820 374S1020 356 1120 372V400H500Z', '#2f4038')
    s += rett(478, 40, 664, 372, '#4a2b1a', 8) + rett(490, 50, 640, 352, '#8a5a36', 5) + gr(ritaglio(508, 66, 604, 322, v)) + rett(804, 62, 12, 330, '#7a4c2c') + rett(504, 170, 612, 9, '#7a4c2c') + rett(462, 400, 696, 20, '#6a4026', 5) + rett(462, 398, 696, 9, '#a87347', 4)
    s += pianta(520, 400, .62, '#b5563a') + pianta(1098, 400, .56, '#c98a3c', '#6a9a4c')
    for q, d in ((470, 1), (1150, -1)):
        s += P(f'M{q - 30 * d} 26C{q + 60 * d} 130 {q + 30 * d} 260 {q - 4 * d} 430H{q - 64 * d}V26Z', '#c8503c') + P(f'M{q - 30 * d} 30C{q + 16 * d} 150 {q - 4 * d} 290 {q - 24 * d} 430M{q - 50 * d} 30V430', 'none', s='#973426', w=5)
    s += linea([(396, 30), (1224, 30)], '#3a2014', 11)
    # a sinistra la cucina: cappa, pentole di rame, mensola
    s += P('M60 0H330V120L372 210H18L60 120Z', '#a8683c') + P('M250 0H330V120L372 210H290L250 120Z', '#8a5230') + rett(8, 206, 374, 24, '#5d3a24', 4) + rett(20, 430, 360, 250, '#7a4a2c') + rett(10, 414, 380, 22, '#d9c6a4', 4) + rett(40, 458, 140, 190, '#6a3e24', 6) + rett(206, 458, 150, 130, '#33302e', 8) + rett(222, 480, 118, 70, '#e07a34', 6) + rett(222, 480, 118, 70, sfuma([(0, ('#ffe08a', .9)), (1, ('#d8541f', .2))]), 6)
    s += linea([(30, 262), (360, 262)], '#3a2a24', 6) + ''.join(linea([(x, 262), (x, 282)], '#3a2a24', 4) + P(f'M{x - r} 282H{x + r}V{282 + r}Q{x + r} {292 + r * 1.3:.0f} {x} {292 + r * 1.3:.0f}Q{x - r} {292 + r * 1.3:.0f} {x - r} {282 + r}Z', '#c9703a') + P(f'M{x - r + 7} 290v{r * .7:.0f}', 'none', s='#f6b27a', w=5, cap='round') for x, r in ((70, 30), (150, 24), (222, 28), (300, 22)))
    s += gr(ombra(0, 2, 60, 8, .4) + P('M-52 -60H52L46 0H-46Z', '#d3d9df') + P('M18 -60H52L46 0H22Z', '#9aa6b3') + ell(0, -60, 54, 9, '#eef1f4') + cer(0, -74, 7, '#3a2a24') + linea([(-52, -44), (-74, -44)], '#3a2a24', 9) + linea([(52, -44), (74, -44)], '#3a2a24', 9), 282, 414) + P('M262 330q-14 -18 0 -34q12 -14 0 -30M292 330q-14 -18 0 -34', 'none', s='#fff3df', w=7, cap='round', o=.4)
    # a destra la credenza
    s += libreria(1262, 690, 250, 560, 5, '#8a5230') + rett(1262, 126, 250, 12, '#b57448')
    s += travi(0, 22, '#4f2f1c', 5)
    s += rett(0, 640, LA, 260, '#5a3520')
    # lume e luce sul tavolo
    s += luce(806, 430, 760, 470, '#ffc765', .62)
    lume = linea([(806, 0), (806, 92)], '#2f1c12', 6) + P('M730 166C738 112 774 92 806 92S874 112 882 166Z', '#d8503a') + P('M822 93C858 98 876 124 882 166H846C846 134 838 108 822 93Z', '#a83a2a') + ell(806, 166, 76, 15, '#fff0b8') + ell(806, 166, 40, 8, '#ffffff')
    # persone dietro il tavolo
    mamma, bm = figura(618, 872, 1.98, ((532, 530), (594, 608), 'piatta', 40, -1), ((706, 520), (716, 612), 'punta', 74, 1), collo=(5, -231), abito={'maglia': '#2f8a86', 'pant': '#33476b'}, t={'taglio': 'lungo', 'cap': 'castano', 'sg': .5})
    papa, bp = figura(1006, 868, 2.04, ((930, 520), (986, 560), 'presa', 168, -1), ((1096, 536), (1062, 618), 'piatta', 118, 1), collo=(-6, -231), abito={'maglia': '#c9862f', 'pant': '#33476b', 'pelle': PELLI[1]}, t={'taglio': 'corto', 'cap': 'nero', 'barba': 'nero', 'sg': -.5})
    nonna, bn = figura(408, 1004, 2.12, ((334, 640), (408, 716), 'piatta', 20, -1), ((500, 628), (520, 700), 'piatta', 30, 1), collo=(8, -230), fino=730, abito={'maglia': '#9a5f94', 'pant': '#5a4a3c', 'pelle': PELLI[4]}, t={'taglio': 'caschetto', 'cap': 'bianco', 'sg': .7, 'occhiali': True, 'anziano': True})
    figlia, bf = figura(1206, 984, 1.96, ((1100, 618), (1142, 664), 'presa', 34, -1), ((1296, 630), (1234, 692), 'piatta', 150, 1), collo=(-8, -230), fino=730, abito={'maglia': '#d9566a', 'pant': '#3a78b0', 'pelle': PELLI[1]}, t={'taglio': 'coda', 'cap': 'nero', 'sg': -.7})
    bambino, bb = figura(812, 842, 1.5, ((752, 560), (748, 626), 'piatta', 84, -1), ((880, 556), (854, 624), 'presa', 128, 1), dy_testa=-5, abito={'maglia': '#f0c23a', 'pant': '#3a78b0', 'pelle': PELLI[0]}, t={'taglio': 'ricci', 'cap': 'castano', 'sg': -.1, 'umore': 'lieto', 'sc': 1.28})
    s += mamma + papa + bambino + nonna + figlia
    # tavolo rotondo
    s += ell(806, 760, 560, 190, '#2a1408', o=.45) + ell(806, 742, 530, 176, '#5f3519') + ell(806, 716, 530, 176, sfuma([(0, '#ffdf9a'), (.4, '#e2a45c'), (1, '#9a5c30')], raggio=True))
    s += sagoma('M276 716A530 176 0 0 1 1336 716A530 176 0 0 1 276 716Z', ''.join(P(f'M240 {y}C560 {y + d} 1040 {y - d} 1380 {y + d}', 'none', s='#8a5026', w=3, o=.45) for y, d in ((572, 4), (612, -6), (664, 6), (720, -5), (776, 6), (828, -6), (868, 4))))
    s += pianta_casa([(620, 590), (1000, 590), (1062, 770), (560, 770)])
    s += P('M903 582L946 628L884 742C836 772 716 762 706 690Z', sfuma([(0, ('#fff3a0', .95)), (1, ('#fff3a0', .3))], 1, 0, 0, 1), o=.8)
    s += bb + bm + bp
    s += gr(rett(-74, -14, 84, 28, '#8f2a22', 7) + rett(-74, -14, 84, 15, '#d8442f', 7) + P('M8 -16L36 -31V31L8 16Z', '#39414d') + P('M8 -16L36 -31V-8L8 -4Z', '#5f6b79') + ell(37, 0, 9, 31, '#fffbe0', s='#39414d', w=3) + rett(-10, -19, 14, 7, '#22262e', 3), 952, 576, 1, 139) + gr(mano(0, 0, 0, 'presa', PELLI[1], 2.04, -1), 984, 560, 1, 168)
    s += matita(834, 655, 1.05, -58, '#3a78b0') + gr(mano(0, 0, 0, 'presa', PELLI[0], 1.5, 1), 854, 624, 1, 128)
    # nonna e figlia, ai due lati del tavolo; radio, tazza, matite e zaino in primo piano
    s += bn + zaino_aperto(1120, 868, .98) + bf + radiolina(510, 850, .94)
    s += gr(ombra(0, 2, 34, 6, .4) + P('M-24 -44H24L20 0H-20Z', '#f6efe0') + P('M24 -36q22 2 16 20t-20 10', 'none', s='#f6efe0', w=7) + ell(0, -44, 24, 7, '#8a4a22') + rett(-23, -30, 46, 8, '#3a78b0'), 690, 850)
    s += ''.join(matita(x, y, 1, a, c) for x, y, a, c in ((800, 822, 12, '#d3402f'), (812, 846, -4, '#1f9a55')))
    s += lume + luce(806, 168, 150, 90, '#fff1bf', .8) + vignetta('#1c0c06', .5)
    return foglio(s)


# ---- 2. quizpc: l'aula dei volontari
def ciclo(x, y, r):
    """Il ciclo dell'emergenza a gessetto: curare il bosco e le case, prepararsi, soccorrere, ricostruire."""
    b, g = '#f6f4e8', '#f5cf5a'
    s = ''
    for k in range(4):
        a0, a1 = math.radians(-90 + k * 90 + 31), math.radians(-90 + k * 90 + 59)
        p, q = (x + math.cos(a0) * r * 1.28, y + math.sin(a0) * r), (x + math.cos(a1) * r * 1.28, y + math.sin(a1) * r)
        ang = math.degrees(math.atan2(q[1] - p[1], q[0] - p[0])) + 10
        s += P(f'M{n(p[0])} {n(p[1])}A{n(r * 1.28)} {n(r)} 0 0 1 {n(q[0])} {n(q[1])}', 'none', s=g, w=9, cap='round') + gr(P('M-15 -14L6 0L-15 14', 'none', s=g, w=9, cap='round', giunti='round'), q[0], q[1], 1, ang)
    # in alto: casa e albero
    s += gr(P('M-52 30V-4L-22 -32L8 -4V30Z', '#3d7a63', s=b, w=6, giunti='round') + rett(-32, 4, 20, 26, '#e8765a') + P('M40 30V6', 'none', s='#c98a52', w=9) + cer(40, -12, 24, '#7cc06a', s=b, w=5), x, y - r)
    # a destra: zaino pronto
    s += gr(P('M-28 36C-36 0 -32 -22 -18 -28H18C32 -22 36 0 28 36Z', '#e8765a', s=b, w=6, giunti='round') + P('M-12 -28q12 -20 24 0', 'none', s=b, w=6) + rett(-17, 4, 34, 22, '#f5cf5a', 5), x + r * 1.28, y)
    # in basso: tenda del campo
    s += gr(P('M-58 30L-18 -28H26L58 30Z', '#5a9ad0', s=b, w=6, giunti='round') + P('M-18 -28L-4 30M-34 30L-18 -4L-4 30', '#2c4f45', s=b, w=5, giunti='round'), x, y + r)
    # a sinistra: casa ricostruita con la gru
    s += gr(P('M-10 34V6L16 -18L42 6V34Z', '#c98a52', s=b, w=6, giunti='round') + P('M-34 34V-34H22M-34 -14L-14 -34M10 -34V-22', 'none', s=b, w=6, cap='round', giunti='round'), x - r * 1.28, y)
    return s


def banco(x, y, w, prof, c='#d99a5a', h=150):
    """Banco visto di fronte, un po' dall'alto: (x, y) è il centro del bordo davanti."""
    k = prof * .28
    f = ombra(x, y + h, w * .56, 16, .4) + ''.join(rett(q, y, 13, h, '#4b5865') + rett(q, y, 5, h, '#8793a0') for q in (x - w / 2 + 16, x + w / 2 - 29)) + rett(x - w / 2 + 22, y + 14, w - 44, h * .74, sfuma([(0, scuro(c, .34)), (1, scuro(c, .2))]), 3) + P(f'M{n(x - w / 2 + 22)} {n(y + h * .4)}H{n(x + w / 2 - 22)}', 'none', s=scuro(c, .42), w=3)
    f += poli([(x - w / 2 + k, y - prof), (x + w / 2 - k, y - prof), (x + w / 2, y), (x - w / 2, y)], sfuma([(0, scuro(c, .1)), (1, chiaro(c, .16))])) + rett(x - w / 2, y, w, 18, scuro(c, .3), 3) + P(f'M{n(x - w / 2 + 8)} {y + 1}H{n(x + w / 2 - 8)}', 'none', s=chiaro(c, .5), w=3)
    return f


def compito(x, y, w, h, segni, obl=0, tablet=False):
    """Foglio o tablet appoggiato al banco, con caselle e spunte."""
    q = [(x - w / 2 + 12 + obl, y - h), (x + w / 2 - 12 + obl, y - h), (x + w / 2, y), (x - w / 2, y)]
    f = quad(q)
    if tablet:
        fuori = [f(-.07, -.1), f(1.07, -.1), f(1.07, 1.1), f(-.07, 1.1)]
        s = poli([(a + 4, b + 7) for a, b in fuori], '#3a1d0c', o=.35) + poli(fuori, '#22262e', s='#22262e', sw=10, giunti='round') + poli(q, sfuma([(0, '#eaf6ff'), (1, '#cfe7f7')]))
    else:
        s = poli([(a + 4, b + 6) for a, b in q], '#3a1d0c', o=.3) + poli(q, '#fffdf6')
    return s + questionario(q, segni, '#2f6f9f')


def quizpc():
    kit.inizia(502)
    s = intonaco(640, '#e3bd84', 6) + rett(0, 520, LA, 130, '#b98250') + rett(0, 512, LA, 12, '#8a5a36') + ''.join(rett(x, 530, 4, 116, '#a06d40') for x in range(0, 1600, 64))
    s += pavimento(642, '#b9784a', 7, AL)
    # finestra a sinistra: sole basso sul paese
    v = rett(40, 60, 380, 340, sfuma([(0, '#f2b56a'), (.5, '#ffdc94'), (1, '#ffe9b8')])) + luce(330, 170, 190, 170, '#fff6cf', 1) + cer(330, 176, 34, '#fffbe6') + P('M40 300C120 240 200 280 260 262S360 240 430 268V420H40Z', '#c99a78') + P('M40 330C140 290 240 320 430 300V420H40Z', '#a8875a')
    v += borgo(176, 384, 250, 124, 12, .2, verde='#7a8a48') + P('M40 384C140 366 260 400 430 376V420H40Z', '#6a7f3e') + cipresso(350, 404, .6, '#3f5f3a') + cipresso(384, 408, .48, '#3f5f3a')
    s += rett(28, 48, 404, 364, '#6a4026', 6) + rett(38, 58, 384, 344, '#a87347', 4) + ritaglio(52, 72, 356, 316, v) + rett(224, 66, 12, 326, '#8a5a36') + rett(46, 170, 368, 9, '#8a5a36') + rett(14, 400, 432, 18, '#6a4026', 4) + rett(14, 398, 432, 8, '#c08a58', 4)
    s += pianta(80, 400, .6, '#b5563a')
    # lavagna
    s += rett(662, 52, 560, 390, '#3a1d0c', 8, o=.3) + rett(650, 40, 560, 390, '#7a4a2c', 8) + rett(650, 40, 560, 10, '#b57448', 5) + rett(668, 58, 524, 354, sfuma([(0, '#2f6a56'), (1, '#24503f')])) + P('M700 90q120 60 240 10M1000 380q90 -40 170 0M690 330q60 40 130 20', 'none', s='#ffffff', w=26, cap='round', o=.05)
    s += rett(690, 428, 480, 14, '#9a6238', 4) + rett(960, 420, 40, 9, '#ffffff', 3) + rett(1010, 420, 30, 9, '#f5cf5a', 3) + rett(1050, 420, 34, 9, '#e8765a', 3) + rett(1100, 414, 54, 15, '#4b5865', 3)
    s += ciclo(932, 236, 116)
    # parete di destra: caschi sulla mensola, giacche appese
    s += rett(1260, 176, 320, 15, '#8a5a36', 4) + ''.join(gr(P('M-46 0C-48 -54 48 -54 46 0Z', c) + P('M-32 -14C-28 -34 -14 -40 -4 -41', 'none', s='#fff', w=6, cap='round', o=.7) + rett(-54, -5, 108, 10, scuro(c, .2), 5) + P('M-8 -40H8L7 -5H-7Z', scuro(c, .12)), x, 172) for x, c in ((1322, '#f6f4ec'), (1428, '#d3302a'), (1532, '#f6f4ec')))
    s += rett(1270, 236, 300, 13, '#8a5a36', 4) + ''.join(cer(x, 256, 6, '#3a2a24') + gr(P('M-22 0L-52 28L-42 160L-28 158L-26 196H26L28 158L42 160L52 28L22 0Q0 16 -22 0Z', c) + P('M-22 0L-52 28L-49 62L-22 48ZM22 0L52 28L49 62L22 48Z', BLU) + rett(-27, 104, 54, 12, ARG) + rett(-27, 130, 54, 12, ARG) + P('M0 10V196', 'none', s=scuro(c, .35), w=3), x, 262) for x, c in ((1340, '#c4242b'), (1470, '#b32027')))
    s += travi(0, 16, '#6a4026', 5)
    # luce radente dalla finestra
    s += P('M60 418H430L1180 900H520Z', sfuma([(0, ('#fff0bd', .5)), (1, ('#fff0bd', 0))], 0, 0, .8, 1))
    # formatore
    s += ombra(596, 690, 90, 14, .4)
    s += pieni(persona(588, 690, 1.56, bs=((-42, -184), (-30, -150), 'presa', 30, -1), bd=((56, -206), (104, -226), 'punta', -12, -1), abito={**DIV, 'pelle': PELLI[1]}, t={'taglio': 'corto', 'cap': 'grigio', 'barba': 'grigio', 'sg': .25, 'umore': 'parla', 'pelle': PELLI[1]}, tra=cartellina(-28, -160, 1, -8)))
    # volontari: due per lato, rivolti verso la lavagna
    dv = {**DIV}

    def volontario(x, y, sc_, bs, bd, pel, t, col, fino):
        return figura(x, y, sc_, bs, bd, collo=col, fino=fino, abito={**dv, 'pelle': PELLI[pel]}, t={'pelle': PELLI[pel], **t})
    c, b = volontario(414, 826, 1.72, ((326, 528), (336, 572), 'presa', 56, -1), ((504, 528), (488, 590), 'piatta', 134, 1), 2, {'taglio': 'ricci', 'cap': 'nero', 'sg': .6}, (4, -231), 620)
    s += c + banco(420, 622, 300, 62) + compito(420, 618, 142, 54, (1, 1), 4) + b + matita(363, 612, 1, 236, '#e0a52e') + gr(mano(0, 0, 0, 'presa', PELLI[2], 1.72, -1), 336, 572, 1, 56)
    c, b = volontario(1186, 826, 1.72, ((1100, 528), (1104, 586), 'piatta', 60, -1), ((1276, 528), (1262, 588), 'punta', 148, 1), 0, {'taglio': 'coda', 'cap': 'biondo', 'sg': -.6, 'occhiali': True}, (-4, -231), 620)
    s += c + banco(1180, 622, 300, 62) + compito(1184, 618, 142, 54, (1, 1), -4, True) + b
    c, b = volontario(196, 960, 2.06, ((94, 616), (104, 672), 'presa', 56, -1), ((304, 616), (292, 690), 'piatta', 136, 1), 0, {'taglio': 'corto', 'cap': 'castano', 'barba': 'castano', 'sg': .7}, (6, -231), 738)
    s += c + banco(206, 740, 400, 84, h=190) + compito(212, 734, 186, 74, (1, 1), 6) + b + matita(139, 723, 1.2, 236, '#3a78b0') + gr(mano(0, 0, 0, 'presa', PELLI[0], 2.06, -1), 104, 672, 1, 56)
    c, b = volontario(1404, 960, 2.06, ((1298, 616), (1298, 672), 'presa', 56, -1), ((1510, 616), (1490, 690), 'piatta', 140, 1), 3, {'taglio': 'lungo', 'cap': 'nero', 'sg': -.7}, (-6, -231), 738)
    s += c + banco(1394, 740, 400, 84, h=190) + compito(1396, 734, 186, 74, (1, 1), -6) + b + matita(1333, 723, 1.2, 236, '#d3402f') + gr(mano(0, 0, 0, 'presa', PELLI[3], 2.06, -1), 1298, 672, 1, 56)
    # in primo piano il banco di chi guarda: tablet con il quiz, foglio, mano con la penna
    s += ombra(800, 800, 480, 60, .35) + poli([(486, 716), (1114, 716), (1230, 900), (370, 900)], sfuma([(0, '#c98a4e'), (1, '#edb878')])) + P('M486 716H1114', 'none', s='#ffe2ae', w=5) + ''.join(P(f'M{480 - d} {716 + d * 1.5:.0f}C700 {722 + d * 1.5:.0f} 900 {708 + d * 1.5:.0f} {1120 + d} {716 + d * 1.5:.0f}', 'none', s='#9a5f34', w=3, o=.4) for d in (26, 62, 96))
    s += compito(560, 856, 190, 116, (1, 1, 0), 22) + compito(806, 874, 290, 146, (1, 1, 1), 0, True)
    m = caps((1180, 960), (1046, 846), 120, 74, '#c4242b') + banda((1180, 960), (1046, 846), .62, 92, 22, ARG) + banda((1180, 960), (1046, 846), .98, 74, 18, scuro('#c4242b', .3))
    s += m + gr(poli([(0, -3), (26, -10), (26, 10), (0, 3)], '#8793a0') + ell(1, 0, 4, 4, '#39414d') + rett(26, -10, 134, 20, '#f4f6f8', 9) + rett(26, 2, 134, 8, '#c3ccd6', 4), 934, 800, 1, 24) + gr(mano(0, 0, 0, 'presa', PELLI[0], 4, -1), 1034, 838, 1, 212)
    s += luce(330, 180, 560, 420, '#ffd98a', .38) + vignetta('#3a1a08', .36)
    return foglio(s)


# ---- 3. accademia: il plastico del territorio, in un giardino dei Castelli
def alberello(x, y, s=1, c='#4f8b42'):
    return rett(x - 2 * s, y - 10 * s, 4 * s, 12 * s, '#7a5638') + P(f'M{n(x)} {n(y - 52 * s)}L{n(x + 16 * s)} {n(y - 8 * s)}H{n(x - 16 * s)}Z', scuro(c, .25)) + P(f'M{n(x)} {n(y - 52 * s)}L{n(x + 5 * s)} {n(y - 8 * s)}H{n(x - 16 * s)}Z', c)


def casina(x, y, s=1, c='#f6e3ba', tc='#d0563a'):
    return gr(poli([(-24, 0), (-24, -28), (6, -28), (6, 0)], c) + poli([(6, 0), (6, -28), (24, -36), (24, -9)], scuro(c, .2)) + poli([(-28, -27), (-9, -50), (10, -27)], chiaro(c, .1)) + poli([(-9, -52), (12, -60), (30, -36), (10, -25)], tc) + rett(-15, -18, 10, 18, '#8a5f3c') + rett(11, -24, 8, 9, '#6fa8cf'), x, y, s)


def plastico():
    """Modello del territorio: collina con frana, bosco con fiammelle, fiume che esce fra le case; davanti si vedono gli strati del terreno."""
    f = quad([(566, 556), (1034, 556), (1100, 716), (500, 716)])
    s = poli([(488, 716), (1112, 716), (1112, 786), (488, 786)], '#7a4a2c') + poli([f(0, 0), f(1, 0), f(1, 1), f(0, 1)], '#8fbf5c')
    # collina a strati, da dietro in avanti
    for k, c in enumerate(('#6fa04a', '#7fb254', '#93c263', '#a8cf74')):
        w, h, y = 136 - k * 28, 44, 652 - k * 40
        s += ell(672, y + 12, w, w * .3, scuro(c, .34)) + rett(672 - w, y - 8, 2 * w, 20, scuro(c, .34)) + ell(672, y - 8, w, w * .3, c)
    s += P('M690 508C716 520 724 560 742 600S776 664 800 672C770 690 716 682 704 656S684 560 690 508Z', '#a8683c') + P('M698 530C712 560 716 600 732 640M716 580C730 610 742 640 762 664', 'none', s='#7a4526', w=5, cap='round') + ''.join(ell(a, b, r, r * .7, '#c49a72') for a, b, r in ((744, 668, 9), (770, 674, 7), (726, 650, 6), (786, 664, 5)))
    s += ''.join(alberello(a, b, k, '#4f8b42') for a, b, k in ((640, 536, .8), (604, 572, .8), (566, 622, .9), (588, 656, .9), (632, 600, .75), (652, 646, .8)))
    # fiume con la zona allagata
    s += P('M842 556C850 590 820 610 838 640S880 680 862 716H960C968 680 930 660 916 634S906 590 890 556Z', '#3f94c8') + P('M836 654C800 668 796 694 812 716H1006C1020 690 984 668 934 660Z', '#6fb9de') + P('M862 576q10 10 4 22M866 628q16 14 24 30M834 696q20 -8 40 0t40 0M930 700q16 -6 30 0', 'none', s='#e9f7ff', w=4.5, cap='round')
    # bosco a destra, con due fiammelle
    for a, b, k in ((934, 584, .9), (966, 580, 1), (1000, 588, 1), (950, 614, 1.05), (984, 618, 1.1), (1022, 620, 1.1), (1040, 650, 1.1)):
        s += alberello(a, b, k, '#3f7f45')
    s += fiamma(1012, 658, .5) + fiamma(1036, 676, .4) + fumo(1020, 612, .28, '#b9b3ae', .7, 6)
    s += casina(840, 690, 1.05) + casina(958, 690, 1, '#f3d0a0', '#b9473a') + casina(908, 712, 1.05, '#f8ead0')
    s += P('M566 700C640 690 700 706 790 704', 'none', s='#f0e2c0', w=10, cap='round') + casina(560, 700, .9, '#f3d0a0') + casina(640, 708, .85)
    # taglio davanti: strati del terreno
    s += P('M500 716H1100V772H500Z', '#9a6238') + P('M500 716H1100V730C980 738 900 726 800 732S600 726 500 734Z', '#7aa84c') + P('M500 752C620 742 700 760 820 750S1000 758 1100 746V772H500Z', '#6a4430') + P('M812 716H1006V726Q910 740 812 726Z', '#3f94c8') + ''.join(ell(a, b, 9, 5, '#c9a27a') for a, b in ((540, 744), (610, 762), (690, 742), (760, 764), (880, 752), (950, 764), (1040, 742), (1076, 764)))
    s += rett(484, 770, 632, 20, '#a8703f', 4) + rett(484, 770, 632, 7, '#d09a62', 3)
    return s


def accademia():
    kit.inizia(503)
    s = rett(0, 0, LA, AL, sfuma([(0, '#6fb4dc'), (.2, '#b5d8dc'), (.38, '#ffe2a4'), (.55, '#ffe9bd'), (1, '#ffe9bd')]))
    s += luce(1130, 250, 620, 380, '#fff3c0', .9) + nuvola(330, 130, 1.1, '#fff0d4', .9) + nuvola(1010, 90, .8, '#fff0d4', .9) + uccelli([(560, 150, .8), (610, 132, .7)])
    s += P('M0 360C160 280 300 330 460 290S760 250 940 300S1300 250 1600 320V620H0Z', '#b9b3a0') + P('M0 410C200 340 380 400 620 350S1100 330 1600 390V640H0Z', '#9fae7a')
    s += borgo(800, 404, 430, 176, 21, .05, verde='#7f9a52') + P('M0 430C240 380 480 430 760 410S1300 380 1600 430V660H0Z', '#8aa656') + filari(60, 420, 430, 540, '#5f8040') + filari(1120, 1500, 420, 530, '#5f8040') + ''.join(cipresso(x, y, k, '#3f6a3e') for x, y, k in ((452, 470, .62), (494, 480, .5), (1090, 470, .6), (1134, 478, .5)))
    # a sinistra la casa di pietra con glicine, a destra la fontanella e il muretto
    s += poli([(0, 0), (300, 0), (300, 620), (0, 620)], '#e0b27c') + rett(262, 0, 38, 620, '#b98250', o=.6) + pietre(10, 60, 5, 8, '#c9a678') + pietre(150, 430, 6, 9, '#c9a678') + pietre(214, 20, 4, 10, '#c9a678')
    s += rett(44, 236, 132, 196, '#f3e6ca', 5) + rett(56, 248, 108, 172, sfuma([(0, '#ffdf9a'), (1, '#7f97a8')])) + linea([(110, 248), (110, 420)], '#f3e6ca', 8) + linea([(56, 320), (164, 320)], '#f3e6ca', 7) + ''.join(rett(q, 242, 50, 186, '#3f7a62', 3) + P(''.join(f'M{q + 6} {256 + k * 15}h38' for k in range(11)), 'none', s='#2c5a48', w=4) for q in (-10, 180)) + rett(30, 430, 160, 14, '#d9c49a', 3)
    s += ''.join(cer(40 + k * 17, 424 - (k % 3) * 9, 12, ('#4f8b42', '#6aa04c')[k % 2]) for k in range(9)) + ''.join(cer(42 + k * 19, 414 - (k % 2) * 12, 7, ('#e0483f', '#f7d9dd', '#f0b02f')[k % 3]) for k in range(8))
    s += rett(0, 560, LA, 340, sfuma([(0, '#dcb884'), (1, '#c4935c')])) + rett(300, 500, 1300, 66, '#c9a678') + rett(300, 492, 1300, 15, '#e6cba0', 4)
    r = random.Random(5)
    s += ''.join(rett(304 + k * 46 + r.uniform(-3, 3), 510 + (k % 2) * 4, r.uniform(34, 42), 20, r.choice(('#b9946a', '#d6b68a', '#c2a078')), 7) + rett(290 + k * 46, 536, r.uniform(34, 42), 20, r.choice(('#b9946a', '#d6b68a', '#c2a078')), 7) for k in range(29))
    for y, h, p in ((572, 26, 96), (604, 34, 124), (646, 44, 160), (698, 56, 206), (762, 66, 250), (836, 74, 300)):
        s += ''.join(rett(-60 + k * p + (y % 3) * p / 3, y, p - 8, h, r.choice(('#d9b380', '#cfa670', '#e6c594', '#c99c66')), 7, o=.75) for k in range(int(LA / p) + 2))
    s += gr(fontana(0, 0, .8), 1496, 650) + cespuglio(1290, 580, 1.1, '#5c9a48', '#e9a0b8') + pianta(330, 640, 1.15, '#c0603f') + cespuglio(40, 640, 1.3, '#4f8b42', '#f0c02f')
    # tiglio che fa da quinta a destra, pergola di glicine in alto
    s += P('M1330 640C1352 480 1344 320 1326 200H1400C1390 340 1400 500 1434 640Z', '#7a5234') + P('M1384 640C1376 480 1378 330 1376 200H1400C1390 340 1400 500 1434 640Z', '#563722') + linea([(1352, 300), (1250, 190)], '#7a5234', 24) + linea([(1380, 280), (1490, 170)], '#6a4630', 24)
    for x, y, q, c in ((1560, 210, 84, '#4f7a34'), (1470, 226, 74, '#547f38'), (1200, 180, 70, '#5a8a3a'), (1290, 214, 72, '#547f38'), (1390, 212, 70, '#4f7a34'), (1130, 96, 72, '#6a9a42'), (1580, 110, 86, '#5f8f3c'), (1220, 100, 84, '#729f46'), (1330, 130, 88, '#6a9a42'), (1450, 130, 92, '#729f46'), (1170, 20, 84, '#7aa84a'), (1290, 34, 96, '#86b052'), (1420, 30, 96, '#8fb85a'), (1540, 24, 90, '#7aa84a')):
        s += chioma(x, y, q, c, 10)
    for k in range(13):
        x = -20 + k * 34
        s += cer(x, 24 + (k % 3) * 14, 36, ('#5f8f3c', '#7aa84a', '#4f7f38')[k % 3])
    for k in range(9):
        x, h = 20 + k * 44, 74 + (k * 37) % 58
        s += ''.join(ell(x + ((j % 2) * 2 - 1) * (11 - j * 1.1), 62 + j * h / 8, 12 - j, 10 - j * .8, ('#a98ad0', '#c6aee6', '#8f6fbe')[(j + k) % 3]) for j in range(8))
    # persone dietro il tavolo
    edu, be = figura(428, 840, 1.86, ((348, 530), (396, 600), 'piatta', 50, -1), ((540, 470), (614, 494), 'aperta', 12, -1), collo=(5, -231), abito={'maglia': '#23708a', 'pant': '#5a4a3c', 'pelle': PELLI[0], 'gilet': None}, t={'taglio': 'lungo', 'cap': 'rosso', 'sg': .55, 'occhiali': True})
    rag, br = figura(830, 790, 1.6, ((752, 510), (768, 566), 'piatta', 92, -1), ((904, 506), (894, 560), 'punta', 104, 1), dy_testa=-3, abito={'maglia': '#f0b02f', 'manica': 'corta', 'pant': '#3a78b0', 'pelle': PELLI[2]}, t={'taglio': 'ricci', 'cap': 'nero', 'sg': -.2, 'sc': 1.16, 'pelle': PELLI[2]})
    mam, bm = figura(1010, 820, 1.86, ((922, 500), (898, 448), 'piatta', 196, 1), ((1092, 512), (1076, 590), 'piatta', 100, 1), collo=(-4, -231), abito={'maglia': '#d9566a', 'pant': '#33476b', 'pelle': PELLI[2]}, t={'taglio': 'caschetto', 'cap': 'nero', 'sg': -.55, 'pelle': PELLI[2]})
    pap, bp = figura(1182, 850, 1.96, ((1092, 524), (1116, 604), 'piatta', 96, -1), ((1276, 536), (1250, 616), 'piatta', 120, 1), collo=(-5, -231), abito={'maglia': '#5f8f5a', 'pant': '#4a4438', 'pelle': PELLI[1]}, t={'taglio': 'corto', 'cap': 'bruno', 'barba': 'bruno', 'sg': -.6, 'pelle': PELLI[1]})
    s += gatto(714, 496, .95, '#d9903f') + edu + pap + mam + rag
    # tavolo di legno con plastico, libri e cartelle
    s += ombra(800, 880, 560, 30, .45) + ''.join(rett(q, 780, 34, 130, '#6a4026') + rett(q, 780, 12, 130, '#9a6238') for q in (366, 1204)) + poli([(360, 600), (1240, 600), (1330, 790), (270, 790)], sfuma([(0, '#b57a48'), (1, '#dba66c')])) + rett(270, 790, 1060, 26, '#7a4a2c', 4) + P('M274 791H1326', 'none', s='#f6cf98', w=4)
    s += ''.join(P(f'M{360 - d * .47:.0f} {600 + d}H{1240 + d * .47:.0f}', 'none', s='#8a5430', w=3, o=.5) for d in (44, 92, 144))
    s += poli([(428, 652), (516, 652), (500, 704), (400, 704)], '#3a1d0c', o=.3) + poli([(430, 644), (510, 644), (496, 690), (408, 690)], '#fffaf0') + poli([(424, 648), (512, 648), (496, 700), (396, 700)], '#2f8a86') + P('M443 648L418 700M424 648H512', 'none', s='#1c5f5c', w=4)
    s += plastico() + br + bm + be + bp
    s += ''.join(gr(rett(-62, -y - 20, 124, 20, c, 3) + rett(-56, -y - 16, 116, 12, '#fff6e0') + rett(-62, -y - 20, 12, 20, scuro(c, .2), 3), 1206 + d, 762) for y, c, d in ((0, '#c8443c', 0), (21, '#2f6f9f', -7), (42, '#e0a52e', 5)))
    s += gr(ombra(0, 4, 82, 9, .3) + P('M0 -10C-24 -26 -62 -24 -84 -14L-96 30C-66 20 -26 20 0 34C26 20 66 20 96 30L84 -14C62 -24 24 -26 0 -10Z', '#8a3a2c') + P('M0 -14C-24 -30 -60 -28 -80 -18L-90 22C-62 13 -26 14 0 28C26 14 62 13 90 22L80 -18C60 -28 24 -30 0 -14Z', '#fffaf0') + P('M0 -14V28', 'none', s='#c9b48c', w=4) + P('M-64 -4q22 -7 46 2M-68 8q24 -7 50 2', 'none', s='#9aa6b3', w=4, cap='round') + P('M26 10L44 -14L62 8Z', '#d0563a') + rett(34, 6, 22, 12, '#7aa84c'), 384, 742)
    return foglio(s + luce(1130, 230, 760, 480, '#ffe2a0', .34) + vignetta('#5a3208', .26))


SCENE = {'quiz-preparazione': quiz_preparazione, 'quizpc': quizpc, 'accademia': accademia}


def main():
    cart = Path(sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('-') else '.')
    nomi = sys.argv[sys.argv.index('--solo') + 1].split(',') if '--solo' in sys.argv else list(SCENE)
    cart.mkdir(parents=True, exist_ok=True)
    from PIL import Image
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
        for k in nomi:
            svg = SCENE[k]()
            (cart / f'{k}.svg').write_text(svg, encoding='utf-8')
            pg = b.new_page(viewport={'width': LA, 'height': AL}, device_scale_factor=2)
            pg.set_content('<!DOCTYPE html><style>body{margin:0;overflow:hidden}svg{display:block}</style>' + svg)
            im = Image.open(io.BytesIO(pg.screenshot())).convert('RGB')
            pg.close()
            if '--grande' in sys.argv:
                im.save(cart / f'{k}-grande.png')
            im.resize((640, 360), Image.LANCZOS).save(cart / f'{k}.jpg', quality=86, optimize=True)
            print(f'{k}: {len(svg) // 1024} KB')
        b.close()


if __name__ == '__main__':
    main()
