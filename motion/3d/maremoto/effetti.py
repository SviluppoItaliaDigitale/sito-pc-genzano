#!/usr/bin/env python3
# effetti.py: aggiunge a colonna.json musica ed effetti sonori del video «Maremoto», ai tempi delle animazioni di src/maremoto.src.html.
import json, unicodedata
T = json.load(open('tempi.json')); SC = T['scene']; SOT = json.load(open('sottotitoli.json'))
S = lambda k: SC[k]['inizio']; E = lambda k: SC[k]['inizio'] + SC[k]['durata']; D = lambda k: SC[k]['durata']
norma = lambda w: ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if c.isalnum() and not unicodedata.combining(c))
def parola(k, w):
    for p in SOT[k]['parole']:
        if norma(p['w']) == norma(w) or (norma(p['w']).startswith(norma(w)) and len(norma(w)) > 3): return p['t0']
    raise SystemExit(f'parola {w} non trovata nella scena {k}')
col = json.load(open('colonna.json')); tot = T['totale']; col['durata'] = round(tot, 2)
M = '/root/.cache/suoni/Healing.mp3'   # «Healing», Kevin MacLeod (incompetech.com), CC BY 4.0, 520 s
col['musica'] = [{'file': M, 'inizio': 0, 'fine': round(tot, 2), 'da': 0, 'entrata': 2.0, 'uscita': 3.5}]
ef = []
colpo = lambda f, t, v=0: ef.append({'file': f'suoni/{f}.wav', 'evento': round(t, 2), 'tipo': 'colpo', 'volume': v})
amb = lambda f, a, b: ef.append({'file': f'suoni/{f}.wav', 'inizio': round(a, 2), 'fine': round(b, 2), 'tipo': 'ambiente', 'entrata': 1, 'uscita': 1.2})
for k in (2, 4, 6, 8, 9, 10, 12, 14, 15): colpo('passaggio', S(k), -4)       # tagli fra gli ambienti (CUT della pagina)
# 0: la spiaggia, il mare si ritira (stessi tempi della pagina)
tRit = max(parola(0, 'ritira') - .6, S(0) + 1.2)
amb('risacca', 0, tRit + .4); colpo('ritiro', tRit, -4)
# 2-3: la massa d'acqua, la faglia
colpo('pop', max(parola(2, 'massa') - .3, S(2) + 1.6), -7)
tFagl = max(parola(3, 'faglia') - .4, S(3) + 2.4)
colpo('sisma', tFagl + .5, -4); colpo('onda', tFagl + 2.2, -9)
# 4-5: Stromboli, le due frane e le onde
tSciara = max(parola(4, 'Sciara') - .9, S(4) + 3.4); tF1 = tSciara + .5
colpo('frana', tF1, -3); colpo('frana', tF1 + 2.4, -6); colpo('onda', tF1 + 2.0, -8)
colpo('pop', max(parola(5, 'Ficogrande') - .6, S(5) + 2.6), -7)
colpo('pop', parola(5, '11') - .5, -7)
# 6-7: dal largo alla costa
colpo('pop', max(parola(6, 'corre') - .4, S(6) + 4.6) + 2.6, -7)
colpo('onda', S(7) + 3.4, -5)
# 8: onda del vento e maremoto
tEnt = max(parola(8, "nell'entroterra") - .6, S(8) + 3.5)
amb('risacca', S(8) + .2, tEnt - 1.4); colpo('onda', max(tEnt - 2.2, S(8) + 1.6), -4)
colpo('pop', max(parola(8, '30-40') - .6, S(8) + 6) + 1.8, -6)
# 9: più onde
colpo('pop', max(parola(9, 'prima') - .3, S(9) + 2.0), -7); colpo('pop', parola(9, 'grande') - .4, -7)
# 10-11: l'onda lontana e i segnali naturali
amb('risacca', S(10) + .2, E(11) - .2)
colpo('sisma', max(parola(11, 'terremoto') - .4, S(11) + 2.0), -5)
colpo('ritiro', max(parola(11, 'ritira') - .5, S(11) + 3.6), -5)
colpo('rombo', max(parola(11, 'rumore') - .4, S(11) + 5.2) - .3, -3)
# 12-15: che cosa fare
colpo('pop', max(parola(12, 'piedi') - .4, S(12) + 1.8), -7)
colpo('pop', max(parola(13, "l'auto") - .4, S(13) + 1.4) + .2, -6)
colpo('pop', max(parola(14, 'largo') - .5, S(14) + 2.2), -7); colpo('pop', parola(14, 'porto') - .4, -7)
colpo('pop', max(parola(15, 'cessato') - .6, S(15) + 1.6), -7)
col['effetti'] = sorted(ef, key=lambda e: e.get('evento', e.get('inizio')))
json.dump(col, open('colonna.json', 'w'), ensure_ascii=False, indent=1)
print(len(ef), 'effetti; durata', col['durata'])
