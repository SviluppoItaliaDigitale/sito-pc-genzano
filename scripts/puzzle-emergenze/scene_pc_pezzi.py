"""Pezzi comuni alle scene della Protezione Civile di Genzano di Roma: divisa, oggetti, cartelli, persone già pronte."""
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


def cassetta_ps(x, y, s=1):
    """Cassetta di primo soccorso con il segnale ISO 7010 E003: croce bianca su fondo verde."""
    return gr(ombra(0, 2, 62, 8, .35) + rett(-52, -74, 104, 76, '#0d6b3f', 9) + rett(-52, -74, 104, 64, '#14864f', 9) + P('M-20 -74v-10q0 -7 7 -7h26q7 0 7 7v10', 'none', s='#0a4f2f', w=7) + P('M-9 -64h18v17h17v18h-17v17h-18v-17h-17v-18h17Z', '#fff') + rett(-46, -36, 10, 8, '#d7dde4', 2) + rett(36, -36, 10, 8, '#d7dde4', 2), x, y, s)


def torcia(x, y, s=1, rot=0, c='#d3402f', luce=True):
    f = (P('M40 -26L240 -92L240 92L40 26Z', sfuma([(0, ('#fff3a8', .8)), (1, ('#fff3a8', 0))], 0, 0, 1, 0)) if luce else '') + rett(-78, -15, 96, 30, scuro(c, .25), 6) + rett(-78, -15, 96, 22, c, 6) + P('M16 -17L40 -27V27L16 17Z', '#39414d') + ell(40, 0, 7, 27, '#fff6c4') + rett(-36, -19, 20, 8, '#22262e', 3) + P('M-68 -10v20M-60 -10v20', 'none', s=scuro(c, .4), w=3)
    return gr(f, x, y, s, rot)


def bottiglia(x, y, s=1, c='#3a78b0'):
    return gr(ombra(0, 2, 30, 6, .35) + P('M-21 0V-92Q-21 -106 -10 -112V-128H10V-112Q21 -106 21 -92V0Q0 7 -21 0Z', '#a9d9f2') + P('M6 2V-126H10V-112Q21 -106 21 -92V0Q14 2 6 2Z', '#7fb9dc') + rett(-12, -142, 24, 16, c, 4) + rett(-21, -76, 42, 34, c) + P('M-12 -60q6 -7 12 0t12 0', 'none', s='#fff', w=4) + P('M-14 -98v84', 'none', s='#fff', w=4, cap='round', o=.75), x, y, s)


# ---- persone


def gente(x, y, s=1, maglia='#3f84c4', pant='#33476b', pelle=0, taglio='corto', cap='bruno', sg=0, t=None, abito=None, **k):
    """Un abitante: colori, capelli e verso dello sguardo; il resto come in «persona»."""
    p = PELLI[pelle]
    return persona(x, y, s, abito={'maglia': maglia, 'pant': pant, 'pelle': p, **(abito or {})}, t={'taglio': taglio, 'cap': cap, 'sg': sg, 'pelle': p, **(t or {})}, **k)


def bimbo(x, y, s=.68, maglia='#e0ad3e', pant='#3a78b0', pelle=0, taglio='corto', cap='bruno', sg=0, t=None, abito=None, **k):
    """Un bambino: figura piccola con la testa in proporzione più grande."""
    return gente(x, y, s, maglia, pant, pelle, taglio, cap, sg, {'sc': 1.24, **(t or {})}, abito, dy_testa=-5, **k)


SALUTA_D, SALUTA_S = ((50, -206), (66, -246), 'aperta', -80, -1), ((-50, -206), (-66, -246), 'aperta', -100, 1)
PUNTA_D, PUNTA_S = ((54, -206), (98, -222), 'punta', -8, -1), ((-54, -206), (-98, -222), 'punta', 188, 1)
ORECCHIO_D, ORECCHIO_S = ((50, -192), (34, -228), 'presa', -100, -1), ((-50, -192), (-34, -228), 'presa', -80, 1)
TIENE_S, TIENE_D = ((-50, -182), (-38, -140), 'presa', 30, -1), ((50, -182), (38, -140), 'presa', 150, 1)
CAMMINA = {'gs': ((-8, -78), (-26, -16), 14, 1), 'gd': ((24, -80), (26, -12), 0, 1)}
CAMMINA_S = {'gs': ((-24, -80), (-26, -12), 0, -1), 'gd': ((8, -78), (26, -16), -14, -1)}


