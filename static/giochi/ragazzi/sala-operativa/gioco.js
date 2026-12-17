/* Sala operativa: gestionale in tempo reale sulla mappa di Genzano di Roma.
 * Dati e regole: dati.js. Fonti: FONTI.md. JavaScript entro ECMAScript 2018.
 * Ogni partita genera uno scenario nuovo (tipo e livello di allerta, segnalazioni,
 * luoghi, risorse, imprevisti) e ricorda le ultime partite per non ripeterle.
 * ?seme=N e ?min=MS (millisecondi per minuto di gioco) servono solo ai collaudi. */
(function () {
  'use strict';
  var D = window.SALAOP_DATI;
  var $ = function (id) { return document.getElementById(id); };

  /* ------------------------------------------------------------------ casualità */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function seedCasuale() {
    try {
      var a = new Uint32Array(1);
      window.crypto.getRandomValues(a);
      return a[0];
    } catch (e) { return Math.floor(Math.random() * 4294967296); }
  }
  var params = new URLSearchParams(window.location.search);
  var SEME_FISSO = params.get('seme') ? parseInt(params.get('seme'), 10) : null;
  var MS_MIN_TEST = params.get('min') ? Math.max(20, parseInt(params.get('min'), 10)) : null;
  var rng = Math.random;
  function rnd(a, b) { return a + Math.floor(rng() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(rng() * arr.length)]; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ------------------------------------------------------------------ mappa e luoghi */
  var MAPPA = null; // { luoghi: [{id,nome,etichetta,x,y,tags}], vista }
  var TAG_LUOGO = {
    casa: ['res'], scuola: ['centro'], parco: ['parco'], strada: ['strada'], comune: ['centro'],
    lago: ['lago'], bosco: ['bosco'], margine: ['margine', 'res'], piazza: ['centro'], parcheggio: ['area', 'strada']
  };
  var ETICH_LUOGO = {
    casa: 'una zona residenziale', scuola: 'la Scuola Giovanni Pascoli', parco: 'il Parco Sforza-Cesarini',
    strada: 'una strada in discesa', comune: 'il Municipio', lago: 'il Lago di Nemi', bosco: 'il bosco a ovest del paese',
    margine: 'le case al margine del bosco', piazza: 'Piazza Tommaso Frasconi', parcheggio: 'un parcheggio'
  };
  function dist(a, b) { var dx = a.x - b.x, dy = a.y - b.y; return Math.sqrt(dx * dx + dy * dy); }

  function costruisciMappa(d) {
    var pool = [], id;
    for (id in d.luoghi) {
      if (!Object.prototype.hasOwnProperty.call(d.luoghi, id) || id === 'comune') continue;
      pool.push({ id: id, nome: d.luoghi[id].nome, etichetta: 'presso ' + (ETICH_LUOGO[id] || d.luoghi[id].nome),
        x: d.luoghi[id].x, y: d.luoghi[id].y, tags: TAG_LUOGO[id] || ['centro'] });
    }
    d.aree.forEach(function (a) {
      var tipo = a.tipo === 'AA' ? 'area di attesa' : (a.tipo === 'AS' ? 'area di ammassamento soccorritori' : 'area di ricovero');
      var tags = a.tipo === 'AA' ? ['area', 'res'] : (a.tipo === 'AS' ? ['area', 'strada'] : ['area', 'parco']);
      pool.push({ id: a.id, nome: a.nome, etichetta: 'presso l\'' + tipo + ' ' + a.id + ' (' + a.nome + ')', x: a.x, y: a.y, tags: tags });
    });
    // punti quasi coincidenti (es. piazza e AA1): se ne tiene uno solo
    var out = [];
    pool.forEach(function (p) {
      for (var i = 0; i < out.length; i++) { if (dist(out[i], p) < 45) return; }
      out.push(p);
    });
    var sede = d.luoghi.comune || { x: 528, y: 407 };
    return { luoghi: out, sede: { x: sede.x, y: sede.y }, vista: d.vista || [1000, 1116] };
  }

  /* ------------------------------------------------------------------ storico delle partite */
  var CHIAVE_STORICO = 'salaop.storico.v1';
  function leggiStorico() {
    try { var s = JSON.parse(window.localStorage.getItem(CHIAVE_STORICO) || '[]'); return Array.isArray(s) ? s : []; }
    catch (e) { return []; }
  }
  function salvaStorico(sc) {
    try {
      var s = leggiStorico();
      s.push({ chiavi: sc.chiavi, ordine: sc.ordine, allerta: sc.allerta.id, liv: sc.liv.id });
      window.localStorage.setItem(CHIAVE_STORICO, JSON.stringify(s.slice(-6)));
    } catch (e) { /* storage non disponibile: nessun ricordo, il gioco funziona lo stesso */ }
  }
  function somiglianza(sc, storico) {
    var peggiore = 0;
    storico.forEach(function (h) {
      var a = sc.chiavi, b = h.chiavi || [], inter = 0, i;
      for (i = 0; i < a.length; i++) { if (b.indexOf(a[i]) >= 0) inter++; }
      var unione = a.length + b.length - inter;
      var s = unione ? inter / unione : 0;
      if (h.allerta === sc.allerta.id) s += 0.1;
      if (h.ordine && sc.ordine.slice(0, 3).join() === h.ordine.slice(0, 3).join()) s += 0.5;
      if (s > peggiore) peggiore = s;
    });
    return peggiore;
  }

  /* ------------------------------------------------------------------ generazione dello scenario */
  function sceltaPesata(pesi) {
    var tot = 0, k;
    for (k in pesi) { if (Object.prototype.hasOwnProperty.call(pesi, k)) tot += pesi[k]; }
    var r = rng() * tot;
    for (k in pesi) {
      if (!Object.prototype.hasOwnProperty.call(pesi, k)) continue;
      r -= pesi[k];
      if (r <= 0) return k;
    }
    return k;
  }

  function generaScenario() {
    var allerta = pick(D.ALLERTE);
    var rl = rng();
    var liv = rl < 0.3 ? D.LIVELLI[0] : (rl < 0.75 ? D.LIVELLI[1] : D.LIVELLI[2]);
    // Per i temporali non esiste l'allerta rossa (DGR Lazio 865/2019): la scala si ferma all'arancione
    if (allerta.maxLiv && liv.id > allerta.maxLiv) liv = D.LIVELLI[allerta.maxLiv - 1];
    var n = rnd(liv.n[0], liv.n[1]);
    var luoghi = MAPPA.luoghi;

    // risorse: 4 o 5 squadre, ogni capacità coperta da almeno una squadra
    var caps = shuffle(Object.keys(D.CAPACITA));
    var nSq = rng() < 0.5 ? 4 : 5;
    var nomi = shuffle(D.NOMI_SQUADRE).slice(0, nSq);
    var squadre = nomi.map(function (nome, i) {
      return { id: 's' + i, nome: nome, lettera: nome.charAt(0), caps: [caps[i]], pos: { x: MAPPA.sede.x, y: MAPPA.sede.y },
        fatica: rnd(0, 30), stato: 'libera', segId: null, tFine: 0, tArrivo: 0, da: null, a: null, tPart: 0, finoA: 0 };
    });
    if (nSq === 4) { pick(squadre).caps.push(caps[4]); }
    if (rng() < 0.5) {
      var sq2 = pick(squadre), extra = pick(Object.keys(D.CAPACITA));
      if (sq2.caps.indexOf(extra) < 0 && sq2.caps.length < 2) sq2.caps.push(extra);
    }

    // segnalazioni
    var usati = {}, conta = {};
    function sceltaTipo() {
      for (var tent = 0; tent < 12; tent++) {
        var t = sceltaPesata(allerta.pesi);
        if (t === 'falsa') continue;
        if ((conta[t] || 0) >= 2) continue;
        return t;
      }
      return sceltaPesata(allerta.pesi) === 'falsa' ? 'blackout' : sceltaPesata(allerta.pesi);
    }
    var tipi = [];
    var nReali = n - 2; // una falsa e una doppia sempre presenti
    for (var i = 0; i < nReali; i++) { var t = sceltaTipo(); conta[t] = (conta[t] || 0) + 1; tipi.push(t); }
    // almeno una richiesta di fare ciò che ai volontari non spetta (se il tipo di allerta lo prevede)
    var viol = ['semaforo', 'trafficoAcqua', 'ghiaccioAuto'].filter(function (k) { return allerta.pesi[k]; });
    var haViol = tipi.some(function (k) { return D.TIPI[k].viol; });
    if (!haViol && viol.length) tipi[rnd(0, tipi.length - 1)] = pick(viol);
    // almeno una segnalazione grave passata a un ente (se prevista)
    var gravi = ['malore', 'autoAcqua', 'alberoPersone', 'franaPersone', 'ossigeno', 'ipotermia', 'sterpi'].filter(function (k) { return allerta.pesi[k]; });
    var haGrave = tipi.some(function (k) { return D.TIPI[k].risposta.t === 'ente' && D.TIPI[k].g[1] === 3; });
    if (!haGrave && gravi.length) tipi[rnd(0, tipi.length - 1)] = pick(gravi);
    tipi.push('falsa');
    tipi = shuffle(tipi);

    // orari di arrivo
    var tMax = D.DURATA_MAX - 25;
    var tempi = [rnd(1, 3)];
    for (i = 1; i < tipi.length; i++) { tempi.push(rnd(4, tMax)); }
    tempi.sort(function (a, b) { return a - b; });
    for (i = 1; i < tempi.length; i++) { if (tempi[i] - tempi[i - 1] < 2) tempi[i] = tempi[i - 1] + 2; }

    var segs = [], idn = 1;
    tipi.forEach(function (k, idx) {
      var tdef = D.TIPI[k];
      var t0 = tempi[idx];
      var cand = luoghi.filter(function (p) {
        return !usati[p.id] && p.tags.some(function (tg) { return tdef.luoghi.indexOf(tg) >= 0; });
      });
      if (!cand.length) cand = luoghi.filter(function (p) { return !usati[p.id]; });
      var vicini = segs.filter(function (s) { return Math.abs(s.t - t0) < 25; });
      var lontani = cand.filter(function (p) { return vicini.every(function (s) { return dist(s.luogo, p) > 90; }); });
      var luogo = pick(lontani.length ? lontani : cand);
      usati[luogo.id] = true;
      var pAlto = liv.id === 1 ? 0.3 : (liv.id === 2 ? 0.45 : 0.6);
      var g = tdef.g[0] === tdef.g[1] ? tdef.g[0] : (rng() < pAlto ? tdef.g[1] : tdef.g[0]);
      var indizi = !!(tdef.testiIndizi && rng() < 0.5);
      var seg = { id: idn++, t: t0, tipo: k, g: g, luogo: luogo, testo: pick(indizi ? tdef.testiIndizi : tdef.testi).replace('{L}', luogo.etichetta), cond: null, indizi: indizi };
      if (tdef.risposta.sacchi) seg.sacchi = rnd(tdef.risposta.sacchi[0], tdef.risposta.sacchi[1]);
      segs.push(seg);
    });
    // regola di equità: due segnalazioni di gravità alta non arrivano quasi insieme
    var ultimaG3 = -99;
    segs.forEach(function (sg) {
      if (sg.g !== 3) return;
      if (sg.t - ultimaG3 < D.G3_DISTANZA) sg.t = ultimaG3 + D.G3_DISTANZA;
      ultimaG3 = sg.t;
    });
    segs.sort(function (a, b) { return a.t - b.t; });
    // la doppia: copia di una segnalazione precedente di gravità bassa
    var origs = segs.filter(function (s) { return s.g < 3 && s.tipo !== 'falsa' && s.t < tMax - 8; });
    if (origs.length) {
      var o = pick(origs);
      var lgd = { id: o.luogo.id, nome: o.luogo.nome, etichetta: o.luogo.etichetta, tags: o.luogo.tags, x: o.luogo.x + 30, y: o.luogo.y + 30 };
      segs.push({ id: idn++, t: o.t + rnd(4, 12), tipo: 'falsa', g: 1, luogo: lgd, doppiaDi: 0, origRef: o, cond: null, testo: '' });
    } else {
      segs.push({ id: idn++, t: rnd(20, 60), tipo: 'falsa', g: 1, luogo: pick(luoghi), cond: null, testo: pick(D.TIPI.falsa.testi).replace('{L}', 'presso il centro') });
    }
    segs.sort(function (a, b) { return a.t - b.t; });
    segs.forEach(function (s, ix) { s.id = ix + 1; });
    segs.forEach(function (s) { // collega la doppia all'id definitivo dell'originale
      if (s.origRef) {
        s.doppiaDi = s.origRef.id;
        s.testo = 'Un\'altra persona chiama per lo stesso problema già in carico alla sala (segnalazione n. ' + s.origRef.id + '): ' + s.origRef.testo;
        s.origTipo = s.origRef.tipo;
        delete s.origRef;
      }
    });

    // imprevisti
    var tb = rnd(50, 75);
    var delta = liv.id === 3 ? -1 : (liv.id === 1 ? 1 : (rng() < 0.5 ? 1 : -1));
    var imprevisti = [{ t: tb, k: 'bollettino', delta: delta }];
    var nAv = rnd(1, 2);
    for (i = 0; i < nAv; i++) imprevisti.push({ t: rnd(15, 90), k: 'avaria', dur: rnd(20, 30) });
    imprevisti.push({ t: rnd(10, 70), k: 'strada', dur: rnd(25, 35), centro: pick(luoghi), raggio: 190, mult: 1.8 });
    imprevisti.sort(function (a, b) { return a.t - b.t; });
    // segnalazioni condizionate al bollettino
    var base = segs.length, extraId = base + 1;
    var tipiExtra = Object.keys(allerta.pesi).filter(function (k) { return k !== 'falsa' && D.TIPI[k].g[1] < 3; });
    for (i = 0; i < 2; i++) {
      var tk = pick(tipiExtra), td = D.TIPI[tk];
      var cc = luoghi.filter(function (p) { return p.tags.some(function (tg) { return td.luoghi.indexOf(tg) >= 0; }); });
      var lg = pick(cc.length ? cc : luoghi);
      var ind = !!(td.testiIndizi && rng() < 0.5);
      var es = { id: 100 + extraId++, t: tb + rnd(3, 22), tipo: tk, g: td.g[1], luogo: lg, cond: 'su', indizi: ind, testo: pick(ind ? td.testiIndizi : td.testi).replace('{L}', lg.etichetta) };
      if (td.risposta.sacchi) es.sacchi = rnd(td.risposta.sacchi[0], td.risposta.sacchi[1]);
      segs.push(es);
    }
    segs.filter(function (s) { return s.t > tb + 4 && s.g < 3 && s.tipo !== 'falsa' && s.doppiaDi == null && !s.cond; })
      .slice(0, 2).forEach(function (s) { s.cond = 'giu'; });
    segs.sort(function (a, b) { return a.t - b.t; });

    var nSacchi = segs.filter(function (s) { return s.sacchi; }).length;
    var sacchi = nSacchi ? nSacchi * 22 + rnd(0, 20) : 0;
    var chiavi = segs.filter(function (s) { return s.cond !== 'su'; }).map(function (s) { return s.tipo + '@' + s.luogo.id; });
    var ordine = segs.filter(function (s) { return s.cond !== 'su'; }).map(function (s) { return s.tipo; });
    var oraInizio = rnd(5 * 60 + 30, 20 * 60);
    return { allerta: allerta, liv: liv, squadre: squadre, segs: segs, imprevisti: imprevisti, sacchi: sacchi,
      chiavi: chiavi, ordine: ordine, oraInizio: oraInizio };
  }

  // Lo scenario nasce da un seme (rngScenario); la partita usa un secondo generatore (rngGioco),
  // così un'azione diversa non cambia lo scenario e «Riprova lo stesso caso» lo ricrea uguale.
  function scenarioNuovo(semeDato) {
    var storico = leggiStorico();
    var migliore = null, simMin = 9;
    var fisso = semeDato != null ? semeDato : SEME_FISSO;
    var base = seedCasuale();
    var tentativi = fisso !== null ? 1 : 8;
    for (var i = 0; i < tentativi; i++) {
      var seme = fisso !== null ? (fisso >>> 0) : ((base + i * 7919) >>> 0);
      rng = mulberry32(seme);
      var sc = generaScenario();
      sc.seme = seme;
      var sm = somiglianza(sc, storico);
      if (sm < simMin) { simMin = sm; migliore = sc; }
      if (sm < 0.15) break;
    }
    var viste = {};
    storico.forEach(function (h) { (h.chiavi || []).forEach(function (c) { viste[c] = true; }); });
    var reali = migliore.chiavi.length, nuove = migliore.chiavi.filter(function (c) { return !viste[c]; }).length;
    migliore.percNuove = storico.length ? Math.round(100 * nuove / reali) : null;
    migliore.nPartitePrec = storico.length;
    rng = mulberry32((migliore.seme ^ 0x9E3779B9) >>> 0); // generatore della partita
    return migliore;
  }

  /* ------------------------------------------------------------------ stato di gioco */
  var S = null;
  var SC_MIN = { 1: 50, 2: 32, 3: 18 }; // minuti disponibili per gravità
  var GRAV = { 1: 'bassa', 2: 'media', 3: 'alta' };
  var msPerMin = 1500, pausa = false, ultimo = 0, timer = null, bloccoTocchi = 0, mappaScala = 1;
  // «Libera»: si può sbagliare e si scopre alla fine; «Con aiuto»: nessuna sconfitta, il perché subito.
  var modo = 'aiuto', aPassi = false;
  function conAiuto() { return modo === 'aiuto'; }

  function nuovaPartita(opz) {
    opz = opz || {};
    var sc = scenarioNuovo(opz.seme != null ? opz.seme : null);
    if (opz.seme == null) salvaStorico(sc); // «Riprova lo stesso caso» non tocca lo storico
    S = {
      sc: sc, seme: sc.seme, tentativo: opz.tentativo || 0, t: 0, sacchi: sc.sacchi, liv: sc.liv,
      coda: sc.segs.slice(), segs: [], squadre: sc.squadre, sel: null, finito: false,
      imprev: sc.imprevisti.slice(), strade: [], log: [], g3tot: 0, g3ok: 0, falseTot: 0, falseOk: 0,
      faticaMax: 0, ripassa: {}, sacchiUsati: 0, risolte: 0, perse: 0, viol: 0,
      errori: [], bene: [], richiamate: [], sconfitta: null
    };
  }

  function minToOra(m) {
    var tot = Math.floor(S.sc.oraInizio + m);
    var h = Math.floor(tot / 60) % 24, mm = tot % 60;
    return (h < 10 ? '0' : '') + h + ':' + (mm < 10 ? '0' : '') + mm;
  }
  function segById(id) { for (var i = 0; i < S.segs.length; i++) if (S.segs[i].id === id) return S.segs[i]; return null; }
  function sqById(id) { for (var i = 0; i < S.squadre.length; i++) if (S.squadre[i].id === id) return S.squadre[i]; return null; }
  function tipoDi(seg) { return D.TIPI[seg.tipo]; }
  function nomeSeg(seg) {
    if (seg.doppiaDi != null) return 'Doppione: ' + D.TIPI[seg.origTipo].nome;
    return tipoDi(seg).nome;
  }
  function eFalsa(seg) { return seg.tipo === 'falsa' || seg.doppiaDi != null; }
  // S1: persone in pericolo che hanno bisogno di un ente (regola di gioco, FONTI.md)
  function eS1(seg) { var td = tipoDi(seg); return !eFalsa(seg) && (td.persone || (td.personeDaG3 && seg.g === 3)); }
  function inAttesa(seg) { return seg.stato === 'aperta' || seg.stato === 'presso-ente'; }
  function maiuscola(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function intervallo(a) { return rnd(a[0], a[1]); }

  /* ------------------------------------------------------------------ registro, diario e annunci */
  // Il registro descrive che cosa succede: in «Libera» nessun «Bene» o «Errore».
  function logga(testo, esito, segId) {
    esito = esito || 'info';
    S.log.push({ t: S.t, ora: minToOra(S.t), testo: testo, esito: esito, seg: segId || null });
    var ul = $('registro');
    var li = document.createElement('li');
    li.className = 'so-log-' + esito;
    var icona = esito === 'ok' ? 'bi-check-circle-fill' : (esito === 'aiuto' ? 'bi-lightbulb-fill' : (esito === 'att' ? 'bi-exclamation-triangle-fill' : 'bi-info-circle-fill'));
    var parola = esito === 'aiuto' ? 'Con aiuto: ' : (esito === 'att' ? 'Attenzione: ' : '');
    li.innerHTML = '<i class="bi ' + icona + '" aria-hidden="true"></i> <strong class="so-log-ora"></strong> <span class="so-log-testo"></span>';
    li.querySelector('.so-log-ora').textContent = 'Ore ' + minToOra(S.t) + ' ·';
    li.querySelector('.so-log-testo').textContent = parola + testo;
    ul.insertBefore(li, ul.firstChild);
    while (ul.children.length > 40) ul.removeChild(ul.lastChild);
  }
  var annTimer = null;
  function annuncia(testo) {
    var el = $('annuncio');
    el.textContent = '';
    clearTimeout(annTimer);
    annTimer = setTimeout(function () { el.textContent = testo; }, 60);
  }
  // errori e cose fatte bene: si leggono solo nella schermata di fine
  function errore(seg, e) {
    e.t = S.t; e.seg = seg.id; e.tipo = seg.tipo;
    e.testo = 'Ore ' + minToOra(S.t) + ', segnalazione n. ' + seg.id + ': ' + e.testo;
    S.errori.push(e);
    S.ripassa[seg.doppiaDi != null ? 'falsa' : seg.tipo] = true;
  }
  function benFatto(seg, testo, peso) { S.bene.push({ t: S.t, seg: seg.id, testo: testo, peso: peso || 1 }); }
  // «Tempo a passi»: il gioco si ferma da solo a ogni novità e riparte con «Riprendi»
  function fermaPasso(motivo) {
    if (!aPassi || pausa || S.finito) return;
    impostaPausa(true, true, 'Tempo a passi: ' + motivo + ' Il tempo è fermo: tocca «Riprendi» quando vuoi continuare.');
  }

  /* ------------------------------------------------------------------ calcoli */
  function moltStrada(pos) {
    var m = 1;
    S.strade.forEach(function (st) { if (dist(st.centro, pos) < st.raggio) m = Math.max(m, st.mult); });
    return m;
  }
  function etaMinuti(sq, seg) {
    var m = moltStrada(seg.luogo);
    var f = sq.fatica >= 70 ? 1.25 : 1;
    return Math.ceil(2 + dist(sq.pos, seg.luogo) * D.MIN_PER_UNITA * m * f);
  }
  function scadenzaSeg(seg) { return seg.arrivo + SC_MIN[seg.g] * (S.liv.id === 3 ? 0.9 : 1); }
  function haCap(sq, cap) { return sq.caps.indexOf(cap) >= 0; }
  function azioneGiusta(tipo) {
    var td = D.TIPI[tipo], r = td.risposta;
    if (r.t === 'ente') return 'Passarla subito ' + D.ENTI[r.ente].aChi + '.';
    return 'Mandare presto una squadra con «' + D.CAPACITA[r.cap].nome + '»' + (r.anche ? ' e avvisare la Polizia Locale' : '') + '.';
  }

  /* ------------------------------------------------------------------ avanzamento del tempo */
  function avanza(dtMin) {
    var resto = dtMin;
    while (resto > 0 && !S.finito && !pausa) {
      var passo = Math.min(resto, 0.5);
      resto -= passo;
      S.t += passo;
      eventi(passo);
    }
    verificaFine();
    aggiornaUI();
  }

  function eventi(dt) {
    // nuove segnalazioni
    while (S.coda.length && S.coda[0].t <= S.t) {
      var s = S.coda.shift();
      if (s.cond === 'su' && S.liv.id <= S.sc.liv.id) continue; // il bollettino non è salito
      if (s.cond === 'giu' && S.liv.id >= S.sc.liv.id) continue; // il bollettino non è sceso
      s.arrivo = S.t; s.arrivo0 = S.t; s.stato = 'aperta'; s.sq = null; s.tentativi = []; s.pl = false;
      S.segs.push(s);
      if (s.g === 3) S.g3tot++;
      if (eFalsa(s)) S.falseTot++;
      logga('Nuova segnalazione n. ' + s.id + ' · ' + nomeSeg(s) + ' · gravità ' + GRAV[s.g] + ' · ' + s.luogo.etichetta + '.', 'info', s.id);
      annuncia('Nuova segnalazione ' + s.id + ': ' + nomeSeg(s) + ', gravità ' + GRAV[s.g] + '.');
      if (window.AudioSintetico && window.AudioSintetico.tonoNeutro && !pausa) { try { window.AudioSintetico.tonoNeutro(); } catch (e) { /* audio non disponibile */ } }
      fermaPasso('è arrivata la segnalazione n. ' + s.id + '.');
    }
    // richiamate dopo una chiusura: la stessa persona richiama, con gravità aumentata di uno
    S.richiamate = S.richiamate.filter(function (r) {
      if (r.t > S.t) return true;
      var sg = r.seg;
      sg.stato = 'aperta'; sg.g = Math.min(3, sg.g + 1); sg.arrivo = S.t; sg.richiamata = true; sg.tentativi = [];
      sg.testo = 'La stessa persona richiama: la situazione è peggiorata. ' + sg.testoOrig;
      if (sg.g === 3) S.g3tot++;
      logga('La stessa persona richiama per la segnalazione n. ' + sg.id + ': la situazione è peggiorata, ora la gravità è ' + GRAV[sg.g] + '.', 'att', sg.id);
      annuncia('Richiamata per la segnalazione ' + sg.id + '.');
      fermaPasso('è arrivata una richiamata per la segnalazione n. ' + sg.id + '.');
      return false;
    });
    // risposte degli enti: la segnalazione passata all'ente sbagliato torna alla sala
    S.segs.forEach(function (sg) {
      if (sg.stato !== 'presso-ente' || sg.tRitorno > S.t) return;
      sg.stato = 'aperta';
      logga(sg.rimando + ' (Segnalazione n. ' + sg.id + '.)', 'info', sg.id);
      annuncia('La segnalazione ' + sg.id + ' torna alla sala.');
      fermaPasso('la segnalazione n. ' + sg.id + ' è tornata alla sala.');
    });
    // imprevisti
    while (S.imprev.length && S.imprev[0].t <= S.t) { imprevisto(S.imprev.shift()); }
    S.strade = S.strade.filter(function (st) { return st.fino > S.t; });
    // squadre
    S.squadre.forEach(function (sq) { passoSquadra(sq, dt); });
    // «Con aiuto»: avviso quando una segnalazione con persone in pericolo ha pochi minuti
    if (conAiuto()) {
      S.segs.forEach(function (sg) {
        if (S.finito || pausa || sg.avvisoAiuto || !eS1(sg) || !inAttesa(sg)) return;
        if (scadenzaSeg(sg) - S.t > D.AIUTO_AVVISO) return;
        sg.avvisoAiuto = true;
        if (sg.stato === 'presso-ente') sg.stato = 'aperta';
        S.sel = sg.id;
        mostraAiuto(sg, 'La segnalazione n. ' + sg.id + ' riguarda persone in pericolo e restano pochi minuti. ' + tipoDi(sg).spiega);
      });
    }
    // scadenze
    S.segs.slice().forEach(function (sg) {
      if (!S.finito && inAttesa(sg) && S.t >= scadenzaSeg(sg)) scade(sg);
    });
  }

  // Che cosa succede quando il tempo di una segnalazione finisce (regole di gioco, FONTI.md)
  function scade(seg) {
    var td = tipoDi(seg);
    if (S.sel === seg.id) S.sel = null;
    if (eFalsa(seg)) {
      seg.stato = 'scaduta';
      logga('La segnalazione n. ' + seg.id + ' resta senza seguito: ' + (seg.doppiaDi != null ? 'era un doppione.' : 'era un messaggio senza conferme.'), 'info', seg.id);
      return;
    }
    if (eS1(seg)) {
      if (conAiuto()) { // nessuna sconfitta: il tempo si allunga e il perché arriva subito
        seg.arrivo += SC_MIN[seg.g] / 2;
        if (seg.stato === 'presso-ente') seg.stato = 'aperta';
        S.sel = seg.id;
        mostraAiuto(seg, 'Il tempo per la segnalazione n. ' + seg.id + ' è stato allungato. ' + td.spiega);
        return;
      }
      sconfitta(seg);
      return;
    }
    var peg = td.peggiora;
    if (peg && (!peg.soloIndizi || seg.indizi)) { // catena di peggioramento verso un altro tipo
      seg.catena = (seg.catena || []).concat([{ t: S.t, da: seg.tipo }]);
      if (!seg.origine) seg.origine = seg.tipo;
      var ntd = D.TIPI[peg.tipo];
      seg.tipo = peg.tipo; seg.g = peg.g || ntd.g[1]; seg.arrivo = S.t; seg.tentativi = []; seg.indizi = false;
      seg.stato = 'aperta';
      seg.testo = peg.testo.replace('{L}', seg.luogo.etichetta);
      if (seg.g === 3) S.g3tot++;
      logga('Segnalazione n. ' + seg.id + ': la situazione peggiora. ' + seg.testo, 'att', seg.id);
      annuncia('Segnalazione ' + seg.id + ': la situazione peggiora.');
    } else if (seg.g < 3) {
      seg.g++; seg.arrivo = S.t;
      logga('Segnalazione n. ' + seg.id + ': la situazione peggiora, ora la gravità è ' + GRAV[seg.g] + '.', 'att', seg.id);
      annuncia('Segnalazione ' + seg.id + ': la situazione peggiora.');
    } else {
      seg.stato = 'persa'; S.perse++;
      logga('La segnalazione n. ' + seg.id + ' (' + nomeSeg(seg) + ') è rimasta senza risposta.', 'att', seg.id);
      errore(seg, { testo: 'è rimasta senza risposta.', azione: 'La segnalazione è rimasta senza risposta fino alla fine del tempo.', fare: azioneGiusta(seg.tipo), peso: 1 });
      return;
    }
    fermaPasso('la segnalazione n. ' + seg.id + ' è peggiorata.');
  }

  function sconfitta(seg) {
    if (S.finito) return;
    var ente = D.ENTI[tipoDi(seg).risposta.ente];
    S.sconfitta = { seg: seg, t: S.t, bis: !!(seg.richiamata && seg.chiusaVera) };
    seg.stato = 'interrotta';
    logga('Turno interrotto: la segnalazione n. ' + seg.id + ' aveva bisogno ' + ente.diChi + ' e il tempo è finito.', 'att', seg.id);
    S.finito = true;
    clearInterval(timer);
    // la scena si ferma e attenua i colori, poi compare la schermata di fine
    $('game').classList.add('so-fermo');
    annuncia('Turno interrotto.');
    bloccoTocchi = Date.now() + 1400;
    var calmo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(mostraFine, calmo ? 400 : 1300);
  }

  function imprevisto(ev) {
    if (ev.k === 'bollettino') {
      var nuovo = Math.max(1, Math.min(S.sc.allerta.maxLiv || 3, S.liv.id + ev.delta));
      var ente = S.sc.allerta.noCfr ? 'il bollettino del caldo' : 'il Centro Funzionale Regionale';
      if (nuovo === S.liv.id) { // già al limite: nessun cambio
        logga('Nel gioco, ' + ente + ' conferma il livello di allerta ' + S.liv.nome + '.', 'att');
        return;
      }
      S.liv = D.LIVELLI[nuovo - 1];
      logga('Nel gioco, ' + ente + ' aggiorna il bollettino: l\'allerta ' + (ev.delta > 0 ? 'sale a ' : 'scende a ') + S.liv.nome + '.' + (S.sc.allerta.noCfr ? '' : ' ' + S.liv.faseNota), 'att');
      annuncia('Aggiornamento del bollettino: allerta ' + S.liv.nome + '.');
    } else if (ev.k === 'avaria') {
      var libere = S.squadre.filter(function (q) { return q.stato === 'libera'; });
      if (!libere.length) { return; }
      var q = pick(libere);
      q.stato = 'avaria'; q.finoA = S.t + ev.dur;
      logga('La squadra ' + q.nome + ' segnala un guasto al mezzo: resta ferma per circa ' + ev.dur + ' minuti.', 'att');
      annuncia('Squadra ' + q.nome + ': mezzo in avaria.');
    } else if (ev.k === 'strada') {
      S.strade.push({ centro: ev.centro, raggio: ev.raggio, mult: ev.mult, fino: S.t + ev.dur });
      logga('Strada interrotta ' + ev.centro.etichetta + ': per circa ' + ev.dur + ' minuti i tempi di viaggio in quella zona quasi raddoppiano.', 'att');
      annuncia('Strada interrotta in una zona della mappa: tempi di viaggio più lunghi.');
    }
  }

  function passoSquadra(sq, dt) {
    if (sq.stato === 'libera') sq.fatica = Math.max(0, sq.fatica - dt * 1.2);
    else if (sq.stato === 'viaggio') {
      sq.fatica = Math.min(100, sq.fatica + dt * 0.5);
      var fr = Math.min(1, (S.t - sq.tPart) / Math.max(0.1, sq.tArrivo - sq.tPart));
      sq.pos = { x: sq.da.x + (sq.a.x - sq.da.x) * fr, y: sq.da.y + (sq.a.y - sq.da.y) * fr };
      if (S.t >= sq.tArrivo) arrivata(sq);
    } else if (sq.stato === 'lavoro') {
      sq.fatica = Math.min(100, sq.fatica + dt * 1.2);
      if (S.t >= sq.tFine) finitoLavoro(sq);
    } else if (sq.stato === 'riposo') {
      sq.fatica = Math.max(0, sq.fatica - dt * 2.5);
      if (sq.fatica <= 30) sq.stato = 'libera';
    } else if (sq.stato === 'avaria' || sq.stato === 'rientro') {
      if (S.t >= sq.finoA) sq.stato = 'libera';
    }
    if (sq.fatica > S.faticaMax) S.faticaMax = sq.fatica;
  }


  // Che cosa vede sul posto una squadra mandata dove non può risolvere
  function testoSulPosto(seg, sq) {
    var td = tipoDi(seg);
    if (seg.doppiaDi != null) return 'Il problema è già in carico alla sala: la squadra non trova niente di nuovo.';
    if (seg.tipo === 'falsa') return 'Sul posto non c\'è niente di quello che diceva il messaggio.';
    if (td.risposta.t === 'ente') return td.sulPosto || 'Non è un lavoro per i volontari: la squadra lo comunica alla sala.';
    if (!haCap(sq, td.risposta.cap)) return 'La squadra non ha l\'attrezzatura per questo lavoro.';
    return 'La squadra arriva senza sacchi di sabbia: in magazzino sono finiti.';
  }

  function arrivata(sq) {
    sq.pos = { x: sq.a.x, y: sq.a.y };
    var seg = segById(sq.segId);
    if (sq.missione === 'visita') { // la squadra va, guarda, lo comunica e rientra
      sq.stato = 'rientro'; sq.finoA = S.t + 6; sq.segId = null; sq.missione = null;
      if (!seg || !inAttesa(seg)) {
        logga('La squadra ' + sq.nome + ' è sul posto: la segnalazione n. ' + (seg ? seg.id : '') + ' è già in carico, quindi rientra.', 'info', seg ? seg.id : null);
        return;
      }
      var vede = testoSulPosto(seg, sq);
      logga('La squadra ' + sq.nome + ' è sul posto (segnalazione n. ' + seg.id + '). ' + vede + ' La squadra rientra e la segnalazione resta aperta.', 'info', seg.id);
      annuncia('Squadra ' + sq.nome + ' sul posto: la segnalazione ' + seg.id + ' resta aperta.');
      fermaPasso('la squadra ' + sq.nome + ' è sul posto.');
      return;
    }
    if (!seg || seg.stato !== 'assegnata') { sq.stato = 'libera'; sq.segId = null; return; }
    var td = tipoDi(seg);
    var dur = rnd(td.risposta.dur[0], td.risposta.dur[1]) * (sq.fatica >= 70 ? 1.25 : 1);
    sq.stato = 'lavoro'; sq.tFine = S.t + dur;
    logga('La squadra ' + sq.nome + ' è arrivata ' + seg.luogo.etichetta + ' (segnalazione n. ' + seg.id + ') e comincia il lavoro.', 'info', seg.id);
    fermaPasso('la squadra ' + sq.nome + ' è arrivata sul posto.');
  }

  function finitoLavoro(sq) {
    var seg = segById(sq.segId);
    sq.stato = 'libera'; sq.segId = null; sq.missione = null;
    if (sq.fatica >= 90) { sq.stato = 'riposo'; logga('La squadra ' + sq.nome + ' è molto stanca: ora riposa prima di un nuovo turno.', 'att'); }
    if (!seg || seg.stato !== 'assegnata') return;
    var td = tipoDi(seg);
    seg.stato = 'risolta'; S.risolte++;
    if (seg.g === 3) S.g3ok++;
    var msg = 'Segnalazione n. ' + seg.id + ' risolta dalla squadra ' + sq.nome + '.';
    if (td.risposta.anche && !seg.pl) {
      msg += ' La Polizia Locale non è stata avvisata per la viabilità.';
      errore(seg, { testo: 'la Polizia Locale non è stata avvisata per la viabilità.', azione: 'La squadra ha lavorato, ma la Polizia Locale non è stata avvisata per la strada.',
        fare: 'Mandare la squadra e avvisare anche la Polizia Locale per la viabilità.', perche: td.spiega, fonte: D.FONTI.S3,
        ricorda: 'Strade da chiudere o traffico da regolare: lo fa la Polizia Locale, non i volontari.', peso: 1 });
    } else {
      benFatto(seg, 'Segnalazione n. ' + seg.id + ' (' + nomeSeg(seg) + '): squadra con l\'attrezzatura giusta' + (td.risposta.anche ? ' e Polizia Locale avvisata.' : '.'), seg.g);
    }
    if (conAiuto()) { msg += ' Perché: ' + td.spiega; }
    logga(msg, conAiuto() ? 'ok' : 'info', seg.id);
    annuncia(msg);
    if (conAiuto() && window.AudioSintetico && window.AudioSintetico.dingPositivo) { try { window.AudioSintetico.dingPositivo(); } catch (e) { /* audio non disponibile */ } }
  }

  function verificaFine() {
    if (S.finito) return;
    var aperte = S.segs.some(function (s) { return inAttesa(s) || s.stato === 'assegnata'; });
    var ancora = S.richiamate.length > 0 || S.coda.some(function (s) {
      var bolPend = S.imprev.some(function (e) { return e.k === 'bollettino'; });
      if (s.cond === 'su') return S.liv.id > S.sc.liv.id || bolPend;
      if (s.cond === 'giu') return S.liv.id < S.sc.liv.id || bolPend;
      return true;
    });
    if ((!aperte && !ancora) || S.t >= D.FINE_FORZATA) {
      S.finito = true;
      clearInterval(timer);
      mostraFine();
    }
  }

  /* ------------------------------------------------------------------ azioni del giocatore */
  // Perché la squadra scelta non risolve (testi della fine e dell'aiuto)
  function erroreSquadra(seg, sq) {
    var td = tipoDi(seg), r = td.risposta;
    if (seg.doppiaDi != null) return { aiuto: 'È un doppione di una segnalazione già in carico: mandare un\'altra squadra non serve. Si chiude con «Chiudi».',
      testo: 'una squadra è partita per un doppione già in carico.', azione: 'È partita la squadra ' + sq.nome + ' per un doppione già in carico.',
      fare: 'Chiuderla con «Chiudi»: il problema è già in carico.', perche: D.TIPI.falsa.spiega, fonte: D.FONTI.S9, peso: 1, tipoR: 'falsa' };
    if (seg.tipo === 'falsa') return { aiuto: D.TIPI.falsa.spiega,
      testo: 'una squadra è partita per un messaggio senza conferme.', azione: 'È partita la squadra ' + sq.nome + ' per un messaggio senza conferme.',
      fare: 'Chiuderlo con «Chiudi» e controllare le fonti ufficiali.', perche: D.TIPI.falsa.spiega, fonte: D.FONTI.S9, peso: 1, tipoR: 'falsa' };
    if (r.t === 'ente') {
      var e = D.ENTI[r.ente];
      return { aiuto: 'Non è un lavoro per i volontari. ' + td.spiega,
        testo: 'è partita una squadra, ma serviva l\'intervento ' + e.diChi + '.',
        azione: 'È partita la squadra ' + sq.nome + ', che non può sostituire l\'intervento ' + e.diChi + '.',
        fare: 'Passarla subito ' + e.aChi + '.', perche: td.spiega, fonte: D.FONTI[e.fonte], ricorda: e.ricorda,
        peso: (eS1(seg) || td.viol) ? 3 : 2, ruolo: true };
    }
    var c = D.CAPACITA[r.cap];
    if (!haCap(sq, r.cap)) return { aiuto: 'Questa squadra non ha l\'attrezzatura giusta: serve «' + c.nome + '». L\'attrezzatura è scritta su ogni squadra.',
      testo: 'è partita una squadra senza l\'attrezzatura giusta (serve «' + c.nome + '»).', azione: 'È partita la squadra ' + sq.nome + ', che non ha «' + c.nome + '».',
      fare: azioneGiusta(seg.tipo), perche: td.spiega, ricorda: 'Ogni squadra ha la sua attrezzatura: si sceglie quella adatta al lavoro.', peso: 1 };
    return { aiuto: 'I sacchi di sabbia in magazzino sono finiti: la squadra arriverebbe senza. Questa richiesta non si può soddisfare.',
      testo: 'è partita una squadra, ma i sacchi di sabbia erano finiti.', azione: 'È partita la squadra ' + sq.nome + ' senza sacchi di sabbia.',
      fare: 'Contare le scorte e dare i sacchi prima alle richieste più urgenti.', perche: td.spiega, ricorda: 'Le scorte sono limitate: si contano prima di promettere.', peso: 1 };
  }

  function dispatch(sqId) {
    if (!S || S.finito) return;
    var seg = segById(S.sel), sq = sqById(sqId);
    if (!seg || !sq || seg.stato !== 'aperta' || sq.stato !== 'libera' || sq.fatica >= 90) return;
    var td = tipoDi(seg);
    var giusta = !eFalsa(seg) && td.risposta.t === 'squadra' && haCap(sq, td.risposta.cap) && !(seg.sacchi && S.sacchi < 10);
    var eta = etaMinuti(sq, seg);
    if (!giusta) {
      var er = erroreSquadra(seg, sq);
      if (conAiuto()) { mostraAiuto(seg, er.aiuto); return; }
      errore(seg, er);
      if (er.ruolo) S.viol++;
      // in «Libera» la squadra parte davvero: sul posto si vedrà che cosa può fare
      sq.stato = 'viaggio'; sq.missione = 'visita'; sq.segId = seg.id;
      sq.da = { x: sq.pos.x, y: sq.pos.y }; sq.a = { x: seg.luogo.x, y: seg.luogo.y };
      sq.tPart = S.t; sq.tArrivo = S.t + eta;
      logga('La squadra ' + sq.nome + ' parte per la segnalazione n. ' + seg.id + ' (arrivo previsto fra circa ' + eta + ' minuti).', 'info', seg.id);
      annuncia('Squadra ' + sq.nome + ' in viaggio per la segnalazione ' + seg.id + '.');
      aggiornaUI();
      return;
    }
    if (seg.sacchi) {
      var uso = Math.min(seg.sacchi, S.sacchi);
      if (uso < seg.sacchi) { seg.sacchiRidotti = true; logga('Le scorte di sacchi sono quasi finite: la consegna sarà ridotta (' + uso + ' sacchi).', 'att', seg.id); }
      S.sacchi -= uso; S.sacchiUsati += uso;
    }
    seg.stato = 'assegnata'; seg.sq = sq.id;
    sq.stato = 'viaggio'; sq.missione = 'lavoro'; sq.segId = seg.id; sq.da = { x: sq.pos.x, y: sq.pos.y }; sq.a = { x: seg.luogo.x, y: seg.luogo.y };
    sq.tPart = S.t; sq.tArrivo = S.t + eta;
    logga('La squadra ' + sq.nome + ' parte per la segnalazione n. ' + seg.id + ' (arrivo previsto fra circa ' + eta + ' minuti).', 'info', seg.id);
    annuncia('Squadra ' + sq.nome + ' in viaggio per la segnalazione ' + seg.id + '.');
    aggiornaUI();
  }

  function passaA(enteId) {
    if (!S || S.finito) return;
    var seg = segById(S.sel);
    if (!seg) return;
    var td = tipoDi(seg), e = D.ENTI[enteId];
    var avvisoPL = enteId === 'pl' && !eFalsa(seg) && td.risposta.t === 'squadra' && td.risposta.anche && !seg.pl;
    if (avvisoPL && (seg.stato === 'assegnata' || seg.stato === 'aperta')) { // avviso per la viabilità
      seg.pl = true;
      if (seg.tentativi.indexOf('pl') < 0) seg.tentativi.push('pl');
      logga('La Polizia Locale è stata avvisata per la viabilità vicino alla segnalazione n. ' + seg.id + '.' + (seg.stato === 'aperta' ? ' Il lavoro sul posto resta da assegnare.' : ''), 'info', seg.id);
      aggiornaUI();
      return;
    }
    if (seg.stato !== 'aperta' || seg.tentativi.indexOf(enteId) >= 0) return;
    var falsa = eFalsa(seg);
    var giusto = falsa ? enteId === 'scarta' : (td.risposta.t === 'ente' && td.risposta.ente === enteId);
    if (giusto) {
      seg.stato = 'risolta'; S.risolte++;
      if (seg.g === 3) S.g3ok++;
      if (falsa) S.falseOk++;
      var spiega = seg.doppiaDi != null ? 'La segnalazione è già in carico: mandare un\'altra squadra sarebbe uno spreco.' : td.spiega;
      var msg = falsa ? 'Segnalazione n. ' + seg.id + ' chiusa: ' + (seg.doppiaDi != null ? 'è un doppione di una segnalazione già in carico.' : 'il messaggio non ha conferme.')
        : 'Segnalazione n. ' + seg.id + ' passata a ' + e.breve + ': presa in carico.';
      if (conAiuto()) msg += ' Perché: ' + spiega;
      logga(msg, conAiuto() ? 'ok' : 'info', seg.id);
      benFatto(seg, falsa ? 'Segnalazione n. ' + seg.id + ': ' + (seg.doppiaDi != null ? 'doppione riconosciuto e chiuso.' : 'messaggio senza conferme riconosciuto e chiuso.')
        : 'Segnalazione n. ' + seg.id + ' (' + nomeSeg(seg) + ') passata ' + e.aChi + '.', falsa ? 1 : seg.g + (eS1(seg) ? 2 : 0));
      annuncia(msg);
      if (conAiuto() && window.AudioSintetico && window.AudioSintetico.dingPositivo) { try { window.AudioSintetico.dingPositivo(); } catch (er) { /* audio non disponibile */ } }
      if (S.sel === seg.id) S.sel = null;
      aggiornaUI();
      return;
    }
    var giustaE = td.risposta.t === 'ente' ? D.ENTI[td.risposta.ente] : null;
    if (conAiuto()) {
      var aiuto;
      if (falsa) aiuto = seg.doppiaDi != null ? 'È un doppione di una segnalazione già in carico: si chiude con «Chiudi».' : D.TIPI.falsa.spiega;
      else if (enteId === 'scarta') aiuto = 'Questa segnalazione ha dettagli concreti e sembra vera: non si chiude. ' + td.spiega;
      else aiuto = e.breve + ' non si occupa di questo caso. ' + td.spiega;
      mostraAiuto(seg, aiuto);
      return;
    }
    seg.tentativi.push(enteId);
    var fare = falsa ? 'Chiuderla con «Chiudi».' : azioneGiusta(seg.tipo);
    var perche = falsa ? D.TIPI.falsa.spiega : td.spiega;
    var fonte = falsa ? D.FONTI.S9 : (giustaE ? D.FONTI[giustaE.fonte] : '');
    var ricorda = giustaE ? giustaE.ricorda : '';
    if (enteId === 'scarta') { // chiusa davvero: dopo qualche minuto la stessa persona richiama
      seg.stato = 'chiusa'; seg.chiusaVera = true; seg.testoOrig = seg.testoOrig || seg.testo;
      S.richiamate.push({ t: S.t + intervallo(D.RICHIAMATA), seg: seg });
      logga('Segnalazione n. ' + seg.id + ' chiusa come doppia o non confermata.', 'info', seg.id);
      errore(seg, { testo: 'è stata chiusa come non confermata, ma aveva dettagli concreti.', azione: 'La segnalazione è stata chiusa come non confermata.',
        fare: 'Non chiuderla: ha dettagli concreti. ' + fare, perche: perche, fonte: fonte, ricorda: ricorda || 'Una segnalazione con dettagli concreti non si chiude senza agire.', peso: eS1(seg) ? 3 : 2 });
    } else { // presso l'ente sbagliato: dopo qualche minuto torna indietro
      seg.stato = 'presso-ente'; seg.ente = enteId; seg.tRitorno = S.t + intervallo(D.RITARDO_ENTE);
      seg.rimando = falsa ? (e.breve + ' risponde: ' + (seg.doppiaDi != null ? 'è un doppione di una segnalazione già in carico.' : 'il messaggio non ha conferme.') + ' La segnalazione torna alla sala.') : e.rimanda;
      logga('Segnalazione n. ' + seg.id + ' passata a ' + e.breve + '.', 'info', seg.id);
      var serviva = falsa ? 'andava chiusa' : (giustaE ? 'serviva l\'intervento ' + giustaE.diChi : 'serviva una squadra con «' + D.CAPACITA[td.risposta.cap].nome + '»');
      errore(seg, { testo: 'è stata passata a ' + e.breve + ', ma ' + serviva + '.', azione: 'La segnalazione è stata passata a ' + e.breve + ', che l\'ha rimandata alla sala.',
        fare: fare, perche: perche, fonte: fonte, ricorda: ricorda, peso: eS1(seg) ? 3 : 2 });
    }
    if (S.sel === seg.id) S.sel = null;
    aggiornaUI();
  }

  // «Con aiuto»: il gioco si ferma, spiega e lascia scegliere di nuovo
  function mostraAiuto(seg, testo) {
    impostaPausa(true, true);
    $('aiuto-testo').textContent = testo;
    $('aiuto-box').classList.remove('hide');
    logga(testo, 'aiuto', seg ? seg.id : null);
    annuncia('Con aiuto: ' + testo);
    aggiornaUI();
    var b = $('aiuto-ok'); if (b) { try { b.focus({ preventScroll: false }); } catch (e) { b.focus(); } }
  }
  function chiudiAiuto(riprendi) {
    $('aiuto-box').classList.add('hide');
    if (riprendi && S && !S.finito) impostaPausa(false);
  }

  /* ------------------------------------------------------------------ fine partita */
  function escH(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function elencoH(arr) { return '<ul>' + arr.map(function (t) { return '<li>' + escH(t) + '</li>'; }).join('') + '</ul>'; }
  function lineaSeg(id) {
    var voci = S.log.filter(function (e) { return e.seg === id; });
    if (voci.length > 6) voci = voci.slice(0, 5).concat(voci.slice(-1));
    return voci.map(function (e) { return { quando: 'Ore ' + e.ora, testo: e.testo }; });
  }
  function ordinaErrori(lista) {
    return lista.slice().sort(function (a, b) { return (b.peso - a.peso) || (a.t - b.t); });
  }

  function esitoSconfitta(sc) {
    var seg = sc.seg, td = tipoDi(seg), ente = D.ENTI[td.risposta.ente];
    var luogo = seg.luogo.etichetta;
    var errSeg = ordinaErrori(S.errori.filter(function (e) { return e.seg === seg.id; }))[0] || null;
    // in ordine di tempo: il primo errore su questa segnalazione è il momento decisivo
    var primo = S.errori.filter(function (e) { return e.seg === seg.id; })[0] || errSeg;
    var o = { esito: 'sconfitta' };
    o.titolo = 'Turno interrotto: la segnalazione n. ' + seg.id + ' aveva bisogno ' + ente.diChi + ' e il tempo è finito. Nel gioco, le persone vengono soccorse più tardi del necessario.';
    if (sc.bis) o.dettaglio = 'La segnalazione era stata chiusa come non confermata: la stessa persona ha richiamato e il tempo è finito.';
    else if (seg.origine === seg.tipo) o.dettaglio = 'È rimasta senza la risposta giusta e la situazione è peggiorata: la gravità è diventata alta.';
    else if (seg.origine) o.dettaglio = 'All\'inizio era «' + D.TIPI[seg.origine].nome + '»: è rimasta senza la risposta giusta e la situazione è peggiorata.';
    if (primo) o.momento = { quando: 'Ore ' + minToOra(primo.t), dove: luogo, azione: primo.azione };
    else if (seg.origine) o.momento = { quando: 'Ore ' + minToOra(seg.arrivo0), dove: luogo, azione: 'È arrivata la segnalazione «' + D.TIPI[seg.origine].nome + '» ed è rimasta aperta.' };
    else o.momento = { quando: 'Ore ' + minToOra(seg.arrivo0), dove: luogo, azione: 'È arrivata la segnalazione ed è rimasta aperta per ' + Math.round(sc.t - seg.arrivo0) + ' minuti.' };
    if (sc.bis) o.fare = 'Non chiuderla: ha dettagli concreti. Passarla subito ' + ente.aChi + '.';
    else if (seg.origine && seg.origine !== seg.tipo) o.fare = azioneGiusta(seg.origine) + ' Con persone in pericolo, passarla subito ' + ente.aChi + '.';
    else o.fare = 'Passarla subito ' + ente.aChi + '.';
    o.perche = td.spiega;
    o.fonte = D.FONTI[ente.fonte];
    o.ricordare = ente.ricorda;
    o.altri = ordinaErrori(S.errori.filter(function (e) { return e !== primo; })).map(function (e) { return e.testo; });
    o.linea = lineaSeg(seg.id);
    return o;
  }

  function esitoConcluso() {
    var o = { esito: 'vittoria' };
    var s1 = S.segs.filter(eS1);
    var s1ok = s1.filter(function (s) { return s.stato === 'risolta'; }).length;
    o.titolo = 'Turno concluso alle ' + minToOra(S.t) + (conAiuto() ? ', con aiuto.' : '.');
    var det = [];
    if (s1.length) det.push('Segnalazioni con persone in pericolo passate all\'ente giusto: ' + s1ok + ' su ' + s1.length + '.');
    else det.push('In questo turno non sono arrivate segnalazioni con persone in pericolo.');
    if (S.perse) det.push('Segnalazioni rimaste senza risposta: ' + S.perse + '.');
    o.dettaglio = det.join(' ');
    var err = ordinaErrori(S.errori);
    if (err.length) {
      var e = err[0], seg = segById(e.seg);
      o.momento = { quando: 'Ore ' + minToOra(e.t), dove: seg ? seg.luogo.etichetta : '', azione: e.azione };
      o.fare = e.fare;
      if (e.perche) { o.perche = e.perche; o.fonte = e.fonte || ''; }
      o.ricordare = e.ricorda || 'Prima le persone in pericolo; ciò che non spetta ai volontari va subito all\'ente giusto.';
      o.altri = err.slice(1).map(function (x) { return x.testo; });
      if (seg) o.linea = lineaSeg(seg.id);
    } else {
      o.ricordare = 'Prima le persone in pericolo; ciò che non spetta ai volontari va subito all\'ente giusto.';
    }
    return o;
  }

  function mostraFine() {
    var game = $('game');
    game.classList.remove('so-fermo');
    game.classList.add('hide');
    $('end').classList.remove('hide');
    chiudiAiuto(false);
    bloccoTocchi = Date.now() + 400;
    var sc = S.sconfitta;
    var o = sc ? esitoSconfitta(sc) : esitoConcluso();
    o.bene = S.bene.slice().sort(function (a, b) { return (b.peso - a.peso) || (a.t - b.t); }).map(function (b) { return b.testo; });
    o.diario = S.log.map(function (e) { return 'Ore ' + e.ora + ' · ' + e.testo; });
    var numeri = [
      'Segnalazioni di gravità alta gestite: ' + S.g3ok + ' su ' + S.g3tot + '.',
      'Compiti che non sono dei volontari affidati a una squadra: ' + S.viol + '.',
      'Segnalazioni doppie o non verificate riconosciute: ' + S.falseOk + ' su ' + S.falseTot + '.',
      'Segnalazioni rimaste senza risposta: ' + S.perse + '.',
      'Nella realtà in sala si lavora in squadra: le segnalazioni si dividono e ci si aiuta.',
      'Stanchezza massima raggiunta da una squadra: ' + Math.round(S.faticaMax) + '%.'
    ];
    if (S.sc.sacchi) numeri.push('Sacchi di sabbia usati: ' + S.sacchiUsati + ' su ' + S.sc.sacchi + '.');
    numeri.push('Allerta di questa partita (simulata): ' + S.sc.allerta.nome + ', allerta ' + S.sc.liv.nome + '.');
    if (S.sc.percNuove !== null) numeri.push('Novità: ' + S.sc.percNuove + '% delle segnalazioni di questa partita non comparivano nelle ultime ' + S.sc.nPartitePrec + ' partite.');
    var ripassa = Object.keys(S.ripassa).map(function (k) { return D.TIPI[k].nome + ': ' + D.TIPI[k].spiega; });
    o.sezioni = [{ titolo: 'Il turno in breve', html: elencoH(numeri) }];
    if (ripassa.length) o.sezioni.push({ titolo: 'Da ripassare', html: elencoH(ripassa) });
    o.protezioneCivile = true;
    o.corsi = { testo: 'Formazione e corsi della Protezione Civile', href: '/formazione/' };
    var seme = S.seme, tentativo = S.tentativo;
    o.codice = 'Codice di questo turno: ' + seme + '.';
    o.riprova = function () { inizia({ seme: seme, tentativo: tentativo + 1 }); };
    o.nuovo = function () { inizia(); };
    o.conAiuto = function () { impostaModo('aiuto', true); inizia({ seme: seme, tentativo: tentativo + 1 }); };
    o.attestato = { idGioco: 'sala-operativa' };
    o.esci = { testo: 'Torna ai giochi', href: '../index.html' };
    if (!sc && window.GiochiPC && typeof window.GiochiPC.salvaRisultato === 'function') {
      try { window.GiochiPC.salvaRisultato('sala-operativa', 1, 1); } catch (e) { /* progressione non disponibile */ }
    }
    if (window.EsitoPartita) {
      window.EsitoPartita.mostra('#end-esito', o);
    } else {
      $('end-esito').textContent = o.titolo;
    }
  }

  /* ------------------------------------------------------------------ interfaccia */
  var refSeg = {}, refSq = {}, refMarker = {}, refSqMap = {}, svgMappa = null, gStrade = null, gBasi = null, sedeTesto = null;
  var NS = 'http://www.w3.org/2000/svg';
  function svuota(el) { while (el.firstChild) el.removeChild(el.firstChild); }
  function svgEl(tag, attr) { var e = document.createElementNS(NS, tag); for (var k in attr) { if (Object.prototype.hasOwnProperty.call(attr, k)) e.setAttribute(k, attr[k]); } return e; }

  function costruisciUI() {
    // squadre (bottoni sempre presenti)
    var cont = $('squadre'); cont.innerHTML = ''; refSq = {}; refSqMap = {};
    S.squadre.forEach(function (sq) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'so-squadra'; b.setAttribute('aria-disabled', 'true');
      var capTxt = sq.caps.map(function (c) { return D.CAPACITA[c].nome; }).join(' + ');
      var capIco = sq.caps.map(function (c) { return '<i class="bi ' + D.CAPACITA[c].icona + '" aria-hidden="true"></i>'; }).join(' ');
      b.innerHTML = '<span class="so-sq-nome"><span class="so-sq-lett" data-l="' + sq.lettera + '" aria-hidden="true"></span> Squadra ' + sq.nome + '</span> '
        + '<span class="so-sq-cap">' + capIco + ' <span class="so-cap-txt"></span></span> '
        + '<span class="so-sq-stato"></span> <span class="so-sq-eta"></span> '
        + '<span class="so-fat"><span class="so-fat-barra"><span class="so-fat-riemp"></span></span><span class="so-fat-txt"></span></span>';
      b.querySelector('.so-cap-txt').textContent = capTxt;
      b.addEventListener('click', function () { if (b.getAttribute('aria-disabled') === 'true') { motivoNegato(sq); return; } dispatch(sq.id); });
      cont.appendChild(b);
      refSq[sq.id] = { b: b, stato: b.querySelector('.so-sq-stato'), eta: b.querySelector('.so-sq-eta'),
        cap: capTxt, fat: b.querySelector('.so-fat-txt'), riemp: b.querySelector('.so-fat-riemp') };
    });
    // enti
    var ce = $('enti'); ce.innerHTML = ''; refEnti = {};
    ['vvf', 'sanitario', 'pl', 'sindaco', 'rete', 'scarta'].forEach(function (id) {
      var e = D.ENTI[id], b = document.createElement('button');
      b.type = 'button'; b.className = 'so-ente'; b.setAttribute('aria-disabled', 'true');
      b.innerHTML = '<i class="bi ' + e.icona + '" aria-hidden="true"></i> <span class="so-ente-nome"></span>';
      b.querySelector('.so-ente-nome').textContent = e.nome;
      b.addEventListener('click', function () { if (b.getAttribute('aria-disabled') === 'true') return; passaA(id); });
      ce.appendChild(b); refEnti[id] = b;
    });
    $('elenco').innerHTML = ''; refSeg = {};
    $('registro').innerHTML = '';
    // mappa
    svgMappa = $('so-svg'); svuota(svgMappa);
    preparaVolumi();
    gStrade = svgEl('g', {}); svgMappa.appendChild(gStrade);
    gBasi = svgEl('g', { 'class': 'so-basi' }); svgMappa.appendChild(gBasi); // ombre e aste sotto tutte le teste
    var sede = svgEl('g', { transform: 'translate(' + MAPPA.sede.x + ' ' + MAPPA.sede.y + ')' });
    sede.appendChild(svgEl('rect', { x: -11, y: -11, width: 22, height: 22, 'class': 'so-sede' }));
    sede.appendChild(svgEl('path', { d: 'M-7 2 L0 -7 L7 2 Z', 'class': 'so-sede-tetto' }));
    svgMappa.appendChild(sede);
    var sedeT = svgEl('text', { x: MAPPA.sede.x, y: MAPPA.sede.y + 30, 'class': 'so-sede-t' }); sedeT.textContent = 'Sede (posizione indicativa)';
    svgMappa.appendChild(sedeT); sedeTesto = sedeT;
    refMarker = {};
    S.squadre.forEach(function (sq) {
      var g = svgEl('g', { 'class': 'so-mq' });
      g.appendChild(svgEl('ellipse', { cx: 0.15, cy: 1.35, rx: 1.25, ry: 0.42, 'class': 'so-ombra' }));
      var corpo = svgEl('g', { 'class': 'so-mq-corpo' });
      corpo.appendChild(svgEl('rect', { x: -1, y: -0.75, width: 2, height: 2, rx: 0.3, 'class': 'so-mq-fianco' }));
      var r = svgEl('rect', { x: -1, y: -1, width: 2, height: 2, rx: 0.3, 'class': 'so-mq-r' });
      corpo.appendChild(r);
      corpo.appendChild(svgEl('rect', { x: -0.85, y: -0.88, width: 1.7, height: 0.8, rx: 0.25, 'class': 'so-lucido' }));
      var t = svgEl('text', { x: 0, y: 0, 'class': 'so-mq-t' }); t.textContent = sq.lettera;
      corpo.appendChild(t); g.appendChild(corpo); svgMappa.appendChild(g);
      refSqMap[sq.id] = { g: g, r: r, t: t };
    });
    dimensioniMappa();
  }
  var refEnti = {};

  function motivoNegato(sq) {
    var seg = segById(S.sel);
    var msg;
    if (!seg) msg = 'Scegli prima una segnalazione dall\'elenco.';
    else msg = $('motivo-squadra-' + sq.id) ? $('motivo-squadra-' + sq.id).textContent : '';
    annuncia(msg || 'Questa squadra non può partire ora.');
  }

  // Volume della mappa: tavolo inclinato con CSS 3D dove il browser lo regge, altrimenti vista dall'alto.
  var MAPPA_3D = !!(window.CSS && CSS.supports && CSS.supports('transform-style', 'preserve-3d'));
  var COMP_3D = MAPPA_3D ? 1.15 : 1; // le paline compensano l'inclinazione e restano diritte
  function preparaVolumi() {
    var box = svgMappa.parentNode;
    if (box && box.classList) box.classList.toggle('so-3d', MAPPA_3D);
    var defs = svgEl('defs', {});
    // luce fissa da sinistra in alto
    [['so-gr-1', '#3d8be0', '#0b5cad', '#063a70'], ['so-gr-2', '#b07a1e', '#7a4d00', '#4a2e00'], ['so-gr-3', '#e8384f', '#b3001b', '#6e0010']].forEach(function (c) {
      var lg = svgEl('linearGradient', { id: c[0], x1: '0', y1: '0', x2: '1', y2: '1' });
      lg.appendChild(svgEl('stop', { offset: '0', 'stop-color': c[1] }));
      lg.appendChild(svgEl('stop', { offset: '0.55', 'stop-color': c[2] }));
      lg.appendChild(svgEl('stop', { offset: '1', 'stop-color': c[3] }));
      defs.appendChild(lg);
    });
    var ombra = svgEl('radialGradient', { id: 'so-gr-ombra' });
    ombra.appendChild(svgEl('stop', { offset: '0', 'stop-color': '#000', 'stop-opacity': '0.45' }));
    ombra.appendChild(svgEl('stop', { offset: '1', 'stop-color': '#000', 'stop-opacity': '0' }));
    defs.appendChild(ombra);
    var lucido = svgEl('linearGradient', { id: 'so-gr-lucido', x1: '0', y1: '0', x2: '0', y2: '1' });
    lucido.appendChild(svgEl('stop', { offset: '0', 'stop-color': '#fff', 'stop-opacity': '0.75' }));
    lucido.appendChild(svgEl('stop', { offset: '1', 'stop-color': '#fff', 'stop-opacity': '0' }));
    defs.appendChild(lucido);
    var asta = svgEl('linearGradient', { id: 'so-gr-asta', x1: '0', y1: '0', x2: '1', y2: '0' });
    asta.appendChild(svgEl('stop', { offset: '0', 'stop-color': '#c9d2dc' }));
    asta.appendChild(svgEl('stop', { offset: '1', 'stop-color': '#3d4b5c' }));
    defs.appendChild(asta);
    svgMappa.appendChild(defs);
  }

  function dimensioniMappa() {
    // larghezza senza la prospettiva (la scatola inclinata misura diversamente)
    var w = (svgMappa.parentNode && svgMappa.parentNode.offsetWidth) || svgMappa.getBoundingClientRect().width || 400;
    mappaScala = w / MAPPA.vista[0];
  }

  function motivoSquadra(sq, seg) {
    if (!seg) return 'Scegli prima una segnalazione.';
    if (seg.stato === 'presso-ente') return 'La segnalazione è in attesa della risposta di un ente.';
    if (seg.stato !== 'aperta') return 'Questa segnalazione è già in carico o chiusa.';
    if (sq.stato === 'viaggio') return 'È in viaggio.';
    if (sq.stato === 'lavoro') return 'È al lavoro.';
    if (sq.stato === 'avaria') return 'Mezzo in avaria.';
    if (sq.stato === 'rientro') return 'Sta rientrando.';
    if (sq.stato === 'riposo' || sq.fatica >= 90) return 'Troppo stanca: deve riposare.';
    return '';
  }

  function statoTesto(sq) {
    var seg = sq.segId ? segById(sq.segId) : null;
    switch (sq.stato) {
      case 'libera': return 'Libera, ' + posDescr(sq.pos);
      case 'viaggio': return (sq.missione === 'visita' ? 'Va a vedere la segnalazione n. ' : 'In viaggio per la segnalazione n. ') + (seg ? seg.id : '?') + ', arriva fra ' + Math.max(1, Math.ceil(sq.tArrivo - S.t)) + ' min';
      case 'lavoro': return 'Al lavoro (n. ' + (seg ? seg.id : '?') + '), finisce fra ' + Math.max(1, Math.ceil(sq.tFine - S.t)) + ' min';
      case 'riposo': return 'In riposo, torna fra ' + Math.max(1, Math.ceil((sq.fatica - 30) / 2.5)) + ' min';
      case 'avaria': return 'Mezzo in avaria, torna fra ' + Math.max(1, Math.ceil(sq.finoA - S.t)) + ' min';
      case 'rientro': return 'Sta rientrando, libera fra ' + Math.max(1, Math.ceil(sq.finoA - S.t)) + ' min';
    }
    return '';
  }
  function posDescr(pos) {
    var vicino = null, d = 1e9;
    MAPPA.luoghi.forEach(function (p) { var x = dist(p, pos); if (x < d) { d = x; vicino = p; } });
    if (dist(pos, MAPPA.sede) < 25) return 'alla sede';
    return d < 40 && vicino ? vicino.etichetta : 'sul territorio';
  }

  function aggiornaUI() {
    if (!S) return;
    // intestazione
    $('ora').textContent = minToOra(S.t);
    // contatore neutro al posto dei punti: nessun punteggio esposto durante la partita
    $('attesa').textContent = S.segs.filter(function (sg) { return eS1(sg) && inAttesa(sg); }).length;
    var L = S.liv;
    var badge = $('badge-allerta');
    badge.className = 'so-badge ' + L.cls;
    badge.querySelector('.so-badge-testo').textContent = 'Gioco · allerta ' + L.nome + ' · ' + S.sc.allerta.nome;
    $('fase').textContent = S.sc.allerta.noCfr ? 'Per il caldo non c\'è un\'allerta regionale a colori: qui è una semplificazione.' : 'Fase operativa minima del Comune: ' + L.fase;
    $('sacchi').textContent = S.sc.sacchi ? 'Sacchi di sabbia in magazzino: ' + S.sacchi : '';
    var dur = Math.min(100, Math.round(100 * S.t / D.DURATA_MAX));
    $('avanz').style.width = dur + '%';

    // elenco segnalazioni (aggiornamento senza ricreare i bottoni già presenti)
    var elenco = $('elenco'), nAperte = 0;
    S.segs.forEach(function (seg) {
      var r = refSeg[seg.id];
      var attiva = inAttesa(seg) || seg.stato === 'assegnata';
      if (!r && attiva) {
        var li = document.createElement('li'), b = document.createElement('button');
        b.type = 'button'; b.className = 'so-seg';
        b.innerHTML = '<span class="so-seg-num" aria-hidden="true"></span> <span class="so-seg-corpo"><span class="so-seg-tit"></span> <span class="so-seg-luogo"></span> <span class="so-seg-stato"></span>'
          + '<span class="so-seg-timer" aria-hidden="true"><span class="so-seg-timer-riemp"></span></span></span>';
        (function (id) { b.addEventListener('click', function () { seleziona(id); }); })(seg.id);
        li.appendChild(b); elenco.appendChild(li);
        r = refSeg[seg.id] = { li: li, b: b, timer: b.querySelector('.so-seg-timer-riemp'), num: b.querySelector('.so-seg-num'), tit: b.querySelector('.so-seg-tit'), luogo: b.querySelector('.so-seg-luogo'), stato: b.querySelector('.so-seg-stato'), g: 0 };
      }
      if (r && !attiva) { if (r.li.parentNode) r.li.parentNode.removeChild(r.li); delete refSeg[seg.id]; r = null; }
      if (!r) return;
      nAperte++;
      r.num.textContent = seg.id;
      r.tit.textContent = nomeSeg(seg);
      r.luogo.textContent = seg.luogo.etichetta.charAt(0).toUpperCase() + seg.luogo.etichetta.slice(1);
      var resta = Math.max(0, Math.ceil(scadenzaSeg(seg) - S.t));
      var st = 'Gravità ' + GRAV[seg.g];
      if (seg.stato === 'aperta') st += ' · da gestire entro ' + resta + ' min';
      else if (seg.stato === 'presso-ente') st += ' · in attesa della risposta di ' + D.ENTI[seg.ente].breve + ' · entro ' + resta + ' min';
      else { var sq = sqById(seg.sq); st += ' · squadra ' + (sq ? sq.nome : '') + (sq && sq.stato === 'lavoro' ? ' al lavoro' : ' in viaggio'); }
      r.stato.textContent = st;
      // barra del tempo che si consuma (solo presentazione)
      var totale = Math.max(1, scadenzaSeg(seg) - seg.arrivo), quota = inAttesa(seg) ? Math.max(0, Math.min(1, resta / totale)) : 1;
      r.timer.style.width = Math.round(quota * 100) + '%';
      r.timer.className = 'so-seg-timer-riemp' + (!inAttesa(seg) ? ' in-carico' : quota <= 0.3 ? ' poco' : quota <= 0.6 ? ' meta' : '');
      r.b.className = 'so-seg so-g' + seg.g + (S.sel === seg.id ? ' attiva' : '') + (inAttesa(seg) && resta <= 6 ? ' urgente' : '');
      r.b.setAttribute('aria-pressed', S.sel === seg.id ? 'true' : 'false');
      r.b.setAttribute('aria-label', 'Segnalazione ' + seg.id + ': ' + nomeSeg(seg) + '. ' + r.luogo.textContent + '. ' + st + (S.sel === seg.id ? '. Selezionata' : ''));
    });
    $('vuoto').classList.toggle('hide', nAperte > 0);

    // dettaglio
    var seg = segById(S.sel);
    if (seg && !inAttesa(seg) && seg.stato !== 'assegnata') { S.sel = null; seg = null; }
    $('dettaglio-vuoto').classList.toggle('hide', !!seg);
    $('dettaglio').classList.toggle('hide', !seg);
    if (seg) {
      $('d-tit').textContent = 'Segnalazione n. ' + seg.id + ' · ' + nomeSeg(seg);
      $('d-testo').textContent = seg.testo;
      var gr = $('d-grav'); gr.textContent = 'Gravità ' + GRAV[seg.g]; gr.className = 'so-grav so-gb' + seg.g;
      var entro = Math.max(0, Math.ceil(scadenzaSeg(seg) - S.t));
      $('d-tempo').textContent = seg.stato === 'aperta' ? 'Da gestire entro ' + entro + ' minuti' :
        (seg.stato === 'presso-ente' ? 'In attesa della risposta di ' + D.ENTI[seg.ente].breve + ' · entro ' + entro + ' minuti' : (seg.stato === 'assegnata' ? 'In carico a una squadra' : ''));
      var gestisci = seg.stato === 'aperta';
      $('d-pl').classList.toggle('hide', !(seg.stato === 'assegnata' && tipoDi(seg).risposta.anche && !seg.pl));
      Object.keys(refEnti).forEach(function (id) {
        var b = refEnti[id];
        var ok = gestisci && seg.tentativi.indexOf(id) < 0;
        b.setAttribute('aria-disabled', ok ? 'false' : 'true');
        b.classList.toggle('prov', seg.tentativi.indexOf(id) >= 0);
      });
      $('enti-box').classList.toggle('hide', !gestisci);
    }

    // squadre
    S.squadre.forEach(function (sq) {
      var r = refSq[sq.id];
      var motivo = motivoSquadra(sq, seg);
      r.stato.textContent = statoTesto(sq);
      var f = Math.round(sq.fatica);
      r.fat.textContent = 'Stanchezza ' + f + '%' + (f >= 70 ? ' · lavora più lentamente' : '');
      r.riemp.style.width = f + '%';
      r.riemp.className = 'so-fat-riemp' + (f >= 70 ? ' alta' : f >= 40 ? ' media' : '');
      r.b.setAttribute('data-stato', sq.stato);
      var ok = !motivo;
      r.b.setAttribute('aria-disabled', ok ? 'false' : 'true');
      r.b.classList.toggle('pronta', ok);
      if (seg && seg.stato === 'aperta' && ok) r.eta.textContent = 'Arriva fra circa ' + etaMinuti(sq, seg) + ' min';
      else r.eta.textContent = seg && inAttesa(seg) ? motivo : '';
      r.b.setAttribute('aria-label', 'Squadra ' + sq.nome + ': ' + r.cap + '. ' + r.stato.textContent + '. ' + (r.eta.textContent ? r.eta.textContent + ' ' : '') + r.fat.textContent + '.');
      if (!document.getElementById('motivo-squadra-' + sq.id)) {
        var sp = document.createElement('span'); sp.id = 'motivo-squadra-' + sq.id; sp.className = 'visually-hidden'; r.b.appendChild(sp);
      }
      $('motivo-squadra-' + sq.id).textContent = motivo;
    });
    disegnaMappa();
  }

  /* Teste delle paline a ventaglio: il piede resta sul punto vero, l'asta si inclina e la testa
     si sposta finché non copre altre teste, la scritta della sede o i gettoni delle squadre.
     Tutto in pixel dello schermo (1 unità del gruppo della palina = 1 px). */
  function disponiTeste(k, posSq) {
    var MW = 21, MH = 19 * COMP_3D + 2, ALTEZZA = 36 * COMP_3D, MAXD = 120;
    var teste = [];
    Object.keys(refMarker).map(Number).sort(function (a, b) { return a - b; }).forEach(function (id) {
      var seg = segById(id); if (!seg) return;
      teste.push({ id: id, bx: seg.luogo.x / k, by: seg.luogo.y / k, dx: 0, dy: 0 });
    });
    var ostacoli = [];
    if (sedeTesto) {
      try { var bb = sedeTesto.getBBox(); ostacoli.push({ x: (bb.x + bb.width / 2) / k, y: (bb.y + bb.height / 2) / k, w: bb.width / 2 / k + 3, h: bb.height / 2 / k + 3 }); } catch (e) { /* non ancora disegnata */ }
    }
    ostacoli.push({ x: MAPPA.sede.x / k, y: MAPPA.sede.y / k, w: 13 * mappaScala + 2, h: 13 * mappaScala + 2 });
    Object.keys(posSq).forEach(function (id) { ostacoli.push({ x: posSq[id].x / k, y: posSq[id].y / k + 2, w: 14, h: 16 }); });
    // ogni testa, in ordine di numero, prende il posto libero più vicino al suo punto
    var posate = [], vb = (svgMappa.getAttribute('viewBox') || '0 0 1000 1116').split(' '), LARGH = +vb[2] / k, ALT = +vb[3] / k;
    function sovrapp(x, y, w, h, o) {
      var ox = w + o.w - Math.abs(x - o.x), oy = h + o.h - Math.abs(y - o.y);
      return ox > 0 && oy > 0 ? ox * oy : 0;
    }
    teste.forEach(function (t) {
      var cy0 = t.by - ALTEZZA, meglio = null;
      for (var dy = 0; dy >= -MAXD; dy -= 5) {
        for (var dx = 0; dx <= MAXD; dx += 5) {
          for (var verso = 0; verso < (dx ? 2 : 1); verso++) {
            var ddx = verso ? -dx : dx, x = t.bx + ddx, y = cy0 + dy;
            var costo = ddx * ddx + dy * dy * 0.64, coperto = 0;
            if (meglio && meglio.coperto === 0 && costo >= meglio.costo) continue;
            // la testa resta dentro la mappa
            if (x < MW || x > LARGH - MW || y < MH || y > ALT - MH) coperto += 100000;
            for (var q = 0; q < ostacoli.length; q++) coperto += sovrapp(x, y, MW, MH, ostacoli[q]);
            for (q = 0; q < posate.length; q++) coperto += sovrapp(x, y, MW + 2, MH + 2, posate[q]);
            if (!meglio || coperto < meglio.coperto || (coperto === meglio.coperto && costo < meglio.costo)) meglio = { dx: ddx, dy: dy, costo: costo, coperto: coperto };
          }
        }
      }
      t.dx = meglio.dx; t.dy = meglio.dy;
      posate.push({ x: t.bx + t.dx, y: cy0 + t.dy, w: MW, h: MH });
    });
    teste.forEach(function (t) {
      var m = refMarker[t.id];
      var ly = (-36 + t.dy / COMP_3D), cima = ly + 15;
      m.testa.setAttribute('transform', 'translate(' + t.dx.toFixed(1) + ' ' + ly.toFixed(1) + ')');
      m.asta.setAttribute('d', 'M-2 0 L2 0 L' + (t.dx + 2).toFixed(1) + ' ' + cima.toFixed(1) + ' L' + (t.dx - 2).toFixed(1) + ' ' + cima.toFixed(1) + ' Z');
    });
  }

  function disegnaMappa() {
    if (!svgMappa) return;
    var k = 1 / mappaScala; // unità mappa per pixel
    // strade interrotte
    svuota(gStrade);
    S.strade.forEach(function (st) {
      var c = svgEl('circle', { cx: st.centro.x, cy: st.centro.y, r: st.raggio, 'class': 'so-strada' });
      gStrade.appendChild(c);
    });
    // segnalazioni
    var presenti = {};
    S.segs.forEach(function (seg) {
      var attiva = inAttesa(seg) || seg.stato === 'assegnata';
      var m = refMarker[seg.id];
      if (!attiva) { if (m) { svgMappa.removeChild(m.g); gBasi.removeChild(m.base); delete refMarker[seg.id]; } return; }
      presenti[seg.id] = true;
      if (m && m.grav !== seg.g) { // la gravità è cambiata: si rifà la testa con la forma giusta
        svgMappa.removeChild(m.g); gBasi.removeChild(m.base); delete refMarker[seg.id]; m = null;
      }
      if (!m) {
        // palina: ombra a terra nel punto vero, asta e testa con la forma della gravità
        var base = svgEl('g', { 'class': 'so-mk-base' });
        base.appendChild(svgEl('ellipse', { cx: 3, cy: 1, rx: 12, ry: 4.5, 'class': 'so-ombra' }));
        base.appendChild(svgEl('circle', { r: 3, 'class': 'so-mk-piede' }));
        var suBase = svgEl('g', { transform: 'scale(1 ' + COMP_3D + ')' });
        var asta = svgEl('path', { d: 'M-2 0 L2 0 L2 -22 L-2 -22 Z', 'class': 'so-mk-asta' });
        suBase.appendChild(asta); base.appendChild(suBase); gBasi.appendChild(base);
        var g = svgEl('g', { 'class': 'so-mk' });
        var su = svgEl('g', { 'class': 'so-mk-su', transform: 'scale(1 ' + COMP_3D + ')' });
        var testa = svgEl('g', { transform: 'translate(0 -36)' });
        var hit = svgEl('rect', { x: -19, y: -19, width: 38, height: 38, fill: 'transparent', 'class': 'so-mk-hit' });
        var forma = seg.g === 3 ? svgEl('path', { d: 'M0 -17 L17 0 L0 17 L-17 0 Z', 'class': 'so-mk-f' })
          : (seg.g === 2 ? svgEl('rect', { x: -14, y: -14, width: 28, height: 28, rx: 5, 'class': 'so-mk-f' }) : svgEl('circle', { r: 15, 'class': 'so-mk-f' }));
        var luce = svgEl('ellipse', { cx: -5, cy: -7, rx: 6, ry: 3.5, 'class': 'so-lucido' });
        var tx = svgEl('text', { x: 0, y: 5, 'class': 'so-mk-t' }); tx.textContent = seg.id;
        testa.appendChild(hit); testa.appendChild(forma); testa.appendChild(luce); testa.appendChild(tx);
        su.appendChild(testa); g.appendChild(su);
        (function (id) { var vai = function () { seleziona(id); }; g.addEventListener('click', vai); base.addEventListener('click', vai); })(seg.id);
        svgMappa.appendChild(g);
        m = refMarker[seg.id] = { g: g, base: base, forma: forma, asta: asta, testa: testa, grav: seg.g };
      }
      var tr = 'translate(' + seg.luogo.x + ' ' + seg.luogo.y + ') scale(' + k + ')';
      m.g.setAttribute('transform', tr); m.base.setAttribute('transform', tr);
      m.g.setAttribute('class', 'so-mk so-mg' + seg.g + (S.sel === seg.id ? ' sel' : ''));
    });
    // posizioni delle squadre (servono anche per tenere libere le teste delle paline)
    var posSq = {};
    S.squadre.forEach(function (sq, ix) {
      var px = sq.pos.x, py = sq.pos.y;
      if (dist(sq.pos, MAPPA.sede) < 25) { px += (ix - (S.squadre.length - 1) / 2) * 24 * k * 1.2; py -= 30 * k; } // alla sede le squadre non si sovrappongono
      posSq[sq.id] = { x: px, y: py };
    });
    disponiTeste(k, posSq);
    // il numero più alto davanti
    Object.keys(refMarker).map(Number).sort(function (a, b) { return a - b; }).forEach(function (id) { svgMappa.appendChild(refMarker[id].g); });
    S.squadre.forEach(function (sq) {
      var r = refSqMap[sq.id];
      var px = posSq[sq.id].x, py = posSq[sq.id].y;
      r.g.setAttribute('transform', 'translate(' + px + ' ' + py + ') scale(' + (k * 11) + ')');
      r.g.setAttribute('class', 'so-mq st-' + sq.stato);
      r.t.setAttribute('y', '0.35');
    });
    // le squadre sopra i segni
    S.squadre.forEach(function (sq) { svgMappa.appendChild(refSqMap[sq.id].g); });
  }

  function seleziona(id) {
    if (!S || S.finito) return;
    var seg = segById(id);
    if (!seg || (!inAttesa(seg) && seg.stato !== 'assegnata')) return;
    S.sel = id;
    aggiornaUI();
    var d = $('dettaglio-box');
    if (d && window.matchMedia && window.matchMedia('(max-width: 899px)').matches) {
      try { d.scrollIntoView({ block: 'nearest' }); } catch (e) { /* scorrimento non supportato */ }
    }
  }

  /* ------------------------------------------------------------------ ciclo e controlli */
  function ciclo() {
    if (!S || S.finito || pausa) { ultimo = Date.now(); return; }
    var ora = Date.now(), dt = (ora - ultimo) / msPerMin;
    ultimo = ora;
    if (dt > (MS_MIN_TEST ? 30 : 1)) dt = MS_MIN_TEST ? 30 : 1; // dopo una sospensione non si salta nulla
    avanza(dt);
  }
  var TESTO_PAUSA = 'Partita in pausa: il tempo è fermo. Puoi leggere e scegliere con calma.';
  function impostaPausa(v, muto, testo) {
    pausa = v;
    $('stato-pausa').textContent = testo || TESTO_PAUSA;
    if (!v) chiudiAiuto(false);
    var b = $('btn-pausa');
    b.setAttribute('aria-pressed', v ? 'true' : 'false');
    b.querySelector('.so-p-testo').textContent = v ? 'Riprendi' : 'Pausa';
    b.querySelector('i').className = 'bi ' + (v ? 'bi-play-fill' : 'bi-pause-fill');
    $('stato-pausa').classList.toggle('hide', !v);
    ultimo = Date.now();
    if (!muto) annuncia(v ? 'Partita in pausa.' : 'Partita ripresa.');
    else if (testo) annuncia(testo);
  }
  function impostaModo(m, muto) {
    modo = m === 'aiuto' ? 'aiuto' : 'libera';
    Array.prototype.forEach.call(document.querySelectorAll('.so-bt-modo'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-modo') === modo ? 'true' : 'false'); });
    Array.prototype.forEach.call(document.querySelectorAll('input[name="so-modo"]'), function (r) { r.checked = r.value === modo; });
    if (modo === 'libera' && !$('aiuto-box').classList.contains('hide')) chiudiAiuto(false);
    if (!muto) annuncia(modo === 'aiuto' ? 'Modalità con aiuto: nessuna sconfitta, il perché arriva subito.' : 'Modalità libera: si scopre alla fine che cosa è successo.');
  }
  function impostaVelocita(ms, btn) {
    msPerMin = MS_MIN_TEST || ms;
    Array.prototype.forEach.call(document.querySelectorAll('.so-vel'), function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
  }

  function inizia(opz) {
    if (!MAPPA) return;
    nuovaPartita(opz && opz.seme != null ? opz : null);
    $('intro').classList.add('hide'); $('end').classList.add('hide'); $('game').classList.remove('hide');
    $('game').classList.remove('so-fermo');
    chiudiAiuto(false);
    bloccoTocchi = Date.now() + 400;
    $('game').setAttribute('data-scenario', S.sc.chiavi.join('|'));
    costruisciUI();
    $('annuncio').textContent = '';
    logga('Allerta ' + S.sc.liv.nome + ' per ' + S.sc.allerta.nome.toLowerCase() + '. ' + S.sc.allerta.intro + (S.sc.allerta.noCfr ? '' : ' ' + S.sc.liv.faseNota), 'att');
    pausa = false; impostaPausa(false, true);
    $('stato-pausa').classList.add('hide');
    ultimo = Date.now();
    clearInterval(timer);
    timer = setInterval(ciclo, 200);
    avanza(0);
    var h = $('game-h'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
  }

  function caricaMappa() {
    return fetch('/giochi/genzano-si-prepara/luoghi.json').then(function (r) {
      if (!r.ok) throw new Error('mappa');
      return r.json();
    }).then(function (d) { MAPPA = costruisciMappa(d); $('start').disabled = false; $('errore-mappa').classList.add('hide'); })
      .catch(function () { $('errore-mappa').classList.remove('hide'); });
  }

  document.addEventListener('click', function (e) {
    if (Date.now() < bloccoTocchi) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  $('start').addEventListener('click', function () { inizia(); });
  Array.prototype.forEach.call(document.querySelectorAll('input[name="so-modo"]'), function (r) {
    r.addEventListener('change', function () { if (r.checked) impostaModo(r.value, true); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('.so-bt-modo'), function (b) {
    b.addEventListener('click', function () { impostaModo(b.getAttribute('data-modo')); });
  });
  $('so-passi').addEventListener('change', function () {
    aPassi = $('so-passi').checked;
    annuncia(aPassi ? 'Tempo a passi: il gioco si ferma a ogni novità.' : 'Tempo continuo.');
  });
  $('aiuto-ok').addEventListener('click', function () { chiudiAiuto(true); });
  // Esc mette in pausa o fa ripartire (non quando è aperta una finestra di dialogo)
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' && e.key !== 'Esc') return;
    if (!S || S.finito || $('game').classList.contains('hide')) return;
    if (document.querySelector('[aria-modal="true"]:not([hidden])')) return;
    impostaPausa(!pausa);
  });
  $('riprova-mappa').addEventListener('click', caricaMappa);
  $('btn-pausa').addEventListener('click', function () { impostaPausa(!pausa); });
  Array.prototype.forEach.call(document.querySelectorAll('.so-vel'), function (b) {
    b.addEventListener('click', function () { impostaVelocita(parseInt(b.getAttribute('data-ms'), 10), b); });
  });
  $('d-pl').addEventListener('click', function () { passaA('pl'); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && S && !S.finito && !pausa) impostaPausa(true); });
  window.addEventListener('resize', function () { if (S && svgMappa && MAPPA) { dimensioniMappa(); disegnaMappa(); } });
  $('start').disabled = true;
  impostaVelocita(1500, document.querySelector('.so-vel[data-ms="1500"]'));
  caricaMappa();
})();
