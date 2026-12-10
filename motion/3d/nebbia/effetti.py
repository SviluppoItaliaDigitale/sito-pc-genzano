#!/usr/bin/env python3
# effetti.py: aggiunge a colonna.json musica ed effetti sonori del video «La nebbia», ai tempi delle animazioni di src/nebbia.src.html.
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
for k in (3, 5, 6, 11, 12, 13, 14, 15, 16, 19): colpo('passaggio', S(k), -3)          # tagli e voli fra le stazioni
colpo('motore', S(0) + .6, -6)                                         # l'auto scende verso il lago
colpo('goccia', parola(3, 'goccioline') - .1, -2)                      # il vapore diventa goccia
colpo('goccia', parola(4, 'milioni') - .3, -6)
for w in ('1', '50'): colpo('pop', parola(5, w) - .2, -6)
colpo('pop', parola(7, 'muro') - .2, -6)
colpo('pop', parola(9, '50') - .2, -6)
colpo('pop', parola(9, 'vietato') - .2, -6)
colpo('pop', parola(10, 'regola') - .2, -6)
colpo('frenata', parola(11, 'frenata') - .2, -4)
colpo('pop', parola(13, 'successivo') - .2, -6)                       # il paletto che non si vede
colpo('rilievi', parola(14, 'ruote') - .3, -5)                        # le ruote sui rilievi
colpo('pop', parola(15, 'limite') - .3, -6)                          # il pannello luminoso
colpo('motore', S(16) + .8, -8)                                        # chi arriva di fronte
colpo('frecce', parola(17, 'frecce') - .2, -6)
colpo('sole', parola(18, 'sole') - .3, -4)
colpo('treno', parola(19, 'treno') - .6, -6)
ef.append({'file': 'suoni/nebbia.wav', 'inizio': 0, 'fine': round(E(2), 2), 'tipo': 'ambiente', 'entrata': 1.5, 'uscita': 1.5})
ef.append({'file': 'suoni/nebbia.wav', 'inizio': round(S(5), 2), 'fine': round(E(5), 2), 'tipo': 'ambiente', 'entrata': 1, 'uscita': 1.5})
ef.append({'file': 'suoni/nebbia.wav', 'inizio': round(S(7), 2), 'fine': round(E(17), 2), 'tipo': 'ambiente', 'entrata': 1, 'uscita': 2})
col['effetti'] = sorted(ef, key=lambda e: e.get('evento', e.get('inizio')))
json.dump(col, open('colonna.json', 'w'), ensure_ascii=False, indent=1)
print(len(ef), 'effetti; durata', col['durata'])
