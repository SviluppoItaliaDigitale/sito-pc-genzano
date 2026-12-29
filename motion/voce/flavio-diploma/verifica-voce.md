# Verifica voce, flavio-diploma (29/12/2026, numero rimontato)

Esito di scripts/controlla-voce-video.py sull'audio comune a verticale e 16x9: vedi controllo-voce.txt.

sha256 7219d5d0ac06bde7a9720857f507253346b5469991733755de6943a2e6ff0759 2027-01-12-flavio-diploma-video.mp4
sha256 70a866b8d1d0db53972a10fd7e1af82bdb03ae005e967054cf461afb27c954c6 2027-01-12-flavio-diploma-video-16x9.mp4

## Punti del 112 (forma giusta «l'uno, uno, due»)

| Minuto | Suoni, finestre brevi | Controllo per frase |
|---|---|---|
| 0:41 | l-u in 6 finestre su 6 | scrive «L'1-1-2» |
| 0:53 | a-l in 6 finestre su 6 | nessuna «il» |

Giunte: il numero è continuo fra «l» e «uno», senza pause e senza scatti nel segnale.
Sottotitoli: nei tratti spostati l'inizio delle frasi sta entro 0,3 s dalla voce (soglia 0,5 s). Fuori dai tratti rimontati o spostati l'audio coincide con quello di partenza.

## Da ascoltare per Alessandro
- 0:34 «Non sono un soccorritore!»: in un giro precedente il riconoscitore delle parole aveva sentito «Non solo»; quello dei suoni non decide fra «n» e «l». Non è un errore certo.

## Segnalazioni che sono rumore del controllo
- Parole in più o in meno a inizio o fine frase: il taglio per frase include la parola vicina.
- Vocali atone, «b» dopo «due», «Poi» sentito «boi»: rumore del riconoscitore dei suoni.

## Limiti
- Nessun ascolto umano.
- Il riconoscitore dei suoni non distingue e/ɛ, o/ɔ, s/z e le doppie.
- testi.txt è ricavato dai sottotitoli, non è il copione usato per generare la voce.

## Esito
APPROVATO PRONUNCIA (controllo automatico; l'ascolto di Alessandro è ancora da fare).
