#!/usr/bin/env python3
# effetti.py: aggiunge a colonna.json musica ed effetti sonori del video «Valanghe», ai tempi delle animazioni di src/valanghe.src.html.
import json, unicodedata
T = json.load(open('tempi.json')); SC = T['scene']; SOT = json.load(open('sottotitoli.json'))
S = lambda k: SC[k]['inizio']; E = lambda k: SC[k]['inizio'] + SC[k]['durata']
norma = lambda w: ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if c.isalnum() and not unicodedata.combining(c))
def parola(k, w):
    for p in SOT[k]['parole']:
        if norma(p['w']) == norma(w) or (norma(p['w']).startswith(norma(w)) and len(norma(w)) > 3): return p['t0']
    raise SystemExit(f'parola {w} non trovata nella scena {k}')
col = json.load(open('colonna.json')); tot = T['totale']; col['durata'] = round(tot, 2)
M = '/root/.cache/suoni/Spellbound.mp3'   # «Spellbound», Kevin MacLeod (incompetech.com), CC BY 4.0, 229 s
col['musica'] = [{'file': M, 'inizio': 0, 'fine': round(tot, 2), 'da': 0, 'entrata': 2.0, 'uscita': 3.5}]
ef = []
colpo = lambda f, t, v=0: ef.append({'file': f'suoni/{f}.wav', 'evento': round(t, 2), 'tipo': 'colpo', 'volume': v})
for k in range(1, 16): colpo('passaggio', S(k), -4)                                 # tagli fra le stazioni
# il distacco dell'anteprima (scena 0) e quello vero (scena 4): stessi tempi della pagina
t0 = max(parola(0, 'attimo') - .3, S(0) + 4.2 + 1.8)
colpo('crepa', t0 - .05, -3); colpo('boato', t0 + .4, -5)
tFr4 = max(parola(4, 'frattura') - .4, S(4) + 3.5)
colpo('crepa', tFr4 - .05, -1); colpo('boato', tFr4 + .5, -3)
colpo('boato', S(13) + .9, -6)                                                       # travolto
colpo('pop', parola(1, 'strati') - .2, -6)
colpo('pop', parola(2, 'fragile') - .3, -6)
for w in ('30', '50'): colpo('pop', parola(6, w) - .4, -6)
colpo('pop', parola(9, 'marcato') - .4, -5)
for w in ('ARTVA', 'sonda', 'pala'): colpo('pop', parola(11, w) - .3, -7)
for i in range(4): colpo('bip', parola(11, 'trasmissione') - .6 + i * 1.1, -14)
colpo('pop', parola(14, 'subito') - .4, -6)
for i in range(4): colpo('bip', parola(15, 'ARTVA') - .4 + i * .9, -12)
colpo('scavo', parola(15, 'pala') + .1, -6)
ef.append({'file': 'suoni/vento.wav', 'inizio': round(S(3), 2), 'fine': round(E(3), 2), 'tipo': 'ambiente', 'entrata': 1, 'uscita': 1.5})
ef.append({'file': 'suoni/vento.wav', 'inizio': 0, 'fine': round(S(0) + 5, 2), 'tipo': 'ambiente', 'entrata': 1.5, 'uscita': 1.5})
col['effetti'] = sorted(ef, key=lambda e: e.get('evento', e.get('inizio')))
json.dump(col, open('colonna.json', 'w'), ensure_ascii=False, indent=1)
print(len(ef), 'effetti; durata', col['durata'])
