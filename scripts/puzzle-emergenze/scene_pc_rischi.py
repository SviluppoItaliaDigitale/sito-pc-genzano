"""Scene della Protezione Civile sui rischi: frana, neve, vento, caldo, blackout, maremoto, vulcano, gas dal suolo.
Regole: nessuna persona ferita o in pericolo, al pericolo si avvicinano solo persone formate, i volontari non fanno viabilità."""
from scene_pc_pezzi import *  # noqa: F403


def frana():
    inizia(101)
    s = cielo('#8fb4cf', '#cfe0ea', '#e9f0ee')
    for x, y, k, c in ((150, 110, 1.5, '#dfe8ef'), (470, 80, 1.2, '#f4f8fa'), (1270, 90, 1.5, '#e6edf3'), (1520, 190, 1, '#f4f8fa')):
        s += nuvola(x, y, k, c)
    s += arcobaleno(1130, 430, 330, .5) + uccelli([(900, 110, 1), (945, 92, .8), (700, 190, .8)])
    s += monti(430, 170, '#9db7c4', 200, 31) + monti(470, 110, '#88ab8c', 150, 14)
    # paese al sicuro, dall'altra parte della valle
    s += P('M820 640C980 500 1180 470 1620 430L1620 820L820 820Z', '#9bbf68') + P('M980 620q60 -40 140 -50M1180 690q120 -30 260 -24M1000 720q80 -20 150 -14', 'none', s='#87ab57', w=5, cap='round')
    s += chiesa(1330, 500, .72) + casetta(1420, 505, .5, 190, 2, '#e9c08f') + casetta(1520, 498, .5, 190, 2, '#dfa48a', pers='#3f6f86') + casetta(1210, 520, .5, 190, 1, '#efe0bd') + ''.join(cipresso(x, y, .45) for x, y in ((1185, 528), (1312, 512), (1508, 506))) + albero(1130, 560, .55, '#5d9a4a', 110)
    s += P('M1000 640q90 -46 200 -52t300 -60', 'none', s='#d8c49a', w=16, cap='round') + balla(1130, 660, .6) + balla(1080, 690, .6) + balla(1540, 610, .6)
    s += P('M1216 740L1330 560L1400 556L1330 752Z', '#c9b35e') + P('M1330 752L1400 556L1470 560L1470 772Z', '#8aa84e') + P('M1352 746L1410 560M1378 756L1426 562M1406 762L1442 564M1438 768L1458 564', 'none', s='#73913f', w=4) + P('M1240 716L1344 574M1262 730L1362 572M1292 742L1382 568', 'none', s='#b09a48', w=4) + ''.join(albero(x, y, .3, '#6f8f5a', 90) for x, y in ((1496, 690), (1548, 704), (1588, 690), (1520, 742), (1574, 752)))
    # il versante che è scivolato: bosco ai lati, terra nuda al centro
    s += P('M-20 200C120 190 250 236 380 320C560 440 700 560 900 720L900 900L-20 900Z', '#6c9550') + erba(460, 480, 560, 700, 12, '#527a3c') + erba(0, 560, 110, 760, 14, '#527a3c') + erba(660, 660, 780, 720, 8, '#527a3c')
    for x, y, k in ((20, 250, .75), (80, 300, .8), (30, 390, .85), (560, 480, .7), (620, 540, .75), (690, 600, .7), (30, 530, .9), (760, 655, .65)):
        s += pino(x, y, k, R.choice(['#3f7a45', '#36703e', '#4a8a4c']))
    s += P('M172 218C220 250 236 300 214 360C184 440 130 520 120 620C116 690 150 740 210 770H640C668 740 640 690 596 640C520 560 452 500 432 430C420 384 404 340 372 314C310 262 240 216 172 218Z', '#7d5a3a')
    s += P('M172 218C240 216 310 262 372 314C404 340 420 384 432 430C400 380 360 330 300 296C256 262 214 240 172 232Z', '#5f4229') + P('M214 360C240 420 220 500 190 560C170 610 170 670 200 720M330 340C360 430 330 520 380 600C410 650 420 700 410 750M280 320C300 420 270 480 284 560C296 620 290 680 300 740', 'none', s='#946d48', w=13, cap='round', o=.8) + P('M240 340C262 430 240 500 236 590M370 380C400 470 420 540 480 610C510 650 540 690 548 740', 'none', s='#694a2e', w=9, cap='round', o=.8)
    s += P('M120 640C190 600 300 636 380 620C480 604 580 640 650 720C664 744 656 770 636 780H168C120 760 104 690 120 640Z', '#8d6743') + P('M150 690C230 660 330 690 420 672S590 700 630 744', 'none', s='#a98057', w=10, cap='round', o=.7)
    for x, y, k, c in ((200, 690, 1.5, '#a9a298'), (300, 650, 1.1, '#bdb6aa'), (400, 716, 1.7, '#a19a8f'), (520, 690, 1.2, '#b8b1a5'), (590, 744, 1.4, '#a9a298'), (270, 752, 1.3, '#b3aca0'), (350, 560, .9, '#a19a8f'), (230, 480, .8, '#b8b1a5'), (390, 480, .7, '#a9a298'), (480, 770, 1, '#bdb6aa')):
        s += sasso(x, y, k, c)
    s += gr(linea([(-80, 8), (80, -6)], '#6a4a30', 17) + linea([(20, -2), (54, -36)], '#6a4a30', 8) + cer(70, -34, 20, '#4f8b42') + cer(92, -16, 24, '#5d9a4a') + P('M-80 8q-22 -16 -30 -4M-80 8q-26 4 -26 18M-80 8q-14 20 -4 28', 'none', s='#6a4a30', w=6, cap='round'), 320, 606, 1, 13) + gr(linea([(-70, 0), (60, 0)], '#7a5638', 14) + cer(70, -8, 24, '#3f7a45') + cer(96, 4, 20, '#4a8a4c'), 520, 640, 1, -20)
    s += gr(pino(0, 0, .7, '#4a8a4c'), 455, 430, 1, 24) + gr(pino(0, 0, .62, '#3f7a45'), 150, 330, 1, -14)
    # strada interrotta
    s += P('M-20 800C300 744 560 748 860 742C1160 736 1380 770 1620 800L1620 930C1380 890 1160 866 860 868C560 870 300 880 -20 930Z', '#7f8894') + P('M640 744C760 738 860 742 980 744M-20 800C60 786 120 776 170 770M980 744C1200 746 1400 774 1620 800', 'none', s='#d9dde1', w=9) + P('M700 806C860 800 1160 800 1620 862', 'none', s='#f2f4f6', w=7, tratto='56 40')
    s += P('M110 770C150 740 240 756 330 746C440 736 560 730 640 760C668 790 640 840 590 850C500 874 420 852 330 866C240 880 130 880 100 840C88 810 92 786 110 770Z', '#7d5a3a') + P('M130 790C230 766 330 790 420 774S560 772 610 790', 'none', s='#a98057', w=9, cap='round', o=.75) + ''.join(sasso(x, y, k, c) for x, y, k, c in ((170, 850, 1.6, '#b3aca0'), (270, 830, 1.1, '#a19a8f'), (380, 850, 1.9, '#a9a298'), (500, 836, 1.3, '#bdb6aa'), (590, 826, 1.2, '#a19a8f'), (650, 852, .7, '#b8b1a5'), (80, 868, .8, '#a9a298')))
    s += P('M640 742L1000 742L1000 716L640 716Z', '#c3ccd6') + P('M640 729H1000', 'none', s='#8793a0', w=5) + ''.join(rett(x, 716, 8, 36, '#8793a0') for x in range(660, 1000, 62))
    # primo piano: prato sicuro
    s += P('M-20 930C300 880 560 870 860 868C1160 866 1380 890 1620 930L1620 1220L-20 1220Z', '#86b457') + prato(950, 1170, '#86b457', 22) + erba(0, 930, 1600, 1196, 150, '#5f9a44', ('#ffffff', '#f0c02f', '#f2a9c0'))
    s += transenna(740, 880, 1.15) + transenna(930, 884, 1.15) + nastro([(100, 952), (330, 930), (560, 908), (742, 880)]) + paletto(100, 980) + paletto(330, 958) + paletto(560, 936)
    s += segnale(1140, 896, triangolo(P('M-26 26L-4 -18L8 26Z', '#22262e') + cer(12, -6, 5, '#22262e') + cer(20, 8, 6, '#22262e') + cer(16, 22, 5, '#22262e')), 1.1, 150)
    # geologa con lo strumento di misura e tecnico, oltre il nastro ma lontano dai sassi
    trep = linea([(0, -120), (-34, 0)], '#e0ad3e', 7) + linea([(0, -120), (34, 0)], '#c8932c', 7) + linea([(0, -120), (4, 6)], '#e0ad3e', 7) + rett(-20, -152, 40, 34, '#3a78b0', 6) + rett(-30, -146, 14, 20, '#22262e', 4) + cer(-31, -136, 6, '#9fd4ea') + rett(-10, -160, 20, 9, '#22262e', 3)
    s += ombra(236, 1128, 60, 9, .3) + gr(trep, 236, 1126, 1.05) + tecnico(330, 1150, 1.08, {'sg': -.7, 'taglio': 'coda', 'cap': 'castano', 'umore': 'attento'}, bs=((-50, -196), (-70, -166), 'presa', 170, 1))
    s += tecnico(480, 1166, 1.1, {'sg': -.3, 'cap': 'grigio', 'occhiali': True}, {'pelle': PELLI[1]}, bd=TIENE_D, tra=cartellina(20, -156, 1.05, 6))
    # volontari che parlano con chi abita lì, e volontaria con la radio
    s += pickup(1130, 1040, .92, True, testo='PROTEZIONE CIVILE', carico=''.join(cono(x, -118, .8) for x in (40, 84, 122)))
    s += vol(700, 1160, 1.08, {**CASCO, 'sg': .2, 'taglio': 'coda', 'cap': 'nero', 'pelle': PELLI[2]}, {**GU, 'pelle': PELLI[2]}, bd=ORECCHIO_D, tra=radio(33, -242, .95))
    s += vol(1000, 1176, 1.1, {**CASCO, 'sg': .6, 'cap': 'castano', 'barba': 'castano', 'umore': 'parla'}, GU, bd=((54, -204), (92, -236), 'aperta', -30, -1))
    s += gente(1146, 1180, 1.02, '#e0ad3e', '#5a4a3c', 0, 'caschetto', 'rosso', -.5) + bimbo(1234, 1184, .72, '#3a78b0', '#7a4a5c', 0, 'corto', 'rosso', -.5, bs=((-38, -196), (-52, -214), 'presa', 170, 1)) + gr(cane(0, 0, .86, True, '#8a5f3c', None), 1400, 1180)
    s += gente(1520, 1186, 1.04, '#5b7f6a', '#4a5a7d', 3, 'rasato', 'grigio', -.5, {'anziano': True}, bd=((48, -184), (54, -134), 'presa', 90, -1), davanti=linea([(54, -128), (60, 0)], '#7a4a2c', 7))
    s += sacca(860, 1184, 1, '#3a78b0') + farfalla(620, 1040, '#ffffff') + farfalla(1090, 1060, '#f0c02f', 1.1) + sasso(70, 1150, 1.2) + cespuglio(60, 1060, .9, '#5c9a48', '#e04848')
    return documento(s)


def neve_su(x, y, w, h=26, sb=12, seme=0):
    """Neve sul tetto: bordo basso ondulato e, sotto, i ghiaccioli."""
    r = random.Random(int(x * 7 + y * 3 + seme))
    k = max(4, int(w / 34))
    p = (w + 2 * sb) / k
    d = f'M{n(x - sb)} {n(y)}' + ''.join(f'q{n(p / 2)} {n(r.uniform(12, 26))} {n(p)} 0' for _ in range(k))
    return P(d + f'L{n(x + w * .93 + 3)} {n(y - h)}Q{n(x + w / 2)} {n(y - h - 14)} {n(x + w * .07 - 3)} {n(y - h)}Z', '#f7fbff') + P(d, 'none', s='#c3d6e8', w=4, cap='round') + ''.join(poli([(q - 4, y + 9), (q + 4, y + 9), (q, y + 9 + lu)], '#bfe0f2') for q, lu in [(x + w * r.uniform(.04, .96), r.uniform(14, 34)) for _ in range(k)])


