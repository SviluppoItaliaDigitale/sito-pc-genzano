#!/usr/bin/env python3
"""Illustrazioni di tre schede di /giochi/: pronto-intervento, campo-accoglienza, formazionepc (SVG 1600x900).
Usa il kit di disegno di scripts/puzzle-emergenze: lo cerca accanto a questo file, nella cartella sorella o in KIT_PUZZLE.

  python3 simulatori.py [CARTELLA] [--jpeg]    scrive i tre SVG; con --jpeg anche <id>.jpg 640x360 (Playwright, CHROMIUM_PATH)"""
import math
import os
import random
import sys
from pathlib import Path

QUI = Path(__file__).resolve().parent
for _c in (os.environ.get('KIT_PUZZLE'), QUI, QUI / 'puzzle-emergenze', QUI.parent / 'puzzle-emergenze'):
    if _c and (Path(_c) / 'kit.py').exists():
        sys.path.insert(0, str(_c))
        break
from scene_pc_lavoro import SEDUTO, carrozzina  # noqa: E402
from scene_pc_pezzi import *  # noqa: E402,F403

W, H = 1600, 900
VERDE = '#2f4a38'


def foglio(corpo):
    """Chiude il disegno; «pennello» muove appena i contorni del paesaggio, come una pittura."""
    d = kit_defs() + ['<filter id="pennello" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>',
                      '<filter id="grana" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .05" numOctaves="4" seed="9"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .4  0 0 0 0 .3  1.5 0 0 0 -.55"/></filter>',
                      '<filter id="morbido" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>']
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>' + ''.join(d) + '</defs>' + corpo + '</svg>\n'


def pittura(s):
    return f'<g transform="translate(-24 -14) scale(1.03)"><g filter="url(#pennello)">{s}</g></g>'


def grana(o=.35):
    return f'<rect width="{W}" height="{H}" filter="url(#grana)" opacity="{o}"/>'


def sfocato(s, o=1):
    return f'<g filter="url(#morbido)" opacity="{o}">{s}</g>'


def alone(x, y, a, b, c='#ffe0a0', o=.8):
    return ell(x, y, a, b, sfuma([(0, (c, o)), (.5, (c, o * .4)), (1, (c, 0))], raggio=True))


def colle(pt, c, giu=H, luce='#ffdf98'):
    """Collina con la cresta illuminata e il piede in ombra."""
    d = curva(pt)
    return P(d + f'L{n(pt[-1][0])} {giu}L{n(pt[0][0])} {giu}Z', sfuma([(0, misto(c, luce, .42)), (.35, c), (1, scuro(c, .25))])) + P(d, 'none', s=misto(c, luce, .65), w=3, o=.6)


def filari(x, y, w, righe, c='#5f7a35', pend=.18, s=1):
    """Vigna vista da lontano."""
    f = ''
    for r in range(righe):
        q = r * 11 * s
        f += linea([(x + q * .9, y + q), (x + w + q * .5, y + q - w * pend)], scuro(c, .3), 5 * s, o=.55) + linea([(x + q * .9, y + q - 2), (x + w + q * .5, y + q - 2 - w * pend)], chiaro(c, .14), 3.4 * s, tratto=f'{n(6 * s)} {n(4 * s)}', o=.9)
    return f


def boschetto(x0, x1, y, q, c='#3f6b3a', r0=12, r1=24):
    f = ''
    for k in range(q):
        x, r = x0 + (x1 - x0) * (k + R.random()) / q, R.uniform(r0, r1)
        yy = y(x) if callable(y) else y + R.uniform(-4, 6)
        col = R.choice([c, misto(c, '#c9a24a', .25), scuro(c, .12), misto(c, '#7fa04a', .3)])
        f += cer(x + 2, yy - r * .5 + 3, r, scuro(col, .32)) + cer(x, yy - r * .6, r * .94, col) + cer(x - r * .3, yy - r * .95, r * .45, misto(col, '#ffe39a', .35), o=.8)
    return f


CALDI = ['#efc48a', '#e6a877', '#f2d7a4', '#dd9a72', '#ecc596', '#f5dfb4']


def borgo(x, y, s=1, luci=.15):
    """Paese dei Castelli in cima al colle: case addossate, chiesa con campanile, cipressi."""
    f = ''
    for riga, (dy, k, xs) in enumerate(((-86, .36, (-150, -96, 40, 98)), (-44, .42, (-214, -150, -86, -20, 50, 118, 176)), (0, .48, (-262, -186, -112, -36, 42, 118, 196)))):
        if riga == 1:
            f += chiesa(-20, -66, .74, '#f0d5a0', '#b65a3c')
        for i, q in enumerate(xs):
            f += casetta(q, dy + (abs(q + 20) * .16), k, R.choice((150, 190)), 2 + (i + riga) % 2, R.choice(CALDI), tc=R.choice(['#b9573a', '#c26a42', '#a84f38']), luci=luci, pers=R.choice(['#4c7a55', '#7a5136', '#56748a']))
    f += ''.join(cipresso(a, b, c, '#39603c') for a, b, c in ((-280, 48, .42), (-238, 50, .5), (278, 48, .5), (306, 58, .4), (20, 8, .34), (-122, 24, .32)))
    return gr(f, x, y, s)


def lago(x, y, a, b, c1='#f6d49a', c2='#3f7fa6'):
    f = ell(x, y + b * .16, a * 1.05, b * 1.1, '#5d5a3a', o=.6) + ell(x, y, a, b, sfuma([(0, c1), (.3, misto(c1, c2, .6)), (1, c2)]))
    return f + ''.join(linea([(x + a * p, y + b * q), (x + a * (p + w), y + b * q)], '#fff1cf', 2.6, o=.65) for p, q, w in ((-.5, -.35, .3), (.05, -.5, .34), (-.2, 0, .24), (.3, .1, .26), (-.55, .3, .2), (-.02, .5, .3)))


