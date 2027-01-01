"""Scene della Protezione Civile sul lavoro dei volontari: scuola, area di attesa, Centro Operativo Comunale, strada chiusa, acqua, radio, drone, corsi d'acqua.
Regole: i volontari non dirigono il traffico e non usano palette; sulla strada c'è la Polizia Locale, loro parlano con le persone dietro le transenne."""
from scene_pc_pezzi import *  # noqa: F403

SEDUTO = {'anca': (0, -96), 'collo': (0, -188), 'gs': ((-16, -66), (-16, -12), 0, -1), 'gd': ((18, -66), (18, -12), 0, 1), 'ombrina': False}
CAP = {'copri': 'cappello', 'copri_c': BLU}


def lastre(y0, y1, colori, passo=100, q=.55):
    """Lastre di pietra sparse su un piazzale."""
    s, y, r = '', y0, 0
    while y < y1:
        h, p = 24 + r * 4, passo + r * 14
        s += ''.join(rett(k * p + (r % 2) * p / 2, y, p - 7, h, R.choice(colori), 4, o=.75) for k in range(-1, int(1600 / p) + 2) if R.random() < q)
        y += h + 9
        r += 1
    return s


def tanica(x, y, s=1, c='#3a78b0'):
    return gr(ombra(0, 1, 26, 5, .3) + P('M-22 0V-44Q-22 -54 -12 -54H4L22 -40V0Z', c) + P('M8 -52L22 -40V0H8Z', scuro(c, .18)) + rett(-16, -64, 15, 11, '#f4f6f8', 2) + P('M-12 -40H8M-12 -28H8', 'none', s=chiaro(c, .35), w=4), x, y, s)


def carrozzina(x, y, s, figura):
    """Persona seduta in carrozzina, vista di fronte; «figura» è una funzione che disegna la persona in (0, 0)."""
    r = ''.join(ell(q, -52, 13, 52, 'none', s='#22262e', w=8) + ell(q, -52, 7, 38, 'none', s='#8793a0', w=3) for q in (-54, 54))
    return gr(ombra(0, 2, 78, 10, .35) + rett(-42, -170, 84, 100, '#2f5d8a', 10) + r + rett(-46, -98, 92, 16, '#234a70', 5) + figura + rett(-34, -16, 28, 9, '#39414d', 3) + rett(6, -16, 28, 9, '#39414d', 3) + linea([(-20, -40), (-20, -14)], '#8793a0', 0), x, y, s)


def scuola():
    inizia(111)
    s = cielo('#7cc0e8', '#cfe9f4', '#f3f5dc') + sole(110, 110, 50)
    for x, y, k in ((300, 120, 1), (560, 70, .8), (1040, 80, 1.1), (1380, 130, .9), (1300, 50, .6)):
        s += nuvola(x, y, k)
    s += uccelli([(260, 200, 1), (302, 182, .8), (900, 190, .8), (1230, 250, .8)]) + aquilone(1500, 220, 1, '#e0ad3e', '#4e8f57') + mongolfiera(480, 190, .62, '#d3402f', '#f4f6f8') + nuvola(640, 240, .7, '#f2fafe') + aereo(1120, 190, .7) + nuvola(820, 270, .45, '#f2fafe') + aquilone(360, 250, .45) + monti(430, 110, '#a9c7a8', 190, 13)
    # edificio: due piani, atrio, disegni alle finestre
    s += ombra(680, 744, 560, 16, .3) + rett(200, 320, 940, 420, '#f3d79c') + rett(1122, 320, 18, 420, '#d9b878') + rett(180, 300, 980, 30, '#b9573a', 5) + rett(200, 528, 940, 12, '#d9b878') + rett(200, 704, 940, 36, '#c9a06a')
    for i, x in enumerate((230, 372, 900, 1030)):
        for j, y in enumerate((370, 570)):
            w = 110 if x < 1000 else 84
            s += rett(x - 7, y - 7, w + 14, 116, '#ffffff', 4) + rett(x, y, w, 102, sfuma([(0, '#8cc4e4'), (1, '#4f8fb8')])) + P(f'M{x + w / 2} {y}v102M{x} {y + 50}h{w}', 'none', s='#fff', w=6) + P(f'M{x + 10} {y + 40}l24 -30', 'none', s='#fff', w=6, cap='round', o=.5)
            c = ('#f0c02f', '#d3402f', '#4e8f57', '#7d6ac0', '#e9a0b8', '#3a78b0', '#f08a24', '#4e9aa8')[i * 2 + j]
            s += gr((cer(0, 0, 15, c) + cer(0, 0, 6, '#fff')) if (i + j) % 3 == 0 else (P('M0 -17L17 12H-17Z', c)) if (i + j) % 3 == 1 else P('M0 14C-26 -6 -12 -22 0 -8C12 -22 26 -6 0 14Z', c), x + w * .26, y + 76) + gr(cer(0, 0, 11, chiaro(c, .3)) + P('M0 10v16', 'none', s='#4e8f57', w=4), x + w * .76, y + 18)
    s += rett(514, 340, 360, 190, '#eec786') + rett(540, 352, 308, 56, '#1f4b66', 6) + scritta('SCUOLA PRIMARIA', 694, 391, 36, '#ffffff', largo=280)
    s += cer(694, 468, 42, '#8a5f3c') + cer(694, 468, 35, '#fffdf6') + ''.join(cer(694 + math.cos(k * .5236) * 28, 468 + math.sin(k * .5236) * 28, 2.4, '#39414d') for k in range(12)) + linea([(694, 468), (694, 446)], '#39414d', 4) + linea([(694, 468), (676, 458)], '#39414d', 5) + bandierina(560, 528, 104) + gr(bandierina(0, 0, 104, '#0c4da2', '#0c4da2', '#0c4da2'), 790, 528) + ''.join(cer(824 + math.cos(k * .5236) * 13, 445 + math.sin(k * .5236) * 13, 2.2, '#ffcc00') for k in range(12))
    # porta aperta, uscita di emergenza, campana
    s += rett(566, 548, 256, 192, '#7a4a2c', 4) + rett(578, 560, 232, 180, '#fbe6b2') + P('M578 560L546 574V752L578 740Z', '#a4784f') + P('M810 560L842 574V752L810 740Z', '#a4784f') + rett(618, 566, 152, 34, '#14864f', 4) + scritta('USCITA', 694, 592, 27, '#ffffff') + rett(600, 620, 40, 54, '#d3402f', 3) + rett(606, 626, 28, 42, '#fff', 2) + rett(750, 614, 44, 62, '#3a78b0', 3) + cer(772, 634, 9, '#f0c02f')
    s += gr(P('M872 590Q872 566 884 566T896 590L901 600H867Z', '#d3202a') + cer(884, 604, 5, '#39414d') + P('M856 572q-10 12 0 26M912 572q10 12 0 26', 'none', s='#d3202a', w=4, cap='round'), 4, -66)
    # cortile con il percorso disegnato a terra e il punto di raccolta
    s += P('M0 736H1600V1200H0Z', sfuma([(0, '#cfc8ba'), (1, '#bcb4a4')])) + lastre(760, 1190, ['#c4bcac', '#d9d3c6', '#b3ab9b'], 110, .5)
    s += P('M0 736H196V820C140 840 60 836 0 850Z', '#8fbf62') + P('M1160 736H1600V800C1460 820 1300 780 1160 790Z', '#8fbf62') + erba(1180, 746, 1600, 790, 20, '#6ba548', ('#ffffff', '#f2a9c0', '#f0c02f')) + erba(0, 746, 180, 830, 14, '#6ba548', ('#ffffff', '#f0c02f'))
    s += P('M694 744C694 880 820 900 1000 920C1180 940 1260 960 1300 1000', 'none', s='#14864f', w=12, o=.8, tratto='34 22')
    s += albero(70, 800, 1, '#5da04a', 150) + albero(1540, 770, 1, '#4f8b42', 150) + cespuglio(1210, 760, .9, '#5c9a48', '#e04848')
    # scivolo e altalena sul prato di destra
    s += linea([(1270, 776), (1290, 640)], '#3a78b0', 8) + linea([(1310, 776), (1290, 640)], '#3a78b0', 8) + linea([(1430, 776), (1410, 640)], '#3a78b0', 8) + linea([(1390, 776), (1410, 640)], '#3a78b0', 8) + linea([(1284, 642), (1416, 642)], '#d3402f', 9) + linea([(1320, 644), (1320, 730)], '#8793a0', 3) + linea([(1344, 644), (1344, 730)], '#8793a0', 3) + rett(1314, 728, 36, 8, '#f0c02f', 3) + linea([(1362, 644), (1362, 730)], '#8793a0', 3) + linea([(1386, 644), (1386, 730)], '#8793a0', 3) + rett(1356, 728, 36, 8, '#4e8f57', 3)
    s += ell(1420, 1100, 250, 76, '#14864f', o=.25) + ell(1420, 1100, 250, 76, 'none', s='#14864f', w=7) + cartello_raccolta(1500, 1020, ['PUNTO DI', 'RACCOLTA'], .8, 412)
    # la fila: un apri-fila davanti, la maestra con il registro, un chiudi-fila in fondo
    fila = [(250, '#4e8f57', 0, 'corto', 'castano'), (352, '#d3402f', 2, 'ricci', 'nero'), (454, '#f0c02f', 0, 'coda', 'biondo'), (556, '#3a78b0', 3, 'corto', 'nero'), (658, '#e9a0b8', 0, 'caschetto', 'rosso'), (760, '#7d6ac0', 1, 'lungo', 'nero')]
    for i, (x, m, p, t, c) in enumerate(fila):
        avanti = ((44, -196), (84, -204), 'piatta', 10, -1) if i < 5 else ((46, -190), (58, -150), 'piatta', 80, -1)
        s += bimbo(x, 1090 + i * 6, .86, m, ('#33476b', '#5a4a3c')[i % 2], p, t, c, .4, bd=avanti, **CAMMINA)
    s += gente(900, 1140, 1.1, '#4e9aa8', '#33476b', 0, 'lungo', 'castano', -.3, {'occhiali': True, 'umore': 'parla'}, bs=((-50, -190), (-70, -152), 'aperta', 120, 1), bd=((46, -184), (24, -150), 'presa', 170, -1), tra=rett(-4, -192, 48, 58, '#d3402f', 3) + rett(2, -186, 36, 46, '#fff', 2) + P('M8 -176h24M8 -166h20M8 -156h24', 'none', s='#8793a0', w=3))
    s += gente(130, 1090, 1.04, '#8f5f8c', '#5a4a3c', 1, 'corto', 'grigio', .4, {'barba': 'grigio'}, bd=((50, -192), (86, -184), 'aperta', 10, -1))
    # volontari che accompagnano la prova
    s += vol(1060, 1130, 1.1, {**CASCO, 'sg': -.4, 'cap': 'nero', 'pelle': PELLI[2]}, {**GU, 'pelle': PELLI[2]}, bd=((54, -200), (92, -210), 'aperta', -10, -1))
    s += bimbo(1250, 1130, .82, '#f08a24', '#33476b', 0, 'corto', 'rosso', -.2) + bimbo(1340, 1140, .82, '#4e8f57', '#5a4a3c', 3, 'ricci', 'nero', .2, bd=SALUTA_D) + vol(1460, 1150, 1.08, {**CASCO, 'sg': -.4, 'taglio': 'coda', 'cap': 'biondo'}, GU, bs=((-46, -184), (-22, -150), 'presa', 20, -1), bd=((48, -188), (62, -150), 'piatta', 80, -1), tra=cartellina(-22, -160, 1, -6))
    s += P('M80 1170l30 -12l30 12l-30 12ZM210 1186h40v-10l26 16l-26 16v-10h-40Z', '#ffffff', o=.0) + ''.join(rett(520 + k * 54, 890 + (k % 2) * 26, 46, 24, 'none', 3, s='#ffffff', sw=4, o=.8) + scritta(str(k + 1), 543 + k * 54, 909 + (k % 2) * 26, 20, '#ffffff') for k in range(0)) + piccione(430, 1186, 1) + piccione(700, 1180, .9, flip=True) + gr(cer(0, -18, 18, '#d3402f') + P('M-17 -22Q0 -8 17 -22M0 -36V0', 'none', s='#fff', w=4), 250, 1180) + tombino(1000, 800, .7)
    return documento(s)