def neve():
    inizia(102)
    s = cielo('#a9bfd6', '#d3e0ec', '#eef4f9')
    for x, y, k, c in ((90, 120, 2, '#dfe8f1'), (430, 80, 1.8, '#cfdbe8'), (800, 130, 1.5, '#e6eef5'), (1160, 70, 2.1, '#d5e0eb'), (1440, 110, 1.3, '#f4f8fb')):
        s += nuvola(x, y, k, c)
    for pt, c, o, v in (([(-40, 420), (90, 190), (150, 250), (210, 215), (400, 420)], '#9fb4ca', '#b7c8da', [(90, 190), (54, 254), (82, 240), (100, 262), (150, 250)]), ([(250, 430), (440, 158), (500, 232), (560, 205), (760, 430)], '#8ca4bd', '#a6bacf', [(440, 158), (396, 222), (424, 212), (446, 240), (470, 214), (486, 216)]), ([(620, 430), (760, 236), (860, 300), (1010, 430)], '#93aac2', '#aabdd1', [(760, 236), (730, 278), (756, 268), (780, 290), (796, 260)]), ([(880, 430), (1080, 176), (1140, 244), (1230, 290), (1330, 430)], '#94abc3', '#adc0d4', [(1080, 176), (1034, 234), (1062, 226), (1086, 252), (1108, 222), (1122, 224)]), ([(1180, 430), (1400, 196), (1480, 262), (1540, 228), (1680, 430)], '#a1b6cb', '#b8c9da', [(1400, 196), (1352, 248), (1384, 240), (1404, 268), (1436, 228)])):
        q = max(range(len(pt)), key=lambda i: -pt[i][1])
        s += poli(pt, c) + poli(pt[:q + 1] + [(pt[q][0] + 30, 430)], o) + poli(v, '#f7fbff')
    s += monti(440, 130, '#e4edf5', 160, 12) + uccelli([(660, 190, 1), (704, 172, .8), (1290, 180, .9)])
    for x in range(-10, 1640, 66):
        y = 452 + (x * 13 % 22)
        s += pino(x, y, .5, '#5d8a78') + ''.join(ell(x + a, y + b, q, 6, '#f7fbff') for a, b, q in ((-23, -106, 20), (23, -107, 20), (0, -116, 27)))
    case = ((16, 690, 220, 3, '#e9c08f', '#a94f35', '#3f6f86'), (250, 684, 180, 2, '#dfa48a', '#a94f35', '#4c7a55'), (1120, 684, 200, 2, '#efe0bd', '#a94f35', '#7a4a3a'), (1350, 690, 240, 3, '#d9b48c', '#a94f35', '#3f6f86'))
    for x, y, w, p, c, tc, pe in case:
        s += casa(x, y, w, p, c, tc, pe, .7, fiori=False) + neve_su(x, y - p * 78 - 14, w, 50) + rett(x + w * .68 - 6, y - p * 78 - 14 - 78, 34, 9, '#f7fbff', 4) + ''.join(cer(x + w * .68 + 11 + k * 11, y - p * 78 - 102 - k * 24, 9 + k * 5, '#f2f5f8', o=.8 - k * .14) for k in range(4))
    s += chiesa(700, 660, 1.35) + P('M588 502L700 420L812 502L796 506L700 440L606 506Z', '#f7fbff') + P('M790 380L831 304L872 380Z', '#f7fbff')
    # piazza innevata, strada già pulita
    s += P('M-20 680C400 656 1200 656 1620 680L1620 1220L-20 1220Z', sfuma([(0, '#e3ecf5'), (1, '#f8fbfe')]))
    for _ in range(70):
        x, y = R.uniform(0, 1600), R.uniform(700, 1190)
        s += P(f'M{n(x)} {n(y)}q{n(R.uniform(20, 50))} {n(R.uniform(-12, -5))} {n(R.uniform(60, 110))} 0', 'none', s=R.choice(['#c9d9e8', '#d7e3ee', '#bccfe0']), w=3, cap='round', o=.8)
    s += P('M-20 760C400 736 1200 736 1620 760L1620 880C1200 850 400 850 -20 880Z', '#7f8a98') + P('M-20 818C400 792 1200 792 1620 818', 'none', s='#f2f4f6', w=7, tratto='60 44') + P('M-20 760C400 736 1200 736 1620 760', 'none', s='#ffffff', w=18) + P('M-20 884C400 854 1200 854 1620 884', 'none', s='#ffffff', w=26) + P('M-20 896C400 866 1200 866 1620 896', 'none', s='#c3d4e4', w=5) + ''.join(ell(R.uniform(0, 1600), R.uniform(770, 850), R.uniform(3, 9), 2.4, '#dfe7ee', o=.9) for _ in range(70))
    s += lampione(480, 740, 1.1, True) + ell(521, 544, 20, 6, '#f7fbff') + lampione(1040, 740, 1.1, True) + ell(1081, 544, 20, 6, '#f7fbff')
    # spazzaneve giallo del Comune
    cam = gr(autobotte(0, 0, .74, c='#e6a21f', fascia='#f3f5f8', acceso=False) + gr(lampeggiante(470, -238, 84, '#f08a24', False), 0, 0, .74), 300, 842) + P('M788 842L770 736Q812 742 838 788Q846 820 836 846Z', '#d3402f') + P('M788 842L770 736Q786 740 800 752L812 844Z', '#e9695c') + linea([(760, 800), (786, 800)], '#39414d', 9) + ''.join(cer(x, y, r, '#ffffff') for x, y, r in ((862, 836, 20), (890, 822, 16), (880, 794, 13), (914, 840, 18), (908, 790, 9), (936, 812, 10), (852, 804, 12)))
    s += cam + ell(460, 668, 130, 9, '#f7fbff') + segnale(1220, 744, triangolo(rett(-4, -16, 8, 26, '#22262e', 3) + cer(0, 19, 5, '#22262e'), 38), .95, 130)
    # marciapiede davanti: volontari con pala e sale
    s += P('M330 1010C560 980 1040 980 1290 1010L1400 1220H200Z', '#aeb9c4') + P(''.join(f'M{330 - k * 32} {1010 + k * 52}C{560 - k * 20} {982 + k * 50} {1040 + k * 20} {982 + k * 50} {1290 + k * 27} {1010 + k * 52}' for k in range(1, 4)), 'none', s='#94a1ae', w=3) + P('M520 992L450 1220M700 986L676 1220M900 986L930 1220M1100 992L1170 1220', 'none', s='#94a1ae', w=3) + ''.join(ell(R.uniform(330, 1260), R.uniform(1020, 1190), R.uniform(2, 5), 2, '#ffffff') for _ in range(90)) + P('M330 1010L200 1220M1290 1010L1400 1220', 'none', s='#ffffff', w=24, cap='round')
    s += ''.join(cer(R.uniform(0, 1600), R.uniform(0, 1190), R.uniform(2.5, 6.5), '#ffffff', o=.95) for _ in range(260))
    inv = {'copri': 'cuffia', 'copri_c': BLU}
    s += vol(440, 1130, 1.08, {**inv, 'sg': .4, 'cap': 'castano', 'barba': 'castano'}, GU, bs=((-44, -186), (-8, -168), 'presa', 30, -1), bd=((54, -164), (37, -114), 'presa', 130, -1), tra=linea([(-26, -186), (92, -52)], '#a4703f', 9) + P('M80 -62L112 -86L146 -46Q140 -20 112 -26Z', '#3a78b0') + P('M104 -74L140 -50Q134 -62 126 -78Q112 -92 104 -74Z', '#ffffff'))
    s += vol(640, 1120, 1.06, {**inv, 'sg': .5, 'taglio': 'coda', 'cap': 'biondo'}, GU, bs=((-46, -182), (-34, -138), 'presa', 60, -1), bd=((54, -196), (92, -176), 'aperta', 20, -1), tra=rett(-62, -140, 52, 52, '#3a78b0', 6) + ell(-36, -140, 26, 7, '#ffffff') + scritta('SALE', -36, -106, 17, '#ffffff'), davanti=''.join(cer(R.uniform(96, 150), R.uniform(-170, -20), 2.8, '#8fa9bd') for _ in range(22)))
    # signora con le scarpe da neve accompagnata, bambini e pupazzo
    s += gente(930, 1150, 1.04, '#8a4f6a', '#5a4a5c', 0, 'caschetto', 'bianco', .2, {'anziano': True, 'occhiali': True, 'copri': 'cuffia', 'copri_c': '#e0ad3e'}, {'guanti': '#e0ad3e', 'scarpe': '#7a4a2c'}, bd=((48, -188), (66, -160), 'presa', 10, -1), tra=P('M-24 -240Q0 -222 24 -240L22 -226Q0 -208 -22 -226Z', '#e0ad3e') + rett(8, -228, 15, 50, '#e0ad3e', 4))
    s += vol(1050, 1150, 1.08, {**inv, 'sg': -.5, 'cap': 'nero', 'pelle': PELLI[3], 'umore': 'parla'}, {**GU, 'pelle': PELLI[3]}, bs=((-46, -188), (-58, -158), 'presa', 170, 1), bd=((46, -184), (50, -138), 'presa', 90, -1), davanti=sportina(52, -52, .95, '#4e8f57'))
    s += ombra(1480, 1140, 90, 13, .28) + cer(1480, 1080, 64, '#d9e6f1') + cer(1476, 1076, 60, '#ffffff') + cer(1480, 980, 46, '#d9e6f1') + cer(1477, 977, 43, '#ffffff') + cer(1480, 905, 33, '#d9e6f1') + cer(1478, 903, 31, '#ffffff') + cer(1467, 898, 4, '#22262e') + cer(1489, 898, 4, '#22262e') + P('M1478 906l-34 8l34 4Z', '#ee8a2a') + P('M1464 918q14 10 28 0', 'none', s='#22262e', w=3, cap='round') + ''.join(cer(1478, y, 4.5, '#22262e') for y in (962, 982, 1060)) + rett(1448, 934, 62, 14, '#3a78b0', 7) + rett(1492, 940, 15, 50, '#3a78b0', 5) + rett(1450, 870, 58, 12, '#22262e', 4) + rett(1460, 836, 38, 38, '#22262e', 4) + rett(1460, 860, 38, 8, '#d3402f') + linea([(1436, 980), (1388, 940)], '#6a4a30', 6) + linea([(1402, 952), (1396, 930)], '#6a4a30', 5) + linea([(1522, 980), (1566, 950)], '#6a4a30', 6)
    s += bimbo(1330, 1160, .76, '#d3402f', '#33476b', 0, 'lungo', 'biondo', .5, {'copri': 'cuffia', 'copri_c': '#3a78b0'}, {'guanti': '#3a78b0'}, bd=((48, -204), (74, -232), 'aperta', -40, -1))
    s += gr(rett(-70, -24, 140, 11, '#a4703f', 4) + P('M-76 -2H62Q86 -2 88 -24', 'none', s='#7a4a2c', w=7, cap='round') + linea([(-46, -14), (-46, -2)], '#7a4a2c', 6) + linea([(40, -14), (40, -2)], '#7a4a2c', 6) + P('M84 -20q40 10 30 30', 'none', s='#d3402f', w=4), 240, 1150, 1.15)
    s += bimbo(240, 1126, .7, '#4e8f57', '#7a4a5c', 2, 'ricci', 'nero', .4, {'copri': 'cuffia', 'copri_c': '#d3402f'}, {'guanti': '#d3402f'}, anca=(0, -18), collo=(0, -106), gs=((30, -52), (46, -14), 0, 1), gd=((40, -46), (62, -10), 0, 1), bs=((-44, -84), (-60, -126), 'aperta', -100, 1), bd=((38, -70), (48, -50), 'piatta', 20, -1), ombrina=False)
    # zona sotto i tetti chiusa per i lastroni, cassetta del sale, impronte
    s += nastro([(1120, 726), (1220, 734), (1330, 730)], 8) + paletto(1116, 760, 64) + paletto(1332, 764, 64) + ombra(90, 980, 76, 9, .28) + rett(20, 912, 140, 66, '#e0ad3e', 6) + P('M12 914L30 884H150L168 914Z', '#c8932c') + P('M28 886Q90 862 152 886Q150 896 90 892Q34 898 28 886Z', '#ffffff') + scritta('SALE', 90, 958, 30, '#5a3f10')
    s += ''.join(ell(x, y, 9, 4.6, '#b9cbdc', t=f'rotate(-20 {x} {y})') for x, y in ((190, 926), (216, 912), (244, 918), (270, 902), (300, 908), (1180, 950), (1206, 936), (1234, 942), (1260, 926))) + piccione(1216, 1186, .95, flip=True) + gr(piccione(0, 0, .8), 1190, 926)
    return documento(s)


