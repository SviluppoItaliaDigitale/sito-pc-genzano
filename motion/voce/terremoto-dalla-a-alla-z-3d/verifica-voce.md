# Verifica voce, terremoto-dalla-a-alla-z-3d (30/12/2026, una frase rimontata)

sha256 71ab2aef7f1c4be59e9f42b0da0f39cc0d38d0655969c935868624b42b069e56 2026-10-29-terremoto-dalla-a-alla-z-video-3d.mp4

## Che cosa è cambiato
Fra 7:41,9 e 7:43,6 la frase «è un solo numero per ogni terremoto» è diventata «si stima con il sismografo», composta con parole della stessa voce prese da altri punti del video (8:23 e 6:06), musica conservata. L'intonazione è stata poi abbassata («si stima» del 3%, «con il sismografo» del 9%, timbro conservato). Sottotitolo aggiornato. Il resto dell'audio è quello già pubblicato, solo ricodificato.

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
APPROVATO PRONUNCIA (controllo automatico; l'ascolto di Alessandro è ancora da fare).
