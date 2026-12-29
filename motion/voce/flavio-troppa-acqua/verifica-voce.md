# Verifica voce, flavio-troppa-acqua (29/12/2026, dopo il secondo taglio della «i»)

Esito di scripts/controlla-voce-video.py sull'audio comune a verticale e 16x9: vedi controllo-voce.txt.

sha256 b0c5b9c5325791997aa6d539bfc43174b31b5ca026d034db9c6547be2759dadf 2027-01-06-flavio-troppa-acqua-video.mp4
sha256 1f7537762040e0353e1b02e6287391e3d944a2eef2b0719d97fb89b7fdafbafd 2027-01-06-flavio-troppa-acqua-video-16x9.mp4

## Punti del 112 (forma giusta «l'uno, uno, due»)

Si approva un punto se il riconoscitore dei suoni sente la vocale della parola prima e poi «l», senza «i». Il controllo per frase scrive il numero in cifre e tende a mettergli davanti «il» per abitudine di scrittura: da solo non decide. La misura nello spettro non separa bene una «i» breve dalla «l» di questa voce.

| Minuto | «i» nello spettro | Suoni, finestre brevi | Controllo per frase |
|---|---|---|---|
| 0:40 | 30 ms | e-l in 6 finestre su 6 | nessun articolo scritto |
| 0:53 | 20 ms | a-l in 6 finestre su 6 | scrive «il 112» |

Giunte: nessuno scatto nel segnale attorno ai 14 punti; in diversi punti c'è una pausa di 10-50 ms fra «l» e «uno». Fuori dai tratti rimontati le parole riconosciute coincidono con i sottotitoli come prima.

## Da ascoltare per Alessandro
- 0:53: il controllo per frase scrive «il 112», quello dei suoni sente «l» in tutte le prove.

## Segnalazioni che sono rumore del controllo
- Parole in più a inizio o fine frase: il taglio per frase include la parola vicina.
- Vocali atone, «z» iniziale, «Poi» sentito «boi»: rumore già visto in flavio-campanella-strana.

## Limiti
- Nessun ascolto umano. Un suono simile a «i» di 10-35 ms si vede nello spettro anche nei punti approvati: se all'ascolto si sente «il», l'approvazione non vale.
- Il riconoscitore dei suoni non distingue e/ɛ, o/ɔ, s/z e le doppie.
- testi.txt è ricavato dai sottotitoli, non è il copione usato per generare la voce.

## Esito
APPROVATO PRONUNCIA (controllo automatico; l'ascolto di Alessandro è ancora da fare).