def vento():
    inizia(103)
    s = cielo('#7f9fb8', '#b9cdd6', '#dfe6dd')
    for x, y, k, c in ((70, 120, 1.7, '#c9d5dd'), (420, 90, 2.1, '#dce5ea'), (840, 130, 1.8, '#c4d1da'), (1220, 80, 2, '#e1e9ed'), (1500, 160, 1.5, '#ccd8df')):
        s += nuvola(x, y, k, c) + P(f'M{x + 100 * k} {y - 20 * k}q60 -10 110 2M{x + 104 * k} {y - 4 * k}q40 -6 80 4', 'none', s=c, w=7, cap='round', o=.8)
    def folata(x, y, l, k=1):
        return P(f'M{x} {y}C{x + l * .4} {y - 26 * k} {x + l * .6} {y + 24 * k} {x + l} {y - 4}c{34 * k} {-16 * k} {28 * k} {-50 * k} 0 {-46 * k}c{-20 * k} {2 * k} {-18 * k} {26 * k} 0 {24 * k}', 'none', s='#ffffff', w=6, cap='round', o=.75)
    s += monti(430, 120, '#8fa9a0', 180, 22) + monti(470, 80, '#7f9f78', 130, 5)
    s += casa(20, 700, 230, 3, '#e9c08f', '#b9573a', '#3f6f86', 0, 3) + casa(262, 694, 200, 2, '#efe0bd', '#a94f35', '#4c7a55', .2, 2) + casa(1180, 694, 190, 3, '#dfa48a', '#a94f35', '#7a4a3a', .2, 2) + casa(1380, 700, 220, 2, '#e8d0a8', '#b3553a', '#3f6f86', 0, 3)
    # tegola che vola, antenna storta, panni sul filo
    s += gr(rett(-15, -6, 30, 12, '#c0603f', 3), 300, 440, 1, 25) + gr(rett(-15, -6, 30, 12, '#a94f35', 3), 350, 410, 1, -35) + P('M340 486l16 -70M330 434l44 12M334 450l36 10', 'none', s='#5b6b7c', w=4, cap='round')
    # bar con le persone al riparo
    s += ombra(840, 706, 330, 14, .3) + rett(560, 420, 560, 280, sfuma([(0, '#f2dfb6'), (1, '#e0c48e')])) + rett(560, 676, 560, 24, '#a07a4f') + tetto(540, 424, 600, 66, '#9c4a36', 12)
    s += rett(872, 438, 232, 48, '#1f4b66', 6) + scritta('BAR CENTRALE', 988, 472, 28, '#fff4d2')
    dent = rett(560, 480, 560, 220, '#ffe9ae') + rett(560, 560, 560, 10, '#c99b5c') + ''.join(bott for bott in [rett(600 + k * 26, 528, 12, 32, R.choice(['#4e8f57', '#c8443c', '#3a78b0', '#e0ad3e']), 4) for k in range(18)])
    dent += bimbo(950, 764, .6, '#e0ad3e', pelle=0, taglio='coda', cap='castano', sg=-.3, bs=((-40, -214), (-46, -250), 'aperta', -95, 1), ombrina=False) + gente(1040, 800, .74, '#3a78b0', pelle=2, taglio='lungo', cap='nero', sg=-.4, ombrina=False)
    for x, w in ((584, 210), (900, 200)):
        s += rett(x - 9, 512, w + 18, 150, '#7a4a2c', 4) + ritaglio(x, 521, w, 132, dent) + P(f'M{x + w / 2} 521v132', 'none', s='#7a4a2c', w=7) + P(f'M{x + 16} 600l24 -62M{x + 40} 612l30 -80', 'none', s='#fff', w=6, cap='round', o=.5)
    s += porta(812, 700, 70, 176, '#2f5d72') + rett(824, 540, 46, 60, '#bfe0f2', 3)
    # albero inclinato, dentro un'area chiusa
    s += P('M-20 690C400 672 1200 672 1620 690L1620 1220L-20 1220Z', '#9aa4ae') + P('M-20 690C400 672 1200 672 1620 690L1620 716C1200 698 400 698 -20 716Z', '#c3cad1')
    for r in range(9):
        y = 730 + r * (30 + r * 4)
        p = 90 + r * 15
        s += ''.join(rett(k * p + (r % 2) * p / 2, y, p - 7, 22 + r * 5, R.choice(['#8d98a4', '#a7b0b9', '#b3bbc3']), 4, o=.7) for k in range(-1, int(1600 / p) + 2) if R.random() < .5)
    s += P('M330 820C420 786 760 786 850 820C880 850 840 886 760 894C640 908 500 906 410 894C330 884 306 846 330 820Z', '#8a6a48') + P('M338 822C430 792 750 792 842 822C780 806 420 806 338 822Z', '#6f9a4f') + P('M350 830C440 804 740 804 830 830L820 852C720 830 460 830 360 852Z', '#77a556')
    tr = P('M-26 10C-20 -90 -18 -180 -22 -290L22 -290C22 -180 26 -90 34 10Z', '#6a4a30') + P('M-26 10C-20 -90 -18 -180 -22 -290L-2 -290C-4 -180 -4 -90 0 10Z', '#85603f') + linea([(0, -210), (74, -300)], '#7a5638', 18) + linea([(-4, -240), (-70, -310)], '#7a5638', 15) + chioma(0, -400, 120, '#5b8f45', 9) + chioma(98, -350, 82, '#4f8540', 8) + chioma(-88, -360, 76, '#68a050', 8)
    s += ombra(700, 868, 200, 16, .35) + gr(tr, 590, 866, .92, 17) + P('M552 872q-34 -8 -56 6M560 862q-30 -28 -62 -22M560 880q-20 16 -44 14', 'none', s='#6a4a30', w=9, cap='round') + P('M520 866q20 -26 60 -18q30 4 44 20Z', '#5f4229')
    s += nastro([(300, 884), (450, 922), (640, 930), (820, 916), (930, 868)]) + paletto(300, 912, 84) + paletto(450, 950, 84) + paletto(640, 958, 84) + paletto(820, 944, 84) + paletto(930, 896, 84)
    # lampioni, bandiera tesa, panni, gazebo chiuso, vasi a terra al riparo
    s += lampione(1160, 760, 1.15) + bandierina(1300, 900, 330)
    s += P('M462 524Q510 516 560 522', 'none', s='#39414d', w=3) + gr(P('M0 0L46 -6L60 40L20 52Z', '#f4f6f8') + P('M4 2L44 -3', 'none', s='#3a78b0', w=6), 466, 526, .85, -18) + gr(P('M0 0L30 -4L42 34L14 42Z', '#d9607a'), 512, 520, .85, -24)
    s += folata(120, 250, 210) + folata(700, 260, 240, 1.1) + folata(1180, 320, 200) + folata(40, 770, 150, .8) + folata(1020, 380, 130, .7) + folata(1290, 790, 200, .9) + folata(960, 1010, 190, .9) + folata(60, 1040, 170, .8)
    for _ in range(95):
        x, y = R.uniform(0, 1600), R.uniform(160, 1180)
        s += gr(P('M-11 0Q0 -10 11 0Q0 8 -11 0Z', R.choice(['#8fae5a', '#d9a441', '#b9573a', '#6f9a4f', '#c9862f'])), x, y, R.uniform(.8, 1.7), R.uniform(0, 180))
    s += gr(P('M-64 0C-60 -52 60 -52 64 0Q48 -12 32 0Q16 -12 0 0Q-16 -12 -32 0Q-48 -12 -64 0Z', '#3a78b0') + P('M0 -40Q-26 -30 -32 0M0 -40Q26 -30 32 0M0 -46V-40', 'none', s='#1f4b66', w=3) + P('M0 -2V58q0 14 -13 13', 'none', s='#39414d', w=5, cap='round'), 1420, 420, .9, 58) + gr(rett(-22, -28, 44, 56, '#fffdf6', 2) + P('M-14 -16h28M-14 -6h28M-14 4h20M-14 14h26', 'none', s='#8793a0', w=3), 230, 330, 1, 24) + gr(rett(-18, -24, 36, 48, '#fffdf6', 2) + rett(-12, -17, 24, 16, '#9fd3ee') + P('M-12 8h24M-12 15h16', 'none', s='#8793a0', w=3), 1000, 250, 1, -18)
    # volontari: fanno allontanare le persone, lontano dall'albero
    s += vol(420, 1130, 1.1, {**CASCO, 'sg': -.5, 'cap': 'nero', 'pelle': PELLI[1], 'umore': 'parla'}, {**GU, 'pelle': PELLI[1]}, bs=((-52, -200), (-88, -214), 'aperta', 188, 1))
    s += gente(265, 1136, 1.06, '#d98a3a', '#33476b', 0, 'lungo', 'rosso', .4, abito={'zip': True}, bs=((-48, -190), (-60, -152), 'presa', 120, 1)) + bimbo(174, 1146, .74, '#4e8f57', '#3b4d77', 0, 'corto', 'rosso', .4, {'copri': 'cappello', 'copri_c': '#d3402f'}, bd=((40, -198), (40, -222), 'presa', 0, -1))
    s += vol(1400, 1140, 1.1, {**CASCO, 'sg': -.5, 'taglio': 'coda', 'cap': 'castano', 'umore': 'attento'}, GU, bd=ORECCHIO_D, tra=radio(33, -242, .95))
    s += gr(ombra(0, 2, 60, 8, .35) + rett(-34, -96, 68, 96, '#2f6b4a', 7) + rett(-40, -106, 80, 16, '#245a3c', 5) + P('M-14 -74h28v34h-28Z', '#8fc49f') + rett(-28, -4, 14, 10, '#22262e', 3) + rett(14, -4, 14, 10, '#22262e', 3), 1510, 1010, 1.05)
    s += ombra(1210, 1136, 120, 10, .3) + gr(P('M-40 -66H40L28 0H-28Z', '#c0603f') + P('M12 -66H40L28 0H10Z', '#994629') + rett(-46, -80, 92, 18, '#d07352', 4) + chioma(0, -124, 50, '#5c9a48', 7) + cer(-18, -140, 7, '#e04848') + cer(16, -120, 7, '#f2a9c0') + cer(-4, -104, 7, '#f0c02f'), 1150, 1108, 1, 78) + gr(P('M-22 -12L6 -20L14 10L-16 16Z', '#e0ad3e') + P('M20 6l22 -4l4 18l-22 6Z', '#9fd3ee'), 660, 1120) + cono(720, 1040, 1.2) + cono(1040, 980, 1.1)
    s += panchina(800, 1176, 190) + sacca(960, 1180, .9, '#3a78b0') + gr(cane(0, 0, .74, True, '#d9c29a', None), 92, 1186) + P('M143 1046Q100 1070 52 1130', 'none', s='#c8443c', w=4)
    return documento(s)


