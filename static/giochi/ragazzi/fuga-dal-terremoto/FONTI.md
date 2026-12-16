# Fuga dal terremoto: fonti dei fatti

Tutte le fonti sono state lette il **16/12/2026**. Ciò che nel gioco non è un fatto verificato è dichiarato come regola di gioco.

| Fatto nel gioco | Fonte | Dove |
|---|---|---|
| Durante la scossa, al chiuso: vano di una porta in un muro portante, vicino a una parete portante o sotto una trave, oppure sotto un letto o un tavolo resistente; al centro della stanza si può essere colpiti da oggetti, intonaco, controsoffitti, mobili; non precipitarsi fuori, attendere la fine della scossa | Io non rischio, «Cosa fare - Terremoto», https://iononrischio.protezionecivile.gov.it/it/preparati/terremoto/cosa-fare/ | sezione «Durante» |
| All'aperto: allontanarsi da edifici, alberi, lampioni, linee elettriche | stessa pagina | sezione «Durante», all'aperto |
| Dopo: controllare le persone e prestare i primi soccorsi; prima di uscire chiudere gas, acqua e luce e indossare le scarpe; evitare l'ascensore e fare attenzione alle scale; limitare telefono e auto; raggiungere le aree di attesa del Piano comunale | stessa pagina | sezione «Dopo» |
| Non è possibile prevedere un terremoto | Io non rischio, «Terremoto», https://iononrischio.protezionecivile.gov.it/it/preparati/terremoto/ | testo introduttivo |
| Vano porta in muro portante o trave; riparo sotto il tavolo lontano da mobili, oggetti pesanti e vetri; non correre verso le scale, non usare l'ascensore; non spostare persone gravemente ferite; telefono e auto liberi per i soccorsi; uscire con le scarpe verso uno spazio aperto | Dipartimento della Protezione Civile, «In caso di terremoto», https://www.protezionecivile.gov.it/it/approfondimento/in-caso-di-terremoto/ | intera pagina |
| «Non precipitarti verso le scale e non usare l'ascensore: talvolta le scale sono la parte più debole dell'edificio e l'ascensore può bloccarsi»; «Riparati sotto un tavolo: è pericoloso stare vicino a mobili, oggetti pesanti e vetri» | Vademecum DPC «Protezione civile in famiglia», https://www.protezionecivile.gov.it/static/40f6aa132a339e223934865d7a37341d/vademecum_pc_ita.pdf | p. 10 stampata (p. 13 del PDF), colonna «durante il terremoto»; pagina verificata il 16/12/2026 |
| «Non cercare di muovere persone ferite gravemente»; «Evita di usare il telefono e l'automobile: è necessario lasciare le linee telefoniche e le strade libere» | stesso Vademecum DPC | p. 11 stampata (p. 14 del PDF), colonna «dopo il terremoto»; pagina verificata il 16/12/2026 |
| Genzano di Roma: zona sismica 2, sottozona B | Regione Lazio, DGR 387 del 22/05/2009, Allegato 1, https://www.regione.lazio.it/sites/default/files/documentazione/AMB_DGR_387_22_05_2009_Allegato1.pdf | p. 30 del PDF, riga «12058043 Genzano di Roma 2 B 2». La DGR 835/2009 rettifica l'Allegato 1 per altri cinque comuni (non Genzano). Una riclassificazione successiva non è stata trovata, ma la ricerca non è esaustiva | **Dato verificato il 16/12/2026.**
| Dopo la scossa principale arrivano scosse successive (repliche) | INGV, «Terremoto80: la scossa principale e la sequenza sismica», https://ingvterremoti.com/2020/12/22/terremoto80-la-scossa-principale-e-la-sequenza-sismica/ | introduzione (parla di scosse «successive (aftershocks)» e di repliche abbondanti nelle prime settimane) |
| Nomi e indirizzi delle aree di attesa AA1-AA8 (AA9 e AA10 sono frazioni lontane dalla mappa e non si usano) | `data/aree_emergenza.yaml` del sito (indirizzi dei cartelli installati), pagina /aree-attesa/ | posizioni sulla mappa: `static/giochi/genzano-si-prepara/luoghi.json` |
| Distanza in metri | Calcolo dalle coordinate della mappa (1 unità = circa 3,0 m, tarata su AA1 e AA3, 2,99 m) | distanza in linea d'aria dal punto di partenza all'area più vicina, arrotondata a 10 m e minimo 30 m |

