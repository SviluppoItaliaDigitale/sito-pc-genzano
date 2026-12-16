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
      var seg = { id: idn++, t: t0, tipo: k, g: g, luogo: luogo, testo: pick(tdef.testi).replace('{L}', luogo.etichetta), cond: null };
      if (tdef.risposta.sacchi) seg.sacchi = rnd(tdef.risposta.sacchi[0], tdef.risposta.sacchi[1]);
      segs.push(seg);
    });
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
      var es = { id: 100 + extraId++, t: tb + rnd(3, 22), tipo: tk, g: td.g[1], luogo: lg, cond: 'su', testo: pick(td.testi).replace('{L}', lg.etichetta) };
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

  function scenarioNuovo(seme) {
    var storico = leggiStorico();
    var migliore = null, simMin = 9;
    var tentativi = SEME_FISSO !== null ? 1 : 8;
    for (var i = 0; i < tentativi; i++) {
      rng = SEME_FISSO !== null ? mulberry32(SEME_FISSO) : mulberry32(((seme || seedCasuale()) + i * 7919) >>> 0);
      var sc = generaScenario();
      var sm = somiglianza(sc, storico);
      if (sm < simMin) { simMin = sm; migliore = sc; }
      if (sm < 0.15) break;
    }
    var viste = {};
    storico.forEach(function (h) { (h.chiavi || []).forEach(function (c) { viste[c] = true; }); });
    var reali = migliore.chiavi.length, nuove = migliore.chiavi.filter(function (c) { return !viste[c]; }).length;
    migliore.percNuove = storico.length ? Math.round(100 * nuove / reali) : null;
    migliore.nPartitePrec = storico.length;
    return migliore;
  }

  /* ------------------------------------------------------------------ stato di gioco */
  var S = null;
  var SC_MIN = { 1: 50, 2: 32, 3: 18 }; // minuti disponibili per gravità
  var GRAV = { 1: 'bassa', 2: 'media', 3: 'alta' };
  var msPerMin = 1500, pausa = false, ultimo = 0, timer = null, bloccoTocchi = 0, mappaScala = 1;

  function nuovaPartita() {
    var sc = scenarioNuovo();
    salvaStorico(sc);
    S = {
      sc: sc, t: 0, pts: 0, ideal: 0, viol: 0, errori: 0, sacchi: sc.sacchi, liv: sc.liv,
      coda: sc.segs.slice(), segs: [], squadre: sc.squadre, sel: null, finito: false,
      imprev: sc.imprevisti.slice(), strade: [], log: [], g3tot: 0, g3ok: 0, falseTot: 0, falseOk: 0,
      faticaMax: 0, ripassa: {}, sacchiUsati: 0, risolte: 0, perse: 0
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
  function idealeSeg(seg) {
    var td = tipoDi(seg);
    if (seg.tipo === 'falsa' || seg.doppiaDi != null) return 8;
    if (td.risposta.t === 'ente') return seg.g * 10 + 4;
    return seg.g * 10 + 5 + (td.risposta.anche ? 4 : 0);
  }
  function nomeSeg(seg) {
    if (seg.doppiaDi != null) return 'Doppione: ' + D.TIPI[seg.origTipo].nome;
    return tipoDi(seg).nome;
  }

  /* ------------------------------------------------------------------ registro e annunci */
  function logga(testo, esito) {
    S.log.push({ ora: minToOra(S.t), testo: testo, esito: esito || 'info' });
    var ul = $('registro');
    var li = document.createElement('li');
    li.className = 'so-log-' + (esito || 'info');
    var icona = esito === 'ok' ? 'bi-check-circle-fill' : (esito === 'ko' ? 'bi-x-octagon-fill' : (esito === 'att' ? 'bi-exclamation-triangle-fill' : 'bi-info-circle-fill'));
    var parola = esito === 'ok' ? 'Bene: ' : (esito === 'ko' ? 'Errore: ' : (esito === 'att' ? 'Attenzione: ' : ''));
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
  function punti(delta) { S.pts += delta; }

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

  /* ------------------------------------------------------------------ avanzamento del tempo */
  function avanza(dtMin) {
    var resto = dtMin;
    while (resto > 0 && !S.finito) {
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
      s.arrivo = S.t; s.stato = 'aperta'; s.sq = null; s.tentativi = []; s.pl = false; s.errata = false;
      S.segs.push(s);
      S.ideal += idealeSeg(s);
      if (s.g === 3) S.g3tot++;
      if (s.tipo === 'falsa' || s.doppiaDi != null) S.falseTot++;
      logga('Nuova segnalazione n. ' + s.id + ' · ' + nomeSeg(s) + ' · gravità ' + GRAV[s.g] + ' · ' + s.luogo.etichetta + '.', 'info');
      annuncia('Nuova segnalazione ' + s.id + ': ' + nomeSeg(s) + ', gravità ' + GRAV[s.g] + '.');
      if (window.AudioSintetico && window.AudioSintetico.tonoNeutro && !pausa) { try { window.AudioSintetico.tonoNeutro(); } catch (e) { /* audio non disponibile */ } }
      if (!S.sel) { /* nessuna selezione automatica: il giocatore sceglie */ }
    }
    // imprevisti
    while (S.imprev.length && S.imprev[0].t <= S.t) { imprevisto(S.imprev.shift()); }
    S.strade = S.strade.filter(function (st) { return st.fino > S.t; });
    // squadre
    S.squadre.forEach(function (sq) { passoSquadra(sq, dt); });
    // scadenze
    S.segs.forEach(function (seg) {
      if (seg.stato === 'aperta' && S.t >= scadenzaSeg(seg)) {
        seg.stato = 'persa'; S.perse++;
        var pen = seg.g * 8;
        punti(-pen);
        logga('Tempo scaduto per la segnalazione n. ' + seg.id + ' (' + nomeSeg(seg) + '): nessuno è intervenuto in tempo. ' + (tipoDi(seg).spiega || ''), 'ko');
        annuncia('Tempo scaduto per la segnalazione ' + seg.id + '.');
        S.ripassa[seg.tipo] = true;
        if (S.sel === seg.id) S.sel = null;
      }
    });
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

  function arrivata(sq) {
    sq.pos = { x: sq.a.x, y: sq.a.y };
    var seg = segById(sq.segId);
    if (!seg || seg.stato === 'persa' || seg.stato === 'chiusa') { sq.stato = 'libera'; return; }
    var td = tipoDi(seg);
    var dur = rnd(td.risposta.dur[0], td.risposta.dur[1]) * (sq.fatica >= 70 ? 1.25 : 1);
    seg.inRitardo = S.t > scadenzaSeg(seg);
    sq.stato = 'lavoro'; sq.tFine = S.t + dur;
    logga('La squadra ' + sq.nome + ' è arrivata ' + seg.luogo.etichetta + ' (segnalazione n. ' + seg.id + ')' + (seg.inRitardo ? ', ma in ritardo' : '') + '.', seg.inRitardo ? 'att' : 'info');
  }

  function finitoLavoro(sq) {
    var seg = segById(sq.segId);
    sq.stato = 'libera'; sq.segId = null;
    if (sq.fatica >= 90) { sq.stato = 'riposo'; logga('La squadra ' + sq.nome + ' è molto stanca: ora riposa prima di un nuovo turno.', 'att'); }
    if (!seg || seg.stato !== 'assegnata') return;
    var td = tipoDi(seg);
    seg.stato = 'risolta'; S.risolte++;
    var base = seg.g * 10 + 5;
    var guad = seg.inRitardo ? Math.round(seg.g * 5) : base;
    if (seg.sacchiRidotti) guad = Math.round(guad / 2);
    punti(guad);
    if (seg.g === 3 && !seg.inRitardo) S.g3ok++;
    var msg = 'Segnalazione n. ' + seg.id + ' risolta dalla squadra ' + sq.nome + (seg.inRitardo ? ' (in ritardo)' : ' in tempo') + '. +' + guad + ' punti.';
    if (td.risposta.anche && seg.pl) { punti(4); msg += ' Hai avvisato la Polizia Locale per la viabilità: +4.'; }
    else if (td.risposta.anche) { msg += ' Non hai avvisato la Polizia Locale per la viabilità.'; }
    logga(msg, seg.inRitardo ? 'att' : 'ok');
    annuncia(msg);
    if (window.AudioSintetico && window.AudioSintetico.dingPositivo) { try { window.AudioSintetico.dingPositivo(); } catch (e) { /* audio non disponibile */ } }
  }

  function verificaFine() {
    if (S.finito) return;
    var aperte = S.segs.some(function (s) { return s.stato === 'aperta' || s.stato === 'assegnata'; });
    var ancora = S.coda.some(function (s) {
      var bolPend = S.imprev.some(function (e) { return e.k === 'bollettino'; });
      if (s.cond === 'su') return S.liv.id > S.sc.liv.id || bolPend;
      if (s.cond === 'giu') return S.liv.id < S.sc.liv.id || bolPend;
      return true;
    });
    if ((!aperte && !ancora) || S.t >= D.FINE_FORZATA) fine();
  }

  /* ------------------------------------------------------------------ azioni del giocatore */
  function dispatch(sqId) {
    if (!S || S.finito) return;
    var seg = segById(S.sel), sq = sqById(sqId);
    if (!seg || !sq || seg.stato !== 'aperta' || sq.stato !== 'libera' || sq.fatica >= 90) return;
    var td = tipoDi(seg);
    var ente = td.risposta.t === 'ente';
    if (ente) { // le squadre non sostituiscono gli enti competenti
      var grave = td.viol || seg.g === 3;
      if (seg.tipo === 'falsa' || seg.doppiaDi != null) {
        punti(-6); S.errori++; S.ripassa[seg.doppiaDi != null ? 'falsa' : seg.tipo] = true;
        sq.stato = 'rientro'; sq.finoA = S.t + 6;
        logga('La squadra ' + sq.nome + ' è partita per una segnalazione non verificata o doppia e non ha trovato nulla di nuovo. ' + D.TIPI.falsa.spiega, 'ko');
      } else if (grave) {
        punti(-15); S.viol++; S.errori++; S.ripassa[seg.tipo] = true;
        seg.stato = 'chiusa'; seg.errata = true;
        sq.stato = 'rientro'; sq.finoA = S.t + 8;
        logga('Segnalazione n. ' + seg.id + ': non spettava ai volontari, serviva l\'ente giusto. ' + td.spiega + ' Il COC l\'ha passata con un po\' di ritardo (−15). Rileggi «Chi fa che cosa».', 'ko');
        if (S.sel === seg.id) S.sel = null;
      } else {
        punti(-5); S.errori++; S.ripassa[seg.tipo] = true;
        sq.stato = 'rientro'; sq.finoA = S.t + 6;
        logga('La squadra ' + sq.nome + ' è partita per la segnalazione n. ' + seg.id + ', ma non è un lavoro per i volontari. La segnalazione resta aperta: a chi va passata? (−5)', 'ko');
      }
      annuncia('Errore: questa segnalazione non va affidata a una squadra.');
      aggiornaUI();
      return;
    }
    if (!haCap(sq, td.risposta.cap)) return;
    var eta = etaMinuti(sq, seg);
    if (seg.sacchi) {
      if (S.sacchi < 10) return;
      var uso = Math.min(seg.sacchi, S.sacchi);
      if (uso < seg.sacchi) { seg.sacchiRidotti = true; logga('Le scorte di sacchi sono quasi finite: la consegna sarà ridotta (' + uso + ' sacchi).', 'att'); }
      S.sacchi -= uso; S.sacchiUsati += uso;
    }
    seg.stato = 'assegnata'; seg.sq = sq.id;
    sq.stato = 'viaggio'; sq.segId = seg.id; sq.da = { x: sq.pos.x, y: sq.pos.y }; sq.a = { x: seg.luogo.x, y: seg.luogo.y };
    sq.tPart = S.t; sq.tArrivo = S.t + eta;
    logga('La squadra ' + sq.nome + ' parte per la segnalazione n. ' + seg.id + ' (arrivo previsto fra circa ' + eta + ' minuti).', 'info');
    annuncia('Squadra ' + sq.nome + ' in viaggio per la segnalazione ' + seg.id + '.');
    aggiornaUI();
  }

  function passaA(enteId) {
    if (!S || S.finito) return;
    var seg = segById(S.sel);
    if (!seg) return;
    var td = tipoDi(seg), e = D.ENTI[enteId];
    if (seg.stato === 'assegnata' && enteId === 'pl' && td.risposta.anche && !seg.pl) { // avviso viabilità dopo la squadra
      seg.pl = true;
      logga('Hai avvisato la Polizia Locale per la viabilità vicino alla segnalazione n. ' + seg.id + '.', 'ok');
      aggiornaUI();
      return;
    }
    if (seg.stato !== 'aperta' || seg.tentativi.indexOf(enteId) >= 0) return;
    var giusto = td.risposta.t === 'ente' && td.risposta.ente === enteId;
    if (seg.doppiaDi != null) giusto = enteId === 'scarta';
    if (giusto) {
      var rest = Math.max(0, scadenzaSeg(seg) - S.t), tot = SC_MIN[seg.g];
      var bonus = (seg.tipo === 'falsa' || seg.doppiaDi != null) ? 0 : Math.round(4 * Math.min(1, rest / tot));
      var p = (seg.tipo === 'falsa' || seg.doppiaDi != null) ? 8 : seg.g * 10 + bonus;
      punti(p); seg.stato = 'risolta'; S.risolte++;
      if (seg.g === 3) S.g3ok++;
      if (seg.tipo === 'falsa' || seg.doppiaDi != null) S.falseOk++;
      var spiega = seg.doppiaDi != null ? D.TIPI.falsa.spiega.replace('Un messaggio senza fonte non è una segnalazione verificata: non si manda nessuno a rischio. ', 'La segnalazione è già in carico: mandare un\'altra squadra sarebbe uno spreco. ') : td.spiega;
      logga('Segnalazione n. ' + seg.id + ' passata a ' + e.breve + ': scelta giusta, +' + p + ' punti. ' + spiega, 'ok');
      annuncia('Scelta giusta: segnalazione ' + seg.id + ' passata a ' + e.breve + '.');
      if (window.AudioSintetico && window.AudioSintetico.dingPositivo) { try { window.AudioSintetico.dingPositivo(); } catch (er) { /* audio non disponibile */ } }
    } else {
      seg.tentativi.push(enteId);
      punti(-6); S.errori++;
      S.ripassa[seg.doppiaDi != null ? 'falsa' : seg.tipo] = true;
      var perche = enteId === 'scarta'
        ? 'La segnalazione sembra vera: chiuderla senza agire sarebbe pericoloso (−6).'
        : (e.breve + ': per questo caso non è la scelta giusta (−6). Di che cosa si occupa: ' + e.ruolo);
      logga('Segnalazione n. ' + seg.id + ': ' + perche, 'ko');
      annuncia('Scelta sbagliata per la segnalazione ' + seg.id + '.');
    }
    if (seg.stato === 'risolta' && S.sel === seg.id) S.sel = null;
    aggiornaUI();
  }

  /* ------------------------------------------------------------------ fine partita */
  function fine() {
    if (S.finito) return;
    S.finito = true;
    clearInterval(timer);
    bloccoTocchi = Date.now() + 400;
    $('game').classList.add('hide');
    $('end').classList.remove('hide');
    var perc = S.ideal > 0 ? Math.max(0, Math.min(100, Math.round(100 * S.pts / S.ideal))) : 0;
    $('fin-punti').textContent = perc;
    var msg;
    if (perc >= 85) msg = 'Eccellente: hai scelto bene chi fa che cosa e hai tenuto il passo dell\'allerta.';
    else if (perc >= 65) msg = 'Buon lavoro: ripassa i punti segnalati qui sotto e riprova con uno scenario nuovo.';
    else if (perc >= 40) msg = 'Discreto: alcune scelte non erano dei volontari o sono arrivate tardi. Rileggi i ruoli.';
    else msg = 'Si impara giocando: rileggi «Chi fa che cosa» e prova una nuova partita.';
    $('fin-msg').textContent = msg;
    var righe = [];
    righe.push('Segnalazioni di gravità alta gestite in tempo: ' + S.g3ok + ' su ' + S.g3tot + '.');
    righe.push('Errori di ruolo (compiti che non sono dei volontari): ' + S.viol + '.');
    righe.push('Segnalazioni doppie o non verificate riconosciute: ' + S.falseOk + ' su ' + S.falseTot + '.');
    righe.push('Segnalazioni rimaste senza risposta: ' + S.perse + ' (nella realtà si lavora in squadra: nessuno è solo in sala).');
    righe.push('Stanchezza massima raggiunta da una squadra: ' + Math.round(S.faticaMax) + '%.');
    if (S.sc.sacchi) righe.push('Sacchi di sabbia usati: ' + S.sacchiUsati + ' su ' + S.sc.sacchi + '.');
    righe.push('Allerta di questa partita: ' + S.sc.allerta.nome + ', allerta ' + S.sc.liv.nome + '.');
    var ul = $('fin-dettagli'); ul.innerHTML = '';
    righe.forEach(function (r) { var li = document.createElement('li'); li.textContent = r; ul.appendChild(li); });
    var nov = $('fin-novita');
    if (S.sc.percNuove === null) nov.textContent = 'Ogni partita genera uno scenario nuovo: tipo di allerta, segnalazioni, luoghi e imprevisti cambiano sempre.';
    else nov.textContent = 'Novità: ' + S.sc.percNuove + '% delle segnalazioni di questa partita (tipo e luogo) non comparivano nelle tue ultime ' + S.sc.nPartitePrec + ' partite.';
    var rip = $('fin-ripassa'); rip.innerHTML = '';
    var chiavi = Object.keys(S.ripassa);
    $('fin-ripassa-box').classList.toggle('hide', chiavi.length === 0);
    chiavi.forEach(function (k) {
      var li = document.createElement('li');
      li.textContent = D.TIPI[k].nome + ': ' + D.TIPI[k].spiega;
      rip.appendChild(li);
    });
    var box = $('end').querySelector('.attestato-inject');
    if (box) box.innerHTML = '';
    if (window.GiochiUtil && window.GiochiUtil.salvaEMostraAttestato) {
      try { window.GiochiUtil.salvaEMostraAttestato('sala-operativa', perc, 100, '#end'); } catch (e) { /* attestato non disponibile */ }
    }
    var ft = $('fin-titolo'); if (ft) { ft.setAttribute('tabindex', '-1'); ft.focus(); }
  }

  /* ------------------------------------------------------------------ interfaccia */
  var refSeg = {}, refSq = {}, refMarker = {}, refSqMap = {}, svgMappa = null, gStrade = null;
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
      b.innerHTML = '<span class="so-sq-nome"><span class="so-sq-lett" aria-hidden="true">' + sq.lettera + '</span> Squadra ' + sq.nome + '</span>'
        + '<span class="so-sq-cap">' + capIco + ' <span class="so-cap-txt"></span></span>'
        + '<span class="so-sq-stato"></span><span class="so-sq-eta"></span>'
        + '<span class="so-fat"><span class="so-fat-barra"><span class="so-fat-riemp"></span></span><span class="so-fat-txt"></span></span>';
      b.querySelector('.so-cap-txt').textContent = capTxt;
      b.addEventListener('click', function () { if (b.getAttribute('aria-disabled') === 'true') { motivoNegato(sq); return; } dispatch(sq.id); });
      cont.appendChild(b);
      refSq[sq.id] = { b: b, stato: b.querySelector('.so-sq-stato'), eta: b.querySelector('.so-sq-eta'),
        fat: b.querySelector('.so-fat-txt'), riemp: b.querySelector('.so-fat-riemp') };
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
    gStrade = svgEl('g', {}); svgMappa.appendChild(gStrade);
    var sede = svgEl('g', { transform: 'translate(' + MAPPA.sede.x + ' ' + MAPPA.sede.y + ')' });
    sede.appendChild(svgEl('rect', { x: -11, y: -11, width: 22, height: 22, 'class': 'so-sede' }));
    sede.appendChild(svgEl('path', { d: 'M-7 2 L0 -7 L7 2 Z', 'class': 'so-sede-tetto' }));
    svgMappa.appendChild(sede);
    var sedeT = svgEl('text', { x: MAPPA.sede.x, y: MAPPA.sede.y + 30, 'class': 'so-sede-t' }); sedeT.textContent = 'Sede (posizione indicativa)';
    svgMappa.appendChild(sedeT);
    refMarker = {};
    S.squadre.forEach(function (sq) {
      var g = svgEl('g', { 'class': 'so-mq' });
      var r = svgEl('rect', { x: -1, y: -1, width: 2, height: 2, rx: 0.3, 'class': 'so-mq-r' });
      var t = svgEl('text', { x: 0, y: 0, 'class': 'so-mq-t' }); t.textContent = sq.lettera;
      g.appendChild(r); g.appendChild(t); svgMappa.appendChild(g);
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

  function dimensioniMappa() {
    var w = svgMappa.getBoundingClientRect().width || 400;
    mappaScala = w / MAPPA.vista[0];
  }

  function motivoSquadra(sq, seg) {
    if (!seg) return 'Scegli prima una segnalazione.';
    if (seg.stato !== 'aperta') return 'Questa segnalazione è già in carico o chiusa.';
    if (sq.stato === 'viaggio') return 'È in viaggio.';
    if (sq.stato === 'lavoro') return 'È al lavoro.';
    if (sq.stato === 'avaria') return 'Mezzo in avaria.';
    if (sq.stato === 'rientro') return 'Sta rientrando.';
    if (sq.stato === 'riposo' || sq.fatica >= 90) return 'Troppo stanca: deve riposare.';
    var td = tipoDi(seg);
    if (td.risposta.t === 'squadra') {
      if (!haCap(sq, td.risposta.cap)) return 'Manca l\'attrezzatura: ' + D.CAPACITA[td.risposta.cap].desc + '.';
      if (seg.sacchi && S.sacchi < 10) return 'Sacchi di sabbia finiti.';
    }
    return '';
  }

  function statoTesto(sq) {
    var seg = sq.segId ? segById(sq.segId) : null;
    switch (sq.stato) {
      case 'libera': return 'Libera, ' + posDescr(sq.pos);
      case 'viaggio': return 'In viaggio per la segnalazione n. ' + (seg ? seg.id : '?') + ', arriva fra ' + Math.max(1, Math.ceil(sq.tArrivo - S.t)) + ' min';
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
    $('punti').textContent = Math.max(0, Math.round(S.pts));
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
      var attiva = seg.stato === 'aperta' || seg.stato === 'assegnata';
      if (!r && attiva) {
        var li = document.createElement('li'), b = document.createElement('button');
        b.type = 'button'; b.className = 'so-seg';
        b.innerHTML = '<span class="so-seg-num" aria-hidden="true"></span><span class="so-seg-corpo"><span class="so-seg-tit"></span><span class="so-seg-luogo"></span><span class="so-seg-stato"></span></span>';
        (function (id) { b.addEventListener('click', function () { seleziona(id); }); })(seg.id);
        li.appendChild(b); elenco.appendChild(li);
        r = refSeg[seg.id] = { li: li, b: b, num: b.querySelector('.so-seg-num'), tit: b.querySelector('.so-seg-tit'), luogo: b.querySelector('.so-seg-luogo'), stato: b.querySelector('.so-seg-stato'), g: 0 };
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
      else { var sq = sqById(seg.sq); st += ' · squadra ' + (sq ? sq.nome : '') + (sq && sq.stato === 'lavoro' ? ' al lavoro' : ' in viaggio'); }
      r.stato.textContent = st;
      r.b.className = 'so-seg so-g' + seg.g + (S.sel === seg.id ? ' attiva' : '') + (seg.stato === 'aperta' && resta <= 6 ? ' urgente' : '');
      r.b.setAttribute('aria-pressed', S.sel === seg.id ? 'true' : 'false');
      r.b.setAttribute('aria-label', 'Segnalazione ' + seg.id + ': ' + nomeSeg(seg) + '. ' + r.luogo.textContent + '. ' + st + (S.sel === seg.id ? '. Selezionata' : ''));
    });
    $('vuoto').classList.toggle('hide', nAperte > 0);

    // dettaglio
    var seg = segById(S.sel);
    if (seg && seg.stato !== 'aperta' && seg.stato !== 'assegnata') { S.sel = null; seg = null; }
    $('dettaglio-vuoto').classList.toggle('hide', !!seg);
    $('dettaglio').classList.toggle('hide', !seg);
    if (seg) {
      $('d-tit').textContent = 'Segnalazione n. ' + seg.id + ' · ' + nomeSeg(seg);
      $('d-testo').textContent = seg.testo;
      var gr = $('d-grav'); gr.textContent = 'Gravità ' + GRAV[seg.g]; gr.className = 'so-grav so-gb' + seg.g;
      $('d-tempo').textContent = seg.stato === 'aperta' ? 'Da gestire entro ' + Math.max(0, Math.ceil(scadenzaSeg(seg) - S.t)) + ' minuti' :
        (seg.stato === 'assegnata' ? 'In carico a una squadra' : '');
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
      r.riemp.className = 'so-fat-riemp' + (f >= 70 ? ' alta' : '');
      var ok = !motivo;
      r.b.setAttribute('aria-disabled', ok ? 'false' : 'true');
      r.b.classList.toggle('pronta', ok);
      var td = seg ? tipoDi(seg) : null;
      if (seg && seg.stato === 'aperta' && td.risposta.t === 'squadra' && sq.stato === 'libera') {
        var eta = etaMinuti(sq, seg), inTempo = S.t + eta <= scadenzaSeg(seg);
        r.eta.textContent = ok ? 'Arriva fra circa ' + eta + ' min · ' + (inTempo ? 'in tempo' : 'in ritardo') : motivo;
      } else r.eta.textContent = seg && seg.stato === 'aperta' ? motivo : (motivo ? '' : '');
      r.b.setAttribute('aria-label', 'Squadra ' + sq.nome + ': ' + r.stato.textContent + '. ' + r.fat.textContent + '. ' + (r.eta.textContent || ''));
      if (!document.getElementById('motivo-squadra-' + sq.id)) {
        var sp = document.createElement('span'); sp.id = 'motivo-squadra-' + sq.id; sp.className = 'visually-hidden'; r.b.appendChild(sp);
      }
      $('motivo-squadra-' + sq.id).textContent = motivo;
    });
    disegnaMappa();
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
      var attiva = seg.stato === 'aperta' || seg.stato === 'assegnata';
      var m = refMarker[seg.id];
      if (!attiva) { if (m) { svgMappa.removeChild(m.g); delete refMarker[seg.id]; } return; }
      presenti[seg.id] = true;
      if (!m) {
        var g = svgEl('g', { 'class': 'so-mk' });
        var hit = svgEl('circle', { r: 22, fill: 'transparent', 'class': 'so-mk-hit' });
        var forma = seg.g === 3 ? svgEl('path', { d: 'M0 -17 L17 0 L0 17 L-17 0 Z', 'class': 'so-mk-f' })
          : (seg.g === 2 ? svgEl('rect', { x: -14, y: -14, width: 28, height: 28, rx: 5, 'class': 'so-mk-f' }) : svgEl('circle', { r: 15, 'class': 'so-mk-f' }));
        var tx = svgEl('text', { x: 0, y: 5, 'class': 'so-mk-t' }); tx.textContent = seg.id;
        g.appendChild(hit); g.appendChild(forma); g.appendChild(tx);
        (function (id) { g.addEventListener('click', function () { seleziona(id); }); })(seg.id);
        svgMappa.appendChild(g);
        m = refMarker[seg.id] = { g: g, forma: forma };
      }
      m.g.setAttribute('transform', 'translate(' + seg.luogo.x + ' ' + seg.luogo.y + ') scale(' + k + ')');
      m.g.setAttribute('class', 'so-mk so-mg' + seg.g + (S.sel === seg.id ? ' sel' : ''));
    });
    S.squadre.forEach(function (sq, ix) {
      var r = refSqMap[sq.id];
      var px = sq.pos.x, py = sq.pos.y;
      if (dist(sq.pos, MAPPA.sede) < 25) { px += (ix - (S.squadre.length - 1) / 2) * 24 * k * 1.2; py -= 30 * k; } // alla sede le squadre non si sovrappongono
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
    if (!seg || (seg.stato !== 'aperta' && seg.stato !== 'assegnata')) return;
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
  function impostaPausa(v, muto) {
    pausa = v;
    var b = $('btn-pausa');
    b.setAttribute('aria-pressed', v ? 'true' : 'false');
    b.querySelector('.so-p-testo').textContent = v ? 'Riprendi' : 'Pausa';
    b.querySelector('i').className = 'bi ' + (v ? 'bi-play-fill' : 'bi-pause-fill');
    $('stato-pausa').classList.toggle('hide', !v);
    ultimo = Date.now();
    if (!muto) annuncia(v ? 'Partita in pausa.' : 'Partita ripresa.');
  }
  function impostaVelocita(ms, btn) {
    msPerMin = MS_MIN_TEST || ms;
    Array.prototype.forEach.call(document.querySelectorAll('.so-vel'), function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
  }

  function inizia() {
    if (!MAPPA) return;
    nuovaPartita();
    $('intro').classList.add('hide'); $('end').classList.add('hide'); $('game').classList.remove('hide');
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

  $('start').addEventListener('click', inizia);
  $('restart').addEventListener('click', inizia);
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