def calore():
    inizia(104)
    s = cielo('#58b4e8', '#bfe4f4', '#fdf0c8') + sole(1370, 150, 78) + nuvola(160, 110, .8) + nuvola(700, 70, .6) + nuvola(470, 130, .75, '#f2fafe') + nuvola(30, 275, .9, '#e8f6fd') + nuvola(1010, 285, 1, '#f2fafe') + uccelli([(300, 190, 1), (344, 172, .8), (266, 226, .8)]) + mongolfiera(930, 110, .8, '#3a78b0', '#f5d742') + mongolfiera(480, 232, .6, '#d3402f', '#f4f6f8') + aquilone(660, 210, 1)
    s += monti(420, 130, '#a9c3b4', 200, 51) + monti(450, 80, '#a5bd72', 150, 17)
    s += casa(0, 640, 190, 2, '#f2ddb0', '#c0603f', '#3f6f86') + cupola(330, 640, 1.15) + casa(470, 640, 180, 2, '#e9b48a', '#b9573a', '#4c7a55')
    # torre con l'orologio: sono le dieci del mattino
    s += rett(690, 330, 96, 310, '#ecd9b4') + rett(762, 330, 24, 310, '#cdb487') + poli([(678, 332), (738, 262), (798, 332)], '#b9573a') + cer(738, 392, 34, '#5b5247') + cer(738, 392, 29, '#fffdf6') + ''.join(cer(738 + math.cos(k * .5236) * 23, 392 + math.sin(k * .5236) * 23, 2, '#39414d') for k in range(12)) + linea([(738, 392), (738, 372)], '#39414d', 4) + linea([(738, 392), (725, 384)], '#39414d', 5) + rett(718, 450, 40, 54, '#5f86a3', 18) + porta(716, 640, 44, 80)
    # farmacia generica con il termometro
    s += rett(1180, 420, 420, 224, '#f4ead2') + tetto(1168, 424, 440, 54, '#c0603f') + rett(1210, 446, 200, 40, '#14864f', 5) + scritta('FARMACIA', 1310, 476, 29, '#ffffff') + rett(1440, 440, 62, 62, '#14864f', 7) + P('M1464 452h14v12h12v14h-12v12h-14v-12h-12v-14h12Z', '#fff') + rett(1516, 444, 72, 46, '#22262e', 6) + scritta('31°', 1552, 479, 32, '#ffd95a') + rett(1206, 504, 130, 100, '#bfe0f2', 4, s='#14864f', sw=6) + rett(1352, 504, 120, 100, '#bfe0f2', 4, s='#14864f', sw=6) + ''.join(rett(1220 + k * 24, 560, 16, 38, c, 3) for k, c in enumerate(('#ffffff', '#f2a9c0', '#9fd4a8', '#ffe28a'))) + chioma(1412, 580, 20, '#5c9a48') + porta(1500, 644, 56, 130, '#14864f')
    s += ''.join(P(f'M{1196 + k * 36} 496h36v20q-18 16 -36 0Z', '#14864f' if k % 2 else '#ffffff') for k in range(8))
    # parco: prato, viale, alberi grandi con l'ombra
    s += P('M-20 634C400 616 1200 616 1620 634L1620 1220L-20 1220Z', '#a8cf62') + prato(660, 860, '#a8cf62', 26) + P('M1080 634C1060 740 900 800 860 900C820 1010 880 1120 920 1220H1240C1180 1100 1120 1000 1160 900C1190 820 1230 740 1226 634Z', '#f0dcae') + ''.join(ell(R.uniform(900, 1160), R.uniform(720, 1190), R.uniform(3, 9), 2.4, '#d3b982', o=.9) for _ in range(60))
    s += ell(330, 960, 420, 120, '#5f9440', o=.55) + ell(1470, 1000, 200, 80, '#5f9440', o=.5)
    gr_al = P('M-30 20C-20 -120 -26 -220 -30 -330L34 -330C28 -220 26 -120 44 20Z', '#6a4a30') + P('M-30 20C-20 -120 -26 -220 -30 -330L-2 -330C-4 -220 -2 -120 6 20Z', '#85603f') + linea([(0, -250), (-110, -340)], '#7a5638', 20) + linea([(4, -270), (120, -350)], '#7a5638', 20)
    s += gr(gr_al, 250, 830) + chioma(250, 420, 130, '#4f8f3f', 9) + chioma(120, 480, 104, '#5da04a', 8) + chioma(390, 476, 108, '#57983f', 8) + chioma(260, 520, 110, '#64a94e', 8)
    s += ''.join(ell(R.uniform(60, 560), R.uniform(900, 1020), R.uniform(8, 20), R.uniform(3, 6), '#c8e487', o=.7) for _ in range(20))
    s += fontana(1010, 760, .82) + P('M930 690q-10 -6 -14 4M1090 700q10 -6 14 4', 'none', s='#c9ecfb', w=4)
    s += albero(1530, 760, .9, '#5da04a', 150)
    # gazebo dei volontari con l'acqua, all'ombra
    s += gazebo(560, 830, 290, 340, '#3f74b5', 'ACQUA FRESCA')
    s += vol(640, 800, .82, {'copri': 'cappello', 'copri_c': BLU, 'sg': .2, 'taglio': 'coda', 'cap': 'nero', 'pelle': PELLI[1]}, {'pelle': PELLI[1], 'manica': 'corta', 'solobusto': False}, bd=((46, -190), (58, -160), 'presa', 30, -1)) + vol(770, 800, .82, {'copri': 'cappello', 'copri_c': BLU, 'sg': -.2, 'cap': 'castano'}, {'manica': 'corta'}, bs=((-46, -190), (-56, -156), 'presa', 150, 1))
    s += rett(566, 716, 280, 24, '#f4f6f8', 4) + rett(566, 736, 280, 90, '#e0e7ee', 3) + P(''.join(f'M{590 + k * 42} 742q-8 40 0 82' for k in range(7)), 'none', s='#c3ccd6', w=3) + ''.join(bottiglia(590 + k * 30, 718, .4, c) for k, c in enumerate(('#3a78b0', '#3a78b0', '#14864f'))) + gr(rett(-34, -46, 68, 46, '#d3402f', 7) + rett(-34, -50, 68, 12, '#f4f6f8', 4) + P('M-20 -26h40', 'none', s='#fff', w=5), 800, 718)
    # anziani sulla panchina all'ombra, con cappello e ventaglio
    s += gr(panchina(0, 0, 250), 130, 1010, 1.15)
    sed = {'anca': (0, -72), 'collo': (0, -164), 'gs': ((-14, -66), (-14, -12), 0, -1), 'gd': ((16, -66), (16, -12), 0, 1), 'ombrina': False}
    s += gente(205, 1016, 1.1, '#f2f4f6', '#8fa3b6', 0, 'corto', 'bianco', .3, {'anziano': True, 'copri': 'paglia', 'copri_c': '#3a78b0'}, {'manica': 'corta'}, **sed, bs=((-44, -118), (-26, -84), 'piatta', 60, -1), bd=((44, -124), (30, -154), 'presa', -120, -1), tra=gr(rett(-9, -26, 18, 28, '#a9d9f2', 3) + rett(-9, -12, 18, 14, '#6fb6e0', 3), 24, -152))
    s += gente(340, 1016, 1.1, '#f4d9a0', '#f4d9a0', 1, 'caschetto', 'grigio', -.3, {'anziano': True, 'occhiali': True, 'copri': 'paglia', 'copri_c': '#d9607a'}, {'manica': 'corta', 'gonna': '#e9b8c6'}, **sed, bs=((-44, -118), (-24, -86), 'piatta', 40, -1), bd=((46, -128), (52, -166), 'presa', -80, -1), tra=P('M52 -170L22 -214Q52 -238 84 -212Z', '#d9607a') + P('M52 -170L34 -222M52 -170L52 -230M52 -170L70 -222', 'none', s='#fff', w=2.4))
    s += gatto(70, 1040, 1, '#d98a4a') + gr(cane(0, 0, 1.0, pett=None, c='#a9713f'), 500, 1060) + ombra(590, 1064, 40, 6, .3) + P('M552 1040H628L618 1066H562Z', '#3a78b0') + ell(590, 1040, 38, 9, '#9fd6f0')
    # cappelli chiari, borraccia, frutta
    s += gente(1010, 1150, 1.1, '#ffffff', '#c9b48a', 0, 'lungo', 'castano', -.3, {'copri': 'paglia', 'copri_c': '#4e8f57'}, {'manica': 'corta', 'gonna': '#f4ead2', 'zip': False}, bd=((46, -190), (56, -150), 'presa', 80, -1)) + bimbo(1130, 1160, .8, '#fff3b0', '#f4f6f8', 0, 'coda', 'castano', -.3, {'copri': 'paglia', 'copri_c': '#3a78b0'}, {'manica': 'corta'}, bs=((-44, -190), (-60, -170), 'presa', 180, 1), bd=((40, -196), (20, -228), 'presa', -120, -1), tra=gr(rett(-9, -34, 18, 38, '#3a78b0', 5) + rett(-6, -42, 12, 9, '#22262e', 2), 16, -232, 1, -30))
    s += tavolo(1310, 1130, 250, 110, '#b98354', 13) + ell(1390, 1014, 62, 12, '#ffffff') + P('M1334 1010A56 50 0 0 1 1446 1010Z', '#3f8f4a') + P('M1342 1010A48 42 0 0 1 1438 1010Z', '#f4f7df') + P('M1347 1010A43 38 0 0 1 1433 1010Z', '#e8505b') + ''.join(ell(x, y, 2.6, 4, '#22262e') for x, y in ((1370, 996), (1390, 986), (1410, 998), (1390, 1003))) + ''.join(cer(x, y, 15, c) for x, y, c in ((1480, 1004, '#f0a13a'), (1508, 1005, '#d3402f'), (1494, 984, '#f5d742'))) + gr(rett(-13, -44, 26, 44, '#dff1fb', 4) + rett(-13, -28, 26, 28, '#f5d742', 4) + linea([(4, -40), (12, -62)], '#d3402f', 3), 1536, 1018)
    s += bimbo(1440, 1186, .8, '#9fd3ee', '#e0ad3e', 2, 'ricci', 'nero', -.2, {'copri': 'cappello', 'copri_c': '#ffffff'}, {'manica': 'corta'}, bd=((48, -188), (70, -216), 'presa', -60, -1), bs=SALUTA_S, davanti=P('M50 -236L92 -250L96 -214Z', '#e8505b') + P('M93 -251L97 -213', 'none', s='#3f8f4a', w=7) + cer(78, -236, 2.4, '#22262e') + cer(82, -226, 2.4, '#22262e'))
    s += erba(0, 1060, 860, 1196, 60, '#6ba548', ('#ffffff', '#f2a9c0', '#f0c02f')) + erba(1240, 1140, 1600, 1196, 16, '#6ba548', ('#ffffff',)) + gr(ombra(0, 0, 90, 8, .25) + P('M-90 0L-60 -46H80L96 0Z', '#d3402f') + P('M-70 -30H88M-80 -14H92M-30 -46L-42 0M10 -46L8 0M48 -46L56 0', 'none', s='#fff', w=5), 700, 1176) + farfalla(440, 880, '#ffffff', 1.1) + farfalla(1260, 900, '#f0c02f', 1.1) + cespuglio(780, 1030, .9, '#64a94e', '#e04848') + piccione(1230, 1010, 1)
    return documento(s)


def alone(x, y, a, b, c='#ffe59a', o=.8):
    """Chiarore di una luce nel buio."""
    return ell(x, y, a, b, sfuma([(0, (c, o)), (1, (c, 0))], raggio=True))