## Regole del gioco, non fonti ufficiali

- «Area più vicina in linea d'aria»: regola del gioco. Il Piano comunale non assegna una via a un'area: la scelta si fa con la famiglia sull'area raggiungibile a piedi.
- Distanze in gioco compresse: 1 tessera = circa 9-16 m a seconda dello scenario; la distanza mostrata è quella vera, il percorso è accorciato.
- Persona che usa la carrozzina solo al piano terra e senza scale (il piano terra e le scale sono una scelta di gioco, non una regola); il cane è un compito in più, mai una penalità; animale che segue; persona ferita da non spostare con chiamata al 112: la parte «non spostare persone gravemente ferite» è del DPC, il resto è scelta di gioco.
- Punteggi, cuori, tempi della scossa (11-15 s, 20-25 s «senza fretta»), probabilità di replica, perdite di gas, uscite bloccate, macerie: invenzioni di gioco per variare gli scenari.
- Nelle repliche valgono le stesse regole della prima scossa: scelta di gioco, non una fonte.
- Il telefono all'area di attesa (messaggio breve, linee libere): «limita l'uso del telefono» è di Io non rischio e DPC; i punteggi 0/5/2 sono del gioco.
- Il tavolino di vetro come falso riparo e la porta in un tramezzo come falso vano porta sono scelte di gioco coerenti con la fonte (vetri pericolosi, muro portante).

## Revisioni (16/12/2026)

Correzioni dopo le revisioni del geologo e del pedagogista.

**Geologo**
- Tavolo: tolto «ti tieni a una gamba» (non è una fonte); ora «resti lì fino alla fine della scossa».
- Perdita di gas: il messaggio dice di chiudere il gas, non accendere fiamme e non restare; con la perdita non c'è più il compito «staccare la luce» né la penalità da gas (la regola sugli interruttori non è verificata: il gioco non insegna nulla su questo).
- Telefono all'area di attesa: il messaggio dice che si lasciano libere le linee ai soccorsi e che il messaggio brevissimo è una scelta di gioco.
- Persona ferita: non si sposta (DPC); il 112 per i soccorsi è un uso giusto del telefono (Vademecum DPC).
- Persona che usa la carrozzina: aggiunto che piano terra e scale sono una scelta di gioco.
- Repliche: spiegazione corretta (possono essere anche forti, regola di gioco uguale alla prima scossa); se la replica non arriva il gioco dice che nella realtà le repliche sono frequenti e non si sa quando arrivano; tolto l'avviso «rumore sordo» prima della replica (i terremoti non si prevedono), con il tempo di reazione invariato; nel riepilogo: «Nella realtà non c'è un preavviso affidabile: i terremoti non si possono prevedere.»
- Fonti: Vademecum DPC alla p. 10 stampata (pagina verificata sul file); zona sismica con «dato verificato il 16/12/2026».

**Pedagogista**
- Schermata iniziale: avviso «È solo un gioco…» con il 112 e rinvio a «Schermo fermo», opzione messa per prima e ben evidenziata.
- «Replica» spiegata la prima volta: «(una scossa che arriva dopo la prima)».
- Fine partita senza colpa: «Qui la partita finisce: nella realtà ogni ostacolo si affronta con calma…»; «Hai finito i cuori: la partita si ferma…»; righe «(da rifare)» al posto di «(non riuscito)»; chiusura «Nel gioco puoi riprovare tutte le volte che vuoi. Nella realtà ci si prepara prima, insieme: famiglia, scuola e Protezione Civile.»
- Linguaggio: «una persona che usa la carrozzina», compito «Accompagnare con te una persona che usa la carrozzina», messaggi nuovi, avviso sulle scale in stile informativo.
- Cane: «viene con te se è sicuro farlo… compito in più»; non conta nel massimo se non lo porti, nessuna penalità.
- Ascensore: «L'ascensore si è bloccato: non va mai usato in un terremoto. Perdi tempo e un cuore.»

**Impaginazione**
- Messaggio con 60 px di spazio per lato (40 px sui telefoni) per non finire sotto i pulsanti fissi del sito (Accessibilità, Torna su).
- Cavi elettrici a terra: tolti dal percorso (revisione automatica della PR #2291). Su una strada a una sola corsia l'unico modo di passarli sarebbe scavalcarli, mentre le indicazioni ufficiali chiedono di allontanarsi dalle linee elettriche.