def nube(x, y, s, c='#fbd9ad', b='#fff3d6'):
    """Nuvola larga e morbida, accesa dal sole."""
    f = ''.join(ell(a, d, r, r * .44, misto(c, '#a98a98', .25)) for a, d, r in ((-90, 6, 70), (0, 8, 110), (100, 6, 76))) + ''.join(ell(a, d, r, r * .5, c) for a, d, r in ((-96, 0, 62), (-34, -16, 66), (40, -22, 74), (112, -2, 62))) + ''.join(ell(a, d, r, r * .42, b) for a, d, r in ((-44, -26, 42), (36, -34, 52), (-100, -8, 34)))
    return gr(f, x, y, s, o=.92)


# ---- mezzi del Gruppo, dalle foto: fuoristrada verde scuro con tetto bianco e modulo antincendio; furgone bianco con fascia gialla e blu
def fuoristrada(x, y, s=1, flip=False):
    c, o = VERDE, scuro(VERDE, .4)
    b = ombra(215, 3, 250, 17, .6)
    # cassone: serbatoio arancio, naspo nero, telaio tubolare
    b += linea([(14, -112), (14, -196), (146, -206)], '#565f66', 7) + linea([(78, -112), (78, -201)], '#565f66', 6) + rett(22, -178, 62, 66, '#c94a22', 6) + rett(22, -178, 62, 15, '#ea7440', 6) + rett(42, -187, 18, 11, '#39414d', 3) + cer(114, -146, 31, '#15181d') + cer(114, -146, 24, 'none', s='#454d55', w=4) + cer(114, -146, 15, 'none', s='#454d55', w=3.4) + cer(114, -146, 6, '#c8ced6')
    b += P('M2 -50V-122H150V-50Z', o) + P('M2 -60V-122H150V-60Z', c) + rett(-2, -127, 154, 9, chiaro(c, .16), 3) + P('M14 -104H138M14 -88H138', 'none', s=scuro(c, .32), w=3)
    # cabina squadrata con tetto bianco
    b += P('M148 -46V-196Q148 -204 158 -204H284Q294 -204 297 -194L311 -130L404 -122Q417 -120 417 -106V-46Z', o) + P('M148 -58V-196Q148 -204 158 -204H284Q294 -204 297 -194L311 -130L402 -122Q413 -120 413 -106L404 -62Z', c)
    b += P('M143 -184Q144 -211 160 -213H282Q297 -211 301 -184Z', '#d9d8cc') + P('M143 -188Q145 -213 160 -215H281Q295 -212 299 -188Z', '#fbf8ec')
    b += vetro([(160, -136), (160, -178), (216, -178), (216, -136)], '#ffe9bd', '#5f8499') + vetro([(228, -136), (228, -178), (284, -178), (297, -136)], '#ffe9bd', '#5f8499')
    b += P('M222 -182V-56M152 -128H309M306 -56V-126M318 -116L400 -110', 'none', s=scuro(c, .5), w=3) + rett(194, -116, 18, 6, '#15181d', 3) + rett(280, -116, 18, 6, '#15181d', 3)
    b += linea([(152, -124), (306, -124)], misto(c, '#ffe0a0', .4), 3) + linea([(314, -126), (402, -118)], misto(c, '#ffe0a0', .45), 4)
    b += cer(403, -98, 13, '#39414d') + cer(404, -98, 10, '#fff6d2') + cer(406, -76, 5, '#f29a35') + rett(0, -104, 8, 26, '#e23a30', 2) + rett(396, -64, 36, 17, '#22272e', 4) + rett(-8, -64, 26, 15, '#22272e', 4) + linea([(420, -64), (424, -116), (400, -118)], '#22272e', 6) + P('M298 -146h16q5 0 5 5v19h-16Z', '#22272e')
    b += rett(140, -52, 156, 9, '#22272e', 3) + P('M36 -44V-62Q40 -88 66 -88H106Q130 -88 136 -62V-44ZM304 -44V-62Q308 -88 332 -88H374Q396 -88 402 -62V-44Z', '#14171b') + ruota(86, -38, 38, '#d9d6c8') + ruota(353, -38, 38, '#d9d6c8')
    b += lampeggiante(166, -216, 36) + lampeggiante(240, -216, 36)
    return gr(b, x + (420 * s if flip else 0), y, s, flip=flip)


def furgone(x, y, s=1, flip=False):
    c, o = '#f5f4ee', '#c3c7cc'
    corpo = 'M6 -46V-150Q7 -184 30 -188H226C250 -187 266 -176 300 -132L372 -116C394 -110 402 -96 402 -72V-46Z'
    i = f'c{len(kit_defs())}'
    kit_defs().append(f'<clipPath id="{i}"><path d="{corpo}"/></clipPath>')
    b = ombra(205, 3, 236, 16, .55) + P(corpo, c) + f'<g clip-path="url(#{i})">' + rett(0, -70, 420, 30, o) + rett(0, -116, 420, 17, '#f0a800') + rett(0, -99, 420, 10, '#1e3a8a') + rett(0, -190, 420, 10, '#ffffff') + '</g>' + P(corpo, 'none', s='#9fa6ae', w=2.4)
    b += vetro([(24, -130), (26, -168), (84, -168), (84, -130)], '#ffe9bd', '#55788e') + vetro([(96, -130), (96, -168), (166, -168), (166, -130)], '#ffe9bd', '#55788e') + vetro([(178, -130), (178, -168), (232, -168), (276, -130)], '#ffe9bd', '#55788e')
    b += P('M90 -176V-54M172 -176V-54M284 -126V-58M176 -78H282', 'none', s='#8f979f', w=2.6) + rett(150, -112, 8, 18, '#1e3a8a', 3) + rett(184, -112, 8, 18, '#1e3a8a', 3) + P('M262 -146h18q4 0 4 5v17h-18Z', '#2a2d30')
    b += P('M352 -112L390 -102L396 -84L360 -90Z', '#fff6d2', s='#5d6874', w=2) + rett(3, -122, 11, 34, '#e23a30', 3) + rett(376, -66, 34, 20, '#2a2d30', 6) + rett(-4, -64, 30, 18, '#2a2d30', 6)
    b += linea([(40, -198), (220, -198)], '#8793a0', 5) + linea([(60, -198), (60, -188)], '#8793a0', 5) + linea([(200, -198), (200, -188)], '#8793a0', 5)
    b += P('M42 -42a42 44 0 0 1 84 0ZM288 -42a42 44 0 0 1 84 0Z', '#14171b') + ruota(84, -34, 34) + ruota(330, -34, 34) + lampeggiante(146, -200, 62)
    return gr(b, x + (404 * s if flip else 0), y, s, flip=flip)