def attesa():
    inizia(112)
    s = cielo('#8fc0dd', '#d6e8ee', '#f4ecd6')
    for x, y, k, c in ((60, 120, 1.3, '#f2f7fa'), (430, 90, 1, '#ffffff'), (760, 130, 1.1, '#eaf1f5'), (1130, 80, 1.1, '#ffffff'), (1420, 140, 1, '#eef4f7')):
        s += nuvola(x, y, k, c)
    s += nuvola(20, 250, .8, '#f6fafc') + uccelli([(330, 190, 1), (372, 172, .8), (960, 190, .9), (1090, 230, .8)]) + elicottero(1290, 230, .6, '#d3202a', False) + nuvola(660, 250, .6, '#f6fafc') + aereo(560, 190, .6) + uccelli([(840, 240, .9), (1540, 220, 1)]) + monti(360, 130, '#9db9b4', 210, 26) + monti(410, 90, '#86aa7c', 150, 7)
    s += ''.join(albero(x, 560 + (x * 11 % 16), .62, c, 100) for x, c in ((30, '#4f8b42'), (130, '#5d9a4a'), (1480, '#4f8b42'), (1570, '#5d9a4a')))
    s += casa(190, 590, 190, 2, '#e9c08f', '#a94f35', '#3f6f86') + chiesa(520, 590, 1.05) + casa(730, 590, 170, 2, '#dfa48a', '#b3553a', '#4c7a55') + casa(1260, 590, 190, 2, '#efe0bd', '#a94f35', '#7a4a3a') + cupola(1080, 590, 1.1)
    # piazzale largo, lontano dalle case, con il cartello
    s += P('M-20 586C400 566 1200 566 1620 586V1220H-20Z', '#8fbf62') + P('M0 680C400 650 1200 650 1600 680V1200H0Z', sfuma([(0, '#b6bcc4'), (1, '#a1a8b2')])) + erba(0, 600, 1600, 660, 44, '#6ba548', ('#ffffff', '#f0c02f', '#f2a9c0'))
    s += ''.join(P(f'M{x} 700L{x - 46} 800', 'none', s='#ffffff', w=8, o=.9) for x in range(200, 620, 100)) + ''.join(P(f'M{x} 700L{x + 46} 800', 'none', s='#ffffff', w=8, o=.9) for x in range(1060, 1560, 100)) + ''.join(ell(R.uniform(0, 1600), R.uniform(820, 1190), R.uniform(4, 15), 2.6, R.choice(['#8d96a2', '#c3c9d1']), o=.7) for _ in range(70))
    s += cartello_raccolta(800, 820, ['AREA DI', 'ATTESA'], 1.05, 250)
    # gazebo per le informazioni, mezzo, panchine
    s += gazebo(80, 900, 330, 362, '#3f74b5', 'INFORMAZIONI') + vol(170, 880, .84, {**CASCO, 'sg': .2, 'taglio': 'coda', 'cap': 'nero', 'pelle': PELLI[1]}, {**GU, 'pelle': PELLI[1]}, bd=((48, -190), (72, -168), 'aperta', 0, -1)) + vol(320, 880, .84, {**CASCO, 'sg': -.2, 'cap': 'castano', 'occhiali': True}, GU, bs=ORECCHIO_S, tra=radio(-33, -242, .95))
    s += rett(90, 800, 312, 20, '#f4f6f8', 4) + rett(90, 818, 312, 86, '#e0e7ee', 3) + gr(rett(-90, -26, 180, 52, '#1f4b66', 4) + scritta('CHIEDI QUI', 0, 11, 30, '#ffffff'), 246, 862) + ''.join(bottiglia(116 + k * 26, 802, .36) for k in range(3)) + rett(330, 780, 54, 22, '#fff', 2) + P('M336 787h40M336 794h30', 'none', s='#8793a0', w=3)
    s += evo(1190, 900, 1, True, carico=rett(20, -152, 62, 38, '#e0ad3e', 4) + rett(88, -146, 50, 32, '#4e8f57', 4))
    s += lampione(600, 800, 1.05) + lampione(1000, 800, 1.05)
    # persone: chi arriva, chi aspetta insieme, chi parla con i volontari
    s += gente(70, 1160, 1.06, '#4e8f57', '#33476b', 3, 'corto', 'nero', .5, **CAMMINA, bd=((46, -188), (58, -150), 'presa', 60, -1)) + bimbo(166, 1164, .78, '#f0c02f', '#3a78b0', 3, 'ricci', 'nero', .5, **CAMMINA, bs=((-40, -198), (-50, -214), 'presa', 170, 1)) + sacca(250, 1150, .9)
    s += vol(390, 1150, 1.12, {**CASCO, 'sg': .5, 'cap': 'grigio', 'barba': 'grigio', 'umore': 'parla'}, GU, bd=((52, -196), (86, -200), 'aperta', -10, -1))
    s += carrozzina(560, 1150, 1.1, gente(0, 0, 1, '#8f5f8c', '#4a5a7d', 0, 'caschetto', 'bianco', -.4, {'anziano': True, 'occhiali': True}, **SEDUTO, bs=((-44, -140), (-22, -106), 'piatta', 60, -1), bd=((44, -140), (24, -106), 'piatta', 120, 1)))
    s += gente(700, 1130, 1.06, '#3a78b0', '#5a4a3c', 0, 'coda', 'castano', -.5, bs=((-50, -190), (-76, -172), 'piatta', 170, 1))
    s += gr(panchina(0, 0, 250), 840, 1120, 1.1)
    s += gente(900, 1124, 1.06, '#e0ad3e', '#33476b', 1, 'corto', 'grigio', .4, {'anziano': True, 'copri': 'cappello', 'copri_c': '#5b6b7c'}, **{**SEDUTO, 'anca': (0, -72), 'collo': (0, -164), 'gs': ((-14, -60), (-14, -12), 0, -1), 'gd': ((16, -60), (16, -12), 0, 1)}, bs=((-44, -118), (-22, -84), 'piatta', 60, -1), bd=((44, -118), (22, -84), 'piatta', 120, 1))
    s += bimbo(1030, 1124, .82, '#d3402f', '#3a78b0', 0, 'coda', 'biondo', -.4, **{**SEDUTO, 'anca': (0, -88), 'collo': (0, -174), 'gs': ((-14, -70), (-14, -14), 0, -1), 'gd': ((16, -70), (16, -14), 0, 1)}, bs=((-40, -130), (-16, -112), 'presa', 20, -1), bd=((40, -130), (16, -112), 'presa', 160, 1), tra=gr(cer(0, 0, 17, '#a9713f') + cer(-13, -14, 7, '#a9713f') + cer(13, -14, 7, '#a9713f') + cer(-5, -3, 2.4, '#22262e') + cer(6, -3, 2.4, '#22262e') + ell(0, 6, 6, 4, '#e6cba4') + ell(0, 24, 15, 13, '#a9713f'), 0, -124))
    s += vol(1180, 1160, 1.12, {**CASCO, 'sg': .5, 'taglio': 'coda', 'cap': 'rosso'}, GU, bs=((-46, -186), (-18, -150), 'presa', 20, -1), bd=((50, -190), (30, -166), 'presa', 190, 1), tra=cartellina(-14, -160, 1.05, -6) + linea([(26, -168), (-2, -152)], '#3a78b0', 5))
    s += gente(1340, 1156, 1.06, '#d9607a', '#5a4a5c', 2, 'lungo', 'nero', -.5, {'umore': 'parla'}, bs=((-50, -190), (-66, -156), 'aperta', 130, 1)) + gente(1440, 1160, 1.08, '#5b7f6a', '#33476b', 2, 'corto', 'nero', -.5, {'barba': 'nero'}) + gr(gr(gatto(0, 0, .8, '#8a8f99'), 1555, 1150) + P('M1514 1156V1082Q1514 1070 1526 1070H1584Q1596 1070 1596 1082V1156Z', 'none', s='#3a78b0', w=8) + P('M1532 1070V1152M1550 1070V1152M1568 1070V1152', 'none', s='#3a78b0', w=3) + P('M1534 1066Q1555 1036 1576 1066', 'none', s='#3a78b0', w=6), -12, 0)
    s += cono(480, 800, 1) + cono(1110, 840, 1) + piccione(970, 1180, 1) + piccione(770, 1186, .9, flip=True)
    return documento(s)


