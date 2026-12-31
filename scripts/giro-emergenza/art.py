"""Le quattordici scene disegnate per le caselle (120 × 76), una per argomento del gioco."""
from disegno import Foglio

SCURO = '#183951'
SCENE = ['home', 'school', 'storm', 'flood', 'quake', 'fire', 'bag', 'radio', 'ambulanza', 'pompieri', 'park', 'safe', 'phone', 'wind']
# Le scene ricordano gli argomenti: non anticipano la carta, che esce sempre dal mazzo mescolato.
MAPPA = {1: 'home', 2: 'bag', 3: 'quake', 4: 'radio', 5: 'storm', 6: 'school', 7: 'phone', 8: 'flood', 9: 'park', 10: 'bag',
         11: 'fire', 12: 'ambulanza', 13: 'radio', 14: 'wind', 15: 'home', 16: 'phone', 17: 'storm', 18: 'pompieri', 19: 'school',
         20: 'quake', 21: 'park', 22: 'bag', 23: 'flood', 24: 'ambulanza', 25: 'radio', 26: 'fire', 27: 'home', 28: 'phone',
         29: 'wind', 30: 'pompieri', 31: 'bag', 32: 'storm', 33: 'park', 34: 'flood', 35: 'school', 36: 'safe'}


def scena(tipo):
    d = Foglio(120, 76)

    def rett(x, y, w, h, fondo, bordo=SCURO, s=1.6, r=2):
        d.rett(x, y, w, h, fondo, bordo, s, r)

    def cerchio(x, y, r, fondo, bordo=SCURO, s=1.6):
        d.cerchio(x, y, r, fondo, bordo, s)

    def poli(c, fondo, bordo=SCURO, s=1.7):
        d.poligono(c, fondo, bordo, s)

    def linea(a, b, c, e, colore=SCURO, s=2):
        d.linea(a, b, c, e, colore, s)

    def nuvola(x, y, colore='#f5fbff'):
        for dx, dy, r in ((-8, 0, 7), (0, 5, 10), (10, 0, 8)):
            cerchio(x + dx, y + dy, r, colore, None)
        rett(x - 12, y - 5, 29, 8, colore, None, r=3)

    def albero(x, y, k=1):
        rett(x - 2 * k, y, 5 * k, 14 * k, '#a5653d', r=1)
        cerchio(x, y + 20 * k, 12 * k, '#48ba75')
        cerchio(x - 7 * k, y + 16 * k, 7 * k, '#89cf5d')
        cerchio(x + 6 * k, y + 16 * k, 7 * k, '#5dba64')

    def fondo(cielo='#c5eafb', terra='#8dd19b', sole=True):
        # Il cielo e il prato escono dal riquadro: il cerchio della casella li ritaglia senza lasciare angoli vuoti.
        rett(-20, 0, 160, 110, cielo, None, r=0)
        if sole:
            cerchio(94, 59, 12, '#ffd85b', None)
        nuvola(24, 58)
        rett(-20, -40, 160, 59, terra, None, r=0)

    def casa(x, y, w, h, muro, tetto):
        rett(x, y, w, h, muro)
        poli([x - 5, y + h, x + w / 2, y + h + 16, x + w + 5, y + h], tetto)
        rett(x + w * .43, y, 10, h * .5, '#b17f53')
        rett(x + 5, y + h * .45, 11, 11, '#e1faff')
        rett(x + w - 16, y + h * .45, 11, 11, '#e1faff')

    def persona(x, y, colore='#f8b13f', k=1):
        linea(x - 4 * k, y + 9 * k, x - 5 * k, y, s=3 * k)
        linea(x + 4 * k, y + 9 * k, x + 5 * k, y, s=3 * k)
        linea(x - 7 * k, y + 17 * k, x - 11 * k, y + 9 * k, s=2.4 * k)
        linea(x + 7 * k, y + 17 * k, x + 11 * k, y + 9 * k, s=2.4 * k)
        rett(x - 7 * k, y + 9 * k, 14 * k, 12 * k, colore, r=3)
        cerchio(x, y + 26 * k, 6 * k, '#f9d1a1')

    def mezzo(ambulanza):
        fondo('#c5eafa', '#97cf92')
        rett(-20, -40, 160, 56, '#7f929e', None, r=0)
        corpo = '#fffbea' if ambulanza else '#ed6146'
        rett(17, 18, 56, 29, corpo, r=4)
        rett(74, 18, 28, 25, corpo, r=4)
        poli([76, 41, 91, 41, 100, 31, 76, 31], '#91dbee')
        rett(18, 16, 84, 6, '#a4b2bb')
        rett(40, 47, 18, 5, '#2baae2')
        for x in (32, 88):
            cerchio(x, 16, 8, SCURO)
            cerchio(x, 16, 3, '#e7f2ef', None)
        if ambulanza:
            rett(37, 24, 6, 19, '#00a4bc', None)
            rett(30, 30.5, 20, 6, '#00a4bc', None)
        else:
            rett(25, 27, 40, 9, '#ffd75c')
            linea(32, 31.5, 58, 31.5, '#af5a38')

    if tipo == 'home':
        fondo(); casa(38, 15, 43, 30, '#ffe8ae', '#e85a4e'); albero(21, 11, .75); albero(100, 10, .65)
    elif tipo == 'school':
        fondo('#b9e8fc', '#9bd08c'); rett(25, 13, 70, 37, '#ffde75'); poli([20, 50, 59, 66, 100, 50], '#3e94d6'); rett(54, 13, 13, 22, '#745c5b')
        for x in (33, 75):
            rett(x, 33, 13, 11, '#e8faff')
        persona(36, 4, '#ee6954', .7); persona(86, 4, '#8366c6', .65)
    elif tipo == 'storm':
        fondo('#9fafcf', '#71b67e', sole=False); nuvola(39, 53, '#65798f'); nuvola(75, 54, '#526b88')
        poli([60, 53, 43, 33, 56, 33, 48, 14, 77, 41, 62, 41], '#ffcf45', '#d18b26')
        for x in (19, 30, 85, 96, 107):
            linea(x, 39, x - 6, 29, '#1f5fae')
    elif tipo == 'flood':
        fondo('#b8e4f9', '#81c9a0'); casa(38, 15, 42, 30, '#ffe3ad', '#e76e56'); rett(-20, -40, 160, 67, '#4eadd6', None, r=0)
        for y in (-6, 5, 14, 22):
            for x in (8, 38, 68, 98):
                linea(x, y, x + 16, y + 1, '#e8fcff', 1.8)
    elif tipo == 'quake':
        fondo(); casa(26, 13, 43, 32, '#f6c982', '#e88551'); casa(76, 15, 26, 22, '#ffe3a2', '#498fc4')
        d.spezzata([49, 44, 44, 36, 51, 30, 45, 23, 50, 14], '#684d41', 3.4)
        for x, v in ((12, 1), (106, -1)):
            linea(x, 47, x - 4 * v, 53, '#c2541f', 3); linea(x - 2 * v, 38, x - 8 * v, 40, '#c2541f', 3)
    elif tipo == 'fire':
        fondo('#ffd9bb', '#8abd83', sole=False); casa(19, 14, 40, 30, '#ffcf8a', '#c96a54'); nuvola(40, 60, '#8b8b98')
        poli([70, 13, 60, 29, 72, 48, 78, 35, 84, 57, 99, 36, 102, 19, 95, 10], '#f55c3b', '#b74231')
        poli([77, 13, 74, 26, 84, 39, 90, 25, 95, 14], '#ffd44b', None)
    elif tipo == 'bag':
        fondo('#e1d7fa', '#92d3b1', sole=False); rett(36, 14, 48, 46, '#ffb73f', r=9); rett(47, 58, 26, 5, '#cf663c'); rett(43, 21, 34, 19, '#ffe492', r=5)
        linea(42, 50, 79, 50, '#ad663b'); rett(89, 12, 13, 31, '#61a9e3', r=4); rett(91, 43, 9, 5, '#276e9b')
        cerchio(20, 25, 10, '#f5fff4'); linea(15, 25, 25, 25, '#238053', 3); linea(20, 20, 20, 30, '#238053', 3)
    elif tipo == 'radio':
        fondo('#f6dea4', '#8bcf9c', sole=False); linea(35, 54, 25, 70, '#294c69', 3); rett(25, 18, 70, 36, '#657fa9', r=6); rett(33, 40, 30, 9, '#e9f8ef')
        cerchio(78, 36, 11, '#c8dff1'); cerchio(78, 36, 4, '#405e83')
        for y in (25, 31):
            linea(33, y, 58, y, '#22384f')
    elif tipo in ('ambulanza', 'pompieri'):
        mezzo(tipo == 'ambulanza')
    elif tipo == 'park':
        fondo('#c2e8ff', '#91d08e'); albero(24, 9, 1.1); albero(92, 11, 1.1); linea(45, 14, 45, 4); linea(72, 14, 72, 4)
        persona(59, 14, '#e16e62', .9); rett(41, 12, 37, 6, '#cd8f50')
    elif tipo == 'safe':
        # Punto di raccolta: cartello verde con le quattro frecce verso il gruppo di persone.
        fondo('#c0ecfa', '#8ace99'); linea(60, 0, 60, 20, '#5b6b76', 4); rett(38, 20, 44, 44, '#1f7a52', '#ffffff', 2.4, r=4)
        for x, k in ((53, .42), (67, .42), (60, .5)):
            cerchio(x, 42 + 13 * k, 5.4 * k, '#ffffff', None); rett(x - 6 * k, 42 - 13 * k, 12 * k, 20 * k, '#ffffff', None, r=1.6)
        for px, py, sx, sy in ((42, 60, 1, -1), (78, 60, -1, -1), (42, 24, 1, 1), (78, 24, -1, 1)):
            poli([px + 6 * sx, py + 6 * sy, px + 6 * sx, py + .5 * sy, px + .5 * sx, py + 6 * sy], '#ffffff', None)
            linea(px, py, px + 4 * sx, py + 4 * sy, '#ffffff', 2)
        persona(23, 6, '#f0a441', .8); persona(97, 6, '#e56851', .8)
    elif tipo == 'phone':
        fondo('#bfeaf4', '#98d5a4', sole=False); rett(41, 8, 38, 58, '#325473', r=7); rett(45, 17, 30, 41, '#e9fbff', None, r=3); cerchio(60, 12.5, 2, '#8dc5e4', None)
        d.grezzo('<path d="M52.500 25.500c-2 1.500-2.500 4-1.200 7.300 2.200 5.400 6.300 9.600 11.700 11.900 3.300 1.400 5.900.8 7.300-1.200l.9-1.300c.5-.8.3-1.700-.5-2.200l-4.300-2.500c-.7-.4-1.600-.3-2.100.3l-1.400 1.600c-2.600-1.300-4.700-3.400-6-6l1.600-1.400c.6-.5.7-1.400.3-2.100l-2.500-4.300c-.5-.8-1.500-1-2.300-.5z" fill="#147a5d"/>')
    elif tipo == 'wind':
        fondo('#c9def6', '#86c991', sole=False); albero(40, 9, 1)
        for x, y, w in ((14, 60, 40), (62, 52, 34), (66, 36, 30)):
            d.grezzo(f'<path d="M{x} {76 - y}h{w}a5 5 0 1 0-5-5" fill="none" stroke="#3f7299" stroke-width="3" stroke-linecap="round"/>')
        poli([84, 14, 97, 26, 104, 14, 92, 8], '#f4b65d', '#9f6b3b')
    else:
        raise ValueError(tipo)
    return d.svg()
