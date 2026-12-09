#!/usr/bin/env python3
"""suoni.py: effetti sonori del video «Il sale su neve e ghiaccio», sintetizzati in codice (numpy), senza campioni di terzi.
Scrive in suoni/: passaggio, pop, granelli, pala, scopa, cristallo, vento (ambiente), versa, motore. Deterministico (seme fisso).
Scritto per Alessandro Cuollo il 09/12/2026."""
import wave
from pathlib import Path
import numpy as np

SR = 44100
rng = np.random.default_rng(9122026)
OUT = Path(__file__).with_name("suoni"); OUT.mkdir(exist_ok=True)


def salva(nome, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    with wave.open(str(OUT / nome), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())


def filtro_passabanda(x, f0, q):
    """biquad passa-banda (RBJ) applicato con un ciclo semplice; f0 può variare nel tempo (array)."""
    y = np.zeros_like(x); x1 = x2 = y1 = y2 = 0.0
    f0 = np.broadcast_to(f0, x.shape)
    for i in range(len(x)):
        w0 = 2 * np.pi * f0[i] / SR; a = np.sin(w0) / (2 * q); c = np.cos(w0)
        b0, b2, a0, a1, a2 = a, -a, 1 + a, -2 * c, 1 - a
        yi = (b0 * x[i] + b2 * x2 - a1 * y1 - a2 * y2) / a0
        x2, x1, y2, y1 = x1, x[i], y1, yi
        y[i] = yi
    return y


def inv(n, att, rel):
    t = np.arange(n) / SR; d = n / SR
    return np.minimum(1, t / att) * np.clip((d - t) / rel, 0, 1)


# fruscio di passaggio: rumore con banda che sale e scende, 1,2 s
n = int(1.2 * SR); t = np.arange(n) / SR
f = 400 + 2600 * np.sin(np.pi * t / 1.2) ** 2
salva("passaggio.wav", filtro_passabanda(rng.standard_normal(n), f, 1.2) * np.sin(np.pi * t / 1.2) ** 1.5)
# pop morbido per le schede: sinusoide che scende, 0,18 s
n = int(.18 * SR); t = np.arange(n) / SR
salva("pop.wav", np.sin(2 * np.pi * (900 * t - 1400 * t * t)) * np.exp(-t * 28))
# granelli di sale che cadono: tanti clic corti e acuti, 1,6 s
n = int(1.6 * SR); x = np.zeros(n)
for _ in range(140):
    i = int(rng.uniform(0, n - 600)); m = int(rng.uniform(80, 400))
    x[i:i + m] += rng.standard_normal(m) * np.exp(-np.arange(m) / (m / 5)) * rng.uniform(.2, 1)
x = filtro_passabanda(x, 5200, .9) * inv(n, .08, .4)
salva("granelli.wav", x)
# pala che raschia la neve: rumore medio-basso, 1,4 s
n = int(1.4 * SR); t = np.arange(n) / SR
salva("pala.wav", filtro_passabanda(rng.standard_normal(n), 900 + 300 * np.sin(t * 9), 2.0) * inv(n, .1, .35))
# scopa: fruscio acuto a colpi, 1,8 s
n = int(1.8 * SR); t = np.arange(n) / SR
salva("scopa.wav", filtro_passabanda(rng.standard_normal(n), 3800, 1.4) * (0.4 + 0.6 * np.abs(np.sin(np.pi * t * 2.2))) * inv(n, .1, .3))
# cristallo che si apre: tre note che salgono, morbide, 1,4 s
n = int(1.4 * SR); t = np.arange(n) / SR; x = np.zeros(n)
for k, fr in enumerate([1318.5, 1567.98, 2093.0]):
    tt = t - k * .09; on = tt > 0
    x[on] += np.sin(2 * np.pi * fr * tt[on]) * np.exp(-tt[on] * 4.5) * (.8 - k * .15)
salva("cristallo.wav", x)
# vento della notte: rumore basso che ondeggia, 12 s, si ripete senza giunzioni evidenti
n = int(12 * SR); t = np.arange(n) / SR
v = filtro_passabanda(rng.standard_normal(n), 300 + 180 * np.sin(2 * np.pi * t / 6) ** 2, .7) * (0.6 + 0.4 * np.sin(2 * np.pi * t / 4) ** 2)
salva("vento.wav", v * inv(n, 1.5, 1.5))
# acqua versata dal secchio: rumore medio con gorgoglii, 1,8 s
n = int(1.8 * SR); t = np.arange(n) / SR
g = filtro_passabanda(rng.standard_normal(n), 700 + 500 * np.abs(np.sin(2 * np.pi * t * 7.3)), 1.6)
salva("versa.wav", g * inv(n, .08, .5))
# camion spargisale che passa: rombo basso che cresce e cala, 4 s
n = int(4 * SR); t = np.arange(n) / SR
r = filtro_passabanda(rng.standard_normal(n), 110 + 25 * np.sin(2 * np.pi * t * .5), 3.0) + .3 * np.sin(2 * np.pi * 55 * t)
salva("motore.wav", r * np.sin(np.pi * t / 4) ** 1.2)
print("suoni scritti in", OUT)