def vigile(x, y, s=1, t=None, **k):
    """Agente della Polizia Locale: giacca blu, gilet giallo ad alta visibilità, cappello bianco. Nessuno stemma."""
    return persona(x, y, s, abito={'maglia': '#22365f', 'pant': '#1b2a4a', 'gilet': '#e6ef3a', 'fasce': '#eef1f4', 'solobraccia': False, **(k.pop('extra', None) or {})}, t={'copri': 'cappello', 'copri_c': '#f4f6f8', **(t or {})}, **k)


def tecnico(x, y, s=1, t=None, extra=None, **k):
    """Tecnico (geologo, operaio): casco giallo e gilet arancio."""
    return persona(x, y, s, abito={'maglia': '#4a6078', 'pant': '#5a5346', 'gilet': '#f08a24', 'fasce': '#eef1f4', **(extra or {})}, t={'copri': 'casco', 'copri_c': '#f2c531', **(t or {})}, **k)


def mascherina(sg=0, dy=0):
    """Mascherina sul viso di una figura (testa in 0, -265); va in «tra»."""
    g = sg * 9
    return P(f'M{n(g - 17)} {-263 + dy}Q{n(g)} {-268 + dy} {n(g + 17)} {-263 + dy}L{n(g + 15)} {-247 + dy}Q{n(g)} {-236 + dy} {n(g - 15)} {-247 + dy}Z', '#eef5fa', s='#9db4c6', w=1.6) + P(f'M{n(g - 15)} {-257 + dy}Q{n(g)} {-261 + dy} {n(g + 15)} {-257 + dy}M{n(g - 14)} {-251 + dy}Q{n(g)} {-254 + dy} {n(g + 14)} {-251 + dy}M{n(g - 17)} {-262 + dy}L-22 {-268 + dy}M{n(g + 17)} {-262 + dy}L22 {-268 + dy}', 'none', s='#9db4c6', w=1.5)


def cartellina(x, y, s=1, rot=0):
    return gr(rett(-22, -28, 44, 56, '#a4703f', 3) + rett(-18, -22, 36, 46, '#fff') + P('M-12 -12h24M-12 -3h19M-12 6h24M-12 15h14', 'none', s='#8793a0', w=2.8) + rett(-9, -32, 18, 8, '#8793a0', 2), x, y, s, rot)


def sacca(x, y, s=1, c='#c8443c'):
    """Zainetto appoggiato a terra."""
    return gr(ombra(0, 2, 44, 7, .35) + rett(-32, -78, 64, 78, c, 15) + rett(8, -78, 24, 78, scuro(c, .22), 13) + rett(-23, -36, 46, 30, chiaro(c, .2), 7) + P('M-15 -78q15 -20 30 0', 'none', s=scuro(c, .4), w=5) + linea([(-23, -22), (23, -22)], scuro(c, .4), 2.6), x, y, s)


# ---- cartelli e recinzioni
def segnale(x, y, dentro, s=1, h=150, palo='#8793a0'):
    return gr(ombra(0, 2, 22, 5, .35) + rett(-4, -h, 8, h, palo) + rett(-4, -h, 3, h, chiaro(palo, .4)) + gr(dentro, 0, -h), x, y, s)


def triangolo(dentro='', r=44):
    """Cartello di pericolo; «dentro» sta attorno a (0, 0)."""
    return P(f'M0 {-r}L{n(r * .98)} {n(r * .7)}H{n(-r * .98)}Z', '#d3202a', s='#d3202a', w=10, giunti='round') + P(f'M0 {n(-r * .72)}L{n(r * .7)} {n(r * .52)}H{n(-r * .7)}Z', '#fff', s='#fff', w=3, giunti='round') + dentro


def divieto(r=36):
    return cer(0, 0, r, '#d3202a') + cer(0, 0, r * .74, '#fff')


def pannello(w, h, righe, c='#14864f', corpo=24, tc='#ffffff'):
    """Cartello rettangolare con una o più righe di testo, centrato in (0, 0)."""
    f = rett(-w / 2, -h / 2, w, h, scuro(c, .3), 7) + rett(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, '#ffffff', 5) + rett(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, c, 4)
    p = corpo * 1.06
    for i, t in enumerate(righe):
        f += scritta(t, 0, (i - (len(righe) - 1) / 2) * p + corpo * .34, corpo, tc, largo=w - 24)
    return f


