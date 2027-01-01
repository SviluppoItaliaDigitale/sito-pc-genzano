"""Le otto scene della Protezione Civile di Genzano di Roma (divisa rossa e blu, mezzi rossi e fuoristrada verde, dalle foto dei volontari).
Regole: volontari con i dispositivi di protezione giusti, nessuno dirige il traffico, nessuno nell'acqua, pubblico lontano dal pericolo."""
import kit
from kit import *  # noqa: F403


def kit_defs():
    return kit._defs

ROSSO, BLU, ARG = '#c4242b', '#1c2b52', '#eef1f4'
DIV = {'maglia': ROSSO, 'pant': ROSSO, 'fasce': ARG, 'ginocchio': BLU, 'spalline': BLU, 'scarpe': '#23262e'}
GU = {'guanti': '#e3b94a'}
CASCO = {'copri': 'casco', 'copri_c': '#f4f6f8'}
CASCOR = {'copri': 'casco', 'copri_c': '#d3202a'}


def ritaglio(x, y, w, h, dentro):
    """Mostra solo la parte di disegno che cade nel rettangolo."""
    i = f'c{len(kit_defs())}'
    kit_defs().append(f'<clipPath id="{i}"><rect x="{x}" y="{y}" width="{w}" height="{h}"/></clipPath>')
    return f'<g clip-path="url(#{i})">{dentro}</g>'


def vol(x, y, s=1, t=None, extra=None, **k):
    return persona(x, y, s, abito={**DIV, **(extra or {})}, t={**(t or {})}, **k)


def sacco(x, y, s=1, c='#d9c39a'):
    return gr(P('M-34 0C-42 -6 -42 -20 -32 -24C-14 -30 16 -30 32 -24C42 -20 42 -6 34 0Z', scuro(c, .22)) + P('M-33 -4C-40 -9 -38 -19 -30 -23C-12 -28 16 -28 30 -23C36 -18 34 -10 20 -8C0 -5 -18 -5 -33 -4Z', c) + P('M-34 -14l-8 -5M-34 -12l-8 4M-10 -20q8 4 18 0', 'none', s=scuro(c, .4), w=2, cap='round'), x, y, s)


def alluvione():
    inizia(11)
    s = cielo('#6f8ba6', '#9db4c6', '#c3d1da')
    for x, y, k, c in ((60, 130, 1.9, '#8fa3b6'), (330, 90, 2.2, '#a9bac8'), (700, 140, 2, '#8598ab'), (1010, 80, 2.3, '#a3b5c4'), (1330, 150, 2, '#8b9eb1'), (180, 210, 1.5, '#b4c3cf'), (880, 215, 1.5, '#b9c7d2'), (1480, 60, 1.6, '#9db0c0')):
        s += nuvola(x, y, k, c)
    s += monti(330, 130, '#7d93a0', 190, 4) + monti(370, 110, '#6a8a72', 140, 8)
    s += ''.join(cipresso(x, 372 + (x * 7 % 23), .36) for x in range(30, 1600, 97)) + ''.join(albero(x, 384, .3, c, 90) for x, c in ((90, '#567f4a'), (430, '#4d7844'), (760, '#5d8a4e'), (1120, '#4d7844'), (1540, '#567f4a')))
    s += prato(345, 620, '#6a8a72', 30) + casetta(900, 420, 0.42, 190, 1, '#d9c7a4') + casetta(40, 352, 0.42, 190, 1, '#d8b394') + chiesa(560, 430, .62) + ''.join(albero(x, y, .5, c, 100) for x, y, c in ((800, 520, '#567f4a'), (1010, 500, '#4d7844'), (1130, 470, '#5d8a4e'), (880, 560, '#4d7844')))
    # traliccio e mulino sulle colline
    s += P('M468 330L492 200L516 330M476 290H508M482 252H502M478 312L506 270M506 312L480 270', 'none', s='#5b6b7c', w=4, giunti='round') + P('M492 200V176', 'none', s='#5b6b7c', w=4) + cer(492, 174, 5, '#e04848')
    s += P('M1462 330L1474 236H1510L1522 330Z', '#e8dcc2') + P('M1470 238Q1492 206 1514 238Z', '#a94f35') + rett(1485, 292, 16, 38, '#6a4a30', 3) + gr(''.join(gr(rett(-4, -56, 8, 50, '#7a5b3c') + rett(3, -54, 14, 36, '#f4ead2', 2, s='#a08a68', sw=1.5), 0, 0, 1, a) for a in (20, 110, 200, 290)) + cer(0, 0, 6, '#6a4a30'), 1492, 244)
    # paese allagato: case, piani alti abitati
    s += casa(20, 690, 250, 3, '#e9c08f', '#b9573a', '#3f6f86', .9, 3, False) + casa(300, 660, 210, 3, '#dfa48a', '#a94f35', '#4c7a55', .6, 3, False) + casa(545, 640, 190, 2, '#efe0bd', '#b9573a', '#7a4a3a', .8, 2, False) + casa(1180, 650, 230, 3, '#e8d0a8', '#b3553a', '#3f6f86', .8, 3, False) + casa(1430, 670, 200, 3, '#d9a98c', '#a94f35', '#4c7a55', .7, 2, False)
    s += albero(830, 660, .95, '#4f8546', 160) + albero(1090, 640, .8, '#5a8f4c', 150) + lampione(960, 690, 1, True) + lampione(770, 700, .9, True)
    # balcone con famiglia al sicuro
    fam = persona(0, 0, .42, t={'taglio': 'lungo', 'cap': 'castano', 'umore': 'lieto'}, abito={'maglia': '#e0ad3e'}, bd=((52, -206), (60, -250), 'aperta', -84, -1), ombrina=False) + persona(38, 0, .44, t={'cap': 'nero', 'pelle': PELLI[1]}, abito={'maglia': '#3a78b0', 'pelle': PELLI[1]}, ombrina=False) + persona(70, 0, .3, t={'taglio': 'ricci', 'sc': 1.2}, abito={'maglia': '#4e8f57'}, bd=((40, -250), (40, -292), 'aperta', -90, -1), ombrina=False)
    bx, by = 1236, 520
    s += rett(bx - 30, by - 118, 150, 120, '#ffe9ae') + rett(bx - 36, by - 124, 162, 8, '#f7f1e4') + gr(fam, bx + 8, by) + rett(bx - 44, by - 2, 178, 12, '#cbb898', 2) + ''.join(rett(bx - 42 + k * 14.4, by - 44, 4, 44, '#39414d') for k in range(13)) + rett(bx - 44, by - 49, 178, 7, '#39414d', 3)
    nonna = persona(0, 0, .42, t={'taglio': 'caschetto', 'cap': 'bianco', 'occhiali': True, 'anziano': True}, abito={'maglia': '#b55a72'}, bs=((-50, -210), (-56, -252), 'aperta', -96, 1), ombrina=False)
    s += rett(352, 486, 84, 96, '#ffe9ae') + gr(nonna, 394, 588) + rett(338, 582, 112, 10, '#cbb898', 2) + ''.join(rett(341 + k * 15, 546, 4, 38, '#39414d') for k in range(8)) + rett(338, 541, 112, 7, '#39414d', 3)
    # acqua: sale fino a coprire i piani terra
    acq = sfuma([(0, '#a08c6a'), (.5, '#8b7754'), (1, '#74623f')])
    s += P('M0 636C200 626 380 646 560 632C760 620 900 640 1080 630C1280 622 1440 640 1600 628L1600 1000L0 1000Z', acq)
    for _ in range(95):
        x, y = R.uniform(-20, 1560), R.uniform(646, 900)
        k = .5 + (y - 640) / 260
        s += P(f'M{n(x)} {n(y)}q{n(16 * k)} {n(-7 * k)} {n(32 * k)} 0q{n(14 * k)} {n(6 * k)} {n(30 * k)} 0', 'none', s=R.choice(['#c8b68f', '#dccba6', '#6b5836']), w=2.6, cap='round', o=.75)
    for x, y, w, c in ((60, 655, 70, '#e9c08f'), (360, 650, 60, '#dfa48a'), (600, 648, 60, '#efe0bd'), (1250, 650, 70, '#e8d0a8'), (1480, 652, 60, '#d9a98c')):
        s += ''.join(rett(x + j * 7, 660 + j * 16, w - j * 12, 5, c, 2, o=.4) for j in range(4))
    # cose trascinate dalla corrente
    s += gr(rett(-40, -16, 80, 30, '#4f8fb8', 8) + rett(-40, -16, 80, 9, '#8fc0dd', 6), 180, 760, 1, -9) + ell(182, 776, 60, 9, '#6b5836', o=.5)
    s += gr(cer(0, 0, 30, '#22262e') + cer(0, 0, 15, '#8b7754'), 470, 742, 1) + ell(470, 764, 40, 8, '#8b7754')
    s += gr(linea([(-90, 6), (80, -4)], '#6a4a30', 15) + linea([(20, -2), (62, -36)], '#6a4a30', 8) + linea([(-30, 2), (-62, -28)], '#7a5638', 7) + cer(70, -40, 11, '#5c8a3a') + cer(-66, -32, 10, '#6b9a43'), 800, 758, 1, 5)
    s += gr(rett(-30, -24, 60, 46, '#b5793f', 3) + P('M-30 -8h60M-30 8h60M-12 -24v46M10 -24v46', 'none', s='#7a4a2c', w=3), 1090, 742, 1, 13) + ell(1092, 770, 46, 8, '#8b7754')
    s += gr(cer(0, 0, 17, '#e0574a') + P('M-16 -6Q0 6 16 -6M0 -17Q9 0 0 17', 'none', s='#fff', w=4), 1330, 760) + gr(rett(-36, -8, 72, 12, '#cfd6de', 4) + linea([(-28, 0), (-36, -34)], '#cfd6de', 6) + linea([(28, 0), (36, -34)], '#cfd6de', 6), 620, 800, 1, -14)
    # cartello di strada chiusa che spunta dall'acqua
    s += rett(946, 690, 9, 120, '#8793a0') + cer(950, 690, 36, '#d3202a') + cer(950, 690, 27, '#fff') + ''.join(ell(950, 806 + k * 7, 26 + k * 12, 5, 'none', s='#dccba6', w=2, o=.6) for k in range(2))
    # strada alta e sicura in primo piano
    s += P('M0 916C300 876 700 866 1000 872C1250 876 1450 888 1600 900L1600 1200L0 1200Z', '#6f9a4f') + erba(0, 900, 1600, 950, 70, '#5b8a40') + ''.join(sasso(x, y, k) for x, y, k in ((40, 940, .9), (300, 912, .8), (620, 900, 1), (900, 896, .7), (1240, 900, .9), (1500, 922, 1)))
    s += P('M0 972C300 932 700 922 1000 928C1250 932 1450 944 1600 956L1600 1200L0 1200Z', '#7f8894') + P('M0 966C300 926 700 916 1000 922C1250 926 1450 938 1600 950L1600 966C1450 954 1250 942 1000 938C700 932 300 942 0 982Z', '#c9ced4') + P('M0 1168C400 1140 1000 1140 1600 1160', 'none', s='#f2f4f6', w=9, tratto='80 56', o=.9)
    for _ in range(70):
        s += ell(R.uniform(0, 1600), R.uniform(1000, 1195), R.uniform(3, 12), 2, R.choice(['#69727e', '#949da8']), o=.7)
    s += pozza(560, 1186, 90, 11, '#9fb4c6') + pozza(1330, 1120, 110, 13, '#9fb4c6') + pozza(90, 1100, 80, 11, '#9fb4c6')
    # muretto di sacchi
    for r in range(3):
        for k in range(7 - r):
            s += sacco(700 + k * 64 + r * 32, 966 - r * 23, .96, ['#d9c39a', '#cfb78b', '#e2cfa9'][(k + r) % 3])
    s += transenna(520, 972, 1.05) + transenna(1190, 972, 1.05)
    s += pickup(20, 1100, .98, testo='PROTEZIONE CIVILE', carico=rett(20, -150, 40, 34, '#3a78b0', 4) + gr(sacco(0, 0, .8), 90, -118) + gr(sacco(0, 0, .8), 120, -138) + linea([(16, -122), (16, -168), (140, -168), (140, -122)], '#39414d', 5))
    s += autobotte(1128, 1112, .72, flip=True)
    # volontari: caschi, guanti, stivali, giubbotti
    s += vol(590, 1160, .98, {**CASCO, 'sg': -.4, 'cap': 'nero', 'umore': 'attento'}, GU, bd=((50, -192), (34, -226), 'presa', -100, -1), tra=radio(33, -240, .95))
    s += vol(770, 1120, .96, {**CASCO, 'sg': .5, 'cap': 'castano', 'taglio': 'coda', 'umore': 'attento'}, GU, bs=((-38, -178), (-10, -152), 'presa', 20, -1), bd=((40, -178), (28, -150), 'presa', 170, 1), tra=gr(sacco(0, 0, 1.3), 4, -134))
    s += vol(985, 1130, 1.0, {**CASCO, 'sg': -.6, 'cap': 'grigio', 'barba': 'grigio', 'pelle': PELLI[1], 'umore': 'parla'}, {**GU, 'pelle': PELLI[1]}, bs=((-56, -208), (-96, -222), 'punta', 184, 1))
    s += cono(480, 1150, 1.1) + cono(1120, 1176, 1.1)
    s += pioggia(150, y1=900) + pioggia(50, y0=850, o=.35)
    return documento(s)


