# Verifica voce, flavio-fumo-in-cucina (29/12/2026, dopo il secondo taglio della «i»)

Esito di scripts/controlla-voce-video.py sull'audio comune a verticale e 16x9: vedi controllo-voce.txt.

sha256 d371d958f18385fb37e76ce0cf02681a21826e79bb5bebf8f1c647aa2201d3b0 2027-01-08-flavio-fumo-in-cucina-video.mp4
sha256 5c74a0a12f5699bd730dea324cbf588b3968a5aa72d97bcbc492d2d7f2af7ab1 2027-01-08-flavio-fumo-in-cucina-video-16x9.mp4

## Punti del 112 (forma giusta «l'uno, uno, due»)

Si approva un punto se il riconoscitore dei suoni sente la vocale della parola prima e poi «l», senza «i». Il controllo per frase scrive il numero in cifre e tende a mettergli davanti «il» per abitudine di scrittura: da solo non decide. La misura nello spettro non separa bene una «i» breve dalla «l» di questa voce.

| Minuto | «i» nello spettro | Suoni, finestre brevi | Controllo per frase |
|---|---|---|---|
| 0:29 | 35 ms | o-l in 2 finestre su 2 | nessuna «il» |
| 0:39 | 25 ms | a-l in 2 finestre su 2 | nessuna «il» |
| 0:53 | 10 ms | a-l in 6 finestre su 6 | nessuna «il» |

Giunte: nessuno scatto nel segnale attorno ai 14 punti; in diversi punti c'è una pausa di 10-50 ms fra «l» e «uno». Fuori dai tratti rimontati le parole riconosciute coincidono con i sottotitoli come prima.

## Da ascoltare per Alessandro
- 0:24-0:26 «senza» sentito con «s»: lo spettrogramma non permette di distinguere «ns» da «nz».
- 0:08 il sottotitolo «Flavio chiamò papà» precede la voce di circa 1 secondo (non è pronuncia).

## Segnalazioni che sono rumore del controllo
- Parole in più a inizio o fine frase: il taglio per frase include la parola vicina.
- Vocali atone, «z» iniziale, «Poi» sentito «boi»: rumore già visto in flavio-campanella-strana.

## Limiti
- Nessun ascolto umano. Un suono simile a «i» di 10-35 ms si vede nello spettro anche nei punti approvati: se all'ascolto si sente «il», l'approvazione non vale.
- Il riconoscitore dei suoni non distingue e/ɛ, o/ɔ, s/z e le doppie.
- testi.txt è ricavato dai sottotitoli, non è il copione usato per generare la voce.

## Esito
APPROVATO PRONUNCIA (controllo automatico; l'ascolto di Alessandro è ancora da fare).