def cuffie(c='#22262e'):
    return P('M-31 -262A31 33 0 0 1 31 -262', 'none', s=c, w=6, cap='round') + P('M-28 -272A30 31 0 0 1 2 -295', 'none', s='#6b7683', w=2, cap='round') + ''.join(rett(q, -276, 15, 29, c, 7) + rett(q + 3, -272, 5, 21, '#59636f', 2.5) for q in (-39, 24)) + P('M29 -250Q28 -235 15 -238', 'none', s=c, w=3.4, cap='round') + ell(13, -238.5, 5, 3.6, c)


# ---- le tre scene
def pronto_intervento():
    inizia(301)
    # fuori: cielo d'oro, paese sul colle, lago, strada che esce dall'autoparco
    f = rett(0, 0, W, 420, sfuma([(0, '#6fa3c8'), (.45, '#f3cf9a'), (.8, '#ffe6b0'), (1, '#ffe6b0')])) + alone(1010, 190, 520, 260, '#fff0bf', .9) + nube(560, 130, 1, '#f6c9a0') + nube(1150, 110, 1.15) + nube(250, 180, .9, '#f2c6a4') + uccelli([(690, 110, 1), (732, 96, .8), (1010, 78, .8)], '#6a5a62')
    f += colle([(-60, 300), (160, 240), (380, 285), (620, 225), (860, 270), (1120, 215), (1360, 262), (1660, 225)], '#9d9fb0', 480, '#ffe0b0') + colle([(-60, 335), (200, 300), (480, 330), (700, 300), (1000, 320), (1300, 285), (1660, 320)], '#8ba07a', 520)
    f += colle([(560, 400), (700, 330), (800, 286), (900, 268), (1010, 282), (1120, 330), (1260, 400)], '#7f9a50', 520) + filari(640, 384, 150, 5) + filari(1020, 352, 130, 5, pend=-.25) + borgo(905, 284, .58)
    f += boschetto(700, 1150, 372, 26, '#4d7a3c', 9, 17) + lago(915, 418, 250, 34) + boschetto(600, 1240, 462, 34, '#467039', 12, 22)
    f += P('M-40 450C300 420 560 452 760 462S1300 470 1660 440V760H-40Z', sfuma([(0, '#b9b85a'), (.5, '#86a04a'), (1, '#55793a')]))
    # strada a curve con muretto e cipressi
    f += P('M1230 560C1120 540 960 520 820 520S640 500 560 470L530 474C600 520 620 548 560 640L520 760H1400L1330 640Z', '#8c8377') + P('M1230 566C1120 548 960 530 830 532S670 520 590 486C640 540 650 580 610 650L580 760H1380L1310 640Z', '#b3a794')
    f = pittura(f)
    f += ''.join(cipresso(a, b, c, '#35603a') for a, b, c in ((745, 528, .62), (800, 524, .5), (1120, 520, .5)))
    # autoparco
    a = ombra(1345, 604, 260, 16, .4) + rett(1130, 380, 440, 222, sfuma([(0, '#f6d9a6'), (1, '#dfa873')])) + rett(1130, 576, 440, 26, '#a8704c') + tetto(1130, 384, 440, 62, '#b9573a')
    for k in range(2):
        q = 1158 + k * 196
        a += rett(q - 8, 436, 176, 166, '#f7ead0', 4) + rett(q, 444, 160, 158, '#4a3a36') + rett(q, 444, 160, 158, sfuma([(0, ('#ffcf7a', .55)), (1, ('#ffcf7a', .08))])) + rett(q, 444, 160, 30, '#c6453a') + P(f'M{q} 454h160M{q} 464h160', 'none', s='#93302a', w=3) + linea([(q + 16, 500), (q + 16, 590)], '#7a6a5c', 5) + rett(q + 100, 520, 46, 34, '#7a6a5c', 3)
    a += linea([(1344, 452), (1344, 466)], '#5a3526', 5) + alone(1344, 478, 46, 46, '#ffe08a', .9) + P('M1331 480L1337 464H1351L1357 480Z', '#5a3526') + ell(1344, 481, 9, 6, '#fff3b8')
    f += a + furgone(1070, 614, .62, True) + fuoristrada(694, 682, .93, True)
    f += alone(1180, 300, 760, 420, '#ffd58a', .28)
    # finestra aperta della sala radio: dentro è in penombra, la luce entra da fuori
    muro = sfuma([(0, '#a8704e'), (1, '#7f4f3b')])
    s = rett(0, 0, W, H, muro) + grana(.28) + ritaglio(150, 50, 1300, 664, f)
    s += P('M150 712V92Q150 52 190 52H1410Q1450 52 1450 92V712', 'none', s='#5a3526', w=34) + P('M154 712V94Q154 56 192 56H1408Q1446 56 1446 94V712', 'none', s='#a8683f', w=16) + P('M166 712V98Q168 68 196 68H1404Q1434 68 1434 98V712', 'none', s='#ffd89a', w=4, o=.85)
    # anta aperta a sinistra, mensola e carta a destra
    s += P('M166 74L262 118V676L166 712Z', '#7c4a30') + P('M178 102L250 134V372L178 372ZM178 392H250V650L178 678Z', '#cfe0da', o=.55) + P('M178 102L250 134V372L178 372ZM178 392H250V650L178 678Z', 'none', s='#5a3526', w=6) + P('M188 250L240 180M192 300L244 232', 'none', s='#fff', w=7, o=.5, cap='round')
    s += rett(1478, 150, 112, 150, '#f2e6c4', 3) + P('M1484 240C1510 214 1550 250 1588 214M1500 156C1520 200 1510 260 1540 296', 'none', s='#c9853a', w=5) + ell(1548, 190, 20, 12, '#6fa8c0') + cer(1484, 156, 5, '#c4242b') + cer(1584, 156, 5, '#c4242b') + rett(1476, 420, 124, 14, '#5a3526', 3) + ''.join(rett(1488 + k * 21, 420 - q, 18, q, c, 2) for k, (q, c) in enumerate(((74, '#a63d33'), (84, '#2f5d72'), (68, '#d9a441'), (80, '#4f7a4a'), (72, '#7a4a5c'))))
    s += rett(118, 706, 1364, 24, '#8a5636', 5) + rett(118, 706, 1364, 9, '#f0b878', 4)
    # operatrice
    s += sfocato(ell(560, 760, 170, 40, '#1f1a22'), .5)
    s += vol(560, 1076, 2.44, {'sg': .62, 'taglio': 'lungo', 'cap': 'castano', 'umore': 'parla'}, None, bs=((-54, -190), (-41, -238), 'presa', -72, 1), bd=((50, -180), (72, -146), 'piatta', 12, -1), tra=cuffie(), ombrina=False)
    # tavolo della radio
    s += rett(0, 772, 1600, 128, sfuma([(0, '#8f5a3a'), (1, '#4f2f26')])) + rett(0, 766, 1600, 18, '#c98a58') + rett(0, 766, 1600, 5, '#ffd59a') + P('M40 812H520M600 830H1100M1180 812H1560M100 860H700M860 868H1500', 'none', s='#6b402d', w=4, o=.6)
    s += gr(ombra(890, 790, 180, 12, .5) + rett(742, 696, 292, 92, '#2b313a', 10) + rett(742, 696, 292, 16, '#4b5560', 8) + rett(760, 722, 108, 42, '#9ff0a0', 4) + P('M770 744q8 -18 16 0t16 0t16 0t16 0t16 0t8 -4', 'none', s='#1c5a37', w=5) + cer(908, 744, 22, '#8793a0') + cer(908, 744, 16, '#c8ced6') + linea([(908, 744), (918, 732)], '#2b313a', 5) + ''.join(cer(950 + (k % 3) * 28, 730 + (k // 3) * 27, 9, c) for k, c in enumerate(('#ff5a48', '#ffc940', '#7be08a', '#8793a0', '#8793a0', '#ff9a48'))), 46)
    s += ombra(420, 796, 60, 9, .5) + ell(420, 790, 46, 11, '#2b313a') + P('M420 786C420 740 424 716 442 690', 'none', s='#39414d', w=9, cap='round') + gr(rett(-15, -30, 30, 46, '#2b313a', 14) + P('M-11 -18h22M-11 -8h22M-11 2h22', 'none', s='#8793a0', w=3), 450, 676, 1.1, 32)
    s += P('M1090 800L1330 784L1390 850L1100 872Z', '#f4e8c6') + P('M1100 838C1160 806 1230 850 1376 820', 'none', s='#d98a3a', w=7) + ell(1230, 812, 34, 12, '#6fa8c0') + cer(1160, 826, 7, '#c4242b') + cer(1306, 834, 7, '#1e3a8a') + P('M1190 797L1196 866M1280 788L1306 856', 'none', s='#cbb98c', w=3)
    s += gr(P('M-24 -56H24L20 0H-20Z', '#c4443a') + P('M24 -46q24 2 18 22t-22 14', 'none', s='#c4443a', w=8) + ell(0, -56, 24, 6, '#4a2a1e') + P('M-8 -70q-8 -14 2 -24M8 -70q-8 -14 2 -26', 'none', s='#fff', w=4, o=.5, cap='round'), 650, 850, 1.1) + radio(1462, 800, 2.3, 8)
    s += gr(rett(-60, -6, 120, 12, '#e0ad3e', 3) + poli([(60, -6), (78, 0), (60, 6)], '#f0d9a8'), 1180, 880, .7, -14)
    # luce calda che entra
    s += P('M166 706L262 200L900 70H1432V706Z', sfuma([(0, ('#ffd995', .22)), (1, ('#ffd995', 0))], 1, 0, 0, 1)) + rett(0, 0, W, H, sfuma([(.0, ('#2a1420', 0)), (.78, ('#2a1420', 0)), (1, ('#2a1420', .3))], raggio=True))
    return foglio(s)


def campo_accoglienza():
    inizia(302)
    # tramonto sui Castelli
    f = rett(0, 0, W, 430, sfuma([(0, '#6d7fb0'), (.4, '#d99a92'), (.72, '#f9be7c'), (1, '#ffe2a2')])) + alone(760, 268, 620, 330, '#fff0b8', .95) + cer(760, 262, 50, '#fff6d4') + nube(590, 104, 1.1, '#eda48c', '#ffd9a8') + nube(1180, 90, 1.1, '#d99a98', '#f9c8a0') + nube(110, 130, .9, '#f2b088', '#ffe0ac') + nube(980, 190, .6, '#f2b088', '#ffe0ac') + uccelli([(450, 190, 1), (496, 172, .8), (830, 70, .8)], '#6a4a5c')
    f += colle([(-60, 350), (180, 322), (420, 300), (700, 250), (980, 285), (1260, 225), (1660, 270)], '#9a88a4', 480, '#ffc890') + colle([(-60, 380), (300, 352), (620, 340), (900, 300), (1060, 262), (1200, 250), (1340, 270), (1660, 340)], '#8d8c68', 520, '#ffcf8a') + filari(820, 345, 170, 5, '#8a8040') + borgo(1190, 262, .56, .5)
    f += boschetto(-20, 1620, 392, 62, '#5f7340', 10, 22)
    f += P('M-40 396C400 376 1100 384 1660 372V940H-40Z', sfuma([(0, '#d8b95c'), (.22, '#a9a84c'), (.6, '#76904a'), (1, '#4c6e3c')])) + P('M540 930C640 780 700 640 900 560L985 566C900 680 930 790 1100 930Z', '#d8b98a', o=.75)
    f = pittura(f)
    f += ''.join(cipresso(a, b, c, '#4a6040') for a, b, c in ((60, 410, .6), (110, 414, .5)))
    # tende blu in fila, che si allontanano
    for k, (x, y, s1) in enumerate(((610, 440, .36), (694, 456, .45), (800, 476, .56), (930, 502, .7), (1092, 536, .88), (1300, 582, 1.12))):
        f += tenda_campo(x, y, 300, 150, misto('#2c5fa8', '#a07890', .22 - k * .04), s1) + alone(x + 102 * s1, y - 42 * s1, 60 * s1, 60 * s1, '#ffdf8a', .95)
    # panni stesi e lampade fra i pali
    f += linea([(1006, 700), (1006, 420)], '#7a5638', 9) + linea([(1560, 720), (1560, 400)], '#7a5638', 9) + P('M1006 428Q1290 500 1560 408', 'none', s='#4a3a36', w=3) + ''.join(alone(x, y, 34, 34, '#ffe08a', .9) + cer(x, y, 8, '#fff3b8') for x, y in ((1070, 448), (1150, 462), (1230, 468), (1320, 464), (1410, 450), (1490, 432)))
    f += erba(0, 640, 1600, 896, 90, '#5a7a3c', ('#ffffff', '#f0c02f', '#f2a9c0'), 1.1)
    # punto di accoglienza
    f += ''.join(rett(q, 330, 12, 478, '#8a8f99') + rett(q, 330, 4, 478, '#ffe0a8') for q in (186, 604))
    f += gr(P('M150 470L236 352H560L652 470Z', sfuma([(0, '#4f86c8'), (1, '#2c5fa8')])) + P('M400 352H560L652 470H400Z', '#244f8e', o=.55) + P('M150 470L236 352H300L236 470Z', '#ffd9a0', o=.3) + ''.join(P(f'M{150 + k * 62.75:.1f} 468h62.8v20q-31.4 34 -62.8 0Z', '#f7ead0' if k % 2 else '#2c5fa8') for k in range(8)) + ''.join(poli([(a, 470), (b, 470), (236 + (b - 150) * .6454, 352), (236 + (a - 150) * .6454, 352)], '#f7ead0', o=.9) for a, b in [(212.75 + k * 125.5, 275.5 + k * 125.5) for k in range(4)]), 0, -104)
    f += vol(462, 838, 1.42, {'sg': .5, 'taglio': 'caschetto', 'cap': 'nero', 'occhiali': True}, None, bs=((-46, -186), (-20, -150), 'piatta', 40, -1), bd=((50, -190), (64, -236), 'aperta', -78, -1)) + gente(290, 826, 1.34, '#4e8f57', '#33476b', 2, 'corto', 'grigio', .4, {'umore': 'lieto', 'anziano': True, 'barba': 'grigio'}, bs=((-46, -188), (-22, -150), 'presa', 30, -1), bd=((46, -188), (22, -150), 'presa', 150, 1), tra=gr(P('M-15 -34H15L12 0H-12Z', '#fff') + ell(0, -34, 15, 4, '#7a4a2c') + P('M-4 -42q-5 -9 1 -16M6 -42q-5 -9 1 -16', 'none', s='#fff', w=3, o=.8, cap='round'), 0, -140))
    f += ombra(400, 872, 260, 16, .5) + P('M196 700H606L634 744H168Z', '#dba269') + P('M196 700H606L609 705H193Z', '#ffdba0') + rett(168, 744, 466, 104, '#a9683f', 4) + rett(168, 744, 466, 12, '#7c4a30') + ''.join(P(f'M{k} 756V848', 'none', s='#87502f', w=3) for k in (284, 400, 517)) + rett(182, 848, 22, 24, '#6b402d') + rett(598, 848, 22, 24, '#6b402d')
    f += bottiglia(232, 728, .62) + bottiglia(270, 732, .62) + gr(rett(-40, -56, 80, 56, '#d3402f', 8) + rett(-40, -56, 80, 20, '#e8705c', 8) + rett(-34, -34, 68, 24, '#f7e2c0', 3), 340, 736) + gr(P('M-52 -12L30 -18L50 8L-42 16Z', '#fffdf2') + P('M-32 -6L22 -10M-28 2L30 -3', 'none', s='#8793a0', w=4), 452, 724) + gr(''.join(rett(-46, -18 - k * 17, 92, 17, c, 6) + rett(-46, -18 - k * 17, 92, 5, chiaro(c, .35), 3) for k, c in enumerate(('#4e9aa8', '#e0ad3e', '#c8553c'))), 552, 736)
    # volontario che accoglie, donna in carrozzina, famiglia
    f += gente(1254, 868, 1.5, '#d98a3a', '#3b4a6a', 2, 'ricci', 'nero', -.5, {'barba': 'nero'}, bd=((46, -184), (50, -138), 'presa', 92, -1), bs=((-50, -184), (-54, -140), 'presa', 90, 1), mezzo=ombra(54, 0, 34, 6, .3) + rett(26, -104, 58, 98, '#8a4f35', 8) + rett(26, -104, 58, 98, 'none', 8, s='#5f3324', sw=3) + P('M26 -74H84M26 -36H84', 'none', s='#d9a05f', w=5) + P('M42 -104v-16q0 -8 8 -8h10q8 0 8 8v16', 'none', s='#4a2a1e', w=6))
    f += gente(1044, 866, 1.48, '#a5486a', '#3a4668', 2, 'lungo', 'nero', -.45, {'umore': 'lieto'}, bs=((-50, -190), (-38, -152), 'piatta', 120, 1), bd=((48, -186), (62, -142), 'presa', 74, -1))
    f += bimbo(1146, 870, .98, '#f0c02f', '#3a78b0', 2, 'ricci', 'nero', -.5, bs=((-44, -196), (-34, -226), 'presa', -40, 1), bd=((40, -182), (16, -158), 'presa', 170, 1), tra=gr(''.join(cer(a, b, r, '#b9793f') for a, b, r in ((-15, -42, 9), (15, -42, 9), (0, -28, 20), (0, 6, 23), (-22, 2, 9), (22, 2, 9), (-13, 26, 10), (13, 26, 10))) + ell(0, -22, 9, 7, '#ecc896') + ell(0, 8, 13, 14, '#ecc896') + cer(-7, -32, 2.6, '#2a1a14') + cer(7, -32, 2.6, '#2a1a14') + ell(0, -25, 3.4, 2.4, '#2a1a14'), 2, -162, .9))
    f += carrozzina(884, 872, 1.52, gente(0, 0, 1, '#4e9aa8', '#5a4a6a', 0, 'caschetto', 'bianco', -.35, {'umore': 'lieto', 'anziano': True}, **SEDUTO, bs=((-44, -142), (-22, -102), 'piatta', 50, -1), bd=((44, -142), (22, -102), 'piatta', 130, 1), mezzo=P('M-36 -100H36Q44 -98 43 -84L37 -42Q0 -30 -37 -42L-43 -84Q-44 -98 -36 -100Z', '#d9733f') + P('M-41 -78Q0 -66 41 -78M-39 -58Q0 -46 39 -58M-18 -99L-20 -36M18 -99L20 -36', 'none', s='#f4c98a', w=4)))
    f += vol(686, 868, 1.52, {'sg': .55, 'copri': 'cappello', 'copri_c': BLU, 'cap': 'biondo', 'taglio': 'corto'}, None, bs=((-44, -186), (-46, -140), 'piatta', 92, 1), bd=((48, -188), (66, -152), 'aperta', 24, -1))
    f += gr(cane(0, 0, 1.1, pett=None, c='#c99052'), 1496, 872, 1, 0, True)
    # luce radente
    f += P('M0 0H1600V900H0Z', sfuma([(0, ('#ffb870', .14)), (.5, ('#ff9a5a', .05)), (1, ('#3a2a60', .22))], 0, 0, 0, 1)) + alone(760, 268, 820, 520, '#ffe3a0', .24)
    return foglio(f)


def motopompa(x, y, s=1):
    f = ombra(0, 4, 130, 13, .5) + P('M-96 0V-118H96V0', 'none', s='#39414d', w=10, giunti='round') + rett(-96, -14, 192, 10, '#39414d', 4) + rett(-64, -92, 92, 76, '#c4442b', 9) + rett(-64, -92, 92, 24, '#ef7a48', 9) + P('M-52 -56h66M-52 -44h66M-52 -32h66', 'none', s='#7d2418', w=5) + cer(52, -50, 31, '#8793a0') + cer(52, -50, 23, '#c8ced6') + cer(52, -50, 8, '#39414d') + rett(40, -104, 24, 26, '#8793a0', 4) + rett(-44, -106, 30, 15, '#22262e', 4)
    return gr(f, x, y, s)


def plastico(x, y, w):
    """Modello in rilievo del territorio, su un tavolo: cratere con il lago, paese, strade e bandierine."""
    a, b = w / 2, w * .2
    f = ombra(0, b + 190, a * 1.15, 22, .5) + ''.join(rett(q, b, 22, 188, '#7c4a30', 3) + rett(q, b, 8, 188, '#b67a4c', 3) for q in (-a * .92, a * .92 - 22))
    f += P(f'M{n(-a * .8)} {n(-b)}H{n(a * .8)}L{n(a)} {n(b)}H{n(-a)}Z', '#c8cf7a') + rett(-a - 6, b - 2, w + 12, 34, '#8a5636', 4) + rett(-a - 6, b - 2, w + 12, 10, '#f0b878', 4)
    f += P(f'M{n(-a * .8)} {n(-b)}H{n(a * .8)}L{n(a)} {n(b)}H{n(-a)}Z', 'none', s='#8a5636', w=10, giunti='round')
    f += P(f'M{n(-a * .74)} {n(-b * .2)}C{n(-a * .6)} {n(-b * 1.9)} {n(-a * .42)} {n(-b * 1.95)} {n(-a * .24)} {n(-b * 1.9)}S{n(a * .12)} {n(-b * 1.6)} {n(a * .22)} {n(-b * .1)}C{n(0)} {n(b * .55)} {n(-a * .5)} {n(b * .5)} {n(-a * .74)} {n(-b * .2)}Z', sfuma([(0, '#a9bd58'), (1, '#5f8a42')])) + P(f'M{n(-a * .66)} {n(-b * .3)}C{n(-a * .5)} {n(b * .1)} {n(-a * .1)} {n(b * .15)} {n(a * .14)} {n(-b * .25)}M{n(-a * .6)} {n(-b * .7)}C{n(-a * .46)} {n(-b * .4)} {n(-a * .1)} {n(-b * .36)} {n(a * .06)} {n(-b * .7)}', 'none', s='#48703a', w=4, o=.7)
    f += ell(-a * .29, -b * 1.5, a * .25, b * .34, '#6c7f3c') + ell(-a * .29, -b * 1.44, a * .2, b * .24, '#4a9cc8') + P(f'M{n(-a * .4)} {n(-b * 1.46)}h{n(a * .14)}M{n(-a * .28)} {n(-b * 1.36)}h{n(a * .12)}', 'none', s='#dff3fb', w=4, cap='round')
    f += P(f'M{n(a * .2)} {n(b * .1)}C{n(a * .34)} {n(-b * 1.3)} {n(a * .62)} {n(-b * 1.35)} {n(a * .8)} {n(-b * .1)}C{n(a * .6)} {n(b * .5)} {n(a * .36)} {n(b * .5)} {n(a * .2)} {n(b * .1)}Z', sfuma([(0, '#d8c46a'), (1, '#8fa04a')]))
    for q, r, k in ((.36, -.5, 1), (.46, -.78, 1.1), (.56, -.72, 1), (.5, -.36, 1.15), (.62, -.34, 1), (.4, -.1, 1.1)):
        f += gr(rett(-15, -20, 30, 20, '#f6dfb0') + rett(4, -20, 11, 20, '#d9a877') + poli([(-20, -19), (0, -38), (20, -19)], '#c0553a'), a * q, b * r, k)
    f += P(f'M{n(-a * .9)} {n(b * .7)}C{n(-a * .3)} {n(b * .5)} {n(a * .1)} {n(b * .9)} {n(a * .3)} {n(b * .45)}S{n(a * .7)} {n(b * .5)} {n(a * .92)} {n(b * .3)}', 'none', s='#fff3d2', w=10, cap='round') + P(f'M{n(a * .02)} {n(-b * .98)}C{n(a * .1)} {n(-b * .2)} {n(-a * .02)} {n(b * .2)} {n(a * .1)} {n(b * .92)}', 'none', s='#4a9cc8', w=8, cap='round')
    for q, r, c in ((-.56, -.5, '#d3402f'), (.18, .3, '#1e3a8a'), (.72, -.2, '#f0a800'), (-.3, .25, '#d3402f')):
        f += linea([(a * q, b * r), (a * q, b * r - 52)], '#39414d', 4) + P(f'M{n(a * q)} {n(b * r - 52)}l30 9l-30 11Z', c)
    f += ''.join(cer(a * q, b * r - 9, 9, '#3f6b3a') + cer(a * q - 3, b * r - 12, 4, '#8fb25a') for q, r in ((-.84, .4), (-.72, .55), (-.6, .3), (.84, .1), (-.1, .45), (-.46, .66), (.02, -.5), (.56, .7)))
    return gr(f, x, y)


def formazionepc():
    inizia(303)
    f = rett(0, 0, W, 440, sfuma([(0, '#5f9cc8'), (.5, '#bcd8d2'), (.85, '#fff0c0'), (1, '#fff0c0')])) + alone(1240, 150, 620, 330, '#fff3c0', .95) + nube(360, 110, 1.15, '#f4e2c4', '#fffaf0') + nube(1020, 80, .9, '#f7e6c2', '#fffaf0') + nube(1480, 190, .8, '#f7e0b4', '#fffaf0')
    f += colle([(-60, 330), (200, 262), (460, 300), (760, 235), (1060, 290), (1340, 232), (1660, 290)], '#8fa9b0', 480, '#ffeabc') + colle([(-60, 350), (140, 300), (330, 258), (470, 250), (610, 290), (800, 350), (1200, 330), (1660, 350)], '#88a35a', 520) + filari(640, 352, 150, 5, pend=-.1) + filari(80, 372, 140, 4) + borgo(400, 262, .55) + lago(760, 392, 210, 22, '#dfeecb', '#4a90b4')
    f += boschetto(-20, 1620, 424, 66, '#4f7d3f', 11, 24) + P('M-40 428C400 410 1200 416 1660 420V940H-40Z', sfuma([(0, '#c2c060'), (.25, '#93ab50'), (1, '#587f3e')])) + P('M180 940C260 640 480 540 800 530S1380 620 1480 940Z', sfuma([(0, '#e6cb94'), (1, '#c79c64')]))
    f = pittura(f)
    f += pino(70, 560, 1.7, '#4a7d42') + pino(1520, 560, 1.9, '#447a40') + pino(1390, 500, 1.15, '#568848') + pino(210, 490, 1, '#5b8c4a')
    f += erba(0, 560, 380, 890, 40, '#55803c', ('#fff', '#f0c02f')) + erba(1260, 560, 1600, 890, 40, '#55803c', ('#fff', '#f2a9c0'))
    # postazione dei sacchi di sabbia
    f += ombra(300, 640, 230, 15, .4) + ''.join(sacco(x, y, 1.1, misto('#e0c48e', '#b98d58', R.uniform(0, .35))) for y, xs in ((640, (150, 228, 306, 384, 462)), (613, (190, 268, 346, 424)), (586, (228, 306, 384))) for x in xs)
    f += vol(110, 690, 1.06, {**CASCO, 'sg': .6, 'cap': 'nero', 'pelle': PELLI[3]}, {**GU, 'pelle': PELLI[3]}, **CAMMINA, bs=((-44, -184), (-20, -146), 'presa', 20, -1), bd=((46, -184), (24, -146), 'presa', 160, 1), mezzo=sacco(0, -128, 1.35, '#ecd29c'))
    # postazione della motopompa: vasca, tubo, coni
    f += ell(1420, 660, 150, 34, '#b0502f') + ell(1420, 648, 150, 32, '#ef8a4a') + ell(1420, 648, 132, 25, '#4f9cc4') + P('M1330 644q20 -9 40 0M1410 655q24 -9 48 0M1450 638q20 -8 40 0', 'none', s='#e4f5fb', w=4, cap='round')
    f += P('M1262 588C1320 560 1340 590 1352 640', 'none', s='#2b313a', w=15, cap='round') + motopompa(1226, 646, 1) + P('M1150 606C1110 640 1180 704 1270 712S1450 770 1530 758S1606 660 1524 638', 'none', s='#7d2418', w=15, cap='round') + P('M1150 606C1110 640 1180 704 1270 712S1450 770 1530 758S1606 660 1524 638', 'none', s='#e0654a', w=9, cap='round')
    f += vol(1516, 790, 1.14, {**CASCO, 'sg': -.6, 'taglio': 'coda', 'cap': 'rosso'}, GU, bs=((-48, -184), (-46, -150), 'presa', 70, -1), bd=((42, -182), (2, -146), 'presa', 140, 1), mezzo=linea([(8, -133), (-52, -139)], '#7d2418', 13) + linea([(8, -133), (-52, -139)], '#e0654a', 8) + linea([(-52, -139), (-76, -141)], '#39414d', 11) + P('M-82 -141Q-104 -142 -118 -122', 'none', s='#bfe6f7', w=8, cap='round'))
    f += cono(1120, 560, 1) + cono(1330, 742, 1.35) + cono(1210, 760, 1.3) + cono(420, 700, 1.25) + cono(520, 566, .95)
    # cavalletto con la carta
    f += linea([(930, 440), (890, 690)], '#7c4a30', 13) + linea([(1110, 440), (1152, 690)], '#7c4a30', 13) + linea([(1020, 200), (1020, 640)], '#6b402d', 11) + rett(874, 172, 292, 268, '#8a5636', 6) + rett(886, 184, 268, 244, '#fbf3d6') + P('M886 330C940 290 990 350 1050 316S1120 260 1154 268V428H886Z', '#cadb92') + ell(974, 282, 48, 29, '#5faed2') + P('M1000 304C1040 330 1040 380 1110 428', 'none', s='#5faed2', w=9) + P('M886 392C960 360 1040 380 1154 320M1080 184C1060 250 1080 330 1060 428', 'none', s='#e08a3a', w=8) + ''.join(rett(x, y, 20, 15, '#c0553a') for x, y in ((1084, 290), (1110, 284), (1094, 264), (1120, 306))) + P('M1040 224a30 30 0 1 0 .1 0', 'none', s='#d3202a', w=7) + rett(862, 436, 316, 14, '#b67a4c', 4)
    # istruttore
    f += vol(790, 706, 1.42, {'sg': .35, 'copri': 'cappello', 'copri_c': BLU, 'cap': 'grigio', 'barba': 'grigio', 'umore': 'parla'}, None, bd=((52, -208), (92, -240), 'punta', -30, -1), bs=((-48, -190), (-58, -156), 'aperta', 130, 1))
    # squadra attorno al tavolo: chi sta dietro ha le gambe coperte dal piano, le mani che indicano tornano sopra il plastico
    dietro_s = vol(582, 776, 1.28, {**CASCO, 'sg': .7, 'taglio': 'coda', 'cap': 'castano', 'umore': 'attento'}, None, bs=((-44, -186), (-46, -140), 'piatta', 92, 1), bd=((50, -190), (82, -168), 'punta', 18, -1))
    dietro_d = vol(1022, 776, 1.28, {**CASCO, 'sg': -.7, 'taglio': 'corto', 'cap': 'nero', 'barba': 'nero', 'pelle': PELLI[3]}, {'pelle': PELLI[3]}, bs=((-48, -190), (-74, -164), 'punta', 150, 1), bd=((44, -186), (46, -140), 'piatta', 88, -1))
    f += dietro_s + dietro_d + plastico(800, 690, 480) + ritaglio(604, 470, 130, 122, dietro_s) + ritaglio(866, 470, 126, 122, dietro_d)
    f += vol(476, 874, 1.56, {**CASCO, 'sg': .7, 'taglio': 'corto', 'cap': 'biondo', 'occhiali': True}, None, bs=((-46, -186), (-24, -150), 'presa', 20, -1), bd=((46, -184), (22, -146), 'presa', 160, 1), mezzo=cartellina(0, -158, .95, 4))
    f += vol(1124, 876, 1.56, {**CASCO, 'sg': -.7, 'taglio': 'ricci', 'cap': 'bruno', 'pelle': PELLI[1]}, {'pelle': PELLI[1]}, bs=((-46, -184), (-26, -148), 'presa', 30, -1), bd=((46, -184), (22, -148), 'presa', 150, 1), mezzo=radio(0, -152, 1.25))
    f += sacca(330, 872, 1.15, BLU) + cassetta_ps(1310, 882, .95)
    f += P('M0 0H1600V900H0Z', sfuma([(0, ('#ffdf9a', .26)), (.5, ('#ffc06a', .06)), (1, ('#2a3a5a', .2))], 1, 0, 0, .8))
    return foglio(f)


SCENE = {'pronto-intervento': pronto_intervento, 'campo-accoglienza': campo_accoglienza, 'formazionepc': formazionepc}


def main():
    import io
    arg = [a for a in sys.argv[1:] if not a.startswith('--')]
    dove = Path(arg[0]) if arg else QUI
    for k, f in SCENE.items():
        (dove / f'{k}.svg').write_text(f(), encoding='utf-8')
    if '--jpeg' in sys.argv:
        from PIL import Image
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
            pg = b.new_page(viewport={'width': W, 'height': H})
            for k in SCENE:
                pg.set_content('<!DOCTYPE html><style>body{margin:0;overflow:hidden}svg{display:block}</style>' + (dove / f'{k}.svg').read_text(encoding='utf-8'))
                im = Image.open(io.BytesIO(pg.screenshot())).convert('RGB')
                if os.environ.get('PROVA_GRANDE'):
                    im.save(Path(os.environ['PROVA_GRANDE']) / f'{k}.png')
                im.resize((640, 360), Image.LANCZOS).save(dove / f'{k}.jpg', quality=86, optimize=True, progressive=True)
            b.close()


if __name__ == '__main__':
    main()
