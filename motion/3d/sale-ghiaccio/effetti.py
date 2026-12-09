#!/usr/bin/env python3
# effetti.py: aggiunge a colonna.json musica ed effetti sonori, ai tempi delle animazioni (gli stessi di sale-ghiaccio.src.html).
import json, unicodedata
T = json.load(open('tempi.json')); SC = T['scene']; SOT = json.load(open('sottotitoli.json'))
S = lambda k: SC[k]['inizio']; E = lambda k: SC[k]['inizio'] + SC[k]['durata']
norma = lambda w: ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if c.isalnum() and not unicodedata.combining(c))
def parola(k, w):
    for p in SOT[k]['parole']:
        if norma(p['w']) == norma(w) or (norma(p['w']).startswith(norma(w)) and len(norma(w)) > 3): return p['t0']
    raise SystemExit(f'parola {w} non trovata nella scena {k}')
col = json.load(open('colonna.json')); tot = T['totale']; col['durata'] = round(tot, 2)
M = '/root/.cache/suoni/Ice_Flow.mp3'   # «Ice Flow», Kevin MacLeod (incompetech.com), CC BY 4.0, 142 s: si ripete dalla scena 12
col['musica'] = [{'file': M, 'inizio': 0, 'fine': round(S(12) + .4, 2), 'da': 0, 'entrata': 1.5, 'uscita': 2.5},
                 {'file': M, 'inizio': round(S(12) - 1.2, 2), 'fine': round(tot, 2), 'da': 30, 'entrata': 2.5, 'uscita': 3.5}]
ef = []
colpo = lambda f, t, v=0: ef.append({'file': f'suoni/{f}.wav', 'evento': round(t, 2), 'tipo': 'colpo', 'volume': v})
for k in (1, 5, 7, 8, 10, 12, 13): colpo('passaggio', S(k), -3)        # voli della telecamera fra le stazioni
colpo('granelli', S(0) + 1.7)                                           # sale lanciato sul marciapiede
colpo('cristallo', parola(2, 'divide'))                                 # il cristallo si divide in ioni
colpo('pala', parola(8, 'spala') - .1)
colpo('granelli', parola(8, 'sala') + .3, -3)
for w in ('auto', 'ponti', 'piante', 'falde'): colpo('pop', parola(10, w) - .1, -6)   # schede della colonna
colpo('pala', max(parola(13, 'spala'), S(13) + 1.5))
colpo('granelli', parola(13, 'cucchiaio') + .2)
colpo('scopa', parola(13, 'spazza') + .3)
ef.append({'file': 'suoni/vento.wav', 'inizio': 0, 'fine': round(E(0), 2), 'tipo': 'ambiente', 'entrata': 1, 'uscita': 1.5})
ef.append({'file': 'suoni/vento.wav', 'inizio': round(S(9), 2), 'fine': round(E(9), 2), 'tipo': 'ambiente', 'entrata': 1, 'uscita': 1.5})
col['effetti'] = sorted(ef, key=lambda e: e.get('evento', e.get('inizio')))
json.dump(col, open('colonna.json', 'w'), ensure_ascii=False, indent=1)
print(len(ef), 'effetti; durata', col['durata'])
