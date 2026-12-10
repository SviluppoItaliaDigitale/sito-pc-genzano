#!/usr/bin/env python3
"""suoni.py: effetti sonori del video «La nebbia: guidare in sicurezza», sintetizzati in codice (numpy), senza campioni di terzi.
Scrive in suoni/: passaggio, pop, goccia, motore, frenata, frecce, treno, nebbia (ambiente), sole. Deterministico (seme fisso).
Scritto per Alessandro Cuollo il 10/12/2026."""
import wave
from pathlib import Path
import numpy as np

SR = 44100
rng = np.random.default_rng(10122026)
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
# goccia che si forma: «plic» con altezza che sale, 0,35 s
n = int(.35 * SR); t = np.arange(n) / SR
salva("goccia.wav", np.sin(2 * np.pi * (600 * t + 2600 * t * t)) * np.exp(-t * 14) * np.minimum(1, t / .004))
# auto che passa piano: rombo basso che cresce e cala, 4 s
n = int(4 * SR); t = np.arange(n) / SR
r = filtro_passabanda(rng.standard_normal(n), 95 + 20 * np.sin(2 * np.pi * t * .5), 3.0) + .25 * np.sin(2 * np.pi * 48 * t)
salva("motore.wav", r * np.sin(np.pi * t / 4) ** 1.2)
# frenata morbida su asfalto bagnato: fruscio che cala, 1,3 s
n = int(1.3 * SR); t = np.arange(n) / SR
salva("frenata.wav", filtro_passabanda(rng.standard_normal(n), 1800 - 900 * t / 1.3, 1.5) * inv(n, .05, .6))
# quattro frecce: tic-tac del lampeggiatore, 3 s (85 battiti al minuto)
n = int(3 * SR); x = np.zeros(n); per = 60 / 85
for k in range(int(3 / per * 2)):
    i = int(k * per / 2 * SR); m = int(.012 * SR)
    if i + m < n: x[i:i + m] += filtro_passabanda(rng.standard_normal(m), 2600 if k % 2 == 0 else 1900, 3.0) * np.exp(-np.arange(m) / (m / 3))
salva("frecce.wav", x)
# treno lontano: ritmo dei carrelli sulle rotaie e rombo, 5 s
n = int(5 * SR); t = np.arange(n) / SR
rombo = filtro_passabanda(rng.standard_normal(n), 140, 2.5)
colpi = np.zeros(n)
for k in range(12):
    for d in (0, .16):
        i = int((.3 + k * .38 + d) * SR); m = int(.03 * SR)
        if i + m < n: colpi[i:i + m] += filtro_passabanda(rng.standard_normal(m), 320, 2.0) * np.exp(-np.arange(m) / (m / 4))
salva("treno.wav", (rombo * .6 + colpi * 1.4) * np.sin(np.pi * t / 5) ** 1.3)
# nebbia: soffio basso e immobile, 12 s, senza giunzioni evidenti
n = int(12 * SR); t = np.arange(n) / SR
v = filtro_passabanda(rng.standard_normal(n), 220 + 60 * np.sin(2 * np.pi * t / 6) ** 2, .6) * (0.75 + 0.25 * np.sin(2 * np.pi * t / 4) ** 2)
salva("nebbia.wav", v * inv(n, 1.5, 1.5))
# sole che esce: accordo caldo che si apre, 2,4 s
n = int(2.4 * SR); t = np.arange(n) / SR; x = np.zeros(n)
for k, fr in enumerate([261.63, 329.63, 392.0, 523.25]):
    tt = t - k * .12; on = tt > 0
    x[on] += np.sin(2 * np.pi * fr * tt[on]) * np.minimum(1, tt[on] / .4) * np.exp(-tt[on] * 1.2) * (.8 - k * .1)
salva("sole.wav", x)
print("suoni scritti in", OUT)
# ruote sulla striscia in rilievo: rombo a impulsi (12 m/s su rilievi ogni 0,5 m = 24 colpi al secondo), 2,6 s
n = int(2.6 * SR); t = np.arange(n) / SR
impulsi = (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 24 * t))) * np.exp(-((t * 24) % 1) * 4)
rombo = filtro_passabanda(rng.standard_normal(n), 140, 1.4) * impulsi + 0.6 * np.sin(2 * np.pi * 72 * t) * impulsi
salva("rilievi.wav", rombo * np.minimum(1, t / .12) * np.clip((2.6 - t) / .5, 0, 1))
