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
  var O = Object.assign({ senzaFretta: false, aiuti: giocate < 2, tocco: tocco, fermo: riduciMovimento, vel: 1 }, lsGet(LS_OPT, {}));
  if (giocate < 2) O.aiuti = true;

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
  function nuovaPartita() {
    var sc = sceltaScenario();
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
      trail: [], persone: M.persone, msgLog: [],
      tCalma: 0,
      rt: new Rng(mescola(sc.seed, 777)),
      ev: null, scossaOra: null, replicaFatta: false, replicaT: 0, 
      fuori: false, hitContatore: 0, cam: { x: 0, y: 0 }, particelle: [], gasChiuso: false, luceChiusa: !!sc.gasFuga, scarpeMesse: !sc.scalzo,
      gasT: 0, durante: true, durOk: true, ferite: 0, notiziaFinale: [], tScossaFine: 0, areaPresa: false, telefonoFatto: false,
      ostacoliInterni: sc.macerieInterne.map(function (o) { return Object.assign({}, o); }),
      bannerT: 0, dirUltima: 1, shakeX: 0, shakeY: 0, statoMsg: ''
    };
    G.tCalma = O.senzaFretta ? G.rt.range(8, 12) : G.rt.range(4.5, 8);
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
  function dire(testo, tipo, perche) {
    var el = $('msg');
    while (el.firstChild) el.removeChild(el.firstChild);
    var s = document.createElement('span');
    s.textContent = testo;
    el.appendChild(s);
    if (perche) { var pp = document.createElement('span'); pp.className = 'fdt-perche'; pp.textContent = 'Perché: ' + perche; el.appendChild(pp); }
    el.className = 'fdt-msg ' + (tipo || 'info');
    if (G) G.msgLog.push(testo);
  }
  function allarme(t) { $('allarme').textContent = ''; window.setTimeout(function () { $('allarme').textContent = t; }, 30); }
  function banner(testo, cls) {
    var b = $('banner');
    if (!testo) { b.classList.add('hide'); b.textContent = ''; return; }
    b.textContent = testo; b.className = 'fdt-banner ' + (cls || '');
  }

  /* ======================================================================
   * REGOLE DELLA PARTITA
   * ====================================================================== */
  function colpisci(msg, perche) {
    if (G.invul > 0 || G.fine) return false;
    G.salute--; G.invul = 1.3; G.ferite++;
    dire(msg, 'male', perche);
    aggiornaHud();
    if (G.salute <= 0) { dire(D.MSG.ferite, 'male'); finisci('ferito'); }
    return true;
  }

  function scossaAttiva() { return G.scossaOra && G.scossaOra.attiva; }

  function avviaScossa(tipo) {
    var rt = G.rt, M = G.M, dur, ev = [], k;
    if (tipo === 'scossa') dur = O.senzaFretta ? rt.range(20, 25) : rt.range(11, 15);
    else dur = O.senzaFretta ? rt.range(9, 11) : rt.range(5, 6.5);
    G.scossaOra = { tipo: tipo, t: 0, dur: dur, attiva: true, ev: ev, riparoOk: false, generico: false };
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
      if (p.x > z.x0 && p.x < z.x1 && !okRiparo) colpisci('Ti colpisce: ' + e.o.def.nome.toLowerCase() + '.', e.o.def.why);
      else if (p.x > z.x0 && p.x < z.x1 && okRiparo && e.o.cat === 'trappola') colpisci('Il vetro si rompe sotto di te.', e.o.def.why);
    } else if (e.tipo === 'centro') {
      var cc = M.cols[e.col];
      emettiPolvere(cc.x + cc.w / 2, M.S(e.piano) - CEIL + 10, 10);
      if (pianoDaY(p.y) === e.piano && dentroEdificio(p.x) && p.x > cc.x + cc.w / 2 - 60 && p.x < cc.x + cc.w / 2 + 60 && !okRiparo) colpisci(D.MSG.centro, D.REGOLE[0].d);
    } else if (e.tipo === 'generico') {
      if (dentroEdificio(p.x) && !okRiparo) colpisci('Senza un riparo ti arrivano addosso oggetti e pezzi di soffitto.', D.REGOLE[0].d);
    } else if (e.tipo === 'segmento') {
      e.sg.caduto = true;
      emettiPolvere((e.sg.x0 + e.sg.x1) / 2, M.G - 60, 12);
      if (!dentroEdificio(p.x) && p.x > e.sg.x0 && p.x < e.sg.x1) { G.replicaHit = true; colpisci('Ti cade addosso qualcosa: tegole, rami o un lampione.', 'Fuori ci si allontana da edifici, alberi, lampioni e linee elettriche.'); }
    }
  }

  function zonaOggetto(o) { var d = o.def; return { x0: o.x - (d.zl || 0) * TS, x1: o.x + o.w + (d.zr || 0) * TS }; }

  function emettiPolvere(x, y, n) {
    for (var i = 0; i < n; i++) G.particelle.push({ x: x + (G.rt.next() - 0.5) * 50, y: y + (G.rt.next() - 0.5) * 20, vy: 40 + G.rt.next() * 60, vx: (G.rt.next() - 0.5) * 30, vita: 0.9 + G.rt.next() * 0.6 });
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
      G.tReplica = G.t + (G.sc.replica ? (O.senzaFretta ? G.rt.range(22, 32) : G.rt.range(14, 24)) : 1e9);
      /* odore di gas */
      if (G.sc.gasFuga) { G.gasAttivo = true; }
      /* macerie visibili dentro */
      dire(G.sc.gasFuga ? D.MSG.scossaFineGas : D.MSG.scossaFine, 'bene');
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
        if (!it.r) { dire(D.MSG.nonRiparo, 'male', D.REGOLE[0].d); break; }
        if (!it.r.valido) {
          dire(it.r.tipo === 'porta' ? D.MSG.tramezzo : 'Il tavolino è di vetro: non regge, e il vetro ti ferirebbe. Cerca altrove.', 'male', it.r.tipo === 'porta' ? D.REGOLE[0].d : D.ARREDI.tavolino.why); break;
        }
        p.coperto = { valido: true, r: it.r };
        p.vx = 0;
        G.scossaOra.riparoOk = true;
        dire(D.MSG.riparato, 'bene', it.r.tipo === 'porta' ? 'Il vano di una porta in un muro portante regge ciò che cade.' : it.r.o.def.why);
        break;
      case 'ascensore':
        if (scossaAttiva()) { colpisci(D.MSG.ascensoreDurante, D.REGOLE[2].d); G.durOk = false; }
        else { dire(D.MSG.ascensoreDopo, 'male', D.REGOLE[2].d); }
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
          pe.stato = 'ok112'; dire(D.MSG.ferito112, 'bene', pe.def.why);
          var vf = G.punti['p' + idx]; vf.pt = vf.max; vf.esito = 'si'; vf.perche = pe.def.why; vf.f = 'DPC';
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
    if (G.scossaOra && G.scossaOra.attiva) {
      var sc = G.scossaOra; sc.t += dt;
      while (sc.ev.length && sc.ev[0].t <= sc.t) eventoScossa(sc.ev.shift());
      if (sc.t >= sc.dur && !G.fine) fineScossa();
    }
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
    if (inp.azione) { inp.azione = false; azioneRichiesta(); }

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
      if (!(seguaci().some(function (pe) { return pe.tipo === 'disabilita'; }))) { entraScala(zs); }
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

    /* camera */
    var tx = p.x - VW / 2, ty = p.y - VH * 0.62;
    var lo = Math.min(M.G - M.nPiani * FH - 70, M.G + 40 - VH), hi = Math.max(M.G - M.nPiani * FH - 70, M.G + 40 - VH);
    ty = clamp(ty, lo, hi); tx = clamp(tx, -20, M.W - VW + 20);
    G.cam.x += (tx - G.cam.x) * Math.min(1, dt * 7); G.cam.y += (ty - G.cam.y) * Math.min(1, dt * 7);
    G.shakeX = 0; G.shakeY = 0;
    if ((scossaAttiva()) && !movimentoRidotto()) { G.shakeX = (G.rt.next() - 0.5) * 6; G.shakeY = (G.rt.next() - 0.5) * 4; }
    /* particelle */
    for (var i = G.particelle.length - 1; i >= 0; i--) { var pt = G.particelle[i]; pt.vita -= dt; pt.y += pt.vy * dt; pt.x += pt.vx * dt; if (pt.vita <= 0) G.particelle.splice(i, 1); }
    if (Math.floor(G.t * 2) !== G.ultimoDove) { G.ultimoDove = Math.floor(G.t * 2); aggiornaDove(); }
  }

  function entraScala(z) {
    var p = G.p;
    p.climb = true; p.vy = 0; p.vx = 0;
    var lev = livelloEsatto(p.y); if (lev >= 0) p.y = G.M.S(lev);
    p.x = clamp(p.x, z.x0 + 14, z.x1 - 14);
    if (scossaAttiva()) { colpisci(D.MSG.scaleDurante, D.REGOLE[2].d); G.durOk = false; if (G.scossaOra.tipo === 'replica') G.replicaViolazione = true; }
    else if (z.lesa && !z.avvisata) { z.avvisata = true; colpisci(D.MSG.scalaLesa, D.REGOLE[3].s); }
  }

  /* contatti con il mondo: uscite, ostacoli, gas, area */
  function controlliPosizione(dt) {
    var p = G.p, M = G.M;
    var fuori = !dentroEdificio(p.x);
    if (fuori && !G.fuori) {
      G.fuori = true;
      if (scossaAttiva() && G.scossaOra.tipo === 'scossa') { colpisci(D.MSG.fuoriDurante, D.REGOLE[1].d); G.durOk = false; }
      else if (G.fase === 'dopo' || G.fase === 'replica') { G.fase = G.scossaOra && G.scossaOra.attiva ? 'replica' : 'fuori'; }
      if (!G.scarpeMesse && !G.scalzoAvvisato) { G.scalzoAvvisato = true; colpisci(D.MSG.scalzo, D.REGOLE[3].s); }
      if (!G.gasChiuso || !G.luceChiusa) { G.fuoriSenzaImpianti = true; }
      uscitoInfo();
    }
    if (!fuori && G.fuori) { G.fuori = false; if (G.fase === 'fuori') G.fase = 'dopo'; }
    /* odore di gas */
    if (G.gasAttivo && G.fase !== 'calma' && G.fase !== 'scossa') {
      var gas = M.oggetti.filter(function (o) { return o.id === 'gas'; })[0];
      if (gas && pianoDaY(p.y) === gas.piano && Math.abs(p.x - (gas.x + gas.w / 2)) < 110) {
        G.gasT += dt;
        if (!G.gasAvvisato) { G.gasAvvisato = true; dire(D.MSG.gasOdore, 'male', D.REGOLE[3].s); }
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
  function etichetta(t, x, y, occupate) {
    ctx.font = '700 10px system-ui, sans-serif';
    var w = ctx.measureText(t).width + 8, i;
    /* etichette vicine: si impilano verso l'alto invece di coprirsi */
    if (occupate) {
      for (i = 0; i < occupate.length; i++) {
        var q = occupate[i];
        if (x - w / 2 < q.x1 && x + w / 2 > q.x0 && y - 12 < q.y1 && y + 3 > q.y0) { y = q.y0 - 5; i = -1; }
      }
      occupate.push({ x0: x - w / 2, x1: x + w / 2, y0: y - 12, y1: y + 3 });
    }
    ctx.fillStyle = 'rgba(0,31,63,.88)'; ctx.fillRect(x - w / 2, y - 12, w, 15);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(t, x, y);
  }
  /* cartello sopra le porte: testo bianco su fondo pieno, leggibile anche sul muro scuro
     (verde come i cartelli di uscita, rosso per la porta incastrata) */
  function targa(t, x, y, fondo) {
    ctx.font = '700 9px system-ui, sans-serif';
    var w = ctx.measureText(t).width + 8;
    ctx.fillStyle = fondo; ctx.fillRect(x - w / 2, y - 10, w, 13);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(t, x, y);
  }
  /* metri dall'area di attesa a un punto della strada, con la stessa scala per cartelli e testo:
     dalla porta del palazzo al centro dell'area ci sono distM metri (17/12/2026: prima il cartello
     e la riga sotto il gioco usavano scale diverse e davano due numeri) */
  function metriAllArea(x) {
    var M = G.M, a = M.area, mx = (a.x0 + a.x1) / 2, porta = a.lato < 0 ? M.XB : M.XB + M.WB;
    return Math.max(10, Math.round(Math.abs(x - mx) / Math.abs(porta - mx) * a.distM / 10) * 10);
  }
  function tratteggio(x, y, w, h, c) { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.strokeRect(x, y, w, h); ctx.restore(); }

  function disegna() {
    if (!G || !ctx) return;
    var M = G.M, notte = G.sc.momento.notte;
    ctx.setTransform(scala, 0, 0, scala, 0, 0);
    R(0, 0, VW, VH, notte ? '#16263c' : '#cfe3f4');
    /* profilo lontano */
    ctx.save(); ctx.translate(-G.cam.x * 0.35, 0);
    for (var i = 0; i < 40; i++) {
      var bx = i * 90 - 50, bh = 60 + ((i * 53) % 70);
      R(bx, M.G - G.cam.y - bh - 30, 70, bh + 30, notte ? '#22364f' : '#b7cce0');
    }
    ctx.restore();
    ctx.save();
    ctx.translate(Math.round(-G.cam.x + G.shakeX), Math.round(-G.cam.y + G.shakeY));
    disegnaStrada(notte);
    disegnaEdificio(notte);
    disegnaOggetti();
    disegnaOstacoli();
    disegnaPersone();
    disegnaGiocatore();
    G.particelle.forEach(function (pt) { R(pt.x, pt.y, 3, 3, notte ? '#c9d2dc' : '#8c8478'); });
    ctx.restore();
    if (notte) { ctx.fillStyle = 'rgba(8,16,30,.18)'; ctx.fillRect(0, 0, VW, VH); }
  }

  function disegnaStrada(notte) {
    var M = G.M, g = M.G;
    R(-1000, g, M.W + 2000, 12, notte ? '#6b7683' : '#aab4bf');
    R(-1000, g + 12, M.W + 2000, 600, notte ? '#2f3944' : '#59636f');
    for (var x = -200; x < M.W + 200; x += 80) R(x, g + 34, 40, 3, notte ? '#8d98a5' : '#e9edf1');
    M.segmenti.forEach(function (sg) {
      if (sg.x1 < G.cam.x - 60 || sg.x0 > G.cam.x + VW + 60) return;
      var mid = (sg.x0 + sg.x1) / 2, k;
      if (sg.tipo === 'edifici') {
        R(sg.x0, g - 150, sg.x1 - sg.x0, 150, notte ? '#3f5063' : '#b9c4d1');
        R(sg.x0, g - 150, sg.x1 - sg.x0, 8, notte ? '#2f3d4d' : '#8e9bab');
        for (k = sg.x0 + 14; k < sg.x1 - 24; k += 40) { R(k, g - 120, 22, 28, notte ? '#2b3a4b' : '#7f95aa'); R(k, g - 70, 22, 28, notte ? '#2b3a4b' : '#7f95aa'); }
        if (sg.caduto) { R(sg.x0 + 20, g - 12, 40, 12, '#8b8478'); R(sg.x1 - 60, g - 9, 30, 9, '#8b8478'); }
      } else if (sg.tipo === 'alberi') {
        var nA = Math.max(1, Math.floor((sg.x1 - sg.x0) / 110));
        for (k = 0; k < nA; k++) {
          var tx = sg.x0 + (k + 0.5) * (sg.x1 - sg.x0) / nA;
          R(tx - 5, g - 70, 10, 70, '#6a4a2c');
          ctx.fillStyle = notte ? '#2f5a35' : '#4a8c52'; ctx.beginPath(); ctx.arc(tx, g - 90, 34, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.arc(tx - 22, g - 74, 22, 0, 6.3); ctx.fill();
          if (sg.caduto) R(tx + 14, g - 8, 44, 8, '#4a8c52');
        }
      } else if (sg.tipo === 'lampioni') {
        var xs = [sg.x0 + 30, sg.x1 - 30];
        xs.forEach(function (px) { R(px - 3, g - 110, 6, 110, '#4a5663'); R(px - 12, g - 114, 24, 6, '#4a5663'); });
        ctx.strokeStyle = '#26303a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(xs[0], g - 108); ctx.quadraticCurveTo((xs[0] + xs[1]) / 2, g - 90, xs[1], g - 108); ctx.stroke();
        if (sg.caduto) { ctx.strokeStyle = '#111'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xs[0] + 6, g - 4); ctx.quadraticCurveTo(mid, g - 14, xs[1] - 6, g - 4); ctx.stroke(); }
      } else if (sg.tipo === 'aperto') {
        for (k = sg.x0 + 12; k < sg.x1 - 30; k += 52) R(k, g + 20, 28, 3, notte ? '#8d98a5' : '#e9edf1');
        if (!sg.area) { R(mid - 26, g - 20, 52, 5, '#6a4a2c'); R(mid - 24, g - 15, 4, 15, '#6a4a2c'); R(mid + 20, g - 15, 4, 15, '#6a4a2c'); }
      }
      if (sg.area) {
        R(sg.x0, g - 4, sg.x1 - sg.x0, 4, '#2f9d5f');
        for (k = sg.x0 + 6; k < sg.x1 - 6; k += 16) linea(k, g - 4, k + 8, g - 14, '#2f9d5f', 2);
        R(mid - 3, g - 130, 6, 130, '#4a5663');
        R(mid - 56, g - 150, 112, 40, '#0b5cab');
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.strokeRect(mid - 53, g - 147, 106, 34);
        testo('AREA DI ATTESA', mid, g - 133, '#fff', 11, 'center');
        testo(M.area.id + ' · ' + M.area.nome.substring(0, 18), mid, g - 119, '#fff', 9, 'center');
      }
      if ((O.aiuti || G.fase === 'replica') && sg.tipo === 'aperto' && !sg.area && G.fase !== 'calma') {
        tratteggio(sg.x0 + 4, g - 64, sg.x1 - sg.x0 - 8, 64, '#2f9d5f'); testo('spazio aperto', mid, g - 70, '#14633b', 10, 'center');
      }
      if (O.aiuti && (sg.tipo !== 'aperto') && (G.fase === 'replica' || (G.scossaOra && G.scossaOra.tipo === 'replica' && G.scossaOra.attiva))) {
        tratteggio(sg.x0 + 2, g - 150, sg.x1 - sg.x0 - 4, 150, '#b4232f');
      }
    });
    /* segnali di direzione vicino alle uscite */
    [-1, 1].forEach(function (l) {
      var px = l < 0 ? M.XB - 110 : M.XB + M.WB + 110;
      R(px - 2, g - 84, 4, 84, '#4a5663');
      R(px - 40, g - 108, 80, 28, '#0b5cab');
      var punta = M.area.lato === l ? (l < 0 ? '←' : '→') : (l < 0 ? '→' : '←');
      testo('AREA DI ATTESA', px, g - 96, '#fff', 8, 'center');
      testo(punta + '  ' + metriAllArea(px) + ' m', px, g - 85, '#fff', 10, 'center');
    });
  }

  function disegnaEdificio(notte) {
    var M = G.M, g = M.G, nP = M.nPiani, f, i;
    var XB = M.XB, WB = M.WB;
    /* tetto */
    var top = M.S(nP - 1) - CEIL;
    R(XB - 8, top - 20, WB + 16, 20, notte ? '#34475c' : '#6c7f93');
    /* stanze */
    var bgA = notte ? '#2d3f55' : '#e8eef5', bgB = notte ? '#33475f' : '#dfe8f1';
    for (f = 0; f < nP; f++) {
      var Sf = M.S(f);
      M.cols.forEach(function (cc, ci) {
        R(cc.x, Sf - CEIL, cc.w, CEIL, ci % 2 ? bgA : bgB);
        R(cc.x, Sf - 7, cc.w, 7, notte ? '#273649' : '#c8d3df');
      });
      /* solai */
      if (f >= 1) M.solidi.forEach(function (s) { if (s.t === 'solaio' && Math.abs(s.y0 - Sf) < 1) R(s.x0, s.y0, s.x1 - s.x0, SLAB, '#4a5a6b'); });
      if (f >= 1) { R(XB, Sf - CEIL, MURO, CEIL, '#2a3a4c'); R(XB + WB - MURO, Sf - CEIL, MURO, CEIL, '#2a3a4c'); }
    }
    /* muri esterni al piano terra: architrave e porte */
    R(XB, g - CEIL, MURO, CEIL - PORTA_H, '#2a3a4c'); R(XB + WB - MURO, g - CEIL, MURO, CEIL - PORTA_H, '#2a3a4c');
    M.uscite.forEach(function (u) {
      var ux = u.lato < 0 ? XB : XB + WB - MURO;
      R(ux, g - PORTA_H, MURO, PORTA_H, notte ? '#26364a' : '#c9d3de');
      if (u.bloccata) {
        R(ux - 2, g - PORTA_H, MURO + 4, PORTA_H, '#7a5230');
        linea(ux, g - PORTA_H + 6, ux + MURO, g - 6, '#3a2410', 3); linea(ux + MURO, g - PORTA_H + 6, ux, g - 6, '#3a2410', 3);
        targa('incastrata', ux + MURO / 2, g - PORTA_H - 6, '#8a1f28');
      } else {
        R(ux + (u.lato < 0 ? -10 : MURO), g - PORTA_H, 10, PORTA_H, '#9a6b3c');
        targa('USCITA', ux + MURO / 2, g - PORTA_H - 6, '#17723f');
      }
    });
    /* muri interni con vano porta */
    for (f = 0; f < nP; f++) {
      var Sx = M.S(f);
      M.muri.forEach(function (m) {
        var sp = m.portante ? 14 : 5;
        R(m.x - sp / 2, Sx - CEIL, sp, CEIL, m.portante ? '#1f2d3d' : '#9fb0c2');
        if (m.portante) for (var yy = Sx - CEIL + 6; yy < Sx - 6; yy += 14) R(m.x - 1.5, yy, 3, 6, '#5f7690');
        R(m.x - sp / 2 - 1, Sx - 86, sp + 2, 86, notte ? '#2d3f55' : '#eef3f8');
        R(m.x - sp / 2 - 5, Sx - 90, 4, 90, m.portante ? '#0f1a26' : '#7d8fa3');
        R(m.x + sp / 2 + 1, Sx - 90, 4, 90, m.portante ? '#0f1a26' : '#7d8fa3');
        R(m.x - sp / 2 - 5, Sx - 94, sp + 10, 5, m.portante ? '#0f1a26' : '#7d8fa3');
        if (O.aiuti && m.portante && G.fase !== 'dopo' && G.fase !== 'fuori') { tratteggio(m.x - 30, Sx - 96, 60, 96, '#2f9d5f'); }
      });
    }
    /* scale */
    M.scale.forEach(function (sc) {
      for (f = 0; f < nP - 1; f++) {
        var y0 = M.S(f), n = 8, stepW = (sc.x1 - sc.x0) / n, stepH = FH / n;
        ctx.fillStyle = '#6c7b8b';
        for (i = 0; i < n; i++) { R(sc.x0 + i * stepW, y0 - (i + 1) * stepH, stepW + 1, stepH, '#76869a'); R(sc.x0 + i * stepW, y0 - (i + 1) * stepH, stepW + 1, 3, '#aebccb'); }
        linea(sc.x0 - 2, y0 - 40, sc.x1 + 2, y0 - FH + 30, '#34414f', 2);
        if (sc.lesa) {
          linea(sc.x0 + 14, y0 - 30, sc.x0 + 40, y0 - 60, '#b4232f', 3); linea(sc.x0 + 40, y0 - 60, sc.x0 + 30, y0 - 90, '#b4232f', 3); linea(sc.x0 + 30, y0 - 90, sc.x0 + 58, y0 - 118, '#b4232f', 3);
        }
      }
      if (sc.lesa) { R(sc.x0 - 4, M.G - 82, 90, 20, '#b4232f'); testo('SCALA DANNEGGIATA', sc.x0 + 41, M.G - 68, '#fff', 8, 'center'); }
      if (O.aiuti && G.fase !== 'calma') tratteggio(sc.x0, M.S(nP - 1) - 20, sc.x1 - sc.x0, M.G - M.S(nP - 1) + 20, '#8a5300');
      testo('scale', (sc.x0 + sc.x1) / 2, M.S(nP - 1) - CEIL + 14, notte ? '#d6dde5' : '#1f2d3d', 9, 'center');
    });
    /* etichette dei piani */
    for (f = 0; f < nP; f++) testo(pianoNomeNudo(f), XB + MURO + 6, M.S(f) - CEIL + 12, notte ? '#c9d3de' : '#506277', 9, 'left');
  }

  function disegnaOggetti() {
    var M = G.M, p = G.p;
    var nomi = [], occupate = [];
    M.oggetti.forEach(function (o) {
      if (o.x + o.w < G.cam.x - 40 || o.x > G.cam.x + VW + 40) return;
      var vicino = o.piano === p.piano && Math.abs(p.x - (o.x + o.w / 2)) < 70;
      o.conNome = !!(vicino && !o.caduto && o.id !== 'scarpe' || (o.id === 'scarpe' && vicino && !G.scarpeMesse));
      disegnaOgg(o);
      if (o.conNome) nomi.push({ t: o.def.nome, x: o.x + o.w / 2, y: o.y0 - (o.def.mont === 'soffitto' ? CEIL - 40 : (o.def.y ? (o.def.y + o.def.h) * TS + 14 : o.h + 10)) });
      if (O.aiuti && !o.caduto && o.piano >= 0) {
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
    nomi.forEach(function (n) { etichetta(n.t, n.x, n.y, occupate); });
  }

  function disegnaOgg(o) {
    var x = o.x, y = o.y0, w = o.w, h = o.h, id = o.id, c = o.caduto;
    var notte = G.sc.momento.notte;
    switch (id) {
      case 'tavolo': case 'scrivania': case 'banco':
        R(x, y - h, w, 6, '#7a4a22'); R(x + 4, y - h + 6, 5, h - 6, '#5a3516'); R(x + w - 9, y - h + 6, 5, h - 6, '#5a3516');
        if (id === 'scrivania') R(x + w - 28, y - h + 6, 20, 16, '#6a3f1b');
        if (id === 'banco') R(x + w / 2 - 6, y - 14, 12, 3, '#3b4a5a');
        break;
      case 'letto':
        R(x, y - 12, w, 12, '#5b4636'); R(x + 2, y - h, w - 4, h - 12, '#c9d9ea'); R(x + 4, y - h - 4, 22, 8, '#fff'); R(x, y - 26, 4, 26, '#5b4636'); R(x + w - 4, y - 26, 4, 26, '#5b4636');
        break;
      case 'tavolino':
        if (c) { R(x, y - 4, w, 4, '#a9d6e5'); for (var s = 0; s < 6; s++) R(x + s * 12, y - 8 + (s % 2) * 3, 4, 4, '#cdeaf3'); }
        else { R(x, y - h, w, 4, 'rgba(170,220,235,.85)'); ctx.strokeStyle = '#4c97ad'; ctx.lineWidth = 1; ctx.strokeRect(x, y - h, w, 4); R(x + 3, y - h + 4, 3, h - 4, '#6b7b8c'); R(x + w - 6, y - h + 4, 3, h - 4, '#6b7b8c'); }
        break;
      case 'libreria': case 'scaffale': case 'armadio': case 'credenza': case 'vetrina':
        if (c) {
          ctx.save(); ctx.translate(x + w / 2, y); ctx.rotate(1.35); R(-w / 2, -h, w, h, id === 'vetrina' ? '#a9c9d8' : '#8a5b34'); ctx.restore();
          R(x - 30, y - 5, 28, 5, '#c9a46a'); R(x + w + 4, y - 4, 26, 4, '#b44a4a'); R(x + w + 24, y - 6, 20, 6, '#3d6fa8');
        } else {
          R(x, y - h, w, h, id === 'vetrina' ? 'rgba(170,215,230,.75)' : (id === 'armadio' ? '#8f6a49' : '#8a5b34'));
          ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y - h, w, h);
          if (id === 'libreria' || id === 'scaffale') {
            for (var r = 1; r < 5; r++) { var ry = y - h + r * (h / 5); linea(x, ry, x + w, ry, '#3a2410', 2); for (var b = x + 3; b < x + w - 5; b += 7) R(b, ry - 11, 5, 11, ['#b44a4a', '#3d6fa8', '#c9a46a', '#4d8a5a'][(b | 0) % 4]); }
          } else if (id === 'armadio' || id === 'credenza') { linea(x + w / 2, y - h, x + w / 2, y, '#3a2410', 2); R(x + w / 2 - 6, y - h / 2, 3, 8, '#e5c27a'); R(x + w / 2 + 3, y - h / 2, 3, 8, '#e5c27a'); }
          else { linea(x, y - h * 0.5, x + w, y - h * 0.5, '#4c97ad', 2); }
        }
        break;
      case 'lampadario':
        if (c) { R(x, y - 8, w, 8, '#e5c27a'); R(x + 4, y - 12, 4, 4, '#e5c27a'); }
        else { linea(x + w / 2, y - CEIL, x + w / 2, y - CEIL + 38, '#3a2410', 2); R(x + 4, y - CEIL + 38, w - 8, 10, '#e5c27a'); ctx.fillStyle = notte ? 'rgba(255,240,170,.35)' : 'rgba(255,240,170,.15)'; ctx.beginPath(); ctx.arc(x + w / 2, y - CEIL + 52, 18, 0, 6.3); ctx.fill(); }
        break;
      case 'finestra':
        var wy = y - (o.def.y + o.def.h) * TS;
        R(x, wy, w, h, notte ? '#0f1c2e' : '#bfe0f5'); ctx.strokeStyle = '#4a5a6b'; ctx.lineWidth = 3; ctx.strokeRect(x, wy, w, h);
        linea(x + w / 2, wy, x + w / 2, wy + h, '#4a5a6b', 2); linea(x, wy + h / 2, x + w, wy + h / 2, '#4a5a6b', 2);
        if (c) { linea(x + 6, wy + 4, x + w - 8, wy + h - 6, '#fff', 2); linea(x + w - 6, wy + 5, x + 10, wy + h - 5, '#fff', 2); R(x + 6, y - 5, 5, 5, '#bfe0f5'); R(x + w - 14, y - 4, 6, 4, '#bfe0f5'); }
        break;
      case 'quadro':
        var qy = y - (o.def.y + o.def.h) * TS;
        if (c) { R(x, y - 6, w, 6, '#e5c27a'); }
        else { R(x, qy, w, h, '#e5c27a'); R(x + 4, qy + 4, w - 8, h - 8, '#a9c9d8'); linea(x + 6, qy + 6, x + 16, qy + h - 6, '#fff', 2); }
        break;
      case 'divano':
        R(x, y - h, w, h - 10, '#4f6d92'); R(x - 4, y - h + 6, 10, h - 6, '#3e5878'); R(x + w - 6, y - h + 6, 10, h - 6, '#3e5878'); R(x, y - 12, w, 12, '#3e5878');
        break;
      case 'panca': R(x, y - h, w, 7, '#9a6b3c'); R(x + 4, y - h + 7, 5, h - 7, '#6a4526'); R(x + w - 9, y - h + 7, 5, h - 7, '#6a4526'); break;
      case 'casse': R(x, y - h, w * 0.6, h, '#b78c55'); R(x + w * 0.5, y - h * 0.7, w * 0.5, h * 0.7, '#a37a46'); ctx.strokeStyle = '#6a4526'; ctx.strokeRect(x, y - h, w * 0.6, h); break;
      case 'gas':
        var gy = y - (o.def.y + o.def.h) * TS;
        R(x + w / 2 - 2, gy - 18, 4, 18, '#d9a400'); R(x, gy, w, h, '#d9a400'); ctx.strokeStyle = '#6b4e00'; ctx.strokeRect(x, gy, w, h);
        if (G.gasChiuso) { linea(x + 4, gy + h / 2, x + w - 4, gy + h / 2, '#14633b', 3); testo('chiuso', x + w / 2, gy - 22, '#14633b', 8, 'center'); }
        else { linea(x + w / 2, gy + 3, x + w / 2, gy + h - 3, '#b4232f', 3); if (!o.conNome) testo('GAS', x + w / 2, gy - 22, '#6b4e00', 8, 'center'); }
        if (G.gasAttivo && !G.gasChiuso) { ctx.fillStyle = 'rgba(200,170,40,.18)'; ctx.beginPath(); ctx.arc(x + w / 2, gy + 10, 100, 0, 6.3); ctx.fill(); }
        break;
      case 'luce':
        var ly = y - (o.def.y + o.def.h) * TS;
        R(x, ly, w, h, '#6c7b8b'); ctx.strokeStyle = '#2a3a4c'; ctx.strokeRect(x, ly, w, h);
        R(x + 7, ly + 6, w - 14, 8, G.luceChiusa ? '#2a3a4c' : '#e5c27a'); testo(G.luceChiusa ? 'off' : 'LUCE', x + w / 2, ly - 4, G.luceChiusa ? '#14633b' : '#2a3a4c', 8, 'center');
        break;
      case 'scarpe': if (!G.scarpeMesse && !o.presa) { R(x, y - 8, 14, 8, '#2a3a4c'); R(x + 18, y - 8, 14, 8, '#2a3a4c'); } break;
      case 'ascensore':
        R(x, y - h, w, h, '#8f9ba8'); ctx.strokeStyle = '#4a5a6b'; ctx.lineWidth = 2; ctx.strokeRect(x, y - h, w, h);
        linea(x + w / 2, y - h, x + w / 2, y, '#4a5a6b', 2); R(x + w - 8, y - 70, 5, 5, '#e5a13A'); testo('ascensore', x + w / 2, y - h - 4, '#1f2d3d', 8, 'center');
        break;
    }
  }

  function disegnaOstacoli() {
    var M = G.M;
    M.ostacoli.forEach(function (o) {
      if (o.x1 < G.cam.x - 40 || o.x0 > G.cam.x + VW + 40) return;
      if (o.tipo === 'macerie') { R(o.x0, o.y0, o.x1 - o.x0, o.y1 - o.y0, '#8b8478'); R(o.x0 + 10, o.y0 - 7, 22, 8, '#9d9689'); R(o.x0 + 36, o.y0 - 4, 24, 6, '#7a746a'); }
      else { ctx.strokeStyle = '#111'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(o.x0, o.y1 - 2); ctx.quadraticCurveTo((o.x0 + o.x1) / 2, o.y0 - 5, o.x1, o.y1 - 2); ctx.stroke(); testo('fili elettrici', (o.x0 + o.x1) / 2, o.y0 - 14, '#8a1f28', 9, 'center'); linea(o.x0 + 20, o.y0 - 2, o.x0 + 26, o.y0 - 8, '#e5a13A', 2); }
    });
    G.ostacoliInterni.forEach(function (o) { R(o.x0, o.y0, o.x1 - o.x0, o.y1 - o.y0, '#8b8478'); R(o.x0 + 6, o.y0 - 5, 16, 6, '#9d9689'); });
  }

  function disegnaPersone() {
    var p = G.p;
    G.persone.forEach(function (pe) {
      var x = pe.x, y = pe.y, t = pe.tipo, col = { anziano: '#7b5aa6', bambino: '#e07b39', disabilita: '#2c7a8c', ferito: '#a83a3a', cane: '#8a5a2b' }[t];
      var cop = scossaAttiva();
      if (t === 'cane') { R(x - 14, y - 16, 26, 11, col); R(x + 8, y - 22, 10, 9, col); R(x - 12, y - 6, 4, 6, col); R(x + 6, y - 6, 4, 6, col); linea(x - 14, y - 14, x - 22, y - 22, col, 3); }
      else if (t === 'ferito') { R(x - 24, y - 12, 48, 10, col); ctx.fillStyle = '#f0c8a0'; ctx.beginPath(); ctx.arc(x + 28, y - 10, 7, 0, 6.3); ctx.fill(); }
      else {
        var hgt = t === 'bambino' ? 36 : 46;
        if (t === 'disabilita') { ctx.strokeStyle = '#2a3a4c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y - 12, 12, 0, 6.3); ctx.stroke(); R(x - 10, y - 38, 16, 22, col); }
        else R(x - 8, y - hgt + 12, 16, hgt - 22, col);
        if (t !== 'disabilita') { R(x - 6, y - 10, 5, 10, '#2a3a4c'); R(x + 1, y - 10, 5, 10, '#2a3a4c'); }
        ctx.fillStyle = '#f0c8a0'; ctx.beginPath(); ctx.arc(x, y - (t === 'disabilita' ? 46 : hgt + 2), 7, 0, 6.3); ctx.fill();
        if (t === 'anziano') linea(x + 10, y - 26, x + 12, y, '#5a3516', 3);
      }
      var stato = pe.stato;
      if (stato === 'attesa') { testo(t === 'ferito' ? '112' : '!', x, y - 62, '#8a1f28', 12, 'center'); }
      else if (stato === 'segue') testo('con te', x, y - 60, '#14633b', 9, 'center');
      else if (stato === 'ok112') testo('112 chiamato', x, y - 30, '#14633b', 9, 'center');
      if (stato === 'attesa' && pe.piano === p.piano && Math.abs(p.x - x) < 90) etichetta(pe.def.nome, x, y - 70);
    });
  }

  function disegnaGiocatore() {
    var p = G.p, x = p.x, y = p.y, cop = !!p.coperto;
    var passo = Math.abs(p.vx) > 5 && p.onGround ? Math.sin(G.t * 14) * 4 : 0;
    var danno = G.invul > 0;
    var corpo = danno ? '#b4232f' : '#0b5cab';
    if (cop) {
      R(x - 10, y - 24, 20, 20, corpo); ctx.fillStyle = '#f0c8a0'; ctx.beginPath(); ctx.arc(x, y - 28, 7, 0, 6.3); ctx.fill();
      R(x - 12, y - 36, 24, 5, corpo); R(x - 8, y - 6, 16, 6, '#2a3a4c');
    } else {
      R(x - 6 + passo, y - 14, 5, 14, '#2a3a4c'); R(x + 1 - passo, y - 14, 5, 14, '#2a3a4c');
      R(x - 9, y - 38, 18, 26, corpo);
      R(x - 12, y - 36, 4, 16, corpo); R(x + 8, y - 36, 4, 16, corpo);
      ctx.fillStyle = '#f0c8a0'; ctx.beginPath(); ctx.arc(x, y - 44, 7, 0, 6.3); ctx.fill();
      R(x - 7, y - 52, 14, 5, '#2a1d12');
      R(x + p.dir * 3 - 1, y - 46, 3, 3, '#1b1b1b');
    }
    if (!G.scarpeMesse && G.sc.scalzo) testo('scalzo', x, y + 12, '#8a1f28', 8, 'center');
    if (p.climb) { linea(x - 14, y - 30, x - 14, y - 4, '#34414f', 2); }
  }

  /* ======================================================================
   * HUD, TESTI DI SUPPORTO, FINE PARTITA
   * ====================================================================== */
  function totale() { var t = 0; Object.keys(G.punti).forEach(function (k) { t += G.punti[k].pt; }); return t; }
  function massimo() { var t = 0; Object.keys(G.punti).forEach(function (k) { t += G.punti[k].max; }); return t; }

  var NOMI_FASE = { calma: 'Calma', scossa: 'SCOSSA', dopo: 'Dopo la scossa', fuori: 'Fuori', replica: 'REPLICA', area: 'Area di attesa' };

  function aggiornaHud() {
    if (!G) return;
    var c = ''; for (var i = 0; i < 3; i++) c += i < G.salute ? '♥' : '♡';
    $('hud-cuori').textContent = c;
    $('hud-salute').textContent = G.salute + ' su 3';
    $('hud-punti').textContent = String(totale());
    $('hud-fase').textContent = NOMI_FASE[G.fase] || G.fase;
    var it = G.fine ? null : interazione();
    $('c-azione-txt').textContent = G.p.coperto ? 'Esci dal riparo' : (it ? it.label : 'Azione');
    /* elenco dei compiti */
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

  function mostraTelefono() {
    var pan = $('pannello-tel'), box = $('tel-scelte');
    $('tel-domanda').textContent = D.TELEFONO.domanda;
    while (box.firstChild) box.removeChild(box.firstChild);
    var ordine = G.rt.shuffle(D.TELEFONO.scelte.slice());
    ordine.forEach(function (s) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-outline-primary'; b.textContent = s.t;
      b.addEventListener('click', function () {
        var v = G.punti.telefono; v.pt = s.pt; v.esito = s.ok === 'ottimo' ? 'si' : (s.ok === 'medio' ? 'medio' : 'no'); v.perche = s.fb; v.f = s.f;
        pan.classList.add('hide');
        finisci('area');
      });
      box.appendChild(b);
    });
    G.pausa = true; G.telAperto = true;
    pan.classList.remove('hide');
    var primo = box.querySelector('button'); if (primo) primo.focus();
  }

  function finisci(motivo) {
    if (!G || G.fine) return;
    G.fine = true; G.telAperto = false; G.pausa = false;
    window.cancelAnimationFrame(rafId); rafId = 0;
    inp.sx = inp.dx = inp.su = inp.giu = inp.salto = inp.azione = false;
    var iv = G.punti.integro;
    if (motivo === 'area') { iv.pt = Math.max(0, iv.max - 2 * G.ferite); iv.esito = G.ferite === 0 ? 'si' : (iv.pt > 0 ? 'medio' : 'no'); iv.perche = G.ferite === 0 ? 'Sei arrivato senza ferite: gli ostacoli si evitano con calma e attenzione.' : 'Ti sei fatto male ' + G.ferite + (G.ferite === 1 ? ' volta' : ' volte') + ': ogni colpo toglie punti.'; iv.f = 'INR'; }
    else { iv.pt = 0; iv.esito = 'no'; iv.perche = 'Qui la partita finisce: nella realtà ogni ostacolo si affronta con calma. Rivedi i passi qui sotto e riprova.'; iv.f = 'INR'; }
    if (motivo !== 'area') {
      G.punti.telefono.perche = 'Non sei arrivato all\'area di attesa: qui il telefono non è entrato in gioco.'; G.punti.telefono.f = 'DPC';
      if (!G.punti.area.perche) { G.punti.area.perche = D.REGOLE[4].d; G.punti.area.f = 'DPC'; }
      G.persone.forEach(function (pe, i) { var vp = G.punti['p' + i]; if (vp.esito !== 'si' && !vp.perche) { vp.perche = pe.def.why; vp.f = pe.def.f; } });
      ['gas', 'luce', 'scarpe'].forEach(function (k) { var v = G.punti[k]; if (v && v.esito !== 'si' && !v.perche) { v.perche = D.REGOLE[3].s; v.f = 'INR'; } });
      if (G.punti.replica && !G.punti.replica.perche) { G.punti.replica.perche = 'Non sei arrivato alla replica: anche con una replica vale la regola della prima scossa.'; G.punti.replica.f = 'INR'; }
      if (!G.punti.riparo.perche) { G.punti.riparo.perche = D.REGOLE[0].d; G.punti.riparo.f = 'INR'; }
      if (!G.punti.durante.perche) { G.punti.durante.perche = D.REGOLE[1].d; G.punti.durante.f = 'DPC'; }
    }
    var pt = totale(), mx = massimo(), perc = Math.round(pt / mx * 100);
    if (window.GiochiPC && typeof window.GiochiPC.salvaRisultato === 'function') { try { window.GiochiPC.salvaRisultato(ID_GIOCO, pt, mx); } catch (e) { /* salvataggio non disponibile */ } }
    $('end-titolo').textContent = motivo === 'area' ? 'Sei arrivato all\'area di attesa' : 'Partita finita';
    $('end-punti').textContent = String(pt); $('end-max').textContent = String(mx);
    $('end-liv').textContent = perc >= 85 ? 'Ottimo' : (perc >= 65 ? 'Buono' : (perc >= 40 ? 'Da rifare con calma' : 'Riprova'));
    $('end-salute').textContent = G.salute + ' su 3';
    var sc = G.sc, M = G.M;
    $('end-scena').textContent = 'Scenario di questa partita: ' + sc.ed.nome + ', ' + pianoNome(M.start.piano) + ' (' + G.ctxIniz.stanza.toLowerCase() + '), ' + sc.momento.nome + ', ' + sc.attivita + '. ' +
      (sc.scalzo ? 'Eri scalzo. ' : '') + (M.uscite.some(function (u) { return u.bloccata; }) ? 'Un\'uscita era bloccata. ' : '') + (sc.gasFuga ? 'C\'era una perdita di gas. ' : '') +
      (sc.replica ? 'In questa partita c\'era una replica (una scossa che arriva dopo la prima). ' : '') + 'Area di attesa più vicina: ' + M.area.id + ', ' + M.area.nome + ' (circa ' + M.area.distM + ' m in linea d\'aria).';
    var ul = $('end-righe');
    while (ul.firstChild) ul.removeChild(ul.firstChild);
    Object.keys(G.punti).forEach(function (k) {
      var v = G.punti[k], li = document.createElement('li');
      li.className = v.esito === 'si' ? 'si' : (v.esito === 'no' ? 'no' : '');
      var st = document.createElement('strong'); st.textContent = v.testo;
      var sp = document.createElement('span'); sp.className = 'fdt-pt'; sp.textContent = ' — ' + v.pt + ' su ' + v.max + (v.esito === 'si' ? ' (fatto)' : (v.esito === 'no' ? ' (da rifare)' : (v.esito === 'extra' ? ' (compito in più, non svolto)' : ' (in parte)')));
      li.appendChild(st); li.appendChild(sp);
      if (v.perche) { var pe = document.createElement('span'); pe.className = 'fdt-fonte'; pe.textContent = 'Perché: ' + v.perche + (v.f && D.FONTI[v.f] ? ' Fonte: ' + D.FONTI[v.f] + '.' : ''); li.appendChild(pe); }
      ul.appendChild(li);
    });
    $('end-fatti').textContent = D.CLASSIFICAZIONE + ' Nella realtà non c\'è un preavviso affidabile: i terremoti non si possono prevedere. Nel gioco puoi riprovare tutte le volte che vuoi. Nella realtà ci si prepara prima, insieme: famiglia, scuola e Protezione Civile.';
    $('game').classList.add('hide'); $('end').classList.remove('hide'); document.body.classList.remove('fdt-in-gioco');
    var h = $('end-titolo'); h.focus();
    try { h.scrollIntoView({ block: 'start' }); } catch (e) { /* vecchi browser */ }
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
      while (acc >= PASSO_FISSO && n < 6) { aggiorna(PASSO_FISSO); acc -= PASSO_FISSO; n++; if (G.fine) return; }
      if (n === 6) acc = 0;
      if (Math.floor(G.t * 4) !== G.ultimoHud) { G.ultimoHud = Math.floor(G.t * 4); aggiornaHud(); }
    }
    render();
  }

  function impostaPausa(si) {
    if (!G || G.fine || G.telAperto) return;
    G.pausa = si;
    var ov = $('overlay-pausa');
    if (si) { ov.classList.remove('hide'); $('btn-riprendi').focus(); }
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
        var fin = $(G.telAperto ? 'pannello-tel' : 'overlay-pausa'), bt = Array.prototype.slice.call(fin.querySelectorAll('button'));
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
  }

  /* ======================================================================
   * AVVIO E SCHERMATA INIZIALE
   * ====================================================================== */
  function riempiRegole() {
    var ul = $('elenco-regole');
    while (ul.firstChild) ul.removeChild(ul.firstChild);
    D.REGOLE.forEach(function (r) {
      var li = document.createElement('li');
      var st = document.createElement('strong'); st.textContent = r.t + '. ';
      li.appendChild(st); li.appendChild(document.createTextNode(r.d));
      var f = document.createElement('span'); f.className = 'fdt-fonte'; f.textContent = 'Fonte: ' + D.FONTI[r.f]; li.appendChild(f);
      ul.appendChild(li);
    });
  }

  function leggiOpzioni() {
    O.senzaFretta = $('opt-senzafretta').checked; O.aiuti = $('opt-aiuti').checked; O.tocco = $('opt-tocco').checked;
    O.fermo = $('opt-fermo').checked; O.vel = parseFloat($('opt-vel').value) || 1;
    lsSet(LS_OPT, { senzaFretta: O.senzaFretta, aiuti: O.aiuti, tocco: O.tocco, fermo: O.fermo, vel: O.vel });
  }
  function mostraOpzioni() {
    $('opt-senzafretta').checked = !!O.senzaFretta; $('opt-aiuti').checked = !!O.aiuti; $('opt-tocco').checked = !!O.tocco;
    $('opt-fermo').checked = !!O.fermo; $('opt-vel').value = String(O.vel);
    if ($('opt-vel').value === '') $('opt-vel').value = '1';
  }

  function inizia() {
    if (!LUOGHI) return;
    leggiOpzioni();
    nuovaPartita();
    $('intro').classList.add('hide'); $('end').classList.add('hide'); $('game').classList.remove('hide'); document.body.classList.add('fdt-in-gioco');
    $('overlay-pausa').classList.add('hide'); $('pannello-tel').classList.add('hide');
    $('msg').textContent = ''; $('msg').className = 'fdt-msg';
    banner(null);
    $('dove').textContent = '';
    ridimensiona();
    var c = G.ctxIniz;
    dire('Sei ' + c.pianoTxt + ' (' + c.stanza.toLowerCase() + '), ' + c.momento + ': ' + c.attivita + '. Tutto tranquillo. Guarda dove ti puoi riparare e che cosa potrebbe cadere.', 'info');
    aggiornaHud(); aggiornaDove(); render();
    ultimoT = performance.now(); acc = 0;
    window.cancelAnimationFrame(rafId); rafId = window.requestAnimationFrame(ciclo);
    try { $('game').scrollIntoView({ block: 'start' }); } catch (e) { /* vecchi browser */ }
    $('scena').setAttribute('tabindex', '-1');
    try { $('scena').focus({ preventScroll: true }); } catch (e) { $('scena').focus(); }
  }

  function init() {
    canvas = $('tela'); ctx = canvas.getContext('2d');
    riempiRegole(); mostraOpzioni(); collegaComandi();
    window.addEventListener('resize', ridimensiona);
    if (window.ResizeObserver) new ResizeObserver(ridimensiona).observe($('scena'));
    $('start-btn').addEventListener('click', inizia);
    $('btn-rigioca').addEventListener('click', function () {
      $('end').classList.add('hide'); $('intro').classList.remove('hide');
      mostraOpzioni(); try { $('start-btn').focus(); $('intro').scrollIntoView({ block: 'start' }); } catch (e) { /* ok */ }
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
  if (SEME_FISSO !== null) window.FuggaTerremoto.ferisci = function () { if (G) { G.invul = 0; colpisci('Prova: ferita provocata.', 'prova automatica'); } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
