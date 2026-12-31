"""Il tabellone in un solo disegno SVG: lo usano la pagina del gioco e i due PDF, quindi le caselle non possono divergere."""
from art import MAPPA, SCENE, scena
from spiral import ALTEZZA, CENTRI, LARGHEZZA, STRADA

SCURO = '#183951'
# fondo, bordo e simbolo di ogni tipo di casella; il simbolo dice il tipo anche senza il colore
STILE = {'partenza': ('#ffe9a3', '#8a5a00'), 'arrivo': ('#ffe9a3', '#1f7a52'), 'imprevisti': ('#ffe0c0', '#b5471d'),
         'probabilita': ('#d8f3da', '#1d7462'), 'normale': ('#dbedfb', '#446f90')}


def tipo(n, dati):
    if n == 1:
        return 'partenza'
    if n == 36:
        return 'arrivo'
    for t in ('imprevisti', 'probabilita'):
        if n in dati['caselle'][t]:
            return t
    return 'normale'


def simbolo(t, dati):
    """Partenza e arrivo sono tracciati: non tutti i caratteri hanno ▶ e ✓."""
    if t == 'partenza':
        return '<path d="M-4 -6.500L7 0L-4 6.500Z" fill="#fff"/>'
    if t == 'arrivo':
        return '<path d="M-6 .5L-1.500 5L6.500 -5" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>'
    if t == 'normale':
        return '<circle r="4.800" fill="#fff"/>'
    return f'<text y="6" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">{dati["simboli"][t][0]}</text>'


def _albero(x, y, k):
    return (f'<g transform="translate({x} {y}) scale({k})"><rect x="-4" y="14" width="8" height="26" rx="2" fill="#8a5a3a"/>'
            '<circle r="22" fill="#5fae6b"/><circle cx="-13" cy="8" r="13" fill="#7fc474"/><circle cx="12" cy="9" r="13" fill="#4f9c60"/></g>')


def tabellone(dati, prefisso='t'):
    p = prefisso
    strada = 'M' + 'L'.join('%g %g' % tuple(q) for q in STRADA)
    f = [f'<defs><clipPath id="{p}-tondo"><circle r="38"/></clipPath>']
    for s in SCENE:
        f.append(f'<g id="{p}-{s}">{scena(s)}</g>')
    f.append('</defs>')
    f.append(f'<rect width="{LARGHEZZA}" height="{ALTEZZA}" rx="20" fill="#dcefd2"/>')
    f.append(f'<path d="M0 90Q90 60 150 0H20A20 20 0 0 0 0 20ZM{LARGHEZZA} 110Q850 60 800 0H{LARGHEZZA - 20}a20 20 0 0 1 20 20Z'
             f'M{LARGHEZZA} 560Q850 590 800 {ALTEZZA}H{LARGHEZZA - 20}a20 20 0 0 0 20 -20ZM0 600Q30 610 60 {ALTEZZA}H20A20 20 0 0 1 0 {ALTEZZA - 20}Z" fill="#c6e3b8"/>')
    for a in ((44, 44, .9), (96, 34, .6), (886, 46, .95), (834, 34, .6), (890, 604, .95), (836, 622, .6), (632, 332, .45), (330, 372, .55)):
        f.append(_albero(*a))
    for colore, largo, extra in (('#466979', 35, ''), ('#f6e5bb', 28, ''), ('#a38756', 2.5, ' stroke-dasharray="6 9"')):
        f.append(f'<path d="{strada}" fill="none" stroke="{colore}" stroke-width="{largo}" stroke-linecap="round" stroke-linejoin="round"{extra}/>')
    for i, (x, y) in enumerate(CENTRI):
        c = i + 1
        t = tipo(c, dati)
        fondo, bordo = STILE[t]
        f.append(f'<g class="casella c-{t}" data-casella="{c}" transform="translate({x:g} {y:g})"><circle r="41" fill="{fondo}" stroke="{bordo}" stroke-width="4"/>'
                 f'<g clip-path="url(#{p}-tondo)"><use href="#{p}-{MAPPA[c]}" transform="translate(-42 -20) scale(.7)"/></g>'
                 f'<g class="c-num" transform="translate(-25 -27)"><circle r="14.500" fill="#fff" stroke="{bordo}" stroke-width="2.500"/>'
                 f'<text y="6.200" text-anchor="middle" font-size="18" font-weight="700" fill="{SCURO}">{c}</text></g>'
                 f'<g class="c-sim" transform="translate(26 -27)"><circle r="12.500" fill="{bordo}" stroke="#fff" stroke-width="2"/>{simbolo(t, dati)}</g>')
        if t in ('partenza', 'arrivo'):
            nome = dati['simboli'][t][1]
            largo = 74 if t == 'partenza' else 98
            f.append(f'<g class="c-nome" transform="translate(0 42)"><rect x="{-largo / 2:g}" y="-11" width="{largo}" height="22" rx="11" fill="{bordo}" stroke="#fff" stroke-width="2"/>'
                     f'<text y="5.500" text-anchor="middle" textLength="{largo - 14}" lengthAdjust="spacingAndGlyphs" font-size="16" font-weight="700" fill="#fff">{nome}</text></g>')
        f.append('</g>')
    return ''.join(f)


VISTA = f'0 0 {LARGHEZZA} {ALTEZZA}'
