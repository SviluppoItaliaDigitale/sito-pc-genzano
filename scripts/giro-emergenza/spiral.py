"""Il tracciato: 36 caselle rotonde a distanza regolare su una spirale. Le stesse coordinate valgono per schermo e stampa."""
from math import cos, dist, pi, sin

N, R, GIRI, CASELLE = 16000, 470, 2.7, 36
DIAMETRO = 85
PUNTI = []
for _i in range(N + 1):
    _t = _i / N
    _r, _a = R * (1 - _t), 2.4 + GIRI * 2 * pi * _t
    PUNTI.append((550 + _r * cos(_a), 425 + .75 * _r * sin(_a)))


def _campiona(passo):
    fuori, ultimo = [0], 0
    for i in range(1, len(PUNTI)):
        if dist(PUNTI[i], PUNTI[ultimo]) >= passo:
            fuori.append(i)
            ultimo = i
        if len(fuori) == CASELLE:
            break
    return fuori


_basso, _alto = 0, 150
for _ in range(28):
    _medio = (_basso + _alto) / 2
    if len(_campiona(_medio)) == CASELLE:
        _basso = _medio
    else:
        _alto = _medio
_ids = _campiona(_basso - .01)
_scelti = [PUNTI[i] for i in _ids]
SEPARAZIONE = min(dist(a, b) for i, a in enumerate(_scelti) for b in _scelti[i + 1:])
assert len(_ids) == CASELLE and SEPARAZIONE > DIAMETRO + 10, 'caselle sovrapposte'
_pad = 62
_x0, _y0 = min(x for x, _ in _scelti) - _pad, min(y for _, y in _scelti) - _pad
LARGHEZZA = round(max(x for x, _ in _scelti) - _x0 + _pad)
ALTEZZA = round(max(y for _, y in _scelti) - _y0 + _pad)


def _sposta(p):
    return [round(p[0] - _x0, 2), round(p[1] - _y0, 2)]


CENTRI = [_sposta(p) for p in _scelti]
STRADA = [_sposta(PUNTI[i]) for i in range(0, _ids[-1], 40)] + [_sposta(PUNTI[_ids[-1]])]
assert all(DIAMETRO / 2 <= x <= LARGHEZZA - DIAMETRO / 2 and DIAMETRO / 2 <= y <= ALTEZZA - DIAMETRO / 2 for x, y in CENTRI)