def coc():
    inizia(113)
    s = rett(0, 0, 1600, 780, sfuma([(0, '#dfe8ee'), (1, '#eef2f0')])) + rett(0, 0, 1600, 40, '#c3ccd6') + ''.join(rett(x, 8, 210, 22, '#fffbe0', 4) for x in (110, 520, 930, 1330)) + rett(0, 748, 1600, 32, '#8fa3b6') + pavimento(780, '#b98f66', 8)
    # insegna, orologi, finestra sulla piazza
    s += rett(470, 58, 660, 66, '#1f4b66', 8) + scritta('CENTRO OPERATIVO COMUNALE', 800, 106, 42, '#ffffff', largo=620)
    s += cer(70, 120, 46, '#39414d') + cer(70, 120, 38, '#fffdf6') + ''.join(cer(70 + math.cos(k * .5236) * 30, 120 + math.sin(k * .5236) * 30, 2.4, '#39414d') for k in range(12)) + linea([(70, 120), (70, 96)], '#39414d', 4) + linea([(70, 120), (88, 130)], '#39414d', 5)
    dentro = rett(150, 74, 280, 270, sfuma([(0, '#8cc4e4'), (1, '#d9ecf2')])) + nuvola(170, 140, .6) + monti(270, 40, '#9db99a', 90, 3, 400) + casetta(160, 346, .5, 190, 2, '#e9c08f') + chiesa(300, 346, .55) + casetta(352, 346, .5, 190, 2, '#dfa48a')
    s += rett(136, 60, 308, 298, '#ffffff', 5) + ritaglio(150, 74, 280, 270, dentro) + rett(285, 74, 10, 270, '#ffffff') + rett(150, 200, 280, 9, '#ffffff') + rett(126, 354, 328, 16, '#c3ccd6', 4) + pianta(190, 354, .5) 
    # carta del territorio
    s += rett(484, 150, 360, 290, '#8a5f3c', 5) + rett(496, 162, 336, 266, '#dfe9c4') + P('M496 300C560 260 600 330 660 300C720 270 760 220 832 236V428H496Z', '#bcd693') + ell(610, 236, 46, 30, '#6fb6d8') + P('M640 250C680 280 690 340 760 380L832 400', 'none', s='#6fb6d8', w=7) + P('M496 390C560 370 620 360 680 350S790 300 832 290M700 162C690 230 700 300 690 428', 'none', s='#f4f6f8', w=8) + P('M496 390C560 370 620 360 680 350S790 300 832 290M700 162C690 230 700 300 690 428', 'none', s='#e0ad3e', w=3) + ''.join(rett(x, y, 15, 12, '#b9573a') + poli([(x - 3, y), (x + 7.5, y - 9), (x + 18, y)], '#8c3a28') for x, y in ((650, 322), (672, 318), (660, 340), (712, 324), (728, 312), (706, 346), (540, 330), (786, 260))) + ''.join(P(f'M{x} {y}C{x - 20} {y - 24} {x - 12} {y - 40} {x} {y - 40}S{x + 20} {y - 24} {x} {y}Z', c) + cer(x, y - 26, 6, '#fff') for x, y, c in ((560, 300, '#d3202a'), (740, 250, '#14864f'), (770, 384, '#3a78b0'), (680, 300, '#f0a020')))
    # schermi: previsioni, radar, corso d'acqua, elenco
    s += rett(872, 150, 350, 140, '#22262e', 7) + rett(882, 160, 158, 120, '#dff1fb') + sole(916, 190, 12) + nuvola(930, 214, .44, '#8b9eb1') + P('M940 236l-6 18M960 236l-6 18M980 236l-6 18M1000 236l-6 18', 'none', s='#3a78b0', w=4, cap='round') + rett(1052, 160, 160, 120, '#123024') + ''.join(cer(1132, 220, q, 'none', s='#3fae6f', w=2) for q in (18, 34, 50)) + P('M1132 220L1170 186A50 50 0 0 1 1182 220Z', '#3fae6f', o=.6) + ell(1110, 206, 12, 7, '#f0c02f') + ell(1144, 244, 9, 6, '#4aa0d8')
    s += rett(872, 302, 350, 140, '#22262e', 7) + rett(882, 312, 158, 120, '#f4f6f8') + P('M892 412V322M892 412H1032', 'none', s='#5b6b7c', w=3) + P('M896 398L920 380L944 386L968 350L992 356L1026 332', 'none', s='#1f7fc0', w=5, giunti='round') + P('M892 346H1032', 'none', s='#d3402f', w=3, tratto='8 6') + rett(1052, 312, 160, 120, '#e9f3ec') + ''.join(rett(1062, 322 + k * 21, 14, 14, c, 2) + rett(1084, 325 + k * 21, w, 8, '#8fa3b6', 2) for k, (c, w) in enumerate((('#3fae6f', 110), ('#3fae6f', 86), ('#f0c02f', 104), ('#3fae6f', 74), ('#8fa3b6', 96))))
    # lavagna con le funzioni, bandiere
    s += rett(1256, 84, 320, 300, '#8793a0', 5) + rett(1268, 96, 296, 276, '#ffffff') + scritta('CHI FA CHE COSA', 1416, 130, 26, '#1f4b66', largo=270) + ''.join(cer(1292, 166 + k * 40, 10, c) + scritta(t, 1312, 174 + k * 40, 22, '#39414d', centro=False) for k, (t, c) in enumerate((('SANITÀ', '#3fae6f'), ('VOLONTARI', '#d3402f'), ('SCUOLE', '#f0c02f'), ('STRADE', '#3a78b0'), ('INFORMAZIONI', '#7d6ac0')))) + rett(1300, 384, 220, 9, '#8793a0', 3) + ''.join(rett(1330 + k * 40, 376, 26, 8, c, 3) for k, c in enumerate(('#d3402f', '#3a78b0', '#14864f')))
    s += bandierina(1462, 752, 210)
    s += libreria(372, 752, 190, 270, 3) + porta(610, 752, 110, 256, '#7a94a8') + gr(rett(-34, -14, 68, 28, '#ffffff', 3) + scritta('SINDACO', 0, 5, 14, '#1f4b66'), 665, 536)
    s += rett(770, 476, 300, 16, '#a4784f', 4) + ''.join(cer(x, 498, 5, '#39414d') for x in (806, 880, 954, 1028)) + gr(P('M-24 0L-44 26L-34 42L-24 32V130H24V32L34 42L44 26L24 0Z', ROSSO) + rett(-24, 66, 48, 10, ARG) + rett(-24, 88, 48, 10, ARG) + P('M0 0V130', 'none', s='#8c1a20', w=3), 806, 500) + gr(P('M-24 0L-44 26L-34 42L-24 32V130H24V32L34 42L44 26L24 0Z', '#e6ef3a') + rett(-24, 66, 48, 10, ARG) + rett(-24, 88, 48, 10, ARG) + P('M0 0V130', 'none', s='#a9b020', w=3), 954, 500) + gr(P('M-44 0C-46 -50 46 -50 44 0Z', '#f4f6f8') + rett(-52, -5, 104, 9, '#c3ccd6', 4) + P('M0 -38V-4', 'none', s='#c3ccd6', w=6), 880, 540, .62) + gr(P('M-20 0Q-30 60 -14 84H14Q30 60 20 0Q0 14 -20 0Z', BLU), 1028, 500)
    # seconda fila: postazioni con telefono e computer
    for x, c in ((40, '#3a78b0'), (1120, '#4e8f57')):
        s += ombra(x + 170, 770, 190, 10, .3)
    def posto(x, y, video):
        return rett(x, y - 104, 340, 16, '#dfe5ea', 4) + rett(x + 10, y - 90, 320, 90, '#aebac6', 3) + rett(x + 20, y - 80, 130, 70, '#98a6b4', 3) + rett(x + 190, y - 80, 130, 70, '#98a6b4', 3) + gr(rett(-46, -72, 92, 62, '#22262e', 5) + rett(-39, -65, 78, 48, video, 2) + P('M-30 -54h40M-30 -42h56M-30 -30h34', 'none', s='#ffffff', w=4, o=.85) + rett(-8, -10, 16, 10, '#39414d') + rett(-24, -3, 48, 5, '#39414d', 2), x + 250, y - 104) + gr(rett(-26, -16, 52, 16, '#39414d', 4) + P('M-26 -18Q0 -32 26 -18', 'none', s='#22262e', w=10, cap='round') + ''.join(cer(-8 + a * 8, -10 + b * 5, 1.8, '#dfe5ea') for a in range(3) for b in range(2)), x + 150, y - 104)
    sed = {'bs': ((-44, -186), (-30, -152), 'piatta', 60, -1)}
    s += gente(110, 800, 1.02, '#4e9aa8', '#33476b', 1, 'lungo', 'nero', .3, {'umore': 'parla'}, bd=ORECCHIO_D, tra=telefono(34, -236, .5), **sed) + posto(20, 800, '#2f6f9f')
    s += vol(1190, 800, 1.02, {'sg': .3, 'taglio': 'corto', 'cap': 'castano', 'occhiali': True, 'umore': 'attento'}, None, bd=ORECCHIO_D, tra=radio(33, -240, .9), **sed) + posto(1100, 800, '#2f7f5f')
    # tavolo grande con la carta, e chi decide insieme: sindaca con la fascia, volontari, Polizia Locale
    s += persona(640, 1010, 1.14, abito={'maglia': '#33476b', 'pant': '#33476b', 'pelle': PELLI[0]}, t={'taglio': 'caschetto', 'cap': 'castano', 'sg': .2, 'umore': 'parla'}, bd=((54, -198), (78, -160), 'punta', 60, -1), tra=''.join(linea([(-34 + k * 9, -228 + k * 2), (10 + k * 9, -142 + k * 2)], c, 9, cap='butt') for k, c in enumerate(('#2e9e4f', '#ffffff', '#d8261c'))))
    s += vol(480, 1016, 1.14, {'sg': .4, 'cap': 'nero', 'barba': 'nero', 'pelle': PELLI[2]}, {'pelle': PELLI[2]}, bd=((50, -190), (70, -150), 'piatta', 60, -1)) + vigile(840, 1014, 1.14, {'sg': -.4, 'taglio': 'coda', 'cap': 'biondo'}, bs=((-50, -190), (-64, -148), 'piatta', 120, 1)) + vol(1000, 1018, 1.12, {'sg': -.5, 'taglio': 'ricci', 'cap': 'rosso'}, None, bs=((-46, -186), (-20, -152), 'presa', 20, -1), bd=((48, -186), (52, -140), 'piatta', 90, -1), tra=cartellina(-18, -160, 1, -6))
    s += ombra(740, 1176, 480, 20, .4) + P('M330 900H1150L1230 1060H250Z', '#a4784f') + rett(250, 1060, 980, 26, '#8a6040', 4) + rett(290, 1086, 30, 92, '#7a5236') + rett(1160, 1086, 30, 92, '#7a5236')
    s += P('M470 914H900L940 1040H430Z', '#f4efd8') + P('M452 980C560 950 640 1000 720 970S860 940 918 960L940 1040H430Z', '#c9dda2') + ell(590, 950, 54, 16, '#7fc0dd') + P('M640 952C700 980 760 1000 830 1040', 'none', s='#7fc0dd', w=7) + P('M456 1000C600 980 700 1010 930 980', 'none', s='#e0ad3e', w=5) + ''.join(cer(x, y, 9, c) + cer(x - 2, y - 3, 3, '#fff') for x, y, c in ((680, 940, '#d3202a'), (780, 964, '#14864f'), (540, 1010, '#3a78b0'), (860, 1010, '#f0a020')))
    s += gr(rett(-30, -20, 60, 40, '#fff', 2) + P('M-22 -10h40M-22 0h44M-22 10h30', 'none', s='#8793a0', w=3), 380, 980, 1, -8) + radio(1010, 1000, 1, 74) + gr(P('M-15 -34H15L12 0H-12Z', '#fff') + P('M15 -28q14 2 10 14t-12 8', 'none', s='#fff', w=5) + ell(0, -34, 15, 4, '#7a4a2c'), 1090, 1030) + gr(P('M-15 -34H15L12 0H-12Z', '#d3402f') + P('M15 -28q14 2 10 14t-12 8', 'none', s='#d3402f', w=5) + ell(0, -34, 15, 4, '#7a4a2c'), 330, 1040) + ''.join(gr(rett(-22, -3, 44, 6, c, 2) + poli([(22, -3), (31, 0), (22, 3)], '#f0d9a8'), x, y, 1, a) for x, y, a, c in ((960, 950, 30, '#d3402f'), (1000, 936, -14, '#3a78b0')))
    s += ''.join(gr(ombra(0, 2, 40, 7, .35) + linea([(-22, -62), (-32, 0)], '#39414d', 7) + linea([(22, -62), (32, 0)], '#39414d', 7) + linea([(0, -62), (0, 0)], '#22262e', 7) + linea([(-27, -26), (27, -26)], '#39414d', 5) + rett(-38, -74, 76, 15, c, 7), x, 1182) for x, c in ((500, '#d3402f'), (900, '#f0c02f'))) + gr(cane(0, 0, .8, pett=None, c='#a9713f'), 700, 1184)
    # primo piano: caschi pronti, zaini, scatolone, stampante
    s += sacca(110, 1150, 1.2, BLU) + ombra(1420, 1170, 120, 12, .35) + rett(1310, 1010, 230, 160, '#9aa6b3', 6) + rett(1322, 1022, 206, 62, '#b9c3cd', 4) + rett(1322, 1094, 206, 64, '#b9c3cd', 4) + rett(1400, 1044, 50, 8, '#5b6b7c', 3) + rett(1400, 1118, 50, 8, '#5b6b7c', 3) + gr(P('M-44 0C-46 -50 46 -50 44 0Z', '#f4f6f8') + rett(-52, -5, 104, 9, '#c3ccd6', 4) + P('M0 -38V-4', 'none', s='#c3ccd6', w=6), 1372, 1006) + gr(P('M-44 0C-46 -50 46 -50 44 0Z', '#d3202a') + rett(-52, -5, 104, 9, '#8f1a20', 4) + P('M0 -38V-4', 'none', s='#8f1a20', w=6), 1484, 1006)
    s += pianta(1560, 800, 1, '#3f74b5') + gr(rett(-40, -62, 80, 62, '#d9b98a', 3) + rett(-40, -62, 80, 14, '#c29f6c', 3) + rett(-20, -38, 40, 20, '#fff', 2), 220, 1166) + gr(P('M-22 -50H22L16 0H-16Z', '#4b5865') + ell(0, -50, 22, 6, '#2f3a46') + cer(-4, -54, 9, '#fff') + cer(9, -52, 7, '#fff'), 1250, 1180)
    return documento(s)


