#!/usr/bin/env python3
"""suoni.py: effetti sonori del video «Valanghe», sintetizzati in codice (numpy), senza campioni di terzi.
Scrive in suoni/: vento (ambiente), crepa (il «whumpf» e la frattura), boato (la valanga), bip (ARTVA), scavo (pala).
passaggio.wav e pop.wav vengono dal video «La nebbia» (stesso metodo). Deterministico (seme fisso).
Scritto per Alessandro Cuollo il 10/12/2026."""
import wave
from pathlib import Path
import numpy as np

SR = 44100
rng = np.random.default_rng(29122026)
OUT = Path(__file__).with_name("suoni"); OUT.mkdir(exist_ok=True)


def salva(nome, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    with wave.open(str(OUT / nome), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())


def passabasso(x, fc):
    """filtro a un polo, fc può variare nel tempo (array)"""
    fc = np.broadcast_to(fc, x.shape)
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)):
        s = (1 - a[i]) * x[i] + a[i] * s; y[i] = s
    return y


def env(n, att, dec):
    t = np.arange(n) / SR
    return np.minimum(t / max(att, 1e-4), 1) * np.exp(-np.maximum(t - att, 0) / dec)


# vento: rumore filtrato con raffiche lente (12 s, ripetibile ad anello)
n = SR * 12; t = np.arange(n) / SR
raffica = .55 + .45 * np.sin(2 * np.pi * t / 6) * np.sin(2 * np.pi * t / 2.3 + 1)
v = passabasso(rng.standard_normal(n), 300 + 700 * raffica) * (.4 + .6 * raffica)
v = v * np.minimum(1, np.minimum(t / .5, (12 - t) / .5))
salva("vento.wav", v)

# crepa: tonfo sordo (whumpf) + schiocco secco
n = int(SR * 1.4); t = np.arange(n) / SR
tonfo = np.sin(2 * np.pi * (70 - 25 * t) * t) * env(n, .01, .25)
schiocco = passabasso(rng.standard_normal(n), 3000) * env(n, .002, .05)
salva("crepa.wav", tonfo + .6 * np.roll(schiocco, int(.12 * SR)))

# boato: rombo lungo che cresce e si spegne (5 s)
n = SR * 5; t = np.arange(n) / SR
inv = np.minimum(t / 1.2, 1) * np.exp(-np.maximum(t - 2.2, 0) / 1.1)
r = passabasso(rng.standard_normal(n), 120 + 260 * inv) * inv
salva("boato.wav", r + .25 * passabasso(rng.standard_normal(n), 900) * inv ** 2)

# bip: due impulsi brevi a 2 kHz (segnale di ricerca)
n = int(SR * .5); t = np.arange(n) / SR
b = np.sin(2 * np.pi * 2000 * t) * ((t < .07) | ((t > .2) & (t < .27))) * .6
salva("bip.wav", b * np.minimum(1, (n - np.arange(n)) / 200))

# scavo: tre colpi di pala nella neve
n = int(SR * 1.6); x = np.zeros(n)
for k, t0 in enumerate((0, .5, 1.0)):
    i0 = int(t0 * SR); m = int(.35 * SR)
    x[i0:i0 + m] += passabasso(rng.standard_normal(m), 1400) * env(m, .005, .09)
salva("scavo.wav", x)
print("suoni scritti in", OUT)
