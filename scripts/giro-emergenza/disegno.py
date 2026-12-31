"""Tavolozza minima per i disegni del gioco: stesse coordinate dei disegni originali (origine in basso a sinistra),
in uscita SVG pulito, uguale per la pagina e per la stampa. Solo libreria standard."""


def n(v):
    return ('%.2f' % v).rstrip('0').rstrip('.').replace('-0', '0') if abs(v) < .005 else ('%.2f' % v).rstrip('0').rstrip('.')


class Foglio:
    """Raccoglie le forme; y cresce verso l'alto, come sulla carta."""

    def __init__(self, larghezza, altezza):
        self.w, self.h, self.pezzi = larghezza, altezza, []

    def _bordo(self, colore, spessore):
        return f' stroke="{colore}" stroke-width="{n(spessore)}"' if colore else ''

    def rett(self, x, y, w, h, fondo, bordo=None, s=1.6, r=2):
        self.pezzi.append(f'<rect x="{n(x)}" y="{n(self.h - y - h)}" width="{n(w)}" height="{n(h)}"'
                          + (f' rx="{n(r)}"' if r else '') + f' fill="{fondo}"{self._bordo(bordo, s)}/>')

    def cerchio(self, x, y, r, fondo, bordo=None, s=1.6):
        self.pezzi.append(f'<circle cx="{n(x)}" cy="{n(self.h - y)}" r="{n(r)}" fill="{fondo}"{self._bordo(bordo, s)}/>')

    def _punti(self, c):
        return ' '.join(f'{n(c[i])},{n(self.h - c[i + 1])}' for i in range(0, len(c), 2))

    def poligono(self, coord, fondo, bordo=None, s=1.7):
        giunto = ' stroke-linejoin="round"' if bordo else ''
        self.pezzi.append(f'<polygon points="{self._punti(coord)}" fill="{fondo}"{self._bordo(bordo, s)}{giunto}/>')

    def linea(self, x1, y1, x2, y2, colore, s=2):
        self.pezzi.append(f'<path d="M{n(x1)} {n(self.h - y1)}L{n(x2)} {n(self.h - y2)}" fill="none" stroke="{colore}"'
                          f' stroke-width="{n(s)}" stroke-linecap="round"/>')

    def spezzata(self, coord, colore, s):
        self.pezzi.append(f'<polyline points="{self._punti(coord)}" fill="none" stroke="{colore}" stroke-width="{n(s)}"'
                          ' stroke-linecap="round" stroke-linejoin="round"/>')

    def grezzo(self, svg):
        self.pezzi.append(svg)

    def svg(self):
        return ''.join(self.pezzi)