def blackout():
    inizia(105)
    s = rett(0, 0, 1600, 800, sfuma([(0, '#33426b'), (1, '#4c5a86')])) + ''.join(rett(x, 0, 34, 740, '#3d4c78', o=.55) for x in range(20, 1600, 116)) + rett(0, 736, 1600, 30, '#26335a') + rett(0, 0, 1600, 26, '#26335a')
    s += pavimento(766, '#7d5c48', 8)
    # finestra: la via è al buio, il cielo è pieno di stelle
    fuori = rett(540, 120, 560, 420, sfuma([(0, '#0f1a3c'), (1, '#2b3f70')])) + ''
    fuori += ''.join(P(f'M{n(x)} {n(y - r * 2)}L{n(x + r * .6)} {n(y - r * .6)}L{n(x + r * 2)} {n(y)}L{n(x + r * .6)} {n(y + r * .6)}L{n(x)} {n(y + r * 2)}L{n(x - r * .6)} {n(y + r * .6)}L{n(x - r * 2)} {n(y)}L{n(x - r * .6)} {n(y - r * .6)}Z', '#fff6cf') for x, y, r in [(R.uniform(550, 1090), R.uniform(130, 300), R.uniform(2, 5.5)) for _ in range(46)])
    fuori += cer(980, 210, 66, '#1c2b5c') + cer(980, 210, 48, '#fffbe6') + cer(996, 226, 9, '#e6ddb6') + cer(962, 196, 6, '#e6ddb6') + cer(972, 232, 5, '#e6ddb6') + cer(1000, 190, 5, '#e6ddb6')
    fuori += P('M540 400Q680 350 820 392T1100 372V540H540Z', '#1c2b52')
    for x, w, h, c in ((548, 92, 96, '#324673'), (644, 74, 128, '#3b5080'), (722, 96, 84, '#2e4270'), (822, 70, 116, '#3a4e7c'), (996, 96, 104, '#324673')):
        fuori += rett(x, 478 - h, w, h, c) + poli([(x - 8, 478 - h), (x + w / 2, 478 - h - 30), (x + w + 8, 478 - h)], '#22315a') + ''.join(rett(x + 12 + i * 30, 478 - h + 16 + j * 38, 16, 22, '#16213f') for i in range(int((w - 14) / 30) + 0) for j in range(int((h - 20) / 38)))
    fuori += rett(540, 476, 560, 70, '#1a2646') + pickup(900, 528, .46, True, testo='PROTEZIONE CIVILE') + vol(850, 532, .36, {**CASCO, 'sg': -.4}, GU, bs=((-50, -190), (-86, -176), 'presa', 180, 1), tra=torcia(-92, -174, 1, 180, '#22262e', False)) + poli([(815, 468), (700, 440), (690, 520)], '#ffe59a', o=.45)
    s += rett(524, 104, 592, 452, '#c9b394', 6) + ritaglio(540, 120, 560, 420, fuori) + rett(812, 120, 14, 420, '#c9b394') + rett(540, 300, 560, 11, '#c9b394') + rett(508, 548, 624, 24, '#dcc8aa', 5)
    s += P('M470 86H560C556 240 548 400 486 600H440C470 420 474 240 470 86Z', '#9c4a5c') + P('M500 86C502 260 498 430 462 600M536 86C534 250 528 400 486 560', 'none', s='#7f3a4a', w=7) + P('M1170 86H1080C1084 240 1092 400 1154 600H1200C1170 420 1166 240 1170 86Z', '#9c4a5c') + P('M1140 86C1138 260 1142 430 1178 600M1104 86C1106 250 1112 400 1154 560', 'none', s='#7f3a4a', w=7) + rett(430, 72, 780, 16, '#7a5b3c', 8) + cer(430, 80, 13, '#a87c48') + cer(1210, 80, 13, '#a87c48')
    s += pianta(620, 548, .62, '#c0603f', '#3f7a52') + gatto(1010, 550, .72, '#c98a4a')
    # parete sinistra: ombra del coniglio fatta con le mani e la torcia, libreria
    s += alone(226, 250, 200, 190, '#ffe9a6', .95) + cer(226, 250, 128, '#f6dfa0', o=.6) + P('M196 340C150 332 146 276 178 256C170 236 172 222 180 212C150 176 150 130 170 120C192 122 204 170 206 204C212 166 232 120 252 128C264 150 246 194 226 212C244 222 250 244 240 260C274 276 282 318 262 342Z', '#4c4a5c')
    s += libreria(20, 740, 300, 300, 3, '#8a6040') + quadro(360, 250, 84, 104, gr(rett(0, 0, 84, 104, '#8fb5cf') + P('M0 70L30 40L54 66L70 52L84 66V104H0Z', '#4e7f57') + cer(60, 24, 10, '#f6dc7a'), 360, 250)) + quadro(364, 400, 78, 78, gr(rett(0, 0, 78, 78, '#e9e2d2') + cer(39, 40, 22, '#d98a8f') + cer(39, 40, 9, '#f6dc7a'), 364, 400))
    # lampada spenta al soffitto, orologio a pile, calendario, interruttore
    s += linea([(800, 26), (800, 50)], '#7a5b3c', 5) + P('M764 68Q770 46 800 46T836 68Z', '#8e97ad') + rett(764, 66, 72, 7, '#6f7994', 3)
    s += ombra(1326, 196, 54, 10, .2) + cer(1320, 150, 58, '#8a5f3c') + cer(1320, 150, 48, '#f4efe0') + ''.join(cer(1320 + math.cos(k * .5236) * 38, 150 + math.sin(k * .5236) * 38, 3, '#39414d') for k in range(12)) + linea([(1320, 150), (1320, 118)], '#39414d', 5) + linea([(1320, 150), (1296, 136)], '#39414d', 6) + cer(1320, 150, 5, '#c4242b')
    s += rett(1430, 76, 124, 160, '#f4efe0', 4) + rett(1430, 76, 124, 42, '#c4242b', 4) + scritta('GENNAIO', 1492, 106, 24, '#ffffff') + ''.join(rett(1442 + i * 21, 130 + j * 24, 14, 15, '#c9cfda' if (i + j) % 5 else '#f0c02f', 2) for i in range(5) for j in range(4))
    # frigorifero chiuso con i disegni, mobile con la cassetta
    s += ombra(1450, 772, 110, 12, .4) + rett(1350, 290, 200, 478, '#aeb9cf', 14) + rett(1508, 290, 42, 478, '#8f9cb8', 14) + rett(1350, 440, 200, 7, '#7c89a6') + rett(1370, 380, 10, 46, '#6c7893', 4) + rett(1370, 466, 10, 90, '#6c7893', 4)
    s += gr(rett(-38, -30, 76, 60, '#fffdf6', 2) + P('M-26 16L0 -12L26 16Z', '#c4242b') + rett(-16, 6, 32, 18, '#f0c02f') + cer(26, -18, 7, '#f0c02f'), 1450, 366, 1, -5) + gr(rett(-44, -36, 88, 72, '#fffdf6', 2) + scritta('112', 0, 12, 42, '#c4242b'), 1450, 520, 1, 4) + ''.join(cer(x, y, 6, c) for x, y, c in ((1450, 334, '#4e8f57'), (1450, 484, '#3a78b0'), (1420, 620, '#d98a3a'))) + gr(rett(-30, -36, 60, 72, '#dff0e0', 2) + P('M-18 -20h36M-18 -6h28M-18 8h34M-18 22h20', 'none', s='#5b6b7c', w=4), 1446, 650, 1, -3)
    s += ombra(1240, 772, 100, 10, .35) + rett(1160, 640, 160, 128, '#8a6040', 5) + rett(1150, 628, 180, 16, '#a4784f', 4) + rett(1172, 654, 64, 102, '#a4784f', 4) + rett(1244, 654, 64, 102, '#a4784f', 4) + cer(1226, 706, 5, '#f0c02f') + cer(1254, 706, 5, '#f0c02f') + cassetta_ps(1216, 628, .62) + bottiglia(1284, 628, .5, '#3a78b0') + bottiglia(1308, 628, .5, '#3a78b0')
    s += P('M394 806L408 806L354 250A128 128 0 0 1 98 250Z', '#ffeaa6', o=.22)
    # divano con nonna e bambino, tappeto, lanterna e radio sul tavolino
    s += ell(800, 1060, 560, 126, '#a0405a') + ell(800, 1056, 520, 110, '#c56b7c') + ell(800, 1054, 430, 86, '#a0405a') + ell(800, 1052, 400, 76, '#e3b7a0')
    s += alone(800, 850, 520, 330, '#ffdf8a', .75)
    s += ombra(250, 1000, 250, 16, .4) + rett(20, 700, 470, 190, '#4b7a94', 32) + rett(40, 716, 210, 150, '#5d90ab', 22) + rett(258, 716, 210, 150, '#5d90ab', 22) + rett(30, 870, 450, 100, '#4b7a94', 16) + rett(52, 850, 202, 48, '#6da2bd', 14) + rett(258, 850, 202, 48, '#6da2bd', 14) + rett(0, 780, 62, 200, '#3f6a82', 24) + rett(452, 780, 62, 200, '#3f6a82', 24) + rett(40, 966, 22, 34, '#5b3f2a') + rett(440, 966, 22, 34, '#5b3f2a')
    sed = {'anca': (0, -96), 'collo': (0, -188), 'gs': ((-16, -66), (-16, -12), 0, -1), 'gd': ((18, -66), (18, -12), 0, 1), 'ombrina': False}
    s += gente(150, 1000, 1.12, '#8f5f8c', '#5a4a5c', 0, 'caschetto', 'bianco', .3, {'anziano': True, 'occhiali': True}, **sed, bs=((-44, -140), (-24, -108), 'piatta', 60, -1), bd=((48, -146), (70, -118), 'aperta', 20, -1))
    s += gr(P('M-9 -40C-20 -60 -16 -84 -8 -84C0 -82 0 -60 -1 -44C2 -60 8 -82 15 -80C22 -74 14 -54 7 -42Z', '#e9dcc8') + cer(0, -34, 13, '#f4ead8') + ell(0, -11, 16, 15, '#e9dcc8') + cer(-5, -36, 2, '#22262e') + cer(5, -36, 2, '#22262e') + cer(0, -31, 2, '#d9607a'), 372, 708, .8)
    s += bimbo(330, 992, .82, '#4e8f57', '#33476b', 0, 'corto', 'castano', -.5, **{**sed, 'anca': (0, -128), 'collo': (0, -214), 'gs': ((-14, -84), (-14, -28), 0, -1), 'gd': ((16, -84), (16, -28), 0, 1)}, bs=((-46, -176), (-66, -226), 'aperta', -110, 1), bd=((52, -170), (80, -196), 'presa', -40, -1), tra=torcia(82, -208, .5, -107, '#d3402f', True))
    s += ombra(800, 1076, 170, 14, .35) + tavolo(620, 1074, 360, 128, '#a4784f', 16)
    s += alone(800, 890, 190, 150, '#fff3b0', .95) + rett(770, 926, 60, 20, '#3a4a42', 5) + rett(776, 864, 48, 64, '#fff6c4', 8) + rett(786, 872, 28, 48, '#ffffff', 8) + P('M768 866Q800 836 832 866Z', '#4e8f57') + P('M778 850Q800 806 822 850', 'none', s='#39414d', w=5) + linea([(776, 866), (776, 928)], '#39414d', 4) + linea([(824, 866), (824, 928)], '#39414d', 4)
    s += rett(648, 890, 96, 56, '#d3402f', 8) + rett(648, 890, 96, 14, '#e9695c', 7) + cer(674, 924, 16, '#39414d') + ''.join(cer(674 + a, 924 + b, 2, '#aeb9cf') for a in (-7, 0, 7) for b in (-7, 0, 7)) + rett(698, 910, 38, 11, '#ffe59a', 2) + cer(708, 934, 6, '#f4efe0') + cer(728, 934, 6, '#f4efe0') + linea([(654, 890), (626, 830)], '#c3ccd6', 4) + linea([(744, 918), (762, 918), (762, 936)], '#c3ccd6', 5) + cer(762, 938, 6, '#22262e')
    s += ''.join(gr(rett(-12, -5, 24, 10, c, 3) + rett(12, -3, 4, 6, '#c3ccd6') + rett(-12, -5, 8, 10, '#22262e', 2), x, y, 1, a) for x, y, a, c in ((862, 938, 0, '#f0c02f'), (894, 940, 0, '#f0c02f'), (878, 926, 0, '#f0c02f'))) + rett(920, 932, 44, 14, '#22262e', 4) + cer(954, 939, 3, '#6fe08a')
    # bambina a terra con le carte, papà con la torcia, cane
    s += bimbo(560, 1150, .86, '#f0c02f', '#3a78b0', 2, 'ricci', 'nero', .5, anca=(0, -36), collo=(0, -124), gs=((-44, -26), (10, -12), 0, 1), gd=((46, -28), (-8, -10), 0, -1), bs=((-42, -84), (-26, -54), 'piatta', 50, -1), bd=((42, -88), (62, -72), 'presa', -20, -1), tra=''.join(gr(rett(-9, -14, 18, 28, '#fff', 2) + cer(0, 0, 4, c), 70 + k * 11, -88 + k * 3, 1, -18 + k * 18) for k, c in enumerate(('#c4242b', '#3a78b0', '#4e8f57'))), ombrina=False)
    s += ''.join(gr(rett(-17, -11, 34, 22, c, 3) + rett(-13, -7, 26, 14, '#fff', 2) + cer(0, 0, 4, c), x, y, 1, a) for x, y, a, c in ((690, 1140, 10, '#c4242b'), (740, 1152, -14, '#3a78b0'), (790, 1138, 22, '#4e8f57'), (846, 1154, -6, '#c4242b'), (900, 1140, 14, '#7d6ac0')))
    s += poli([(1056, 1004), (930, 1190), (1110, 1190)], '#ffe9a6', o=.45)
    s += gente(1180, 1150, 1.24, '#3f84c4', '#4a4440', 1, 'corto', 'nero', -.4, {'barba': 'nero'}, bs=((-52, -190), (-80, -158), 'presa', 130, 1), bd=((48, -186), (52, -138), 'piatta', 92, -1), tra=torcia(-84, -146, .6, 118, '#22262e', False))
    s += gr(cane(0, 0, 1, True, '#d9b98a', None), 1440, 1130) + ombra(1560, 1150, 40, 8, .3) + P('M1520 1120H1596L1586 1152H1530Z', '#3a78b0') + ell(1558, 1120, 38, 8, '#8fc4e6')
    s += ''.join(rett(40 + k * 44, 1120 - (k % 2) * 6, 36, 36, c, 4) + rett(46 + k * 44, 1126 - (k % 2) * 6, 24, 24, chiaro(c, .25), 3) for k, c in enumerate(('#d3402f', '#f0c02f', '#3a78b0'))) + rett(64, 1080, 36, 36, '#4e8f57', 4) + rett(70, 1086, 24, 24, '#79b481', 3) + gr(P('M-50 14C-30 -18 30 -18 50 14Z', '#7d6ac0') + cer(-26, 12, 6, '#22262e') + cer(28, 12, 6, '#22262e'), 300, 1140)
    return documento(s)


