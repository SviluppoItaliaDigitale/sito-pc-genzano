#!/usr/bin/env python3
# unisci-fondale.py: rilievo di Stromboli con il fondale. La terra viene dalle tessere a zoom 12
# (rilievo.json, dove il mare è piatto), il mare dalle tessere a zoom 10 (fondale-z10.json, batimetria).
# Le due griglie hanno lo stesso riquadro e lo stesso numero di punti. Riscrive rilievo.json.
import base64, json
import numpy as np
t = json.load(open('rilievo.json')); m = json.load(open('fondale-z10.json'))
def leggi(d):
    a = np.frombuffer(base64.b64decode(d['quote']), dtype='<i2').astype(np.float32) / 10
    return a.reshape(d['righe'], d['colonne'])
T, M = leggi(t), leggi(m)
assert T.shape == M.shape, (T.shape, M.shape)
mare = T <= 1.0
# raccordo: vicino alla costa il fondale z10 è troppo grossolano, lo si porta a 0 con dolcezza
from scipy import ndimage
dist = ndimage.distance_transform_edt(mare) * t['passo_m'][0]          # metri dalla costa
x = np.clip(dist / 900.0, 0, 1); peso = x * x * (3 - 2 * x)             # 900 m di raccordo morbido
fondo = np.minimum(ndimage.gaussian_filter(M, 5), -1.0)                 # liscia la giunzione delle tessere
Z = np.where(mare, -1.0 * (1 - peso) + fondo * peso, T)
Z = np.where(mare, np.minimum(Z, -0.5), Z)
t['quote'] = base64.b64encode(np.round(Z * 10).astype('<i2').tobytes()).decode('ascii')
t['min'], t['max'] = float(Z.min()), float(Z.max())
t['fonte'] = t['fonte'] + ' + fondale dalle tessere a zoom 10'
json.dump(t, open('rilievo.json', 'w'))
print('quote', round(Z.min()), round(Z.max()))
