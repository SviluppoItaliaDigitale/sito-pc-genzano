#!/usr/bin/env python3
"""Prende la casa del video «terremoto in casa» (stessa stanza, mobili e persone in tutta la serie) e la mette
al posto di /*CASA*/ in src/pagina.html, scrivendo src/colli-albani.src.html. Toglie ciò che lì non serve
(crepe, calcinacci, vasi e piatti che cadono, ganci, tetto) e mette le mani con cinque dita."""
import pathlib, sys
qui = pathlib.Path(__file__).resolve().parent.parent
src = (qui.parent / 'terremoto-casa' / 'terremoto-casa.src.html').read_text(encoding='utf-8').split('\n')
pezzi = [(129, 245), (264, 274), (304, 338), (348, 413), (435, 444), (464, 536), (539, 583), (614, 649)]
righe = []
for a, b in pezzi:
    righe += src[a - 1:b]
testo = '\n'.join(righe)
testo = testo.replace('scena.add(', 'gCasa.add(')
vecchia = "      const mano = new THREE.Mesh(new THREE.SphereGeometry(.05 * s, 8, 6), pelle); mano.position.y = -.6 * s; b.add(mano);"
assert vecchia in testo, 'mano non trovata'
testo = testo.replace(vecchia, "      const mano = manoD(sx); mano.position.y = -.57 * s; mano.scale.setScalar(s); b.add(mano); mani.push(mano);")
vecchia = "    const braccia = [];"
assert vecchia in testo
testo = testo.replace(vecchia, "    const braccia = [], mani = [];")
vecchia = "return { root, posa, gambe,"
assert vecchia in testo
testo = testo.replace(vecchia, "PERSONE.push({ mani }); return { root, posa, gambe, mani,")
pagina = (qui / 'src' / 'pagina.html').read_text(encoding='utf-8')
assert pagina.count('/*CASA*/') == 1
(qui / 'src' / 'colli-albani.src.html').write_text(pagina.replace('/*CASA*/', testo), encoding='utf-8')
print('colli-albani.src.html: casa di', len(righe), 'righe')