def strada():
    inizia(114)
    s = cielo('#9dbfd2', '#d3e0e4', '#ebeadb')
    for x, y, k, c in ((40, 120, 1.5, '#dfe7ec'), (400, 80, 1.6, '#eef3f6'), (780, 130, 1.3, '#d3dde4'), (1100, 80, 1.5, '#e6edf1'), (1430, 140, 1.2, '#f4f7f8')):
        s += nuvola(x, y, k, c)
    s += uccelli([(60, 200, 1), (104, 182, .8), (900, 210, .9), (1380, 230, .8), (30, 250, .7)]) + elicottero(880, 270, .5, '#3a78b0', False) + nuvola(1460, 262, .6, '#f4f7f8') + arcobaleno(540, 420, 270, .4) + monti(400, 130, '#94b0a8', 190, 33) + monti(450, 80, '#8bb07c', 150, 21)
    s += casa(10, 610, 200, 2, '#e9c08f', '#a94f35', '#3f6f86') + casa(224, 604, 170, 3, '#dfa48a', '#b3553a', '#4c7a55') + albero(460, 606, .8, '#5d9a4a', 130) + casa(1180, 604, 180, 3, '#efe0bd', '#a94f35', '#7a4a3a') + casa(1380, 610, 210, 2, '#d9b48c', '#b3553a', '#3f6f86') + albero(1120, 606, .7, '#4f8b42', 130)
    s += rett(556, 408, 480, 196, '#f0dcae') + tetto(536, 404, 520, 60, '#b9573a', 12) + rett(690, 424, 210, 40, '#1f4b66', 5) + scritta('BIBLIOTECA', 795, 454, 28, '#ffffff') + ''.join(finestra(x, 490, 56, 64, '#4c7a55', x == 590) for x in (590, 920)) + porta(770, 604, 60, 110, '#2f5d72')
    # strada con il buco e l'asfalto rotto
    s += P('M-20 600C400 584 1200 584 1620 600V660C1200 640 400 640 -20 660Z', '#c9c3b6') + P('M-20 656C400 636 1200 636 1620 656V960C1200 930 400 930 -20 960Z', '#7f8894') + P('M-20 656C400 636 1200 636 1620 656', 'none', s='#eef1f4', w=8) + P('M-20 800C400 776 1200 776 1620 800', 'none', s='#f4f6f8', w=8, tratto='64 44')
    s += ''.join(ell(R.uniform(0, 1600), R.uniform(680, 920), R.uniform(4, 16), 2.8, R.choice(['#6f7884', '#98a1ac']), o=.8) for _ in range(70))
    s += P('M610 752C680 706 820 700 930 726C1010 744 1030 800 980 836C900 876 720 880 640 850C570 826 560 786 610 752Z', '#5b5148') + P('M632 764C700 726 820 722 918 744C980 760 990 800 950 824C880 854 730 856 658 832C604 812 596 786 632 764Z', '#3c342e') + P('M640 800C720 830 880 832 964 800C960 812 940 824 920 832C850 852 730 850 664 830Z', '#6fa0b8') + P('M700 826q24 -8 48 0M820 826q24 -8 48 0', 'none', s='#cfe6f0', w=3, cap='round')
    s += P('M610 752l-60 -30l-34 12M980 836l60 26l44 -6M930 726l40 -36l46 -4M640 850l-50 36l-50 -6', 'none', s='#4b5361', w=7, giunti='round') + ''.join(poli([(x, y), (x + 34 * k, y - 10 * k), (x + 46 * k, y + 8 * k), (x + 12 * k, y + 16 * k)], c) for x, y, k, c in ((560, 690, 1, '#69727e'), (1010, 700, 1.1, '#69727e'), (590, 880, .9, '#5f6874'), (1040, 830, .9, '#5f6874'), (860, 690, .8, '#69727e')))
    # transenne del Comune tutto intorno, cartelli
    s += transenna(470, 720, 1.05) + transenna(1000, 716, 1.05) + transenna(380, 900, 1.25) + transenna(590, 912, 1.25) + transenna(800, 912, 1.25) + transenna(1010, 900, 1.25)
    s += segnale(500, 700, divieto(40), 1.05, 170) + segnale(1120, 700, pannello(230, 66, ['STRADA CHIUSA'], '#c4242b', 28), 1, 150)
    s += segnale(1400, 712, rett(-84, -32, 168, 64, '#c8932c', 6) + rett(-79, -27, 158, 54, '#f5d742', 4) + P('M-60 -7H22V-22L62 0L22 22V7H-60Z', '#22262e'), 1, 140)
    # camion e operaio del Comune a sinistra, auto ferma e agente a destra
    s += pickup(-60, 850, 1, c='#f08a24', fascia='#ffffff', testo='COMUNE', acceso=False, carico=''.join(cono(q, -118, .8) for q in (36, 74)) + rett(100, -146, 40, 32, '#8793a0', 3)) + tecnico(300, 880, .86, {'sg': .5, 'cap': 'castano', 'barba': 'castano'}, bd=((50, -190), (82, -176), 'aperta', 10, -1))
    s += auto(1330, 850, .95, True, '#4e9aa8') + vigile(1240, 860, .92, {'sg': .5, 'taglio': 'coda', 'cap': 'castano', 'umore': 'parla'}, bd=((50, -194), (80, -176), 'aperta', 10, -1), bs=((-48, -186), (-54, -140), 'piatta', 90, 1))
    # marciapiede e piazzetta: i volontari, dietro le transenne, parlano con le persone
    s += P('M-20 958C400 930 1200 930 1620 958V1220H-20Z', '#cfc8ba') + P('M-20 958C400 930 1200 930 1620 958', 'none', s='#eef1f4', w=12) + lastre(980, 1190, ['#c4bcac', '#dcd6c9', '#b6ae9e'], 116, .6)
    s += vigile(130, 1160, 1.12, {'sg': .4, 'cap': 'nero', 'barba': 'nero', 'pelle': PELLI[1]}, extra={'pelle': PELLI[1]}, bd=ORECCHIO_D, tra=radio(33, -240, .95))
    s += vol(400, 1170, 1.12, {**CASCO, 'sg': .5, 'taglio': 'coda', 'cap': 'nero', 'umore': 'parla'}, GU, bs=((-46, -186), (-20, -152), 'presa', 20, -1), bd=((52, -196), (82, -186), 'aperta', 0, -1), tra=gr(rett(-30, -22, 60, 46, '#fffdf6', 2) + P('M-24 8C-10 -16 6 14 24 -10', 'none', s='#d3402f', w=4) + cer(-12, -8, 4, '#3a78b0') + cer(14, 8, 4, '#14864f'), -22, -164, 1, -8))
    s += gente(560, 1170, 1.06, '#8f5f8c', '#33476b', 0, 'caschetto', 'grigio', -.5, {'anziano': True, 'occhiali': True}, bd=((48, -186), (54, -142), 'presa', 90, -1), davanti=sportina(56, -56, .95, '#d98a3a')) + gente(690, 1168, 1.06, '#4e8f57', '#5a4a3c', 3, 'corto', 'nero', -.5)
    s += vol(960, 1170, 1.12, {**CASCO, 'sg': .5, 'cap': 'biondo', 'umore': 'parla'}, GU, bs=TIENE_S, bd=TIENE_D, tra=gr(rett(-42, -28, 84, 56, '#fffdf6', 2) + P('M-34 10C-14 -20 8 18 34 -12', 'none', s='#3a78b0', w=5) + cer(-16, -10, 5, '#d3402f') + cer(18, 10, 5, '#14864f'), 0, -156))
    s += gente(1120, 1172, 1.06, '#d9607a', '#33476b', 2, 'lungo', 'nero', -.5, {'umore': 'parla'}, bd=((48, -188), (60, -152), 'presa', 60, -1)) + bimbo(1220, 1176, .78, '#f0c02f', '#3a78b0', 2, 'ricci', 'nero', -.5, bs=((-40, -196), (-52, -216), 'presa', 170, 1)) 
    bici = cer(-62, -44, 42, 'none', s='#22262e', w=7) + cer(62, -44, 42, 'none', s='#22262e', w=7) + P('M-62 -44L-26 -98H36L62 -44M-26 -98L0 -44L36 -98M-62 -44H0M-26 -98l-6 -20M36 -98l-4 -30', 'none', s='#3a78b0', w=8, giunti='round', cap='round') + rett(-50, -124, 36, 9, '#22262e', 4) + P('M32 -128h26', 'none', s='#22262e', w=8, cap='round') + cer(0, -44, 8, '#8793a0')
    s += gr(ombra(0, 0, 110, 9, .3) + bici, 1480, 1170, 1.15) + gente(1390, 1164, 1.06, '#3f84c4', '#4a4440', 0, 'corto', 'castano', -.5, {'copri': 'casco', 'copri_c': '#4e8f57'}, bd=((50, -188), (78, -152), 'presa', 30, -1))
    s += gr(ombra(0, 2, 60, 8, .35) + rett(-48, -52, 96, 52, '#a4784f', 5) + cespuglio(0, -50, .9, '#5c9a48', '#e04848'), 830, 1100) + piccione(270, 1060, .9) + tombino(770, 1180, .6)
    return documento(s)