def maremoto():
    inizia(106)
    s = cielo('#74bfe6', '#c6e6f2', '#f1f6e2') + sole(180, 120, 52)
    for x, y, k in ((360, 130, 1.1), (700, 90, .9), (620, 230, .7), (30, 290, .8), (1010, 130, .9), (1440, 120, 1.2), (860, 300, .6)):
        s += nuvola(x, y, k)
    s += aereo(1310, 90, .8) + mongolfiera(480, 250, .6, '#d3402f', '#f4f6f8') + aquilone(930, 190, .9)
    s += uccelli([(300, 240, 1), (344, 222, .8), (520, 190, .9), (900, 210, .9), (860, 240, .7)])
    # mare calmo all'orizzonte e spiaggia
    s += rett(0, 380, 1300, 420, sfuma([(0, '#2f7fae'), (1, '#6cc3da')])) + P('M0 384L70 356L150 372L230 350L320 384Z', '#8fb3b8') + P('M60 384L120 366L190 384Z', '#7ba3a5')
    for _ in range(60):
        x, y = R.uniform(0, 900), R.uniform(400, 640)
        s += P(f'M{n(x)} {n(y)}q14 -7 28 0t28 0', 'none', s=R.choice(['#9fdcea', '#d8f2f7', '#3c8ebb']), w=3, cap='round', o=.85)
    def barca(x, y, k, c, v='#ffffff'):
        return gr(P('M-60 0H60L42 26H-44Z', c) + P('M-60 0H60L57 7H-58Z', '#ffffff') + linea([(0, 0), (0, -104)], '#7a5b3c', 5) + P('M6 -100L50 -10H6Z', v) + P('M-6 -86L-40 -10H-6Z', chiaro(c, .45)) + P('M0 -104l20 7l-20 7Z', '#d3402f'), x, y, k)
    s += P('M640 500Q660 452 720 450T812 500Z', '#8f8a80') + P('M640 500Q660 452 720 450Q690 470 700 500Z', '#a9a298') + poli([(706, 456), (714, 330), (746, 330), (754, 456)], '#ffffff') + poli([(709, 420), (711, 384), (749, 384), (751, 420)], '#d3402f') + rett(706, 318, 48, 14, '#39414d', 3) + rett(714, 292, 32, 28, '#ffe59a') + P('M708 294L730 270L752 294Z', '#d3402f') + gr(P('M-30 0q30 -16 60 0', 'none', s='#d8f2f7', w=4, cap='round'), 880, 500)
    s += barca(200, 450, .8, '#d3402f') + barca(480, 410, .5, '#3a78b0', '#ffe28a') + barca(480, 520, .8, '#4e8f57') + barca(880, 470, .55, '#e0ad3e', '#ffffff')
    s += P('M0 640C200 612 380 650 560 690C700 720 800 760 860 860L860 1220H0Z', '#f0dba6') + P('M0 640C200 612 380 650 560 690C640 706 720 730 780 776', 'none', s='#ffffff', w=14, cap='round', o=.9) + P('M0 664C200 638 380 674 540 712C620 730 690 752 740 792', 'none', s='#dcc389', w=9, cap='round')
    s += ''.join(ell(R.uniform(0, 640), R.uniform(740, 1190), R.uniform(3, 9), 2.6, '#d3b777', o=.8) for _ in range(90))
    for x, y, c in ((90, 800, '#d3402f'), (270, 850, '#3a78b0'), (440, 800, '#4e8f57')):
        s += ombra(x, y + 2, 64, 8, .3) + linea([(x, y), (x + 6, y - 120)], '#a4703f', 6) + P(f'M{x - 78} {y - 92}Q{x + 8} {y - 178} {x + 92} {y - 88}Z', c) + P(f'M{x - 20} {y - 90}Q{x + 2} {y - 150} {x + 8} {y - 134}Q{x + 30} {y - 130} {x + 42} {y - 89}Z', '#ffffff')
    s += gr(ell(0, 0, 50, 17, '#d8a85a') + ell(0, -4, 30, 9, '#f0dba6') + ''.join(rett(-56 + k * 20, -60 + abs(k - 2.5) * 6, 16, 50, '#e6c27c', 3) for k in range(0)) + P('M-44 0V-34h14v10h12v-14h14v14h12v-10h14V0Z', '#e6c27c') + linea([(-3, -38), (-3, -66)], '#7a5b3c', 3) + P('M-3 -66l24 8l-24 8Z', '#d3402f'), 370, 940) + gr(rett(-14, -30, 28, 30, '#3a78b0', 4) + P('M-14 -28Q0 -56 14 -28', 'none', s='#1f4b66', w=4), 446, 950) + gr(cer(0, -22, 22, '#ffffff') + P('M-20 -30Q0 -14 20 -30M0 -44V0', 'none', s='#d3402f', w=6), 210, 960) + gr(P('M0 -14L4 -4L14 -4L6 3L9 13L0 7L-9 13L-6 3L-14 -4L-4 -4Z', '#e8804a'), 70, 940, 1.2)
    # collina con il paese, strada a tornanti verso il belvedere
    s += P('M760 720C900 600 980 520 1060 420C1160 300 1300 236 1620 210L1620 1220H640C700 1040 700 800 760 720Z', '#8fbf62') + P('M1060 420C1160 300 1300 236 1620 210L1620 250C1320 280 1200 340 1100 450Z', '#a6d072')
    s += P('M700 1180C860 1060 1120 1050 1330 1010C1560 966 1520 860 1330 826C1160 796 960 800 940 722C924 640 1120 624 1270 596C1440 562 1460 470 1360 420', 'none', s='#c9ad78', w=92, cap='round') + P('M700 1180C860 1060 1120 1050 1330 1010C1560 966 1520 860 1330 826C1160 796 960 800 940 722C924 640 1120 624 1270 596C1440 562 1460 470 1360 420', 'none', s='#f2e2b8', w=78, cap='round')
    s += ''.join(ell(x, y, 5, 2, '#cdb47e') for x, y in ((820, 1110), (980, 1070), (1160, 1046), (1440, 950), (1460, 880), (1240, 812), (1060, 786), (960, 690), (1150, 620), (1390, 540)))
    # case del paese a metà collina e sul porto
    s += casetta(1090, 566, .6, 180, 1, '#f2c98f', pers='#3f6f86') + casetta(1215, 552, .6, 180, 1, '#e9a68a') + casetta(1500, 640, .7, 180, 2, '#f4e0b0', pers='#3f6f86') + albero(1020, 600, .5, '#5d9a4a', 110) + cipresso(1470, 640, .6) + cipresso(1446, 650, .5)
    s += casetta(1030, 966, .66, 180, 1, '#f2ddb0') + casetta(1160, 950, .66, 170, 1, '#dfa48a', pers='#3f6f86') + albero(1390, 952, .42, '#4f8b42', 110) + cespuglio(1400, 748, .8, '#5c9a48', '#f2a9c0') + cespuglio(860, 690, .7, '#6ba548', '#f0c02f') + albero(1570, 840, .7, '#5d9a4a', 120)
    # belvedere in alto: volontari, gazebo, bandiera, gente arrivata
    s += P('M1130 400C1240 350 1420 330 1620 326L1620 436C1440 430 1280 440 1160 462Z', '#f2e2b8') + staccionata(1130, 1620, 462, 40, '#a87c48', 44)
    s += gazebo(1380, 400, 190, 170, '#3f74b5') + cartello_raccolta(1262, 404, ['AREA DI', 'ATTESA'], .6, 368)
    s += vol(1180, 430, .5, {**CASCO, 'sg': -.4, 'cap': 'nero'}, GU, bs=((-50, -206), (-70, -246), 'aperta', -100, 1)) + vol(1420, 430, .5, {**CASCO, 'taglio': 'coda', 'cap': 'biondo'}, GU, bd=((46, -184), (40, -146), 'presa', 150, 1), tra=cartellina(18, -156, 1, 6)) + gente(1300, 436, .5, '#e0ad3e', pelle=2, taglio='ricci', cap='nero', sg=.3) + gente(1490, 434, .5, '#8f5f8c', pelle=0, taglio='caschetto', cap='bianco', sg=-.3, t={'anziano': True}) + bimbo(1546, 434, .36, '#4e8f57', pelle=0, cap='biondo', sg=-.4, bs=SALUTA_S)
    # cartelli che indicano la via, sirena
    s += segnale(900, 1000, pannello(168, 74, ['VERSO', 'L’ALTO'], '#14864f', 26), 1, 190) + segnale(1040, 760, pannello(126, 52, ['ZONA ALTA'], '#14864f', 22), .9, 130)
    s += ombra(600, 800, 24, 6, .3) + rett(594, 560, 12, 240, '#8793a0') + rett(594, 560, 4, 240, '#c3ccd6') + P('M560 540L640 520V580L560 560Z', '#e0ad3e') + P('M640 512L664 504V596L640 588Z', '#c8932c') + rett(546, 536, 18, 28, '#39414d', 4) + P('M680 530q16 20 0 40M700 518q26 32 0 64', 'none', s='#e0ad3e', w=6, cap='round')
    # persone che salgono a piedi, con calma, accompagnate
    s += vol(1000, 1176, 1.06, {**CASCO, 'sg': .5, 'cap': 'castano', 'barba': 'castano', 'umore': 'parla'}, GU, bd=PUNTA_D, **CAMMINA)
    s += gente(680, 1180, 1.02, '#ffffff', '#3a78b0', 0, 'coda', 'castano', .5, {'copri': 'paglia', 'copri_c': '#d3402f'}, {'manica': 'corta'}, **CAMMINA, bd=((46, -188), (60, -152), 'presa', 60, -1)) + bimbo(780, 1184, .74, '#f0c02f', '#d3402f', 0, 'corto', 'castano', .5, None, {'manica': 'corta'}, **CAMMINA, bs=((-40, -198), (-52, -222), 'presa', 170, 1))
    s += gente(1190, 1184, 1.02, '#4e8f57', '#c9b48a', 3, 'rasato', 'nero', .5, None, {'manica': 'corta'}, **CAMMINA, bd=((46, -188), (60, -152), 'presa', 60, -1)) + bimbo(1290, 1188, .74, '#e9a0b8', '#7d6ac0', 3, 'ricci', 'nero', .5, None, {'manica': 'corta'}, **CAMMINA, bs=((-40, -198), (-52, -222), 'presa', 170, 1))
    s += gr(cane(0, 0, .9, pett=None, c='#8a5f3c'), 1440, 1180) + gente(1330, 842, .62, '#d98a3a', '#33476b', 1, 'lungo', 'nero', -.5, None, {'manica': 'corta'}, **CAMMINA_S) + gente(1240, 832, .62, '#3f84c4', '#5a4a3c', 0, 'corto', 'grigio', -.5, {'anziano': True}, {'manica': 'corta'}, **CAMMINA_S) + gente(1330, 612, .46, '#8f5f8c', '#33476b', 2, 'coda', 'nero', .5, **CAMMINA) + bimbo(1290, 616, .34, '#f0c02f', '#3a78b0', 2, 'corto', 'nero', .5, **CAMMINA)
    s += gr(poli([(0, 0), (150, 0), (120, 70), (-40, 70)], '#3a78b0') + P('M-9 17H143M-20 36H134M-30 54H126', 'none', s='#ffffff', w=7), 90, 1050) + gr(poli([(0, 0), (150, 0), (160, 70), (0, 70)], '#f0c02f') + P('M30 0L30 70M70 0L74 70M110 0L118 70', 'none', s='#d3402f', w=9), 350, 1070) + sacca(300, 1100, .8, '#d9607a') + erba(860, 1120, 960, 1196, 10, '#6ba548', ('#ffffff',)) + erba(1500, 1040, 1600, 1196, 16, '#6ba548', ('#ffffff', '#f0c02f')) + farfalla(1540, 1000, '#ffffff', 1)
    return documento(s)