def nastro(pt, w=9):
    """Nastro bianco e rosso teso fra i punti."""
    return linea(pt, '#ffffff', w, cap='butt') + linea(pt, '#d3202a', w, cap='butt', tratto='20 20')


def paletto(x, y, h=78, s=1):
    return ombra(x, y, 20 * s, 5 * s, .35) + gr(rett(-17, -7, 34, 9, '#2a2f38', 3) + rett(-4, -h, 8, h - 4, '#d3202a', 3) + ''.join(rett(-4, -h + 12 + k * 24, 8, 11, '#fff') for k in range(int(h / 26))), x, y, s)


def gazebo(x, y, w=320, h=250, c='#3f74b5', testo=None):
    """Gazebo aperto, visto di fronte; (x, y) è il piede sinistro."""
    f = ombra(x + w / 2, y + 2, w * .6, 14, .35) + ''.join(rett(q, y - h + 46, 9, h - 46, '#8793a0') for q in (x, x + w - 9))
    f += P(f'M{n(x - 22)} {n(y - h + 54)}L{n(x + w * .2)} {n(y - h - 20)}H{n(x + w * .8)}L{n(x + w + 22)} {n(y - h + 54)}Z', c) + P(f'M{n(x + w * .5)} {n(y - h - 20)}H{n(x + w * .8)}L{n(x + w + 22)} {n(y - h + 54)}H{n(x + w * .5)}Z', scuro(c, .14))
    k = 8
    p = (w + 44) / k
    f += ''.join(P(f'M{n(x - 22 + i * p)} {n(y - h + 54)}h{n(p)}q{n(-p / 2)} 32 {n(-p)} 0Z', chiaro(c, .7) if i % 2 else c) for i in range(k))
    if testo:
        f += scritta(testo, x + w / 2, y - h + 34, 32, '#ffffff', largo=w * .72)
    return f


def arcobaleno(x, y, r, o=.55):
    return ''.join(P(f'M{x - r + k * 13} {y}A{r - k * 13} {r - k * 13} 0 0 1 {x + r - k * 13} {y}', 'none', s=c, w=13, o=o) for k, c in enumerate(('#e2554b', '#f2a23a', '#f6dc4a', '#6dbb62', '#4a9fd8', '#7d6ac0')))


def drone(x, y, s=1):
    f = linea([(-52, -8), (52, -8)], '#39414d', 7) + linea([(-40, -2), (40, -14)], '#39414d', 5) + P('M-26 -14C-22 -28 22 -28 26 -14L20 8L-20 8Z', '#e9edf1') + P('M4 -24C18 -24 24 -20 26 -14L20 8L6 8Z', '#c3ccd6') + cer(0, 12, 9, '#22262e') + cer(0, 12, 4, '#6fb6e0')
    return gr(f + ''.join(rett(q - 3, -20, 6, 14, '#39414d') + ell(q, -21, 34, 5, '#6b7886', o=.55) + cer(q, -4, 4, c) for q, c in ((-54, '#e2452b'), (54, '#3fae5a'))) + linea([(-16, 8), (-24, 24)], '#39414d', 4) + linea([(16, 8), (24, 24)], '#39414d', 4), x, y, s)