def terremoto():
    inizia(21)
    muro, mu2 = '#f3d9a8', '#eccb8f'
    s = rett(0, 0, L, 790, sfuma([(0, muro), (1, mu2)]))
    s += ''.join(rett(x, 0, 26, 790, '#f8e6c0', o=.55) for x in range(20, 1600, 92)) + ''.join(gr(cer(0, 0, 5, '#dca85c') + ''.join(cer(math.cos(a) * 9, math.sin(a) * 9, 4, '#e9bd76') for a in (0, 1.57, 3.14, 4.71)), x, y, 1) for x in range(78, 1600, 92) for y in range(60 + (x // 92 % 2) * 60, 560, 120))
    s += rett(0, 560, L, 230, '#a9c7bd') + ''.join(rett(x, 580, 84, 190, '#b9d4cb', 3, s='#8fb3a7', sw=3) for x in range(10, 1600, 100)) + rett(0, 548, L, 18, '#f6efe0') + rett(0, 776, L, 20, '#f6efe0')
    s += pavimento(790, '#c68a58')
    # finestra con paese
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(130, 120, .8) + nuvola(330, 90, .6) + monti(330, 90, '#8fb58a', 90, 2, 500) + casa(120, 420, 90, 2, '#eccb9a', col=2) + casa(230, 430, 110, 2, '#dfa48a', col=2) + casa(360, 420, 80, 1, '#efe0bd', col=2) + cipresso(345, 425, .6) + albero(450, 430, .5)
    s += finestrone(110, 120, 330, 300, f, '#d3705a')
    # porta in muro spesso
    s += rett(1290, 190, 250, 606, '#d8bd8a') + rett(1316, 216, 198, 580, '#f6efe0') + rett(1332, 232, 166, 564, '#9a6a42') + ''.join(rett(1350 + k * 72, y, 58, h, '#7e5433', 3) + rett(1354 + k * 72, y + 4, 50, h - 8, '#8c5f3a', 3) for k in (0, 1) for y, h in ((254, 210), (490, 270))) + cer(1484, 500, 9, '#f0c96a')
    # lampadario che oscilla
    s += gr(linea([(0, 0), (0, 190)], '#5d4630', 6) + P('M-96 236C-92 196 -40 184 0 184C40 184 92 196 96 236Z', '#c8443c') + P('M-96 236C-92 196 -40 184 0 184C6 210 0 226 -4 236Z', '#dd6257') + ell(0, 236, 96, 13, '#8c2a28') + cer(0, 244, 19, '#fff3c4') + ell(0, 262, 140, 60, sfuma([(0, ('#ffe59a', .55)), (1, ('#ffe59a', 0))], raggio=True)), 800, 0, 1, 15)
    s += P('M640 226q-20 24 -8 52M612 222q-26 34 -10 72M884 262q22 16 24 42M912 250q30 22 30 62', 'none', s='#a8794a', w=6, cap='round', o=.75)
    # quadri storti
    s += gr(quadro(-70, -52, 140, 104, rett(-62, -44, 124, 88, '#a6d4ea') + P('M-62 20Q-30 -20 0 14T62 4V44H-62Z', '#7fae6b') + cer(32, -22, 11, '#f6c945')), 580, 250, 1, -11) + gr(quadro(-52, -62, 104, 124, rett(-44, -54, 88, 108, '#f0dfc0') + ell(0, 24, 26, 20, '#c0603f') + chioma(0, -14, 24, '#5c9a48')), 1030, 330, 1, 13) + gr(quadro(-44, -38, 88, 76, rett(-36, -30, 72, 60, '#dfeaf2') + cer(-12, 2, 10, '#e9b48a') + cer(12, 2, 10, '#c98a5e') + rett(-24, 12, 22, 18, '#3a78b0', 5) + rett(2, 12, 22, 18, '#c8443c', 5)), 1190, 200, 1, -14)
    s += gr(quadro(-46, -50, 92, 100, rett(-38, -42, 76, 84, '#dff0e6') + cer(0, -6, 20, '#f2a9c0') + cer(0, -6, 8, '#f6c945') + P('M0 14V36M0 28q12 -2 16 -12', 'none', s='#4e8f57', w=5, cap='round')), 950, 84, 1, 9)
    # orologio
    s += cer(690, 400, 42, '#8a5f3c') + cer(690, 400, 35, '#fffdf6') + ''.join(cer(690 + math.cos(k * .5236) * 28, 400 + math.sin(k * .5236) * 28, 2.4, '#39414d') for k in range(12)) + linea([(690, 400), (690, 380)], '#39414d', 4) + linea([(690, 400), (705, 407)], '#39414d', 4)
    # crepe sottili
    s += P('M486 0l14 34l-16 28l20 40l-10 30M1240 0l-12 30l20 30l-14 42l14 24', 'none', s='#b08a55', w=3)
    # libreria fissata al muro, libri che cadono

    s += libreria(1060, 800, 210, 380, 4) + rett(1070, 404, 24, 12, '#8793a0', 2) + rett(1236, 404, 24, 12, '#8793a0', 2)
    for x, y, a, c in ((1010, 640, 24, '#c8443c'), (980, 740, -35, '#3a78b0'), (1036, 800, 72, '#e0ad3e'), (1000, 550, -14, '#4e8f57')):
        s += gr(rett(-26, -17, 52, 34, scuro(c, .2), 3) + rett(-22, -14, 46, 28, '#fffaf0', 2) + rett(-26, -17, 50, 30, c, 3) + rett(-18, -9, 28, 5, chiaro(c, .5)), x, y, 1, a) + P(f'M{x - 14} {y - 40}v-22M{x + 12} {y - 44}v-26', 'none', s='#b08a55', w=3.4, cap='round', o=.7)
    # festone che oscilla e quadretto del gatto
    s += P('M1010 18Q1180 74 1330 30T1620 34', 'none', s='#8a5930', w=4) + ''.join(P(f'M{x - 17} {y}h34l-17 38Z', c) for x, y, c in ((1052, 30.4, '#3a78b0'), (1108, 42.2, '#e04848'), (1164, 48.5, '#4e8f57'), (1220, 48.7, '#f5d742'), (1276, 42.5, '#d9607a'), (1400, 14.4, '#4e8f57'), (1456, 9.2, '#3a78b0'), (1512, 10.8, '#e04848'), (1568, 19.4, '#f5d742')))
    s += gr(quadro(-44, -40, 88, 80, rett(-36, -32, 72, 64, '#dff0e6') + gatto(-2, 28, .9, '#d98a4a')), 664, 498, 1, -8)
    # credenza a sinistra
    s += ombra(150, 842, 190, 14, .32) + rett(10, 560, 290, 280, '#9a6a42', 6) + rett(10, 556, 290, 15, '#b98354', 4) + ''.join(rett(24 + k * 92, 588, 80, 236, '#84572f', 3) + rett(30 + k * 92, 594, 68, 224, '#a9754a', 3) + cer(36 + (k % 2) * 56 + k * 92, 706, 6, '#f0c96a') for k in range(3))
    s += pianta(66, 560, .8) + gr(P('M-22 0C-30 -30 -16 -44 -14 -60L14 -60C16 -44 30 -30 22 0Z', '#3a78b0') + rett(-15, -66, 30, 9, '#8fb5cf', 3) + P('M-24 -18Q0 -8 24 -18', 'none', s='#fff', w=4), 158, 556, 1, 11) + gr(rett(-34, -50, 68, 46, '#c8443c', 8) + rett(-26, -42, 32, 30, '#f6e7c8', 3) + cer(20, -34, 6, '#fff') + cer(20, -18, 6, '#fff') + linea([(20, -50), (40, -84)], '#8793a0', 4), 246, 560)
    # tappeto
    s += ell(800, 1084, 560, 112, '#8c3340') + ell(800, 1080, 540, 104, '#b84a50') + ell(800, 1080, 470, 84, '#e8c98a') + ell(800, 1080, 440, 76, '#b84a50') + ''.join(gr(P('M0 -10L10 0L0 10L-10 0Z', '#f3e2b4'), 800 + math.cos(a) * 505, 1080 + math.sin(a) * 94) for a in [i * .262 for i in range(24)])
    # tavolo robusto con le persone sotto
    def sotto(x, y, sc, flip, **k):
        return persona(x, y, sc, flip, 'l', anca=(-10, -36), collo=(26, -112), gs=((38, -34), (4, -11), 0, 1), gd=((46, -30), (12, -10), 0, 1), **k)
    s += ombra(800, 1108, 470, 40, .45)
    s += rett(398, 800, 40, 268, '#5f3c22', 5) + rett(1162, 800, 40, 268, '#5f3c22', 5)
    s += sotto(528, 1086, 1.32, False, abito={'maglia': '#3a78b0', 'pant': '#33476b', 'pelle': PELLI[1]}, t={'cap': 'nero', 'sg': .5, 'umore': 'attento', 'rot': 12}, bd=((88, -132), (64, -172), 'piatta', -152, -1), bs=((-36, -84), (-76, -92), 'presa', 190, 1))
    s += sotto(1078, 1086, 1.3, True, abito={'maglia': '#e0ad3e', 'pant': '#7a4a5c', 'pelle': PELLI[0]}, t={'taglio': 'coda', 'cap': 'castano', 'sg': .5, 'umore': 'attento', 'rot': 12}, bs=((-36, -84), (-76, -92), 'presa', 190, 1), bd=((88, -132), (64, -172), 'piatta', -152, -1))
    s += persona(765, 1092, 1.02, False, 'f', anca=(0, -34), collo=(4, -108), larg=58, abito={'maglia': '#4e8f57', 'pant': '#3b4d77', 'pelle': PELLI[1]}, t={'taglio': 'ricci', 'cap': 'nero', 'umore': 'attento', 'pelle': PELLI[1], 'sc': 1.06}, gs=((-50, -26), (8, -9), 0, 1), gd=((50, -26), (-8, -7), 0, -1), bs=((-50, -128), (-24, -160), 'piatta', -50, 1), bd=((56, -128), (34, -160), 'piatta', -130, -1))
    s += persona(884, 1094, .92, False, 'f', anca=(0, -34), collo=(-4, -108), larg=56, abito={'maglia': '#d9607a', 'pant': '#f0e6d0', 'pelle': PELLI[0]}, t={'taglio': 'lungo', 'cap': 'biondo', 'umore': 'attento', 'sc': 1.08}, gs=((-50, -26), (8, -9), 0, 1), gd=((50, -26), (-8, -7), 0, -1), bs=((-50, -128), (-28, -158), 'piatta', -50, 1), bd=((50, -128), (26, -158), 'piatta', -130, -1))
    s += gatto(652, 1122, .85)
    s += rett(330, 752, 940, 52, '#7c5030', 8) + rett(330, 742, 940, 40, '#a9713f', 8) + P('M350 756h300M700 764h240M980 754h250M420 770h180', 'none', s='#8a5930', w=3, cap='round') + rett(344, 745, 420, 6, '#d09a62', 3) + rett(372, 800, 856, 30, '#6d4527', 3)
    s += rett(360, 800, 46, 298, '#7c5030', 6) + rett(360, 800, 24, 298, '#96633a', 6) + rett(1194, 800, 46, 298, '#7c5030', 6) + rett(1194, 800, 24, 298, '#96633a', 6)
    # sul tavolo: tazze e frutta che ballano
    s += ell(800, 742, 86, 12, '#5d7f93') + P('M714 738C722 776 878 776 886 738Z', '#7fa3b8') + ''.join(cer(x, y, 21, c) + P(f'M{x - 8} {y - 9}q5 -6 11 -4', 'none', s='#fff', w=3.4, cap='round', o=.7) for x, y, c in ((752, 724, '#d3402f'), (790, 714, '#e6a42e'), (830, 720, '#7fae3b'), (862, 728, '#d3402f')))
    s += gr(rett(-22, -42, 44, 42, '#fff', 7) + P('M22 -34q20 0 18 14q-2 12 -18 10', 'none', s='#fff', w=7) + rett(-22, -28, 44, 9, '#3a78b0'), 560, 742, 1, -12) + gr(rett(-22, -42, 44, 42, '#fff', 7) + P('M22 -34q20 0 18 14q-2 12 -18 10', 'none', s='#fff', w=7) + rett(-22, -28, 44, 9, '#c8443c'), 1060, 742, 1, 14) + P('M540 690q-10 -12 0 -22M1078 690q10 -12 0 -22', 'none', s='#a8794a', w=4, cap='round')
    # palla, giocattoli, sedia rovesciata
    s += ombra(170, 1102, 130, 12, .35) + gr(sedia(0, 0, 1.3, '#4e8f57', om=False), 255, 1058, 1, -90) + gr(cer(0, 0, 36, '#3a78b0') + P('M-34 -12Q0 14 34 -12M0 -36Q20 0 0 36', 'none', s='#fff', w=7) + cer(-12, -14, 6, '#fff', o=.6), 1400, 1120) + ''.join(gr(rett(-22, -22, 44, 44, scuro(c, .2), 5) + rett(-20, -20, 36, 36, c, 4), x, y, 1, a) for x, y, a, c in ((1310, 1020, 12, '#e0ad3e'), (1480, 1000, -18, '#c8443c'), (1540, 1090, 8, '#4e8f57')))
    s += gr(rett(-26, -17, 52, 34, '#7b5a46', 3) + rett(-22, -14, 46, 28, '#fffaf0', 2), 330, 1150, 1, 18)
    return documento(s)



def incendio():
    inizia(31)
    s = cielo('#7fb6dc', '#f3d9b0', '#f6e6c4')
    s += nuvola(1180, 110, 1.2, '#fdf3e2') + nuvola(1420, 190, .9, '#fdf3e2') + nuvola(960, 70, .8, '#fdf3e2') + uccelli([(1020, 200, 1), (1060, 180, .8), (1100, 214, .9), (1500, 90, .9)])
    s += monti(400, 210, '#93a9b4', 220, 5) + monti(450, 150, '#7d9a7e', 170, 9)
    s += casetta(1220, 420, 0.42, 190, 1, '#efe0bd') + casetta(1310, 412, 0.42, 190, 2, '#e9c08f') + chiesa(1450, 420, .5) + ''.join(cipresso(x, 424, .34) for x in (1190, 1410, 1540, 1570))
    # collina che brucia, lontano, oltre la valle
    s += P('M-20 470C120 330 330 250 520 300C700 340 820 440 980 520L980 640L-20 640Z', '#6f8f58') + prato(380, 560, '#6f8f58', 14)
    s += P('M60 420C180 330 340 270 480 306C580 330 640 372 700 420C560 400 420 420 300 440C200 456 120 440 60 420Z', '#4a4038', o=.85)
    s += fumo(150, 400, 1.25, '#9a948f', .8, 10) + fumo(330, 330, 1.45, '#8d8a8c', .85, 10) + fumo(520, 330, 1.2, '#a39c96', .75, 9)
    for x, y, k in ((90, 424, .5), (140, 408, .7), (200, 396, .8), (262, 380, .95), (330, 366, 1.05), (398, 356, 1.05), (462, 356, .95), (524, 366, .8), (580, 384, .7), (632, 404, .55), (676, 424, .42)):
        s += fiamma(x, y, k) + (pino(x + 32, y + 18, .32, '#4c5a3a') if k > .6 else '')
    s += ''.join(cer(R.uniform(80, 700), R.uniform(180, 380), R.uniform(1.6, 3.6), '#ffb04a', o=.9) for _ in range(26))
    s += elicottero(636, 130, .82) + P('M613 300q-10 34 -4 72M636 302q0 38 4 76M658 300q12 34 8 70', 'none', s='#bfe3f6', w=6, cap='round', o=.9) + ''.join(cer(R.uniform(600, 680), R.uniform(312, 390), R.uniform(2, 5), '#dff3fc') for _ in range(18))
    # valle e fascia tagliafuoco
    s += P('M-20 560C300 500 700 560 1000 500C1250 460 1450 470 1620 450L1620 800L-20 800Z', '#88a957') + prato(520, 720, '#88a957', 34)
    s += P('M-20 612C300 556 640 620 980 548C1200 506 1420 520 1620 500L1620 540C1420 556 1210 546 990 590C650 662 300 600 -20 660Z', '#c9a873') + P('M-20 640C300 584 640 648 985 572C1200 530 1420 542 1620 522', 'none', s='#a98852', w=4, tratto='30 22')
    s += balla(470, 560, .8) + balla(560, 580, .8) + cespuglio(740, 560, .7, '#7c9a46', '#f0c02f') + casetta(650, 520, .36, 190, 1)
    for x, y, k, c in ((40, 590, .5, '#4f7d3e'), (130, 574, .55, '#5a8a46'), (1080, 520, .5, '#4f7d3e'), (1180, 500, .5, '#5a8a46'), (1500, 496, .5, '#4f7d3e')):
        s += albero(x, y, k, c, 110)
    s += ''.join(pino(x, y, k) for x, y, k in ((60, 760, .95), (1540, 716, 1.0), (1420, 690, .8), (210, 720, .7))) + cespuglio(330, 720, .8, '#7c9a46', '#f0c02f') + cespuglio(1260, 690, .7, '#7c9a46')
    # pubblico lontano, dietro la staccionata
    for x, k in ((1290, 0), (1330, 1), (1364, 2)):
        s += persona(x, 622, (.3, .31, .22)[k], t=({'taglio': 'lungo', 'cap': 'castano'}, {'cap': 'grigio'}, {'taglio': 'ricci', 'cap': 'nero', 'sc': 1.25})[k], abito=({'maglia': '#3f84c4'}, {'maglia': '#8a7a5c'}, {'maglia': '#e0ad3e'})[k], ombrina=False)
    s += staccionata(1210, 1470, 634, 34, '#b88a5c', 32)
    # piazzola sicura: terra battuta, vasca e mezzi
    s += P('M-20 770C300 716 900 712 1620 742L1620 1220L-20 1220Z', '#c8a878') + P('M-20 770C300 716 900 712 1620 742L1620 760C900 730 300 734 -20 790Z', '#8fae5a')
    for _ in range(80):
        s += ell(R.uniform(0, 1600), R.uniform(790, 1190), R.uniform(4, 22), R.uniform(2, 5), R.choice(['#b39162', '#d9bd90', '#a78558']), o=.7)
    s += erba(0, 756, 1600, 800, 60, '#7c9a46') + erba(0, 1120, 420, 1196, 30, '#7c9a46', ('#fff', '#f0c02f')) + erba(1250, 1130, 1600, 1196, 24, '#7c9a46', ('#fff',))
    s += autobotte(40, 960, .92)
    s += pickup(1130, 918, .92, True, '#245a45', '#ffffff', 'PROTEZIONE CIVILE', tetto_c='#f1f4f2', carico=rett(14, -158, 120, 40, '#d7dde4', 5) + rett(20, -150, 50, 24, '#3a78b0', 4) + cer(104, -138, 16, '#c8443c', s='#7c1f22', w=4))
    s += albero(1085, 740, .5, '#5d8a4e', 120) + albero(1150, 752, .42, '#6a9a52', 120)
    # vasca pieghevole piena d'acqua
    s += ombra(860, 1044, 270, 26, .4) + P('M612 900C606 980 620 1020 640 1034C760 1066 960 1066 1080 1034C1100 1020 1114 980 1108 900Z', '#b82a22') + P('M612 900C606 980 620 1020 640 1034C700 1050 760 1056 830 1057L830 900Z', '#d9402f') + ''.join(P(f'M{x} 918L{x + (860 - x) * .05:.0f} 1040', 'none', s='#8c1d18', w=5) for x in (690, 770, 860, 950, 1030)) + ell(860, 900, 250, 48, '#8c1d18') + ell(860, 902, 236, 41, sfuma([(0, '#4f9ec9'), (1, '#a5dbf0')])) + P('M690 892q40 -12 80 0t80 0M800 920q50 -12 100 0t90 -4M960 890q30 -8 60 0', 'none', s='#e8f8ff', w=5, cap='round', o=.9) + ell(860, 900, 250, 48, 'none', s='#f4c6b8', w=6, o=.8)
    # manichetta
    s += P('M592 900C630 846 690 850 720 884', 'none', s='#8c2a28', w=17, cap='round') + P('M592 900C630 846 690 850 720 884', 'none', s='#d9705f', w=7, cap='round') + P('M478 898C474 990 250 1060 330 1118C440 1180 760 1076 960 1136C1090 1176 1216 1170 1206 1080C1200 1024 1166 974 1104 986', 'none', s='#8c2a28', w=16, cap='round') + P('M478 898C474 990 250 1060 330 1118C440 1180 760 1076 960 1136C1090 1176 1216 1170 1206 1080C1200 1024 1166 974 1104 986', 'none', s='#e6e0cc', w=8, cap='round')
    occh = {'maschera': True}
    s += vol(420, 1172, 1.12, {**CASCOR, **occh, 'sg': .6, 'cap': 'nero', 'umore': 'attento'}, GU, bd=((52, -206), (96, -222), 'punta', -8, -1))
    s += vol(1060, 1172, 1.14, {**CASCOR, **occh, 'sg': -.5, 'cap': 'castano', 'umore': 'attento', 'pelle': PELLI[2]}, {**GU, 'pelle': PELLI[2]}, bs=((-52, -174), (-40, -136), 'presa', 20, 1), bd=((48, -186), (22, -158), 'presa', 190, -1), tra=linea([(-64, -122), (44, -164)], '#39414d', 9) + linea([(-92, -112), (-60, -124)], '#e0ad3e', 13))
    s += vol(1478, 1150, 1.06, {**CASCOR, **occh, 'sg': -.2, 'taglio': 'coda', 'cap': 'rosso'}, GU, bd=((50, -192), (34, -228), 'presa', -100, -1), tra=radio(33, -242, .95))
    # attrezzi: flabelli, pala, taniche
    s += gr(linea([(0, 0), (0, -170)], '#9a6a42', 9) + P('M-26 0h52v-58h-52Z', '#39414d') + P('M-26 -12h52M-26 -26h52M-26 -40h52', 'none', s='#5d6874', w=3), 200, 1170, 1, 0) + gr(linea([(0, -40), (0, -180)], '#b98354', 9) + P('M-22 -44C-22 0 -10 12 0 14C10 12 22 0 22 -44Z', '#8793a0') + P('M0 14C10 12 22 0 22 -44L4 -44Z', '#697581'), 290, 1158, 1, 9)
    s += ''.join(ombra(x + 28, 1168, 40, 7, .35) + rett(x, 1100, 56, 66, c, 8) + rett(x + 30, 1100, 26, 66, scuro(c, .2), 8) + rett(x + 12, 1088, 30, 16, scuro(c, .3), 5) + P(f'M{x + 10} 1122l34 30M{x + 44} 1122l-34 30', 'none', s=scuro(c, .25), w=4) for x, c in ((1250, '#3a78b0'), (1322, '#3a78b0')))
    return documento(s)


def temporali():
    inizia(41)
    s = cielo('#2f3f63', '#566a8f', '#8b97ae')
    for x, y, k, c in ((40, 120, 2.2, '#3c4a6b'), (330, 90, 2.5, '#4a5a7d'), (720, 130, 2.4, '#35435f'), (1060, 80, 2.5, '#46557a'), (1390, 140, 2.3, '#3a4868'), (200, 230, 1.7, '#5b6b8c'), (560, 250, 1.6, '#54648a'), (930, 245, 1.7, '#5f7092'), (1280, 255, 1.6, '#566689')):
        s += nuvola(x, y, k, c)
    def fulmine(x, y, k, f=False):
        return ell(x - 10, y + 90 * k, 150 * k, 170 * k, sfuma([(0, ('#fff6c4', .55)), (1, ('#fff6c4', 0))], raggio=True)) + gr(P('M0 0L-44 92L-10 92L-46 190L52 72L14 72L40 0Z', '#fff3a8') + P('M4 8L-30 84L2 84L-30 158L34 80L4 80L28 8Z', '#fffef0'), x, y, k, flip=f)
    s += fulmine(270, 250, 1.15) + fulmine(1440, 240, .95, True)
    s += monti(470, 110, '#4f6480', 210, 6) + monti(500, 80, '#466a5c', 150, 3)
    s += casa(20, 640, 170, 2, '#c9a987', '#8f4a38', '#35586b', .9) + casa(1400, 640, 190, 3, '#bf9a86', '#8f4a38', '#3f6549', .9) + chiesa(1290, 600, .72, '#c9b694', '#8f4a38') + casa(200, 600, 120, 1, '#cdbf9e', '#8f4a38', '#35586b', 1, 2)
    # alberi piegati dal vento
    def piegato(x, y, k, a, c):
        return ombra(x, y, 70 * k, 10 * k, .35) + gr(P('M-11 0C-6 -60 -2 -110 24 -160L40 -152C18 -108 12 -60 13 0Z', '#5f4632') + chioma(64, -188, 66, c) + chioma(112, -176, 40, c, 6) + P('M150 -206q40 -8 70 6M146 -170q50 -2 82 14', 'none', s='#c9d6e6', w=4, cap='round', o=.6), x, y, k, a)
    s += piegato(310, 720, .95, 4, '#3f7050') + piegato(1250, 706, .9, 6, '#3b6a4b')
    # edificio in muratura con vetrate: le persone sono al riparo
    s += ombra(780, 884, 480, 24, .5) + rett(390, 380, 780, 500, sfuma([(0, '#e9c99c'), (1, '#d3a877')])) + rett(1080, 380, 90, 500, '#b08457', o=.45) + rett(390, 856, 780, 26, '#9a7552')
    for r in range(13):
        for k in range(17):
            if R.random() < .33:
                s += rett(396 + k * 46 + (r % 2) * 20, 392 + r * 36, 38, 15, R.choice(['#dcb588', '#c89a69', '#eed3ab']), 2, o=.75)
    s += tetto(360, 384, 840, 92, '#9c4a36', 16) + rett(364, 376, 832, 14, '#6e3527', 3) + P('M1150 390V870', 'none', s='#7e8b98', w=9) + P('M1150 868q0 12 22 12', 'none', s='#7e8b98', w=9)
    s += rett(560, 402, 440, 52, '#1f4b66', 6) + rett(566, 408, 428, 40, '#2b6283', 4) + scritta('BIBLIOTECA', 780, 440, 34, '#fff4d2')
    interno = rett(0, 0, L, A, sfuma([(0, '#fff0bd'), (1, '#f6ce7c')]))
    interno += libreria(430, 800, 200, 290, 4, '#a4703f') + libreria(930, 800, 200, 290, 4, '#a4703f') + rett(400, 800, 760, 60, '#b97f4c')
    lum = ''.join(linea([(x, 470), (x, 520)], '#5d4630', 4) + P(f'M{x - 32} 548C{x - 30} 524 {x - 12} 518 {x} 518C{x + 12} 518 {x + 30} 524 {x + 32} 548Z', '#3f7a86') + ell(x, 549, 30, 5, '#fffbe6') for x in (530, 1030))
    gente = persona(480, 806, .64, t={'taglio': 'lungo', 'cap': 'castano', 'sg': .3}, abito={'maglia': '#c8443c', 'pant': '#4a5a7d'}, bs=((-42, -176), (-20, -142), 'presa', 20, 1), bd=((42, -176), (20, -142), 'presa', 160, -1), tra=rett(-28, -172, 56, 34, '#3a78b0', 2) + rett(-25, -175, 50, 33, '#fffaf0', 1) + linea([(0, -175), (0, -142)], '#cbbf9f', 2))
    gente += persona(588, 800, .52, t={'taglio': 'ricci', 'cap': 'nero', 'sg': -.5, 'pelle': PELLI[2], 'sc': 1.25}, abito={'maglia': '#e0ad3e', 'pelle': PELLI[2]})
    gente += persona(974, 806, .64, t={'cap': 'bianco', 'occhiali': True, 'anziano': True, 'sg': .4}, abito={'maglia': '#5b7f6a', 'pant': '#6a5a48'}) + persona(1082, 806, .63, t={'taglio': 'velo', 'cap': '#3f84a8', 'sg': -.3, 'pelle': PELLI[1]}, abito={'maglia': '#8a4f6a', 'gonna': '#6b3c52', 'pelle': PELLI[1]})
    # tavoli davanti a loro: sono seduti in fondo alla sala, lontano dai vetri
    gente += ''.join(rett(x + 8, 738, 180, 76, '#7a4a2c') + P(f'M{x + 53} 744v66M{x + 98} 744v66M{x + 143} 744v66', 'none', s='#5f3820', w=3) + rett(x, 722, 196, 18, '#8a5f3c', 4) + rett(x, 722, 196, 7, '#b98354', 3) for x in (435, 929))
    gente += gr(rett(-9, -15, 18, 15, '#fff', 3) + P('M9 -12q8 0 6 6q-1 4 -7 3', 'none', s='#fff', w=3), 1000, 722) + gr(rett(-9, -15, 18, 15, '#e0ad3e', 3) + P('M9 -12q8 0 6 6q-1 4 -7 3', 'none', s='#e0ad3e', w=3), 1050, 722) + rett(560, 712, 44, 5, '#c8443c', 1) + rett(564, 707, 38, 5, '#3a78b0', 1)
    i = f'c{len(kit_defs())}'
    kit_defs().append(f'<clipPath id="{i}"><rect x="426" y="490" width="214" height="316"/><rect x="920" y="490" width="214" height="316"/></clipPath>')
    s += ''.join(rett(x - 12, 478, 238, 342, '#f4ead2', 4) for x in (426, 920)) + f'<g clip-path="url(#{i})">{interno}{lum}{rett(400, 742, 760, 90, '#b97f4c')}{rett(400, 742, 760, 8, '#8f5f38')}{ell(533, 790, 92, 15, '#3f7a86')}{ell(1027, 790, 92, 15, '#a8443c')}{gente}</g>'
    s += ''.join(P(f'M{x + 107} 490V806M{x} 548H{x + 214}', 'none', s='#f4ead2', w=7) + rett(x - 20, 818, 254, 14, '#cbb58c', 3) + P(f'M{x + 20} 640l40 -110M{x + 46} 660l46 -126', 'none', s='#fff', w=8, cap='round', o=.35) for x in (426, 920))
    # portone chiuso con luce
    s += rett(676, 500, 208, 380, '#f4ead2', 5) + rett(692, 516, 176, 364, '#7a4a2c') + ''.join(rett(704 + k * 84, 532, 68, 200, sfuma([(0, '#fff0bd'), (1, '#f0bf62')]), 3) + P(f'M{738 + k * 84} 532v200M{704 + k * 84} 630h68', 'none', s='#7a4a2c', w=5) + rett(704 + k * 84, 752, 68, 108, '#63391f', 4) for k in (0, 1)) + cer(772, 744, 7, '#f0c96a') + cer(788, 744, 7, '#f0c96a') + rett(660, 876, 240, 16, '#b9a888', 3) + rett(640, 890, 280, 16, '#a6957a', 3)
    s += P('M660 500L900 500L920 470L640 470Z', '#2b6283') + ''.join(P(f'M{640 + k * 40} 470h20l4 30h-18Z', '#e9eef2', o=.85) for k in range(7))
    # piazza vuota e bagnata
    s += P('M0 700L390 700L390 884L1170 884L1170 700L1600 700L1600 1200L0 1200Z', '#5f6f86') + P('M0 884H1600V1200H0Z', sfuma([(0, '#65758c'), (1, '#4a5870')]))
    s += P('M0 640H388V700H0ZM1172 640H1600V700H1172Z', '#4f7a58') + erba(0, 690, 386, 720, 22, '#4f7a58') + erba(1180, 690, 1600, 720, 22, '#4f7a58')
    for r in range(8):
        y0 = 884 + r * (26 + r * 4)
        p = 74 + r * 15
        for k in range(-1, int(1600 / p) + 2):
            if R.random() < .55:
                s += rett(k * p + (r % 2) * p / 2, y0, p - 6, 20 + r * 5, R.choice(['#71829a', '#57667d', '#7c8ca3']), 4, o=.6)
    s += ''.join(P(f'M{a} 900L{b} 1190H{c}L{d} 900Z', '#ffdf8e', o=.2) for a, b, c, d in ((430, 340, 640, 640), (696, 660, 900, 866), (920, 930, 1230, 1134)))
    for x, y, a, b in ((250, 1010, 170, 22), (1010, 1070, 210, 26), (620, 1150, 190, 22), (1420, 980, 140, 18), (80, 1140, 120, 17), (1380, 1150, 170, 20)):
        s += pozza(x, y, a, b, '#8fa6c0') + ''.join(ell(x + R.uniform(-a * .6, a * .6), y + R.uniform(-b * .4, b * .4), 13, 4, 'none', s='#e9f4fb', w=2) for _ in range(3))
    s += lampione(130, 960, 1.25, True) + lampione(1480, 930, 1.2, True)
    # arredi: panchina, fontanella, bici legata, ombrello, foglie, fermata vuota
    def panchina(x, y):
        return ombra(x + 90, y, 110, 9, .4) + ''.join(rett(x, y - 78 + k * 14, 180, 10, '#8a5f3c', 3) for k in range(3)) + rett(x - 4, y - 34, 188, 11, '#a4703f', 3) + ''.join(rett(q, y - 76, 9, 76, '#39414d', 2) for q in (x + 14, x + 156))
    s += panchina(200, 980) + panchina(1210, 990)
    s += gr(P('M-64 0C-60 -52 60 -52 64 0Q48 -12 32 0Q16 -12 0 0Q-16 -12 -32 0Q-48 -12 -64 0Z', '#d3402f') + P('M0 -40Q-26 -30 -32 0M0 -40Q26 -30 32 0M0 -46V-40', 'none', s='#8c2a28', w=3) + P('M0 -2V58q0 14 -13 13', 'none', s='#39414d', w=5, cap='round'), 1190, 1110, 1.1, 128)
    for _ in range(34):
        x, y = R.uniform(0, 1600), R.uniform(560, 1180)
        s += gr(P('M-10 0Q0 -9 10 0Q0 7 -10 0Z', R.choice(['#8fae5a', '#d9a441', '#b9573a', '#6f9a4f'])), x, y, R.uniform(.8, 1.5), R.uniform(0, 180))
    s += ''.join(ombra(x, 1046, 44, 8, .4) + P(f'M{x - 36} 1046L{x - 30} 984H{x + 30}L{x + 36} 1046Z', '#9a5636') + rett(x - 36, 976, 72, 14, '#b56a45', 4) + chioma(x, 950, 34, '#4f8a58', 7) for x in (560, 950))
    s += pioggia(260, c='#d5e4f5', o=.5, lu=60, pend=.55) + P(''.join(f'M{n(x)} {n(y)}q-5 -8 -9 -9M{n(x)} {n(y)}q5 -8 9 -9' for x, y in [(R.uniform(0, 1600), R.uniform(900, 1190)) for _ in range(70)]), 'none', s='#e4f0fa', w=2, cap='round', o=.7)
    return documento(s)


def ricerca():
    inizia(51)
    s = cielo('#8fcbee', '#dcf0f7') + nuvola(120, 130, 1.3) + nuvola(620, 90, 1.1) + nuvola(1250, 150, 1.4) + nuvola(980, 60, .7) + uccelli([(420, 130, 1), (460, 108, .8), (1500, 70, 1), (360, 90, .7)])
    s += nuvola(250, 250, .55) + mongolfiera(70, 230, .9, '#3a78b0', '#ffffff')
    s += monti(360, 210, '#9bb9c9', 200, 7) + monti(410, 150, '#7fa695', 170, 12) + monti(470, 120, '#76a06a', 150, 21)
    s += chiesa(1010, 410, .42) + casetta(1080, 412, 0.36, 190, 1, '#efe0bd') + casetta(1150, 408, 0.36, 190, 2, '#e9c08f')
    for k, x in enumerate(range(-10, 1640, 58)):
        s += pino(x, 500 + (k * 37 % 30), .44 + (k % 3) * .06, ['#3f7a45', '#4a8a4c', '#366b40'][k % 3]) if k % 4 else albero(x, 512, .5, '#5d9a4a', 110)
    s += P('M-20 500C300 470 700 530 1050 490C1300 466 1450 480 1620 470L1620 1220L-20 1220Z', '#8cbb5c') + prato(520, 820, '#8cbb5c', 40)
    s += P('M760 1220C700 1040 860 930 800 800C760 700 900 620 860 500L900 498C960 620 850 700 900 800C980 940 860 1040 980 1220Z', '#d9c08f') + P('M800 1200C760 1040 890 930 840 800C810 700 920 620 880 505', 'none', s='#c0a46e', w=5, tratto='26 20')
    for x, y, k, c in ((70, 690, 1.05, '#4f8b42'), (1500, 660, 1.0, '#5a9648'), (300, 610, .72, '#5d9a4a'), (1290, 600, .7, '#4f8b42'), (620, 590, .55, '#4a8640')):
        s += albero(x, y, k, c, 150)
    s += ''.join(pino(x, y, k) for x, y, k in ((190, 640, .8), (1400, 620, .8), (1160, 610, .6), (480, 600, .55)))
    s += ''.join(cespuglio(x, y, k, c, f) for x, y, k, c, f in ((420, 700, .9, '#5c9a48', '#e04848'), (1120, 690, .8, '#6aa650', '#ffffff'), (60, 930, 1.05, '#5c9a48', '#f2a9c0'), (1560, 900, 1.1, '#6aa650', '#f0c02f'), (720, 660, .6, '#5c9a48', None)))
    s += ''.join(sasso(x, y, k) for x, y, k in ((560, 740, .9), (1010, 740, .8), (700, 930, .7), (940, 1120, .9), (330, 860, .7)))
    s += erba(0, 740, 740, 1196, 90, '#5f9a44', ('#ffffff', '#f2a9c0', '#f0c02f')) + erba(960, 740, 1600, 1196, 84, '#5f9a44', ('#ffffff', '#f2a9c0', '#f0c02f'))
    s += ombra(1016, 690, 30, 6, .35) + rett(1011, 560, 10, 130, '#8a5f3c', 2) + P('M980 566h74l18 15l-18 15h-74Z', '#b98354') + P('M1052 606h-70l-18 15l18 15h70Z', '#a4703f') + P('M992 581h48M984 621h54', 'none', s='#f3e2b4', w=4, cap='round')
    s += ombra(560, 700, 80, 8, .35) + gr(rett(-70, -26, 140, 26, '#8a5f3c', 12) + ell(68, -13, 11, 13, '#d9b27c') + ell(68, -13, 6, 7, 'none', s='#a4703f', w=2) + P('M-50 -18h60M-30 -9h70', 'none', s='#6a4a30', w=3, cap='round') + cer(-36, -30, 9, '#d3402f') + rett(-39, -26, 6, 9, '#f3e9d6') + cer(-34, -33, 2, '#fff') + cer(-40, -31, 1.6, '#fff'), 560, 700)
    # fuoristrada e tavolo di coordinamento
    s += pickup(40, 850, .95, False, '#245a45', '#ffffff', 'PROTEZIONE CIVILE', tetto_c='#f1f4f2', carico=linea([(16, -122), (16, -172), (140, -172), (140, -122)], '#39414d', 5) + rett(30, -152, 90, 34, '#c8443c', 5))
    # la persona ritrovata, seduta e al caldo, con una volontaria accanto
    s += sasso(1240, 800, 2.9, '#b3b0a6')
    s += persona(1240, 806, .96, False, 'f', anca=(0, -66), collo=(0, -156), abito={'maglia': '#8a7a5c', 'pant': '#5a6b7c'}, t={'cap': 'bianco', 'anziano': True, 'sg': .4, 'umore': 'lieto'}, gs=((-26, -60), (-24, -12), 0, -1), gd=((26, -60), (26, -12), 0, 1), mezzo=P('M-44 -150C-20 -166 20 -166 44 -150C58 -110 54 -70 50 -40L-50 -40C-54 -70 -58 -110 -44 -150Z', '#3a78b0') + P('M-44 -150C-20 -166 20 -166 44 -150L40 -138C16 -150 -16 -150 -40 -138Z', '#79a9d3') + P('M-50 -58h100M-52 -76h104', 'none', s='#8fc0dd', w=5) + P('M0 -152V-40', 'none', s='#2b5c8a', w=3), bs=((-36, -104), (-10, -96), 'presa', 0, 1), bd=((36, -104), (12, -94), 'presa', 180, -1), tra=rett(-11, -112, 22, 24, '#f2f4f6', 4) + P('M-4 -118q-4 -8 0 -14M5 -118q-4 -8 0 -14', 'none', s='#fff', w=3, cap='round', o=.9))
    s += vol(1360, 842, .98, {**CASCO, 'sg': -.6, 'taglio': 'coda', 'cap': 'biondo'}, None, bs=((-52, -196), (-84, -178), 'aperta', 165, 1))
    # drone in volo e pilota con il radiocomando
    dr = linea([(-52, -8), (52, -8)], '#39414d', 7) + linea([(-40, -2), (40, -14)], '#39414d', 5) + P('M-26 -14C-22 -28 22 -28 26 -14L20 8L-20 8Z', '#e9edf1') + P('M4 -24C18 -24 24 -20 26 -14L20 8L6 8Z', '#c3ccd6') + cer(0, 12, 9, '#22262e') + cer(0, 12, 4, '#6fb6e0') + ''.join(rett(q - 3, -20, 6, 14, '#39414d') + ell(q, -21, 34, 5, '#6b7886', o=.55) + cer(q, -4, 4, c) for q, c in ((-54, '#e2452b'), (54, '#3fae5a'))) + linea([(-16, 8), (-24, 24)], '#39414d', 4) + linea([(16, 8), (24, 24)], '#39414d', 4)
    s += P('M850 300L690 520L1060 520Z', '#fff6c4', o=.32) + gr(dr, 850, 270, 1.35)
    s += vol(640, 1120, 1.12, {**CASCO, 'sg': .3, 'cap': 'nero', 'pelle': PELLI[2], 'umore': 'attento', 'rot': 0}, {'pelle': PELLI[2]}, bs=((-42, -178), (-20, -164), 'presa', 0, -1), bd=((42, -178), (20, -164), 'presa', 180, 1), tra=rett(-25, -180, 50, 26, '#22262e', 6) + rett(-13, -206, 26, 25, '#39414d', 3) + rett(-10, -203, 20, 18, '#9fd4ea', 1) + linea([(-18, -180), (-22, -200)], '#5d6874', 3) + linea([(18, -180), (22, -200)], '#5d6874', 3) + cer(-15, -172, 3.4, '#c8ced6') + cer(15, -172, 3.4, '#c8ced6'))
    # conduttore con il cane in pettorina e guinzaglio lungo
    s += vol(1060, 1130, 1.12, {**CASCO, 'sg': .6, 'cap': 'castano', 'barba': 'castano'}, GU, bd=((48, -180), (52, -132), 'presa', 60, -1), bs=((-50, -184), (-62, -140), 'piatta', 100, 1))
    s += cane(1310, 1096, 1.42, corre=True) + P('M1122 992C1180 1042 1270 1030 1338 984', 'none', s='#e2452b', w=6, cap='round')
    # carta su un tavolino, bussola, zaino
    s += tavolo(120, 1130, 300, 130, '#a9713f', 12) + gr(poli([(-118, 0), (-96, -36), (104, -36), (122, 0)], '#f4ecd0') + P('M-100 -6C-60 -30 -20 -4 20 -22S80 -20 108 -6M-70 -2q20 -20 60 -30M30 -2q10 -22 40 -32', 'none', s='#7fae6b', w=4) + P('M-80 -20C-40 -8 0 -30 50 -12', 'none', s='#4f9ec9', w=4) + cer(52, -18, 6, '#d3202a') + P('M-40 -35L-46 0M30 -35L34 0', 'none', s='#d6c99f', w=2), 262, 1000) + cer(392, 992, 15, '#39414d') + cer(392, 990, 11, '#fffdf6') + P('M392 982l4 8l-4 8l-4 -8Z', '#d3202a')
    s += gr(rett(-16, -34, 32, 34, '#3a78b0', 5) + rett(-10, -44, 20, 12, '#22262e', 3), 150, 998) 
    s += vol(470, 1180, 1.02, {**CASCO, 'sg': -.6, 'cap': 'grigio', 'occhiali': True, 'umore': 'parla'}, None, bs=((-50, -184), (-92, -166), 'punta', 176, 1))
    s += gr(ombra(0, 2, 50, 9, .35) + rett(-36, -92, 72, 92, '#c8443c', 16) + rett(8, -92, 28, 92, '#9c2f2c', 14) + rett(-26, -44, 52, 36, '#dd6257', 8) + P('M-18 -92q18 -24 36 0', 'none', s='#7c1f22', w=6) + rett(-36, -60, 72, 7, '#eef1f4') + linea([(-26, -26), (26, -26)], '#7c1f22', 3), 860, 1172, 1.05)
    s += farfalla(700, 800) + farfalla(1500, 860, '#e98fb0') + farfalla(540, 660, '#ffffff', .8)
    return documento(s)



def campo():
    inizia(61)
    s = cielo('#86c8ee', '#e0f2f8') + nuvola(80, 120, 1.2) + nuvola(520, 80, 1) + nuvola(900, 130, 1.3) + nuvola(1380, 90, 1.2) + uccelli([(330, 110, 1), (372, 92, .8), (1240, 70, .9)])
    s += monti(330, 190, '#9dbac8', 210, 15) + monti(380, 120, '#82a98a', 160, 6) + casetta(1240, 392, .4) + casetta(1320, 396, .36, 190, 1, '#dfa48a') + chiesa(1440, 396, .5) + ''.join(cipresso(x, 396, .36) for x in (1200, 1410, 1500, 1560))
    s += ''.join(albero(x, 430 + (x % 17), .55, c, 110) for x, c in ((20, '#4f8b42'), (110, '#5d9a4a'), (210, '#4a8640'), (560, '#5d9a4a'), (660, '#4f8b42'), (1010, '#5a9648'), (1110, '#4a8640'), (1580, '#4f8b42')))
    s += mongolfiera(500, 222, .9, '#d3402f', '#ffffff') + aquilone(700, 205, .8, '#3a78b0', '#f5d742')
    s += P('M-20 420C400 396 1100 400 1620 410L1620 1220L-20 1220Z', '#94c060') + prato(440, 700, '#94c060', 30)
    # file di tende blu
    s += ''.join(tenda_campo(x, 520, 250, 124, '#3f74b5', .78) for x in (30, 290, 1090, 1350)) + ''.join(tenda_campo(x, 680, 290, 146, c, 1) for x, c in ((-30, '#3a6fb0'), (1290, '#3a6fb0')))
    # viale di ghiaia, pali con luci
    s += P('M600 1220C640 900 720 640 760 430L860 430C900 640 980 900 1040 1220Z', '#dccba4') + ''.join(ell(R.uniform(690, 930), R.uniform(470, 1180), R.uniform(3, 9), 2.4, '#bfa97c', o=.8) for _ in range(70))
    for x, y, k in ((560, 560, .9), (1050, 560, .9)):
        s += lampione(x, y, k)
    luci = [(0, 330)] + [(x, 330 + 34 * math.sin(x / 150) ** 2 + 18) for x in range(60, 1600, 60)] + [(1600, 330)]
    s += P(curva(luci), 'none', s='#39414d', w=2.6) + ''.join(cer(x, y + 9, 7, c) + rett(x - 3, y, 6, 5, '#39414d') for (x, y), c in zip(luci[1:-1], ['#ffd95a', '#fff3c4', '#ffb84d'] * 20))
    # tenda cucina con persone in fila
    s += ombra(800, 742, 260, 16, .35) + ''.join(rett(x, 520, 9, 222, '#8793a0') for x in (580, 1012)) + P('M556 530L640 440L960 440L1046 530Z', '#f4f6f8') + P('M800 440L960 440L1046 530L800 530Z', '#d8dfe7') + ''.join(P(f'M{556 + k * 61.2:.0f} 530h61q-30 34 -61 0Z', c) for k, c in enumerate(['#3f74b5', '#f4f6f8'] * 4)) + scritta('MENSA', 720, 510, 40, '#1c2b52')
    s += persona(700, 724, .66, t={'copri': 'cuffia', 'copri_c': '#ffffff', 'cap': 'nero'}, abito={**DIV, 'grem': '#ffffff'}, bd=((44, -190), (52, -160), 'presa', 40, -1)) + persona(880, 724, .66, t={'copri': 'cuffia', 'copri_c': '#ffffff', 'cap': 'castano', 'sg': -.4}, abito={**DIV, 'grem': '#ffffff'}, bs=((-44, -190), (-52, -160), 'presa', 140, 1))
    s += rett(590, 650, 420, 92, '#e9edf1', 4) + rett(584, 640, 432, 15, '#c3ccd6', 4) + ''.join(rett(604 + k * 102, 666, 88, 62, '#d8dfe7', 3) for k in range(4))
    s += ''.join(ell(x, 636, 38, 8, '#697581') + P(f'M{x - 38} 606h76v30q-38 16 -76 0Z', '#aab5c0') + ell(x, 606, 38, 9, '#d7dde4') + ell(x, 606, 32, 6, c) + P(f'M{x - 10} 592q-8 -12 0 -24M{x + 10} 592q8 -12 0 -24', 'none', s='#fff', w=4, cap='round', o=.9) for x, c in ((650, '#d9703f'), (760, '#e6c35a'), (950, '#9fbf5a')))
    # bacheca informazioni e bandiera
    s += bandierina(392, 738, 236) + ombra(392, 740, 24, 5, .3)
    s += ombra(1180, 800, 90, 9, .35) + rett(1108, 640, 9, 160, '#8a5f3c') + rett(1246, 640, 9, 160, '#8a5f3c') + rett(1096, 600, 170, 130, '#a4703f', 4) + rett(1106, 610, 150, 110, '#f3e2b4') + rett(1116, 618, 58, 44, '#fff') + rett(1182, 618, 64, 30, '#cfe4f2') + rett(1116, 670, 58, 40, '#ffe9a6') + rett(1182, 656, 64, 54, '#fff') + P('M1122 628h44M1122 638h36M1122 648h40M1188 668h50M1188 680h40M1188 692h46M1122 682h42M1122 694h30M1188 632h48', 'none', s='#7b8794', w=3) + ''.join(cer(x, y, 3.4, '#d3202a') for x, y in ((1145, 620), (1214, 620), (1145, 672), (1214, 658)))
    # brandina pronta, famiglia, bambini che giocano, volontari con scatole e coperte
    s += erba(0, 760, 600, 1196, 70, '#6ba548', ('#ffffff', '#f2a9c0')) + erba(1030, 760, 1600, 1196, 70, '#6ba548', ('#ffffff', '#f0c02f'))
    s += ombra(190, 900, 190, 14, .4) + linea([(50, 898), (110, 836)], '#8793a0', 7) + linea([(110, 898), (50, 836)], '#8793a0', 7) + linea([(280, 898), (340, 836)], '#8793a0', 7) + linea([(340, 898), (280, 836)], '#8793a0', 7) + rett(24, 816, 340, 24, '#39617f', 8) + rett(24, 800, 340, 24, '#5f92b5', 8) + rett(30, 776, 84, 30, '#ffffff', 12) + P('M150 798Q150 778 170 778H352Q364 778 364 798V826H150Z', '#c8443c') + P('M150 798H364M196 778V826M250 778V826M304 778V826', 'none', s='#e9a49c', w=4)
    s += persona(420, 1000, .98, t={'taglio': 'caschetto', 'cap': 'bianco', 'occhiali': True, 'anziano': True, 'sg': .4}, abito={'maglia': '#b55a72', 'gonna': '#5a6b7c'}, bd=((44, -184), (26, -160), 'presa', 170, -1), tra=P('M-40 -222C-20 -238 20 -238 40 -222L46 -150Q0 -128 -46 -150Z', '#e0ad3e') + P('M-44 -168Q0 -146 44 -168M-42 -196Q0 -174 42 -196', 'none', s='#f6dc95', w=5))
    s += vol(545, 1010, 1.0, {'sg': -.5, 'taglio': 'coda', 'cap': 'nero', 'copri': 'cappello', 'copri_c': BLU, 'pelle': PELLI[1]}, {'pelle': PELLI[1]}, bs=((-52, -206), (-66, -232), 'aperta', 176, 1))
    sc = rett(-46, -58, 92, 62, '#b98354', 3) + rett(-46, -58, 92, 14, '#d09a62', 3) + rett(-10, -58, 20, 62, '#e9d3a8') + P('M-36 -24h18M-36 -14h12', 'none', s='#7a4a2c', w=4)
    s += vol(1150, 1040, 1.06, {'sg': -.3, 'cap': 'castano', 'barba': 'castano', 'copri': 'cappello', 'copri_c': BLU}, GU, bs=((-50, -182), (-44, -138), 'presa', 30, -1), bd=((50, -182), (44, -138), 'presa', 150, 1), tra=gr(sc, 0, -128))
    s += vol(1340, 1076, 1.08, {'sg': -.5, 'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[3]}, {'pelle': PELLI[3]}, bs=((-44, -180), (-26, -148), 'piatta', 10, -1), bd=((44, -180), (26, -148), 'piatta', 170, 1), tra=''.join(rett(-38, -170 - k * 17, 76, 16, c, 6) + rett(-38, -163 - k * 17, 76, 4, chiaro(c, .4)) for k, c in enumerate(('#3a78b0', '#c8443c', '#4e8f57'))))
    s += persona(860, 1010, .72, t={'taglio': 'coda', 'cap': 'biondo', 'sg': -.4, 'sc': 1.2}, abito={'maglia': '#e0ad3e', 'manica': 'corta', 'pant': '#3a78b0'}, gs=((-30, -80), (-52, -32), 24, -1), bs=((-50, -214), (-66, -250), 'aperta', -110, 1), bd=((48, -206), (70, -230), 'aperta', -40, -1))
    s += persona(700, 1090, .78, t={'taglio': 'corto', 'cap': 'nero', 'sg': .5, 'sc': 1.18, 'pelle': PELLI[2]}, abito={'maglia': '#4e8f57', 'manica': 'corta', 'pant': '#8a5f3c', 'pelle': PELLI[2]}, gd=((32, -84), (50, -40), -26, 1), bs=((-48, -200), (-64, -220), 'aperta', -150, 1))
    s += ombra(782, 1096, 34, 6, .4) + cer(782, 1066, 29, '#fff') + P('M782 1054l12 9l-5 14h-14l-5 -14ZM782 1037v17M794 1063l16 -6M789 1077l10 14M775 1077l-10 14M770 1063l-16 -6', '#22262e', s='#22262e', w=2.6)
    # scatole, acqua, idrante del campo, cane
    for x, y, c in ((60, 1130, '#b98354'), (160, 1130, '#c89460'), (108, 1070, '#d09a62')):
        s += (ombra(x + 48, 1134, 60, 7, .35) if y > 1100 else '') + rett(x, y - 60, 96, 62, c, 3) + rett(x, y - 60, 96, 12, chiaro(c, .2), 3) + rett(x + 38, y - 60, 20, 62, chiaro(c, .4)) + P(f'M{x + 8} {y - 20}h22M{x + 8} {y - 11}h14', 'none', s=scuro(c, .5), w=4)
    for k in range(6):
        x = 296 + k * 27
        s += rett(x, 1090, 23, 62, '#9fd3ee', 7) + rett(x + 6, 1078, 11, 14, '#3a78b0', 3) + rett(x, 1110, 23, 17, '#3a78b0') + P(f'M{x + 5} 1098v44', 'none', s='#fff', w=3, o=.7)
    s += ombra(376, 1154, 100, 7, .35) + gr(cane(0, 0, 1, pett=None, c='#e9e0cf'), 1500, 1130, 1.0, flip=True) + cespuglio(1560, 1010, 1, '#5c9a48', '#e04848') + cespuglio(40, 1010, .8, '#6aa650', '#ffffff')
    s += farfalla(960, 840) + farfalla(1020, 1120, '#ffffff', .9)
    return documento(s)


def cassetta_ps(x, y, s=1):
    """Cassetta di primo soccorso con il segnale ISO 7010 E003: croce bianca su fondo verde."""
    return gr(ombra(0, 2, 62, 8, .35) + rett(-52, -74, 104, 76, '#0d6b3f', 9) + rett(-52, -74, 104, 64, '#14864f', 9) + P('M-20 -74v-10q0 -7 7 -7h26q7 0 7 7v10', 'none', s='#0a4f2f', w=7) + P('M-9 -64h18v17h17v18h-17v17h-18v-17h-17v-18h17Z', '#fff') + rett(-46, -36, 10, 8, '#d7dde4', 2) + rett(36, -36, 10, 8, '#d7dde4', 2), x, y, s)


def torcia(x, y, s=1, rot=0, c='#d3402f', luce=True):
    f = (P('M40 -26L240 -92L240 92L40 26Z', sfuma([(0, ('#fff3a8', .8)), (1, ('#fff3a8', 0))], 0, 0, 1, 0)) if luce else '') + rett(-78, -15, 96, 30, scuro(c, .25), 6) + rett(-78, -15, 96, 22, c, 6) + P('M16 -17L40 -27V27L16 17Z', '#39414d') + ell(40, 0, 7, 27, '#fff6c4') + rett(-36, -19, 20, 8, '#22262e', 3) + P('M-68 -10v20M-60 -10v20', 'none', s=scuro(c, .4), w=3)
    return gr(f, x, y, s, rot)


def bottiglia(x, y, s=1, c='#3a78b0'):
    return gr(ombra(0, 2, 30, 6, .35) + P('M-21 0V-92Q-21 -106 -10 -112V-128H10V-112Q21 -106 21 -92V0Q0 7 -21 0Z', '#a9d9f2') + P('M6 2V-126H10V-112Q21 -106 21 -92V0Q14 2 6 2Z', '#7fb9dc') + rett(-12, -142, 24, 16, c, 4) + rett(-21, -76, 42, 34, c) + P('M-12 -60q6 -7 12 0t12 0', 'none', s='#fff', w=4) + P('M-14 -98v84', 'none', s='#fff', w=4, cap='round', o=.75), x, y, s)


def zaino():
    inizia(71)
    s = rett(0, 0, L, 800, sfuma([(0, '#dcebe4'), (1, '#c5ddd2')]))
    s += ''.join(rett(x, 0, 5, 800, '#b5d0c4') for x in range(0, 1600, 80)) + rett(0, 640, L, 130, '#a9c7bd') + rett(0, 632, L, 14, '#f6efe0')
    f = cielo('#9fd3f0', '#e3f3fa') + nuvola(90, 180, .8) + nuvola(300, 140, .7) + monti(360, 110, '#8fb58a', 90, 2, 600) + casa(70, 470, 110, 2, '#eccb9a', col=2) + casa(300, 480, 120, 2, '#dfa48a', col=2) + albero(230, 480, .8) + cipresso(280, 480, .7)
    s += finestrone(70, 110, 330, 330, f, '#e0ad3e')
    # parete: piano di famiglia, appendiabiti, mensola, orologio
    s += quadro(470, 90, 190, 230, scritta('IL NOSTRO PIANO', 565, 130, 21, '#003366', largo=160) + ''.join(rett(486, 146 + k * 32, 20, 20, '#fff', 3, s='#003366', sw=3) + P(f'M{490} {156 + k * 32}l5 6l9 -12', 'none', s='#14864f', w=4, cap='round') + P(f'M518 {157 + k * 32}h{(118, 96, 126, 104, 88)[k]}', 'none', s='#8fa3b6', w=6, cap='round') for k in range(5)), '#a4703f')
    s += rett(1000, 210, 420, 15, '#a4703f', 4) + P('M1040 225l0 26M1380 225l0 26', 'none', s='#7a4a2c', w=8) + pianta(1050, 210, .7) + ''.join(rett(1108 + k * 19, 210 - h, 17, h, c, 2) + rett(1111 + k * 19, 210 - h + 12, 11, 5, chiaro(c, .5)) for k, (h, c) in enumerate(((92, '#c8443c'), (80, '#3a78b0'), (98, '#e0ad3e'), (86, '#4e8f57'), (76, '#7b5a46'), (94, '#2f5d72')))) + cer(1290, 170, 40, '#8a5f3c') + cer(1290, 170, 33, '#fffdf6') + ''.join(cer(1290 + math.cos(k * .5236) * 27, 170 + math.sin(k * .5236) * 27, 2.2, '#39414d') for k in range(12)) + linea([(1290, 170), (1290, 150)], '#39414d', 4) + linea([(1290, 170), (1304, 178)], '#39414d', 4) + P('M1352 210c-6 -30 2 -40 6 -50h28c4 10 12 20 6 50Z', '#7fa3b8')
    s += rett(980, 300, 300, 16, '#8a5f3c', 4) + ''.join(cer(1010 + k * 60, 318, 7, '#f0c96a') for k in range(5)) + P('M1010 322C980 340 974 470 984 520H1046C1054 470 1046 340 1020 322Z', '#d3402f') + P('M1016 330V518', 'none', s='#8c2a28', w=3) + P('M1126 322C1098 340 1092 440 1100 490H1166C1172 440 1164 340 1138 322Z', '#f0c02f') + P('M1132 330V488', 'none', s='#b58b12', w=3) + P('M1250 322q-20 30 -6 60q16 30 34 0q12 -30 -8 -60', 'none', s='#3a78b0', w=12)
    s += quadro(720, 60, 210, 150, rett(732, 72, 186, 126, '#cfe9f7') + P('M732 160Q790 130 830 158T918 150V198H732Z', '#8fc45c') + rett(790, 118, 50, 44, '#e9b48a') + P('M782 120L815 92L848 120Z', '#c8443c') + cer(884, 98, 13, '#f6c945')) + quadro(720, 236, 120, 90, rett(730, 246, 100, 70, '#fff3c4') + mano(760, 300, -90, 'aperta', '#d9705a', 1.5)) + quadro(1330, 370, 96, 130, chioma(1378, 424, 24, '#5c9a48') + rett(1364, 452, 28, 32, '#c0603f', 3)) + rett(1236, 480, 44, 62, '#fffdf6', 5, s='#c4b798', sw=3) + rett(1248, 494, 20, 32, '#e6dcc6', 4)
    s += rett(1450, 60, 150, 740, '#a4703f', 4) + rett(1466, 76, 134, 262, '#b98354', 3) + rett(1466, 352, 134, 262, '#b98354', 3) + cer(1480, 340, 8, '#f0c96a') + gr(rett(-38, -46, 76, 92, '#fffdf6', 2) + cer(-12, -14, 12, '#e9b48a') + cer(16, -8, 9, '#c98a5e') + P('M-12 -2V24M-24 8H0M-12 24l-8 14M-12 24l8 14M16 2V22M6 10H26M16 22l-7 12M16 22l7 12', 'none', s='#3a78b0', w=4, cap='round') + cer(26, -34, 7, '#f6c945'), 1536, 440, 1, 4) + gr(P('M0 -34L10 -11L34 -9L16 7L22 31L0 18L-22 31L-16 7L-34 -9L-10 -11Z', '#e0ad3e'), 1530, 560, .9, 12)
    # mamma, papà e due figli dietro il tavolo
    s += persona(600, 1046, 1.95, t={'taglio': 'lungo', 'cap': 'castano', 'sg': .4}, abito={'maglia': '#3f84a8', 'pant': '#33476b'}, bd=((54, -190), (70, -152), 'piatta', 30, -1), bs=((-44, -186), (-54, -146), 'piatta', 92, 1), ombrina=False)
    s += persona(1050, 1046, 1.95, t={'cap': 'nero', 'barba': 'nero', 'sg': -.4, 'pelle': PELLI[1]}, abito={'maglia': '#5f8f5a', 'pant': '#33476b', 'pelle': PELLI[1]}, bs=((-54, -190), (-72, -154), 'piatta', 150, 1), ombrina=False)
    s += persona(345, 1042, 1.5, t={'taglio': 'ricci', 'cap': 'nero', 'sg': .5, 'pelle': PELLI[1], 'sc': 1.16}, abito={'maglia': '#e0ad3e', 'pelle': PELLI[1]}, bd=((52, -196), (84, -206), 'presa', -10, -1), tra=torcia(122, -208, .5, -8, luce=False), ombrina=False)
    s += persona(1310, 1036, 1.42, t={'taglio': 'coda', 'cap': 'castano', 'sg': -.5, 'sc': 1.18, 'umore': 'parla'}, abito={'maglia': '#d9607a'}, bs=((-56, -206), (-72, -246), 'aperta', -108, 1), ombrina=False)
    # tavolo
    s += rett(0, 800, L, 400, sfuma([(0, '#d09a62'), (1, '#b57f4a')])) + rett(0, 796, L, 12, '#e0b27c')
    s += ''.join(P(f'M0 {y}C400 {y + d} 1000 {y - d} 1600 {y + d / 2}', 'none', s='#a06d3c', w=3, o=.6) for y, d in ((850, 6), (910, -8), (985, 10), (1060, -6), (1140, 8))) + ''.join(ell(R.uniform(0, 1600), R.uniform(830, 1190), R.uniform(20, 46), R.uniform(3, 6), 'none', s='#a06d3c', w=2, o=.5) for _ in range(16))
    # zaino grande al centro, aperto
    z = ombra(0, 6, 210, 24, .5) + P('M-158 -2C-182 -120 -178 -300 -116 -344C-60 -372 60 -372 116 -344C178 -300 182 -120 158 -2Z', '#7c1f22') + P('M-120 -330C-170 -300 -176 -60 -150 -6L-176 -10C-206 -80 -196 -260 -150 -310Z', '#7c1f22') + P('M120 -330C170 -300 176 -60 150 -6L176 -10C206 -80 196 -260 150 -310Z', '#7c1f22')
    z += P('M-152 0C-172 -120 -168 -300 -116 -344C-60 -372 60 -372 116 -344C168 -300 172 -120 152 0Q0 20 -152 0Z', '#a82e2b') + P('M-146 -6C-162 -120 -158 -292 -110 -334C-60 -358 40 -358 92 -336C60 -240 70 -100 96 2Q-40 12 -146 -6Z', '#cf3a34')
    z += ell(0, -338, 112, 27, '#5a1719') + P('M-50 -366q50 -58 100 0', 'none', s='#7c1f22', w=14, cap='round')
    z += rett(-108, -170, 216, 150, '#a82e2b', 24) + rett(-108, -174, 216, 146, '#dd5a50', 24) + P('M-92 -138h184', 'none', s='#7c1f22', w=7) + rett(66, -146, 12, 26, '#f0c96a', 4) + rett(-152, -214, 304, 20, '#eef1f4') + rett(-26, -246, 52, 38, '#7c1f22', 6) + P('M-16 -232h32M-16 -222h32', 'none', s='#f4c6b8', w=3)
    z += P('M-170 -170q-40 20 -34 90q10 20 40 16M170 -170q40 20 34 90q-10 20 -40 16', '#8c2a28')
    dentro = gr(rett(-44, -60, 88, 70, '#3a78b0', 16) + P('M-44 -38h88M-44 -20h88', 'none', s='#8fc0dd', w=6), -40, -338, 1, -6) + bottiglia(58, -316, .74) + torcia(8, -374, .5, -70, '#e0ad3e', False)
    s += gr(z + dentro + P('M-112 -338Q0 -296 112 -338L106 -318Q0 -280 -106 -318Z', '#cf3a34'), 810, 1116, 1.0)
    # oggetti utili sul tavolo, ben distinti
    s += bottiglia(120, 1010, 1.15) + bottiglia(180, 1030, 1.15, '#14864f') + cassetta_ps(330, 1052, 1.25)
    s += gr(ombra(0, 4, 80, 9, .35) + rett(-72, -84, 144, 88, '#39414d', 10) + rett(-72, -84, 144, 78, '#56616f', 10) + cer(-32, -44, 27, '#22262e') + ''.join(P(f'M{-52} {-60 + k * 8}h40', 'none', s='#8793a0', w=3) for k in range(5)) + rett(8, -70, 54, 22, '#ffe9a6', 3) + P('M14 -59h42M26 -66v14M40 -66v14', 'none', s='#a8443c', w=2.4) + cer(20, -28, 8, '#e0ad3e') + cer(46, -28, 8, '#d7dde4') + linea([(-54, -84), (-14, -160)], '#8793a0', 5) + cer(-14, -160, 5, '#c8ced6'), 512, 1046)
    s += gr(ombra(0, 4, 90, 9, .3) + rett(-80, -52, 160, 54, '#4e8f57', 14) + rett(-80, -52, 160, 20, '#73b07b', 12) + P('M-80 -24h160M-30 -52v54M30 -52v54', 'none', s='#a9d0ae', w=5), 1090, 1062) + gr(ombra(0, 2, 40, 6, .3) + rett(-28, -62, 56, 62, '#c3ccd6', 4) + ell(0, -62, 28, 8, '#e9edf1') + rett(-28, -50, 56, 38, '#d3402f') + cer(-4, -31, 10, '#fff') + cer(6, -28, 8, '#f6c945') + ell(0, 0, 28, 6, '#9aa6b3'), 1216, 1040) + gr(ombra(0, 2, 40, 6, .3) + rett(-26, -50, 52, 50, '#c3ccd6', 4) + ell(0, -50, 26, 7, '#e9edf1') + rett(-26, -40, 52, 30, '#e0ad3e') + P('M-14 -26q14 -12 28 0', 'none', s='#8a5f3c', w=5), 1282, 1056)
    s += gr(poli([(-70, 0), (-52, -74), (62, -66), (78, 8)], '#fff') + poli([(-70, 0), (-52, -74), (62, -66), (78, 8)], 'none', s='#9fc1da', w=3) + scritta('DOCUMENTI', 4, -34, 19, '#003366') + P('M-44 -20h90M-48 -10h70', 'none', s='#8fa3b6', w=4), 1420, 1030, 1, -5)
    s += torcia(300, 1152, .9, 0) + gr(rett(-58, -21, 42, 42, '#39414d', 6) + P('M-16 -14h50q16 0 16 14t-16 14h-50Z', '#e0ad3e') + cer(34, 0, 7, '#8a5f12') + P('M-58 0q-40 0 -50 30q-6 24 20 20', 'none', s='#c8443c', w=6), 640, 1156) + ''.join(gr(rett(-15, -30, 30, 60, '#22262e', 5) + rett(-15, -30, 30, 20, '#d8a73f', 5) + rett(-6, -37, 12, 8, '#c3ccd6', 2), x, 1142, .82, a) for x, a in ((484, 12), (524, -8)))
    s += gr(cer(0, 0, 21, 'none', s='#c3a23c', w=8) + rett(18, -5, 70, 10, '#d8b04a', 3) + rett(66, 2, 9, 18, '#d8b04a') + rett(80, 2, 8, 13, '#d8b04a'), 1010, 1150, 1, 8) + telefono(1180, 1136, 1.5, 82) + gr(rett(-44, -26, 88, 52, '#3a78b0', 9) + rett(-34, -16, 30, 8, '#8fc0dd', 3) + ''.join(cer(6 + k * 11, 12, 3.4, '#7fe08a') for k in range(3)) + P('M44 0q46 4 40 -34', 'none', s='#39414d', w=5), 1312, 1142) + gr(rett(-66, -36, 132, 70, '#fff', 6, s='#9aa6b3', sw=2) + rett(-66, -36, 132, 20, '#14864f', 6) + scritta('MEDICINE', 0, 12, 24, '#1c3a5e') + P('M-46 23h92', 'none', s='#c3ccd6', w=4, cap='round'), 1478, 1140, 1, 6)
    s += gr(gatto(0, 0, 1.6, '#d9a05a'), 1490, 846)
    return documento(s)


def addestramento():
    inizia(81)
    s = cielo('#8accee', '#e2f3f9') + nuvola(60, 120, 1.1) + nuvola(1180, 100, 1.2) + nuvola(1450, 170, .9) + uccelli([(1020, 130, 1), (1060, 112, .8)]) + mongolfiera(310, 92, 1.1) + aereo(560, 60, 1) + nuvola(800, 110, .7) + aquilone(700, 120, .8) + uccelli([(930, 60, 1), (880, 40, .8)]) + monti(360, 170, '#9dbac8', 190, 8) + monti(400, 100, '#82a98a', 140, 19)
    s += ''.join(pino(x, 470, .8) for x in (1130, 1300, 1560)) + ''.join(albero(x, 480, .7, c, 130) for x, c in ((1210, '#5d9a4a'), (1420, '#4f8b42'))) + cipresso(1010, 470, .7) + cipresso(1060, 474, .62)
    # sede con rimessa: portoni aperti
    s += ombra(480, 704, 520, 16, .35) + rett(20, 250, 940, 450, sfuma([(0, '#f1e4c8'), (1, '#e0cda6')])) + rett(860, 250, 100, 450, '#bfa67a', o=.4) + rett(20, 676, 940, 24, '#a08a66') + rett(0, 226, 980, 34, '#1c2b52', 4) + rett(0, 226, 980, 11, '#3a4f86', 4)
    s += rett(110, 276, 560, 54, '#c4242b', 6) + scritta('PROTEZIONE CIVILE', 390, 316, 38, '#ffffff')
    for x in (60, 390):
        s += rett(x - 10, 352, 310, 348, '#8793a0') + rett(x, 362, 290, 338, '#39465a') + rett(x, 362, 290, 42, '#c8d0d9') + P(''.join(f'M{x} {370 + k * 9}h290' for k in range(4)), 'none', s='#98a5b3', w=2.4) + rett(x, 640, 290, 60, '#55637a') + ''.join(ell(x + 145 + q * 92, 412, 34, 6, '#fff6c4') for q in (-1, 1))
        s += ''.join(rett(x + 12, 430 + k * 54, 74, 7, '#8793a0') + ''.join(rett(x + 16 + j * 23, 408 + k * 54 + (j % 2) * 5, 18, 22 - (j % 2) * 5, R.choice(['#c8443c', '#e0ad3e', '#3a78b0', '#4e8f57']), 3) for j in range(3)) for k in range(2))
    s += gr(autobotte(0, 0, .48, acceso=False), 52, 694) + gr(pickup(0, 0, .62, False, '#245a45', '#ffffff', tetto_c='#f1f4f2', acceso=False), 406, 694)
    s += rett(716, 362, 226, 180, '#f6efe0') + rett(726, 372, 206, 160, sfuma([(0, '#bfe0f2'), (1, '#6f9fc0')])) + ritaglio(726, 372, 206, 160, persona(778, 620, .72, t={'taglio': 'lungo', 'cap': 'nero', 'sg': .4}, abito=DIV, ombrina=False, bd=((40, -200), (30, -236), 'presa', -95, -1), tra=radio(30, -248, .9))) + P('M829 372V532M726 388H932', 'none', s='#f6efe0', w=8) + rett(704, 532, 250, 34, '#e0cda6') + rett(704, 528, 250, 12, '#cbb58c', 2)
    s += porta(850, 700, 74, 120, '#1f4b66')
    s += lampione(985, 704, 1.15) + bandierina(1046, 690, 262) + ombra(1046, 692, 24, 5, .3)
    # torre di esercitazione con scala a pioli
    s += ombra(1350, 708, 180, 12, .35) + rett(1230, 340, 230, 364, '#c9a06a') + rett(1230, 340, 230, 364, 'none', s='#8a5f3c', sw=10) + ''.join(P(f'M1230 {y}H1460', 'none', s='#8a5f3c', w=10) for y in (460, 582)) + P('M1236 704L1454 588M1236 576L1454 466M1236 454L1454 346', 'none', s='#a87c48', w=8) + rett(1212, 322, 266, 22, '#8a5f3c', 4) + rett(1300, 372, 84, 72, '#39465a', 4) + rett(1300, 494, 84, 72, '#39465a', 4) + staccionata(1222, 1470, 324, 44, '#8a5f3c', 62)
    s += vol(1420, 324, .5, {**CASCOR, 'sg': -.5, 'cap': 'castano'}, GU, bs=((-50, -206), (-66, -238), 'aperta', -100, 1), ombrina=False)
    s += linea([(1180, 704), (1262, 330)], '#c3ccd6', 8) + linea([(1226, 704), (1304, 330)], '#9aa6b3', 8) + ''.join(linea([(1180 + 82 * t, 704 - 374 * t), (1226 + 78 * t, 704 - 374 * t)], '#d7dde4', 7) for t in [k / 13 for k in range(1, 13)])
    # piazzale
    s += P('M0 700H1600V1200H0Z', sfuma([(0, '#a9b2bd'), (1, '#8f99a6')])) + P('M1120 700H1600V800C1440 780 1280 760 1120 700Z', '#94c060') + P('M0 1170C500 1130 1100 1136 1600 1160M0 820C400 800 700 800 1000 820', 'none', s='#f0c02f', w=9, o=.85) + ''.join(ell(R.uniform(0, 1600), R.uniform(740, 1190), R.uniform(4, 15), 2.6, R.choice(['#7d8794', '#b9c1ca']), o=.7) for _ in range(90)) + erba(1160, 712, 1600, 790, 30, '#6ba548', ('#fff', '#f0c02f'))
    # prova della lancia: getto verso i coni, nessuno davanti
    s += P('M440 926C520 850 620 850 700 972', 'none', s='#7fc4e8', w=24, cap='round', o=.55) + P('M440 926C520 850 620 850 700 972', 'none', s='#dff3fc', w=11, cap='round', o=.95) + ell(700, 1000, 150, 18, '#7f9db5') + ell(700, 998, 132, 13, '#a9cfe6')
    s += cono(640, 994, 1.3) + cono(720, 1004, 1.3) + cono(800, 1000, 1.3) + ''.join(cer(R.uniform(620, 770), R.uniform(890, 990), R.uniform(3, 9), R.choice(['#dff3fc', '#9fd6f0']), o=.9) for _ in range(40)) + ''.join(ell(x, 1000, 24, 5, 'none', s='#e9f8ff', w=2) for x in (600, 680, 770))
    s += vol(215, 1130, 1.16, {**CASCOR, 'maschera': True, 'sg': .5, 'cap': 'nero', 'umore': 'attento', 'pelle': PELLI[2]}, {**GU, 'pelle': PELLI[2]}, bs=((-50, -184), (-20, -152), 'presa', 20, -1), bd=((50, -184), (40, -146), 'presa', 190, 1), tra=P('M-205 20C-60 60 -190 -110 -40 -146C-8 -154 16 -140 46 -132', 'none', s='#8c2a28', w=16, cap='round') + P('M-205 20C-60 60 -190 -110 -40 -146C-8 -154 16 -140 46 -132', 'none', s='#e6e0cc', w=8, cap='round'))
    s += vol(348, 1146, 1.16, {**CASCOR, 'maschera': True, 'sg': .5, 'taglio': 'coda', 'cap': 'castano', 'umore': 'attento'}, GU, bs=((-50, -190), (-26, -158), 'presa', 20, -1), bd=((48, -190), (44, -160), 'presa', 200, 1), tra=linea([(-78, -146), (18, -162)], '#39414d', 11) + linea([(18, -162), (70, -190)], '#e0ad3e', 13) + linea([(70, -190), (84, -198)], '#39414d', 9))
    # attrezzi pronti: manichette arrotolate, zaino, scala
    s += ''.join(ombra(x, 886, 34, 5, .3) + cer(x, 858, 28, '#c8443c') + cer(x, 858, 18, '#e6e0cc') + cer(x, 858, 9, '#8c2a28') + P(f'M{x} 830a28 28 0 0 1 26 18', 'none', s='#fff', w=4, o=.7) for x in (60, 1180, 1250)) + gr(ombra(0, 2, 50, 8, .35) + rett(-36, -92, 72, 92, '#1c2b52', 16) + rett(-26, -44, 52, 36, '#33477e', 8) + P('M-18 -92q18 -24 36 0', 'none', s='#0f1a36', w=6) + rett(-36, -60, 72, 7, '#eef1f4'), 1096, 880, .9) + cassetta_ps(1010, 878, .8) + transenna(500, 800, .9) + transenna(660, 800, .9)
    # istruttore con la scheda e volontaria che prova i nodi
    s += vol(1330, 1136, 1.14, {**CASCO, 'sg': -.5, 'cap': 'grigio', 'barba': 'grigio', 'umore': 'parla'}, None, bs=((-54, -190), (-58, -152), 'aperta', 118, 1), bd=((46, -184), (28, -152), 'presa', 170, -1), tra=rett(4, -186, 40, 52, '#a4703f', 3) + rett(8, -180, 32, 42, '#fff') + P('M13 -170h22M13 -162h18M13 -154h22M13 -146h14', 'none', s='#8793a0', w=2.6))
    s += tavolo(790, 1160, 300, 120, '#b98354', 14) + P('M810 1030C840 1000 890 1000 900 1026C906 1046 870 1054 862 1034C856 1014 910 1010 940 1024C980 1040 1010 1020 1080 1026', 'none', s='#c8443c', w=12, cap='round') + P('M810 1030C840 1000 890 1000 900 1026C906 1046 870 1054 862 1034C856 1014 910 1010 940 1024C980 1040 1010 1020 1080 1026', 'none', s='#f4c6b8', w=3, cap='round', tratto='6 9')
    s += vol(1176, 1170, 1.16, {**CASCO, 'sg': -.5, 'taglio': 'coda', 'cap': 'biondo'}, GU, bs=((-50, -186), (-78, -154), 'presa', 150, 1), bd=((48, -186), (40, -142), 'piatta', 92, -1), tra=P('M-90 -148C-84 -138 -82 -132 -84 -124', 'none', s='#c8443c', w=10, cap='round'))
    # motopompa
    s += ombra(1490, 1168, 110, 12, .4) + gr(rett(0, 20, 200, 108, '#c4242b', 10) + rett(0, 20, 200, 30, '#e25b54', 10) + rett(14, 62, 74, 52, '#39414d', 5) + P(''.join(f'M20 {70 + k * 9}h62' for k in range(5)), 'none', s='#697581', w=3) + cer(144, 88, 27, '#e9edf1', s='#39414d', w=6) + cer(144, 88, 9, '#39414d') + linea([(-14, 134), (-14, 0), (216, 0), (216, 134)], '#39414d', 9) + cer(28, 134, 15, '#22262e') + cer(176, 134, 15, '#22262e'), 1400, 1030, .9)
    return documento(s)


SCENE = {'alluvione': alluvione, 'terremoto': terremoto, 'incendio': incendio, 'temporali': temporali, 'ricerca': ricerca, 'campo': campo, 'zaino': zaino, 'addestramento': addestramento}
COPERTINA = {'scena': 'ricerca', 'su': 200, 'tavolo': '#dfe6ee', 'pezzi': '[[1, 1, -60, -40, -.14], [2, 3, 40, -50, .1], [1, 5, -50, 30, -.12]]'}
