# Verifica voce, citta-dell-emergenza-3d (28/12/2026)

Esito di scripts/controlla-voce-video.py, rifatto sul file: coincide con controllo-voce.txt (testi.txt: una riga per sottotitolo, numeri come li legge la voce).

sha256 1ea4310b594552ed3e2fecb95c39ef1e385f94c70c07aa4a1c19fbbf3c663261 2026-12-28-citta-dell-emergenza-video-3d.mp4

Dopo la verifica sono cambiate solo le immagini (scena della rianimazione, apostrofi e margini): la traccia audio è identica, byte per byte, a quella controllata nel file 6943da4a8ee4… (MD5 della traccia 39cf275e515c954ed03ea9f2e5733f5e in entrambi).

## Che cosa è cambiato rispetto alla voce già ascoltata
Alessandro ha ascoltato e approvato la versione precedente. Confronto dell'audio frase per frase: le frasi 1 e 3-8 coincidono con quella versione (correlazione 0,999); cambia solo la frase 2 (5,3-8,5 s, «ventiquattro» diventa «trentuno»), che lui **non ha ancora ascoltato**.

## Frase 2 (nuova)
- «trentuno»: scritto «31» dai due riconoscitori di parole (medium e small); fonemi t r e n t u n o, al posto giusto. DiPI non ha il lemma «trentuno»; «trenta» è /ˈtrenta/ (variante ɛ), accento atteso trentùno /trenˈtuno/.
- Taglio: attacco a 5,30 s, pausa dopo i due punti, coda che sfuma prima di 8,5 s; nello spettrogramma nessuna parola troncata.
- «luoghi» (segnalato «l→N»): il riconoscitore di fonemi preferisce una «l» nasalizzata, quasi «nuoghi». Il riconoscitore di parole medium scrive «luoghi» sia sulla frase sia sul brano breve; lo small scrive «luoghi» sul brano lungo e «nuoghi» su quello breve. La versione approvata aveva lo stesso tratto, più marcato (il medium scriveva «nuovi»). Decisione: non è un errore accertato e la resa è migliore di quella approvata. **Da ascoltare: 6,6-8,3 s.**

## Altre frasi segnalate (audio invariato rispetto a quello approvato)
- Frase 1, «può: U→∅»: la semivocale di /ˈpwɔ/ è debole; parole riconosciute tutte. Rumore del controllo.
- Frase 6, «a squadre» sentito «squadre»: la «a» si fonde con la finale di «sfida»; incontro di due vocali uguali. Nessun errore.
- Frase 8, «sul: ∅→I»: un suono in più al confine con «sito»; parole tutte riconosciute. Rumore del controllo.

## Parole sul DiPI
- terremòto /terreˈmɔto/, incèndio /inˈʧɛndjo/, bòsco /ˈbɔsko/, luògo /ˈlwɔɡo/, pròva /ˈprɔva/, telèfono /teˈlɛfono/, succèdere /suʧˈʧɛdere/, Genzano /ʤenˈʦano/, Roma /ˈroma/: trascrizioni lette oggi; per queste nessuna riga nuova in pronuncia.tsv.
- «112»: letto «uno, uno, due».

## Non verificato
- Nessun ascolto a orecchio: il controllo è fatto con riconoscitori, confronto dell'audio e spettrogramma.
- Vocali aperte e chiuse e posizione dell'accento non sono state misurate (manca lo strumento di misura delle vocali); per le frasi invariate vale l'ascolto di Alessandro.
- Script controlla_pronuncia.py assente in questa sessione: DiPI interrogato parola per parola. Diverse parole del testo non hanno un lemma sul DiPI (fra cui città, sito, dito, emergenza, protezione, missione, squadra, interattivo) e non sono state riscontrate su un secondo dizionario.

APPROVATO PRONUNCIA
