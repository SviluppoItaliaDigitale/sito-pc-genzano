# Verifica voce, allerta-cosa-fare

Esito di scripts/controlla-voce-video.py sulla traccia da pubblicare: vedi `controllo-voce.txt`.
Verticale e 16x9 hanno lo stesso audio: MD5 dell'audio decodificato (PCM 16 bit) d3d0ae8f268a76d82a080993d9e2d6f8 in entrambi, verificato il 2027-01-01.

sha256 c99af0634d151703f20ba5637218ce7af66d02a5cb3e57f664f42dd741b9b383 2026-09-23-allerta-meteo-cosa-fare.mp4
sha256 237af4cf6034de234e9ce2cc2b1ae6878c0339af163eb27e6f791bfd4244fd1d 2026-09-23-allerta-meteo-cosa-fare-16x9.mp4

## Frasi segnalate e decisione

Tutte rilette sui ritagli del video, a velocità normale e a 0,8. Le due segnalate sulle parole sono state rilette anche sulla sola voce, con il riconoscitore dei suoni e con una misura sul segnale.

| Tempo | Segnalazione | Riscontro | Decisione |
|---|---|---|---|
| 0:30 | «seminterrati» sentito «cementerrati» | Il riconoscitore delle parole ripete «cementerrati» anche a 0,8 e sulla sola voce. Il riconoscitore dei suoni, sui ritagli della sola voce, sente «s e m i n t e r r a t i» (una volta «d» per la «t», una volta «i» per la prima «e» a 0,8). L'attacco è un fruscio di circa 0,09 s centrato intorno a 5400 Hz, senza occlusione: nella stessa voce le «s» stanno fra 5200 e 7600 Hz, i suoni «sc» di «conosci» e «asciutti» fra circa 3300 e 3700 Hz. | Rumore del riconoscitore delle parole: la parola detta è «seminterrati». |
| 0:39 | «ponti» sentito «punti» | Il riconoscitore delle parole sente «ponti» nella frase intera e a 0,8, «punti» solo nel ritaglio corto a velocità normale. Il riconoscitore dei suoni sente «p o n t i». Vocale accentata: F1 intorno a 420-450 Hz e F2 intorno a 830-1050 Hz, cioè una «o» chiusa, come vuole il DiPI (una «u» avrebbe F1 sui 300 Hz). | Rumore del controllo. |
| 0:42 | «piano strada» scritto «pianostrada»; «puoi», «arrivi» | Le parole sono quelle del testo. | Solo grafia e scarti di singoli suoni. |
| 0:00, 0:06, 0:09, 0:20, 0:56, 1:00, 1:15, 1:19 e altre con soli suoni | Vocali non accentate, «l» in più, «gli», «kit» | Le parole rilette sono quelle del testo. In «emergenza» il ritaglio dà la «e» accentata aperta, come atteso. | Scarti di singoli suoni. |
| 0:49 | «Se» | A velocità normale il riconoscitore scrive «alerta», a 0,8 «allerta»; la sola voce mostra la «l» doppia (circa 120 ms) e il riconoscitore dei suoni sente la «e» aperta. | Rumore del controllo. |
| 1:11 | «Non usare l'auto» | Le parole rilette sono quelle del testo; il riconoscitore dei suoni inserisce una «l» fra «non» e «usare». | Scarto di un singolo suono. |
| 1:15 | 112 | Detto «uno, uno, due». | Corretto. |

## Da ascoltare (non bloccano)

- 0:30 «seminterrati»: proposta, lasciare; se all'orecchio la prima sillaba suona «ce», si rifà la sola frase.
- 0:09 «zona» e 0:25 «zone»: il controllo automatico non distingue bene la «z» sorda da quella sonora (DiPI: sonora).

## Limiti

- Nessun ascolto umano.
- Il riconoscitore dei suoni non distingue in modo affidabile e/ɛ, o/ɔ, s/z e le doppie, e non controlla la sillaba accentata.

## Esito

Nessuna parola sbagliata trovata.

APPROVATO PRONUNCIA (controllo automatico e riletture mirate; l'ascolto di Alessandro è ancora da fare).