# ---- mezzi del Gruppo: livree di static/giochi/pronto-intervento/dati/mezzi.json, ricopiate dalle foto. Un mezzo nostro si disegna solo con queste funzioni
def defender(x, y, s=1, flip=False, acceso=True):
    """Land Rover Defender 130: verde scuro, tetto bianco, modulo antincendio arancio con il naspo e telaio sul cassone. Stessi ingombri di «pickup»."""
    c = '#2f4a38'
    o = scuro(c, .4)
    b = ombra(215, 3, 250, 17, .55)
    b += linea([(14, -112), (14, -196), (146, -206)], '#565f66', 7) + linea([(78, -112), (78, -201)], '#565f66', 6) + rett(22, -178, 62, 66, '#c94a22', 6) + rett(22, -178, 62, 15, '#ea7440', 6) + rett(42, -187, 18, 11, '#39414d', 3) + cer(114, -146, 31, '#15181d') + cer(114, -146, 24, 'none', s='#454d55', w=4) + cer(114, -146, 15, 'none', s='#454d55', w=3.4) + cer(114, -146, 6, '#c8ced6')
    b += P('M2 -50V-122H150V-50Z', o) + P('M2 -60V-122H150V-60Z', c) + rett(-2, -127, 154, 9, chiaro(c, .16), 3) + P('M14 -104H138M14 -88H138', 'none', s=scuro(c, .32), w=3)
    b += P('M148 -46V-196Q148 -204 158 -204H284Q294 -204 297 -194L311 -130L404 -122Q417 -120 417 -106V-46Z', o) + P('M148 -58V-196Q148 -204 158 -204H284Q294 -204 297 -194L311 -130L402 -122Q413 -120 413 -106L404 -62Z', c)
    b += P('M143 -184Q144 -211 160 -213H282Q297 -211 301 -184Z', '#d3d6d4') + P('M143 -188Q145 -213 160 -215H281Q295 -212 299 -188Z', '#f4f5f2')
    b += vetro([(160, -136), (160, -178), (216, -178), (216, -136)]) + vetro([(228, -136), (228, -178), (284, -178), (297, -136)])
    b += P('M222 -182V-56M152 -128H309M306 -56V-126M318 -116L400 -110', 'none', s=scuro(c, .5), w=3) + rett(194, -116, 18, 6, '#15181d', 3) + rett(280, -116, 18, 6, '#15181d', 3) + linea([(152, -124), (306, -124)], chiaro(c, .25), 3) + linea([(314, -126), (402, -118)], chiaro(c, .25), 4)
    b += cer(403, -98, 13, '#39414d') + cer(404, -98, 10, '#fff6d2') + cer(406, -76, 5, '#f29a35') + rett(0, -104, 8, 26, '#e23a30', 2) + rett(396, -64, 36, 17, '#22272e', 4) + rett(-8, -64, 26, 15, '#22272e', 4) + linea([(420, -64), (424, -116), (400, -118)], '#22272e', 6) + P('M298 -146h16q5 0 5 5v19h-16Z', '#22272e') + rett(140, -52, 156, 9, '#22272e', 3)
    b += P('M36 -44V-62Q40 -88 66 -88H106Q130 -88 136 -62V-44ZM304 -44V-62Q308 -88 332 -88H374Q396 -88 402 -62V-44Z', '#14171b') + ruota(86, -38, 38) + ruota(353, -38, 38) + lampeggiante(166, -216, 36, acceso=acceso) + lampeggiante(240, -216, 36, acceso=acceso)
    return gr(b, x + (420 * s if flip else 0), y, s, flip=flip)


def evo(x, y, s=1, flip=False, carico='', acceso=True):
    """Pick-up EVO Cross 4: bianco con fascia gialla e filo blu, per la squadra, i sacchi e i materiali."""
    c = '#f4f5f6'
    b = pickup(0, 0, 1, c=c, fascia=c, carico=carico, acceso=acceso) + rett(12, -107, 374, 15, '#f0a800') + rett(12, -92, 380, 6, '#1e3a8a') + P('M216 -107V-86M300 -107V-86M150 -107V-86', 'none', s='#8a6a20', w=2)
    return gr(b, x + (420 * s if flip else 0), y, s, flip=flip)


