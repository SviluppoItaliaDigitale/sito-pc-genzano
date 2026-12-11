#!/usr/bin/env python3
# effetti.py: aggiunge a colonna.json musica ed effetti sonori del video «Colli Albani», ai tempi delle animazioni di src/pagina.html.
import json, unicodedata
T = json.load(open('tempi.json')); SC = T['scene']; SOT = json.load(open('sottotitoli.json'))
S = lambda k: SC[k]['inizio']; E = lambda k: SC[k]['inizio'] + SC[k]['durata']
norma = lambda w: ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if c.isalnum() and not unicodedata.combining(c))
def parola(k, w):
    for p in SOT[k]['parole']:
        if norma(p['w']) == norma(w) or (norma(p['w']).startswith(norma(w)) and len(norma(w)) > 3): return p['t0']
    raise SystemExit(f'parola {w} non trovata nella scena {k}')
dopo = lambda k, w, minimo, anticipo=.3: max(parola(k, w) - anticipo, minimo)
col = json.load(open('colonna.json')); tot = T['totale']; col['durata'] = round(tot, 2)
M = '/root/.cache/suoni/Healing.mp3'   # «Healing», Kevin MacLeod (incompetech.com), CC BY 4.0, 520 s
col['musica'] = [{'file': M, 'inizio': 0, 'fine': round(tot, 2), 'da': 30, 'entrata': 2.0, 'uscita': 3.5}]
ef = []
colpo = lambda f, t, v=0: ef.append({'file': f'suoni/{f}.wav', 'evento': round(t, 2), 'tipo': 'colpo', 'volume': v})
for k in (1, 7, 9, 12, 13): colpo('passaggio', S(k), -4)        # tagli fra gli ambienti (CUT della pagina)
# 0: la vibrazione notturna
tVib = dopo(0, 'bicchiere', S(0) + 1.4, .2); colpo('rombo', tVib - .3, -12); colpo('sisma', tVib - .1, -14)
colpo('pop', dopo(0, 'chat', S(0) + 4, .2) + .1, -8)
# 1-3: il vulcano
colpo('pop', dopo(1, 'Colli', S(1) + 2.4, .2), -9); colpo('pop', dopo(1, 'Genzano', S(1) + 7, .4), -9)
colpo('pop', dopo(2, '36.000', S(2) + 1.4, .5), -9)
tGps = dopo(3, 'GPS', S(3) + 5, .8); colpo('pop', tGps + .35, -9)
# 4-5: gli sciami (scosse piccole)
colpo('sisma', S(4) + 1.2, -16); colpo('sisma', S(4) + 3.5, -16); colpo('sisma', S(4) + 5.8, -16)
colpo('sisma', dopo(5, '1989', S(5) + 1.2, .4), -14)
# 6: il 1806
t1806 = dopo(6, '1806', S(6) + 1.6, .4); colpo('rombo', t1806 - .2, -6); colpo('sisma', t1806, -5)
# 7-8: lo schema
colpo('sisma', dopo(7, 'magnitudo', S(7) + 2.0, .3) - .2, -8); colpo('sisma', S(8) + 1.0, -9)
# 13: la scossa in casa
colpo('rombo', dopo(13, 'correre', S(13) + 1.2, .4) - 1.0, -3); colpo('sisma', S(13) + .4, -3)
# 15: chiusura
colpo('pop', dopo(15, '112', S(15) + 2.6, .5), -8)
col['effetti'] = sorted(ef, key=lambda e: e.get('evento', e.get('inizio')))
json.dump(col, open('colonna.json', 'w'), ensure_ascii=False, indent=1)
print(len(ef), 'effetti; durata', col['durata'])
