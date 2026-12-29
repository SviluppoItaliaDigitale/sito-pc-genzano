# Verifica voce, flavio-giorno-piu-caldo (29/12/2026, numero rimontato)

Esito di scripts/controlla-voce-video.py sull'audio comune a verticale e 16x9: vedi controllo-voce.txt.

sha256 37ef2f92da9502b50fa1e84ef56e2c8569a87b0122e0f6006e4de5b31b8907c3 2027-01-11-flavio-giorno-piu-caldo-video.mp4
sha256 b85ac35b3a565946e91b719c58d617252cfab1a1642235a54b1388fbd2eb3ad5 2027-01-11-flavio-giorno-piu-caldo-video-16x9.mp4

## Punti del 112 (forma giusta «l'uno, uno, due»)

Nei punti a circa 0:17 e 0:53 la voce diceva «centododici»: il numero è stato rimontato con la stessa voce dell'episodio 8. I due formati hanno la stessa traccia audio (stessa impronta del flusso).

| Minuto | Trascrizione senza cifre |
|---|---|
| 0:17 | «subito l'uno, uno, due» nelle finestre ripetute sui due formati |
| 0:53 | «si chiama l'uno, uno, due»; una finestra (0:48-0:56) rende il primo numero come «l'un o uno», le altre lo danno intero |

Un modello di trascrizione più piccolo, usato come controprova, ripete sillabe in alcune finestre del punto 0:17: il modello medio e quello intermedio no (il medio, in una finestra, scrive il numero in inglese, «one one two»), e lo spettrogramma dei due punti mostra una sola sequenza di tre numeri, senza ripetizioni. Resta un punto da ascoltare.

## Parole sul dizionario

Tutte le righe di testi.txt sono passate da controlla_pronuncia.py (DiPI e pronuncia.tsv): nessuna parola incerta o non verificata. La sola segnalata a rischio è «siede», per la quale il DiPI ammette sia la e aperta sia la chiusa. La voce non è stata rigenerata: nessuna riga nuova nel dizionario.

## Segnalazioni che sono rumore del controllo
- «e sembra confusa», «e le bagna», «le istruzioni», «segue le domande»: il taglio per frase include la parola vicina o ripete quella della frase accanto; la trascrizione dell'audio intero dà la frase giusta.
- «Gensano» per «Genzano»: grafia del riconoscitore.
- «Poi»/«boi», «fare», «lei», «fatica», «chiama», «vigile», «glielo», suono in più dopo «due»: differenze di singoli suoni, con parole riconosciute giuste.
- «Nonna Lina» (0:05): le parole risultano giuste con il sottotitolo come riferimento e col modello medio; il modello intermedio sull'audio intero scrive «Nondalina». È audio non toccato dal rimontaggio: da ascoltare.

## Limiti
- Nessun ascolto umano.
- Il riconoscitore dei suoni non distingue e/ɛ, o/ɔ, s/z e le doppie, e non controlla la sillaba accentata.
- testi.txt è ricavato dai sottotitoli, non è il copione usato per generare la voce.

## Esito
APPROVATO PRONUNCIA (controllo automatico; l'ascolto di Alessandro è ancora da fare).
