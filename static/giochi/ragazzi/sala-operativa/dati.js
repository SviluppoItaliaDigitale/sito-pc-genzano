/* Sala operativa: dati e regole del gioco, separati dal codice (gioco.js).
 * Fonti, pagine e date di verifica: FONTI.md in questa cartella.
 * JavaScript entro ECMAScript 2018 (regola LIM). */
(function (global) {
  'use strict';

  /* ---- Tipi di allerta: ogni tipo ha un elenco di segnalazioni possibili (pesi) ---- */
  var ALLERTE = [
    { id: 'idro', nome: 'Rischio idrogeologico e idraulico', icona: 'bi-water',
      intro: 'Piogge persistenti: il terreno si satura, i fossi si ingrossano.',
      pesi: { albero: 2, ramaglie: 3, allagSenza: 4, sacchi: 4, fragileAiuto: 3, fragileFam: 2, frana: 4, fosso: 3,
              autoAcqua: 2, malore: 1, ossigeno: 1, blackout: 2, acquaGuasto: 1, trafficoAcqua: 2, ordinanza: 2,
              evacuazione: 1, franaPersone: 1, falsa: 1 } },
    { id: 'temporali', nome: 'Temporali forti', icona: 'bi-cloud-lightning-rain-fill',
      maxLiv: 2,
      intro: 'Rovesci intensi e raffiche improvvise, anche in poche ore. Per i temporali la scala arriva fino all\'arancione.',
      pesi: { albero: 4, ramaglie: 3, allagSenza: 3, sacchi: 2, fragileAiuto: 2, fragileFam: 2, fosso: 2,
              autoAcqua: 2, alberoPersone: 1, blackout: 4, semaforo: 2, cornicione: 2, malore: 1, trafficoAcqua: 2, falsa: 1 } },
    { id: 'vento', nome: 'Vento forte', icona: 'bi-wind',
      intro: 'Raffiche forti: cadono rami, insegne e coperture.',
      pesi: { albero: 5, ramaglie: 3, alberoPersone: 1, cornicione: 4, blackout: 4, semaforo: 2, fragileAiuto: 2,
              fragileFam: 1, malore: 1, ordinanza: 1, falsa: 1 } },
    { id: 'neve', nome: 'Neve e ghiaccio', icona: 'bi-snow',
      intro: 'Strade ghiacciate e pendenze difficili, soprattutto di notte.',
      pesi: { albero: 2, ghiaccioAuto: 4, ghiaccioPedone: 4, fragileAiuto: 3, fragileFam: 2, blackout: 3, acquaGuasto: 2,
              ipotermia: 1, malore: 1, ordinanza: 2, semaforo: 1, falsa: 1 } },
    { id: 'caldo', nome: 'Ondata di calore', icona: 'bi-thermometer-sun',
      noCfr: true,
      intro: 'Temperature molto alte per più giorni: pesa su anziani e persone con specifiche necessità. In questo gioco la scala a tre colori è una semplificazione.',
      pesi: { fragileAiuto: 4, fragileFam: 4, acquaArea: 4, malore: 3, sterpi: 3, blackout: 3, acquaGuasto: 2, falsa: 1 } }
  ];

  /* ---- Livelli di allerta (nomi del sistema regionale: Allerta Gialla/Arancione/Rossa) ---- */
  var LIVELLI = [
    { id: 1, nome: 'gialla', criticita: 'ordinaria', cls: 'liv-gialla',
      fase: 'Attenzione', faseNota: 'Con allerta gialla il Comune attiva almeno la fase di attenzione, con una decisione del Sindaco.',
      n: [6, 7], g3: 0.15 },
    { id: 2, nome: 'arancione', criticita: 'moderata', cls: 'liv-arancione',
      fase: 'Attenzione', faseNota: 'Con allerta arancione il Comune attiva almeno la fase di attenzione, con una decisione del Sindaco.',
      n: [8, 9], g3: 0.25 },
    { id: 3, nome: 'rossa', criticita: 'elevata', cls: 'liv-rossa',
      fase: 'Preallarme', faseNota: 'Con allerta rossa il Comune attiva almeno la fase di preallarme, con una decisione del Sindaco.',
      n: [10, 11], g3: 0.35 }
  ];

  /* ---- Capacità delle squadre ---- */
  var CAPACITA = {
    taglio:      { nome: 'Taglio piante', corto: 'taglio', icona: 'bi-tree-fill', desc: 'attrezzatura per tagliare rami e tronchi, con volontari formati' },
    idro:        { nome: 'Pompe e acqua', corto: 'pompe', icona: 'bi-droplet-fill', desc: 'motopompa e materiale per l\'acqua in strada' },
    logistica:   { nome: 'Materiali e mezzi', corto: 'materiali', icona: 'bi-truck', desc: 'mezzo per trasportare sacchi di sabbia, acqua, materiali' },
    assistenza:  { nome: 'Assistenza alle persone', corto: 'assistenza', icona: 'bi-people-fill', desc: 'volontari per accompagnare e assistere persone con specifiche necessità (senza compiti sanitari)' },
    ricognizione:{ nome: 'Ricognizione e radio', corto: 'ricognizione', icona: 'bi-broadcast', desc: 'controllo a vista del territorio e collegamento radio con la sala' }
  };
  var NOMI_SQUADRE = ['Alfa', 'Bravo', 'Charlie', 'Delta', 'Echo'];

  /* ---- Enti a cui passare una segnalazione ---- */
  var ENTI = {
    vvf: { nome: 'Vigili del Fuoco', breve: 'Vigili del Fuoco', icona: 'bi-fire',
           ruolo: 'Soccorso tecnico urgente: persone intrappolate, crolli, strutture pericolanti, incendi.', fonte: 'S5',
           aChi: 'ai Vigili del Fuoco', diChi: 'dei Vigili del Fuoco',
           rimanda: 'I Vigili del Fuoco rispondono: non è un soccorso tecnico urgente. La segnalazione torna alla sala.',
           ricorda: 'Persone bloccate, intrappolate o in pericolo per crolli e incendi: subito i Vigili del Fuoco.' },
    sanitario: { nome: 'Soccorso sanitario (centrale sanitaria)', breve: 'Soccorso sanitario', icona: 'bi-heart-pulse-fill',
           ruolo: 'Malori, ferite e ogni urgenza sanitaria: il soccorso sanitario di emergenza passa dalla centrale sanitaria di emergenza. Si chiama il 112, il numero unico di emergenza, che passa la chiamata alla centrale sanitaria.', fonte: 'S6',
           aChi: 'al soccorso sanitario', diChi: 'del soccorso sanitario',
           rimanda: 'Il soccorso sanitario risponde: non è un\'urgenza sanitaria. La segnalazione torna alla sala.',
           ricorda: 'Una persona che sta male ha bisogno del soccorso sanitario: si passa subito, senza aspettare.' },
    pl: { nome: 'Polizia Locale e Forze dell\'ordine', breve: 'Polizia Locale', icona: 'bi-sign-stop-fill',
           ruolo: 'Viabilità: presidia e chiude fisicamente una strada, devia e regola il traffico.', fonte: 'S3',
           aChi: 'alla Polizia Locale', diChi: 'della Polizia Locale',
           rimanda: 'La Polizia Locale risponde: non è un problema di viabilità. La segnalazione torna alla sala.' },
    rete: { nome: 'Gestore della rete (luce, acqua)', breve: 'Gestore rete', icona: 'bi-lightning-charge-fill',
           ruolo: 'Interventi sugli impianti: i volontari segnalano, non intervengono sulle reti.', fonte: 'S9',
           aChi: 'al gestore della rete', diChi: 'del gestore della rete',
           rimanda: 'Il gestore della rete risponde: non è un intervento sulla rete. La segnalazione torna alla sala.' },
    sindaco: { nome: 'Sindaco e COC, Centro Operativo Comunale (decisioni)', breve: 'Sindaco / COC', icona: 'bi-flag-fill',
           ruolo: 'Provvedimenti formali per l\'incolumità pubblica: ordinanze di chiusura, evacuazioni. Il Comune dirige i primi soccorsi; il Sindaco è autorità territoriale di protezione civile.', fonte: 'S1',
           aChi: 'al Sindaco e al COC', diChi: 'del Sindaco e del COC',
           rimanda: 'Il COC risponde: qui non serve un provvedimento del Sindaco. La segnalazione torna alla sala.' },
    scarta: { nome: 'Doppia o non confermata: chiudi', breve: 'Chiudi', icona: 'bi-question-circle-fill',
           ruolo: 'Una segnalazione già in carico o senza riscontri non va ripetuta né inseguita: si chiude e, se serve, si verifica sulle fonti ufficiali.', fonte: 'S9' }
  };

  /* ---- Tipi di segnalazione ----
   * risposta: {t:'squadra', cap, dur:[min,max], anche:'pl'?, sacchi:[min,max]?}  oppure {t:'ente', ente}
   * viol: ente che il giocatore NON deve sostituire con i volontari (errore di ruolo grave)
   * luoghi: etichette dei punti della mappa adatti; g: [gravità min, max]
   * testi: varianti con {L} = luogo; spiega: perché la scelta giusta. */
  var TIPI = {
    albero: { nome: 'Albero caduto sulla strada', icona: 'bi-tree-fill', luoghi: ['strada', 'bosco', 'parco', 'area', 'res', 'centro'], g: [1, 2],
      risposta: { t: 'squadra', cap: 'taglio', dur: [12, 20], anche: 'pl' },
      testi: ['Un grosso ramo spezzato blocca mezza carreggiata {L}. Nessuno è coinvolto.',
              'Un albero è caduto di traverso sulla strada {L}. Le auto passano a fatica.',
              'Dopo una raffica, un tronco è finito sulla strada {L}. Non ci sono persone vicine.'],
      spiega: 'Un albero caduto senza persone coinvolte è un lavoro da squadra con attrezzatura e volontari formati. La viabilità, però, non è dei volontari: si avvisa la Polizia Locale (Circolare DPC del 6 agosto 2018).' },
    ramaglie: { nome: 'Tombini e griglie ostruiti', icona: 'bi-droplet-fill', luoghi: ['strada', 'area', 'res', 'centro'], g: [1, 1],
      risposta: { t: 'squadra', cap: 'idro', dur: [8, 14] },
      testi: ['Foglie e ramaglie hanno chiuso le griglie {L}: l\'acqua comincia a ristagnare.',
              'Un residente vede un tombino ostruito {L} e l\'acqua che non scende.'],
      spiega: 'Liberare una griglia prima che l\'acqua si accumuli è prevenzione: basta una squadra con il materiale giusto.' },
    allagSenza: { nome: 'Strada allagata (nessuna persona)', icona: 'bi-water', luoghi: ['strada', 'area', 'res'], g: [1, 2],
      risposta: { t: 'squadra', cap: 'idro', dur: [14, 22], anche: 'pl' },
      testi: ['L\'acqua copre la strada {L}: è alta qualche centimetro e nessuno è in difficoltà.',
              'Un tratto di strada {L} è allagato. Le auto rallentano, ma nessuno è bloccato.'],
      peggiora: { tipo: 'trafficoAcqua', testo: 'L\'acqua sale {L}: un passante chiede di fermare le auto prima del tratto allagato.' },
      spiega: 'Con acqua in strada e nessuna persona in pericolo basta una squadra con la motopompa. Chiudere o presidiare la strada spetta alla Polizia Locale.' },
    sacchi: { nome: 'Richiesta di sacchi di sabbia', icona: 'bi-bag-fill', luoghi: ['res', 'centro', 'area', 'strada'], g: [1, 1],
      risposta: { t: 'squadra', cap: 'logistica', dur: [10, 16], sacchi: [25, 35] },
      testi: ['Un negozio chiede sacchi di sabbia per proteggere l\'ingresso {L}.',
              'Alcuni residenti {L} vogliono sacchi di sabbia davanti a un garage.'],
      spiega: 'I materiali si portano con il mezzo logistico. Le scorte sono limitate: contale.' },
    fragileAiuto: { nome: 'Persona con specifiche necessità da aiutare', icona: 'bi-person-heart', luoghi: ['res', 'centro', 'strada', 'area'], g: [2, 2],
      risposta: { t: 'squadra', cap: 'assistenza', dur: [14, 22] },
      testi: ['Una persona anziana vive sola {L} e chiede aiuto per spostarsi in un piano più alto. Sta bene.',
              'Una persona con difficoltà a camminare {L} non riesce a uscire di casa e chiede compagnia e aiuto. Non ha malori.'],
      spiega: 'Assistere una persona con specifiche necessità che sta bene è un compito dei volontari. Se avesse un malore, servirebbe il 112.' },
    fragileFam: { nome: 'Controllo di una persona anziana', icona: 'bi-person-heart', luoghi: ['res', 'centro', 'strada'], g: [1, 2],
      risposta: { t: 'squadra', cap: 'assistenza', dur: [8, 14] },
      testi: ['Una persona non riesce a sentire un\'anziana di famiglia che abita {L}. Chiede di controllare.',
              'Un vicino chiede di sapere come sta una signora sola che abita {L}: ieri ha detto di stare bene, oggi non ha ancora risposto al telefono.'],
      testiIndizi: ['Un vicino chiama per una persona con specifiche necessità che vive sola {L}: ieri si sentiva molto debole e oggi non risponde al telefono. Chiede di controllare presto.',
              'Una persona chiama per un\'anziana di famiglia che abita {L}: stamattina diceva di sentirsi poco bene, ora non risponde. Chiede un controllo presto.'],
      peggiora: { tipo: 'malore', soloIndizi: true, testo: 'Chi aveva chiamato richiama: la persona che abita {L} sta peggio, serve il soccorso sanitario.' },
      spiega: 'Un controllo a vista per sapere come sta una persona è un compito dei volontari. Se la trovano in difficoltà, chiamano il 112. Se nessuno apre la porta, i volontari non entrano: avvisano il 112.' },
    frana: { nome: 'Piccolo smottamento', icona: 'bi-bricks', luoghi: ['bosco', 'strada', 'lago', 'parco'], g: [2, 2],
      risposta: { t: 'squadra', cap: 'ricognizione', dur: [10, 16] },
      testi: ['Una piccola frana di terra e sassi ha invaso una strada secondaria {L}. Non ci sono persone coinvolte.',
              'Il pendio {L} è scivolato in strada per pochi metri. Nessun veicolo coinvolto.'],
      peggiora: { tipo: 'ordinanza', testo: 'Il pendio {L} continua a muoversi: serve decidere se chiudere la strada.' },
      spiega: 'Con nessuno coinvolto serve prima una ricognizione per capire quanto è grande il problema e riferirlo al COC. La chiusura della strada la decide l\'autorità.' },
    fosso: { nome: 'Fosso che si ingrossa', icona: 'bi-water', luoghi: ['bosco', 'strada', 'lago', 'res'], g: [2, 2],
      risposta: { t: 'squadra', cap: 'ricognizione', dur: [8, 12] },
      testi: ['Un fosso {L} è molto più pieno del solito e l\'acqua è torbida. Nessuno ha visto danni.',
              'Un residente {L} dice che il fosso accanto alla strada sta salendo in fretta.'],
      peggiora: { tipo: 'ordinanza', testo: 'Il fosso {L} continua a salire: serve decidere se chiudere la strada vicina.' },
      spiega: 'Il presidio e il controllo a vista del territorio con collegamento radio sono compiti tipici del volontariato. I volontari controllano a vista da una distanza di sicurezza dall\'acqua e dal pendio.' },
    acquaArea: { nome: 'Acqua per chi aspetta', icona: 'bi-bag-fill', luoghi: ['area', 'centro', 'res'], g: [1, 2],
      risposta: { t: 'squadra', cap: 'logistica', dur: [10, 16] },
      testi: ['Il centro anziani {L} chiede bottiglie d\'acqua: sta finendo le scorte per il caldo.',
              'Alcune persone in attesa {L} non hanno acqua da bere con questo caldo.'],
      spiega: 'Portare acqua con un mezzo è un compito logistico dei volontari.' },
    ghiaccioPedone: { nome: 'Persona ferma su strada ghiacciata', icona: 'bi-snow', luoghi: ['strada', 'res', 'centro'], g: [1, 2],
      risposta: { t: 'squadra', cap: 'assistenza', dur: [8, 14] },
      testi: ['Una persona anziana {L} non osa scendere un tratto ghiacciato. Sta bene e chiede una mano.',
              'Un signore {L} è fermo sul ghiaccio e chiede di essere accompagnato fino a casa. Non è caduto.'],
      spiega: 'Accompagnare una persona che sta bene è assistenza alla popolazione, un compito dei volontari.' },

    /* ---- da passare a un ente ---- */
    autoAcqua: { nome: 'Auto bloccata nell\'acqua con persone a bordo', icona: 'bi-exclamation-triangle-fill', luoghi: ['strada', 'area'], g: [3, 3],
      persone: true, sulPosto: 'Due persone sono nell\'auto in acqua alta: la squadra non ha mezzi né formazione per entrare in acqua e resta a distanza di sicurezza.',
      risposta: { t: 'ente', ente: 'vvf' },
      testi: ['Un\'auto è ferma nell\'acqua alta {L} e dentro ci sono due persone.'],
      spiega: 'Persone bloccate nell\'acqua sono un soccorso tecnico urgente: spetta ai Vigili del Fuoco (D.Lgs. 139/2006, art. 24). I volontari non si mettono in acqua.' },
    alberoPersone: { nome: 'Albero caduto su un\'auto con una persona dentro', icona: 'bi-exclamation-triangle-fill', luoghi: ['strada', 'parco', 'centro'], g: [3, 3],
      persone: true, sulPosto: 'Una persona è nell\'auto sotto l\'albero: la squadra non ha mezzi né formazione per liberarla e resta a distanza di sicurezza.',
      risposta: { t: 'ente', ente: 'vvf' },
      testi: ['Un albero è caduto su un\'auto {L}. Il conducente è dentro e serve aiuto per uscire.'],
      spiega: 'Una persona intrappolata richiede il soccorso tecnico urgente dei Vigili del Fuoco (D.Lgs. 139/2006, art. 24).' },
    franaPersone: { nome: 'Frana con persone coinvolte', icona: 'bi-exclamation-triangle-fill', luoghi: ['bosco', 'strada', 'lago'], g: [3, 3],
      persone: true, sulPosto: 'Ci sono persone nell\'auto coinvolta dalla frana: la squadra non ha mezzi né formazione per questo soccorso e resta a distanza di sicurezza.',
      risposta: { t: 'ente', ente: 'vvf' },
      testi: ['Una frana {L} ha coinvolto un\'auto: dentro ci sono persone.'],
      spiega: 'Ricerca e soccorso di persone sotto o dentro macerie e terra sono soccorso tecnico urgente dei Vigili del Fuoco.' },
    cornicione: { nome: 'Insegna o cornicione pericolante', icona: 'bi-bricks', luoghi: ['centro', 'strada', 'res'], g: [2, 2],
      personeDaG3: true, sulPosto: 'La struttura è pericolante: la squadra non sale e non la tocca, resta a distanza e lo comunica alla sala.',
      peggiora: { tipo: 'cornicione', g: 3, testo: 'Un pezzo è caduto sul marciapiede {L}: per fortuna non passava nessuno. Altri pezzi possono cadere.' },
      risposta: { t: 'ente', ente: 'vvf' },
      testi: ['Una grande insegna {L} oscilla e sembra staccarsi sopra il marciapiede.',
              'Alcuni pezzi di cornicione {L} sono già caduti e altri sembrano pronti a cedere.'],
      spiega: 'La messa in sicurezza di strutture pericolanti è soccorso tecnico urgente dei Vigili del Fuoco: i volontari non salgono né toccano la struttura.' },
    sterpi: { nome: 'Fumo da sterpaglie', icona: 'bi-fire', luoghi: ['bosco', 'parco', 'margine'], g: [2, 3],
      personeDaG3: true, sulPosto: 'C\'è un principio d\'incendio: la squadra non ha mezzi né formazione per spegnerlo, resta a distanza e lo comunica alla sala.',
      risposta: { t: 'ente', ente: 'vvf' },
      testi: ['Una colonna di fumo sale dalle sterpaglie {L}. Si sente odore di bruciato.'],
      spiega: 'Un principio d\'incendio è un intervento dei Vigili del Fuoco: chi lo vede chiama il numero di emergenza, non prova a spegnerlo.' },
    malore: { nome: 'Persona che sta male', icona: 'bi-heart-pulse-fill', luoghi: ['res', 'centro', 'strada', 'area'], g: [3, 3],
      persone: true, sulPosto: 'La persona ha bisogno di cure: i volontari non fanno diagnosi né cure e lo comunicano alla sala.',
      risposta: { t: 'ente', ente: 'sanitario' },
      testi: ['Una persona anziana {L} respira a fatica e ha un forte capogiro.',
              'Una persona {L} si sente molto male: è pallida e sudata, non riesce ad alzarsi.'],
      spiega: 'Ogni urgenza sanitaria passa dalla centrale sanitaria di emergenza (DPR 27 marzo 1992, art. 3). I volontari non fanno diagnosi né cure.' },
    ossigeno: { nome: 'Persona con ossigeno senza corrente', icona: 'bi-heart-pulse-fill', luoghi: ['res', 'centro'], g: [3, 3],
      persone: true, sulPosto: 'La persona ha bisogno di cure: i volontari non fanno diagnosi né cure e lo comunicano alla sala.',
      risposta: { t: 'ente', ente: 'sanitario' },
      testi: ['Un familiare chiama: il padre usa l\'ossigeno a casa {L} e la corrente è saltata.'],
      spiega: 'Una persona che dipende da un apparecchio sanitario è un\'urgenza sanitaria: va al soccorso sanitario, che sa valutare e intervenire.' },
    ipotermia: { nome: 'Persona infreddolita e confusa', icona: 'bi-heart-pulse-fill', luoghi: ['strada', 'centro', 'parco'], g: [3, 3],
      persone: true, sulPosto: 'La persona ha bisogno di cure: i volontari non fanno diagnosi né cure e lo comunicano alla sala.',
      risposta: { t: 'ente', ente: 'sanitario' },
      testi: ['Una persona {L} è ferma al freddo, trema ed è confusa: non risponde bene alle domande.'],
      spiega: 'Confusione e freddo intenso sono segnali sanitari: serve il soccorso sanitario.' },
    blackout: { nome: 'Mancanza di corrente', icona: 'bi-lightning-charge-fill', luoghi: ['res', 'centro', 'strada', 'area'], g: [1, 2],
      sulPosto: 'Il guasto è sulla rete: i volontari non intervengono sugli impianti e lo comunicano alla sala.',
      risposta: { t: 'ente', ente: 'rete' },
      testi: ['Alcune vie {L} sono senza corrente da dieci minuti. Nessuno ha bisogno di cure.',
              'Un residente {L} segnala il buio in tutto il caseggiato. Nessuno è in difficoltà.'],
      spiega: 'Un guasto alla rete elettrica lo ripara il gestore: tu segnali con precisione la zona. Se c\'è chi dipende da un apparecchio sanitario, si chiama il 112, che passa la chiamata alla centrale sanitaria.' },
    acquaGuasto: { nome: 'Acqua che manca o perde', icona: 'bi-droplet-fill', luoghi: ['res', 'centro', 'strada'], g: [1, 1],
      sulPosto: 'Il guasto è sulla rete: i volontari non intervengono sugli impianti e lo comunicano alla sala.',
      risposta: { t: 'ente', ente: 'rete' },
      testi: ['Un tubo perde e una strada {L} è piena d\'acqua pulita.',
              'In alcune case {L} è mancata l\'acqua dai rubinetti.'],
      spiega: 'I guasti alle condutture sono del gestore del servizio: i volontari segnalano.' },
    semaforo: { nome: 'Semaforo spento, serve regolare il traffico', icona: 'bi-sign-stop-fill', luoghi: ['centro', 'strada'], g: [1, 2], viol: 'pl',
      sulPosto: 'La squadra non può fermare né regolare il traffico: resta sul marciapiede e lo comunica alla sala.',
      risposta: { t: 'ente', ente: 'pl' },
      testi: ['Il semaforo di un incrocio {L} è spento e le auto si incastrano. Un cittadino chiede: «Mandate un volontario a dirigere il traffico».'],
      spiega: 'I volontari non regolano il traffico e non usano la paletta: spetta alla Polizia Locale e alle Forze dell\'ordine (artt. 11 e 12 del Codice della Strada; Circolare DPC 6 agosto 2018). La circolare riguarda le manifestazioni pubbliche; in emergenza vale lo stesso principio, perché i servizi di polizia stradale spettano agli organi elencati nell\'art. 12 del Codice della Strada, e i volontari non ci sono.' },
    trafficoAcqua: { nome: 'Richiesta di fermare le auto', icona: 'bi-sign-stop-fill', luoghi: ['strada', 'area'], g: [2, 2], viol: 'pl',
      sulPosto: 'La squadra non può fermare né regolare il traffico: resta sul marciapiede e lo comunica alla sala.',
      peggiora: { tipo: 'autoAcqua', testo: 'Un\'auto è entrata nel tratto allagato {L} e si è fermata con persone a bordo.' },
      risposta: { t: 'ente', ente: 'pl' },
      testi: ['Un\'auto sta per entrare nell\'acqua alta {L}. Un passante chiede: «Mandate subito due volontari a fermare chi arriva».',
              'Dicono di mandare volontari in mezzo alla strada {L} a bloccare le auto davanti al tratto allagato.'],
      spiega: 'Fermare le auto e chiudere la strada non è un compito dei volontari: lo fa la Polizia Locale (Circolare DPC 6 agosto 2018, artt. 11 e 12 del Codice della Strada). La circolare riguarda le manifestazioni pubbliche; in emergenza vale lo stesso principio, perché i servizi di polizia stradale spettano agli organi elencati nell\'art. 12 del Codice della Strada, e i volontari non ci sono.' },
    ghiaccioAuto: { nome: 'Auto sbandata sul ghiaccio', icona: 'bi-cone-striped', luoghi: ['strada', 'centro'], g: [1, 2], viol: 'pl',
      sulPosto: 'La squadra non può fermare né regolare il traffico: resta sul marciapiede e lo comunica alla sala.',
      risposta: { t: 'ente', ente: 'pl' },
      testi: ['Un\'auto è sbandata sul ghiaccio {L} e ostruisce la corsia. Il conducente sta bene.'],
      spiega: 'La strada ostruita è un problema di viabilità: la gestisce la Polizia Locale. Nessuno è ferito, quindi non serve il soccorso sanitario.' },
    ordinanza: { nome: 'Serve chiudere una strada o un\'area', icona: 'bi-flag-fill', luoghi: ['strada', 'bosco', 'lago'], g: [2, 2],
      sulPosto: 'Serve una decisione del Sindaco: la squadra non può chiudere strade né far lasciare le case, e lo comunica alla sala.',
      risposta: { t: 'ente', ente: 'sindaco' },
      testi: ['Il pendio {L} continua a muoversi. Un tecnico chiede una chiusura formale della strada vicina.',
              'La strada {L} è molto pericolosa con questo tempo: i residenti chiedono che venga chiusa ufficialmente.'],
      spiega: 'Chiusure formali e provvedimenti per la sicurezza sono decisioni del Sindaco, autorità territoriale di protezione civile (art. 6), che adotta i provvedimenti urgenti per l\'incolumità pubblica (D.Lgs. 1/2018, art. 12, comma 5).' },
    evacuazione: { nome: 'Dubbio su un\'evacuazione', icona: 'bi-flag-fill', luoghi: ['margine', 'res', 'strada'], g: [2, 3],
      sulPosto: 'Serve una decisione del Sindaco: la squadra non può chiudere strade né far lasciare le case, e lo comunica alla sala.',
      risposta: { t: 'ente', ente: 'sindaco' },
      testi: ['Alcune famiglie {L} chiedono se devono lasciare le case vicino a un pendio instabile.'],
      spiega: 'Far lasciare le case è un provvedimento urgente del Sindaco (D.Lgs. 1/2018, artt. 6 e 12, comma 5), che decide con il COC; il Comune dirige i primi soccorsi (art. 12, commi 1 e 2). I volontari non decidono evacuazioni.' },
    falsa: { nome: 'Messaggio inoltrato senza conferme', icona: 'bi-chat-dots', luoghi: ['centro', 'strada', 'area', 'res', 'lago'], g: [1, 1], falsa: true,
      risposta: { t: 'ente', ente: 'scarta' },
      testi: ['Arriva un messaggio inoltrato da una catena social: «Hanno detto che hanno chiuso tutto {L}, state lontani». Nessun nome, nessuna foto, nessuna fonte.',
              'Una catena di messaggi dice che «un muro è crollato» {L}. Nessuno l\'ha visto di persona e nessuna foto.'],
      spiega: 'Un messaggio senza fonte non è una segnalazione verificata: non si manda nessuno a rischio. Si controllano le fonti ufficiali (Regione, Comune, Protezione Civile) prima di rilanciare.' }
  };

  var FONTI = {
    S1: 'D.Lgs. 1/2018 (Codice della protezione civile), artt. 6 e 12, comma 5',
    S2: 'D.Lgs. 1/2018 (Codice della protezione civile), art. 12',
    S3: 'Circolare del Dipartimento della Protezione Civile del 6 agosto 2018',
    S5: 'D.Lgs. 139/2006, art. 24',
    S6: 'DPR 27 marzo 1992, art. 3',
    S9: 'Regola di gioco (buona pratica: controllare sui canali ufficiali)'
  };

  /* Regole in breve, mostrate nel riquadro «Chi fa che cosa» */
  var RUOLI = [
    { chi: 'Vigili del Fuoco', cosa: 'Soccorso tecnico urgente: persone intrappolate, strutture pericolanti, incendi.', fonte: 'D.Lgs. 139/2006, art. 24' },
    { chi: 'Soccorso sanitario', cosa: 'Ogni urgenza sanitaria: malori, ferite, persone che dipendono da apparecchi. Si chiama il 112, che passa la chiamata alla centrale sanitaria.', fonte: 'DPR 27 marzo 1992, art. 3; ARES 118' },
    { chi: 'Polizia Locale e Forze dell\'ordine', cosa: 'Viabilità: presidiano e chiudono fisicamente le strade, deviano e regolano il traffico. I volontari non regolano il traffico e non usano la paletta.', fonte: 'Circolare DPC 6 agosto 2018; artt. 11 e 12 Codice della Strada' },
    { chi: 'Sindaco e COC (Centro Operativo Comunale)', cosa: 'Il Comune dirige i primi soccorsi. Il Sindaco, autorità territoriale di protezione civile, adotta i provvedimenti urgenti per l\'incolumità pubblica: ordinanze di chiusura, evacuazioni.', fonte: 'D.Lgs. 1/2018, artt. 6 e 12, commi 1, 2 e 5' },
    { chi: 'Gestori delle reti', cosa: 'Luce, acqua: riparano loro. I volontari segnalano.', fonte: 'Regola di gioco' },
    { chi: 'Volontari del Gruppo comunale', cosa: 'Presidio e ricognizione, materiali e logistica, assistenza a persone con specifiche necessità che stanno bene, taglio di piante con squadre formate. Intervengono su attivazione del Comune.', fonte: 'D.Lgs. 1/2018, art. 12, comma 2, lettera h), e art. 32' }
  ];

  global.SALAOP_DATI = {
    ALLERTE: ALLERTE, LIVELLI: LIVELLI, CAPACITA: CAPACITA, NOMI_SQUADRE: NOMI_SQUADRE,
    ENTI: ENTI, TIPI: TIPI, FONTI: FONTI, RUOLI: RUOLI,
    /* Mappa: 1 unità = circa 3 metri; velocità media 25 km/h (semplificazione di gioco) */
    MIN_PER_UNITA: 1 / 139,
    DURATA_MAX: 120, FINE_FORZATA: 150,
    /* Regole di gioco inventate (FONTI.md, «Conseguenze e sconfitte»): minuti di gioco */
    RITARDO_ENTE: [4, 6], RICHIAMATA: [5, 8], AIUTO_AVVISO: 5, G3_DISTANZA: 6
  };
})(window);