def acqua():
    inizia(115)
    s = cielo('#7dbde4', '#cde7f1', '#f6f1da') + sole(1480, 110, 46)
    for x, y, k in ((60, 120, 1.1), (400, 80, .9), (1060, 110, 1), (1260, 200, .7), (560, 190, .6)):
        s += nuvola(x, y, k)
    s += uccelli([(250, 220, 1), (292, 202, .8), (1130, 220, .9), (1170, 236, .7)]) + aereo(840, 90, .8) + nuvola(660, 70, .45, '#f2fafe') + mongolfiera(1290, 50, .55, '#3a78b0', '#f5d742') + aquilone(900, 220, .9, '#4e8f57', '#f0c02f') + nuvola(40, 250, .5, '#f2fafe') + monti(380, 120, '#a3bfae', 200, 19)
    s += casa(0, 620, 210, 3, '#dfa48a', '#a94f35', '#3f6f86') + casa(224, 616, 180, 2, '#efe0bd', '#b3553a', '#4c7a55') + casa(1180, 616, 190, 2, '#e9c08f', '#a94f35', '#7a4a3a') + casa(1386, 620, 214, 3, '#e8d0a8', '#b3553a', '#4c7a55')
    s += rett(430, 380, 720, 236, '#f4e6c8') + rett(410, 358, 760, 30, '#b9573a', 5) + ''.join(rett(x, 440, 54, 92, '#8cc4e4', 27, s='#ffffff', sw=7) + P(f'M{x + 27} 440v92M{x} 486h54', 'none', s='#fff', w=5) for x in (460, 560, 960, 1060)) + rett(660, 396, 260, 44, '#1f4b66', 5) + scritta('MUNICIPIO', 790, 430, 32, '#ffffff') + P('M730 616V520Q730 462 790 462T850 520V616Z', '#7a4a2c') + P('M742 616V522Q742 474 790 474T838 522V616Z', '#9a6a42') + P('M790 474V616', 'none', s='#7a4a2c', w=5) + rett(650, 458, 280, 10, '#d9c49a')
    s += P('M0 612C400 594 1200 594 1600 612V1200H0Z', sfuma([(0, '#d6cebf'), (1, '#c2b9a8')])) + lastre(640, 1190, ['#c9c1b1', '#e0dace', '#b9b0a0'], 100, .5)
    # autobotte dell'acqua potabile con i rubinetti: bianca con fascia blu e visiera verde, come l'Actros del Gruppo
    s += ombra(700, 858, 360, 18, .4) + rett(390, 770, 640, 22, '#39414d', 4) + rett(390, 560, 470, 210, '#9aa6b3', 44) + rett(393, 563, 464, 204, '#dfe4e8', 42) + rett(393, 563, 464, 150, '#f4f5f6', 42) + rett(420, 572, 400, 16, '#ffffff', 8) + rett(394, 712, 462, 14, '#1a5c9a') + ell(852, 665, 22, 104, '#9aa6b3') + ell(853, 665, 19, 100, '#c9d0d6') + ''.join(rett(x, 561, 9, 208, '#b4bdc6') for x in (500, 740)) + rett(560, 536, 90, 28, '#8d9399', 6) + scritta('ACQUA', 625, 644, 50, '#1f4fa0') + scritta('POTABILE', 625, 694, 46, '#1f4fa0')
    s += P('M890 792V600Q890 580 910 580H970Q994 582 1004 606L1028 676Q1040 690 1040 712V792Z', '#f4f5f6', s='#9aa6b3', w=3) + P('M892 790V734H1038V790Z', '#cfd5da') + P('M912 582H972Q990 584 998 598H892Q896 584 912 582Z', '#3f8a5a') + P('M908 672V602H966Q982 602 988 616L1008 672Z', '#9fd0ea') + P('M918 660l28 -48', 'none', s='#fff', w=7, cap='round', o=.6) + rett(900, 690, 26, 7, '#22262e', 3) + rett(1020, 728, 24, 18, '#fff3b0', 4) + rett(1030, 772, 24, 18, '#39414d', 4) + rett(892, 706, 146, 12, '#1a5c9a') + rett(1000, 752, 44, 14, '#5f666d', 3) + lampeggiante(916, 578, 64, '#2f7bff', True) + ''.join(ruota(x, 806, 46) for x in (460, 570, 960))
    s += rett(620, 782, 220, 14, '#8793a0', 4) + ''.join(rett(x - 5, 792, 10, 20, '#c3ccd6') + rett(x - 11, 786, 22, 9, '#f0c02f', 3) + P(f'M{x} 812V846', 'none', s='#8fd0ee', w=6, cap='round') for x in (660, 730, 800)) + tanica(660, 900, .95, '#4e8f57') + tanica(730, 902, .95, '#3a78b0') + tanica(800, 900, .95, '#f0c02f')
    # fila ordinata, volontari che riempiono e portano
    s += vol(560, 1000, .98, {**CASCO, 'sg': .5, 'cap': 'castano'}, GU, bd=((52, -190), (84, -172), 'presa', 10, -1)) + vol(900, 1010, .98, {**CASCO, 'sg': -.5, 'taglio': 'coda', 'cap': 'nero', 'pelle': PELLI[3]}, {**GU, 'pelle': PELLI[3]}, bs=((-52, -186), (-76, -156), 'presa', 150, 1))
    porta_t = ((48, -186), (54, -138), 'presa', 90, -1)
    s += gente(1100, 1020, 1, '#f0c02f', '#33476b', 0, 'corto', 'grigio', -.5, {'anziano': True, 'occhiali': True}, bd=porta_t, davanti=tanica(56, -66, .95, '#3a78b0')) + gente(1230, 1036, 1, '#8f5f8c', '#5a4a5c', 2, 'lungo', 'nero', -.5, bd=porta_t, davanti=tanica(56, -66, .95, '#e9edf1')) + gente(1360, 1050, 1.02, '#4e8f57', '#4a4440', 1, 'rasato', 'nero', -.5, {'barba': 'nero'}, bd=((46, -190), (58, -150), 'presa', 60, -1)) + bimbo(1456, 1056, .76, '#d3402f', '#3a78b0', 1, 'coda', 'nero', -.5, bs=((-40, -198), (-52, -220), 'presa', 170, 1), bd=((40, -186), (46, -142), 'presa', 90, -1), davanti=bottiglia(48, -60, .55))
    # casse di bottiglie, carriola, consegna a casa
    s += ''.join(gr(rett(0, -62, 128, 62, '#bfe0f2', 5, o=.9) + ''.join(bottiglia(18 + k * 30, -6, .42) for k in range(4)) + rett(0, -32, 128, 10, '#3a78b0', o=.55), x, y) for x, y in ((40, 920), (176, 920), (108, 856))) + segnale(300, 800, pannello(150, 88, ['ACQUA', 'PER TUTTI'], '#1f7fc0', 27), 1, 170)
    s += vol(160, 1160, 1.1, {**CASCO, 'sg': .5, 'cap': 'biondo', 'barba': 'biondo'}, GU, bs=((-48, -180), (-20, -150), 'presa', 20, -1), bd=((48, -180), (20, -150), 'presa', 160, 1), tra=rett(-44, -196, 88, 54, '#bfe0f2', 4) + ''.join(bottiglia(-28 + k * 19, -146, .34) for k in range(4)) + rett(-44, -172, 88, 9, '#3a78b0', o=.55))
    s += carrozzina(330, 1160, 1.06, gente(0, 0, 1, '#4e9aa8', '#5a4a3c', 0, 'corto', 'bianco', -.4, {'anziano': True, 'barba': 'bianco'}, **SEDUTO, bs=((-50, -150), (-70, -176), 'aperta', -130, 1), bd=((44, -140), (24, -106), 'piatta', 120, 1)))
    s += gente(500, 1174, 1.04, '#d9607a', '#33476b', 0, 'coda', 'rosso', .4, bs=((-48, -186), (-54, -138), 'presa', 90, 1), bd=((48, -188), (60, -152), 'presa', 60, -1), davanti=tanica(-52, -66, .95, '#4e8f57')) + bimbo(600, 1180, .78, '#3a78b0', '#5a4a3c', 0, 'corto', 'rosso', .2, bs=((-40, -198), (-50, -218), 'presa', 170, 1), bd=SALUTA_D)
    s += gr(ombra(0, 2, 96, 9, .35) + P('M-76 -74H44L24 -26H-46Z', '#4e8f57') + P('M-46 -26L-62 0M24 -26L50 -10L104 -62', 'none', s='#39414d', w=8, cap='round') + cer(30, -14, 15, '#22262e') + cer(30, -14, 6, '#8793a0') + tanica(-34, -60, .8, '#3a78b0') + tanica(10, -60, .8, '#e9edf1'), 1030, 1160, 1.15) + gr(cane(0, 0, .9, True, '#c98a4a', None), 1270, 1170) + ombra(1370, 1172, 36, 6, .3) + P('M1332 1146H1408L1398 1172H1342Z', '#d3402f') + ell(1370, 1146, 38, 9, '#9fd6f0') + lampione(1532, 1090, 1.15) + cespuglio(1500, 1170, .8, '#5c9a48', '#f2a9c0')
    return documento(s)