def vulcano():
    inizia(107)
    s = cielo('#86b4d2', '#d3dfe4', '#f2e6d2')
    for x, y, k in ((40, 130, 1.1), (1290, 110, 1.2), (1120, 240, .8), (330, 260, .8)):
        s += nuvola(x, y, k, '#f6f9fa')
    s += sole(150, 330, 40) + elicottero(1420, 290, .75, '#d3202a', False) + uccelli([(250, 190, 1), (296, 172, .8), (1180, 330, .9), (1216, 346, .7), (380, 360, .8)])
    s += P('M-20 600L60 430L130 470L230 390L330 480L420 440L520 600Z', '#9db3c0') + P('M230 390L330 480L420 440L520 600H300Z', '#8ca4b3') + P('M1060 600L1180 420L1250 470L1330 400L1440 490L1530 420L1620 500V620H1060Z', '#9db3c0') + P('M1330 400L1440 490L1530 420L1620 500V620H1400Z', '#8ca4b3')
    # vulcano con il pennacchio di vapore e cenere
    for x, y, r, c in ((770, 190, 54, '#8b8f99'), (730, 130, 66, '#9a9ea8'), (820, 140, 70, '#858a95'), (690, 70, 74, '#a8acb5'), (790, 60, 88, '#949aa4'), (890, 70, 72, '#a3a8b1'), (980, 50, 64, '#b3b8c0'), (620, 40, 50, '#bcc1c8'), (1070, 46, 48, '#c2c7cd'), (560, 90, 30, '#c9ced3')):
        s += cer(x, y + 6, r, scuro(c, .12)) + cer(x, y, r, c) + P(f'M{n(x - r * .6)} {n(y - r * .2)}q{n(r * .3)} {n(-r * .5)} {n(r * .9)} {n(-r * .3)}', 'none', s=chiaro(c, .3), w=6, cap='round', o=.8)
    s += P('M150 660C380 560 520 400 640 262C680 232 716 240 764 252C812 240 856 232 890 262C1010 400 1180 560 1450 660Z', '#6a5f63') + P('M640 262C680 232 716 240 764 252C812 240 856 232 890 262C930 308 980 364 1030 414C900 400 880 330 820 300C770 276 700 290 640 262Z', '#564c50') + P('M640 262Q764 300 890 262Q850 236 764 250Q680 236 640 262Z', '#3c3438')
    s += P('M742 276C734 330 764 350 750 396C742 426 722 440 726 470', 'none', s='#e2572b', w=17, cap='round') + P('M742 276C734 330 764 350 750 396C742 426 722 440 726 470', 'none', s='#ffb347', w=7, cap='round')
    s += P('M560 352C600 380 600 430 560 480M900 300C910 360 960 400 980 460M500 420C520 460 500 500 470 530M1040 430C1050 480 1090 510 1130 540M820 330C830 400 850 440 840 500M650 330C660 390 640 440 650 500', 'none', s='#4f464a', w=10, cap='round', o=.8)
    s += P('M0 640C160 590 300 570 420 560C560 548 640 580 800 566C1000 548 1160 560 1300 590C1420 610 1520 620 1600 640V800H0Z', '#7f9f5c') + ''.join(pino(x, 620 + (x * 7 % 30), .34, R.choice(['#4a7a48', '#3f7044', '#578a50'])) for x in range(260, 1400, 74))
    # case con la cenere sui tetti, osservatorio
    for x, y, w, p, c, pe in ((10, 740, 210, 2, '#e9c08f', '#3f6f86'), (236, 730, 170, 1, '#efe0bd', '#4c7a55')):
        s += casa(x, y, w, p, c, '#a94f35', pe) + P(f'M{x - 4} {y - p * 78 - 20}q{w * .25} -16 {w * .5} -8t{w * .5} 4l-16 -36h{-w + 30}Z', '#9a9ba2', o=.85)
    s += ombra(1390, 742, 190, 12, .3) + rett(1230, 590, 320, 152, '#f4efe2') + rett(1470, 590, 80, 152, '#d9d1bd') + rett(1220, 578, 340, 18, '#7f97a8', 4) + P('M1290 578A64 64 0 0 1 1418 578Z', '#c3ccd6') + P('M1338 578Q1338 540 1346 515L1364 516Q1362 540 1364 578Z', '#39414d') + linea([(1352, 544), (1310, 492)], '#39414d', 12) + rett(1446, 500, 6, 78, '#8793a0') + P('M1426 520A26 26 0 0 1 1478 520Z', '#ffffff', s='#8793a0', w=3) + linea([(1452, 520), (1466, 500)], '#8793a0', 4) + rett(1250, 606, 200, 34, '#1f4b66', 5) + scritta('OSSERVATORIO', 1350, 632, 26, '#ffffff', largo=180) + finestra(1262, 656, 50, 52, None or '#7f97a8', fiori=False) + finestra(1400, 656, 50, 52, '#7f97a8', fiori=False) + porta(1340, 742, 46, 84, '#2f5d72')
    # piazzale panoramico
    s += P('M0 760C400 736 1200 736 1600 760V1200H0Z', '#c9c3b6') + staccionata(0, 1600, 800, 56, '#a87c48', 62)
    for r in range(8):
        y = 812 + r * (32 + r * 4)
        p = 104 + r * 16
        s += ''.join(rett(k * p + (r % 2) * p / 2, y, p - 7, 24 + r * 5, R.choice(['#bbb4a6', '#d6d0c3', '#c1baac', '#aeb0b2']), 4, o=.7) for k in range(-1, int(1600 / p) + 2) if R.random() < .55)
    s += ''.join(ell(x, y, a, b, '#8f9097', o=.75) for x, y, a, b in ((140, 900, 80, 12), (760, 1000, 110, 16), (1330, 960, 90, 13), (480, 1110, 60, 9), (1200, 1170, 90, 12)))
    s += ritaglio(44, 672, 40, 44, rett(44, 672, 40, 44, '#ffe9ae') + bimbo(64, 806, .42, '#d3402f', pelle=2, taglio='ricci', cap='nero', sg=.2, ombrina=False) + P('M64 672v44M44 694h40', 'none', s='#ffffff', w=2.5))
    # strumenti: sismografo sul tavolo, telescopio, cartello di divieto oltre la staccionata
    s += segnale(1010, 832, divieto(38) + cer(0, -14, 7, '#22262e') + P('M-9 -4h18l-3 16h-3v10h-7v-10h-3Z', '#22262e') + linea([(-24, -24), (24, 24)], '#d3202a', 8), 1, 150) + segnale(900, 826, pannello(150, 62, ['NON', 'OLTREPASSARE'], '#c4242b', 21), 1, 120)
    s += tavolo(70, 1030, 300, 120, '#a4784f', 14) + rett(96, 844, 150, 70, '#3f74b5', 7) + rett(106, 853, 130, 46, '#eef8ff', 3) + P('M110 876h18l5 -14l6 30l6 -36l6 38l5 -22l6 8h20l4 -8l5 14l4 -6h34', 'none', s='#c4242b', w=3, giunti='round') + rett(266, 872, 82, 42, '#f4f6f8', 3) + P('M276 882h60M276 892h44M276 902h54', 'none', s='#8793a0', w=3)
    s += tecnico(420, 1130, 1.1, {'sg': -.5, 'taglio': 'coda', 'cap': 'rosso', 'occhiali': True, 'umore': 'attento'}, bs=((-54, -202), (-92, -206), 'punta', 188, 1), tra=mascherina(-.5))
    # volontari che danno mascherina e occhiali; chi riceve li indossa
    s += vol(680, 1160, 1.14, {**CASCO, 'occhiali': True, 'sg': .5, 'cap': 'nero', 'pelle': PELLI[2]}, {**GU, 'pelle': PELLI[2]}, bd=((52, -196), (88, -186), 'presa', 0, -1), tra=mascherina(.5) + gr(P('M-22 -12Q0 -20 22 -12L18 12Q0 24 -18 12Z', '#eef5fa', s='#8fa5b8', w=2) + P('M-22 -8q-16 6 -4 16M22 -8q16 6 4 16M-15 -2Q0 -8 15 -2M-14 6Q0 0 14 6', 'none', s='#8fa5b8', w=2), 106, -184))
    s += gente(900, 1164, 1.06, '#4e8f57', '#33476b', 0, 'caschetto', 'castano', -.3, {'occhiali': True}, {'manica': 'lunga'}, bs=((-50, -190), (-62, -166), 'aperta', 150, 1), tra=mascherina(-.3))
    s += bimbo(1014, 1170, .78, '#f0c02f', '#3a78b0', 0, 'corto', 'biondo', -.2, {'occhiali': True, 'copri': 'cappello', 'copri_c': '#d3402f'}, bd=SALUTA_D, tra=gr(mascherina(-.2), 0, 50, 1.2))
    s += vol(1190, 1150, 1.12, {**CASCO, 'occhiali': True, 'sg': .4, 'taglio': 'coda', 'cap': 'biondo', 'umore': 'attento'}, GU, bs=((-46, -186), (-14, -158), 'presa', 20, -1), bd=((52, -186), (32, -132), 'presa', 110, -1), tra=linea([(-26, -192), (86, -20)], '#a4703f', 9) + mascherina(.4), davanti=P('M66 -26L104 -40L140 2L84 14Z', '#e0ad3e') + P('M78 -14l14 24M92 -20l20 26M104 -28l26 30', 'none', s='#a87c48', w=3))
    s += gr(panchina(0, 0, 150), 1310, 940, .85) + ell(1370, 1164, 130, 18, '#6c6d74') + ell(1360, 1160, 90, 14, '#75767d') + P('M1290 1160Q1350 1106 1430 1160Z', '#7d7e85')
    s += gente(1530, 1164, 1.06, '#8f5f8c', '#5a4a5c', 1, 'lungo', 'nero', -.5, {'occhiali': True}, bs=((-50, -188), (-74, -158), 'presa', 180, 1), tra=mascherina(-.5) + gr(P('M-30 0H24L20 -52H-26Z', '#4e8f57') + P('M-30 0H-4V-52H-26Z', '#79b481') + P('M-28 -14L-70 -46', 'none', s='#4e8f57', w=9) + P('M-80 -36L-62 -58L-58 -52L-76 -30Z', '#3a6b42') + P('M-20 -52Q0 -86 18 -52', 'none', s='#3a6b42', w=7), -76, -112, .9) + ''.join(linea([(-150 - k * 7, -142 + k * 3 + j * 34), (-153 - k * 8, -124 + k * 3 + j * 34)], '#8fd0ee', 4) for k in range(4) for j in range(4))) + gr(linea([(0, -150), (-34, 0)], '#39414d', 7) + linea([(0, -150), (34, 0)], '#39414d', 7) + linea([(0, -150), (0, 0)], '#22262e', 7) + gr(rett(-52, -16, 104, 30, '#e0ad3e', 8) + rett(-64, -20, 18, 38, '#39414d', 4) + rett(48, -12, 22, 22, '#39414d', 4), 0, -164, 1, 14), 600, 920)
    s += ombra(120, 1160, 90, 10, .3) + rett(40, 1076, 160, 84, '#d9b98a', 4) + rett(40, 1076, 160, 20, '#c29f6c', 4) + rett(58, 1106, 124, 34, '#ffffff', 3) + scritta('MASCHERINE', 120, 1130, 20, '#22365f', largo=112) + ''.join(gr(P('M-18 -9Q0 -16 18 -9L14 9Q0 18 -14 9Z', '#eef5fa', s='#8fa5b8', w=2), x, y, 1, a) for x, y, a in ((80, 1070, -12), (120, 1066, 6), (160, 1071, 14)))
    for _ in range(130):
        x, y = R.uniform(0, 1600), R.uniform(160, 1190)
        s += cer(x, y, R.uniform(1.6, 3.8), '#77777f', o=.6)
    return documento(s)


