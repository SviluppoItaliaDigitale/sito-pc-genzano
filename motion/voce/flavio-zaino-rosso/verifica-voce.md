# Verifica voce, flavio-zaino-rosso (29/12/2026, dopo il secondo taglio della «i»)

Esito di scripts/controlla-voce-video.py sull'audio comune a verticale e 16x9: vedi controllo-voce.txt.

sha256 5c3bb854a4f47bc9629cec09ad2d05263a0e9a4e21a9854d08c3e6757b88da85 2027-01-02-flavio-zaino-rosso-video.mp4
sha256 1d8bad6df852c80835596e2a8aa445db131c1ea8154b1772fad71d615c62346b 2027-01-02-flavio-zaino-rosso-video-16x9.mp4

## Punti del 112 (forma giusta «l'uno, uno, due»)

Si approva un punto se il riconoscitore dei suoni sente la vocale della parola prima e poi «l», senza «i». Il controllo per frase scrive il numero in cifre e tende a mettergli davanti «il» per abitudine di scrittura: da solo non decide. La misura nello spettro non separa bene una «i» breve dalla «l» di questa voce.

| Minuto | «i» nello spettro | Suoni, finestre brevi | Controllo per frase |
|---|---|---|---|
| 0:53 | 30 ms | a-l in 6 finestre su 6 | nessuna «il» |

Giunte: nessuno scatto nel segnale attorno ai 14 punti; in diversi punti c'è una pausa di 10-50 ms fra «l» e «uno». Fuori dai tratti rimontati le parole riconosciute coincidono con i sottotitoli come prima.

## Segnalazioni che sono rumore del controllo
- Parole in più a inizio o fine frase: il taglio per frase include la parola vicina.
- Vocali atone, «z» iniziale, «Poi» sentito «boi»: rumore già visto in flavio-campanella-strana.

## Limiti
- Nessun ascolto umano. Un suono simile a «i» di 10-35 ms si vede nello spettro anche nei punti approvati: se all'ascolto si sente «il», l'approvazione non vale.
- Il riconoscitore dei suoni non distingue e/ɛ, o/ɔ, s/z e le doppie.
- testi.txt è ricavato dai sottotitoli, non è il copione usato per generare la voce.

## Esito
APPROVATO PRONUNCIA (controllo automatico; l'ascolto di Alessandro è ancora da fare).
