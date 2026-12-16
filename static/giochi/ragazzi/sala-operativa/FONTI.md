# Sala operativa: fonti e verifiche

Verifica fatta il **16/12/2026** leggendo le fonti primarie in sessione. Ogni regola del gioco sta in `dati.js` (campo `spiega` e `FONTI`/`RUOLI`).

| Fatto usato nel gioco | Fonte primaria | Pagina / passo | Letta il |
|---|---|---|---|
| Il Sindaco è autorità territoriale di protezione civile e vigila sullo svolgimento integrato delle attività | D.Lgs. 1/2018, art. 6, comma 1 (Normattiva, testo in vigore dal 27/02/2020) | «in qualità di autorità territoriali di protezione civile» | 16/12/2026 |
| Il Comune cura la pianificazione di protezione civile e la **direzione dei soccorsi in ambito comunale**; il Sindaco adotta provvedimenti urgenti per l'incolumità pubblica; se l'evento supera i mezzi comunali chiede l'intervento alla Regione | D.Lgs. 1/2018, art. 12 (Normattiva) | comma 1 (direzione dei soccorsi funzione dei Comuni), comma 2 lett. f) (primi soccorsi) e lett. h) (impiego del volontariato comunale), comma 5 (provvedimenti urgenti del Sindaco); art. 32 (Gruppi comunali) | 16/12/2026 |
| Il COC (Centro Operativo Comunale) | Piano comunale di protezione civile, non il D.Lgs. 1/2018 | — | 16/12/2026 |
| I volontari di protezione civile non possono fare servizi di polizia stradale né regolazione del traffico; limitati compiti di informazione solo su misure deliberate dalle autorità, a supporto della Polizia Locale; niente palette dirigitraffico; richiamo agli artt. 11 e 12 del Codice della Strada | Circolare del DPC del 6 agosto 2018 «Manifestazioni pubbliche: precisazioni sull'attivazione e l'impiego del volontariato di protezione civile» (protezionecivile.gov.it) | testo: «totalmente preclusa la facoltà di svolgere servizi di polizia stradale e regolazione del traffico veicolare» | 16/12/2026 |
| Il soccorso tecnico urgente (persone intrappolate, crolli, incendi, strutture pericolanti) spetta al Corpo nazionale dei vigili del fuoco | D.Lgs. 139/2006, art. 24 (Normattiva) | commi 1 e 2 | 16/12/2026 |
| Il soccorso sanitario di emergenza passa dalla centrale operativa del numero unico «118» | DPR 27 marzo 1992 (GU n. 76 del 31/03/1992), art. 3 | «Il sistema di allarme sanitario è assicurato dalla centrale operativa, cui fa riferimento il numero unico telefonico nazionale 118» (verifica su fonte secondaria: il testo su Normattiva restituisce una pagina di errore; da rileggere sulla Gazzetta Ufficiale) | 16/12/2026 |
| Livelli di allerta: gialla, arancione, rossa, con criticità ordinaria, moderata, elevata; Zone di allerta del Lazio (A–G, F = Bacini Costieri Sud) | Bollettino di criticità idrogeologica ed idraulica del Centro Funzionale Regionale Lazio (12/10/2026) e Allertamento 17/09/2026 (regione.lazio.it) | legenda delle zone e delle criticità | 16/12/2026 |
| Fasi operative: con allerta gialla/arancione il Comune attiva almeno **attenzione**, con allerta rossa almeno **preallarme**; l'**allarme** coincide con la gestione dell'emergenza | Indicazioni operative del DPC del 10/02/2016, Allegato 2 (pag. 1); DGR Lazio 865/2019 (BURL n. 99 del 10/12/2019) per vento e neve | «non avviene in maniera automatica, ma deve essere dichiarata»: la fase la decide il Sindaco | 16/12/2026 |
| Per i temporali non è prevista l'allerta rossa | DGR Lazio 865/2019, pagg. 3-4 | «Non è previsto un livello di criticità idrogeologica elevata, ovvero Allerta Rossa, per temporali» | 16/12/2026 |
| Nel Lazio si chiama il 112, che passa la chiamata alla centrale sanitaria | ARES 118, «Quando chiamare il 118 e cosa dire» | primo paragrafo | 16/12/2026 |

## Semplificazioni di gioco (dichiarate)

- In questo gioco i tre colori valgono per tutti i fenomeni, per semplicità. Nella realtà la Regione Lazio usa gialla, arancione e rossa per rischio idrogeologico, idraulico, vento e neve; per i temporali si arriva solo all'arancione (e il gioco lo rispetta). Per le ondate di calore non c'è un'allerta regionale a colori: le segnala il Ministero della Salute con bollettini a livelli per 27 città (tra cui Roma, non Genzano); il gioco lo dice e per il caldo non mostra la fase operativa. La pagina del Ministero non si è aperta (verifica anti-bot): l'elenco delle città viene dall'ISS.
- Genzano di Roma è nella Zona F, Bacini Costieri Sud: verificata il 16/12/2026 nella DGR 865/2019 (BURL 99/2019). La pagina regionale con l'elenco dei comuni risulta 404. Il gioco **non** nomina la zona.
- Le allerte del gioco sono una simulazione: badge «Gioco · allerta…» e messaggi «Nel gioco, …»; le allerte vere sono solo nella barra della homepage.
- «Messaggio senza conferme → Chiudi» è una regola di gioco (buona pratica: controllare sui canali ufficiali).
- «I gestori delle reti riparano, i volontari segnalano» è una regola di gioco di buon senso operativo, senza una norma citata.
- Squadre, attrezzature, sede, tempi di viaggio (1 unità di mappa ≈ 3 m, 25 km/h), stanchezza e riposo, scorte di sacchi di sabbia, gravità e tempi massimi sono **inventati per giocare**. Le segnalazioni sono inventate; i luoghi sono i punti della mappa (`/giochi/genzano-si-prepara/luoghi.json`, aree di attesa AA, di ammassamento AS e di ricovero AR del Piano comunale). La «sede» è collocata sul Municipio solo per comodità: non è la sede reale del Gruppo.
- La suddivisione «volontari sì / ente no» di ogni tipo di segnalazione è una scelta didattica: nella realtà molti casi hanno più risposte.

## Mappa

Dati © OpenStreetMap contributors, licenza ODbL, dalla mappa già usata da «Genzano si prepara» (`/giochi/genzano-si-prepara/mappa-genzano.svg`, non copiata ma collegata).

## Revisione della sala operativa (16/12/2026)

Prima lettura: DA CORREGGERE (temporali rossi, caldo senza allerta regionale, fonte delle fasi, citazione degli artt. 6 e 12, ruoli di Polizia Locale e Sindaco, 112, controllo della persona anziana, sicurezza del presidio del fosso, segni di simulazione). Tutto applicato il 16/12/2026.

- 16/12/2026, dopo la revisione automatica della PR #2291: l'ente si chiama «Soccorso sanitario» e non «118». Nel Lazio come numero di emergenza si indica solo il 112 (regola del sito, AGENTS.md); le citazioni del DPR 27/03/1992 qui sopra restano come fonte.