def gas():
    inizia(108)
    s = cielo('#8cc4e4', '#d6ecf0', '#f4f2dc') + sole(1440, 120, 50)
    for x, y, k in ((60, 130, 1.1), (460, 90, .9), (1120, 110, .9), (760, 200, .8), (300, 250, .7)):
        s += nuvola(x, y, k)
    s += uccelli([(640, 110, 1), (684, 94, .8), (1010, 220, .9), (150, 230, .8)]) + aereo(930, 110, .8)
    # colli e lago vulcanico, con il paese sul bordo
    s += monti(360, 130, '#a5bfc0', 220, 9) + P('M0 470C180 380 420 350 640 372C820 330 1000 330 1180 372C1340 344 1500 372 1600 420V640H0Z', '#7fae62') + ell(820, 500, 330, 62, '#5d9a8a') + ell(820, 494, 318, 54, '#5fb2d6') + P('M560 484q40 -8 80 0M700 506q50 -8 100 0M880 486q50 -8 100 0M960 512q34 -7 68 0', 'none', s='#c9ebf6', w=4, cap='round')
    s += chiesa(1190, 400, .6) + casetta(1262, 404, .46, 190, 2, '#e9c08f') + casetta(1352, 400, .46, 190, 2, '#dfa48a', pers='#3f6f86') + casetta(1442, 408, .46, 190, 1, '#efe0bd') + cupola(1080, 394, .5)
    for x, y, k, c in ((40, 480, .5, '#4f8b42'), (130, 462, .55, '#5d9a4a'), (230, 450, .5, '#477d3c'), (330, 440, .5, '#5d9a4a'), (430, 446, .45, '#4f8b42'), (1540, 470, .5, '#4f8b42'), (1180, 500, .45, '#5d9a4a'), (1260, 510, .5, '#477d3c')):
        s += albero(x, y, k, c, 90)
    s += P('M0 540C300 500 520 590 800 590C1080 590 1320 520 1600 540V1200H0Z', '#9fc764') + erba(20, 580, 1580, 760, 46, '#6ba548', ('#ffffff', '#f0c02f'))
    # vigna a destra, in alto
    s += ''.join(linea([(1180 + k * 62, 700 - k * 6), (1180 + k * 62, 626 - k * 6)], '#7a5b3c', 6) + cer(1180 + k * 62, 626 - k * 6, 23, '#5c9a48') + cer(1198 + k * 62, 640 - k * 6, 15, '#6fae58') + P(f'M{1172 + k * 62} {652 - k * 6}l7 20l8 -20Z', '#6b4a86') for k in range(7)) + P('M1160 646L1600 604', 'none', s='#8793a0', w=3)
    # cantina di tufo: un adulto apre porta e finestre e aspetta fuori
    s += ombra(190, 826, 230, 16, .35) + P('M0 560C60 520 320 510 400 560L420 826H0Z', '#b98d5c') + P('M0 560C60 520 320 510 400 560L404 600C300 560 100 560 0 600Z', '#7fae55') + ''.join(rett(x, y, 62, 30, c, 4) for x, y, c in ((16, 610, '#c79c6c'), (90, 604, '#a87f52'), (310, 612, '#a87f52'), (340, 660, '#c79c6c'), (14, 700, '#a87f52'), (338, 740, '#a87f52'), (20, 770, '#c79c6c')))
    s += P('M150 826V690Q150 620 214 620T278 690V826Z', '#7a5b3c') + P('M160 826V692Q160 632 214 632T268 692V826Z', '#2a2430') + P('M278 690V826L330 842V706Q318 670 278 672Z', '#8a6040') + P('M288 700V818M304 704V826M318 708V832', 'none', s='#6a4630', w=4) + rett(60, 668, 64, 48, '#2a2430', 4, s='#7a5b3c', sw=7) + P('M60 668L30 658V728L60 716Z', '#8a6040') + rett(130, 572, 170, 38, '#6a4630', 5) + scritta('CANTINA', 215, 601, 28, '#f4e6c2')
    s += gr(P('M-44 -30Q-50 0 -44 30H44Q50 0 44 -30Z', '#8a6040') + ell(0, 0, 9, 30, '#a4784f') + P('M-40 -14H40M-40 16H40', 'none', s='#39414d', w=5), 90, 800, .8)
    # conca con la pozza che bolle, recintata
    s += ell(780, 790, 270, 84, '#8a7a58') + ell(780, 784, 250, 72, '#b5a884') + ell(780, 784, 190, 50, '#7c8f92') + ell(780, 780, 180, 44, '#a9bcbf')
    s += ''.join(cer(x, y, r, '#dbe8ea', s='#ffffff', w=3) + cer(x - r * .3, y - r * .3, r * .25, '#ffffff') for x, y, r in ((690, 776, 15), (730, 794, 11), (774, 770, 18), (816, 792, 13), (862, 774, 16), (900, 790, 10), (750, 760, 8), (836, 758, 8)))
    s += sasso(560, 800, 1.1) + sasso(1000, 806, 1.2, '#b8b1a5') + sasso(940, 842, .8) + sasso(630, 846, .8, '#b8b1a5')
    s += staccionata(470, 1120, 900, 66, '#a87c48', 54) + segnale(1060, 904, triangolo(rett(-5, -18, 10, 30, '#22262e', 3) + cer(0, 22, 6, '#22262e')), 1.05, 190) + segnale(520, 904, pannello(176, 82, ['GAS DAL SUOLO', 'NON ENTRARE'], '#c4242b', 23), 1, 180)
    s += erba(0, 920, 1600, 1196, 90, '#6ba548', ('#ffffff', '#f2a9c0', '#f0c02f'))
    # tecnico con il misuratore, fuori dal recinto
    s += tecnico(660, 1110, 1.08, {'sg': .4, 'taglio': 'coda', 'cap': 'nero', 'pelle': PELLI[1], 'umore': 'attento'}, {'pelle': PELLI[1]}, bd=((50, -190), (72, -178), 'presa', 0, -1), bs=((-46, -186), (-50, -140), 'presa', 90, 1), tra=rett(74, -212, 42, 62, '#f0c02f', 6) + rett(80, -204, 30, 24, '#22262e', 3) + scritta('CO2', 95, -187, 13, '#8fe08a') + cer(88, -166, 5, '#d3402f') + cer(104, -166, 5, '#39414d') + linea([(95, -212), (95, -240), (120, -256)], '#39414d', 5), davanti=gr(rett(-24, -40, 48, 40, '#f08a24', 6) + P('M-12 -40q12 -16 24 0', 'none', s='#22262e', w=5), -52, -92))
    # chi abita qui resta lontano, oltre il fuoristrada, con un volontario: il cane è al guinzaglio
    s += pickup(1000, 980, .92, True, testo='PROTEZIONE CIVILE', carico=rett(20, -150, 56, 36, '#e0ad3e', 4) + rett(84, -146, 46, 32, '#3a78b0', 4))
    s += tecnico(880, 1130, 1.08, {'sg': -.5, 'cap': 'castano', 'occhiali': True}, bs=((-46, -186), (-20, -152), 'presa', 20, -1), bd=((50, -190), (28, -166), 'presa', 190, 1), tra=cartellina(-16, -160, 1, -6) + linea([(26, -168), (0, -154)], '#3a78b0', 5))
    s += vol(1230, 1146, 1.1, {**CASCO, 'sg': .5, 'cap': 'grigio', 'barba': 'grigio', 'umore': 'parla'}, GU, bd=((52, -198), (86, -214), 'aperta', -20, -1), bs=TIENE_S, tra=cartellina(-22, -156, 1, -6))
    s += gente(1355, 1152, 1.06, '#d9607a', '#33476b', 0, 'coda', 'biondo', -.5, bd=((48, -186), (62, -146), 'presa', 60, -1)) + bimbo(1446, 1158, .76, '#3a78b0', '#5a4a3c', 0, 'caschetto', 'biondo', -.5, bs=((-40, -196), (-22, -230), 'piatta', -60, 1)) + gr(cane(0, 0, .8, True, '#f2e2c4', None), 1526, 1186) + P('M1479 1056Q1470 1110 1484 1126', 'none', s='#c4242b', w=5)
    s += gente(370, 1020, .98, '#4e8f57', '#5a4a3c', 1, 'corto', 'grigio', -.5, {'copri': 'paglia', 'copri_c': '#7a4a2c', 'barba': 'grigio', 'anziano': True}, bs=((-50, -202), (-80, -226), 'aperta', -150, 1))
    s += vol(180, 1160, 1.1, {**CASCO, 'sg': .4, 'taglio': 'coda', 'cap': 'castano'}, GU, bd=ORECCHIO_D, tra=radio(33, -242, .95))
    s += cespuglio(60, 930, 1, '#5c9a48', '#e04848') + cespuglio(1500, 850, .9, '#6ba548', '#f2a9c0') + gr(ombra(0, 2, 60, 8, .3) + rett(-50, -16, 100, 16, '#a4784f', 4) + ''.join(cer(x, -26, 14, '#6b4a86') for x in (-30, -10, 10, 30)) + ''.join(cer(x, -42, 13, '#7d5a9c') for x in (-20, 0, 20)) + P('M-50 -16L-40 -34M50 -16L40 -34', 'none', s='#a4784f', w=5), 480, 1160, 1.1)
    s += farfalla(1560, 980, '#ffffff', 1.2) + farfalla(520, 1010, '#f0c02f', 1)
    return documento(s)
