"""Le quattro pedine a forma di mezzo (96 × 60): stesso disegno sullo schermo e sui cartoncini da ritagliare."""
from disegno import Foglio

COLORI = ['#1465b0', '#b4333e', '#6c3e99', '#14775d']
SCURO = '#152c42'


def pedina(i, numero=True):
    c, d = COLORI[i], Foglio(96, 60)
    d.rett(9, 8, 79, 8, SCURO, SCURO, r=3)
    vetro = '#bfe3ff'
    if i == 0:      # fuoristrada
        d.poligono([9, 16, 9, 38, 19, 49, 53, 49, 70, 37, 84, 37, 90, 27, 90, 16], c, SCURO, 2)
        d.rett(18, 34, 21, 12, vetro, SCURO, r=1)
        d.poligono([43, 46, 53, 46, 65, 35, 43, 35], vetro, SCURO, 2)
        d.rett(6, 23, 9, 13, '#fff5ce', SCURO, r=1)
    elif i == 1:    # pickup con cassone
        d.rett(14, 32, 26, 10, '#f4cc62', SCURO)
        d.poligono([8, 17, 8, 33, 45, 33, 45, 48, 69, 48, 81, 35, 91, 32, 91, 17], c, SCURO, 2)
        d.poligono([50, 44, 66, 44, 76, 34, 50, 34], vetro, SCURO, 2)
    elif i == 2:    # autobotte
        d.rett(8, 17, 53, 31, c, SCURO, r=14)
        d.rett(63, 17, 25, 33, c, SCURO, r=3)
        d.poligono([68, 46, 82, 46, 83, 34, 68, 34], vetro, SCURO, 2)
        d.rett(16, 37, 38, 6, '#f1f2eb', SCURO, r=3)
    else:           # furgone
        d.poligono([8, 17, 8, 48, 57, 48, 73, 43, 88, 31, 91, 17], c, SCURO, 2)
        d.poligono([60, 43, 71, 40, 81, 31, 60, 31], vetro, SCURO, 2)
        d.rett(14, 34, 34, 9, '#f2f4ee', SCURO)
    d.rett(13, 20, 68, 5, '#ffde5c', None, r=1)
    d.rett(48 if i != 2 else 68, 49, 12, 5, '#1ea7ee', SCURO, r=1)
    for x in (24, 75):
        d.cerchio(x, 12, 9, SCURO, SCURO, 1.4)
        d.cerchio(x, 12, 3.8, '#dbe5ed')
    if numero:
        d.cerchio(30, 31, 11, '#ffffff', SCURO, 1.5)
        d.grezzo(f'<text x="30" y="34.2" text-anchor="middle" font-size="15" font-weight="700" fill="{SCURO}">{i + 1}</text>')
    return d.svg()
