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
M = '/root/.cache/suoni/Ice_Flow.mp3'   # «Ice Flow», Kevin MacLeod (incompetech.com), CC BY 4.0, 142 s: si ripete due volte
col['musica'] = [{'file': M, 'inizio': 0, 'fine': round(S(11) + .4, 2), 'da': 0, 'entrata': 1.5, 'uscita': 2.5},
                 {'file': M, 'inizio': round(S(11) - 1.2, 2), 'fine': round(S(19) + .4, 2), 'da': 20, 'entrata': 2.5, 'uscita': 2.5},
                 {'file': M, 'inizio': round(S(19) - 1.2, 2), 'fine': round(tot, 2), 'da': 30, 'entrata': 2.5, 'uscita': 3.5}]
ef = []
colpo = lambda f, t, v=0: ef.append({'file': f'suoni/{f}.wav', 'evento': round(t, 2), 'tipo': 'colpo', 'volume': v})
for k in (1, 5, 7, 8, 9, 11, 13, 14, 17, 18, 19): colpo('passaggio', S(k), -3)   # voli della telecamera fra le stazioni
colpo('granelli', S(0) + 1.7)                                           # sale lanciato sul marciapiede
colpo('cristallo', parola(2, 'divide'))                                 # il cristallo si divide in ioni
colpo('granelli', max(parola(8, 'sera'), S(8) + 1.5) + .1, -2)          # la sera, prima del gelo
colpo('pala', parola(9, 'spala') - .1)
colpo('granelli', parola(9, 'sala') + .3, -3)
for w in ('auto', 'ponti', 'piante', 'falde'): colpo('pop', parola(11, w) - .1, -6)   # schede della colonna
colpo('motore', S(14) + 1.0, -8)                                        # il camion spargisale
for w in ('scuole', 'ospedali', 'pubblici'): colpo('granelli', parola(14, w), -6)
colpo('pala', max(parola(15, 'noi') - .2, S(15) + 1.8), -3)
colpo('pop', max(parola(16, 'ferramenta') - .2, S(16) + 1.0), -6)
colpo('pop', parola(16, 'grosso') - .2, -6)
colpo('pala', max(parola(17, 'spala'), S(17) + 1.5))
colpo('granelli', parola(17, 'cucchiaio') + .2)
colpo('scopa', parola(17, 'spazza') + .3)
colpo('versa', max(parola(18, 'acqua') - .4, S(18) + 1.5) + .5, -2)
colpo('cristallo', parola(18, 'gela') - .1, -6)
ef.append({'file': 'suoni/vento.wav', 'inizio': 0, 'fine': round(E(0), 2), 'tipo': 'ambiente', 'entrata': 1, 'uscita': 1.5})
ef.append({'file': 'suoni/vento.wav', 'inizio': round(S(8) + 1, 2), 'fine': round(E(8), 2), 'tipo': 'ambiente', 'entrata': 1.5, 'uscita': 1.5})
ef.append({'file': 'suoni/vento.wav', 'inizio': round(S(10), 2), 'fine': round(E(10), 2), 'tipo': 'ambiente', 'entrata': 1, 'uscita': 1.5})
ef.append({'file': 'suoni/vento.wav', 'inizio': round(S(20), 2), 'fine': round(E(20), 2), 'tipo': 'ambiente', 'entrata': 1, 'uscita': 1.5})
col['effetti'] = sorted(ef, key=lambda e: e.get('evento', e.get('inizio')))
json.dump(col, open('colonna.json', 'w'), ensure_ascii=False, indent=1)
print(len(ef), 'effetti; durata', col['durata'])
