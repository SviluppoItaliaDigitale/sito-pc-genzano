# Verifica voce, terremoto-dalla-a-alla-z-3d (30/12/2026, due frasi rimontate)

sha256 488637f9f9070818033e7f0449d33610f6fee6d95bd64b7254db6e24ef519cc6 2026-10-29-terremoto-dalla-a-alla-z-video-3d.mp4

## Che cosa è cambiato
Fra 7:41,9 e 7:43,6 la frase «è un solo numero per ogni terremoto» è diventata «si stima con il sismografo», composta con parole della stessa voce prese da altri punti del video (8:23 e 6:06), musica conservata. L'intonazione è stata poi abbassata («si stima» del 3%, «con il sismografo» del 9%, timbro conservato). Sottotitolo aggiornato. Il resto dell'audio è quello già pubblicato, solo ricodificato.

Fra 8:47 e 8:51 «Così ogni terremoto ha una sola magnitudo, ma tante intensità» è diventata «Così ogni terremoto ha diverse intensità»: parole tolte, «diverse» preso dalla frase seguente (abbassato di altezza) e pause spostate. Aggiornati il sottotitolo e il cartellino, ora «Magnitudo 6.5 · STIMATA» al posto di «UNA SOLA».

## Controllo
scripts/controlla-voce-video.py eseguito sul solo tratto 7:30-8:02 del video nuovo, non su tutto il video; esito in controllo-voce.txt.

| Verifica | Esito |
|---|---|
| Frase nuova, parole (controllo del tratto) | 1,00; fonemi 0,83 |
| Frase nuova, riconoscitore vocale, modelli piccolo e medio | «si stima con il sismografo» in tutte le prove |
| Audio fuori dal tratto cambiato, confronto con l'originale | correlazione minima 0,975, scarto di livello massimo 0,4 dB |
| Clic | nessuno alle giunture; un solo picco a 7:42,6, presente uguale nella registrazione di origine |
| Livello della voce | -16,9 dB, frasi vicine -14,9 e -15,0 (nella stessa voce si va da -13,5 a -17,0) |
| Pronuncia | «sismògrafo» (Vocabolario Treccani; il DiPI non ha la parola), stessa registrazione già pubblicata a 6:06; «stima», «si», «con», «il» piane |

## Frase di 8:47 (tratto 8:38-9:04)

| Verifica | Esito |
|---|---|
| Controllo del tratto | parole 1,00, fonemi 0,89 |
| Riconoscitore vocale, modelli piccolo e medio | «ha diverse intensità» in quattro prove su quattro |
| Giunture (8:49,8 e 8:50,35) | nessun clic; il solo picco a 8:48,9 è quello naturale della registrazione di partenza |
| Pausa dopo «Così» | circa 0,27 s |
| Altezza | «ha» circa 210 Hz, «diverse» 160, «intensità» 125: discesa regolare |
| Livello della voce sola | frase -15,3 dB; «diverse» -19,0 (nella frase d'origine -15,0; «ha» -14,7, «intensità» -17,9): un poco più piano, nella variazione fra parole della stessa frase |
| Accento | «divèrse», registrazione della stessa voce già pubblicata |

Le segnalazioni sui suoni («ogni: I→E», «diverse: d→Uv, E→l») non trovano riscontro nelle trascrizioni. Nel resto del tratto («edifici», «Hai sentito il», «gli», «distruzione») l'audio non è cambiato: taglio per frase e grafie del riconoscitore.

## Segnalazioni che sono rumore del controllo
- «si: ∅→ʎa»: è la coda di «faglia», frase precedente.
- «a→ɐ»: la stessa vocale, grafia del riconoscitore dei suoni.
- «sismografo: O→U»: la «o» finale, atona e a voce bassa, suona un poco più chiusa dopo l'abbassamento; la «ò» accentata resta aperta (ɔ) e i due modelli trascrivono la parola giusta.
- 7:45 (Charles, Richter), 7:51 («quanto» mancante) e 7:56 («quanto» in più, «fanglia»): audio non cambiato, taglio per frase e grafie del riconoscitore; l'originale ritrascritto da 7:54 a 8:02 dà «faglia».

## Limiti
- Nessun ascolto umano.
- Intonazione: mediana circa 185 Hz (la frase sostituita circa 160 Hz); il finale, molto debole, scende a circa 90-97 Hz. Gli effetti dell'abbassamento sul timbro non sono stati ascoltati.
- L'accento di parola non è misurato dal controllo automatico.

## Esito
APPROVATO PRONUNCIA (controllo automatico; l'ascolto di Alessandro è ancora da fare: 7:42 e 8:48).
