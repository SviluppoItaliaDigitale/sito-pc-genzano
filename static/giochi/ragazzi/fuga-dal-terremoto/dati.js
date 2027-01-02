/* Fuga dal terremoto: regole, testi e tabelle del gioco.
 * Qui stanno i fatti e le parole; il motore (gioco.js) non contiene indicazioni di sicurezza.
 * Ogni indicazione rimanda a una fonte (D.FONTI), elencata con pagina e data in FONTI.md.
 * Se una fonte cambia un'indicazione, si cambia solo questo file.
 * ECMAScript 2018: niente ?., ??, campi di classe.
 */
(function (g) {
  'use strict';
  var D = g.FDT_DATI = {};

  /* ------------------------------------------------------------------ fonti */
  D.FONTI = {
    INR: 'Io non rischio, «Cosa fare - Terremoto» (Dipartimento della Protezione Civile)',
    DPC: 'Dipartimento della Protezione Civile, «In caso di terremoto»',
    VAD: 'Dipartimento della Protezione Civile, «Protezione civile in famiglia», p. 10 stampata',
    INR2: 'Io non rischio, «Terremoto» (non si può prevedere)',
    DGR: 'Regione Lazio, DGR 387/2009, Allegato 1: Genzano di Roma, zona 2 sottozona B',
    INGV: 'INGV, «Terremoto80: la scossa principale e la sequenza sismica» (le repliche)',
    AREE: 'Aree di attesa di Genzano, pagina «Aree di attesa» di questo sito (indirizzi dei cartelli installati)'
  };

  /* ---------------------------------------------------------- fatti del gioco */
  D.CLASSIFICAZIONE = 'Genzano di Roma è in zona sismica 2, sottozona B (Regione Lazio, DGR 387/2009, Allegato 1). I terremoti non si possono prevedere: ci si prepara prima.';

  D.REGOLE = [
    { t: 'Durante la scossa, al chiuso', d: 'Ripàrati nel vano di una porta inserita in un muro portante (il più spesso), vicino a una parete portante o sotto una trave, oppure sotto un letto o un tavolo resistente. Al centro della stanza ti possono cadere addosso oggetti e intonaco.', f: 'INR' },
    { t: 'Lontano da ciò che cade', d: 'Stai lontano da mobili e oggetti pesanti, da vetri e finestre. Non precipitarti fuori e non correre verso le scale: aspetta la fine della scossa.', f: 'DPC' },
    { t: 'Niente ascensore', d: 'L\'ascensore può bloccarsi e le scale sono a volte la parte più debole dell\'edificio.', f: 'VAD' },
    { t: 'Dopo la scossa', d: 'Controlla come stanno le persone vicino a te. Prima di uscire chiudi gas, acqua e luce e metti le scarpe. Esci con prudenza: attenzione alle scale, che possono essere danneggiate.', s: 'Prima di uscire chiudi gas, acqua e luce e indossa le scarpe. Uscendo evita l\'ascensore e fai attenzione alle scale.', f: 'INR' },
    { t: 'Fuori', d: 'Raggiungi l\'area di attesa del Piano comunale. Usa il telefono e l\'auto il meno possibile, per lasciare libere le linee e le strade ai soccorsi.', f: 'DPC' }
  ];

  /* ------------------------------------------------------------ arredi ------
   * cat: riparo = rifugio valido (sicuro)
   *      pericolo = cade o si rompe durante la scossa (zona di caduta: zl/zr tessere a sinistra e a destra)
   *      trappola = sembra un riparo ma non lo è
   *      ostacolo = oggetto basso da scavalcare
   *      servizio = gas e luce
   *      neutro = decorazione
   * w, h in tessere da 40 px; mont = montato a parete (non occupa il pavimento); y = quota dal pavimento in tessere.
   */
  D.ARREDI = {
    tavolo:      { nome: 'Tavolo robusto', cat: 'riparo', w: 2.6, h: 1.0, why: 'Un tavolo robusto può proteggerti da ciò che cade: ti ripari sotto e resti lì fino alla fine della scossa.', f: 'INR' },
    letto:       { nome: 'Letto', cat: 'riparo', w: 3.2, h: 0.75, why: 'Sotto un letto o un tavolo resistente sei al riparo da ciò che cade.', f: 'INR' },
    banco:       { nome: 'Banco robusto', cat: 'riparo', w: 1.8, h: 1.0, why: 'Il banco o il tavolo robusto è uno dei ripari indicati: sotto non ti cade addosso ciò che crolla.', f: 'INR' },
    scrivania:   { nome: 'Scrivania robusta', cat: 'riparo', w: 2.4, h: 1.0, why: 'Una scrivania robusta fa da tavolo resistente.', f: 'INR' },
    tavolino:    { nome: 'Tavolino di vetro', cat: 'trappola', w: 1.8, h: 0.7, zl: 0.5, zr: 0.5, why: 'Il vetro si rompe: sotto un tavolino di vetro non ci si ripara. Vicino a vetri e oggetti pesanti è pericoloso.', f: 'DPC' },
    libreria:    { nome: 'Libreria alta non fissata', cat: 'pericolo', w: 1.4, h: 2.5, zl: 1.8, zr: 1.8, why: 'Gli scaffali alti non fissati al muro si ribaltano: stai lontano da mobili e oggetti pesanti.', f: 'DPC' },
    scaffale:    { nome: 'Scaffale alto', cat: 'pericolo', w: 2.0, h: 2.4, zl: 1.8, zr: 1.8, why: 'Gli scaffali alti si ribaltano e i libri o le merci cadono: stai lontano da mobili e oggetti pesanti.', f: 'DPC' },
    armadio:     { nome: 'Armadio alto', cat: 'pericolo', w: 1.8, h: 2.4, zl: 1.6, zr: 1.6, why: 'Un armadio alto può ribaltarsi: stai lontano da mobili pesanti.', f: 'DPC' },
    credenza:    { nome: 'Credenza con i piatti', cat: 'pericolo', w: 1.8, h: 1.6, zl: 1.4, zr: 1.4, why: 'Gli sportelli si aprono e piatti e bicchieri cadono: stai lontano da mobili e oggetti pesanti.', f: 'INR' },
    vetrina:     { nome: 'Vetrina', cat: 'pericolo', w: 2.0, h: 2.0, zl: 1.6, zr: 1.6, why: 'I vetri che si rompono feriscono: stai lontano da vetri e finestre.', f: 'VAD' },
    lampadario:  { nome: 'Lampadario', cat: 'pericolo', mont: 'soffitto', w: 1.2, h: 1.0, zl: 1.1, zr: 1.1, why: 'Una lampada o un lampadario appesi possono staccarsi dal soffitto: non fermarti sotto.', f: 'INR' },
    finestra:    { nome: 'Finestra', cat: 'pericolo', mont: 'parete', w: 1.4, h: 1.2, y: 1.0, zl: 0.7, zr: 0.7, why: 'I vetri della finestra possono rompersi: stai lontano da finestre e porte a vetri.', f: 'VAD' },
    quadro:      { nome: 'Specchio appeso', cat: 'pericolo', mont: 'parete', w: 1.2, h: 1.0, y: 1.4, zl: 0.9, zr: 0.9, why: 'Quadri e specchi si staccano dalla parete: stai lontano da vetri e oggetti che possono cadere.', f: 'INR' },
    divano:      { nome: 'Divano', cat: 'ostacolo', w: 2.8, h: 0.85 },
    panca:       { nome: 'Panca', cat: 'ostacolo', w: 2.2, h: 0.7 },
    casse:       { nome: 'Scatoloni', cat: 'ostacolo', w: 1.6, h: 0.8 },
    gas:         { nome: 'Rubinetto del gas', cat: 'servizio', mont: 'parete', w: 0.7, h: 0.7, y: 0.9 },
    luce:        { nome: 'Interruttore generale della luce', cat: 'servizio', mont: 'parete', w: 0.7, h: 0.9, y: 1.1 },
    scarpe:      { nome: 'Le tue scarpe', cat: 'servizio', w: 0.8, h: 0.35 },
    ascensore:   { nome: 'Ascensore', cat: 'ascensore', w: 1.6, h: 2.6 }
  };

  /* ---------------------------------------------------------- tipi di stanza */
  /* arredi: [id, peso]; il generatore ne mette 2-4 e garantisce un rifugio per stanza. */
  D.STANZE = {
    soggiorno: { nome: 'soggiorno', l: [7, 10], arredi: [['divano', 3], ['tavolo', 3], ['libreria', 3], ['lampadario', 3], ['finestra', 3], ['quadro', 2], ['tavolino', 2]] },
    cucina:    { nome: 'cucina', l: [7, 9], arredi: [['tavolo', 4], ['credenza', 3], ['finestra', 3], ['lampadario', 2], ['casse', 1]] },
    ingresso:  { nome: 'ingresso', l: [6, 8], arredi: [['lampadario', 3], ['quadro', 3], ['finestra', 2], ['casse', 1], ['tavolo', 2]] },
    camera:    { nome: 'camera da letto', l: [7, 9], arredi: [['letto', 4], ['armadio', 3], ['finestra', 3], ['quadro', 3], ['lampadario', 2]] },
    aula:      { nome: 'aula', l: [8, 10], arredi: [['banco', 5], ['scrivania', 2], ['armadio', 3], ['finestra', 4], ['lampadario', 3]] },
    corridoio: { nome: 'corridoio', l: [8, 11], arredi: [['finestra', 4], ['armadio', 2], ['lampadario', 3], ['banco', 2], ['casse', 1]] },
    sala:      { nome: 'sala di lettura', l: [8, 11], arredi: [['tavolo', 4], ['scaffale', 4], ['lampadario', 3], ['finestra', 3], ['scrivania', 1]] },
    prestiti:  { nome: 'banco prestiti', l: [7, 9], arredi: [['scrivania', 3], ['scaffale', 3], ['lampadario', 2], ['finestra', 2], ['casse', 1]] },
    spogliatoio: { nome: 'spogliatoio', l: [7, 9], arredi: [['panca', 4], ['armadio', 3], ['finestra', 3], ['lampadario', 2]] },
    palestra:  { nome: 'sala della palestra', l: [11, 13], arredi: [['lampadario', 4], ['finestra', 4], ['panca', 2], ['casse', 2]] },
    ufficio:   { nome: 'ufficio', l: [7, 9], arredi: [['scrivania', 4], ['armadio', 3], ['finestra', 3], ['lampadario', 2]] },
    vendita:   { nome: 'sala vendita', l: [10, 12], arredi: [['scaffale', 4], ['vetrina', 3], ['scrivania', 2], ['lampadario', 3], ['finestra', 2]] },
    magazzino: { nome: 'magazzino', l: [7, 9], arredi: [['scaffale', 4], ['casse', 3], ['lampadario', 2], ['tavolo', 2]] },
    scale:     { nome: 'vano scale', l: [6, 6], arredi: [] }
  };

  /* ---------------------------------------------------------------- edifici */
  /* piani: [min, max]; terra / sopra: tipi di stanza per piano; scale: numero di vani scale (se piani > 1). */
  D.EDIFICI = {
    casa:        { nome: 'una casa', art: 'la casa', piani: [1, 2], terra: ['soggiorno', 'cucina', 'ingresso', 'camera'], sopra: ['camera', 'soggiorno', 'camera'], n: [2, 3], luoghi: ['casa', 'margine', 'strada'], scale: 1, ascensore: false, peso: 4 },
    condominio:  { nome: 'un condominio', art: 'il condominio', piani: [2, 3], terra: ['ingresso', 'soggiorno', 'cucina'], sopra: ['soggiorno', 'camera', 'cucina'], n: [2, 3], luoghi: ['strada', 'comune', 'parcheggio', 'piazza'], scale: 1, ascensore: true, peso: 3 },
    scuola:      { nome: 'una scuola', art: 'la scuola', piani: [1, 2], terra: ['aula', 'corridoio', 'aula'], sopra: ['aula', 'corridoio', 'aula'], n: [3, 3], luoghi: ['scuola'], scale: 2, ascensore: true, peso: 3 },
    biblioteca:  { nome: 'una biblioteca', art: 'la biblioteca', piani: [1, 2], terra: ['sala', 'prestiti', 'sala'], sopra: ['sala', 'sala', 'prestiti'], n: [2, 3], luoghi: ['piazza', 'comune'], scale: 1, ascensore: true, peso: 2 },
    palestra:    { nome: 'una palestra', art: 'la palestra', piani: [1, 1], terra: ['spogliatoio', 'palestra', 'ufficio'], sopra: [], n: [3, 3], luoghi: ['parco', 'parcheggio'], scale: 0, ascensore: false, peso: 2 },
    negozio:     { nome: 'un negozio', art: 'il negozio', piani: [1, 1], terra: ['vendita', 'magazzino'], sopra: [], n: [2, 2], luoghi: ['piazza', 'comune', 'strada'], scale: 0, ascensore: false, peso: 2 }
  };

  D.MOMENTI = [
    { id: 'mattina', nome: 'mattina presto', scalzo: 0.55, notte: false },
    { id: 'giorno', nome: 'mattina', scalzo: 0.15, notte: false },
    { id: 'pomeriggio', nome: 'pomeriggio', scalzo: 0.3, notte: false },
    { id: 'sera', nome: 'sera', scalzo: 0.4, notte: true },
    { id: 'notte', nome: 'notte', scalzo: 0.85, notte: true }
  ];

  D.ATTIVITA = {
    casa: ['stai leggendo', 'stai facendo i compiti', 'stai guardando un video', 'stai sistemando la tua stanza', 'stai preparando una merenda'],
    condominio: ['stai tornando a casa dopo la spesa', 'stai facendo i compiti', 'stai guardando un video', 'stai aiutando in casa'],
    scuola: ['sei a lezione', 'stai finendo un esercizio', 'sei all\'intervallo', 'stai ripassando con un compagno'],
    biblioteca: ['stai cercando un libro', 'stai studiando', 'stai restituendo un prestito'],
    palestra: ['ti stai allenando', 'stai aspettando il tuo turno', 'stai sistemando le tue cose'],
    negozio: ['stai facendo la spesa', 'stai aspettando alla cassa', 'stai guardando le vetrine']
  };

  /* ----------------------------------------------------------------- persone */
  D.PERSONE = {
    anziano:    { nome: 'una persona anziana', v: 0.6, piano0: false, why: 'Aiutare chi fa più fatica: controlla come sta e accompagnala con calma, senza correre.', f: 'INR' },
    bambino:    { nome: 'un bambino', v: 0.9, piano0: false, why: 'Controlla come stanno le persone vicino a te: un bambino spaventato va rassicurato e tenuto vicino.', f: 'INR' },
    disabilita: { nome: 'una persona che usa la carrozzina', v: 0.75, piano0: true, why: 'Controlla come stanno le persone vicino a te e chiedi come aiutarla: le scale non sono una strada per la carrozzina, per questo la trovi al piano terra. Il piano terra e le scale sono una scelta di gioco, non una regola.', f: 'INR' },
    ferito:     { nome: 'una persona a terra, ferita', v: 0, piano0: false, nonSpostare: true, why: 'Le persone ferite gravemente non si spostano: potresti aggravare le loro condizioni (DPC). Si chiama il 112 per chiedere soccorso e poi si lascia libero il telefono per i soccorsi.', f: 'DPC' },
    cane:       { nome: 'il cane di casa', v: 1.0, piano0: false, animale: true, why: 'Il cane spaventato viene con te se è sicuro farlo: nel gioco conta come compito in più. Nella realtà, per un animale non si rischia mai la vita.', f: null }
  };

  /* ------------------------------------------------------------- messaggi ---- */
  D.MSG = {
    inizio: function (ctx) { return 'È ' + ctx.momento + ': ' + ctx.attivita + ' in ' + ctx.ed + ', ' + ctx.pianoTxt + ', ' + ctx.stanza + '. Guardati intorno: dove ti ripareresti?'; },
    rumore: 'Senti un boato e il pavimento comincia a tremare!',
    scossa: 'SCOSSA! Trova un riparo e premi «Ripàrati».',
    scossaFineGas: 'La scossa è finita. Controlla le persone vicino a te, chiudi subito il gas, metti le scarpe ed esci con prudenza.',
    scossaFine: 'La scossa è finita. Controlla le persone vicino a te, chiudi gas e luce, metti le scarpe ed esci con prudenza.',
    /* modalità Libera: messaggi che descrivono, senza dire che cosa fare né se la scelta era giusta */
    scossaFineLibera: 'La scossa è finita.',
    riparoLibera: function (dove) { return 'Ti accovacci ' + dove + ' e ti proteggi la testa.'; },
    riparato: 'Sei al riparo. Aspetta la fine della scossa.',
    nonRiparo: 'Qui non è un riparo valido. Cerca un tavolo robusto, un letto o un vano porta in un muro portante.',
    tramezzo: 'Questa porta è in un tramezzo, non in un muro portante: il vano porta è un riparo solo se il muro è portante.',
    centro: 'Intonaco dal soffitto: al centro della stanza ti cadono addosso oggetti e pezzi di soffitto.',
    cade: function (nome) { return 'Cade: ' + nome.toLowerCase() + '.'; },
    scaleDurante: 'Le scale durante la scossa sono pericolose: a volte sono la parte più debole dell\'edificio. Aspetta la fine.',
    ascensoreDurante: 'L\'ascensore si è bloccato: in un terremoto non si usa.',
    ascensoreDopo: 'Niente ascensore dopo una scossa: può bloccarsi. Usa le scale con attenzione.',
    fuoriDurante: 'Non precipitarti fuori durante la scossa: cadono tegole, vasi e altri oggetti. Aspetta che finisca.',
    scalzo: 'Senza scarpe è facile farsi male su vetri e calcinacci: prima di uscire si mettono.',
    scarpe: 'Hai messo le scarpe: prima di uscire servono, fuori ci sono vetri e calcinacci.',
    gas: 'Gas chiuso. Prima di uscire si chiudono gas, acqua e luce.',
    luce: 'Luce staccata dall\'interruttore generale.',
    gasOdore: 'Senti odore di gas: niente fiamme, interruttori o telefoni; apri le finestre, chiudi il rubinetto solo se lo raggiungi subito e senza rischi, poi esci.',
    gasTroppo: 'Sei rimasto a lungo vicino alla perdita di gas.',
    rientro: 'Sei tornato dentro. Le indicazioni ufficiali dicono di raggiungere uno spazio aperto, lontano da edifici e da strutture pericolanti, e poi l\'area di attesa. Dentro, una replica ti può sorprendere.',
    feritoSpostato: 'Spostarla può peggiorare le cose: ti fermi e chiami il 112.',
    persona: function (nome) { return 'Hai controllato ' + nome + ': sta bene, ma ha paura. Ora viene con te: restate vicini.'; },
    personaCarrozzina: 'Hai chiesto come puoi aiutarla: sta bene ed è spaventata. Resta con lei e restate insieme fino all\'uscita.',
    personaCane: 'Il cane è spaventato ma sta bene: viene con te.',
    ferito: 'Persona ferita a terra. Non la sposti. Chiami il 112.',
    ferito112: 'Hai chiamato il 112: hai detto dove sei e come sta la persona. Non la sposti: aspetta i soccorsi.',
    portaBloccata: 'La porta è incastrata. Cerca l\'altra uscita dell\'edificio.',
    scalaLesa: 'Attenzione: i gradini sono danneggiati e uno cede. Meglio l\'altra scala.',
    scalaLesaMarcata: 'Scala con gradini danneggiati: evitala se puoi.',
    macerie: 'Macerie sul percorso: scavalcale con prudenza.',
    replicaDentro: 'REPLICA! Ripàrati subito sotto un riparo valido.',
    replicaFuori: 'REPLICA! Allontanati da edifici, alberi, lampioni e fili elettrici: vai in uno spazio aperto.',
    replicaFine: 'La replica è finita. Prosegui verso l\'area di attesa.',
    area: 'Sei arrivato all\'area di attesa. Qui aspetti le indicazioni della Protezione Civile restando con chi era con te.'
  };

  /* dove ci si ripara (per i messaggi descrittivi della modalità Libera e per la schermata di fine) */
  D.DOVE_RIPARO = { tavolo: 'sotto il tavolo', letto: 'sotto il letto', banco: 'sotto il banco', scrivania: 'sotto la scrivania', tavolino: 'sotto il tavolino di vetro', porta: 'nel vano della porta', nulla: 'dove sei' };
  D.NOME_RIPARO = { tavolo: 'il tavolo robusto', letto: 'il letto', banco: 'il banco robusto', scrivania: 'la scrivania robusta', porta: 'il vano della porta nel muro portante' };

  /* persona ferita: due azioni possibili (l'ordine delle risposte cambia a ogni prova) */
  D.FERITO = {
    domanda: 'Una persona è a terra, ferita gravemente. Che cosa fai?',
    scelte: [
      { id: 'chiama', t: 'Chiamo il 112 e resto vicino' },
      { id: 'sposta', t: 'Provo a spostarla' }
    ],
    perche: 'Le persone ferite gravemente non si spostano: potresti aggravare le loro condizioni (DPC). Si chiama il 112 per chiedere soccorso e poi si lascia libero il telefono per i soccorsi.', f: 'DPC' /* la fonte DPC vale solo per il «non spostare»; la chiamata al 112 è una scelta del gioco */
  };

  /* colpi presi: come si descrivono alla fine (soggetto: ciò che è successo), che cosa fare di diverso, perché */
  D.COLPI = {
    oggetto: { descr: function (n) { return 'È caduto un oggetto pesante (' + n + ') e sopra non c\'era un riparo.'; }, fare: 'Durante la scossa ci si ripara subito sotto un tavolo robusto, un letto o nel vano di una porta in un muro portante.' },
    trappola: { descr: function () { return 'Il vetro del tavolino si è rotto.'; }, fare: 'Sotto un tavolino di vetro non ci si ripara: serve un tavolo robusto, un letto o un vano porta in un muro portante.' },
    centro: { descr: function () { return 'Al centro della stanza sono caduti intonaco e oggetti, senza un riparo.'; }, fare: 'Durante la scossa ci si ripara subito sotto un tavolo robusto, un letto o nel vano di una porta in un muro portante.' },
    generico: { descr: function () { return 'Sono caduti oggetti e pezzi di soffitto, senza un riparo.'; }, fare: 'Durante la scossa ci si ripara subito sotto un tavolo robusto, un letto o nel vano di una porta in un muro portante.' },
    scale: { descr: function () { return 'Le scale sono state usate durante la scossa.'; }, fare: 'Durante la scossa si resta al riparo: si scende solo quando la scossa è finita.' },
    scalaLesa: { descr: function () { return 'Un gradino della scala danneggiata ha ceduto.'; }, fare: 'Se una scala è danneggiata e ce n\'è un\'altra, si scende da quella, con attenzione.' },
    scalzo: { descr: function () { return 'L\'uscita è avvenuta senza scarpe, tra vetri e calcinacci.'; }, fare: 'Prima di uscire si mettono le scarpe.' },
    segmento: { descr: function () { return 'Durante la replica, all\'aperto, è caduto qualcosa vicino a edifici, alberi o lampioni.'; }, fare: 'Durante una replica, all\'aperto, ci si sposta in uno spazio aperto, lontano da edifici, alberi, lampioni e fili elettrici.' },
    gas: { descr: function () { return 'Molto tempo è passato vicino alla perdita di gas.'; }, fare: 'Se si sente odore di gas: niente fiamme, interruttori o telefoni; si aprono le finestre, si chiude il rubinetto solo se si raggiunge subito e senza rischi, si esce e si chiama il 112 da fuori.', perche: 'Vicino a una perdita di gas non si resta. Gli 8 secondi sono una regola di gioco.' },
    prova: { descr: function () { return 'Pericolo di prova.'; }, fare: 'Prova automatica.' }
  };

  /* esiti della partita. T1 e T2 sono regole di gioco (FONTI.md, «Conseguenze e sconfitte: regole di gioco») */
  D.ESITI = {
    fuori: {
      titolo: 'La partita si ferma: l\'uscita all\'aperto è avvenuta durante la scossa.',
      regola: 'Regola di gioco: uscire all\'aperto durante la scossa principale ferma la partita.',
      azione: 'È stata usata l\'uscita dell\'edificio mentre la terra tremava. Fuori cadono tegole, vasi e altri oggetti.',
      perche: 'Le indicazioni ufficiali dicono di non precipitarsi fuori e di attendere la fine della scossa. All\'aperto possono cadere vasi, tegole e altri materiali.',
      f: 'INR',
      ricordare: 'Durante la scossa si resta al riparo fino alla fine.'
    },
    ascensore: {
      titolo: 'La partita si ferma qui: l\'ascensore si è bloccato.',
      regola: 'Regola di gioco: usare l\'ascensore, durante o dopo la scossa, ferma la partita.',
      azione: 'È stato chiamato l\'ascensore.',
      fare: 'Si scende a piedi dalle scale, con attenzione, quando la scossa è finita.',
      perche: 'Durante e dopo una scossa l\'ascensore non si usa: può bloccarsi.',
      f: 'VAD',
      ricordare: 'In un terremoto niente ascensore: si usano le scale, a scossa finita.'
    },
    cuori: {
      titolo: 'La partita si ferma: tre situazioni di pericolo non gestite.',
      regola: 'Regola di gioco: dopo tre pericoli non gestiti la partita si ferma.',
      ricordare: 'Ci si ripara subito e ci si muove con calma: i pericoli si evitano prima.'
    },
    area: {
      titolo: 'Area di attesa raggiunta.',
      tutto: 'Riparo durante la scossa, uscita a scossa finita e area di attesa: sono i passi delle indicazioni ufficiali.',
      ricordare: 'Ripàrati durante la scossa, esci con prudenza quando è finita, raggiungi l\'area di attesa.'
    },
    uscita: {
      titolo: 'Partita interrotta prima dell\'area di attesa.',
      ricordare: 'Ripàrati durante la scossa, esci con prudenza quando è finita, raggiungi l\'area di attesa.'
    }
  };

  D.TELEFONO = {
    domanda: 'Sei all\'area di attesa. Il telefono vibra: tanti messaggi di amici e parenti. Che fai?',
    scelte: [
      { t: 'Chiamo tutti i parenti uno per uno', pt: 0, ok: 'no', fb: 'Troppe chiamate intasano le linee: servono libere per i soccorsi.', f: 'DPC' },
      { t: 'Rispondo solo con un messaggio brevissimo e lascio libere le linee', pt: 5, ok: 'ottimo', fb: 'Limiti l\'uso del telefono e lasci libere le linee ai soccorsi, come indicano il Dipartimento e Io non rischio. Un messaggio brevissimo è una scelta di gioco.', f: 'INR' },
      { t: 'Spengo tutto e non avviso nessuno', pt: 2, ok: 'medio', fb: 'Lasci libere le linee, ma chi ti aspetta resta in pena. Meglio un messaggio brevissimo.', f: 'INR' }
    ]
  };

  /* Le zone di Genzano da cui può cominciare la partita (luoghi di luoghi.json) */
  D.ZONE_NOMI = {
    casa: 'nei pressi di casa tua', scuola: 'vicino alla Scuola Giovanni Pascoli', parco: 'vicino al Parco Sforza-Cesarini',
    strada: 'lungo una strada in discesa', comune: 'vicino al Municipio', margine: 'ai margini del bosco',
    piazza: 'in Piazza Tommaso Frasconi', parcheggio: 'vicino a un parcheggio'
  };
})(window);