def radioemergenza():
    inizia(116)
    s = cielo('#5d7fb4', '#d9a7a0', '#f9dba0', 560) + rett(0, 555, 1600, 100, '#f9dba0')
    s += cer(1240, 372, 58, '#ffe9a0') + cer(1240, 372, 96, '#ffe08a', o=.35)
    for x, y, k, c in ((60, 110, 1.4, '#c9a7b0'), (420, 150, 1.1, '#e0bfae'), (1040, 90, 1.3, '#d3b0b2'), (1390, 170, 1.1, '#edcdb0'), (380, 40, .8, '#b79fb4')):
        s += nuvola(x, y, k, c)
    s += uccelli([(300, 250, 1), (344, 232, .8), (1160, 200, .9), (1120, 222, .7)], '#4a4a6a') + aereo(930, 210, .8) + nuvola(30, 270, .7, '#f0cfb4') + nuvola(230, 200, .6, '#eabfae') + monti(440, 170, '#8a8fb0', 220, 44) + monti(500, 110, '#6f8a86', 170, 10)
    # valle con il paese che si accende
    s += P('M0 520C400 480 1200 480 1600 530V760H0Z', '#5f8a5c') + ''.join(casetta(x, y, .42, 190, 2, c, luci=.8) for x, y, c in ((980, 560, '#e9c08f'), (1170, 560, '#efe0bd'), (1270, 578, '#e9c08f'), (1370, 562, '#dfa48a'), (1470, 580, '#efe0bd'))) + chiesa(1080, 566, .5) + ''.join(cipresso(x, y, .4, '#3a5f48') for x, y in ((960, 570), (1240, 566), (1450, 574), (1560, 580)))
    s += P('M-20 620C300 560 700 600 1000 660C1240 700 1460 690 1620 670V1220H-20Z', '#7fa857') + prato(760, 1180, '#7fa857', 16) + erba(0, 660, 1600, 1196, 120, '#5c8a44', ('#ffffff', '#f0c02f', '#f2a9c0'))
    # traliccio con le antenne e le onde
    s += ombra(560, 690, 120, 12, .35) + linea([(500, 690), (556, 110)], '#c3ccd6', 9) + linea([(620, 690), (564, 110)], '#8793a0', 9) + ''.join(linea([(500 + 56 * a, 690 - 580 * a), (620 - 56 * b, 690 - 580 * b)], '#aab4bf', 5) + linea([(620 - 56 * a, 690 - 580 * a), (500 + 56 * b, 690 - 580 * b)], '#aab4bf', 5) for a, b in [(k / 8, (k + 1) / 8) for k in range(8)]) + linea([(560, 110), (560, 30)], '#d3402f', 8) + cer(560, 26, 8, '#ff5a48') + linea([(470, 170), (650, 170)], '#39414d', 6) + ''.join(linea([(x, 140), (x, 200)], '#39414d', 5) for x in (476, 510, 612, 646)) + ell(620, 300, 20, 36, '#eef1f4') + ell(628, 300, 13, 28, '#c3ccd6') + ell(500, 380, 20, 36, '#eef1f4') + ell(492, 380, 13, 28, '#c3ccd6')
    s += ''.join(P(f'M{560 + q} {30 - q * .5 + 8}A{q * 1.2} {q * 1.2} 0 0 1 {560 + q} {30 + q * .5 + 22}M{560 - q} {30 - q * .5 + 8}A{q * 1.2} {q * 1.2} 0 0 0 {560 - q} {30 + q * .5 + 22}', 'none', s='#ffffff', w=7, cap='round', o=.85) for q in (40, 72, 104))
    # tenda della sala radio e mezzo con l'antenna
    s += ombra(250, 866, 270, 16, .4) + P('M10 860L60 620Q250 530 440 620L490 860Z', '#3f74b5') + P('M250 572Q350 574 440 620L490 860H380L350 690Q300 660 250 658Z', '#335f96') + P('M110 860L140 690Q250 640 350 690L380 860Z', '#24344f') + P('M120 860L148 700Q250 654 342 700L370 860Z', '#f6e3ae') + P('M110 860L140 690L176 678L150 860Z', '#5d8fce') + P('M380 860L350 690L314 678L340 860Z', '#5d8fce') + scritta('SALA RADIO', 250, 632, 36, '#ffffff', largo=230) + linea([(10, 860), (-20, 890)], '#dfe5ea', 4) + linea([(490, 860), (530, 890)], '#dfe5ea', 4) + cer(246, 716, 11, '#fff6c4') + ell(246, 730, 60, 40, sfuma([(0, ('#fff3a8', .8)), (1, ('#fff3a8', 0))], raggio=True))
    s += rett(196, 766, 104, 56, '#fffdf6', 3) + P('M204 800C226 776 250 810 292 780', 'none', s='#3a78b0', w=4) + cer(226, 786, 4, '#d3202a') + cer(270, 800, 4, '#14864f')
    s += evo(1180, 860, 1, True, carico=rett(30, -150, 60, 36, '#39414d', 4) + linea([(120, -118), (120, -330)], '#39414d', 5) + cer(120, -334, 6, '#d3402f') + linea([(96, -300), (144, -300)], '#39414d', 4) + linea([(102, -276), (138, -276)], '#39414d', 4))
    s += P('M500 690C470 760 560 800 548 892', 'none', s='#22262e', w=5, cap='round')
    # tavolo con gli apparati e due operatori con le cuffie
    def cuffie(c='#22262e'):
        return P('M-34 -262A34 38 0 0 1 34 -262', 'none', s=c, w=8, cap='round') + rett(-43, -272, 16, 28, c, 6) + rett(27, -272, 16, 28, c, 6) + P('M-36 -250Q-34 -234 -14 -236', 'none', s=c, w=4, cap='round') + cer(-12, -236, 4, c)
    s += vol(620, 1030, 1.12, {'sg': -.1, 'taglio': 'corto', 'cap': 'castano', 'umore': 'parla'}, None, bs=((-48, -190), (-34, -156), 'presa', 60, -1), bd=((50, -190), (64, -152), 'piatta', 80, -1), tra=cuffie()) + vol(850, 1034, 1.12, {'sg': .1, 'taglio': 'coda', 'cap': 'nero', 'pelle': PELLI[2], 'umore': 'attento'}, {'pelle': PELLI[2]}, bs=((-50, -190), (-40, -154), 'piatta', 60, -1), bd=((50, -188), (36, -154), 'presa', 160, 1), tra=cuffie('#5b6b7c') + linea([(30, -158), (10, -140)], '#3a78b0', 5))
    s += ombra(740, 1120, 300, 16, .4) + rett(480, 964, 540, 20, '#a4784f', 5) + rett(496, 984, 508, 128, '#8a6040', 4) + rett(516, 1000, 468, 92, '#9a6f48', 4) + gr(rett(-150, -26, 300, 52, '#c4242b', 5) + scritta('RADIO DI EMERGENZA', 0, 10, 29, '#ffffff', largo=280), 750, 1046)
    s += rett(490, 892, 120, 72, '#39414d', 6) + rett(500, 902, 58, 24, '#8fe08a', 3) + scritta('CANALE 1', 529, 919, 12, '#123024', largo=52) + cer(584, 916, 13, '#8793a0') + cer(584, 916, 4, '#22262e') + ''.join(cer(508 + k * 15, 944, 5, c) for k, c in enumerate(('#d3402f', '#f0c02f', '#8fe08a', '#8793a0'))) + rett(566, 938, 34, 14, '#22262e', 3)
    s += rett(700, 900, 104, 64, '#d3402f', 7) + cer(728, 934, 20, '#39414d') + ''.join(cer(728 + a, 934 + b, 2.2, '#c3ccd6') for a in (-9, 0, 9) for b in (-9, 0, 9)) + rett(756, 914, 38, 12, '#fff6c4', 2) + cer(764, 944, 7, '#f4efe0') + cer(786, 944, 7, '#f4efe0') + linea([(708, 900), (680, 836)], '#c3ccd6', 4) + linea([(804, 930), (822, 930), (822, 946)], '#c3ccd6', 5)
    s += rett(900, 884, 106, 72, '#22262e', 5) + rett(908, 892, 90, 54, '#dfe9c4', 2) + P('M908 924C930 904 960 938 998 910', 'none', s='#e0ad3e', w=4) + cer(936, 914, 5, '#d3202a') + cer(974, 926, 5, '#3a78b0') + rett(890, 956, 126, 8, '#5b6b7c', 2) + gr(P('M-3 0V-34', 'none', s='#39414d', w=5) + ell(-3, -42, 9, 14, '#22262e') + ell(-3, 0, 20, 5, '#39414d'), 654, 962)
    # chi prova la radio a manovella, chi tiene la radio portatile; generatore e cavi
    s += carrozzina(120, 1150, 1.12, vol(0, 0, 1, {'sg': .5, 'cap': 'grigio', 'barba': 'grigio', 'umore': 'parla'}, None, **SEDUTO, bs=((-44, -140), (-22, -106), 'piatta', 60, -1), bd=((48, -148), (26, -174), 'presa', -120, -1), tra=radio(24, -182, 1))) + gente(280, 1160, 1.06, '#4e8f57', '#33476b', 0, 'caschetto', 'castano', .4, bd=((48, -186), (20, -152), 'presa', 170, 1), bs=((-48, -186), (-20, -152), 'presa', 20, -1), tra=rett(-34, -182, 68, 42, '#3a78b0', 5) + cer(-14, -160, 12, '#22262e') + rett(6, -174, 20, 9, '#fff6c4', 2) + linea([(-28, -182), (-44, -224)], '#c3ccd6', 3)) + bimbo(390, 1166, .8, '#f0c02f', '#7a4a5c', 0, 'coda', 'castano', -.5, bs=((-42, -198), (-34, -240), 'piatta', -90, 1))
    s += vol(1160, 1160, 1.12, {**CASCO, 'sg': -.4, 'taglio': 'ricci', 'cap': 'nero', 'pelle': PELLI[4]}, {**GU, 'pelle': PELLI[4]}, bs=((-54, -206), (-88, -236), 'punta', -140, 1), bd=((48, -186), (54, -140), 'presa', 90, -1), davanti=gr(cer(0, 0, 32, 'none', s='#22262e', w=8) + cer(0, 0, 22, 'none', s='#39414d', w=7), 56, -92))
    s += ombra(1400, 1150, 110, 12, .4) + rett(1310, 1040, 180, 96, '#f0c02f', 9) + rett(1310, 1040, 180, 26, '#f7da6a', 9) + rett(1324, 1076, 66, 46, '#39414d', 4) + P(''.join(f'M1330 {1084 + k * 9}h54' for k in range(4)), 'none', s='#697581', w=3) + cer(1440, 1098, 24, '#e9edf1', s='#39414d', w=5) + cer(1440, 1098, 8, '#39414d') + linea([(1298, 1144), (1298, 1024), (1502, 1024), (1502, 1144)], '#39414d', 8) + P('M1310 1120C1220 1180 1080 1190 1010 1110', 'none', s='#22262e', w=6, cap='round')
    s += sacca(1560, 1150, 1, '#4e8f57') + sasso(470, 1180, 1.2) + cespuglio(1540, 940, 1, '#4f8b42', '#f0c02f')
    return documento(s)


