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
| Odore di gas: chiudere il rubinetto, non accendere fiamme né interruttori, aprire le finestre, allontanarsi | Italgas, «Pronto intervento», https://www.italgas.it/sicurezza/pronto-intervento/: «apri tutte le finestre e le porte che danno verso l'esterno. Controlla la chiusura dei fornelli e chiudi il contatore»; «non fumare o utilizzare fiamme. Non accendere o spegnere la luce o utilizzare apparecchi elettrici». «Allontanati» viene da Io non rischio («Prima di uscire chiudi gas, acqua e luce»). Gli opuscoli dei Vigili del Fuoco «Casa sicura» e «Sicuro gas» il 17/12/2026 non erano raggiungibili (errore 503): da ricontrollare | letto il 17/12/2026 |
| Genzano di Roma: zona sismica 2, sottozona B | Regione Lazio, DGR 387 del 22/05/2009, Allegato 1, https://www.regione.lazio.it/sites/default/files/documentazione/AMB_DGR_387_22_05_2009_Allegato1.pdf | p. 30 del PDF, riga «12058043 Genzano di Roma 2 B 2». La DGR 835/2009 rettifica l'Allegato 1 per altri cinque comuni (non Genzano). Una riclassificazione successiva non è stata trovata, ma la ricerca non è esaustiva | **Dato verificato il 16/12/2026.** |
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
- Persona ferita: non si sposta (DPC, Vademecum p. 11: «Non cercare di muovere persone ferite gravemente»). La chiamata al 112 è una scelta del gioco: il Vademecum chiede di non usare il telefono se non serve («Evita di usare il telefono e l'automobile»), per lasciare le linee libere ai soccorsi (correzione del 17/12/2026).
- Persona che usa la carrozzina: aggiunto che piano terra e scale sono una scelta di gioco.
- Repliche: spiegazione corretta (possono essere anche forti, regola di gioco uguale alla prima scossa); se la replica non arriva il gioco dice che nella realtà le repliche sono frequenti e non si sa quando arrivano; tolto l'avviso «rumore sordo» prima della replica (i terremoti non si prevedono), con il tempo di reazione invariato; nel riepilogo: «Nella realtà non c'è un preavviso affidabile: i terremoti non si possono prevedere.»
- Fonti: Vademecum DPC alla p. 10 stampata (pagina verificata sul file); zona sismica con «dato verificato il 16/12/2026».

**Pedagogista**
- Schermata iniziale: avviso «È solo un gioco…» con il 112 e rinvio a «Schermo fermo», opzione messa per prima e ben evidenziata.
- «Replica» spiegata la prima volta: «(una scossa che arriva dopo la prima)».
- Fine partita senza colpa: «Qui la partita finisce: nella realtà ogni ostacolo si affronta con calma…»; «Hai finito i cuori: la partita si ferma…»; righe «(da rifare)» al posto di «(non riuscito)»; chiusura «Nel gioco puoi riprovare tutte le volte che vuoi. Nella realtà ci si prepara prima, insieme: famiglia, scuola e Protezione Civile.»
- Linguaggio: «una persona che usa la carrozzina», compito «Accompagnare con te una persona che usa la carrozzina», messaggi nuovi, avviso sulle scale in stile informativo.
- Cane: «viene con te se è sicuro farlo… compito in più»; non conta nel massimo se non lo porti, nessuna penalità.
- Ascensore: in un terremoto non si usa (DPC: durante «non usare», dopo «evita»). Messaggio attuale: «L'ascensore si è bloccato: in un terremoto non si usa.» (correzione del 17/12/2026)

**Impaginazione**
- Messaggio con 60 px di spazio per lato (40 px sui telefoni) per non finire sotto i pulsanti fissi del sito (Accessibilità, Torna su).
- Cavi elettrici a terra: tolti dal percorso (revisione automatica della PR #2291). Su una strada a una sola corsia l'unico modo di passarli sarebbe scavalcarli, mentre le indicazioni ufficiali chiedono di allontanarsi dalle linee elettriche.

**Grafica (17/12/2026)**
- Sfondi: illustrazioni generate, luoghi immaginari, 17/12/2026.

## Conseguenze e sconfitte: regole di gioco (17/12/2026)

Le fonti ufficiali dicono che cosa fare, non quanto costa sbagliare. Ogni partita che si ferma, ogni cuore tolto e ogni numero qui sotto è quindi una **regola di gioco**, scelta per il gioco e non presa da una fonte. Fonti rilette dal geologo il 17/12/2026.

**Due modalità.** «Libera»: si può sbagliare e la partita si può fermare. «Con aiuto» (predefinita dal 17/12/2026, su parere dello psicologo): la partita non si ferma mai; davanti a un errore grave il gioco spiega il perché e fa riprovare quel passo. La modalità si cambia anche in pausa, senza perdere la partita. **Età.** La soglia degli 11 anni («Se hai meno di 11 anni, gioca con un adulto e scegli «Con aiuto».») è una scelta del sito, non viene da una fonte.

| Che cosa succede nel gioco | Conseguenza (regola di gioco) | Indicazione ufficiale da cui nasce |
|---|---|---|
| **T1.** Uscire all'aperto durante la scossa principale | In «Libera» la partita si ferma | «Non precipitarti fuori», attendere la fine della scossa: Io non rischio, «Cosa fare - Terremoto», sezione «Durante»; DPC, «In caso di terremoto» |
| **T2.** Usare l'ascensore, durante o dopo la scossa | In «Libera» la partita si ferma | «Non usare l'ascensore: può bloccarsi»: Vademecum DPC «Protezione civile in famiglia», p. 10 stampata; Io non rischio, sezione «Dopo» |
| **T3.** Rientrare nell'edificio dopo essere usciti | La partita **non** si ferma: messaggio prudente e voce «da rivedere» alla fine | Il rientro in casa dopo l'uscita non è disciplinato da una fonte DPC: nel gioco espone alle repliche (INGV) e non fa perdere. Frasi vicine: «Raggiungi uno spazio aperto, lontano da edifici e da strutture pericolanti» (DPC); «Raggiungi le aree di attesa» (Io non rischio) |
| Tre pericoli non gestiti (oggetti che cadono senza riparo, scale usate durante la scossa, gradino della scala danneggiata, uscita senza scarpe, caduta all'aperto durante la replica, troppo tempo vicino al gas) | Un cuore per ogni pericolo non gestito; al terzo, in «Libera», la partita si ferma. In «Con aiuto» i cuori non scendono sotto uno | Le singole azioni hanno la fonte nella tabella in alto (riparo, scale, scarpe, all'aperto lontano da edifici, alberi e lampioni) |
| Perdita di gas: restare più di circa **8 secondi** vicino alla perdita | Un cuore, una volta sola | Il messaggio è «Senti odore di gas: chiudi il rubinetto, non accendere fiamme né interruttori, apri le finestre e allontanati.» Fonte del comportamento: Italgas, «Pronto intervento» (https://www.italgas.it/sicurezza/pronto-intervento/), letta il 17/12/2026 (vedi tabella delle fonti); Io non rischio: «Prima di uscire chiudi gas, acqua e luce e indossa le scarpe». La soglia degli 8 secondi è una regola di gioco. Sostituisce la riga del 16/12/2026 «né la penalità da gas» |
| Spostare la persona ferita | Errore registrato («da rivedere»), la partita continua | «Non cercare di muovere persone ferite gravemente»: Vademecum DPC, p. 11 stampata |
| Gas o luce non chiusi, scarpe non messe, persone lasciate indietro, telefono usato a lungo | Voci «da rivedere» alla fine, nessuna sconfitta | Io non rischio, sezione «Dopo»; Vademecum DPC, p. 11 stampata |
| Riparo non valido (tavolino di vetro, porta in un tramezzo, nessun riparo) | In «Libera» il riparo è accettato e le conseguenze arrivano dagli oggetti che cadono; alla fine compare tra le cose da rivedere. In «Con aiuto» il gioco lo rifiuta subito e spiega il perché | Muro portante, tavolo resistente, lontano da vetri: Io non rischio, sezione «Durante»; Vademecum DPC, p. 10 stampata |

**Regola di equità.** Una replica toglie al massimo un cuore: arriva senza preavviso anche a chi sta facendo la cosa giusta. Prova automatica del 17/12/2026 su 30 casi (semi 1-30, modalità «Libera», tempo normale): un giocatore che fa le cose giuste (riparo valido appena sente il rumore, compiti dopo la scossa, uscita a scossa finita, area di attesa, messaggio breve al telefono) arriva all'area di attesa in 30 casi su 30 e non vede mai la partita fermarsi; un giocatore che resta fermo vede la partita fermarsi in 9 casi su 30 e non arriva mai all'area; uno che esce appena sente la scossa la vede fermarsi in 27 casi su 30.

**Tempo.** Tre scelte: «Normale» (scossa di 11-15 secondi), «Senza fretta» (20-25 secondi) e «Senza tempo», in cui la scossa e la soglia del gas vanno avanti solo quando il giocatore si muove, preme Azione o è al riparo (WCAG 2.2, criterio 2.2.1 «Regolabilità dei tempi»). La pausa c'è sempre, anche con P o Esc.

**Punti.** I punti non si vedono più, né durante la partita né alla fine, e non c'è classifica (decisione per l'uso alla LIM: nessun punteggio individuale esposto). Restano solo nel salvataggio locale dei progressi, sul dispositivo di chi gioca.

**Attestato.** L'attestato di partecipazione è uguale per ogni esito.

**Suggeritore comune.** Il consiglio sul gas del suggeritore dei giochi (`static/giochi/assets/js/coach.js`) è allineato: «Se senti odore di gas: chiudi il rubinetto, non accendere fiamme né interruttori, apri le finestre e allontanati.» (17/12/2026).
