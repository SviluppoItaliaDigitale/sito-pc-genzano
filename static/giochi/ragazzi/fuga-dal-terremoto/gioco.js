/* Fuga dal terremoto: motore del gioco (canvas 2D, nessuna libreria, nessun dato lascia il browser).
 * Le indicazioni di sicurezza e i testi stanno in dati.js; qui c'è solo la meccanica.
 * Ogni partita genera da zero edificio, piano, stanze, mobili, pericoli, ostacoli, persone, area di attesa
 * e replica con un generatore pseudocasuale (?seme=N serve solo ai test). Le ultime partite sono salvate
 * in localStorage e il generatore sceglie lo scenario più diverso da quelle.
 * JavaScript entro ECMAScript 2018 (lavagne LIM).
 */
(function () {
  'use strict';
  var D = window.FDT_DATI;
  if (!D) return;

  var ID_GIOCO = 'fuga-dal-terremoto';
  var LS_REC = 'pcgenzano.fdt.recenti', LS_OPT = 'pcgenzano.fdt.opzioni', LS_N = 'pcgenzano.fdt.giocate';
  var TS = 40, VW = 480, VH = 330, FH = 160, CEIL = 120, SLAB = 40, MURO = 16, PW = 22, PH = 50;
  var GRAV = 900, SALTO = 330, PASSO = 120, SALITA = 85, PORTA_H = 90;
  var LUOGHI_URL = '/giochi/genzano-si-prepara/luoghi.json';
  var M_PER_UNITA = 3.0; // metri per unità della mappa (calibrato su due aree di attesa con coordinate note)

  function $(id) { return document.getElementById(id); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  /* ---------------------------------------------------------------- casualità */
  function Rng(seed) {
    var a = seed >>> 0;
    this.next = function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  Rng.prototype.int = function (a, b) { return a + Math.floor(this.next() * (b - a + 1)); };
  Rng.prototype.range = function (a, b) { return a + this.next() * (b - a); };
  Rng.prototype.chance = function (p) { return this.next() < p; };
  Rng.prototype.pick = function (arr) { return arr[Math.floor(this.next() * arr.length)]; };
  Rng.prototype.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(this.next() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  Rng.prototype.weighted = function (coppie) {
    var tot = 0, i;
    for (i = 0; i < coppie.length; i++) tot += coppie[i][1];
    var r = this.next() * tot;
    for (i = 0; i < coppie.length; i++) { r -= coppie[i][1]; if (r <= 0) return coppie[i][0]; }
    return coppie[coppie.length - 1][0];
  };
  function mescola(a, b) { var h = (a ^ Math.imul(b + 0x9e3779b9, 0x85ebca6b)) >>> 0; h = Math.imul(h ^ (h >>> 16), 0x45d9f3b) >>> 0; return (h ^ (h >>> 16)) >>> 0; }

  /* ---------------------------------------------------------- memoria locale */
  function lsGet(k, def) { try { var v = window.localStorage.getItem(k); return v === null ? def : JSON.parse(v); } catch (e) { return def; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage non disponibile */ } }

  var params = new URLSearchParams(window.location.search);
  var SEME_FISSO = params.has('seme') ? (parseInt(params.get('seme'), 10) >>> 0) : null;

  var riduciMovimento = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function movimentoRidotto() {
    var h = document.documentElement;
    return riduciMovimento || O.fermo || h.classList.contains('a11y-pause-anim') || h.classList.contains('a11y-pause-animations');
  }

  /* ----------------------------------------------------------------- opzioni */
  var tocco = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  var giocate = lsGet(LS_N, 0);
  /* modo: 'libera' (si può perdere, il perché arriva alla fine) o 'aiuto' (nessuna sconfitta, perché subito);
     tempo: 'normale', 'lento' (senza fretta) o 'fermo' (la scossa avanza solo quando il giocatore agisce, WCAG 2.2.1) */
  var O = Object.assign({ modo: 'aiuto', tempo: 'normale', aiuti: false, tocco: tocco, fermo: riduciMovimento, vel: 1 }, lsGet(LS_OPT, {}));
  if (O.modo !== 'libera') O.modo = 'aiuto'; /* 17/12/2026: si parte da «Con aiuto»; chi vuole passa a «Libera» */
  if (O.tempo !== 'lento' && O.tempo !== 'fermo') O.tempo = O.senzaFretta ? 'lento' : 'normale';
  function conAiuto() { return O.modo === 'aiuto'; }
  function lento() { return O.tempo !== 'normale'; }
  /* aiuti visivi: sempre in «Con aiuto», a scelta in «Libera», e per il passo riproposto dopo un errore */
  function aiutiAttivi() { return conAiuto() || O.aiuti || !!(G && G.aiutoPasso); }

  /* ------------------------------------------------------- dati della mappa */
  var LUOGHI = null;
  function areeDiAttesa() { return LUOGHI.aree.filter(function (a) { return a.tipo === 'AA'; }); }

  /* ======================================================================
   * GENERATORE DELLO SCENARIO
   * ====================================================================== */
  var MOMENTI_PER_TIPO = {
    casa: ['mattina', 'giorno', 'pomeriggio', 'sera', 'notte'], condominio: ['mattina', 'giorno', 'pomeriggio', 'sera', 'notte'],
    scuola: ['giorno'], biblioteca: ['giorno', 'pomeriggio'], negozio: ['giorno', 'pomeriggio', 'sera'], palestra: ['pomeriggio', 'sera']
  };

  function momentoPer(id) { for (var i = 0; i < D.MOMENTI.length; i++) if (D.MOMENTI[i].id === id) return D.MOMENTI[i]; return D.MOMENTI[1]; }

  function costruisci(seed) {
    var rng = new Rng(seed);
    var tipoId = rng.weighted(Object.keys(D.EDIFICI).map(function (k) { return [k, D.EDIFICI[k].peso]; }));
    var ed = D.EDIFICI[tipoId];
    var nPiani = rng.int(ed.piani[0], ed.piani[1]);
    var momento = momentoPer(rng.pick(MOMENTI_PER_TIPO[tipoId]));
    var scalzo = (tipoId === 'casa' || tipoId === 'condominio') && rng.chance(momento.scalzo);
    var attivita = rng.pick(D.ATTIVITA[tipoId]);

    /* colonne (stanze affiancate; lo stesso vano a ogni piano) */
    var nNorm = rng.int(ed.n[0], ed.n[1]);
    var cols = [], i, f;
    var seqTerra = [], seqSopra = [];
    var tmp = rng.shuffle(ed.terra); while (seqTerra.length < nNorm) seqTerra = seqTerra.concat(tmp); seqTerra = seqTerra.slice(0, nNorm);
    for (i = 0; i < nNorm; i++) cols.push({ scale: false, tipi: [seqTerra[i]] });
    for (f = 1; f < nPiani; f++) {
      var s2 = [], t2 = rng.shuffle(ed.sopra);
      while (s2.length < nNorm) s2 = s2.concat(t2);
      for (i = 0; i < nNorm; i++) cols[i].tipi.push(s2[i]);
    }
    for (i = 0; i < cols.length; i++) { var st = D.STANZE[cols[i].tipi[0]]; cols[i].wt = rng.int(st.l[0], st.l[1]); }
    var nScale = nPiani > 1 ? ed.scale : 0;
    if (nScale === 1) cols.splice(rng.int(0, cols.length), 0, { scale: true, tipi: [], wt: 6 });
    if (nScale === 2) { cols.unshift({ scale: true, tipi: [], wt: 6 }); cols.push({ scale: true, tipi: [], wt: 6 }); }
    cols.forEach(function (c) { if (c.scale) for (var k = 0; k < nPiani; k++) c.tipi.push('scale'); });

    var WB = 2 * MURO, c;
    for (i = 0; i < cols.length; i++) WB += cols[i].wt * TS;

    /* distanza dall'area di attesa (dati veri di Genzano) */
    var aree = areeDiAttesa(), area = null, dmin = 1e9, luogoId, px, py;
    if (rng.chance(0.55)) {
      /* un punto qualunque del paese, a 70-330 m da una delle aree di attesa */
      var base = rng.pick(aree), ang = rng.next() * 6.2832, rr = rng.range(25, 110);
      luogoId = 'area'; px = base.x + Math.cos(ang) * rr; py = base.y + Math.sin(ang) * rr;
    } else {
      luogoId = rng.pick(ed.luoghi);
      var lu = LUOGHI.luoghi[luogoId] || LUOGHI.luoghi.piazza;
      px = lu.x + rng.range(-45, 45); py = lu.y + rng.range(-45, 45);
    }
    aree.forEach(function (a) { var d = Math.hypot(a.x - px, a.y - py); if (d < dmin) { dmin = d; area = a; } });
    var distM = Math.max(30, Math.round(dmin * M_PER_UNITA / 10) * 10);
    var dTiles = clamp(20 + Math.round(distM / 25), 24, 44);
    var lato = rng.chance(0.5) ? -1 : 1;
    var Lw = dTiles + 14;
    var XB = Lw * TS;
    var W = (2 * Lw) * TS + WB;
    var nP = nPiani;
    var G = nP * FH + 140;
    var M = {
      W: W, G: G, XB: XB, WB: WB, nPiani: nP, cols: cols, ed: ed, tipoId: tipoId, lato: lato, dTiles: dTiles, Lw: Lw,
      solidi: [], oggetti: [], muri: [], scale: [], uscite: [], segmenti: [], ostacoli: [], persone: [], area: null,
      sogliaSx: 4 * TS, sogliaDx: W - 4 * TS
    };
    function S(f) { return G - f * FH; }
    M.S = S;

    /* posizioni delle colonne */
    var x = XB + MURO;
    cols.forEach(function (cc) { cc.x = x; cc.w = cc.wt * TS; x += cc.w; });
    /* muri tra una colonna e l'altra */
    for (i = 1; i < cols.length; i++) {
      var por = cols[i - 1].scale || cols[i].scale ? true : rng.chance(0.5);
      M.muri.push({ x: cols[i].x, portante: por });
    }
    if (M.muri.length && !M.muri.some(function (m) { return m.portante; })) M.muri[rng.int(0, M.muri.length - 1)].portante = true;

    /* scale */
    cols.forEach(function (cc, idx) { if (cc.scale) M.scale.push({ col: idx, x0: cc.x + 20, x1: cc.x + 100, lesa: false, ascX: cc.x + cc.w - 20 - 1.6 * TS }); });
    if (M.scale.length === 2 && rng.chance(0.4)) M.scale[rng.int(0, 1)].lesa = true;

    /* solidi: terreno, solai, muri esterni */
    M.solidi.push({ x0: -1e4, x1: W + 1e4, y0: G, y1: G + 2000, t: 'terra' });
    for (f = 1; f < nP; f++) {
      var pezzi = [[XB, XB + WB]];
      M.scale.forEach(function (sc) {
        var nuovi = [];
        pezzi.forEach(function (pz) {
          if (sc.x1 <= pz[0] || sc.x0 >= pz[1]) { nuovi.push(pz); return; }
          if (sc.x0 > pz[0]) nuovi.push([pz[0], sc.x0]);
          if (sc.x1 < pz[1]) nuovi.push([sc.x1, pz[1]]);
        });
        pezzi = nuovi;
      });
      pezzi.forEach(function (pz) { M.solidi.push({ x0: pz[0], x1: pz[1], y0: S(f), y1: S(f) + SLAB, t: 'solaio' }); });
      M.solidi.push({ x0: XB, x1: XB + MURO, y0: S(f) - CEIL, y1: S(f), t: 'muro' });
      M.solidi.push({ x0: XB + WB - MURO, x1: XB + WB, y0: S(f) - CEIL, y1: S(f), t: 'muro' });
    }
    M.solidi.push({ x0: XB, x1: XB + MURO, y0: G - CEIL, y1: G - PORTA_H, t: 'architrave' });
    M.solidi.push({ x0: XB + WB - MURO, x1: XB + WB, y0: G - CEIL, y1: G - PORTA_H, t: 'architrave' });
    /* uscite: una può essere incastrata */
    var bloccata = rng.chance(0.5) ? (rng.chance(0.5) ? -1 : 1) : 0;
    [-1, 1].forEach(function (l) {
      var u = { lato: l, x: l < 0 ? XB : XB + WB, bloccata: bloccata === l };
      M.uscite.push(u);
      if (u.bloccata) M.solidi.push({ x0: l < 0 ? XB : XB + WB - MURO, x1: l < 0 ? XB + MURO : XB + WB, y0: G - PORTA_H, y1: G, t: 'portaBloccata', uscita: u });
    });

    /* ---------------- arredi ---------------- */
    function zonaOgg(o) {
      var d = o.def;
      return { x0: o.x - (d.zl || 0) * TS, x1: o.x + o.w + (d.zr || 0) * TS };
    }
    function sovrappone(a0, a1, b0, b1) { return a0 < b1 && b0 < a1; }
    var zonePortanti = [];
    M.muri.forEach(function (m) { if (m.portante) zonePortanti.push({ x0: m.x - 34, x1: m.x + 34 }); });

    function piazza(cc, ci, fl, id, rng2, forzaRiparo) {
      var d = D.ARREDI[id], wpx = d.w * TS, tent, ox;
      var lo = cc.x + (d.mont ? 0.8 : 1.4) * TS, hi = cc.x + cc.w - (d.mont ? 0.8 : 1.4) * TS - wpx;
      if (hi < lo) return null;
      for (tent = 0; tent < 30; tent++) {
        ox = lo + rng2.next() * (hi - lo);
        var o = { id: id, def: d, x: ox, w: wpx, h: d.h * TS, piano: fl, col: ci, y0: S(fl), caduto: false, cat: d.cat };
        var ok = true, z = zonaOgg(o), j, q;
        for (j = 0; j < M.oggetti.length && ok; j++) {
          q = M.oggetti[j];
          if (q.piano !== fl || q.col !== ci) continue;
          var qz = zonaOgg(q);
          var floorA = !d.mont, floorB = !q.def.mont;
          if (floorA && floorB && sovrappone(o.x - 8, o.x + o.w + 8, q.x - 8, q.x + q.w + 8)) ok = false;
          if (d.mont && q.def.mont && d.mont === q.def.mont && sovrappone(o.x - 10, o.x + o.w + 10, q.x - 10, q.x + q.w + 10)) ok = false;
          if ((d.mont === 'parete') !== (q.def.mont === 'parete') && !(d.mont === 'soffitto' || q.def.mont === 'soffitto')) {
            var muro_ = d.mont === 'parete' ? o : q, pav_ = d.mont === 'parete' ? q : o;
            if (sovrappone(o.x - 6, o.x + o.w + 6, q.x - 6, q.x + q.w + 6) && pav_.h > muro_.def.y * TS - 4) ok = false;
          }
          if ((d.cat === 'pericolo' || d.cat === 'trappola') && (q.cat === 'riparo') && sovrappone(z.x0, z.x1, q.x - 6, q.x + q.w + 6)) ok = false;
          if (d.cat === 'riparo' && (q.cat === 'pericolo' || q.cat === 'trappola') && sovrappone(o.x - 6, o.x + o.w + 6, qz.x0, qz.x1)) ok = false;
        }
        if (ok && (d.cat === 'pericolo' || d.cat === 'trappola')) zonePortanti.forEach(function (zp) { if (sovrappone(z.x0, z.x1, zp.x0, zp.x1)) ok = false; });
        if (ok && d.cat === 'riparo') {
          /* un riparo non può cadere sotto un pericolo di un'altra stanza: già escluso sopra */
        }
        if (ok) { M.oggetti.push(o); return o; }
      }
      return null;
    }

    cols.forEach(function (cc, ci) {
      for (var fl = 0; fl < nP; fl++) {
        var tipoStanza = cc.tipi[fl];
        if (!tipoStanza || tipoStanza === 'scale') continue;
        var sd = D.STANZE[tipoStanza];
        var quanti = rng.int(2, cc.wt >= 10 ? 4 : 3);
        var scelti = [];
        for (var q = 0; q < quanti; q++) scelti.push(rng.weighted(sd.arredi));
        scelti.sort(function (a, b) { return (D.ARREDI[a].cat === 'riparo' ? 0 : 1) - (D.ARREDI[b].cat === 'riparo' ? 0 : 1); });
        scelti.forEach(function (id) { piazza(cc, ci, fl, id, rng); });
        /* ogni stanza ha un riparo o un muro portante accanto */
        var haRiparo = M.oggetti.some(function (o) { return o.col === ci && o.piano === fl && o.cat === 'riparo'; });
        var portanteVicino = M.muri.some(function (m) { return m.portante && (m.x === cc.x || m.x === cc.x + cc.w); });
        if (!haRiparo && !portanteVicino) {
          var rid = sd.arredi.map(function (a) { return a[0]; }).filter(function (a) { return D.ARREDI[a].cat === 'riparo'; })[0] || 'tavolo';
          if (!piazza(cc, ci, fl, rid, rng)) {
            /* spazio troppo pieno: libera togliendo un pericolo della stanza */
            M.oggetti = M.oggetti.filter(function (o) { return !(o.col === ci && o.piano === fl && (o.cat === 'pericolo' || o.cat === 'trappola')); });
            piazza(cc, ci, fl, rid, rng);
          }
        }
      }
    });

    /* gas e luce al piano terra, in due stanze (anche la stessa se è l'unica) */
    var normaliIdx = [];
    cols.forEach(function (cc, ci) { if (!cc.scale) normaliIdx.push(ci); });
    var ord = rng.shuffle(normaliIdx);
    var gasFuga = rng.chance(0.4);
    (gasFuga ? ['gas'] : ['gas', 'luce']).forEach(function (id, k) {
      var ci = ord[k % ord.length], cc = cols[ci], d = D.ARREDI[id];
      var ox = 0, tentG = 0, buonoG;
      do {
        ox = cc.x + 1.2 * TS + rng.next() * (cc.w - 3.2 * TS);
        buonoG = !M.oggetti.some(function (q) {
          if (q.col !== ci || q.piano !== 0 || q.id === 'ascensore') return false;
          if (q.def.mont === 'soffitto') return false;
          if (!(ox - 8 < q.x + q.w && q.x - 8 < ox + d.w * TS)) return false;
          return q.def.mont ? true : q.h > d.y * TS - 4;
        });
      } while (!buonoG && ++tentG < 60);
      var o = { id: id, def: d, x: ox, w: d.w * TS, h: d.h * TS, piano: 0, col: ci, y0: S(0), caduto: false, cat: 'servizio' };
      M.oggetti.push(o);
    });
    /* ascensore */
    if (ed.ascensore && nP > 1) M.scale.forEach(function (sc) {
      for (var fl = 0; fl < nP; fl++) M.oggetti.push({ id: 'ascensore', def: D.ARREDI.ascensore, x: sc.ascX, w: 1.6 * TS, h: 2.6 * TS, piano: fl, col: sc.col, y0: S(fl), caduto: false, cat: 'ascensore' });
    });

    /* oggetti bassi da scavalcare: solidi */
    M.oggetti.forEach(function (o) {
      if (o.cat === 'ostacolo') M.solidi.push({ x0: o.x, x1: o.x + o.w, y0: o.y0 - o.h, y1: o.y0, t: 'mobile' });
    });

    /* ---------------- punto di partenza ---------------- */
    var colsNorm = cols.map(function (cc, ci) { return ci; }).filter(function (ci) { return !cols[ci].scale; });
    var cs = rng.pick(colsNorm), fs = rng.int(0, nP - 1);
    var csc = cols[cs];
    var startX = csc.x + 1.6 * TS + rng.next() * (csc.w - 3.2 * TS);
    /* non partire dentro un mobile basso */
    M.solidi.forEach(function (sd2) { if (sd2.t === 'mobile' && startX > sd2.x0 - 14 && startX < sd2.x1 + 14 && Math.abs(sd2.y1 - S(fs)) < 2) startX = sd2.x1 + 20; });
    startX = clamp(startX, csc.x + 20, csc.x + csc.w - 20);
    M.start = { x: startX, y: S(fs), piano: fs, col: cs };
    if (scalzo) {
      var oc = { id: 'scarpe', def: D.ARREDI.scarpe, x: clamp(startX + rng.range(-120, 120), csc.x + 30, csc.x + csc.w - 60), w: 0.8 * TS, h: 14, piano: fs, col: cs, y0: S(fs), caduto: false, cat: 'servizio' };
      M.oggetti.push(oc);
    }

    /* ---------------- persone ---------------- */
    var nPers = rng.weighted([[0, 15], [1, 50], [2, 35]]);
    var tipiPers = Object.keys(D.PERSONE);
    var usati = {};
    for (i = 0; i < nPers; i++) {
      var tp = rng.pick(tipiPers), tent2 = 0;
      while ((usati[tp] || (tp === 'bambino' && false)) && tent2++ < 10) tp = rng.pick(tipiPers);
      if (usati[tp]) continue;
      if (tipoId === 'scuola' && (tp === 'anziano' || tp === 'cane')) tp = 'bambino';
      if (usati[tp]) continue;
      if (tipoId === 'negozio' && tp === 'bambino' && usati.bambino) continue;
      usati[tp] = true;
      var pd = D.PERSONE[tp];
      var pf = pd.piano0 ? 0 : rng.int(0, nP - 1);
      var cand = colsNorm.slice();
      var ci2 = rng.pick(cand);
      var cc2 = cols[ci2];
      var pxx = cc2.x + 1.6 * TS + rng.next() * (cc2.w - 3.2 * TS);
      M.persone.push({ tipo: tp, def: pd, x: pxx, y: S(pf), piano: pf, col: ci2, stato: 'attesa', passi: 0 });
    }
    /* (17/12/2026) chi aspetta aiuto non sta dentro un mobile né sul punto di partenza del giocatore:
       si cerca un posto libero della stanza con un generatore separato, così il resto dello scenario non cambia */
    var rngPers = new Rng(mescola(seed, 4242)), LARGH = { ferito: 34, disabilita: 17, cane: 23 };
    M.persone.forEach(function (pe, k) {
      var mezza = LARGH[pe.tipo] || 12;
      /* liv 0: regola piena; liv 1: margini ridotti (stanze piccole e piene di mobili) */
      function libero(xx, ci, fl, liv) {
        var cc = cols[ci], mg = liv ? 0 : 8;
        if (xx - mezza < cc.x + 22 || xx + mezza > cc.x + cc.w - 22) return false;
        if (M.muri.some(function (m) { return Math.abs(xx - m.x) < mezza + (liv ? 18 : 26); })) return false;
        if (M.oggetti.some(function (o) { return o.piano === fl && !o.def.mont && xx + mezza + mg > o.x && xx - mezza - mg < o.x + o.w; })) return false;
        if (fl === M.start.piano && Math.abs(xx - M.start.x) < (liv ? 64 : 96) + mezza) return false;
        for (var j = 0; j < k; j++) { var q = M.persone[j]; if (q.piano === fl && Math.abs(q.x - xx) < (liv ? 50 : 70)) return false; }
        return true;
      }
      if (libero(pe.x, pe.col, pe.piano, 0)) return;
      var colonne = [pe.col].concat(rngPers.shuffle(colsNorm.filter(function (c2) { return c2 !== pe.col; })));
      for (var liv = 0; liv < 2; liv++) {
        for (var a = 0; a < colonne.length; a++) {
          var cc3 = cols[colonne[a]], cand2 = [];
          for (var xx = cc3.x + 22 + mezza; xx <= cc3.x + cc3.w - 22 - mezza; xx += liv ? 2 : 6) if (libero(xx, colonne[a], pe.piano, liv)) cand2.push(xx);
          if (cand2.length) { pe.x = rngPers.pick(cand2); pe.col = colonne[a]; return; }
        }
      }
      /* ultima scelta: un altro piano della stessa colonna o di un'altra (chi è a terra non resta dentro un mobile) */
      for (var fl2 = 0; fl2 < M.nPiani; fl2++) {
        if (fl2 === pe.piano || pe.def.piano0) continue;
        for (var a2 = 0; a2 < colonne.length; a2++) {
          var cc4 = cols[colonne[a2]], cand3 = [];
          if (!cc4.tipi || !cc4.tipi[fl2] || cc4.tipi[fl2] === 'scale') continue;
          for (var x4 = cc4.x + 22 + mezza; x4 <= cc4.x + cc4.w - 22 - mezza; x4 += 2) if (libero(x4, colonne[a2], fl2, 1)) cand3.push(x4);
          if (cand3.length) { pe.x = rngPers.pick(cand3); pe.col = colonne[a2]; pe.piano = fl2; pe.y = S(fl2); return; }
        }
      }
    });

    /* ---------------- strada, segmenti, ostacoli, area ---------------- */
    function segmentiLato(l) {
      var segs = [], d = 0, ultimoAperto = 0, tt;
      var first = rng.int(3, 4); segs.push({ d0: 0, d1: first, tipo: 'edifici' }); d = first;
      while (d < Lw) {
        var tipo = (d - ultimoAperto >= 9) ? 'aperto' : rng.weighted([['edifici', 3], ['alberi', 2], ['lampioni', 2], ['aperto', 2]]);
        var w = tipo === 'edifici' ? rng.int(5, 8) : tipo === 'aperto' ? rng.int(6, 9) : rng.int(4, 6);
        if (tipo === 'aperto') ultimoAperto = d + w;
        segs.push({ d0: d, d1: Math.min(Lw, d + w), tipo: tipo });
        d += w;
      }
      return segs.map(function (sg) {
        var x0 = l < 0 ? XB - sg.d1 * TS : XB + WB + sg.d0 * TS, x1 = l < 0 ? XB - sg.d0 * TS : XB + WB + sg.d1 * TS;
        return { x0: x0, x1: x1, tipo: sg.tipo, caduto: false };
      });
    }
    M.segmenti = segmentiLato(-1).concat(segmentiLato(1));
    var aA0 = lato < 0 ? XB - (dTiles + 7) * TS : XB + WB + dTiles * TS;
    M.area = { x0: aA0, x1: aA0 + 7 * TS, id: area.id, nome: area.nome, indirizzo: area.indirizzo, distM: distM, lato: lato };
    /* il tratto dell'area è sempre uno spazio aperto */
    M.segmenti = M.segmenti.filter(function (sg) { return !(sg.x1 > M.area.x0 && sg.x0 < M.area.x1); });
    M.segmenti.push({ x0: M.area.x0, x1: M.area.x1, tipo: 'aperto', caduto: false, area: true });
    M.segmenti.sort(function (a, b) { return a.x0 - b.x0; });
    var segTipoA = function (xx) { for (var k = 0; k < M.segmenti.length; k++) if (xx >= M.segmenti[k].x0 && xx < M.segmenti[k].x1) return M.segmenti[k]; return null; };
    M.segTipoA = segTipoA;
    [-1, 1].forEach(function (l) {
      var n = rng.int(1, 3), usatiD = [];
      for (var k = 0; k < n; k++) {
        var dd = rng.int(5, Lw - 7), buono = true;
        usatiD.forEach(function (u) { if (Math.abs(u - dd) < 4) buono = false; });
        var xx = l < 0 ? XB - dd * TS : XB + WB + dd * TS;
        if (xx > M.area.x0 - 3 * TS && xx < M.area.x1 + 3 * TS) buono = false;
        if (!buono) continue;
        usatiD.push(dd);
        /* niente cavi elettrici a terra: su una strada a una sola corsia l'unico modo di passare sarebbe scavalcarli, e i fili a terra non si avvicinano (revisione del 16/12/2026) */
        var cavo = false;
        M.ostacoli.push({ tipo: cavo ? 'cavo' : 'macerie', x0: xx, x1: xx + (cavo ? 1 : 2) * TS, y0: G - (cavo ? 12 : 26), y1: G, dentro: false });
      }
    });
    M.ostacoli.forEach(function (o) { if (o.tipo === 'macerie') M.solidi.push({ x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, t: 'macerie' }); });

    /* ---------------- eventi dopo la scossa ---------------- */
    var replica = rng.chance(0.7);
    var macerieInterne = [];
    cols.forEach(function (cc, ci) {
      for (var fl = 0; fl < nP; fl++) {
        if (cc.tipi[fl] === 'scale' || !rng.chance(0.3)) continue;
        var rx = cc.x + 1.8 * TS + rng.next() * (cc.w - 3.6 * TS);
        var vicino = M.oggetti.some(function (o) { return o.cat === 'ostacolo' && o.piano === fl && o.col === ci && rx > o.x - 50 && rx < o.x + o.w + 50; });
        if (vicino) continue;
        macerieInterne.push({ tipo: 'macerie', x0: rx, x1: rx + 1.5 * TS, y0: S(fl) - 24, y1: S(fl), piano: fl, interna: true });
      }
    });

    var firma = [tipoId, fs, cc_tipo(cols[cs], fs), M.area.id, bloccata, replica ? 1 : 0, Object.keys(usati).sort().join('+'), nP, lato].join('|');
    return { seed: seed, firma: firma, M: M, ed: ed, tipoId: tipoId, nPiani: nP, momento: momento, scalzo: scalzo, attivita: attivita, luogoId: luogoId,
      gasFuga: gasFuga, replica: replica, macerieInterne: macerieInterne, bloccata: bloccata, areaInfo: area, distM: distM };
  }
  function cc_tipo(c, f) { return c.tipi[f] || ''; }

  /* sceglie tra tanti scenari quello più diverso dalle ultime partite */
  function sceltaScenario() {
    var recenti = lsGet(LS_REC, []);
    var base = SEME_FISSO !== null ? SEME_FISSO : (Math.random() * 4294967296) >>> 0;
    if (SEME_FISSO !== null) return costruisci(base);
    var migliore = null, migliorePunteggio = 1e9;
    for (var i = 0; i < 24; i++) {
      var sc = costruisci(mescola(base, i + 1));
      var campi = sc.firma.split('|'), peggiore = 0;
      recenti.forEach(function (r, ri) {
        var rc = r.split('|'), uguali = 0;
        for (var k = 0; k < campi.length; k++) if (campi[k] === rc[k]) uguali++;
        var peso = uguali * (1 + (recenti.length - ri) * 0.05);
        if (r === sc.firma) peso += 100;
        if (peso > peggiore) peggiore = peso;
      });
      if (peggiore < migliorePunteggio) { migliorePunteggio = peggiore; migliore = sc; }
      if (peggiore === 0) break;
    }
    recenti.push(migliore.firma);
    lsSet(LS_REC, recenti.slice(-12));
    return migliore;
  }

  
  /* ======================================================================
   * STATO DELLA PARTITA
   * ====================================================================== */
  var G = null;           // partita in corso
  var inp = { sx: false, dx: false, su: false, giu: false, salto: false, azione: false };
  var dirTocco = { x: 0, y: 0 }; // direzioni persistenti in modalità «tocco singolo»
  var canvas, ctx, scala = 1;
  var rafId = 0, ultimoT = 0, acc = 0;

  /* testo del compito per ogni persona; il cane è solo un compito in più, mai una penalità */
  function etichettaPersona(pe) {
    if (pe.tipo === 'ferito') return 'Chiamare il 112 per la persona ferita';
    if (pe.tipo === 'disabilita') return 'Accompagnare con te una persona che usa la carrozzina';
    if (pe.def.animale) return 'Portare con te il cane, se è sicuro farlo (compito in più)';
    return 'Portare con te ' + pe.def.nome;
  }
  /* seme: per «Riprova lo stesso caso» (stesso scenario, risposte in un altro ordine, storico delle partite non toccato) */
  var tentativo = 0;
  function nuovaPartita(seme) {
    var stesso = seme !== undefined && seme !== null;
    tentativo = stesso ? tentativo + 1 : 0;
    var sc = stesso ? costruisci(seme) : sceltaScenario();
    var M = sc.M;
    var punti = {};
    function voce(id, max, testo) { punti[id] = { id: id, max: max, pt: 0, testo: testo, esito: 'no', perche: '', f: null }; }
    voce('riparo', 30, 'Ripararti durante la scossa');
    voce('durante', 10, 'Restare dove sei: niente scale, ascensore o fuga all\'aperto durante la scossa');
    if (sc.scalzo) voce('scarpe', 5, 'Mettere le scarpe prima di uscire');
    voce('gas', 8, 'Chiudere il gas prima di uscire');
    /* con una perdita di gas non si insegna nulla sugli interruttori: il compito luce non c'è */
    if (!sc.gasFuga) voce('luce', 7, 'Staccare la luce dall\'interruttore generale');
    M.persone.forEach(function (pe, i) { voce('p' + i, pe.def.animale ? 0 : 8, etichettaPersona(pe)); if (pe.def.animale) punti['p' + i].esito = 'extra'; });
    if (sc.replica) voce('replica', 10, 'Metterti al sicuro durante la replica');
    voce('area', 20, 'Raggiungere l\'area di attesa');
    voce('telefono', 5, 'Usare il telefono il meno possibile');
    voce('integro', 6, 'Arrivare senza ferite');
    G = {
      sc: sc, M: M, t: 0, fase: 'calma', pausa: false, fine: false, salute: 3, invul: 0, punti: punti,
      p: { x: M.start.x, y: M.start.y, vx: 0, vy: 0, onGround: true, dir: 1, climb: false, coperto: null, piano: M.start.piano, passo: 0, scalaUsata: null },
      trail: [], persone: M.persone,
      tCalma: 0,
      rt: new Rng(mescola(sc.seed, 777)),
      /* numeri casuali solo per la grafica (polvere, tremolio) e per l'ordine delle risposte: non spostano i tempi
         della scossa e della replica, così «Riprova lo stesso caso» è davvero lo stesso caso */
      rtGraf: new Rng(mescola(sc.seed, 31337)), rtRisposte: new Rng(mescola(sc.seed, 991 + tentativo)),
      diario: [], colpi: [], tappe: [], daRivedere: [], decisivo: null, aiutoPasso: false, ultimaDentro: null, aiuti0: aiutiAttivi(), modo0: O.modo,
      ev: null, scossaOra: null, replicaFatta: false, replicaT: 0, 
      fuori: false, hitContatore: 0, cam: { x: 0, y: 0 }, particelle: [], gasChiuso: false, luceChiusa: !!sc.gasFuga, scarpeMesse: !sc.scalzo,
      gasT: 0, durante: true, durOk: true, ferite: 0, notiziaFinale: [], tScossaFine: 0, areaPresa: false, telefonoFatto: false,
      ostacoliInterni: sc.macerieInterne.map(function (o) { return Object.assign({}, o); }),
      bannerT: 0, dirUltima: 1, shakeX: 0, shakeY: 0, statoMsg: ''
    };
    G.tCalma = lento() ? G.rt.range(8, 12) : G.rt.range(4.5, 8);
    G.p.y = M.start.y;
    giocate = lsGet(LS_N, 0) + 1; lsSet(LS_N, giocate);
    inp.sx = inp.dx = inp.su = inp.giu = inp.salto = inp.azione = false; dirTocco.x = dirTocco.y = 0;
    G.trail.push({ x: G.p.x, y: G.p.y });
    var st = D.STANZE[G.M.cols[M.start.col].tipi[M.start.piano]];
    G.ctxIniz = { momento: sc.momento.nome, attivita: sc.attivita, ed: sc.ed.nome, pianoTxt: pianoNome(M.start.piano), stanza: st ? st.nome : '' };
    M.solidiDinamici = G.ostacoliInterni;
    return G;
  }

  function pianoNome(f) { return f === 0 ? 'al piano terra' : 'al ' + f + '° piano'; }
  function pianoNomeNudo(f) { return f === 0 ? 'Piano terra' : f + '° piano'; }

  /* tutti i solidi attuali */
  function solidiTutti() {
    var out = G.M.solidi;
    var din = G.ostacoliInterni;
    var res = out.slice();
    din.forEach(function (o) { res.push({ x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, t: 'macerie' }); });
    return res;
  }

  /* piano (indice) in cui si trova il personaggio, in base ai piedi */
  function pianoDaY(y) { return clamp(Math.round((G.M.G - y) / FH), 0, G.M.nPiani - 1); }

  function dentroEdificio(x) { return x > G.M.XB && x < G.M.XB + G.M.WB; }

  /* ======================================================================
   * MESSAGGI
   * ====================================================================== */
  /* minuti e secondi dall'inizio della partita, per il diario */
  function orario() { var t = Math.floor(G ? G.t : 0); return Math.floor(t / 60) + ':' + (t % 60 < 10 ? '0' : '') + (t % 60); }
  /* diario descrittivo: sempre visibile, senza punti né giudizi; il perché resta per la fine */
  function annota(testo, perche) {
    if (!G) return;
    G.diario.push({ quando: orario(), testo: testo, perche: perche || '' });
    if (G.diario.length > 200) G.diario.shift();
    if (!conAiuto()) mostraDiario();
  }
  function tappa(testo) { if (G) G.tappe.push({ quando: orario(), testo: testo }); }
  function mostraDiario() {
    var ul = $('lista-compiti');
    if (!ul || !G) return;
    while (ul.firstChild) ul.removeChild(ul.firstChild);
    G.diario.slice(-6).forEach(function (d) {
      var li = document.createElement('li'), q = document.createElement('span'), t = document.createElement('span');
      q.className = 'fdt-ora'; q.textContent = d.quando; t.textContent = d.testo;
      li.appendChild(q); li.appendChild(t); ul.appendChild(li);
    });
  }
  function dire(testo, tipo, perche) {
    var el = $('msg');
    while (el.firstChild) el.removeChild(el.firstChild);
    var s = document.createElement('span');
    s.textContent = testo;
    el.appendChild(s);
    /* in «Libera» il perché non si mostra durante la partita: va nel diario e nella schermata di fine */
    if (perche && conAiuto()) { var pp = document.createElement('span'); pp.className = 'fdt-perche'; pp.textContent = 'Perché: ' + perche; el.appendChild(pp); }
    if (!conAiuto() && tipo === 'bene') tipo = 'info';
    el.className = 'fdt-msg ' + (tipo || 'info');
    annota(testo, perche);
  }
  function allarme(t) { $('allarme').textContent = ''; window.setTimeout(function () { $('allarme').textContent = t; }, 30); }
  function banner(testo, cls) {
    var b = $('banner');
    if (!testo) { b.classList.add('hide'); b.textContent = ''; return; }
    b.textContent = testo; b.className = 'fdt-banner ' + (cls || '');
  }

  /* dove e quando, per la schermata di fine */
  function quandoOra() {
    var so = G.scossaOra;
    if (so && so.attiva) return 'Al ' + Math.max(1, Math.ceil(so.t)) + '° secondo della ' + (so.tipo === 'scossa' ? 'scossa' : 'replica');
    if (G.fase === 'calma') return 'Prima della scossa';
    if (G.fase === 'area') return 'All\'area di attesa';
    return 'Dopo la scossa';
  }
  function luogoDi(x, fl) {
    var M = G.M;
    if (!dentroEdificio(x)) return 'In strada';
    var ci = 0;
    M.cols.forEach(function (cc, k) { if (x >= cc.x && x < cc.x + cc.w) ci = k; });
    var tp = M.cols[ci].tipi[fl], st = D.STANZE[tp];
    return pianoNomeNudo(fl) + (st ? ', ' + st.nome : '');
  }
  function doveOra() { return luogoDi(G.p.x, G.p.piano); }

  /* ======================================================================
   * REGOLE DELLA PARTITA
   * ====================================================================== */
  /* un colpo: toglie un cuore. In «Libera» al terzo colpo la partita si ferma; in «Con aiuto» no */
  function colpisci(msg, perche, tipo, f, nome) {
    if (G.invul > 0 || G.fine) return false;
    /* regola di equità: una replica può togliere al massimo un cuore (arriva senza preavviso, anche a chi sta facendo la cosa giusta) */
    var inReplica = G.scossaOra && G.scossaOra.attiva && G.scossaOra.tipo === 'replica';
    if (inReplica && G.scossaOra.colpi >= 1) return false;
    if (inReplica) G.scossaOra.colpi = 1;
    G.salute--; G.invul = 1.3; G.ferite++;
    var c = D.COLPI[tipo || 'generico'] || D.COLPI.generico;
    G.colpi.push({ tipo: tipo || 'generico', quando: quandoOra(), dove: doveOra(), descr: c.descr(nome || ''), fare: c.fare, perche: c.perche || perche || '', f: f || null });
    dire(msg, 'male', c.perche || perche);
    if (G.salute <= 0) {
      if (conAiuto()) { G.salute = 1; dire(msg + ' In «Con aiuto» la partita continua: guarda il perché qui sotto.', 'male', c.perche || perche); }
      else { aggiornaHud(); erroreDecisivo('cuori'); return true; }
    }
    aggiornaHud();
    return true;
  }

  /* errore che in «Libera» ferma la partita (T1 uscire durante la scossa, T2 ascensore, cuori finiti);
     in «Con aiuto» la partita si ferma un momento e ripropone il passo con un aiuto */
  function erroreDecisivo(chiave) {
    if (!G || G.fine) return;
    var dove = chiave === 'fuori' && G.ultimaDentro ? luogoDi(G.ultimaDentro.x, G.ultimaDentro.piano) : doveOra();
    var quando = chiave === 'fuori' && G.scossaOra ? 'Al ' + Math.max(1, Math.ceil(G.scossaOra.t)) + '° secondo della scossa' : quandoOra();
    if (conAiuto() && chiave !== 'cuori') { ripropostaAiuto(chiave); return; }
    G.decisivo = { chiave: chiave, quando: quando, dove: dove };
    annota(D.ESITI[chiave].titolo, D.ESITI[chiave].perche);
    tappa('La partita si ferma');
    fermaPartita();
  }

  /* la scena si ferma con i colori attenuati, il personaggio non si vede più; poi il pannello neutro della fine */
  function fermaPartita() {
    G.fine = true; G.pausa = false;
    window.cancelAnimationFrame(rafId); rafId = 0;
    inp.sx = inp.dx = inp.su = inp.giu = inp.salto = inp.azione = false; dirTocco.x = dirTocco.y = 0;
    G.nascondiGiocatore = true; G.shakeX = G.shakeY = 0;
    disegna();
    canvas.classList.add('fdt-grigio');
    banner('La partita si ferma', 'fermo');
    allarme('La partita si ferma.');
    window.setTimeout(function () { mostraFine('sconfitta'); }, movimentoRidotto() ? 900 : 1800);
  }

  /* «Con aiuto»: spiegazione subito, poi si riprova lo stesso passo, con gli aiuti visivi accesi */
  function ripropostaAiuto(chiave) {
    var e = D.ESITI[chiave], box = $('aiuto-testo');
    G.pausa = true; G.aiutoAperto = chiave;
    inp.sx = inp.dx = inp.su = inp.giu = inp.salto = inp.azione = false; dirTocco.x = dirTocco.y = 0;
    while (box.firstChild) box.removeChild(box.firstChild);
    var fare = chiave === 'fuori' ? riparoPiuVicino(G.ultimaDentro) : e.fare;
    [e.azione, e.perche + ' Fonte: ' + D.FONTI[e.f] + '.', 'Che cosa fare: ' + fare.charAt(0).toLowerCase() + fare.slice(1)].forEach(function (t, k) {
      var pp = document.createElement('p'); pp.textContent = t; if (k === 1) pp.className = 'small'; box.appendChild(pp);
    });
    G.daRivedere.push({ quando: quandoOra(), testo: e.azione + ' (riproposto con aiuto)', fare: fare, perche: e.perche, f: e.f });
    annota(e.azione, e.perche);
    if (chiave === 'fuori') dire(D.MSG.fuoriDurante, 'male', e.perche);
    else if (chiave === 'ascensore') dire(D.MSG.ascensoreDurante, 'male', e.perche);
    $('pannello-aiuto').classList.remove('hide');
    $('btn-aiuto-riprova').focus();
  }
  function chiudiAiuto() {
    if (!G || !G.aiutoAperto) return;
    var p = G.p, chiave = G.aiutoAperto;
    G.aiutoAperto = null; G.aiutoPasso = true;
    if (chiave === 'fuori' && G.ultimaDentro) {
      /* di nuovo dentro, un passo più in là dalla porta, nel punto in cui si era prima di uscire */
      var verso = G.ultimaDentro.x < G.M.XB + G.M.WB / 2 ? 1 : -1;
      p.x = G.ultimaDentro.x + verso * 50; p.y = G.ultimaDentro.y; p.vx = 0; p.vy = 0; p.piano = G.ultimaDentro.piano; p.onGround = true;
      G.fuori = false; G.trail = [{ x: p.x, y: p.y }];
    } else if (chiave === 'ascensore') {
      var asc = G.M.oggetti.filter(function (o) { return o.cat === 'ascensore' && o.piano === p.piano; })[0];
      if (asc) p.x = asc.x - 30;
    }
    $('pannello-aiuto').classList.add('hide');
    G.pausa = false; ultimoT = performance.now(); acc = 0;
    try { $('scena').focus({ preventScroll: true }); } catch (e) { $('scena').focus(); }
    aggiornaHud();
  }

  /* il riparo valido più vicino a un punto (per «Che cosa fare di diverso» dopo T1) */
  function riparoPiuVicino(pt) {
    var M = G.M, best = null, dmin = 1e9;
    if (!pt) return 'Durante la scossa ci si ripara subito e si resta lì fino alla fine.';
    M.oggetti.forEach(function (o) {
      if (o.piano !== pt.piano || o.cat !== 'riparo') return;
      var d = Math.abs(o.x + o.w / 2 - pt.x); if (d < dmin) { dmin = d; best = D.NOME_RIPARO[o.id] || o.def.nome.toLowerCase(); }
    });
    M.muri.forEach(function (m) { if (!m.portante) return; var d = Math.abs(m.x - pt.x); if (d < dmin) { dmin = d; best = D.NOME_RIPARO.porta; } });
    if (!best) return 'Durante la scossa ci si ripara subito e si resta lì fino alla fine.';
    return 'Il riparo più vicino era ' + best + (dmin < 140 ? ', a pochi passi' : ', sullo stesso piano') + ': lì si resta fino alla fine della scossa.';
  }

  function scossaAttiva() { return G.scossaOra && G.scossaOra.attiva; }

  function avviaScossa(tipo) {
    var rt = G.rt, M = G.M, dur, ev = [], k;
    if (tipo === 'scossa') dur = lento() ? rt.range(20, 25) : rt.range(11, 15);
    else dur = lento() ? rt.range(9, 11) : rt.range(5, 6.5);
    G.scossaOra = { tipo: tipo, t: 0, dur: dur, attiva: true, ev: ev, riparoOk: false, generico: false };
    /* chi camminava da solo con «Tocco singolo» si ferma: non esce per sbaglio senza averlo deciso */
    dirTocco.x = 0; dirTocco.y = 0;
    tappa(tipo === 'scossa' ? 'Inizia la scossa' : 'Arriva una replica');
    var tMax = dur * 0.62;
    var p = G.p;
    if (tipo === 'scossa' || dentroEdificio(p.x)) {
      M.oggetti.forEach(function (o) {
        if ((o.cat === 'pericolo' || o.cat === 'trappola') && !o.caduto && (tipo === 'scossa' || rt.chance(0.6))) ev.push({ t: rt.range(1.4, Math.max(2, tMax)), tipo: 'oggetto', o: o, fatto: false });
      });
      M.cols.forEach(function (cc, ci) {
        for (var fl = 0; fl < M.nPiani; fl++) if (cc.tipi[fl] && cc.tipi[fl] !== 'scale') ev.push({ t: rt.range(2, Math.max(2.5, dur * 0.7)), tipo: 'centro', col: ci, piano: fl, fatto: false });
      });
      ev.push({ t: dur * 0.55, tipo: 'generico', fatto: false });
    }
    if (tipo === 'replica') {
      M.segmenti.forEach(function (sg) { if (sg.tipo !== 'aperto') ev.push({ t: rt.range(0.8, 2.6), tipo: 'segmento', sg: sg, fatto: false }); });
    }
    ev.sort(function (a, b) { return a.t - b.t; });
    G.fase = tipo === 'scossa' ? 'scossa' : 'replica';
    if (tipo === 'scossa') { dire(D.MSG.scossa, 'male'); banner('SCOSSA IN CORSO: ripàrati', ''); allarme('Scossa di terremoto! Cerca un riparo e premi Ripàrati.'); }
    else {
      var fuori = !dentroEdificio(p.x);
      dire(fuori ? D.MSG.replicaFuori : D.MSG.replicaDentro, 'male', 'Dopo una scossa possono arrivare repliche (una scossa che arriva dopo la prima), anche forti. Nel gioco si segue la stessa regola della prima scossa: riparo valido al chiuso, spazio aperto lontano da edifici, alberi e lampioni all\'aperto.');
      banner(fuori ? 'REPLICA: vai in uno spazio aperto' : 'REPLICA: ripàrati', 'replica'); allarme('Replica! ' + (fuori ? 'Allontanati da edifici, alberi e lampioni.' : 'Ripàrati.'));
      G.replicaHit = false; G.replicaIn = fuori ? 'fuori' : 'dentro';
    }
    G.shakeMax = 0;
    aggiornaHud();
  }

  function eventoScossa(e) {
    var p = G.p, M = G.M, sc = G.scossaOra, coperto = p.coperto;
    var okRiparo = !!coperto && coperto.valido;
    if (e.tipo === 'oggetto') {
      e.o.caduto = true;
      emettiPolvere((e.o.x + e.o.w / 2), e.o.y0 - e.o.h / 2, 14);
      if (!dentroEdificio(p.x) || pianoDaY(p.y) !== e.o.piano) return;
      var z = zonaOggetto(e.o);
      var sottoQuesto = coperto && coperto.r && coperto.r.o === e.o;
      if (p.x > z.x0 && p.x < z.x1 && sottoQuesto && e.o.cat === 'trappola') colpisci('Il vetro del tavolino si rompe.', e.o.def.why, 'trappola', e.o.def.f);
      else if (p.x > z.x0 && p.x < z.x1 && !okRiparo) colpisci('Ti colpisce: ' + e.o.def.nome.toLowerCase() + '.', e.o.def.why, 'oggetto', e.o.def.f, e.o.def.nome.toLowerCase());
    } else if (e.tipo === 'centro') {
      var cc = M.cols[e.col];
      emettiPolvere(cc.x + cc.w / 2, M.S(e.piano) - CEIL + 10, 10);
      if (pianoDaY(p.y) === e.piano && dentroEdificio(p.x) && p.x > cc.x + cc.w / 2 - 60 && p.x < cc.x + cc.w / 2 + 60 && !okRiparo) colpisci(D.MSG.centro, D.REGOLE[0].d, 'centro', 'INR');
    } else if (e.tipo === 'generico') {
      if (dentroEdificio(p.x) && !okRiparo) colpisci('Senza un riparo ti arrivano addosso oggetti e pezzi di soffitto.', D.REGOLE[0].d, 'generico', 'INR');
    } else if (e.tipo === 'segmento') {
      e.sg.caduto = true;
      emettiPolvere((e.sg.x0 + e.sg.x1) / 2, M.G - 60, 12);
      if (!dentroEdificio(p.x) && p.x > e.sg.x0 && p.x < e.sg.x1) { G.replicaHit = true; colpisci('Ti cade addosso qualcosa: tegole, rami o un lampione.', 'Fuori ci si allontana da edifici, alberi, lampioni e linee elettriche.', 'segmento', 'INR'); }
    }
  }

  function zonaOggetto(o) { var d = o.def; return { x0: o.x - (d.zl || 0) * TS, x1: o.x + o.w + (d.zr || 0) * TS }; }

  function emettiPolvere(x, y, n) {
    for (var i = 0; i < n; i++) G.particelle.push({ x: x + (G.rtGraf.next() - 0.5) * 50, y: y + (G.rtGraf.next() - 0.5) * 20, vy: 40 + G.rtGraf.next() * 60, vx: (G.rtGraf.next() - 0.5) * 30, vita: 0.9 + G.rtGraf.next() * 0.6 });
  }

  function fineScossa() {
    var sc = G.scossaOra; sc.attiva = false;
    var tipo = sc.tipo;
    G.p.coperto = null;
    banner(null);
    if (tipo === 'scossa') {
      var rip = G.punti.riparo;
      if (sc.riparoOk) { rip.pt = rip.max; rip.esito = 'si'; rip.perche = D.ARREDI.tavolo.why; rip.f = 'INR'; }
      else { rip.esito = 'no'; rip.perche = D.REGOLE[0].d; rip.f = 'INR'; }
      var du = G.punti.durante;
      if (G.durOk) { du.pt = du.max; du.esito = 'si'; } else { du.esito = 'no'; }
      du.perche = D.REGOLE[1].d + ' ' + D.REGOLE[2].d; du.f = 'DPC';
      G.fase = 'dopo'; G.tScossaFine = G.t;
      G.tReplica = G.t + (G.sc.replica ? (lento() ? G.rt.range(22, 32) : G.rt.range(14, 24)) : 1e9);
      /* odore di gas */
      if (G.sc.gasFuga) { G.gasAttivo = true; }
      /* macerie visibili dentro */
      dire(conAiuto() ? (G.sc.gasFuga ? D.MSG.scossaFineGas : D.MSG.scossaFine) : D.MSG.scossaFineLibera, 'bene');
      tappa('Fine della scossa');
      allarme('La scossa è finita.');
      banner('Scossa finita', 'ok'); G.bannerT = 2.5;
    } else {
      G.replicaFatta = true;
      var rp = G.punti.replica;
      if (rp) {
        var ok = !G.replicaHit && G.salute > 0 && !G.replicaViolazione && (G.replicaIn === 'fuori' || G.scossaOra.riparoOk || !dentroEdificio(G.p.x));
        if (G.replicaIn === 'dentro' && !G.scossaOra.riparoOk) ok = false;
        rp.pt = ok ? rp.max : 0; rp.esito = ok ? 'si' : 'no';
        rp.perche = G.replicaIn === 'fuori' ? 'Fuori, durante una replica, ci si allontana da edifici, alberi, lampioni e linee elettriche.' : 'Anche con una replica vale la regola della prima scossa: riparo valido e attesa della fine.';
        rp.f = 'INR';
      }
      G.fase = G.fuori ? 'fuori' : 'dopo';
      dire(D.MSG.replicaFine, 'bene'); banner('Replica finita', 'ok'); G.bannerT = 2;
    }
    aggiornaHud();
  }

  /* ---------------------------------------------------------- interazioni */
  function riparoVicino() {
    var p = G.p, M = G.M, fl = p.piano, best = null;
    M.oggetti.forEach(function (o) {
      if (o.piano !== fl) return;
      if (o.cat === 'riparo' || o.cat === 'trappola') {
        if (p.x > o.x - 4 && p.x < o.x + o.w + 4) best = { tipo: 'oggetto', o: o, valido: o.cat === 'riparo', nome: o.def.nome };
      }
    });
    if (best) return best;
    M.muri.forEach(function (m) {
      if (Math.abs(p.x - m.x) < 30 && p.piano === fl) best = { tipo: 'porta', valido: m.portante, nome: m.portante ? 'Vano porta in muro portante' : 'Porta in un tramezzo', m: m };
    });
    return best;
  }

  function interazione() {
    var p = G.p, M = G.M, fl = p.piano;
    if (p.climb) return null;
    if (scossaAttiva()) {
      var asc = M.oggetti.filter(function (o) { return o.cat === 'ascensore' && o.piano === fl && Math.abs(p.x - (o.x + o.w / 2)) < 50; })[0];
      var rv = riparoVicino();
      if (rv) return { tipo: 'ripara', r: rv, label: 'Ripàrati' };
      if (asc) return { tipo: 'ascensore', label: 'Chiama l\'ascensore' };
      return { tipo: 'ripara', r: null, label: 'Ripàrati' };
    }
    var res = null, dmin = 56;
    M.oggetti.forEach(function (o) {
      if (o.piano !== fl) return;
      var c = o.x + o.w / 2, d = Math.abs(p.x - c);
      if (d >= dmin) return;
      if (o.id === 'gas' && !G.gasChiuso) { res = { tipo: 'gas', o: o, label: 'Chiudi il gas' }; dmin = d; }
      else if (o.id === 'luce' && !G.luceChiusa) { res = { tipo: 'luce', o: o, label: 'Stacca la luce' }; dmin = d; }
      else if (o.id === 'scarpe' && !G.scarpeMesse) { res = { tipo: 'scarpe', o: o, label: 'Metti le scarpe' }; dmin = d; }
      else if (o.cat === 'ascensore') { res = { tipo: 'ascensore', o: o, label: 'Chiama l\'ascensore' }; dmin = d; }
    });
    G.persone.forEach(function (pe) {
      if (pe.stato === 'attesa' && pe.piano === fl) {
        var d = Math.abs(p.x - pe.x);
        if (d < 60 && d < dmin + 20) { res = { tipo: 'persona', pe: pe, label: pe.tipo === 'ferito' ? 'Chiama il 112' : 'Controlla' }; dmin = d; }
      }
    });
    if (!res && G.fase !== 'scossa') {
      var e = M.uscite.filter(function (u) { return u.bloccata && Math.abs(p.x - u.x) < 60 && fl === 0; })[0];
      if (e) res = { tipo: 'porta-bloccata', u: e, label: 'Prova ad aprire' };
    }
    if (!res && G.scossaOra && G.scossaOra.attiva) res = { tipo: 'ripara', r: riparoVicino(), label: 'Ripàrati' };
    return res;
  }

  function azioneRichiesta() {
    if (!G || G.fine || G.pausa) return;
    var p = G.p;
    if (p.coperto) { p.coperto = null; dire('Sei uscito dal riparo.', 'info'); aggiornaHud(); return; }
    var it = interazione();
    if (!it) { dire('Qui non c\'è niente da fare.', 'info'); return; }
    dirTocco.x = 0; dirTocco.y = 0;
    switch (it.tipo) {
      case 'ripara':
        if (!scossaAttiva()) { dire('Ora non serve ripararsi.', 'info'); break; }
        var chiaveR = !it.r ? 'nulla' : (it.r.tipo === 'porta' ? 'porta' : it.r.o.id);
        var perR = !it.r ? D.REGOLE[0].d : (it.r.tipo === 'porta' ? (it.r.valido ? 'Il vano di una porta in un muro portante può proteggerti da ciò che cade.' : D.MSG.tramezzo) : it.r.o.def.why);
        if (conAiuto() && (!it.r || !it.r.valido)) {
          /* «Con aiuto»: il riparo non valido viene rifiutato con il perché subito */
          if (!it.r) dire(D.MSG.nonRiparo, 'male', D.REGOLE[0].d);
          else dire(it.r.tipo === 'porta' ? D.MSG.tramezzo : 'Il tavolino è di vetro: non protegge, e il vetro ti ferirebbe. Cerca altrove.', 'male', it.r.tipo === 'porta' ? D.REGOLE[0].d : D.ARREDI.tavolino.why);
          break;
        }
        /* «Libera»: ogni riparo è accettato e il messaggio descrive soltanto; le conseguenze arrivano da sole */
        p.coperto = { valido: !!(it.r && it.r.valido), r: it.r };
        p.vx = 0;
        if (p.coperto.valido) G.scossaOra.riparoOk = true;
        else G.riparoFalso = { quando: quandoOra(), dove: doveOra(), dove2: D.DOVE_RIPARO[chiaveR] || D.DOVE_RIPARO.nulla, perche: perR };
        tappa('Riparo ' + (D.DOVE_RIPARO[chiaveR] || D.DOVE_RIPARO.nulla));
        if (conAiuto()) dire(D.MSG.riparato, 'bene', perR);
        else dire(D.MSG.riparoLibera(D.DOVE_RIPARO[chiaveR] || D.DOVE_RIPARO.nulla), 'info', perR);
        break;
      case 'ascensore':
        if (scossaAttiva()) G.durOk = false;
        erroreDecisivo('ascensore');
        break;
      case 'gas':
        G.gasChiuso = true; G.gasAttivo = false; dire(D.MSG.gas, 'bene', D.REGOLE[3].s);
        var vg = G.punti.gas; vg.pt = vg.max; vg.esito = 'si'; vg.perche = D.REGOLE[3].s; vg.f = 'INR';
        break;
      case 'luce':
        G.luceChiusa = true; dire(D.MSG.luce, 'bene', D.REGOLE[3].s);
        var vl = G.punti.luce; vl.pt = vl.max; vl.esito = 'si'; vl.perche = D.REGOLE[3].s; vl.f = 'INR';
        break;
      case 'scarpe':
        G.scarpeMesse = true; it.o.presa = true; dire(D.MSG.scarpe, 'bene', D.REGOLE[3].s);
        var vs = G.punti.scarpe; if (vs) { vs.pt = vs.max; vs.esito = 'si'; vs.perche = D.REGOLE[3].s; vs.f = 'INR'; }
        break;
      case 'persona':
        var pe = it.pe, idx = G.persone.indexOf(pe);
        if (pe.tipo === 'ferito') {
          sceltaFerito(pe, idx);
        } else {
          pe.stato = 'segue'; G.trail.length = Math.max(G.trail.length, 1);
          dire(pe.def.animale ? D.MSG.personaCane : (pe.tipo === 'disabilita' ? D.MSG.personaCarrozzina : D.MSG.persona(pe.def.nome)), 'bene', pe.def.why);
        }
        break;
      case 'porta-bloccata':
        dire(D.MSG.portaBloccata, 'male'); break;
    }
    aggiornaHud();
  }

  /* ======================================================================
   * AGGIORNAMENTO (passo fisso 1/60 s)
   * ====================================================================== */
  function zonaScala(x, m) {
    var sc = G.M.scale, mm = m === undefined ? 8 : m;
    for (var i = 0; i < sc.length; i++) if (x > sc[i].x0 + mm && x < sc[i].x1 - mm) return sc[i];
    return null;
  }
  function livelloEsatto(y) {
    var M = G.M;
    for (var f = 0; f < M.nPiani; f++) if (Math.abs(y - M.S(f)) < 3) return f;
    return -1;
  }
  function seguaci() { return G.persone.filter(function (pe) { return pe.stato === 'segue'; }); }

  function aggiorna(dt) {
    var M = G.M, p = G.p;
    G.t += dt;
    if (G.invul > 0) G.invul -= dt;
    if (G.bannerT > 0) { G.bannerT -= dt; if (G.bannerT <= 0 && !scossaAttiva()) banner(null); }

    /* fasi temporali */
    if (G.fase === 'calma' && G.t >= G.tCalma) {
      if (G.t >= G.tCalma - 0 && !G.avvisoRumore) { G.avvisoRumore = G.t; dire(D.MSG.rumore, 'male'); }
      if (G.t >= G.tCalma + 1.3) avviaScossa('scossa');
    }
    /* «Senza tempo»: la scossa (e la soglia del gas) avanza solo quando il giocatore si muove, agisce o è al riparo */
    var ix0 = (inp.dx ? 1 : 0) - (inp.sx ? 1 : 0) || dirTocco.x, iy0 = (inp.giu ? 1 : 0) - (inp.su ? 1 : 0) || dirTocco.y;
    G.tempoScorre = O.tempo !== 'fermo' || ix0 !== 0 || iy0 !== 0 || inp.azione || inp.salto || !p.onGround || !!p.coperto;
    if (G.scossaOra && G.scossaOra.attiva && G.tempoScorre) {
      var sc = G.scossaOra; sc.t += dt;
      while (sc.ev.length && sc.ev[0].t <= sc.t && !G.fine) eventoScossa(sc.ev.shift());
      if (sc.t >= sc.dur && !G.fine) fineScossa();
    }
    if (G.fine) return;
    if ((G.fase === 'dopo' || G.fase === 'fuori') && G.sc.replica && !G.replicaFatta && !G.areaPresa) {
      if (G.t >= G.tReplica && !scossaAttiva() && !G.replicaFatta && G.fase !== 'replica') avviaScossa('replica');
    }

    /* intenzioni di movimento */
    var ix = (inp.dx ? 1 : 0) - (inp.sx ? 1 : 0);
    if (ix === 0) ix = dirTocco.x;
    var iy = (inp.giu ? 1 : 0) - (inp.su ? 1 : 0);
    if (iy === 0) iy = dirTocco.y;
    if (p.coperto) { if (ix !== 0 || iy !== 0 || inp.salto) { if (ix !== 0 || inp.salto) { p.coperto = null; dire('Sei uscito dal riparo.', 'info'); } } ix = 0; }
    var vel = PASSO * O.vel;
    if (scossaAttiva() && G.scossaOra.tipo === 'scossa') vel *= 0.75;
    if (p.noScala > 0) p.noScala -= dt;
    var seg = seguaci();
    seg.forEach(function (pe) { vel *= Math.min(1, 0.55 + pe.def.v * 0.45); });
    if (p.coperto) vel = 0;
    if (inp.azione) { inp.azione = false; azioneRichiesta(); if (G.fine || G.pausa) return; }

    var z = zonaScala(p.x);
    /* salto o salita */
    if (inp.salto) {
      inp.salto = false;
      if (z && (p.climb || z)) { if (!p.climb) { dirTocco.y = -1; } }
      else if (p.onGround && !p.climb && !p.coperto) { p.vy = -SALTO; p.onGround = false; }
    }

    /* scale */
    var lev = livelloEsatto(p.y);
    var zBordo = zonaScala(p.x, -5);
    var vaVerso = zBordo && ix !== 0 && ix * ((zBordo.x0 + zBordo.x1) / 2 - p.x) > 0;
    if (!p.climb && p.onGround && lev >= 1 && !(p.noScala > 0) && (z || vaVerso)) {
      var zs = z || zBordo;
      if (!(seguaci().some(function (pe) { return pe.tipo === 'disabilita'; }))) { entraScala(zs); z = zonaScala(p.x); /* 17/12/2026: dal bordo la zona va ricalcolata, altrimenti si cadeva nella tromba delle scale */ }
      else { dire('La carrozzina non può usare le scale: il suo percorso resta al piano terra.', 'info'); p.x = zs.x0 < p.x ? zs.x1 + 14 : zs.x0 - 14; p.noScala = 0.5; }
    } else if (!p.climb && z && p.onGround && lev === 0 && iy < 0) {
      if (seguaci().some(function (pe) { return pe.tipo === 'disabilita'; })) { dire('La carrozzina non può usare le scale: il suo percorso resta al piano terra.', 'info'); dirTocco.y = 0; iy = 0; }
      else entraScala(z);
    }
    if (p.climb) {
      if (!z) { p.climb = false; }
      else {
        var lv = livelloEsatto(p.y);
        if (ix !== 0 && lv >= 0) { p.climb = false; p.y = M.S(lv); p.vy = 0; p.onGround = true; p.dir = ix; p.x = ix < 0 ? z.x0 - 2 : z.x1 + 2; p.noScala = 0.6; }
        else {
          if (p.climbStop && !inp.su && !inp.giu) p.climbStop = false;
          if (p.climbStop) iy = 0;
          var vy = iy * SALITA * O.vel; p.vx = 0;
          var ny = p.y + vy * dt, old = p.y;
          for (var f = 0; f < M.nPiani; f++) {
            var Sf = M.S(f);
            if ((old > Sf && ny <= Sf && vy < 0) || (old < Sf && ny >= Sf && vy > 0)) { ny = Sf; dirTocco.y = 0; p.climbStop = true; }
          }
          ny = clamp(ny, M.S(M.nPiani - 1), M.G);
          p.y = ny;
          p.x = clamp(p.x, z.x0 + 14, z.x1 - 14);
          if (p.y >= M.G - 0.5 && vy > 0) { p.climb = false; p.y = M.G; p.onGround = true; dirTocco.y = 0; }
          p.piano = pianoDaY(p.y);
        }
      }
    }
    if (!p.climb) {
      if (!p.onGround && vel < PASSO * 0.9) vel = PASSO * 0.9;
      p.vx = ix * vel;
      if (ix !== 0) p.dir = ix;
      p.vy += GRAV * dt;
      muovi(p, dt);
      if (p.onGround) p.piano = livelloEsatto(p.y) >= 0 ? livelloEsatto(p.y) : p.piano;
    }

    /* anello della strada: costeggi l'edificio */
    if (p.x < M.sogliaSx && ix < 0 && !dentroEdificio(p.x)) { p.x = M.sogliaDx - 4 * TS; G.trail = [{ x: p.x, y: p.y }]; dire('Giri l\'angolo e costeggi l\'edificio: ora sei dall\'altra parte dell\'isolato.', 'info'); }
    else if (p.x > M.sogliaDx && ix > 0 && !dentroEdificio(p.x)) { p.x = M.sogliaSx + 4 * TS; G.trail = [{ x: p.x, y: p.y }]; dire('Giri l\'angolo e costeggi l\'edificio: ora sei dall\'altra parte dell\'isolato.', 'info'); }

    /* traccia per chi ti segue */
    var ult = G.trail[G.trail.length - 1];
    if (!ult || Math.abs(ult.x - p.x) >= 5 || Math.abs(ult.y - p.y) >= 5) { G.trail.push({ x: p.x, y: p.y }); if (G.trail.length > 900) G.trail.splice(0, 300); }
    seg.forEach(function (pe, k) {
      var idx = G.trail.length - 1 - 9 * (k + 1);
      var tp = G.trail[Math.max(0, idx)];
      pe.x = tp.x; pe.y = tp.y; pe.piano = livelloEsatto(tp.y) >= 0 ? livelloEsatto(tp.y) : pianoDaY(tp.y);
    });

    controlliPosizione(dt);
    if (G.fine || G.pausa) return;

    /* camera */
    var tx = p.x - VW / 2, ty = p.y - VH * 0.62;
    var lo = Math.min(M.G - M.nPiani * FH - 70, M.G + 40 - VH), hi = Math.max(M.G - M.nPiani * FH - 70, M.G + 40 - VH);
    ty = clamp(ty, lo, hi); tx = clamp(tx, -20, M.W - VW + 20);
    G.cam.x += (tx - G.cam.x) * Math.min(1, dt * 7); G.cam.y += (ty - G.cam.y) * Math.min(1, dt * 7);
    G.shakeX = 0; G.shakeY = 0;
    if ((scossaAttiva()) && !movimentoRidotto()) { G.shakeX = (G.rtGraf.next() - 0.5) * 6; G.shakeY = (G.rtGraf.next() - 0.5) * 4; }
    /* particelle */
    for (var i = G.particelle.length - 1; i >= 0; i--) { var pt = G.particelle[i]; pt.vita -= dt; pt.y += pt.vy * dt; pt.x += pt.vx * dt; if (pt.vita <= 0) G.particelle.splice(i, 1); }
    if (Math.floor(G.t * 2) !== G.ultimoDove) { G.ultimoDove = Math.floor(G.t * 2); aggiornaDove(); }
  }

  function entraScala(z) {
    var p = G.p;
    p.climb = true; p.vy = 0; p.vx = 0;
    var lev = livelloEsatto(p.y); if (lev >= 0) p.y = G.M.S(lev);
    p.x = clamp(p.x, z.x0 + 14, z.x1 - 14);
    if (scossaAttiva()) { colpisci(D.MSG.scaleDurante, D.REGOLE[2].d, 'scale', 'VAD'); G.durOk = false; if (G.scossaOra.tipo === 'replica') G.replicaViolazione = true; }
    else if (z.lesa && !z.avvisata) { z.avvisata = true; colpisci(D.MSG.scalaLesa, D.REGOLE[3].s, 'scalaLesa', 'INR'); }
  }

  /* contatti con il mondo: uscite, ostacoli, gas, area */
  function controlliPosizione(dt) {
    var p = G.p, M = G.M;
    var fuori = !dentroEdificio(p.x);
    if (!fuori && p.onGround) G.ultimaDentro = { x: p.x, y: p.y, piano: p.piano };
    if (fuori && !G.fuori) {
      G.fuori = true;
      /* T1: uscire durante la scossa principale (regola di gioco, FONTI.md) */
      if (scossaAttiva() && G.scossaOra.tipo === 'scossa') { G.durOk = false; erroreDecisivo('fuori'); if (G.fine || G.aiutoAperto) return; }
      else if (G.fase === 'dopo' || G.fase === 'replica') { G.fase = G.scossaOra && G.scossaOra.attiva ? 'replica' : 'fuori'; }
      if (!G.scarpeMesse && !G.scalzoAvvisato) { G.scalzoAvvisato = true; colpisci(D.MSG.scalzo, D.REGOLE[3].s, 'scalzo', 'INR'); if (G.fine) return; }
      if (!G.gasChiuso || !G.luceChiusa) { G.fuoriSenzaImpianti = true; }
      if (!G.uscitoUnaVolta) { G.uscitoUnaVolta = true; tappa('Uscita dall\'edificio'); }
      uscitoInfo();
    }
    if (!fuori && G.fuori) {
      G.fuori = false; if (G.fase === 'fuori') G.fase = 'dopo';
      /* T3: il rientro non fa perdere (nessuna fonte lo vieta): messaggio prudente e voce «da rivedere» alla fine */
      if (!G.rientrato && G.fase !== 'calma' && G.fase !== 'scossa') {
        G.rientrato = true;
        dire(D.MSG.rientro, 'info', 'Dopo una scossa possono arrivare repliche, anche forti (INGV).');
        G.daRivedere.push({ quando: quandoOra(), testo: 'Rientro nell\'edificio dopo essere usciti.', fare: 'Una volta fuori si raggiunge uno spazio aperto e poi l\'area di attesa.', perche: 'Dopo una scossa possono arrivare repliche, anche forti.', f: 'INGV' });
      }
    }
    /* odore di gas: oltre circa 8 secondi vicino alla perdita, un cuore (una volta sola; regola di gioco) */
    if (G.gasAttivo && G.fase !== 'calma' && G.fase !== 'scossa') {
      var gas = M.oggetti.filter(function (o) { return o.id === 'gas'; })[0];
      if (gas && pianoDaY(p.y) === gas.piano && Math.abs(p.x - (gas.x + gas.w / 2)) < 110 && dentroEdificio(p.x)) {
        if (G.tempoScorre) G.gasT += dt;
        if (!G.gasAvvisato) { G.gasAvvisato = true; dire(D.MSG.gasOdore, 'male', D.REGOLE[3].s); }
        if (G.gasT > 8 && !G.gasColpito) { G.gasColpito = true; colpisci(D.MSG.gasTroppo, D.COLPI.gas.perche, 'gas', null); if (G.fine) return; }
      } else G.gasT = Math.max(0, G.gasT - dt);
    }
    /* cavi a terra */
    M.ostacoli.forEach(function (o) {
      if (!o.avvisato && Math.abs(p.x - (o.x0 + o.x1) / 2) < 100 && !dentroEdificio(p.x)) { o.avvisato = true; dire(D.MSG.macerie, 'info'); }
    });
    /* area di attesa */
    if (fuori && p.x > M.area.x0 + 20 && p.x < M.area.x1 - 20 && p.onGround && !G.areaPresa) arrivoArea();
  }

  function uscitoInfo() {
    var M = G.M, a = M.area;
    var versoDx = a.lato > 0;
    dire('Sei fuori. L\'area di attesa ' + a.id + ' («' + a.nome + '») è a ' + (versoDx ? 'destra' : 'sinistra') + ', a circa ' + a.distM + ' m in linea d\'aria. Segui il cartello.', 'info', D.FONTI.AREE);
  }

  function arrivoArea() {
    G.areaPresa = true; G.fase = 'area';
    G.p.vx = 0; dirTocco.x = 0; dirTocco.y = 0;
    tappa('Area di attesa raggiunta');
    dire(D.MSG.area, 'bene');
    var va = G.punti.area; va.pt = va.max; va.esito = 'si'; va.perche = D.REGOLE[4].d + ' ' + D.FONTI.AREE; va.f = 'DPC';
    /* persone arrivate con te */
    G.persone.forEach(function (pe, i) {
      if (pe.stato === 'segue') { pe.stato = 'arrivato'; var vp = G.punti['p' + i]; if (pe.def.animale) vp.max = 8; vp.pt = vp.max; vp.esito = 'si'; vp.perche = pe.def.why; vp.f = pe.def.f; }
    });
    /* impianti lasciati aperti */
    if (!G.gasChiuso) { G.punti.gas.esito = 'no'; G.punti.gas.perche = D.REGOLE[3].s; G.punti.gas.f = 'INR'; }
    if (G.punti.luce && !G.luceChiusa) { G.punti.luce.esito = 'no'; G.punti.luce.perche = D.REGOLE[3].s; G.punti.luce.f = 'INR'; }
    if (G.punti.scarpe && !G.scarpeMesse) { G.punti.scarpe.esito = 'no'; G.punti.scarpe.perche = D.REGOLE[3].s; G.punti.scarpe.f = 'INR'; }
    G.persone.forEach(function (pe, i) { var vp = G.punti['p' + i]; if (vp.esito !== 'si') { vp.esito = pe.def.animale ? 'extra' : 'no'; vp.perche = pe.def.why; vp.f = pe.def.f; } });
    if (G.punti.replica && !G.replicaFatta) { G.punti.replica.pt = G.punti.replica.max; G.punti.replica.esito = 'si'; G.punti.replica.perche = 'In questa partita la replica non è arrivata. Nella realtà le repliche sono frequenti dopo una scossa forte, e non si sa quando arriveranno: se ne arriva una, si segue la stessa regola.'; }
    aggiornaHud();
    window.setTimeout(function () { if (G && !G.fine) mostraTelefono(); }, 700);
  }

  /* muove con collisioni */
  function muovi(p, dt) {
    var sol = solidiTutti(), i, s;
    var hw = PW / 2;
    p.x += p.vx * dt;
    for (i = 0; i < sol.length; i++) {
      s = sol[i];
      if (p.x + hw > s.x0 && p.x - hw < s.x1 && p.y > s.y0 && p.y - PH < s.y1) {
        if (p.vx > 0 || (p.vx === 0 && p.x < (s.x0 + s.x1) / 2)) p.x = s.x0 - hw; else p.x = s.x1 + hw;
      }
    }
    p.y += p.vy * dt; p.onGround = false;
    for (i = 0; i < sol.length; i++) {
      s = sol[i];
      if (p.x + hw > s.x0 && p.x - hw < s.x1 && p.y > s.y0 && p.y - PH < s.y1) {
        if (p.vy >= 0) { p.y = s.y0; p.vy = 0; p.onGround = true; }
        else { p.y = s.y1 + PH; p.vy = 0; }
      }
    }
  }

  /* ======================================================================
   * DISEGNO
   * ====================================================================== */
  var COL = { notte: false };
  function R(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
  function linea(x0, y0, x1, y1, c, w) { ctx.strokeStyle = c; ctx.lineWidth = w || 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
  function testo(t, x, y, c, size, al) { ctx.font = '700 ' + (size || 10) + 'px system-ui, sans-serif'; ctx.fillStyle = c; ctx.textAlign = al || 'left'; ctx.fillText(t, x, y); }
  /* 17/12/2026: nessuna scritta esce dalla parte di scena che si vede. x0 e y0 sono l'angolo in alto a sinistra
     del riquadro in coordinate del mondo; si spostano dentro la vista con un margine di 8 px */
  var rettiScritte = [], margini = { alto: 8, basso: 8 }, ctxScena = null;
  /* la striscia in alto (avviso della scossa) e la didascalia in basso coprono il bordo della scena: le scritte ne stanno fuori */
  function calcolaMargini() {
    var k = canvas && canvas.clientHeight ? VH / canvas.clientHeight : 1, bn = $('banner'), cr = document.querySelector('.fdt-did-scena');
    margini.alto = Math.max(8, bn && bn.offsetHeight ? Math.ceil(bn.offsetHeight * k) + 4 : 0, scossaAttiva() ? 30 : 0);
    margini.basso = Math.max(8, cr && cr.offsetHeight ? Math.ceil((cr.offsetHeight + 4) * k) + 4 : 0);
  }
  function dentroVista(x0, y0, w, h) {
    var vx = -(G.offX || 0), vy = -(G.offY || 0), m = 8;
    if (ctx !== ctxScena) return { dx: 0, dy: 0 };   /* disegno su una tela preparata: la posizione si sistema dal vivo */
    /* una scritta tutta fuori dalla vista (per esempio di un altro piano) resta dov'è: non si vede */
    if (x0 + w <= vx || x0 >= vx + VW || y0 + h <= vy || y0 >= vy + VH) return { dx: 0, dy: 0 };
    var nx = Math.max(vx + m, Math.min(x0, vx + VW - m - w)), ny = Math.max(vy + margini.alto, Math.min(y0, vy + VH - margini.basso - h));
    return { dx: nx - x0, dy: ny - y0 };
  }
  function segnaScritta(t, x0, y0, w, h) {
    if (ctx !== ctxScena) return;
    var vx = -(G.offX || 0), vy = -(G.offY || 0);
    if (x0 + w <= vx || x0 >= vx + VW || y0 + h <= vy || y0 >= vy + VH) return;
    rettiScritte.push({ t: t, x0: x0 + (G.offX || 0), y0: y0 + (G.offY || 0), x1: x0 + w + (G.offX || 0), y1: y0 + h + (G.offY || 0) });
  }
  function etichetta(t, x, y, occupate) {
    ctx.font = '700 10px system-ui, sans-serif';
    var w = ctx.measureText(t).width + 8, i, sp = dentroVista(x - w / 2, y - 12, w, 15);
    x += sp.dx; y += sp.dy;
    /* etichette vicine: si impilano verso l'alto invece di coprirsi */
    if (occupate) {
      for (i = 0; i < occupate.length; i++) {
        var q = occupate[i];
        if (x - w / 2 < q.x1 && x + w / 2 > q.x0 && y - 12 < q.y1 && y + 3 > q.y0) { y = q.y0 - 5; i = -1; }
      }
      occupate.push({ x0: x - w / 2, x1: x + w / 2, y0: y - 12, y1: y + 3 });
    }
    sp = dentroVista(x - w / 2, y - 12, w, 15); x += sp.dx; y += sp.dy;
    segnaScritta(t, x - w / 2, y - 12, w, 15);
    ctx.fillStyle = 'rgba(0,31,63,.88)'; ctx.fillRect(x - w / 2, y - 12, w, 15);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(t, x, y);
  }
  /* cartello sopra le porte: testo bianco su fondo pieno, leggibile anche sul muro scuro
     (verde come i cartelli di uscita, rosso per la porta incastrata) */
  function targa(t, x, y, fondo) {
    ctx.font = '700 9px system-ui, sans-serif';
    var w = ctx.measureText(t).width + 8, sp = dentroVista(x - w / 2, y - 10, w, 13);
    x += sp.dx; y += sp.dy; segnaScritta(t, x - w / 2, y - 10, w, 13);
    ctx.fillStyle = fondo; ctx.fillRect(x - w / 2, y - 10, w, 13);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(t, x, y);
  }
  /* metri dall'area di attesa a un punto della strada, con la stessa scala per cartelli e testo:
     dalla porta del palazzo al centro dell'area ci sono distM metri (17/12/2026: prima il cartello
     e la riga sotto il gioco usavano scale diverse e davano due numeri) */
  function xCartello(l) { var M = G.M; return l < 0 ? M.XB - 110 : M.XB + M.WB + 110; }
  /* (17/12/2026, seconda correzione) il cartello davanti all'uscita dalla parte dell'area mostra proprio distM,
     lo stesso numero della riga «Sei fuori…»: la scala parte dal cartello, non dalla porta */
  function metriAllArea(x) {
    var M = G.M, a = M.area, mx = (a.x0 + a.x1) / 2, rif = xCartello(a.lato);
    return Math.max(10, Math.round(Math.abs(x - mx) / Math.abs(rif - mx) * a.distM / 10) * 10);
  }
  /* divide il testo del cartello in righe larghe al massimo «max» px (carattere 9 px, o 8 se una parola non ci sta) */
  function righeCartello(t, max) {
    var size = 9, parole = t.split(' '), i, righe, cur;
    for (; size >= 8; size--) {
      ctx.font = '700 ' + size + 'px system-ui, sans-serif';
      righe = []; cur = '';
      for (i = 0; i < parole.length; i++) {
        var prova = cur ? cur + ' ' + parole[i] : parole[i];
        if (ctx.measureText(prova).width <= max || !cur) cur = prova; else { righe.push(cur); cur = parole[i]; }
      }
      if (cur) righe.push(cur);
      if (righe.every(function (r) { return ctx.measureText(r).width <= max; })) break;
    }
    return { l: righe, size: Math.max(8, size) };
  }
  function tratteggio(x, y, w, h, c) { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.strokeRect(x, y, w, h); ctx.restore(); }

  /* ---- grafica (17/12/2026): solo presentazione, non cambia forme, collisioni né logica ---- */
  /* sfondo dipinto lontano (colline, luogo immaginario); se l'immagine non arriva resta il cielo a gradiente */
  var imgColline = new Image(), collineOk = false;
  imgColline.onload = function () { collineOk = true; if (G && ctx) render(); };
  imgColline.src = '/giochi/ragazzi/fuga-dal-terremoto/img/colline.jpg';
  /* trama leggera dell'asfalto, generata una volta con un generatore fisso (non usa i numeri casuali della partita) */
  var trama = null;
  function tramaAsfalto(notte) {
    if (trama && trama.notte === notte) return trama.p;
    var c = document.createElement('canvas'); c.width = 64; c.height = 64;
    var x = c.getContext('2d'), sem = 12345;
    x.fillStyle = notte ? '#2f3944' : '#59636f'; x.fillRect(0, 0, 64, 64);
    for (var i = 0; i < 170; i++) {
      sem = (sem * 1103515245 + 12345) & 0x7fffffff; var px = sem % 64;
      sem = (sem * 1103515245 + 12345) & 0x7fffffff; var py = sem % 64;
      x.fillStyle = (i % 3 === 0) ? (notte ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.10)') : 'rgba(0,0,0,.12)';
      x.fillRect(px, py, 1 + (i % 2), 1);
    }
    trama = { notte: notte, p: ctx.createPattern(c, 'repeat') };
    return trama.p;
  }
  function ombra(x, y, rx, ry, a) {
    ctx.fillStyle = 'rgba(10,20,35,' + (a || 0.22) + ')';
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 6.2832); ctx.fill();
  }
  function grad(x0, y0, x1, y1, c0, c1) { var g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; }
  /* scritta breve sulla scena con un fondo chiaro pieno sotto, così resta leggibile anche sopra lo sfondo dipinto */
  function testoF(t, x, y, c, size) {
    ctx.font = '700 ' + (size || 10) + 'px system-ui, sans-serif';
    var w = ctx.measureText(t).width + 8, h = (size || 10) + 4, sp = dentroVista(x - w / 2, y - h + 3, w, h);
    x += sp.dx; y += sp.dy; segnaScritta(t, x - w / 2, y - h + 3, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.94)'; ctx.fillRect(x - w / 2, y - h + 3, w, h);
    ctx.fillStyle = c; ctx.textAlign = 'center'; ctx.fillText(t, x, y);
  }
  /* cielo e colline lontane: si muovono a 0,15 della camera; di notte un velo blu e qualche stella */
  function disegnaCielo(notte, gy) {
    ctx.fillStyle = grad(0, 0, 0, VH, notte ? '#0a1630' : '#94c3ea', notte ? '#1c2e4c' : '#cfe3f4');
    ctx.fillRect(0, 0, VW, VH);
    if (collineOk) {
      var hd = VH * 1.25, wd = hd * imgColline.width / imgColline.height;
      var corsa = Math.max(0, (G.M.W - VW + 40) * 0.15);
      if (wd < VW + corsa) { wd = VW + corsa; hd = wd * imgColline.height / imgColline.width; }
      var orizz = 236 + (gy - 236) * 0.3;
      ctx.drawImage(imgColline, -(G.cam.x + 20) * 0.15, orizz - hd * 0.64, wd, hd);
    }
    if (notte) {
      ctx.fillStyle = 'rgba(8,20,50,.68)'; ctx.fillRect(0, 0, VW, VH);
      ctx.fillStyle = 'rgba(255,255,240,.8)';
      for (var i = 0; i < 26; i++) { var h = mescola(i, 99); ctx.fillRect((h % 997) / 997 * VW, ((h >> 10) % 400) / 400 * VH * 0.4, 1.4, 1.4); }
    }
  }
  /* quinta intermedia: sagome di case, pini e cipressi più scure, a 0,4 della camera */
  function disegnaQuinta(notte, gy) {
    var base = 236 + (gy - 236) * 0.55 - 40, off = G.cam.x * 0.4, passo = 64;
    var cCasa = notte ? '#16253d' : '#7891a2', cTetto = notte ? '#101b2e' : '#647d8f', cPino = notte ? '#0e1a2a' : '#56705f';
    ctx.fillStyle = cTetto; ctx.fillRect(0, base - 3, VW, VH - base + 4);
    for (var i = Math.floor((off - 140) / passo); i <= Math.ceil((off + VW + 60) / passo); i++) {
      var h = mescola(i + 1000, 77), x = i * passo - off + (h % 18), tipo = (h >> 3) % 10;
      if (tipo < 6) {
        var w = 44 + (h >> 5) % 34, hh = 40 + (h >> 11) % 46, colmo = 10 + (h >> 16) % 8;
        R(x, base - hh, w, hh, cCasa);
        ctx.fillStyle = cTetto; ctx.beginPath(); ctx.moveTo(x - 4, base - hh + 1); ctx.lineTo(x + w / 2, base - hh - colmo); ctx.lineTo(x + w + 4, base - hh + 1); ctx.closePath(); ctx.fill();
        var k = 0;
        for (var fy = base - hh + 7; fy < base - 9; fy += 13) for (var fx = x + 6; fx < x + w - 9; fx += 12) {
          k++;
          if (notte) { if (mescola(i * 37 + k, 5) % 3 === 0) R(fx, fy, 5, 6, '#ffcf73'); }
          else R(fx, fy, 5, 6, 'rgba(35,55,75,.35)');
        }
      } else if (tipo < 9) {
        var tH = 60 + (h >> 7) % 30;
        R(x + 19, base - tH, 4, tH, cPino);
        ctx.fillStyle = cPino; ctx.beginPath(); ctx.ellipse(x + 21, base - tH - 3, 25, 9, 0, 0, 6.2832); ctx.fill();
        ctx.beginPath(); ctx.ellipse(x + 10, base - tH + 5, 13, 6, 0, 0, 6.2832); ctx.fill();
      } else {
        ctx.fillStyle = cPino; ctx.beginPath(); ctx.ellipse(x + 10, base - 40, 7, 42, 0, 0, 6.2832); ctx.fill();
      }
    }
  }
  /* polvere che scende dai soffitti durante la scossa: decorativa, generatore proprio, spenta con il movimento ridotto */
  var polvereDeco = [], tPolvere = 0;
  function aggiornaPolvere() {
    var ora = (window.performance && performance.now) ? performance.now() : Date.now(), dt = tPolvere ? Math.min(0.1, (ora - tPolvere) / 1000) : 0;
    tPolvere = ora;
    var attiva = G && !G.pausa && !G.fine && scossaAttiva() && !movimentoRidotto();
    if (attiva && polvereDeco.length < 45 && Math.random() < 0.7) {
      for (var n = 0; n < 1; n++) {
        var f = Math.floor(Math.random() * G.M.nPiani);
        var qx = G.cam.x + Math.random() * VW;
        if (dentroEdificio(qx)) polvereDeco.push({ x: qx, y: G.M.S(f) - CEIL + 2, vy: 30 + Math.random() * 50, v: 1.2 + Math.random(), r: 0.8 + Math.random() * 1.6 });
      }
    }
    for (var i = polvereDeco.length - 1; i >= 0; i--) {
      var q = polvereDeco[i]; q.v -= dt; q.y += q.vy * dt; q.x += Math.sin(q.y * 0.08) * 0.3;
      if (q.v <= 0 || !attiva && q.v > 0.6) polvereDeco.splice(i, 1);
    }
  }

  function disegna() {
    if (!G || !ctx) return;
    var M = G.M, notte = G.sc.momento.notte;
    ctx.setTransform(scala, 0, 0, scala, 0, 0);
    var gy = M.G - G.cam.y;
    disegnaCielo(notte, gy);
    disegnaQuinta(notte, gy);
    aggiornaPolvere();
    ctx.save();
    G.offX = Math.round(-G.cam.x + G.shakeX); G.offY = Math.round(-G.cam.y + G.shakeY); rettiScritte = []; calcolaMargini();
    ctx.translate(G.offX, G.offY);
    disegnaStrada(notte);
    disegnaEdificio(notte);
    disegnaOggetti();
    disegnaOstacoli();
    disegnaPersone();
    if (!G.nascondiGiocatore) disegnaGiocatore();
    etichetteDopo.forEach(function (n) { etichetta(n.t, n.x, n.y, occupateScena); });
    disegnaTarghePiani();
    ctx.fillStyle = notte ? 'rgba(201,210,220,.85)' : 'rgba(120,112,100,.85)';
    G.particelle.forEach(function (pt) { ctx.beginPath(); ctx.arc(pt.x + 1.5, pt.y + 1.5, 2, 0, 6.2832); ctx.fill(); });
    ctx.fillStyle = notte ? 'rgba(220,225,232,.40)' : 'rgba(140,128,110,.40)';
    polvereDeco.forEach(function (q) { ctx.fillRect(q.x, q.y - q.r * 3, q.r, q.r * 3); });
    ctx.restore();
    /* vignettatura leggera ai bordi */
    var vg = ctx.createRadialGradient(VW / 2, VH * 0.55, VH * 0.45, VW / 2, VH * 0.55, VW * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, notte ? 'rgba(0,8,20,.42)' : 'rgba(10,25,45,.22)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, VW, VH);
    if (notte) { ctx.fillStyle = 'rgba(8,16,30,.18)'; ctx.fillRect(0, 0, VW, VH); }
  }

  /* alberi, lampioni, palazzi vicini, auto e panchine di un tratto di strada: preparati una volta su una tela fuori schermo */
  function segmentoPronto(sg, notte, g, mid) {
    var bx = sg.x0 - 50, by = g - 154 + DY * 2.6 - 8, bw = sg.x1 - sg.x0 + 100 + DX * 2.6, bh = g + 52 - by;
    var chiave = scala + '|' + (sg.caduto ? 1 : 0) + '|' + notte;
    if (!sg.tela || sg.tela.k !== chiave) {
      var c = document.createElement('canvas'); c.width = Math.ceil(bw * scala); c.height = Math.ceil(bh * scala);
      var vecchio = ctx; ctx = c.getContext('2d'); ctx.setTransform(scala, 0, 0, scala, -bx * scala, -by * scala);
      decoSegmento(sg, notte, g, mid);
      ctx = vecchio;
      sg.tela = { k: chiave, c: c };
    }
    blit(sg.tela.c, bx, by, bw, bh);
  }
  function decoSegmento(sg, notte, g, mid) {
    var k;
    if (sg.tipo === 'edifici') {
      palazzoVicino(sg, notte, g);
      /* auto parcheggiate davanti, scelte in modo fisso dal punto della strada */
      var colori = ['#b4232f', '#3d6fa8', '#d8d4cc', '#4d5a66', '#2f7a55'];
      for (k = sg.x0 + 24; k < sg.x1 - 72; k += 120) {
        var hs = mescola(k | 0, 11);
        if (k === sg.x0 + 24 || hs % 4 !== 0) auto(k + (hs % 20), g, colori[hs % colori.length]);
      }
    } else if (sg.tipo === 'alberi') {
      var nA = Math.max(1, Math.floor((sg.x1 - sg.x0) / 110));
      for (k = 0; k < nA; k++) albero(sg.x0 + (k + 0.5) * (sg.x1 - sg.x0) / nA, g, notte, sg.caduto);
    } else if (sg.tipo === 'lampioni') {
      var xs = [sg.x0 + 30, sg.x1 - 30];
      ctx.strokeStyle = '#26303a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(xs[0], g - 108); ctx.quadraticCurveTo((xs[0] + xs[1]) / 2, g - 90, xs[1], g - 108); ctx.stroke();
      xs.forEach(function (px) { lampione(px, g, notte); });
      if (sg.caduto) { ctx.strokeStyle = '#111'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xs[0] + 6, g - 4); ctx.quadraticCurveTo(mid, g - 14, xs[1] - 6, g - 4); ctx.stroke(); }
    } else if (sg.tipo === 'aperto') {
      for (k = sg.x0 + 12; k < sg.x1 - 30; k += 52) R(k, g + 20, 28, 3, notte ? '#8d98a5' : '#e9edf1');
      if (!sg.area) {
        /* panchina con seduta e schienale in volume */
        ombra(mid, g - 1, 30, 3, 0.25);
        cilindro(mid - 24, g - 15, 4, 15, '#4a3420'); cilindro(mid + 20, g - 15, 4, 15, '#4a3420');
        cubo(mid - 26, g - 34, 52, 4, 0.2, '#7a5536');
        cubo(mid - 26, g - 20, 52, 5, 0.9, '#6a4a2c');
      }
    }
  }

  function disegnaStrada(notte) {
    var M = G.M, g = M.G;
    /* marciapiede con cordolo e asfalto con trama leggera */
    R(-1000, g, M.W + 2000, 12, notte ? '#6b7683' : '#aab4bf');
    R(-1000, g, M.W + 2000, 2, notte ? '#8793a0' : '#c9d1da');
    R(-1000, g + 10, M.W + 2000, 2, notte ? '#4c5562' : '#7f8a96');
    ctx.fillStyle = tramaAsfalto(notte); ctx.fillRect(-1000, g + 12, M.W + 2000, 600);
    ctx.fillStyle = grad(0, g + 12, 0, g + 30, 'rgba(0,0,0,.28)', 'rgba(0,0,0,0)'); ctx.fillRect(-1000, g + 12, M.W + 2000, 18);
    for (var x = -200; x < M.W + 200; x += 80) R(x, g + 34, 40, 3, notte ? '#8d98a5' : '#e9edf1');
    M.segmenti.forEach(function (sg) {
      if (sg.x1 < G.cam.x - 60 || sg.x0 > G.cam.x + VW + 60) return;
      var mid = (sg.x0 + sg.x1) / 2, k;
      segmentoPronto(sg, notte, g, mid);
      if (sg.area) {
        /* prato dell'area con la sua profondità */
        poli([sg.x0, g, sg.x0 + DX, g + DY, sg.x1 + DX, g + DY, sg.x1, g], '#3fae6c');
        R(sg.x0, g - 4, sg.x1 - sg.x0, 4, '#2f9d5f');
        for (k = sg.x0 + 6; k < sg.x1 - 6; k += 16) linea(k, g - 4, k + 8, g - 14, '#2f9d5f', 2);
        /* nome dell'area intero: va a capo, e solo se serve il carattere scende fino a 8 px */
        var righe = righeCartello(M.area.id + ' · ' + M.area.nome, 98), hC = 26 + righe.l.length * (righe.size + 3), yC = g - 110 - hC;
        /* il cartello intero (tabella e pali) resta dentro la vista finché se ne vede una parte (17/12/2026) */
        var spC = dentroVista(mid - 56, yC - 6, 112 + 10, hC + 6); mid += spC.dx; yC += spC.dy;
        segnaScritta('cartello area', mid - 56, yC - 6, 122, hC + 6);
        cartello(mid, yC, 112, hC, g, true);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.strokeRect(mid - 53, yC + 3, 106, hC - 6);
        testo('AREA DI ATTESA', mid, yC + 17, '#fff', 11, 'center');
        righe.l.forEach(function (r, ri) { testo(r, mid, yC + 30 + ri * (righe.size + 3), '#fff', righe.size, 'center'); });
      }
      if ((aiutiAttivi() || G.fase === 'replica') && sg.tipo === 'aperto' && !sg.area && G.fase !== 'calma') {
        tratteggio(sg.x0 + 4, g - 64, sg.x1 - sg.x0 - 8, 64, '#2f9d5f'); testoF('spazio aperto', mid, g - 70, '#14633b', 10);
      }
      if (aiutiAttivi() && (sg.tipo !== 'aperto') && (G.fase === 'replica' || (G.scossaOra && G.scossaOra.tipo === 'replica' && G.scossaOra.attiva))) {
        tratteggio(sg.x0 + 2, g - 150, sg.x1 - sg.x0 - 4, 150, '#b4232f');
      }
    });
    /* segnali di direzione vicino alle uscite */
    [-1, 1].forEach(function (l) {
      var px = xCartello(l), versoArea = M.area.lato === l, spD = dentroVista(px - 40, g - 114, 90, 34);
      px += spD.dx; segnaScritta('cartello direzione', px - 40, g - 114 + spD.dy, 90, 34);
      cartello(px, g - 108 + spD.dy, 80, 28, g, false);
      var punta = versoArea ? (l < 0 ? '←' : '→') : (l < 0 ? '→' : '←');
      testo('AREA DI ATTESA', px, g - 96 + spD.dy, '#fff', 8, 'center');
      /* dalla parte dell'area il numero è distM (uguale al testo); dall'altra parte si gira attorno all'isolato */
      if (versoArea) testo(punta + '  ' + M.area.distM + ' m', px, g - 85 + spD.dy, '#fff', 10, 'center');
      else testo(punta + '  giro dell\'isolato', px, g - 85 + spD.dy, '#fff', 8, 'center');
    });
  }

  /* ======================================================================
   * DISEGNO IN 3D (17/12/2026): vista a spaccato con profondità obliqua, luce fissa da sinistra in alto.
   * Solo presentazione: forme di collisione, piattaforme e logica restano quelle di prima.
   * ====================================================================== */
  var DX = 12, DY = -9;          /* profondità di una stanza sullo schermo: in alto a destra */
  var memoTinta = {};
  function tinta(hex, f) {
    var k = hex + f; if (memoTinta[k]) return memoTinta[k];
    var r, g, b;
    if (hex.charAt(0) === '#') { var n = parseInt(hex.slice(1), 16); r = n >> 16; g = (n >> 8) & 255; b = n & 255; }
    else { var m = hex.match(/\d+/g); r = +m[0]; g = +m[1]; b = +m[2]; }   /* accetta anche un colore già schiarito o scurito */
    if (f >= 0) { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; } else { r *= 1 + f; g *= 1 + f; b *= 1 + f; }
    return (memoTinta[k] = 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')');
  }
  function poli(pts, fill) {
    ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
    ctx.closePath(); ctx.fill();
  }
  /* parallelepipedo: faccia davanti (x, y, w, h), profondità k (1 = profondità della stanza), faccia sopra in luce, fianco destro in ombra */
  function cubo(x, y, w, h, k, col) {
    var dx = DX * k, dy = DY * k;
    poli([x, y, x + dx, y + dy, x + w + dx, y + dy, x + w, y], tinta(col, 0.3));
    poli([x + w, y, x + w + dx, y + dy, x + w + dx, y + h + dy, x + w, y + h], tinta(col, -0.34));
    ctx.fillStyle = grad(x, y, x + w * 0.9, y + h, tinta(col, 0.1), tinta(col, -0.14)); ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.32)'; ctx.fillRect(x, y, w, 1); ctx.fillRect(x, y, 1, h);
  }
  /* cilindro verticale (pali, tronchi, gambe dei mobili) */
  function cilindro(x, y, w, h, col) {
    ctx.fillStyle = grad(x, 0, x + w, 0, tinta(col, 0.35), tinta(col, -0.35)); ctx.fillRect(x, y, w, h);
  }
  /* capsula: arti arrotondati con il bordo in luce verso sinistra */
  function capsula(x1, y1, x2, y2, r, col) {
    ctx.lineCap = 'round';
    ctx.strokeStyle = tinta(col, -0.18); ctx.lineWidth = r * 2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.strokeStyle = tinta(col, 0.12); ctx.lineWidth = r * 1.2; ctx.beginPath(); ctx.moveTo(x1 - r * 0.3, y1 - r * 0.15); ctx.lineTo(x2 - r * 0.3, y2 - r * 0.15); ctx.stroke();
    ctx.lineCap = 'butt';
  }
  function sfera(x, y, r, col) {
    var g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.15, x, y, r);
    g.addColorStop(0, tinta(col, 0.35)); g.addColorStop(0.7, col); g.addColorStop(1, tinta(col, -0.3));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
  }
  /* mano: guanto chiuso con il pollice distinto (a questa scala le dita non si leggerebbero) */
  function mano(x, y, dir, pelle) {
    ctx.fillStyle = tinta(pelle, -0.45); ctx.beginPath(); ctx.ellipse(x, y, 2.6, 2.9, 0, 0, 6.2832); ctx.fill();
    sfera(x, y, 2.3, pelle);
    /* pollice: piccola capsula in avanti, separata dal palmo da un filo scuro */
    ctx.lineCap = 'round';
    ctx.strokeStyle = tinta(pelle, -0.45); ctx.lineWidth = 2.1; ctx.beginPath(); ctx.moveTo(x + dir * 1.2, y - 0.6); ctx.lineTo(x + dir * 3.1, y - 2.2); ctx.stroke();
    ctx.strokeStyle = tinta(pelle, 0.08); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x + dir * 1.3, y - 0.7); ctx.lineTo(x + dir * 3.1, y - 2.2); ctx.stroke();
    ctx.lineCap = 'butt';
  }

  var PELLE = '#e9b98f';
  /* figura umana in piedi o seduta, in unità del gioco: piedi in (0,0), altezza 50 (si scala con s), vista di tre quarti
   * o.passo: oscillazione della camminata (braccia in opposizione alle gambe); o.peso: -1/1 peso su una gamba, anche e spalle inclinate al contrario;
   * o.braccia: 'lungo' (gomito appena piegato), 'petto', 'viso' (spavento), 'bastone' (appoggiato con due mani), 'chiama' (saluta), 'tesa' (mano tesa) */
  function figura(x, y, o) {
    var s = o.s || 1, dir = o.dir || 1, sw = o.passo || 0, cur = o.curvo || 0, peso = o.peso || 0, br = o.braccia || 'lungo';
    var giacca = o.giacca, pant = o.pant || '#2f3b4c', pelle = o.pelle || PELLE, cap = o.capelli || '#3a2a1c';
    var resp = o.respiro || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    var hx = peso * 1.2;                                   /* l'anca va sopra la gamba che regge il peso */
    var anca = -21, spalla = -35 + cur + resp, collo = -38 + cur + resp, testa = -44.5 + cur * 1.2 + resp, tx = hx * 0.4 + dir * cur * 0.6;
    var inclS = -peso * 0.9;                               /* spalle inclinate al contrario delle anche */
    var piega = Math.abs(sw) * 0.35;                       /* il ginocchio si piega quando la gamba passa */
    function gamba(px, ox, col, scarpa, appoggio) {
      var avanti = ox * dir > 0, alza = avanti ? Math.abs(ox) * 0.3 : 0;   /* il piede che va avanti si stacca appena da terra */
      var kx = px + ox * 0.75 + dir * (appoggio ? 0.3 : 1.4 + piega), fx = px + ox * 1.15 + (appoggio ? 0 : dir * 0.6);
      capsula(hx + px * 0.9, anca, kx, anca + 10, 3.2, col); capsula(kx, anca + 10, fx, -2.5 - alza, 2.7, col);
      cubo(fx - (dir < 0 ? 5 : 1), -3 - alza, 6, 3, 0.2, scarpa);
    }
    function braccio(lato, col, pel) {
      var sx = tx + lato * (dir * 2 + 4), sy = spalla + 1.5 + lato * inclS, e, h, sgn = lato > 0 ? 1 : -1;
      var osc = sgn * sw;                                  /* il braccio vicino va avanti quando la gamba vicina va indietro */
      if (br === 'viso') { e = [sx + dir * 4, sy + 7]; h = [tx + dir * (lato > 0 ? 6 : 3.5), testa + 6.5]; }
      else if (br === 'bastone') { e = [sx + dir * 4, sy + 8]; h = [tx + dir * 9.5, sy + 12.5]; }
      else if (br === 'petto' && lato > 0) { e = [sx + dir * 3, sy + 9]; h = [tx + dir * 2.5, sy + 4]; }
      else if (br === 'chiama' && lato > 0) { e = [sx + dir * 3, sy - 6]; h = [sx + dir * 4.5 + (o.onda || 0), sy - 13]; }
      else if (br === 'tesa' && lato > 0) { e = [sx + dir * 5, sy + 6]; h = [sx + dir * 10.5, sy + 8]; }
      else if (o.seduto) { e = [sx + dir * 2, sy + 8.5]; h = [sx + dir * 6.5, sy + 13]; }
      else { e = [sx + dir * 0.8 + osc * 0.8, sy + 7.5]; h = [sx + dir * 2.6 + osc * 2, sy + 14.5 - Math.abs(osc) * 0.25]; }
      capsula(sx, sy, e[0], e[1], 2.4, col); capsula(e[0], e[1], h[0], h[1], 2.1, col);
      mano(h[0] + (h[0] - e[0]) * 0.18, h[1] + (h[1] - e[1]) * 0.18, dir, pel);
    }
    /* gamba lontana, braccio lontano (più scuri) */
    if (!o.seduto) gamba(-1.5, sw, tinta(pant, -0.2), '#1e1e22', peso < 0);
    braccio(-1, tinta(giacca, -0.22), tinta(pelle, -0.1));
    if (!o.seduto) gamba(1.5, -sw, pant, '#26262b', peso > 0);
    if (o.bastone) capsula(tx + dir * (br === 'bastone' ? 10 : 9), br === 'bastone' ? spalla + 13 : spalla + 18, tx + dir * (br === 'bastone' ? 13 : 11), 0, 1, '#5a3516');
    /* busto con spalle e vita */
    ctx.fillStyle = grad(-8, 0, 8, 0, tinta(giacca, 0.22), tinta(giacca, -0.28));
    ctx.beginPath();
    ctx.moveTo(tx - 8.5, spalla + 1 - inclS); ctx.quadraticCurveTo(tx - 8.5, spalla - 2.5 - inclS, tx - 4, spalla - 2.5 - inclS * 0.5);
    ctx.lineTo(tx + 4, spalla - 2.5 + inclS * 0.5); ctx.quadraticCurveTo(tx + 8.5, spalla - 2.5 + inclS, tx + 8.5, spalla + 1 + inclS);
    ctx.lineTo(hx + 6.5, anca + 1.5 - peso * 0.6); ctx.quadraticCurveTo(hx, anca + 3.5, hx - 6.5, anca + 1.5 + peso * 0.6); ctx.closePath(); ctx.fill();
    if (o.banda) { ctx.fillStyle = o.banda; ctx.fillRect(hx * 0.6 - 7.2, anca - 4, 14.4, 2.2); }
    /* collo e testa sferica con i capelli; la testa guarda verso dir (o verso o.guarda) */
    var gd = o.guarda || dir, chino = br === 'viso' ? 1.2 : 0;
    capsula(tx, collo + 1, tx + gd * 0.4, collo - 1.5, 2.2, tinta(pelle, -0.08));
    var tx2 = tx + gd * 0.5, ty2 = testa + chino;
    sfera(tx2, ty2, 6.4, pelle);
    ctx.fillStyle = cap; ctx.beginPath(); ctx.ellipse(tx2 - gd * 0.6, ty2 - 2.6, 6.7, 4.4, 0, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(tx2 - gd * 3.6, ty2 - 0.8, 3.3, 4.6, gd * 0.25, 0, 6.2832); ctx.fill();
    ctx.fillStyle = tinta(pelle, -0.15); ctx.beginPath(); ctx.ellipse(tx2 - gd * 0.8, ty2 + 0.4, 1.2, 1.6, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.ellipse(tx2 - 2.5, ty2 - 5, 2.4, 1.1, -0.4, 0, 6.2832); ctx.fill();
    if (o.occhio) { ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.arc(tx2 + gd * 3.2, ty2 - 0.4, 0.95, 0, 6.2832); ctx.fill(); }
    /* braccio vicino */
    braccio(1, giacca, pelle);
    ctx.restore();
  }


  /* ---- parti fisse dell'edificio preparate una volta su una tela fuori schermo ---- */
  function guscio(notte) {
    var M = G.M, nP = M.nPiani, XB = M.XB, WB = M.WB, g = M.G;
    var top = M.S(nP - 1) - CEIL;
    var x0 = XB - 50, y0 = top - 20 + DY * 1.6 - 24, w = WB + 100, h = g + 4 - y0;
    if (G.guscio && G.guscio.scala === scala) return G.guscio;
    var c = document.createElement('canvas');
    c.width = Math.ceil(w * scala); c.height = Math.ceil(h * scala);
    var vecchio = ctx; ctx = c.getContext('2d');
    ctx.setTransform(scala, 0, 0, scala, -x0 * scala, -y0 * scala);
    disegnaGuscio(notte);
    ctx = vecchio;
    G.guscio = { scala: scala, c: c, x0: x0, y0: y0, w: w, h: h };
    return G.guscio;
  }
  /* copia sulla scena solo la parte visibile di una tela preparata (che copre il rettangolo x0, y0, w, h del mondo) */
  function blit(c, x0, y0, w, h) {
    var vx0 = Math.max(x0, G.cam.x - 20), vy0 = Math.max(y0, G.cam.y - 20);
    var vx1 = Math.min(x0 + w, G.cam.x + VW + 20), vy1 = Math.min(y0 + h, G.cam.y + VH + 20);
    if (vx1 <= vx0 || vy1 <= vy0) return;
    var sx = (vx0 - x0) * scala, sy = (vy0 - y0) * scala;
    sx = Math.round(sx); sy = Math.round(sy);
    var sw = Math.min(Math.round((vx1 - vx0) * scala), c.width - sx), sh = Math.min(Math.round((vy1 - vy0) * scala), c.height - sy);
    if (sw <= 0 || sh <= 0) return;
    /* copia pixel per pixel, allineata allo schermo: più nitida e più veloce */
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(c, sx, sy, sw, sh, Math.round((vx0 + G.offX) * scala), Math.round((vy0 + G.offY) * scala), sw, sh);
    ctx.restore();
  }
  function disegnaGuscio(notte) {
    var M = G.M, g = M.G, nP = M.nPiani, f, i;
    var XB = M.XB, WB = M.WB, top = M.S(nP - 1) - CEIL;
    /* fianco destro del palazzo, in ombra */
    var fianco = notte ? '#24344a' : '#b9a688';
    poli([XB + WB, top, XB + WB + DX, top + DY, XB + WB + DX, g + DY, XB + WB, g], tinta(fianco, -0.15));
    /* tetto: falda vista dall'alto con le tegole, gronda davanti */
    var kT = 1.6, tdx = DX * kT, tdy = DY * kT, coppo = notte ? '#5a3324' : '#a4532f';
    poli([XB - 8, top - 20, XB - 8 + tdx, top - 20 + tdy, XB + WB + 8 + tdx, top - 20 + tdy, XB + WB + 8, top - 20], tinta(coppo, 0.12));
    for (var r = 1; r < 4; r++) {
      var fr = r / 4;
      linea(XB - 8 + tdx * fr, top - 20 + tdy * fr, XB + WB + 8 + tdx * fr, top - 20 + tdy * fr, notte ? 'rgba(0,0,0,.35)' : 'rgba(90,30,10,.45)', 1);
    }
    for (var tx = XB - 2; tx < XB + WB + 8; tx += 9) linea(tx, top - 20, tx + tdx, top - 20 + tdy, notte ? 'rgba(0,0,0,.25)' : 'rgba(90,30,10,.30)', 1);
    poli([XB + WB + 8, top - 20, XB + WB + 8 + tdx, top - 20 + tdy, XB + WB + 8 + tdx, top + tdy * 0.2, XB + WB + 8, top], tinta(coppo, -0.4));
    ctx.fillStyle = grad(0, top - 20, 0, top, tinta(coppo, 0.05), tinta(coppo, -0.25)); ctx.fillRect(XB - 8, top - 20, WB + 16, 20);
    for (var cx = XB - 8; cx < XB + WB + 8; cx += 10) { ctx.fillStyle = notte ? 'rgba(255,190,150,.12)' : 'rgba(255,200,160,.35)'; ctx.beginPath(); ctx.ellipse(cx + 5, top - 20, 4.2, 2.2, 0, 0, 6.2832); ctx.fill(); }
    R(XB - 10, top - 3, WB + 20, 4, notte ? '#2b3440' : '#5d6b78');
    /* stanze: parete di fondo, pavimento visto dall'alto, parete laterale sinistra in ombra */
    var fondoA = notte ? '#2d3f55' : '#e9eef4', fondoB = notte ? '#33475f' : '#e0e8f0', pav = notte ? '#3a4a5c' : '#c9b393';
    for (f = 0; f < nP; f++) {
      var Sf = M.S(f);
      M.cols.forEach(function (cc, ci) {
        var fondo = ci % 2 ? fondoA : fondoB;
        ctx.save(); ctx.beginPath(); ctx.rect(cc.x, Sf - CEIL, cc.w, CEIL); ctx.clip();
        ctx.fillStyle = grad(0, Sf - CEIL, 0, Sf, tinta(fondo, -0.12), fondo); ctx.fillRect(cc.x, Sf - CEIL, cc.w, CEIL);
        ctx.fillStyle = grad(0, Sf - CEIL, 0, Sf - CEIL + 22, notte ? 'rgba(0,0,0,.35)' : 'rgba(30,50,75,.22)', 'rgba(0,0,0,0)'); ctx.fillRect(cc.x, Sf - CEIL, cc.w, 22);
        /* pavimento: piastrelle in prospettiva */
        poli([cc.x, Sf, cc.x + cc.w + DX, Sf, cc.x + cc.w + DX, Sf + DY, cc.x + DX, Sf + DY], pav);
        ctx.fillStyle = grad(0, Sf + DY, 0, Sf, tinta(pav, -0.12), tinta(pav, 0.12)); ctx.fillRect(cc.x, Sf + DY, cc.w + DX, -DY);
        for (var px = cc.x + 6; px < cc.x + cc.w + DX; px += 16) linea(px, Sf, px + DX, Sf + DY, 'rgba(0,0,0,.10)', 1);
        linea(cc.x, Sf + DY * 0.5, cc.x + cc.w + DX, Sf + DY * 0.5, 'rgba(0,0,0,.08)', 1);
        /* battiscopa e ombra di contatto della parete di fondo */
        R(cc.x + DX, Sf + DY - 3, cc.w, 3, notte ? '#3a4d63' : '#b3c0ce');
        ctx.fillStyle = grad(0, Sf + DY, 0, Sf + DY + 4, 'rgba(0,0,0,.18)', 'rgba(0,0,0,0)'); ctx.fillRect(cc.x, Sf + DY, cc.w + DX, 4);
        /* parete laterale sinistra (spessore della stanza), in ombra */
        poli([cc.x, Sf - CEIL, cc.x + DX, Sf - CEIL, cc.x + DX, Sf + DY, cc.x, Sf], tinta(fondo, notte ? -0.25 : -0.16));
        ctx.restore();
      });
      /* solai: sezione del cemento con lo spessore */
      if (f >= 1) M.solidi.forEach(function (s) {
        if (s.t === 'solaio' && Math.abs(s.y0 - Sf) < 1) {
          ctx.fillStyle = grad(0, s.y0, 0, s.y0 + SLAB, '#6a7a8b', '#3a4756'); ctx.fillRect(s.x0, s.y0, s.x1 - s.x0, SLAB);
          R(s.x0, s.y0, s.x1 - s.x0, 2, '#8a9aab');
          for (var hx = s.x0 + 4; hx < s.x1 - 6; hx += 9) linea(hx, s.y0 + SLAB - 4, hx + 6, s.y0 + 6, 'rgba(255,255,255,.07)', 1);
          ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(s.x0, s.y0 + SLAB, s.x1 - s.x0, 3);
        }
      });
      if (f >= 1) { ctx.fillStyle = grad(XB, 0, XB + MURO, 0, '#3b4e63', '#22303f'); ctx.fillRect(XB, Sf - CEIL, MURO, CEIL); ctx.fillRect(XB + WB - MURO, Sf - CEIL, MURO, CEIL); }
    }
    /* muri esterni al piano terra: architrave e porte */
    ctx.fillStyle = grad(XB, 0, XB + MURO, 0, '#3b4e63', '#22303f');
    ctx.fillRect(XB, g - CEIL, MURO, CEIL - PORTA_H); ctx.fillRect(XB + WB - MURO, g - CEIL, MURO, CEIL - PORTA_H);
    M.uscite.forEach(function (u) {
      var ux = u.lato < 0 ? XB : XB + WB - MURO;
      R(ux, g - PORTA_H, MURO, PORTA_H, notte ? '#26364a' : '#c9d3de');
      if (u.bloccata) {
        cubo(ux - 2, g - PORTA_H, MURO + 4, PORTA_H, 0.25, '#7a5230');
        linea(ux, g - PORTA_H + 6, ux + MURO, g - 6, '#3a2410', 3); linea(ux + MURO, g - PORTA_H + 6, ux, g - 6, '#3a2410', 3);
      } else {
        /* anta aperta verso l'esterno, vista di scorcio */
        var ax = u.lato < 0 ? ux : ux + MURO, al = u.lato < 0 ? -1 : 1;
        poli([ax, g - PORTA_H, ax + al * 10, g - PORTA_H + 5, ax + al * 10, g + 3, ax, g], '#9a6b3c');
        poli([ax, g - PORTA_H, ax + al * 10, g - PORTA_H + 5, ax + al * 10, g - PORTA_H + 8, ax, g - PORTA_H + 3], '#c08a55');
      }
    });
    /* muri interni: sezione tagliata (i portanti più spessi e scuri) con il vano della porta */
    for (f = 0; f < nP; f++) {
      var Sx = M.S(f);
      M.muri.forEach(function (m) {
        var sp = m.portante ? 14 : 5, col = m.portante ? '#2a3a4c' : '#a9b8c8';
        ctx.fillStyle = grad(m.x - sp / 2, 0, m.x + sp / 2, 0, tinta(col, 0.18), tinta(col, -0.2)); ctx.fillRect(m.x - sp / 2, Sx - CEIL, sp, CEIL);
        if (m.portante) for (var yy = Sx - CEIL + 6; yy < Sx - 6; yy += 14) R(m.x - 1.5, yy, 3, 6, '#5f7690');
        /* vano porta: si vede il passaggio in profondità */
        R(m.x - sp / 2 - 1, Sx - 86, sp + 2, 86, notte ? '#2a3b50' : '#e4ebf2');
        poli([m.x - sp / 2 - 1, Sx - 86, m.x - sp / 2 - 1 + DX * 0.5, Sx - 86 + DY * 0.5, m.x - sp / 2 - 1 + DX * 0.5, Sx + DY * 0.5, m.x - sp / 2 - 1, Sx], notte ? '#223146' : '#cfd9e3');
        var tel = m.portante ? '#0f1a26' : '#7d8fa3';
        cilindro(m.x - sp / 2 - 5, Sx - 90, 4, 90, tel); cilindro(m.x + sp / 2 + 1, Sx - 90, 4, 90, tel);
        R(m.x - sp / 2 - 5, Sx - 94, sp + 10, 5, tel); R(m.x - sp / 2 - 5, Sx - 94, sp + 10, 1, 'rgba(255,255,255,.3)');
      });
    }
    /* scale: gradini con la pedata vista dall'alto */
    M.scale.forEach(function (sc) {
      for (f = 0; f < nP - 1; f++) {
        var y0 = M.S(f), n = 8, stepW = (sc.x1 - sc.x0) / n, stepH = FH / n;
        for (i = 0; i < n; i++) cubo(sc.x0 + i * stepW, y0 - (i + 1) * stepH, stepW + 1, stepH, 0.7, '#7d8da0');
        linea(sc.x0 - 2, y0 - 40, sc.x1 + 2, y0 - FH + 30, '#34414f', 2);
        linea(sc.x0 - 2, y0 - 41, sc.x1 + 2, y0 - FH + 29, 'rgba(255,255,255,.35)', 1);
      }
    });
  }
  /* nomi dei piani e delle scale: disegnati per ultimi sulla scena, su una targhetta, così nessun riquadro
     tratteggiato (zone di caduta, ripari, scale) li taglia (17/12/2026) */
  function disegnaTarghePiani() {
    var M = G.M, nP = M.nPiani, notte = G.sc.momento.notte, f;
    function targhetta(t, x, y, al) {
      ctx.font = '700 9px system-ui, sans-serif';
      var w = ctx.measureText(t).width + 6, x0 = al === 'center' ? x - w / 2 : x - 3;
      var sp = dentroVista(x0, y - 9, w, 12); x += sp.dx; x0 += sp.dx; y += sp.dy; segnaScritta(t, x0, y - 9, w, 12);
      ctx.fillStyle = notte ? 'rgba(20,32,48,.86)' : 'rgba(255,255,255,.88)'; ctx.fillRect(x0, y - 9, w, 12);
      testo(t, x, y, notte ? '#dfe6ee' : '#3c4e62', 9, al);
    }
    M.scale.forEach(function (sc) { targhetta('scale', (sc.x0 + sc.x1) / 2, M.S(nP - 1) - CEIL + 14, 'center'); });
    /* il nome del piano segue la vista finché si è dentro l'edificio, così non resta tagliato dal bordo */
    var xP = clamp(G.cam.x + 10, M.XB + Math.max(MURO + DX + 4, 48), M.XB + M.WB - 90); /* 48: dopo il cartello della porta laterale */
    for (f = 0; f < nP; f++) targhetta(pianoNomeNudo(f), xP, M.S(f) - CEIL + 12, 'left');
  }

  function disegnaEdificio(notte) {
    var M = G.M, nP = M.nPiani, f;
    var gs = guscio(notte);
    ombra(M.XB + M.WB / 2, M.G - 1, M.WB / 2 + 20, 5, 0.25);
    blit(gs.c, gs.x0, gs.y0, gs.w, gs.h);
    /* cartelli sopra le porte esterne: dal vivo, così restano dentro la vista (17/12/2026) */
    M.uscite.forEach(function (u) {
      var ux = u.lato < 0 ? M.XB : M.XB + M.WB - MURO;
      targa(u.bloccata ? 'incastrata' : 'USCITA', ux + MURO / 2, M.G - PORTA_H - 6, u.bloccata ? '#8a1f28' : '#17723f');
    });
    /* parti che cambiano durante la partita: scale danneggiate e aiuti visivi */
    M.scale.forEach(function (sc) {
      if (aiutiAttivi() && G.fase !== 'calma') tratteggio(sc.x0, M.S(nP - 1) - 20, sc.x1 - sc.x0, M.G - M.S(nP - 1) + 20, '#8a5300');
      if (sc.lesa) {
        for (f = 0; f < nP - 1; f++) {
          var y0 = M.S(f);
          linea(sc.x0 + 14, y0 - 30, sc.x0 + 40, y0 - 60, '#b4232f', 3); linea(sc.x0 + 40, y0 - 60, sc.x0 + 30, y0 - 90, '#b4232f', 3); linea(sc.x0 + 30, y0 - 90, sc.x0 + 58, y0 - 118, '#b4232f', 3);
        }
        var spL = dentroVista(sc.x0 - 4, M.G - 82, 90, 20); segnaScritta('SCALA DANNEGGIATA', sc.x0 - 4 + spL.dx, M.G - 82 + spL.dy, 90, 20);
        R(sc.x0 - 4 + spL.dx, M.G - 82 + spL.dy, 90, 20, '#b4232f'); testo('SCALA DANNEGGIATA', sc.x0 + 41 + spL.dx, M.G - 68 + spL.dy, '#fff', 8, 'center');
      }
    });
    if (aiutiAttivi() && G.fase !== 'dopo' && G.fase !== 'fuori') {
      for (f = 0; f < nP; f++) { var Sx = M.S(f); M.muri.forEach(function (m) { if (m.portante) tratteggio(m.x - 30, Sx - 96, 60, 96, '#2f9d5f'); }); }
    }
  }

  /* ---- palazzi vicini (preparati insieme al loro tratto di strada) ---- */
  function palazzoVicino(sg, notte, g) {
    var kP = 2.6;
    {
      var into = notte ? '#46586c' : '#d9c7a8';
      /* tetto piano e fianco */
      poli([sg.x0 - 3, g - 154, sg.x0 - 3 + DX * kP, g - 154 + DY * kP, sg.x1 + 3 + DX * kP, g - 154 + DY * kP, sg.x1 + 3, g - 154], notte ? '#3a4656' : '#9c8a73');
      poli([sg.x1, g - 150, sg.x1 + DX * kP, g - 150 + DY * kP, sg.x1 + DX * kP, g + DY * kP, sg.x1, g], tinta(into, -0.3));
      ctx.fillStyle = grad(sg.x0, 0, sg.x1, 0, tinta(into, 0.06), tinta(into, -0.1)); ctx.fillRect(sg.x0, g - 150, sg.x1 - sg.x0, 150);
      R(sg.x0, g - 150, sg.x1 - sg.x0, 8, notte ? '#2f3d4d' : '#9a7f5e');
      cubo(sg.x0 - 3, g - 154, sg.x1 - sg.x0 + 6, 5, 0.5, notte ? '#283545' : '#8a6e50');
      cubo(sg.x0, g - 18, sg.x1 - sg.x0, 18, 0.3, notte ? '#2e3c4c' : '#a89272');
      for (var k = sg.x0 + 14; k < sg.x1 - 24; k += 40) {
        [g - 120, g - 70].forEach(function (fy, r) {
          var accesa = notte && mescola((k | 0) + r * 7, 3) % 3 !== 0;
          if (accesa) { ctx.fillStyle = 'rgba(255,200,110,.22)'; ctx.fillRect(k - 6, fy - 6, 34, 40); }
          R(k - 2, fy - 2, 26, 32, notte ? '#1f2a37' : '#6e5a43');
          R(k, fy, 22, 28, accesa ? '#ffcf73' : (notte ? '#22324a' : '#9cc3dd'));
          /* spalletta: la finestra è rientrata nel muro */
          poli([k, fy, k + 4, fy + 3, k + 4, fy + 28, k, fy + 28], notte ? '#1a2430' : '#7d6a52');
          poli([k, fy, k + 22, fy, k + 22, fy + 3, k + 4, fy + 3], notte ? '#141c26' : '#6a5845');
          if (!accesa && !notte) R(k + 6, fy + 5, 5, 20, 'rgba(255,255,255,.35)');
          linea(k + 13, fy + 3, k + 13, fy + 28, notte ? '#1f2a37' : '#6e5a43', 2);
          cubo(k - 3, fy + 28, 28, 3, 0.35, notte ? '#55677c' : '#e9e1d2');
        });
      }
      if (sg.caduto) { cubo(sg.x0 + 20, g - 12, 40, 12, 0.5, '#8b8478'); cubo(sg.x1 - 60, g - 9, 30, 9, 0.5, '#8b8478'); }
    }
  }

  /* auto parcheggiata lungo il marciapiede: carrozzeria con fianco e tetto, ruote */
  function auto(x, g, col) {
    var y = g + 33;
    ombra(x + 26, y + 1, 30, 3.5, 0.3);
    cubo(x, y - 13, 52, 10, 1.5, col);
    cubo(x + 10, y - 22, 28, 9, 1.25, col);
    poli([x + 12, y - 21, x + 22, y - 21, x + 22, y - 14, x + 11, y - 14], '#a9c8dc');
    poli([x + 25, y - 21, x + 36, y - 21, x + 37, y - 14, x + 25, y - 14], '#93b6cc');
    R(x + 50, y - 11, 2, 3, '#ffe9a0'); R(x, y - 11, 2, 3, '#b4232f');
    [x + 11, x + 41].forEach(function (rx) { sfera(rx, y - 2, 5, '#22252a'); sfera(rx, y - 2, 2.2, '#9aa3ad'); });
  }

  function albero(tx, g, notte, caduto) {
    ombra(tx, g - 1, 30, 4, 0.28);
    cilindro(tx - 5, g - 70, 10, 70, '#6a4a2c');
    var c1 = notte ? '#24472b' : '#3a7344', c2 = notte ? '#2f5a35' : '#4f9a58';
    sfera(tx + 6, g - 80, 24, c1); sfera(tx - 22, g - 76, 20, c1);
    sfera(tx - 4, g - 96, 28, c2); sfera(tx - 24, g - 90, 16, c2);
    if (caduto) cubo(tx + 14, g - 8, 44, 8, 0.4, '#4a8c52');
  }
  function lampione(px, g, notte) {
    if (notte) { ctx.fillStyle = grad(0, g - 108, 0, g, 'rgba(255,214,130,.30)', 'rgba(255,214,130,0)'); poli([px - 8, g - 108, px + 8, g - 108, px + 34, g, px - 34, g], ctx.fillStyle); }
    ombra(px, g - 1, 8, 2.5, 0.3);
    cilindro(px - 3, g - 110, 6, 110, '#4a5663');
    cubo(px - 12, g - 116, 24, 6, 0.4, '#4a5663');
    R(px - 9, g - 110, 18, 2, notte ? '#ffe2a0' : '#d5dbe1');
    if (notte) { var gl = ctx.createRadialGradient(px, g - 108, 1, px, g - 108, 14); gl.addColorStop(0, 'rgba(255,230,160,.7)'); gl.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = gl; ctx.fillRect(px - 14, g - 122, 28, 28); }
  }
  /* cartello in piedi su due pali, con lo spessore del pannello */
  function cartello(cx, yTop, w, h, g, pali) {
    var ox = pali ? [cx - w / 2 + 10, cx + w / 2 - 14] : [cx - 2];
    ox.forEach(function (px) { ombra(px + 2, g - 1, 6, 2, 0.3); cilindro(px, yTop + h, 4, g - yTop - h, '#4a5663'); });
    cubo(cx - w / 2, yTop, w, h, 0.35, '#0b5cab');
  }

  var occupateScena = [];   /* riquadri dei nomi già scritti: li usano anche i nomi delle persone */
  var etichetteDopo = [];   /* nomi di oggetti e persone: si scrivono dopo il giocatore, così nessuna figura li copre */
  function disegnaOggetti() {
    var M = G.M, p = G.p;
    var nomi = [], occupate = occupateScena = [];
    /* prima le lampade appese, così le scritte degli oggetti sulla parete restano sopra */
    var ordine = M.oggetti.filter(function (o) { return o.def.mont === 'soffitto'; }).concat(M.oggetti.filter(function (o) { return o.def.mont !== 'soffitto'; }));
    ordine.forEach(function (o) {
      if (o.x + o.w < G.cam.x - 40 || o.x > G.cam.x + VW + 40) return;
      var vicino = o.piano === p.piano && Math.abs(p.x - (o.x + o.w / 2)) < 70;
      o.conNome = !!(vicino && !o.caduto && o.id !== 'scarpe' || (o.id === 'scarpe' && vicino && !G.scarpeMesse));
      if (!o.def.mont && o.id !== 'scarpe') ombra(o.x + o.w / 2, o.y0 - 2, o.w / 2 + (o.caduto ? 14 : 5), 4, 0.24);
      disegnaOggPronto(o);
      if (o.conNome) nomi.push({ t: o.def.nome, x: o.x + o.w / 2, y: o.y0 - (o.def.mont === 'soffitto' ? CEIL - 40 : (o.def.y ? (o.def.y + o.def.h) * TS + 14 : o.h + 10)) });
      if (aiutiAttivi() && !o.caduto && o.piano >= 0) {
        if (o.cat === 'riparo') { tratteggio(o.x - 4, o.y0 - o.h - 6, o.w + 8, o.h + 6, '#2f9d5f'); }
        else if ((o.cat === 'pericolo' || o.cat === 'trappola') && G.fase === 'calma') {
          var z = zonaOggetto(o);
          ctx.fillStyle = 'rgba(180,35,47,.10)'; ctx.fillRect(z.x0, o.y0 - CEIL + 10, z.x1 - z.x0, CEIL - 10);
          tratteggio(z.x0, o.y0 - CEIL + 10, z.x1 - z.x0, CEIL - 10, '#b4232f');
        }
      }
    });
    /* i nomi dopo tutti gli oggetti, dal più basso, così nessun oggetto li copre */
    nomi.sort(function (a, b) { return b.y - a.y; });
    etichetteDopo = nomi;
  }

  /* mobili e oggetti fissi preparati su una tela fuori schermo; quelli che cambiano a ogni momento restano disegnati dal vivo */
  function disegnaOggPronto(o) {
    if (o.id === 'gas' || o.id === 'luce' || o.id === 'scarpe' || o.id === 'ascensore') { disegnaOgg(o); return; }
    var d = o.def, c = o.caduto, sof = d.mont === 'soffitto';
    var sx = c ? 44 : (sof ? 44 : 10), dx = c ? o.h + 54 : (sof ? 44 : DX + 16);
    var su = sof ? CEIL + 10 : (d.y ? (d.y + d.h) * TS - DY + 12 : o.h - DY + 10);
    var bx = o.x - sx, by = o.y0 - su, bw = o.w + sx + dx, bh = su + 8;
    var k = scala + '|' + (c ? 1 : 0) + '|' + G.sc.momento.notte;
    if (!o.tela || o.tela.k !== k) {
      var tela = document.createElement('canvas'); tela.width = Math.ceil(bw * scala); tela.height = Math.ceil(bh * scala);
      var vecchio = ctx; ctx = tela.getContext('2d'); ctx.setTransform(scala, 0, 0, scala, -bx * scala, -by * scala);
      disegnaOgg(o);
      ctx = vecchio;
      o.tela = { k: k, c: tela };
    }
    blit(o.tela.c, bx, by, bw, bh);
  }
  function disegnaOgg(o) {
    var x = o.x, y = o.y0, w = o.w, h = o.h, id = o.id, c = o.caduto;
    var notte = G.sc.momento.notte;
    /* gli oggetti appesi stanno sulla parete di fondo, cioè spostati della profondità della stanza */
    var px = DX * 0.92, py = DY * 0.92;
    switch (id) {
      case 'tavolo': case 'scrivania': case 'banco':
        var legno = id === 'banco' ? '#8a6a46' : '#7a4a22';
        cilindro(x + 4 + DX * 0.7, y - h + 6 + DY * 0.7, 4, h - 6, tinta(legno, -0.45));
        cilindro(x + w - 9 + DX * 0.7, y - h + 6 + DY * 0.7, 4, h - 6, tinta(legno, -0.45));
        if (id === 'scrivania') cubo(x + w - 28, y - h + 6, 20, 16, 0.65, '#6a3f1b');
        cilindro(x + 4, y - h + 6, 5, h - 6, tinta(legno, -0.2)); cilindro(x + w - 9, y - h + 6, 5, h - 6, tinta(legno, -0.2));
        cubo(x, y - h, w, 6, 0.8, legno);
        if (id === 'banco') cubo(x + w / 2 - 8, y - h - 3, 14, 3, 0.4, '#3d6fa8');
        break;
      case 'letto':
        cubo(x, y - 26, 4, 26, 0.85, '#5b4636');
        cubo(x, y - 12, w, 12, 0.8, '#5b4636');
        cubo(x + 4, y - h, w - 8, h - 12, 0.75, '#c9d9ea');
        cubo(x + 6, y - h - 5, 22, 5, 0.5, '#ffffff');
        cubo(x + w - 4, y - 22, 4, 22, 0.85, '#5b4636');
        break;
      case 'tavolino':
        if (c) { cubo(x, y - 4, w, 4, 0.5, '#a9d6e5'); for (var s = 0; s < 6; s++) poli([x + s * 12, y - 8 + (s % 2) * 3, x + s * 12 + 5, y - 9, x + s * 12 + 3, y - 4], '#cdeaf3'); }
        else {
          cilindro(x + 3 + DX * 0.6, y - h + 4 + DY * 0.6, 3, h - 4, '#56606c'); cilindro(x + w - 6 + DX * 0.6, y - h + 4 + DY * 0.6, 3, h - 4, '#56606c');
          cilindro(x + 3, y - h + 4, 3, h - 4, '#6b7b8c'); cilindro(x + w - 6, y - h + 4, 3, h - 4, '#6b7b8c');
          poli([x, y - h, x + DX * 0.7, y - h + DY * 0.7, x + w + DX * 0.7, y - h + DY * 0.7, x + w, y - h], 'rgba(185,230,242,.7)');
          R(x, y - h, w, 3, 'rgba(120,190,210,.9)'); R(x + 6, y - h + DY * 0.35, w * 0.4, 1, 'rgba(255,255,255,.8)');
        }
        break;
      case 'libreria': case 'scaffale': case 'armadio': case 'credenza': case 'vetrina':
        var colM = id === 'vetrina' ? '#9fc3d3' : (id === 'armadio' ? '#8f6a49' : '#8a5b34');
        if (c) {
          /* mobile caduto: disteso sul pavimento, appoggiato su un fianco */
          ctx.save(); ctx.translate(x + w * 0.3, y); ctx.rotate(-0.05);
          cubo(0, -17, h, 17, 0.8, colM);
          for (var fd = h / 4; fd < h - 2; fd += h / 4) linea(fd, -16, fd, -1, tinta(colM, -0.35), 1.5);
          ctx.restore();
          cubo(x - 30, y - 5, 28, 5, 0.3, '#c9a46a'); cubo(x + w * 0.3 + h + 6, y - 4, 22, 4, 0.3, '#b44a4a'); cubo(x + w * 0.3 + h + 26, y - 6, 18, 6, 0.3, '#3d6fa8');
        } else {
          cubo(x, y - h, w, h, 0.6, colM);
          ctx.strokeStyle = 'rgba(58,36,16,.7)'; ctx.lineWidth = 1.2; ctx.strokeRect(x, y - h, w, h);
          if (id === 'libreria' || id === 'scaffale') {
            for (var r2 = 1; r2 < 5; r2++) {
              var ry = y - h + r2 * (h / 5);
              R(x + 2, ry - h / 5 + 2, w - 4, h / 5 - 3, 'rgba(40,22,8,.45)');
              for (var b = x + 3; b < x + w - 5; b += 7) { var cl = ['#b44a4a', '#3d6fa8', '#c9a46a', '#4d8a5a'][(b | 0) % 4]; ctx.fillStyle = grad(b, 0, b + 5, 0, tinta(cl, 0.2), tinta(cl, -0.25)); ctx.fillRect(b, ry - 11, 5, 11); }
              R(x, ry, w, 2, tinta(colM, 0.25));
            }
          } else if (id === 'armadio' || id === 'credenza') {
            linea(x + w / 2, y - h + 2, x + w / 2, y - 2, '#3a2410', 2);
            R(x + w / 2 - 6, y - h / 2, 3, 8, '#e5c27a'); R(x + w / 2 + 3, y - h / 2, 3, 8, '#e5c27a');
            if (id === 'credenza') for (var pi = x + 6; pi < x + w - 8; pi += 10) { ctx.fillStyle = '#f4f1ea'; ctx.beginPath(); ctx.ellipse(pi + 3, y - h - 1, 4, 1.6, 0, 0, 6.2832); ctx.fill(); }
          } else {
            linea(x, y - h * 0.5, x + w, y - h * 0.5, '#4c97ad', 2);
            R(x + 5, y - h + 4, 4, h - 8, 'rgba(255,255,255,.45)');
          }
        }
        break;
      case 'lampadario':
        if (c) { cubo(x, y - 8, w, 8, 0.5, '#e5c27a'); R(x + 4, y - 12, 4, 4, '#e5c27a'); }
        else {
          var ly0 = y - CEIL + DY * 0.5, lx = x + w / 2 + DX * 0.5;
          linea(lx, ly0, lx, ly0 + 8, '#3a2410', 2);
          var gl = ctx.createRadialGradient(lx, ly0 + 22, 2, lx, ly0 + 22, notte ? 40 : 24);
          gl.addColorStop(0, notte ? 'rgba(255,236,170,.55)' : 'rgba(255,240,170,.25)'); gl.addColorStop(1, 'rgba(255,240,170,0)');
          ctx.fillStyle = gl; ctx.fillRect(lx - 40, ly0 - 4, 80, 80);
          ctx.fillStyle = grad(lx - 16, 0, lx + 16, 0, '#f3d898', '#b98d3f');
          ctx.beginPath(); ctx.moveTo(lx - 6, ly0 + 6); ctx.lineTo(lx + 6, ly0 + 6); ctx.lineTo(lx + 16, ly0 + 18); ctx.lineTo(lx - 16, ly0 + 18); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#fff6d0'; ctx.beginPath(); ctx.ellipse(lx, ly0 + 18, 9, 2, 0, 0, 6.2832); ctx.fill();
        }
        break;
      case 'finestra':
        var wy = y - (o.def.y + o.def.h) * TS + py, wx = x + px;
        R(wx - 3, wy - 3, w + 6, h + 6, notte ? '#1d2a3a' : '#cdd6df');
        ctx.fillStyle = grad(wx, wy, wx + w, wy + h, notte ? '#1a2c48' : '#d6eefb', notte ? '#0b1626' : '#93c6e6'); ctx.fillRect(wx, wy, w, h);
        if (!c) { ctx.fillStyle = notte ? 'rgba(180,200,255,.12)' : 'rgba(255,255,255,.45)'; poli([wx + 6, wy + h - 4, wx + 18, wy + 4, wx + 26, wy + 4, wx + 14, wy + h - 4], ctx.fillStyle); }
        /* spalletta del muro: la finestra è rientrata */
        poli([wx, wy, wx + 5, wy + 4, wx + 5, wy + h, wx, wy + h], 'rgba(0,0,0,.18)');
        ctx.strokeStyle = '#6e5a43'; ctx.lineWidth = 3; ctx.strokeRect(wx, wy, w, h);
        linea(wx + w / 2, wy, wx + w / 2, wy + h, '#6e5a43', 2); linea(wx, wy + h / 2, wx + w, wy + h / 2, '#6e5a43', 2);
        cubo(wx - 4, wy + h + 1, w + 8, 3, 0.4, notte ? '#5b6b7c' : '#d8d2c4');
        if (c) { linea(wx + 6, wy + 4, wx + w - 8, wy + h - 6, '#fff', 2); linea(wx + w - 6, wy + 5, wx + 10, wy + h - 5, '#fff', 2); R(x + 6, y - 5, 5, 5, '#bfe0f5'); R(x + w - 14, y - 4, 6, 4, '#bfe0f5'); }
        break;
      case 'quadro':
        var qy = y - (o.def.y + o.def.h) * TS + py, qx = x + px;
        if (c) { cubo(x, y - 6, w, 6, 0.4, '#e5c27a'); }
        else {
          R(qx + 2, qy + 3, w, h, 'rgba(0,0,0,.18)');
          cubo(qx, qy, w, h, 0.12, '#d9b66a');
          ctx.fillStyle = grad(qx + 4, qy + 4, qx + w - 4, qy + h - 4, '#cfe3ee', '#86aec4'); ctx.fillRect(qx + 4, qy + 4, w - 8, h - 8);
          linea(qx + 8, qy + 7, qx + 16, qy + h - 7, 'rgba(255,255,255,.8)', 2);
        }
        break;
      case 'divano':
        cubo(x, y - h, w, h - 12, 0.75, '#4f6d92');
        cubo(x, y - 12, w, 12, 0.8, '#3e5878');
        cubo(x - 4, y - h + 6, 10, h - 6, 0.8, '#3e5878');
        cubo(x + w - 6, y - h + 6, 10, h - 6, 0.8, '#3e5878');
        break;
      case 'panca':
        cilindro(x + 4, y - h + 7, 5, h - 7, '#6a4526'); cilindro(x + w - 9, y - h + 7, 5, h - 7, '#6a4526');
        cubo(x, y - h, w, 7, 0.7, '#9a6b3c');
        break;
      case 'casse':
        cubo(x + w * 0.5, y - h * 0.7, w * 0.5, h * 0.7, 0.6, '#a37a46');
        cubo(x, y - h, w * 0.6, h, 0.6, '#b78c55');
        R(x + w * 0.3 - 2, y - h, 4, h, 'rgba(240,225,190,.5)');
        break;
      case 'gas':
        var gy = y - (o.def.y + o.def.h) * TS + py, gx = x + px;
        cilindro(gx + w / 2 - 2, gy - 18, 4, 18, '#d9a400');
        cubo(gx, gy, w, h, 0.25, '#d9a400'); ctx.strokeStyle = '#6b4e00'; ctx.lineWidth = 1; ctx.strokeRect(gx, gy, w, h);
        if (G.gasChiuso) { linea(gx + 4, gy + h / 2, gx + w - 4, gy + h / 2, '#14633b', 3); testoF('chiuso', gx + w / 2, gy - 22, '#14633b', 8); }
        else { linea(gx + w / 2, gy + 3, gx + w / 2, gy + h - 3, '#b4232f', 3); if (!o.conNome) testoF('GAS', gx + w / 2, gy - 22, '#6b4e00', 8); }
        if (G.gasAttivo && !G.gasChiuso) { ctx.fillStyle = 'rgba(200,170,40,.18)'; ctx.beginPath(); ctx.arc(gx + w / 2, gy + 10, 100, 0, 6.3); ctx.fill(); }
        break;
      case 'luce':
        var ly = y - (o.def.y + o.def.h) * TS + py, lx2 = x + px;
        cubo(lx2, ly, w, h, 0.25, '#6c7b8b'); ctx.strokeStyle = '#2a3a4c'; ctx.lineWidth = 1; ctx.strokeRect(lx2, ly, w, h);
        R(lx2 + 7, ly + 6, w - 14, 8, G.luceChiusa ? '#2a3a4c' : '#e5c27a');
        testoF(G.luceChiusa ? 'off' : 'LUCE', lx2 + w / 2, ly - 4, G.luceChiusa ? '#14633b' : '#2a3a4c', 8);
        break;
      case 'scarpe': if (!G.scarpeMesse && !o.presa) { cubo(x, y - 7, 14, 7, 0.35, '#2a3a4c'); cubo(x + 18, y - 7, 14, 7, 0.35, '#2a3a4c'); } break;
      case 'ascensore':
        cubo(x - 3, y - h - 4, w + 6, h + 4, 0.15, '#6f7c8a');
        ctx.fillStyle = grad(x, 0, x + w / 2, 0, '#b7c2cd', '#7f8c99'); ctx.fillRect(x, y - h, w / 2, h);
        ctx.fillStyle = grad(x + w / 2, 0, x + w, 0, '#a9b5c1', '#76838f'); ctx.fillRect(x + w / 2, y - h, w / 2, h);
        linea(x + w / 2, y - h, x + w / 2, y, '#4a5a6b', 2); R(x + w + 4, y - 70, 5, 5, '#e5a13A');
        testoF('ascensore', x + w / 2, y - h - 8, '#1f2d3d', 8);
        break;
    }
  }

  function disegnaOstacoli() {
    var M = G.M;
    function macerie(o) {
      var lw = o.x1 - o.x0, lh = o.y1 - o.y0;
      cubo(o.x0, o.y0 + lh * 0.3, lw * 0.55, lh * 0.7, 0.5, '#8b8478');
      cubo(o.x0 + lw * 0.35, o.y0, lw * 0.45, lh, 0.5, '#9d9689');
      cubo(o.x0 + lw * 0.7, o.y0 + lh * 0.45, lw * 0.3, lh * 0.55, 0.4, '#7a746a');
    }
    M.ostacoli.forEach(function (o) {
      if (o.x1 < G.cam.x - 40 || o.x0 > G.cam.x + VW + 40) return;
      if (o.tipo === 'macerie') { ombra((o.x0 + o.x1) / 2, o.y1 - 1, (o.x1 - o.x0) / 2 + 6, 3.5, 0.3); macerie(o); }
      else { ctx.strokeStyle = '#111'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(o.x0, o.y1 - 2); ctx.quadraticCurveTo((o.x0 + o.x1) / 2, o.y0 - 5, o.x1, o.y1 - 2); ctx.stroke(); testoF('fili elettrici', (o.x0 + o.x1) / 2, o.y0 - 14, '#8a1f28', 9); linea(o.x0 + 20, o.y0 - 2, o.x0 + 26, o.y0 - 8, '#e5a13A', 2); }
    });
    G.ostacoliInterni.forEach(function (o) { ombra((o.x0 + o.x1) / 2, o.y1 - 1, (o.x1 - o.x0) / 2 + 4, 3, 0.3); macerie(o); });
  }

  function disegnaPersone() {
    var p = G.p, fermo = movimentoRidotto(), cammina = Math.abs(p.vx) > 5 && p.onGround;
    G.persone.forEach(function (pe, idx) {
      var x = pe.x, y = pe.y, t = pe.tipo, col = { anziano: '#7b5aa6', bambino: '#e07b39', disabilita: '#2c7a8c', ferito: '#a83a3a', cane: '#8a5a2b' }[t];
      var cop = scossaAttiva();
      var dir = pe.stato === 'segue' ? (p.dir || 1) : (p.x >= x ? 1 : -1);
      ombra(x, y - 1, t === 'ferito' ? 30 : (t === 'cane' ? 16 : (t === 'disabilita' ? 16 : 12)), 3.5, 0.28);
      if (t === 'cane') {
        capsula(x - 11, y - 11, x - 12, y - 1.5, 2.4, tinta(col, -0.25)); capsula(x + 5, y - 11, x + 4, y - 1.5, 2.4, tinta(col, -0.25));
        ctx.strokeStyle = tinta(col, -0.1); ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 13, y - 15); ctx.quadraticCurveTo(x - 20, y - 15, x - 21, y - 21); ctx.stroke(); ctx.lineCap = 'butt';
        ctx.fillStyle = grad(0, y - 21, 0, y - 6, tinta(col, 0.25), tinta(col, -0.3)); ctx.beginPath(); ctx.ellipse(x - 1, y - 14, 13.5, 6.5, 0, 0, 6.2832); ctx.fill();
        capsula(x - 9, y - 11, x - 8, y - 1.5, 2.6, col); capsula(x + 7, y - 11, x + 8, y - 1.5, 2.6, col); R(x - 11, y - 2, 5, 2, tinta(col, -0.4)); R(x + 6, y - 2, 5, 2, tinta(col, -0.4));
        sfera(x + 13, y - 20, 5.5, col); ctx.fillStyle = tinta(col, -0.35); ctx.beginPath(); ctx.ellipse(x + 11, y - 24, 2, 3.5, -0.4, 0, 6.2832); ctx.fill();
        ctx.fillStyle = tinta(col, 0.1); ctx.beginPath(); ctx.ellipse(x + 18, y - 18.5, 3.2, 2.2, 0, 0, 6.2832); ctx.fill();
        ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.arc(x + 20.5, y - 19, 1, 0, 6.2832); ctx.fill();
      } else if (t === 'ferito') {
        /* persona sdraiata a terra, in scorcio sul pavimento (la gamba e il braccio lontani un po' più indietro), senza tratti del volto */
        capsula(x + 1, y - 7.5, x - 21, y - 6.5, 2.8, '#2c3644'); cubo(x - 27, y - 9.5, 5, 4, 0.3, '#1e1e22');
        capsula(x - 3, y - 7, x + 20, y - 8.5, 2.1, tinta(col, -0.25));
        capsula(x + 1, y - 4, x - 22, y - 3.5, 3, '#3a4656'); cubo(x - 28, y - 7, 5, 5, 0.3, '#26262b');
        ctx.fillStyle = grad(0, y - 14, 0, y - 1, tinta(col, 0.2), tinta(col, -0.25)); ctx.beginPath(); ctx.ellipse(x + 10, y - 6.5, 12, 5.8, 0, 0, 6.2832); ctx.fill();
        capsula(x + 18, y - 4.5, x + 6, y - 2.6, 2.2, col); mano(x + 3.5, y - 2.8, -1, PELLE);
        sfera(x + 27, y - 7.5, 5.8, PELLE); ctx.fillStyle = '#4a3322'; ctx.beginPath(); ctx.arc(x + 28.5, y - 8, 6, -1.4, 1.6); ctx.fill();
      } else if (t === 'disabilita') {
        /* carrozzina con ruota grande, persona seduta */
        ctx.strokeStyle = '#2a3a4c'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x - 2, y - 12, 12, 0, 6.2832); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x - 2, y - 12, 12, 3.4, 4.6); ctx.stroke();
        for (var a = 0; a < 6; a++) linea(x - 2, y - 12, x - 2 + Math.cos(a) * 11, y - 12 + Math.sin(a) * 11, '#8a96a3', 0.8);
        sfera(x + 11, y - 3, 3, '#2a3a4c');
        cubo(x - 9, y - 22, 18, 4, 0.6, '#3b4a5a'); cubo(x - 12, y - 40, 4, 20, 0.6, '#3b4a5a');
        figura(x - 4, y - 3, { giacca: col, seduto: true, dir: 1, s: 0.9, capelli: '#5a3d26', guarda: dir, braccia: pe.stato === 'attesa' ? 'chiama' : 'lungo', onda: fermo ? 0 : Math.sin(G.t * 3 + idx) * 1.5 });
        /* gambe sopra la seduta, davanti al busto: la persona è seduta, non sospesa */
        capsula(x - 5, y - 21, x + 8, y - 21.5, 3.3, '#2f3b4c'); capsula(x + 8, y - 21.5, x + 9, y - 6, 2.7, '#2f3b4c'); cubo(x + 7, y - 6, 7, 3, 0.2, '#1e1e22');
      } else {
        /* pose credibili e diverse da partita a partita (stessa casualità a semi del gioco) */
        var bimbo = t === 'bambino', segue = pe.stato === 'segue', h = mescola(G.sc.seed | 0, idx + 7);
        var passo = segue && cammina && !fermo ? Math.sin(G.t * 14 + idx) * 4 : 0;
        var resp = !segue && !fermo ? Math.sin(G.t * 2.2 + idx) * 0.35 : 0;
        var op = { giacca: col, dir: dir, passo: passo, respiro: resp, peso: segue ? 0 : (h % 2 ? 1 : -1), capelli: t === 'anziano' ? '#d9d9d9' : (bimbo ? '#6b4423' : '#3a2a1c'), pant: bimbo ? '#3d5a80' : '#3a3f4a' };
        if (bimbo) { op.s = 0.74; if (segue) op.braccia = 'tesa'; else { op.braccia = h % 3 ? 'viso' : 'petto'; op.curvo = 1.5; } }
        else if (t === 'anziano') { op.s = 0.96; op.bastone = true; op.curvo = segue ? 3 : 4; op.braccia = segue ? 'lungo' : (h % 3 ? 'bastone' : 'petto'); }
        else op.s = 0.96;
        figura(x, y, op);
      }
      var stato = pe.stato;
      if (stato === 'attesa') { testoF(t === 'ferito' ? '112' : '!', x, y - 62, '#8a1f28', 12); }
      else if (stato === 'segue') testoF('con te', x, y - 60, '#14633b', 9);
      else if (stato === 'ok112') testoF('112 chiamato', x, y - 30, '#14633b', 9);
      if (stato === 'attesa' && pe.piano === p.piano && Math.abs(p.x - x) < 90) etichetteDopo.push({ t: pe.def.nome, x: x, y: y - 82 }); /* sopra il segno «!» o «112», senza coprirlo */
    });
  }

  function disegnaGiocatore() {
    var p = G.p, x = p.x, y = p.y, cop = !!p.coperto, dir = p.dir || 1;
    var passo = Math.abs(p.vx) > 5 && p.onGround ? Math.sin(G.t * 14) * 4.5 : 0;
    var danno = G.invul > 0;
    var corpo = danno ? '#b4232f' : '#0b5cab';
    if (p.onGround || cop) ombra(x, y - 1, cop ? 15 : 13, 3.5, 0.3);
    if (cop) {
      /* accovacciato sotto il riparo, braccia sopra la testa */
      capsula(x - dir * 6, y - 4, x + dir * 5, y - 4, 3.2, '#2f3b4c');
      cubo(x - dir * 8 - 3, y - 3, 6, 3, 0.2, '#1e1e22');
      ctx.fillStyle = grad(x - 9, 0, x + 9, 0, tinta(corpo, 0.22), tinta(corpo, -0.28));
      ctx.beginPath(); ctx.ellipse(x + dir * 1, y - 15, 9, 9.5, dir * 0.5, 0, 6.2832); ctx.fill();
      /* testa china in avanti; le braccia la avvolgono: gomiti davanti al viso, mani sulla nuca */
      capsula(x + dir * 1, y - 21, x + dir * 12.5, y - 22.5, 2.2, tinta(corpo, -0.22)); capsula(x + dir * 12.5, y - 22.5, x + dir * 6.5, y - 28.5, 2, tinta(corpo, -0.22));
      mano(x + dir * 5.5, y - 29, -dir, tinta(PELLE, -0.1));
      sfera(x + dir * 7.5, y - 22.5, 6, PELLE);
      ctx.fillStyle = '#2a1d12'; ctx.beginPath(); ctx.ellipse(x + dir * 6.6, y - 24.5, 6.3, 4.4, -dir * 0.35, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill();
      capsula(x + dir * 3, y - 19.5, x + dir * 13.5, y - 20.5, 2.3, corpo); capsula(x + dir * 13.5, y - 20.5, x + dir * 8.5, y - 28, 2.1, corpo);
      mano(x + dir * 7.8, y - 28.8, -dir, PELLE);
    } else {
      figura(x, y, { giacca: corpo, dir: dir, passo: passo, peso: passo ? 0 : 1, occhio: true, capelli: '#2a1d12', banda: danno ? null : '#ffd34d' });
    }
    if (!G.scarpeMesse && G.sc.scalzo) testoF('scalzo', x, y + 12, '#8a1f28', 8);
    if (p.climb) { linea(x - 14, y - 30, x - 14, y - 4, '#34414f', 2); }
  }

  /* ======================================================================
   * HUD, TESTI DI SUPPORTO, FINE PARTITA
   * ====================================================================== */
  function totale() { var t = 0; Object.keys(G.punti).forEach(function (k) { t += G.punti[k].pt; }); return t; }
  function massimo() { var t = 0; Object.keys(G.punti).forEach(function (k) { t += G.punti[k].max; }); return t; }

  var NOMI_FASE = { calma: 'Calma', scossa: 'SCOSSA', dopo: 'Dopo la scossa', fuori: 'Fuori', replica: 'REPLICA', area: 'Area di attesa' };

  /* grafica della barra di stato: colore della fase, «+N» quando si guadagnano punti, barra dei punti */
  var puntiVisti = null;
  function mostraHudGrafica() {
    var hud = $('game').querySelector('.fdt-hud');
    if (hud) hud.setAttribute('data-fase', G.fase);
    var t = totale(), m = massimo() || 1, barra = $('hud-barra');
    if (barra) barra.style.width = Math.min(100, Math.round(t / m * 100)) + '%';
    if (puntiVisti !== null && t > puntiVisti && $('hud-punti')) {
      var box = $('hud-punti').parentNode, piu = document.createElement('span');
      piu.className = 'fdt-piu'; piu.setAttribute('aria-hidden', 'true'); piu.textContent = '+' + (t - puntiVisti);
      box.appendChild(piu);
      window.setTimeout(function () { if (piu.parentNode) piu.parentNode.removeChild(piu); }, 1300);
    }
    puntiVisti = t;
  }
  function aggiornaHud() {
    if (!G) return;
    var c = ''; for (var i = 0; i < 3; i++) c += i < G.salute ? '♥' : '♡';
    $('hud-cuori').textContent = c;
    $('hud-salute').textContent = G.salute + ' su 3';
    if ($('hud-punti')) $('hud-punti').textContent = String(totale());
    $('hud-fase').textContent = NOMI_FASE[G.fase] || G.fase;
    mostraHudGrafica();
    var it = G.fine ? null : interazione();
    $('c-azione-txt').textContent = G.p.coperto ? 'Esci dal riparo' : (it ? it.label : 'Azione');
    /* «Libera»: diario descrittivo; «Con aiuto»: elenco dei compiti (fa da lista di controllo) */
    $('compiti-titolo').textContent = conAiuto() ? 'Da fare dopo la scossa' : 'Diario della partita';
    if (!conAiuto()) { mostraDiario(); return; }
    var ul = $('lista-compiti');
    while (ul.firstChild) ul.removeChild(ul.firstChild);
    function riga(testo, stato) {
      var li = document.createElement('li');
      var s = document.createElement('span'); s.className = stato === 'si' ? 'fatto' : (stato === 'no' ? 'ko' : '');
      s.textContent = stato === 'si' ? 'Fatto' : (stato === 'no' ? 'Non riuscito' : 'Da fare');
      s.setAttribute('aria-hidden', 'false');
      var t = document.createElement('span'); t.textContent = testo;
      li.appendChild(s); li.appendChild(t); ul.appendChild(li);
    }
    var dopo = G.fase !== 'calma' && G.fase !== 'scossa';
    if (G.punti.riparo.esito === 'si' || (G.fase === 'scossa')) riga('Ripararti durante la scossa', G.punti.riparo.esito === 'si' || (G.scossaOra && G.scossaOra.riparoOk) ? 'si' : '');
    else if (dopo) riga('Ripararti durante la scossa', 'no');
    if (dopo) {
      if (G.punti.scarpe) riga('Mettere le scarpe', G.scarpeMesse ? 'si' : '');
      riga('Chiudere il gas', G.gasChiuso ? 'si' : '');
      riga('Staccare la luce', G.luceChiusa ? 'si' : '');
      G.persone.forEach(function (pe) {
        var st = pe.stato === 'segue' || pe.stato === 'ok112' || pe.stato === 'arrivato' ? 'si' : '';
        riga(etichettaPersona(pe), st);
      });
      riga('Raggiungere l\'area di attesa ' + G.M.area.id, G.areaPresa ? 'si' : '');
    }
  }

  function aggiornaDove() {
    if (!G) return;
    var p = G.p, M = G.M, t;
    if (dentroEdificio(p.x)) {
      var fl = p.piano, ci = 0;
      M.cols.forEach(function (cc, k) { if (p.x >= cc.x && p.x < cc.x + cc.w) ci = k; });
      var tp = M.cols[ci].tipi[fl], st = D.STANZE[tp];
      t = 'Sei ' + pianoNome(fl) + (tp === 'scale' ? ', sulle scale.' : (st ? ', in ' + st.nome.toLowerCase() + '.' : '.'));
    } else {
      var a = M.area, mx = (a.x0 + a.x1) / 2, dm = metriAllArea(p.x);
      t = G.areaPresa ? 'Sei all\'area di attesa ' + a.id + '.' : 'Sei fuori. L\'area di attesa ' + a.id + ' è a ' + (mx > p.x ? 'destra' : 'sinistra') + ', a circa ' + dm + ' m.';
    }
    var txt = t + ' ' + (G.fase === 'calma' ? 'Tutto tranquillo.' : '');
    var el = $('dove');
    if (el.textContent !== txt) el.textContent = txt;
  }

  /* finestra con una domanda e le risposte, in ordine diverso a ogni prova; il gioco resta fermo finché non si sceglie */
  function mostraScelte(domanda, scelte, quando) {
    var pan = $('pannello-tel'), box = $('tel-scelte');
    $('tel-domanda').textContent = domanda;
    while (box.firstChild) box.removeChild(box.firstChild);
    G.rtRisposte.shuffle(scelte.slice()).forEach(function (sc) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-outline-primary'; b.textContent = sc.t;
      b.addEventListener('click', function () {
        pan.classList.add('hide'); G.telAperto = false; G.pausa = false; ultimoT = performance.now(); acc = 0;
        quando(sc);
      });
      box.appendChild(b);
    });
    G.pausa = true; G.telAperto = true;
    inp.sx = inp.dx = inp.su = inp.giu = inp.salto = inp.azione = false; dirTocco.x = dirTocco.y = 0;
    pan.classList.remove('hide');
    var primo = box.querySelector('button'); if (primo) primo.focus();
  }
  function mostraTelefono() {
    mostraScelte(D.TELEFONO.domanda, D.TELEFONO.scelte, function (sc) {
      var v = G.punti.telefono; v.pt = sc.pt; v.esito = sc.ok === 'ottimo' ? 'si' : (sc.ok === 'medio' ? 'medio' : 'no'); v.perche = sc.fb; v.f = sc.f;
      annota('Al telefono: ' + sc.t.charAt(0).toLowerCase() + sc.t.slice(1) + '.', sc.fb);
      if (sc.ok === 'no') G.daRivedere.push({ quando: 'All\'area di attesa', testo: 'Al telefono: ' + sc.t.toLowerCase() + '.', fare: 'Un messaggio brevissimo e linee libere per i soccorsi.', perche: sc.fb, f: sc.f });
      finisci('area');
    });
  }
  /* persona ferita: chiamare il 112 oppure provare a spostarla (errore registrato, la partita continua) */
  function sceltaFerito(pe, idx) {
    mostraScelte(D.FERITO.domanda, D.FERITO.scelte, function (sc) {
      if (sc.id === 'chiama') {
        pe.stato = 'ok112'; dire(D.MSG.ferito112, 'bene', pe.def.why);
        var vf = G.punti['p' + idx]; vf.pt = vf.max; vf.esito = 'si'; vf.perche = pe.def.why; vf.f = 'DPC';
        tappa('Chiamato il 112 per la persona ferita');
      } else {
        dire(D.MSG.feritoSpostato, 'male', D.FERITO.perche);
        G.feritoSpostato = true;
        G.daRivedere.push({ quando: quandoOra(), testo: 'C\'è stato un tentativo di spostare la persona ferita.', fare: 'Non si sposta: si chiama il 112 e si resta vicino.', perche: D.FERITO.perche, f: D.FERITO.f });
      }
      aggiornaHud();
    });
  }

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function fonte(f) { return f && D.FONTI[f] ? D.FONTI[f] : ''; }

  /* fine della partita: «area» (arrivo), «uscita» (finita dal menu). Le sconfitte passano da erroreDecisivo() */
  function finisci(motivo) {
    if (!G || G.fine) return;
    G.fine = true; G.telAperto = false; G.pausa = false;
    window.cancelAnimationFrame(rafId); rafId = 0;
    inp.sx = inp.dx = inp.su = inp.giu = inp.salto = inp.azione = false;
    mostraFine(motivo === 'area' ? 'vittoria' : 'conclusa');
  }

  /* voci per la schermata di fine: cose fatte bene, errori in più, cose da rivedere */
  function vociFine() {
    var bene = [], daRivedere = G.daRivedere.slice();
    if (G.punti.riparo.esito === 'si' || (G.scossaOra && G.scossaOra.tipo === 'scossa' && G.scossaOra.riparoOk)) bene.push('Riparo valido durante la scossa.');
    if (G.gasChiuso && !G.sc.gasFuga) bene.push('Gas chiuso prima di uscire.');
    if (G.gasChiuso && G.sc.gasFuga) bene.push('Perdita di gas: rubinetto chiuso.');
    if (G.scarpeMesse && G.sc.scalzo) bene.push('Scarpe messe prima di uscire.');
    if (G.luceChiusa && !G.sc.gasFuga) bene.push('Luce staccata dall\'interruttore generale.');
    G.persone.forEach(function (pe) { if (pe.stato === 'arrivato' || pe.stato === 'ok112' || pe.stato === 'segue') bene.push(pe.tipo === 'ferito' ? 'Chiamato il 112 per la persona ferita.' : 'Aiuto dato: ' + pe.def.nome + '.'); });
    if (G.areaPresa) bene.push('Area di attesa ' + G.M.area.id + ' raggiunta.');
    if (G.riparoFalso && G.punti.riparo.esito !== 'si') daRivedere.unshift({ quando: G.riparoFalso.quando, testo: G.riparoFalso.dove2 === D.DOVE_RIPARO.nulla ? 'Durante la scossa ci si è abbassati senza nulla sopra.' : 'Riparo ' + G.riparoFalso.dove2 + ': non è un riparo valido.', fare: D.COLPI.oggetto.fare, perche: G.riparoFalso.perche, f: 'INR' });
    if (G.uscitoUnaVolta || G.areaPresa) {
      if (!G.gasChiuso) daRivedere.push({ quando: 'Prima di uscire', testo: 'Il gas è rimasto aperto.', fare: 'Prima di uscire si chiudono gas, acqua e luce.', perche: D.REGOLE[3].s, f: 'INR' });
      if (G.punti.luce && !G.luceChiusa) daRivedere.push({ quando: 'Prima di uscire', testo: 'La luce non è stata staccata.', fare: 'Prima di uscire si chiudono gas, acqua e luce.', perche: D.REGOLE[3].s, f: 'INR' });
      G.persone.forEach(function (pe) {
        if (pe.stato === 'attesa' && !pe.def.animale) daRivedere.push({ quando: 'Dopo la scossa', testo: pe.tipo === 'ferito' ? 'Per la persona ferita non è stato chiamato il 112.' : 'Nella partita non siete usciti insieme: ' + pe.def.nome + ' non era con te.', fare: pe.tipo === 'ferito' ? 'Si chiama il 112 e non si sposta la persona.' : 'Si controlla come stanno le persone vicine, si chiede come aiutarle e si esce insieme.', perche: pe.def.why, f: pe.def.f });
      });
    }
    return { bene: bene, daRivedere: daRivedere };
  }

  function mostraFine(esito) {
    var M = G.M, sc = G.sc, v = vociFine(), dec = G.decisivo, e, o;
    /* i punti non si mostrano (niente classifiche alla LIM): restano solo nel salvataggio locale dei progressi */
    var pt = totale(), mx = massimo();
    if (window.GiochiPC && typeof window.GiochiPC.salvaRisultato === 'function') { try { window.GiochiPC.salvaRisultato(ID_GIOCO, pt, mx); } catch (er) { /* salvataggio non disponibile */ } }
    var altri = G.colpi.map(function (c) { return c.quando + ', ' + c.dove.toLowerCase() + ': ' + c.descr; });
    if (esito === 'sconfitta' && dec) {
      e = D.ESITI[dec.chiave];
      o = { esito: 'sconfitta', titolo: e.titolo, dettaglio: e.regola };
      if (dec.chiave === 'cuori') {
        var ult = G.colpi[G.colpi.length - 1] || { quando: dec.quando, dove: dec.dove, descr: '', fare: D.COLPI.generico.fare, perche: D.REGOLE[0].d, f: 'INR' };
        o.momento = { quando: ult.quando, dove: ult.dove, azione: 'Terzo pericolo non gestito. ' + ult.descr };
        o.fare = ult.fare; o.perche = ult.perche; o.fonte = fonte(ult.f);
        altri = altri.slice(0, -1);
      } else {
        o.momento = { quando: dec.quando, dove: dec.dove, azione: e.azione };
        o.fare = dec.chiave === 'fuori' ? riparoPiuVicino(G.ultimaDentro) : e.fare;
        o.perche = e.perche; o.fonte = fonte(e.f);
      }
      o.ricordare = e.ricordare;
    } else {
      e = D.ESITI[esito === 'vittoria' ? 'area' : 'uscita'];
      o = { esito: esito, titolo: e.titolo };
      var primo = G.colpi[0] ? { quando: G.colpi[0].quando, dove: G.colpi[0].dove, testo: G.colpi[0].descr, fare: G.colpi[0].fare, perche: G.colpi[0].perche, f: G.colpi[0].f } : v.daRivedere[0];
      if (primo) {
        o.momento = { quando: primo.quando, dove: primo.dove, azione: primo.testo };
        o.fare = primo.fare; o.perche = primo.perche; o.fonte = fonte(primo.f);
        if (G.colpi[0]) altri = altri.slice(1); else v.daRivedere = v.daRivedere.slice(1);
      } else if (esito === 'vittoria') { o.perche = e.tutto; o.fonte = fonte('INR'); }
      o.ricordare = e.ricordare;
    }
    o.altri = v.daRivedere.map(function (r) { return r.testo + ' ' + r.fare; }).concat(altri);
    o.bene = v.bene;
    o.diario = G.diario.map(function (d) { return d.quando + ' · ' + d.testo + (d.perche ? ' (Perché: ' + d.perche + ')' : ''); });
    var tp = G.tappe.length > 6 ? G.tappe.slice(0, 5).concat(G.tappe.slice(-1)) : G.tappe;
    o.linea = tp.map(function (t) { return { quando: t.quando, testo: t.testo }; });
    var scen = 'Scenario di questa partita: ' + sc.ed.nome + ', ' + pianoNome(M.start.piano) + ' (' + G.ctxIniz.stanza.toLowerCase() + '), ' + sc.momento.nome + ', ' + sc.attivita + '. ' +
      (sc.scalzo ? 'Eri scalzo. ' : '') + (M.uscite.some(function (u) { return u.bloccata; }) ? 'Un\'uscita era bloccata. ' : '') + (sc.gasFuga ? 'C\'era una perdita di gas. ' : '') +
      (sc.replica ? 'In questa partita c\'era una replica (una scossa che arriva dopo la prima). ' : '') + 'Area di attesa più vicina: ' + M.area.id + ', ' + M.area.nome + ' (circa ' + M.area.distM + ' m in linea d\'aria).';
    var modoTxt = 'Modalità: ' + (G.modo0 === 'aiuto' ? 'Con aiuto' : 'Libera') + (O.modo !== G.modo0 ? ' (poi ' + (O.modo === 'aiuto' ? 'Con aiuto' : 'Libera') + ')' : '') + '. Aiuti visivi: ' + (G.aiuti0 || G.aiutoPasso ? 'attivi' : 'non attivi') + '.';
    o.sezioni = [{ titolo: 'Lo scenario di questa partita', html: '<p>' + esc(scen) + '</p><p>' + esc(modoTxt) + '</p><p>' + esc(D.CLASSIFICAZIONE) + '</p>' }];
    o.protezioneCivile = true;
    o.corsi = { testo: 'Formazione e corsi della Protezione Civile', href: '/formazione/' };
    o.codice = 'Codice della partita: ' + sc.seed;
    var seme = sc.seed;
    o.riprova = function () { inizia(seme); };
    o.nuovo = function () { inizia(); };
    o.conAiuto = function () { O.modo = 'aiuto'; salvaOpzioni(); inizia(seme); };
    o.attestato = { idGioco: ID_GIOCO };
    o.esci = { testo: 'Torna ai giochi', href: '../index.html' };
    banner(null);
    $('game').classList.add('hide'); $('end').classList.remove('hide'); document.body.classList.remove('fdt-in-gioco');
    if (window.EsitoPartita) window.EsitoPartita.mostra('#end-esito', o);
  }

  /* ======================================================================
   * TELA, CICLO DI GIOCO
   * ====================================================================== */
  function ridimensiona() {
    if (!canvas) return;
    var cont = $('scena'), disp = cont.clientWidth || VW;
    var ih = window.innerHeight, due = window.matchMedia && window.matchMedia('(min-width: 700px) and (max-height: 640px)').matches;
    var maxH = due ? Math.max(200, ih - 200) : Math.max(200, Math.min(Math.round(ih * 0.6), ih - 330));
    var w = Math.max(240, Math.min(disp, Math.round(maxH * VW / VH)));
    canvas.style.width = w + 'px'; canvas.style.height = Math.round(w * VH / VW) + 'px';
    canvas.style.margin = '0 auto';
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var nw = Math.max(240, Math.round(w * dpr)), nh = Math.round(nw * VH / VW);
    if (canvas.width !== nw || canvas.height !== nh) { canvas.width = nw; canvas.height = nh; }
    scala = canvas.width / VW;
    if (G) render();
  }

  function render() {
    disegna();
    if (G && scossaAttiva()) {
      /* segnale fisso, senza lampeggi: cornice ambra attorno alla scena durante la scossa */
      ctx.setTransform(scala, 0, 0, scala, 0, 0);
      ctx.strokeStyle = '#E5A13A'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, VW - 8, VH - 8);
      ctx.fillStyle = '#7a4a00'; ctx.fillRect(VW / 2 - 70, 8, 140, 18);
      testo(G.scossaOra.tipo === 'replica' ? 'REPLICA' : 'SCOSSA', VW / 2, 21, '#fff', 12, 'center');
    }
  }

  var PASSO_FISSO = 1 / 60;
  function ciclo(ts) {
    rafId = window.requestAnimationFrame(ciclo);
    if (!G || G.fine) return;
    var dtReale = Math.min(0.1, (ts - ultimoT) / 1000); ultimoT = ts;
    if (!G.pausa) {
      acc += dtReale;
      var n = 0;
      while (acc >= PASSO_FISSO && n < 6 && !G.pausa) { aggiorna(PASSO_FISSO); acc -= PASSO_FISSO; n++; if (G.fine) return; }
      if (n === 6) acc = 0;
      if (Math.floor(G.t * 4) !== G.ultimoHud) { G.ultimoHud = Math.floor(G.t * 4); aggiornaHud(); }
    }
    render();
  }

  function impostaPausa(si) {
    if (!G || G.fine || G.telAperto || G.aiutoAperto) return;
    G.pausa = si;
    var ov = $('overlay-pausa');
    if (si) { mostraModoPausa(); ov.classList.remove('hide'); $('btn-riprendi').focus(); }
    else { ov.classList.add('hide'); ultimoT = performance.now(); acc = 0; try { $('scena').focus({ preventScroll: true }); } catch (e) { $('scena').focus(); } }
  }

  /* ======================================================================
   * COMANDI
   * ====================================================================== */
  function tastoPremuto(nome, giu) {
    if (!G || G.fine || (G.pausa && giu)) return;
    var modoTocco = O.tocco;
    if (nome === 'sx' || nome === 'dx') {
      var d = nome === 'sx' ? -1 : 1;
      if (modoTocco) { if (giu) { dirTocco.x = dirTocco.x === d ? 0 : d; dirTocco.y = 0; } }
      else { inp[nome] = giu; }
    } else if (nome === 'su') {
      if (giu) {
        if (modoTocco) {
          if (zonaScala(G.p.x) || G.p.climb) { dirTocco.y = dirTocco.y === -1 ? 0 : -1; dirTocco.x = 0; }
          else inp.salto = true;
        } else { inp.su = true; inp.salto = true; }
      } else inp.su = false;
    } else if (nome === 'giu') {
      if (modoTocco) { if (giu) { dirTocco.y = dirTocco.y === 1 ? 0 : 1; dirTocco.x = 0; } }
      else inp.giu = giu;
    } else if (nome === 'azione') {
      if (giu) inp.azione = true;
    }
  }

  function collegaComandi() {
    var mappa = { 'c-sx': 'sx', 'c-dx': 'dx', 'c-su': 'su', 'c-giu': 'giu', 'c-azione': 'azione' };
    Object.keys(mappa).forEach(function (id) {
      var b = $(id), nome = mappa[id], attivoPointer = false;
      b.addEventListener('pointerdown', function (e) {
        e.preventDefault(); attivoPointer = true;
        try { b.setPointerCapture(e.pointerId); } catch (x) { /* non supportato */ }
        b.classList.add('premuto'); tastoPremuto(nome, true);
      });
      var su = function (e) { if (!attivoPointer) return; attivoPointer = false; b.classList.remove('premuto'); tastoPremuto(nome, false); };
      b.addEventListener('pointerup', su); b.addEventListener('pointercancel', su); b.addEventListener('lostpointercapture', su);
      /* attivazione da tastiera o tecnologie assistive (Invio / Spazio sul pulsante): un gesto singolo */
      b.addEventListener('click', function (e) {
        if (e.detail !== 0) return; /* i clic veri del mouse/tocco sono già gestiti da pointerdown */
        if (nome === 'sx' || nome === 'dx') { var d = nome === 'sx' ? -1 : 1; dirTocco.x = dirTocco.x === d ? 0 : d; dirTocco.y = 0; }
        else if (nome === 'su') { if (zonaScala(G.p.x) || G.p.climb) { dirTocco.y = dirTocco.y === -1 ? 0 : -1; dirTocco.x = 0; } else inp.salto = true; }
        else if (nome === 'giu') { dirTocco.y = dirTocco.y === 1 ? 0 : 1; dirTocco.x = 0; }
        else if (nome === 'azione') inp.azione = true;
      });
      b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    });
    var tela = $('tela');
    tela.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    document.addEventListener('keydown', function (e) {
      if (!G || G.fine || $('game').classList.contains('hide')) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target, tag = t && t.tagName;
      var k = e.key, gestito = true;
      if (k === 'Tab' && (G.pausa || G.telAperto)) {
        /* finestra aperta: il Tab resta dentro la finestra */
        var fin = $(G.telAperto ? 'pannello-tel' : (G.aiutoAperto ? 'pannello-aiuto' : 'overlay-pausa')), bt = Array.prototype.slice.call(fin.querySelectorAll('button, summary'));
        if (bt.length) {
          var ix = bt.indexOf(document.activeElement), nx = e.shiftKey ? (ix <= 0 ? bt.length - 1 : ix - 1) : (ix < 0 || ix === bt.length - 1 ? 0 : ix + 1);
          bt[nx].focus(); e.preventDefault();
        }
        return;
      }
      if (k === 'p' || k === 'P' || k === 'Escape') { if (!G.telAperto) impostaPausa(!G.pausa); else gestito = false; if (gestito) e.preventDefault(); return; }
      if (G.pausa) return;
      /* sui pulsanti, Invio e Spazio attivano il pulsante: non li rubo */
      var suPulsante = tag === 'BUTTON' || tag === 'SELECT' || tag === 'INPUT' || tag === 'A';
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') { if (!e.repeat || true) inp.sx = true; }
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') inp.dx = true;
      else if (k === 'ArrowUp' || k === 'w' || k === 'W') { if (!inp.su) inp.salto = true; inp.su = true; }
      else if (k === 'ArrowDown' || k === 's' || k === 'S') inp.giu = true;
      else if ((k === ' ' || k === 'Spacebar') && !suPulsante) { if (!e.repeat) { if (zonaScala(G.p.x) || G.p.climb) inp.su = true; else inp.salto = true; } }
      else if ((k === 'Enter' || k === 'e' || k === 'E') && !suPulsante) { if (!e.repeat) inp.azione = true; }
      else gestito = false;
      if (gestito) e.preventDefault();
    });
    document.addEventListener('keyup', function (e) {
      var k = e.key;
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') inp.sx = false;
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') inp.dx = false;
      else if (k === 'ArrowUp' || k === 'w' || k === 'W') inp.su = false;
      else if (k === 'ArrowDown' || k === 's' || k === 'S') inp.giu = false;
      else if (k === ' ' || k === 'Spacebar') inp.su = false;
    });
    window.addEventListener('blur', function () { inp.sx = inp.dx = inp.su = inp.giu = false; });
    document.addEventListener('visibilitychange', function () { if (document.hidden && G && !G.fine && !G.pausa) impostaPausa(true); });
    $('btn-pausa').addEventListener('click', function () { impostaPausa(true); });
    $('btn-riprendi').addEventListener('click', function () { impostaPausa(false); });
    $('btn-esci-pausa').addEventListener('click', function () { $('overlay-pausa').classList.add('hide'); G.pausa = false; finisci('uscita'); });
    /* cambio di modalità dal menu, senza perdere la partita */
    $('btn-cambia-modo').addEventListener('click', function () {
      O.modo = conAiuto() ? 'libera' : 'aiuto'; salvaOpzioni(); mostraModoPausa(); mostraOpzioni();
      if (G) { annota('Modalità cambiata: ' + (conAiuto() ? 'Con aiuto' : 'Libera') + '.'); aggiornaHud(); }
    });
    $('btn-aiuto-riprova').addEventListener('click', chiudiAiuto);
  }

  /* ======================================================================
   * AVVIO E SCHERMATA INIZIALE
   * ====================================================================== */
  /* le regole restano consultabili sempre, anche in «Libera»: sono regole, non correzioni */
  function riempiRegole() {
    ['elenco-regole', 'regole-pausa'].forEach(function (id) {
      var ul = $(id);
      if (!ul) return;
      while (ul.firstChild) ul.removeChild(ul.firstChild);
      D.REGOLE.forEach(function (r) {
        var li = document.createElement('li');
        var st = document.createElement('strong'); st.textContent = r.t + '. ';
        li.appendChild(st); li.appendChild(document.createTextNode(r.d));
        var f = document.createElement('span'); f.className = 'fdt-fonte'; f.textContent = 'Fonte: ' + D.FONTI[r.f]; li.appendChild(f);
        ul.appendChild(li);
      });
    });
  }

  function salvaOpzioni() { lsSet(LS_OPT, { modo: O.modo, tempo: O.tempo, aiuti: O.aiuti, tocco: O.tocco, fermo: O.fermo, vel: O.vel }); }
  function leggiOpzioni() {
    O.modo = $('opt-modo-aiuto').checked ? 'aiuto' : 'libera';
    O.tempo = $('opt-tempo').value || 'normale'; O.aiuti = $('opt-aiuti').checked; O.tocco = $('opt-tocco').checked;
    O.fermo = $('opt-fermo').checked; O.vel = parseFloat($('opt-vel').value) || 1;
    salvaOpzioni();
  }
  function mostraOpzioni() {
    $('opt-modo-aiuto').checked = conAiuto(); $('opt-modo-libera').checked = !conAiuto();
    $('opt-tempo').value = O.tempo; $('opt-aiuti').checked = !!O.aiuti; $('opt-tocco').checked = !!O.tocco;
    $('opt-fermo').checked = !!O.fermo; $('opt-vel').value = String(O.vel);
    if ($('opt-vel').value === '') $('opt-vel').value = '1';
    if ($('opt-tempo').value === '') $('opt-tempo').value = 'normale';
  }
  function mostraModoPausa() {
    $('pausa-modo').textContent = conAiuto() ? 'Con aiuto' : 'Libera';
    $('btn-cambia-modo').textContent = conAiuto() ? 'Passa a «Libera»' : 'Passa a «Con aiuto»';
  }

  /* seme: rigioca lo stesso caso (Riprova); senza seme, un caso nuovo */
  function inizia(seme) {
    if (!LUOGHI) return;
    if (!$('intro').classList.contains('hide')) leggiOpzioni();
    if (typeof seme !== 'number') seme = undefined;
    nuovaPartita(seme);
    canvas.classList.remove('fdt-grigio');
    $('pannello-aiuto').classList.add('hide');
    $('intro').classList.add('hide'); $('end').classList.add('hide'); $('game').classList.remove('hide'); document.body.classList.add('fdt-in-gioco');
    $('overlay-pausa').classList.add('hide'); $('pannello-tel').classList.add('hide');
    $('msg').textContent = ''; $('msg').className = 'fdt-msg';
    banner(null);
    $('dove').textContent = '';
    ridimensiona();
    var c = G.ctxIniz;
    dire('Sei ' + c.pianoTxt + ' (' + c.stanza.toLowerCase() + '), ' + c.momento + ': ' + c.attivita + '. Tutto tranquillo. Guarda dove ti puoi riparare e che cosa potrebbe cadere.', 'info');
    puntiVisti = null; polvereDeco = [];
    aggiornaHud(); aggiornaDove(); render();
    ultimoT = performance.now(); acc = 0;
    window.cancelAnimationFrame(rafId); rafId = window.requestAnimationFrame(ciclo);
    try { $('game').scrollIntoView({ block: 'start' }); } catch (e) { /* vecchi browser */ }
    $('scena').setAttribute('tabindex', '-1');
    try { $('scena').focus({ preventScroll: true }); } catch (e) { $('scena').focus(); }
  }

  function init() {
    canvas = $('tela'); ctx = ctxScena = canvas.getContext('2d');
    riempiRegole(); mostraOpzioni(); collegaComandi();
    window.addEventListener('resize', ridimensiona);
    if (window.ResizeObserver) new ResizeObserver(ridimensiona).observe($('scena'));
    $('start-btn').addEventListener('click', function () { inizia(); });
    /* pulsante della copertina: non fa partire il gioco, porta alla modalità, alle opzioni e al pulsante «Inizia»;
       lo scorrimento è immediato, così il fuoco va su un pulsante già visibile (17/12/2026) */
    var cop = $('start-cop');
    if (cop) cop.addEventListener('click', function () {
      /* si porta in vista il blocco più alto che entra nello schermo insieme al pulsante Inizia
         (opzioni, poi scelta della modalità); se non entra niente, il pulsante resta in fondo alla vista */
      var bt = $('start-btn'), blocchi = [document.querySelector('.fdt-opzioni'), $('modi')], k, el, rb, re, fatto = false;
      for (k = 0; k < blocchi.length && !fatto; k++) {
        el = blocchi[k]; if (!el) continue;
        rb = bt.getBoundingClientRect(); re = el.getBoundingClientRect();
        if (rb.bottom - re.top <= window.innerHeight - 16) { try { window.scrollBy({ top: re.top - 8, left: 0, behavior: 'instant' }); } catch (e) { window.scrollBy(0, re.top - 8); } fatto = true; }
      }
      if (!fatto) { try { bt.scrollIntoView({ block: 'end' }); } catch (e) { bt.scrollIntoView(false); } }
      try { bt.focus({ preventScroll: true }); } catch (e) { bt.focus(); }
    });
    $('start-btn').disabled = true;
    fetch(LUOGHI_URL, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('luoghi'); return r.json(); }).then(function (j) {
      LUOGHI = j; $('start-btn').disabled = false;
    }).catch(function () {
      var er = $('intro-errore'); er.textContent = 'Non riesco a leggere le mappe di Genzano. Ricarica la pagina; se il problema resta, riprova più tardi.'; er.classList.remove('hide');
    });
  }

  /* gancio per le prove automatiche: espone lo stato, non cambia il gioco */
  window.FuggaTerremoto = {
    dir: function () { return { x: dirTocco.x, y: dirTocco.y }; },
    stato: function () {
      if (!G) return null;
      var M = G.M, p = G.p;
      return {
        fase: G.fase, t: G.t, fine: G.fine, pausa: G.pausa, salute: G.salute, punti: totale(), scossa: !!scossaAttiva(),
        p: { x: p.x, y: p.y, piano: p.piano, climb: p.climb, coperto: !!p.coperto, onGround: p.onGround },
        dentro: dentroEdificio(p.x), fuori: G.fuori, areaPresa: G.areaPresa, telAperto: !!G.telAperto,
        edificio: G.sc.tipoId, nPiani: M.nPiani, firma: G.sc.firma, seed: G.sc.seed, XB: M.XB, WB: M.WB, G: M.G, W: M.W,
        area: M.area, lato: M.lato, start: M.start,
        scale: M.scale.map(function (s) { return { x0: s.x0, x1: s.x1, lesa: s.lesa }; }),
        muri: M.muri.map(function (m) { return { x: m.x, portante: m.portante }; }),
        uscite: M.uscite.map(function (u) { return { lato: u.lato, x: u.x, bloccata: u.bloccata }; }),
        oggetti: M.oggetti.map(function (o) { return { id: o.id, cat: o.cat, x: o.x, w: o.w, piano: o.piano, caduto: o.caduto }; }),
        persone: G.persone.map(function (pe) { return { tipo: pe.tipo, x: pe.x, piano: pe.piano, stato: pe.stato }; }),
        ostacoli: M.ostacoli.map(function (o) { return { tipo: o.tipo, x0: o.x0, x1: o.x1 }; }),
        interni: G.ostacoliInterni.map(function (o) { return { x0: o.x0, x1: o.x1, piano: o.piano }; }),
        segmenti: M.segmenti.map(function (s) { return { x0: s.x0, x1: s.x1, tipo: s.tipo }; }),
        gasChiuso: G.gasChiuso, luceChiusa: G.luceChiusa, scarpeMesse: G.scarpeMesse, scalzo: G.sc.scalzo, replica: G.sc.replica, replicaFatta: G.replicaFatta,
        azione: interazione() && interazione().tipo, zonaScala: !!zonaScala(p.x), opz: O
      };
    }
  };

  /* solo con ?seme=N (prove automatiche): provoca una ferita per provare la fine della partita */
  /* solo con ?seme=N: comandi per il giocatore automatico della prova di equità (fa avanzare il gioco a passi fissi) */
  if (SEME_FISSO !== null) window.FuggaTerremoto.prova = {
    G: function () { return G; }, inp: inp, dirTocco: dirTocco, D: D,
    ferma: function () { window.cancelAnimationFrame(rafId); rafId = 0; },
    passi: function (n) { for (var i = 0; i < n; i++) { if (!G || G.fine || G.pausa) break; aggiorna(1 / 60); } },
    riparoVicino: function () { return G ? riparoVicino() : null; },
    interazione: function () { return G ? interazione() : null; },
    zonaScala: function (x) { return zonaScala(x); },
    livello: function (y) { return livelloEsatto(y); },
    disegna: function () { render(); },
    scritte: function () { return rettiScritte.slice(); },
    margini: function () { return { alto: margini.alto, basso: margini.basso }; }
  };
  if (SEME_FISSO !== null) window.FuggaTerremoto.ferisci = function () { if (G) { G.invul = 0; colpisci('Prova: ferita provocata.', 'prova automatica', 'prova'); } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