def dronevolo():
    inizia(117)
    s = cielo('#63b1e2', '#bfe2f2', '#f0f4de') + sole(90, 100, 46)
    for x, y, k in ((230, 110, .9), (430, 60, .6), (1100, 90, 1), (1430, 70, .9), (1290, 210, .8), (40, 280, .8)):
        s += nuvola(x, y, k)
    s += uccelli([(330, 190, 1), (374, 172, .8), (1080, 200, .9)]) + uccelli([(660, 60, 1), (704, 44, .8), (742, 66, .7)]) + nuvola(880, 50, .5, '#f2fafe') + mongolfiera(1500, 170, .6, '#d3402f', '#f4f6f8') + nuvola(250, 270, .5, '#f2fafe') + monti(400, 150, '#9dbcc8', 210, 29) + monti(460, 100, '#83ab86', 160, 15)
    # drone grande in cielo, con le luci e il fascio della telecamera
    s += poli([(745, 250), (560, 560), (930, 560)], '#ffffff', o=.25) + drone(745, 200, 2.1) + P('M560 190q-26 22 0 50M930 190q26 22 0 50M530 172q-44 40 0 86M960 172q44 40 0 86', 'none', s='#ffffff', w=6, cap='round', o=.8)
    # valle da guardare: fiume, campi, strada, casa isolata
    s += P('M0 500C300 460 560 480 800 476C1100 470 1340 450 1600 490V800H0Z', '#8fbf62')
    s += P('M60 560L210 520L300 590L120 640Z', '#e0c65c') + P('M210 520L350 500L450 570L300 590Z', '#b9cf5a') + P('M90 566L140 626M130 554L184 616M172 540L230 604', 'none', s='#c4a93f', w=4) + P('M244 522L330 582M280 516L366 578M316 508L404 574', 'none', s='#93ab3e', w=4) + P('M1130 520L1290 500L1330 580L1160 600Z', '#c99f5a') + P('M1290 500L1440 494L1500 570L1330 580Z', '#9dbb54') + P('M1150 538L1304 520M1156 560L1312 542M1160 582L1322 562', 'none', s='#a87f42', w=4) + ''.join(cer(x, y, 9, '#5d8f3e') for x, y in ((1330, 516), (1370, 514), (1410, 512), (1344, 540), (1386, 538), (1430, 536), (1360, 562), (1402, 560), (1446, 556)))
    s += P('M640 476C700 520 560 560 640 610C740 670 900 640 980 720L1060 800H880C820 740 620 730 530 650C460 580 590 540 560 478Z', '#5fb2d6') + P('M540 574q30 -8 56 0M640 690q36 -8 70 4M800 690q36 -4 66 12M590 510q20 -6 40 0', 'none', s='#cdeef8', w=4, cap='round') + ponte(492, 640, 170, 50, 3)
    s += casetta(1010, 560, .5, 190, 2, '#e9c08f') + casetta(480, 530, .42, 190, 1, '#efe0bd') + albero(1100, 580, .4, '#4f8b42', 100) + albero(430, 540, .35, '#5d9a4a', 100) + ''.join(albero(x, y, .42, c, 100) for x, y, c in ((30, 700, '#4f8b42'), (110, 716, '#5d9a4a'), (200, 700, '#477d3c'), (300, 690, '#5d9a4a'), (1400, 690, '#4f8b42'), (1490, 700, '#5d9a4a'), (1570, 690, '#477d3c')))
    # poggio da cui si lavora
    s += P('M-20 760C300 700 600 780 900 790C1200 800 1420 740 1620 740V1220H-20Z', '#a6cf66') + prato(880, 1180, '#a6cf66', 14) + erba(0, 790, 1600, 1196, 130, '#6ba548', ('#ffffff', '#f0c02f', '#f2a9c0'))
    s += cespuglio(470, 850, .95, '#64a94e', '#e04848') + sasso(700, 842, 1.1) + cespuglio(600, 800, .6, '#5c9a48')
    # piazzola di decollo con un secondo drone e i coni
    s += ell(560, 1000, 150, 44, '#1c2b52') + ell(560, 996, 138, 38, '#f08a24') + ell(560, 996, 104, 27, '#1c2b52') + P('M530 980h12v12h36v-12h12v34h-12v-12h-36v12h-12Z', '#ffffff') + drone(560, 956, 1.05) + ''.join(cono(x, y, .9) for x, y in ((400, 1010), (720, 1012), (480, 950), (644, 950)))
    # gazebo con lo schermo, valigia delle batterie
    s += gazebo(1060, 950, 380, 310, '#c4242b', 'DRONI') + rett(1090, 850, 320, 18, '#dfe5ea', 4) + rett(1100, 866, 9, 84, '#8793a0') + rett(1390, 866, 9, 84, '#8793a0') + rett(1130, 742, 170, 100, '#22262e', 6) + rett(1139, 751, 152, 82, '#8fbf62', 2) + P('M1180 751C1196 780 1160 800 1200 833', 'none', s='#5fb2d6', w=12) + rett(1220, 770, 20, 16, '#b9573a') + rett(1250, 796, 22, 16, '#e9c08f') + P('M1160 760h-12v12M1280 760h-12M1160 824h-12v-12M1280 824v-12', 'none', s='#ffffff', w=3) + cer(1278, 762, 4, '#d3202a') + rett(1205, 842, 20, 9, '#39414d')
    s += vol(1360, 940, .9, {'sg': -.5, 'taglio': 'coda', 'cap': 'biondo', **CAP, 'umore': 'attento'}, None, bs=((-54, -198), (-82, -196), 'punta', 180, 1)) + gr(rett(-44, -36, 88, 36, '#22262e', 5) + rett(-44, -36, 88, 7, '#39414d', 3) + ''.join(rett(-34 + k * 24, -26, 18, 18, '#3fae5a', 3) for k in range(3)) + rett(-10, -46, 20, 10, '#39414d', 3), 1120, 1016)
    # pilota con il radiocomando, osservatrice che guarda il cielo, volontario con la radio
    coma = gr(rett(-36, -18, 72, 36, '#39414d', 8) + rett(-20, -12, 40, 22, '#8fd0ee', 3) + linea([(-28, -14), (-32, -32)], '#22262e', 5) + linea([(28, -14), (32, -32)], '#22262e', 5), 0, -152)
    s += vol(840, 1160, 1.16, {**CASCO, 'sg': -.2, 'cap': 'nero', 'barba': 'nero', 'pelle': PELLI[1], 'rot': -4}, {'pelle': PELLI[1]}, bs=((-50, -180), (-34, -148), 'presa', 20, -1), bd=((50, -180), (34, -148), 'presa', 160, 1), mezzo='', tra=coma)
    bino = gr(rett(-22, -11, 19, 24, '#22262e', 5) + rett(3, -11, 19, 24, '#22262e', 5) + rett(-6, -6, 12, 10, '#39414d') + ell(-12, -11, 9, 4, '#8fd0ee') + ell(13, -11, 9, 4, '#8fd0ee'), -3, -262, 1, -6)
    s += vol(1010, 1170, 1.14, {**CASCO, 'sg': -.3, 'taglio': 'coda', 'cap': 'castano', 'rot': -6}, None, bs=((-52, -208), (-30, -254), 'presa', -70, 1), bd=((52, -208), (26, -256), 'presa', -110, -1), tra=bino)
    s += vol(190, 1150, 1.12, {**CASCO, 'sg': .5, 'cap': 'grigio', 'umore': 'parla'}, GU, bd=ORECCHIO_D, tra=radio(33, -242, .95)) + vol(330, 1160, 1.08, {**CASCO, 'sg': -.5, 'taglio': 'ricci', 'cap': 'rosso'}, GU, bs=TIENE_S, tra=gr(rett(-34, -24, 68, 50, '#fffdf6', 2) + P('M-26 10C-10 -18 8 16 28 -12', 'none', s='#3a78b0', w=5) + cer(-12, -8, 4, '#d3202a') + P('M-34 0H34M0 -24V26', 'none', s='#d9d2bd', w=2), -20, -158, 1, -6))
    # il pubblico resta dietro il nastro
    s += nastro([(1180, 1054), (1390, 1046), (1596, 1034)]) + paletto(1390, 1076, 84) + paletto(1590, 1064, 84) + gente(1450, 1176, 1, '#3a78b0', '#5a4a3c', 2, 'corto', 'nero', -.4, bs=PUNTA_S) + bimbo(1545, 1180, .74, '#f0c02f', '#33476b', 2, 'ricci', 'nero', -.4) + gr(cane(0, 0, .8, True, '#8a5f3c', None), 1310, 1170) + nastro([(1180, 1054), (1164, 1142), (1380, 1150), (1596, 1142)]) + paletto(1180, 1086, 84) + paletto(1164, 1192, 84) + paletto(1380, 1198, 84) + paletto(1588, 1192, 84) + sacca(620, 1176, 1, BLU) + farfalla(480, 1120, '#ffffff', 1.2) + sasso(60, 1180, 1.3)
    return documento(s)