# ---- segnale ISO 7010 E007 (punto di raccolta), dallo stesso pittogramma di static/pittogrammi/iso7010/punto-raccolta.svg
E007 = (
    'm29.772 21.893-7.5945 7.5905 22.091 22.095h-22.08l10.065 10.065h29.682v-29.69l-10.081-10.061v22.091z',
    'm22.178 169.95 7.5905 7.5945 22.095-22.091v22.08l10.065-10.065v-29.682h-29.69l-10.061 10.081h22.091z',
    'm177.73 29.488-7.5905-7.5945-22.095 22.091v-22.08l-10.065 10.065v29.682h29.69l10.061-10.081h-22.091z',
    'm170.13 177.54 7.5945-7.5906-22.092-22.095h22.08l-10.065-10.065h-29.682v29.69l10.081 10.061v-22.091z',
    'm123.14 81.435h-12.701c-5.3996-0.15904-8.4884 3.0501-9.195 7.4104l-0.0738 19.594c0.0102 1.56 0.89469 2.9826 2.8087 2.975 1.9009-9e-3 2.7718-1.4266 2.7859-2.975v-17.981c4e-3 -0.26065 0.72981-0.47672 1.0558-0.48059 0.32944-0.0027 0.98013 0.21232 0.98365 0.48059v51.712c0.0101 1.779 1.6195 3.4194 3.8036 3.4129 2.1793-3e-3 3.7294-1.6377 3.7387-3.4129l0.0135-29.91c0.12117-0.25958 0.6984-0.40194 0.96202-0.39867 0.25936-5e-3 0.86657 0.13421 0.97838 0.39867l0.017 29.91c4e-3 1.779 1.4664 3.4194 3.6506 3.4129 2.1793-3e-3 3.8716-1.6377 3.8764-3.4129v-51.712c4e-3 -0.26065 0.66946-0.47672 0.99072-0.48059 0.32943-0.0027 1.005 0.21232 1.0086 0.48059v17.981c0.0102 1.56 0.76809 2.9826 2.6819 2.975 1.9009-9e-3 2.8973-1.4266 2.9066-2.975l-0.0748-19.594c-0.70659-4.3604-3.7957-7.5694-9.1905-7.4104',
    'm124.28 72.7c0-3.8268-3.1062-6.9282-6.933-6.9282-3.8282 0-6.9293 3.1012-6.9293 6.9282 0 3.8279 3.1012 6.9341 6.9293 6.9341 3.8268 0 6.933-3.1062 6.933-6.9341',
    'm107.03 61.505c0-3.8268-3.1062-6.9282-6.933-6.9282-3.8282 0-6.9293 3.1012-6.9293 6.9282 0 3.8279 3.1012 6.9341 6.9293 6.9341 3.8268 0 6.933-3.1062 6.933-6.9341',
    'm88.632 81.435h-12.701c-5.3996-0.15904-8.4884 3.0501-9.195 7.4104l-0.07382 19.594c0.01017 1.56 0.89469 2.9826 2.8087 2.975 1.901-9e-3 2.7718-1.4266 2.7859-2.975v-17.981c0.0033-0.26065 0.72981-0.47672 1.0558-0.48059 0.32943-0.0027 0.98012 0.21232 0.98365 0.48059v51.712c0.01016 1.779 1.6195 3.4194 3.8036 3.4129 2.1793-3e-3 3.7293-1.6377 3.7387-3.4129l0.01355-29.91c0.12118-0.25958 0.69841-0.40194 0.96202-0.39867 0.25935-5e-3 0.86657 0.13421 0.97837 0.39867l0.01693 29.91c0.0033 1.779 1.4664 3.4194 3.6506 3.4129 2.1793-3e-3 3.8716-1.6377 3.8764-3.4129v-51.712c0.0033-0.26065 0.66944-0.47672 0.99071-0.48059 0.32943-0.0027 1.005 0.21232 1.0086 0.48059v17.981c0.01017 1.56 0.76809 2.9826 2.6819 2.975 1.9009-9e-3 2.8973-1.4266 2.9066-2.975l-0.0748-19.594c-0.7066-4.3604-3.7957-7.5694-9.1905-7.4104',
    'm89.781 72.7c0-3.8268-3.1062-6.9282-6.933-6.9282-3.8282 0-6.9293 3.1012-6.9293 6.9282 0 3.8279 3.1012 6.9341 6.9293 6.9341 3.8268 0 6.933-3.1062 6.933-6.9341',
)


def cartello_raccolta(x, y, righe, s=1, h=300):
    """Cartello verde con il pittogramma E007 (quattro frecce dagli angoli verso le persone) e il nome sotto; (x, y) è la base del palo."""
    a = 196 + 36 * len(righe)
    f = rett(-106, 0, 212, a, '#15603a', 8) + rett(-102, 4, 204, a - 8, '#ffffff', 6) + rett(-97, 9, 194, a - 18, '#237f52', 4) + gr(''.join(P(d, '#ffffff') for d in E007), -95, 4, .95)
    f += ''.join(scritta(t, 0, 212 + i * 34, 33, '#ffffff', largo=180) for i, t in enumerate(righe))
    return ombra(x, y + 2, 60 * s, 8 * s, .3) + gr(rett(-52, -h + 20, 10, h - 20, '#8793a0') + rett(42, -h + 20, 10, h - 20, '#8793a0') + gr(f, 0, -h - a * .35), x, y, s)
