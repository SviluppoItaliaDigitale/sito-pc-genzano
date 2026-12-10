#!/usr/bin/env python3
"""suoni.py: effetti sonori del video «Maremoto», sintetizzati in codice (numpy), senza campioni di terzi.
Scrive in suoni/: risacca (ambiente della spiaggia), ritiro (il mare che si ritira), frana (rocce che cadono),
rombo (rumore cupo dal mare, come un treno), onda (la massa d'acqua che arriva), sisma (scossa breve).
passaggio.wav e pop.wav vengono dal video «Valanghe» (stesso metodo). Deterministico (seme fisso).
Scritto per Alessandro Cuollo il 10/12/2026."""
import shutil, wave
from pathlib import Path
import numpy as np

SR = 44100
rng = np.random.default_rng(30122002)
OUT = Path(__file__).with_name("suoni"); OUT.mkdir(exist_ok=True)


def salva(nome, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    with wave.open(str(OUT / nome), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())


def passabasso(x, fc):
    fc = np.broadcast_to(fc, x.shape)
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)):
        s = (1 - a[i]) * x[i] + a[i] * s; y[i] = s
    return y


def env(n, att, dec):
    t = np.arange(n) / SR
    return np.minimum(t / max(att, 1e-4), 1) * np.exp(-np.maximum(t - att, 0) / dec)


# risacca: onde piccole che arrivano sulla riva ogni 4 s circa (12 s, ad anello)
n = SR * 12; t = np.arange(n) / SR
inv = np.zeros(n)
for t0 in (0.3, 4.1, 8.0):
    d = t - t0; inv += np.where(d > 0, np.minimum(d / .8, 1) * np.exp(-np.maximum(d - .8, 0) / 1.4), 0)
x = passabasso(rng.standard_normal(n), 500 + 1800 * np.clip(inv, 0, 1)) * (.25 + inv)
salva("risacca.wav", x * np.minimum(1, np.minimum(t / .5, (12 - t) / .5)))

# ritiro: risucchio che si allontana (3 s)
n = SR * 3; t = np.arange(n) / SR
x = passabasso(rng.standard_normal(n), 1500 * np.exp(-t / 1.2) + 150) * np.minimum(t / .3, 1) * np.exp(-t / 1.4)
salva("ritiro.wav", x)

# frana: rombo con urti di rocce (5 s)
n = SR * 5; t = np.arange(n) / SR
inv = np.minimum(t / .8, 1) * np.exp(-np.maximum(t - 2.5, 0) / 1.0)
x = passabasso(rng.standard_normal(n), 140 + 200 * inv) * inv
for k in range(40):
    i0 = int(rng.uniform(0, 3.6) * SR); m = int(.12 * SR)
    x[i0:i0 + m] += .5 * passabasso(rng.standard_normal(m), 1200) * env(m, .002, .03) * inv[i0]
salva("frana.wav", x)

# rombo: rumore cupo che cresce, come un treno lontano (6 s)
n = SR * 6; t = np.arange(n) / SR
inv = np.minimum(t / 4.5, 1) ** 1.5 * np.minimum(1, (6 - t) / .8)
x = passabasso(rng.standard_normal(n), 90 + 60 * inv) * inv + .2 * np.sin(2 * np.pi * 42 * t) * inv
salva("rombo.wav", x)

# onda: massa d'acqua che arriva e scroscia (4 s)
n = SR * 4; t = np.arange(n) / SR
inv = np.minimum(t / 1.4, 1) ** 2 * np.exp(-np.maximum(t - 1.6, 0) / 1.1)
x = passabasso(rng.standard_normal(n), 300 + 2600 * inv) * inv + .6 * passabasso(rng.standard_normal(n), 120) * inv
salva("onda.wav", x)

# sisma: scossa breve e sorda (2,5 s)
n = int(SR * 2.5); t = np.arange(n) / SR
inv = np.minimum(t / .15, 1) * np.exp(-t / .7)
salva("sisma.wav", passabasso(rng.standard_normal(n), 80) * inv * (1 + .5 * np.sin(2 * np.pi * 7 * t)))

for f in ("passaggio.wav", "pop.wav"):
    shutil.copy(Path(__file__).parent.parent / "valanghe" / "suoni" / f, OUT / f)
print("suoni scritti in", OUT)