def fiume():
    inizia(118)
    s = cielo('#84bfe2', '#d0e8f0', '#f5f1da') + sole(250, 110, 44)
    for x, y, k in ((40, 190, .8), (420, 100, 1), (800, 70, .9), (1180, 120, 1.1), (1480, 80, .8), (950, 190, .6)):
        s += nuvola(x, y, k)
    s += uccelli([(640, 200, 1), (684, 182, .8), (1120, 220, .9)]) + aereo(1480, 190, .8) + aquilone(1290, 200, .9) + mongolfiera(440, 200, .6, '#3a78b0', '#f5d742') + uccelli([(1380, 270, .9), (1420, 254, .7)]) + monti(390, 130, '#a1bfc0', 200, 37) + monti(440, 90, '#88b07e', 160, 24)
    s += ''
    s += P('M0 510C300 470 600 500 800 490C1100 480 1300 480 1600 510V1200H0Z', '#98c466') + erba(0, 530, 560, 640, 24, '#6ba548', ('#ffffff', '#f0c02f')) + erba(1060, 530, 1600, 640, 24, '#6ba548', ('#ffffff', '#f2a9c0'))
    s += casetta(60, 514, .6, 190, 2, '#e9c08f') + casetta(190, 510, .6, 190, 2, '#dfa48a', pers='#3f6f86') + chiesa(360, 508, .7) + casetta(1180, 506, .6, 190, 2, '#efe0bd') + casetta(1310, 510, .6, 190, 2, '#e9a68a', pers='#3f6f86') + casetta(1450, 514, .6, 190, 3, '#f2ddb0')
    # il torrente scende dalle colline e passa sotto il ponte
    s += P('M760 488C800 540 700 580 690 640L900 640C900 580 860 540 830 488Z', '#5fa9cc') + P('M600 760C560 900 500 1040 440 1220H1240C1160 1060 1060 900 1010 760Z', '#b39a6e') + P('M640 760C610 900 560 1040 510 1220H1160C1090 1060 1010 900 970 760Z', sfuma([(0, '#4f9cc2'), (1, '#7cc0da')]))
    for _ in range(36):
        y = R.uniform(790, 1180)
        m = (y - 760) / 440
        x = R.uniform(660 - 110 * m, 900 + 150 * m)
        s += P(f'M{n(x)} {n(y)}q16 -8 32 0t32 0', 'none', s=R.choice(['#cdeef8', '#a9dcec', '#3f88ad']), w=4, cap='round', o=.85)
    # ponte di pietra con la strada
    s += P('M0 640C300 600 500 600 800 600S1300 600 1600 640V720C1300 690 1100 690 1010 700L600 700C500 690 300 690 0 720Z', '#a9a294') + P('M0 630C300 592 500 592 800 592S1300 592 1600 630', 'none', s='#c9c3b6', w=18) + P('M560 690H1050V800H560Z', '#b7ae9c') + P('M600 800Q610 706 805 706T1010 800H984Q974 730 805 730T626 800Z', '#8f8674') + P('M626 800Q640 730 805 730T984 800Z', '#2f5f78') + ''.join(rett(x, y, 36, 18, c, 3) for x, y, c in ((570, 712, '#cbc3b2'), (566, 750, '#a39a88'), (1008, 716, '#cbc3b2'), (1012, 756, '#a39a88'), (570, 776, '#c2b9a7'), (1006, 780, '#c2b9a7')))
    s += P('M0 600C300 560 500 560 800 560S1300 560 1600 600', 'none', s='#5b6b7c', w=8) + ''.join(rett(x, 562 + abs(x - 800) ** 2 / 17000, 7, 38, '#5b6b7c') for x in range(20, 1600, 62))
    s += auto(1100, 682, .62, c='#d3402f') + auto(560, 672, .6, True, '#e9edf1')
    asta = rett(1046, 690, 42, 230, '#ffffff', 4, s='#39414d', sw=4) + ''.join(rett(1048, 696 + k * 24, 20 if k % 2 else 38, 12, '#d3202a' if k < 3 else '#e0ad3e' if k < 5 else '#14864f') for k in range(9))
    # rami e rifiuti fermi sulla sponda, persone formate che li tolgono dall'alto
    s += P('M0 760C220 720 420 740 560 790C540 900 480 1040 420 1220H0Z', '#8fbf5c') + P('M1040 790C1200 740 1420 720 1600 760V1220H1240C1180 1060 1090 920 1040 790Z', '#8fbf5c') + erba(0, 800, 470, 1196, 60, '#5f9a44', ('#ffffff', '#f0c02f', '#f2a9c0')) + erba(1200, 800, 1600, 1196, 56, '#5f9a44', ('#ffffff', '#f0c02f', '#f2a9c0'))
    s += gr(linea([(-90, 20), (90, -20)], '#6a4a30', 18) + linea([(10, 0), (50, -50)], '#6a4a30', 9) + linea([(-40, 10), (-70, -36)], '#7a5638', 9) + cer(58, -56, 15, '#6f9a4f') + cer(-76, -42, 13, '#8fae5a'), 630, 1000) + gr(rett(-16, -34, 32, 46, '#d9607a', 5) + rett(-9, -44, 18, 12, '#ffffff', 3), 700, 990, .9, 40) + gr(linea([(-70, 0), (70, 10)], '#7a5638', 13) + linea([(0, 2), (30, -34)], '#7a5638', 7), 590, 1050, 1, -12)
    s += asta
    s += pickup(0, 860, .94, c='#f08a24', testo='COMUNE', acceso=False, carico=linea([(12, -140), (120, -170)], '#6a4a30', 9) + linea([(20, -128), (140, -140)], '#7a5638', 8) + cer(130, -160, 20, '#6f9a4f') + cer(40, -140, 18, '#8fae5a') + cer(80, -150, 20, '#5d8f3e'))
    s += gente(60, 884, .78, '#4e8f57', '#5a4a3c', 0, 'corto', 'bianco', .5, {'anziano': True, 'copri': 'paglia', 'copri_c': '#7a4a2c'}, bd=ORECCHIO_D, tra=telefono(34, -236, .5)) + bimbo(136, 886, .6, '#d3402f', '#3a78b0', 0, 'caschetto', 'castano', .5, bs=((-34, -186), (-40, -144), 'piatta', 92, 1), bd=((50, -200), (84, -214), 'punta', -10, -1))
    s += staccionata(20, 470, 890, 60, '#a87c48', 60)
    s += tecnico(470, 1110, 1.06, {'sg': .5, 'cap': 'castano', 'barba': 'castano'}, {'guanti': '#39414d'}, bs=((-44, -184), (4, -170), 'presa', 10, -1), bd=((52, -190), (60, -152), 'presa', 30, -1), tra=linea([(-40, -186), (150, -110)], '#a4703f', 9) + P('M150 -110q22 4 20 26M150 -110q16 14 2 30', 'none', s='#39414d', w=7, cap='round')) + tecnico(330, 1130, 1.06, {'sg': .4, 'taglio': 'coda', 'cap': 'nero', 'pelle': PELLI[3]}, {'guanti': '#39414d', 'pelle': PELLI[3]}, bd=((48, -184), (52, -138), 'presa', 90, -1), davanti=gr(P('M-26 -2Q-34 50 -18 58H22Q34 48 26 -2Q0 -14 -26 -2Z', '#39414d') + P('M-14 10q6 20 2 40', 'none', s='#5b6b7c', w=4), 54, -128))
    # volontari sulla sponda alta: leggono l'asta e scrivono
    s += staccionata(1180, 1600, 900, 60, '#a87c48', 60)
    s += vol(1290, 1130, 1.14, {**CASCO, 'sg': -.5, 'cap': 'biondo', 'umore': 'parla'}, GU, bs=((-56, -204), (-98, -216), 'punta', 190, 1)) + vol(1440, 1140, 1.14, {**CASCO, 'sg': -.5, 'taglio': 'coda', 'cap': 'nero', 'pelle': PELLI[2]}, {**GU, 'pelle': PELLI[2]}, bs=((-46, -186), (-16, -152), 'presa', 20, -1), bd=((50, -190), (30, -166), 'presa', 190, 1), tra=cartellina(-12, -162, 1.05, -6) + linea([(26, -168), (0, -154)], '#3a78b0', 5))
    # nonno e nipote segnalano, animali del fiume
    s += gr(linea([(-80, 0), (90, -14)], '#6a4a30', 14) + linea([(-60, -22), (80, 4)], '#7a5638', 12) + linea([(-20, -10), (20, -56)], '#6a4a30', 9) + cer(28, -60, 20, '#6f9a4f') + cer(84, -26, 22, '#5d8f3e') + cer(-72, -30, 18, '#8fae5a') + ell(0, 8, 100, 8, '#4f8a3c', o=.5), 120, 1150) + gr(P('M-26 -2Q-34 50 -18 58H22Q34 48 26 -2Q0 -14 -26 -2Z', '#39414d') + P('M-8 -8l-8 -18h30l-8 18Z', '#39414d') + P('M-14 10q6 20 2 40', 'none', s='#5b6b7c', w=4), 60, 980, 1.2) + gr(P('M-26 -2Q-34 50 -18 58H22Q34 48 26 -2Q0 -14 -26 -2Z', '#3a78b0') + P('M-8 -8l-8 -18h30l-8 18Z', '#3a78b0') + P('M-14 10q6 20 2 40', 'none', s='#8fc4e6', w=4), 140, 1000, 1.1) + farfalla(220, 950, '#f0c02f', 1.1)
    def anatra(x, y, k=1, c='#7a5b3c', t='#1f7f5a'):
        return gr(P('M-34 0C-38 -18 -18 -24 0 -18C10 -16 16 -20 20 -26C34 -22 34 4 18 10H-18C-28 10 -32 6 -34 0Z', c) + cer(24, -28, 11, t) + P('M33 -28l15 4l-15 4Z', '#f0a020') + cer(27, -31, 2.2, '#ffffff') + P('M-20 -6q16 -12 30 2', 'none', s=chiaro(c, .35), w=5, cap='round') + P('M-44 14q40 -8 84 0', 'none', s='#cdeef8', w=4, cap='round'), x, y, k)
    s += anatra(800, 870, 1) + anatra(880, 920, .9, '#a98a62', '#a98a62') + anatra(950, 960, .5, '#f0c84a', '#f0c84a') + anatra(900, 980, .5, '#f0c84a', '#f0c84a') + sasso(560, 1180, 1.3) + sasso(1140, 1130, 1.3, '#b8b1a5') + sasso(1090, 960, .9) + ''.join(linea([(x, y), (x + d, y - h)], '#6b8f3e', 5) + ell(x + d, y - h, 5, 15, '#7a4a2c') for x, y, d, h in ((1120, 1060, 6, 90), (1140, 1066, 14, 74), (1104, 1060, -6, 70), (1180, 1180, 8, 80), (1200, 1180, 16, 64)))
    s += farfalla(1560, 1000, '#ffffff', 1.2) + cespuglio(1560, 1180, 1, '#5c9a48', '#e04848') + albero(1560, 760, .7, '#5d9a4a', 130) + gr(P('M0 0C-10 -20 -4 -46 6 -50C2 -70 6 -84 16 -84C26 -82 24 -70 18 -62C18 -40 30 -20 22 0Z', '#e9edf1') + P('M22 -80l26 8l-24 2Z', '#f0a020') + cer(18, -77, 2.4, '#22262e') + P('M6 0V34M14 0V34', 'none', s='#8793a0', w=3), 1040, 1120, 1.2)
    return documento(s)
