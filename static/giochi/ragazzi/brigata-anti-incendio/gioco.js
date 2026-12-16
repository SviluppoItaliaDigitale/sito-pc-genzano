/* Brigata anti-incendio — interfaccia del gioco.
 * Le regole stanno in motore.js, i testi e i dati in dati.js: qui solo schermate,
 * mappa, pannello, tastiera e scelta della stagione (sempre diversa).
 * JavaScript entro ECMAScript 2018 (regola LIM del sito). Nessun dato esce dal browser.
 */
(function () {
  'use strict';

  var D = window.BAI_DATI;
  var M = window.BAI_MOTORE;
  var W = M.W, H = M.H, GIORNI = M.GIORNI;

  var S = null;            // stato della partita
  var sel = -1;            // casella scelta
  var foc = 0;             // casella raggiungibile con Tab (roving tabindex)
  var ZOOM = [44, 56, 68];
  var zoomIdx = 1;
  var cellEls = [];
  var logIdx = 0;
  var cartaEsito = null;   // esito dell'ultima decisione, mostrato finché non si chiude
  var ultimaAzione = '';
  var sceltaSeme = null;

  function $(id) { return document.getElementById(id); }
  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function mostra(el) { el.classList.remove('hide'); }
  function nascondi(el) { el.classList.add('hide'); }
  function ridotto() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  var FONTI_ETICHETTE = {
    F1: 'legge 353/2000',
    F2: 'legge 353/2000, art. 10',
    F3: 'Protezione Civile, «In caso di incendio boschivo»',
    F4: 'Regione Lazio, numero unico di emergenza 112',
    F5: 'Io non rischio, «Incendi boschivi»',
    F6: 'Io non rischio, «Incendi boschivi»',
    F7: 'Regione Lazio, Campagna antincendio boschivo 2026',
    F8: 'D.Lgs. 1/2018, artt. 3 e 12'
  };
  function fontiTesto(codici) {
    var visti = {}, out = [];
    String(codici).split(',').forEach(function (c) {
      var e = FONTI_ETICHETTE[c.trim()];
      if (e && !visti[e]) { visti[e] = true; out.push(e); }
    });
    return out.join('; ');
  }

  /* ------------------------------------------------------------------ */
  /*  Scelta della stagione: mai la stessa di quelle giocate di recente   */
  /* ------------------------------------------------------------------ */
  var CHIAVE = 'bai-storico-v1';
  var STORICO_MAX = 8;
  var storicoMem = [];

  function leggiStorico() {
    try {
      var v = JSON.parse(window.localStorage.getItem(CHIAVE));
      if (Array.isArray(v)) return v;
    } catch (e) { /* archivio non disponibile: si usa la memoria della pagina */ }
    return storicoMem;
  }
  function scriviStorico(v) {
    storicoMem = v;
    try { window.localStorage.setItem(CHIAVE, JSON.stringify(v)); } catch (e) { /* ignorato */ }
  }

  var LET = { bosco: 'b', prato: 'p', coltivo: 'c', casa: 'C', borgo: 'B', lago: 'l', strada: 's', roccia: 'r' };
  function firmaTerreno(P) {
    return P.celle.map(function (c) { return LET[c.t] + c.h; });
  }
  function firmaMeteo(P) {
    var out = [], g;
    for (g = 1; g <= GIORNI; g++) { var m = P.meteo.giorni[g]; out.push(m.dir + '' + m.v + m.cond.charAt(0)); }
    return out;
  }
  function somiglianza(a, b) {
    var n = Math.min(a.length, b.length), k, uguali = 0;
    for (k = 0; k < n; k++) if (a[k] === b[k]) uguali++;
    return n ? uguali / n : 0;
  }
  function seme32() {
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        var a = new Uint32Array(1);
        window.crypto.getRandomValues(a);
        return a[0] >>> 0;
      }
    } catch (e) { /* si ripiega sul generatore del browser */ }
    return ((Date.now() ^ Math.floor(Math.random() * 4294967296)) >>> 0);
  }

  /* Restituisce una partita nuova. Con ?seme=N (solo per le prove) usa quel seme e non lo ricorda. */
  function nuovaStagione() {
    var m = /[?&]seme=(\d+)/.exec(window.location.search);
    if (m) {
      var fisso = M.nuovaPartita(parseInt(m[1], 10) >>> 0);
      return fisso;
    }
    var storico = leggiStorico();
    var migliore = null, mp = 9, tent;
    for (tent = 0; tent < 40; tent++) {
      var P = M.nuovaPartita(seme32());
      var ft = firmaTerreno(P), fm = firmaMeteo(P);
      var st = 0, sm = 0;
      storico.forEach(function (e) {
        st = Math.max(st, somiglianza(ft, e.t));
        sm = Math.max(sm, somiglianza(fm, e.m));
      });
      var punti = Math.max(st / 0.6, sm / 0.34);
      P.__firme = { t: ft, m: fm };
      if (punti < mp) { mp = punti; migliore = P; }
      if (punti <= 1) break;
    }
    var nuovo = storico.slice();
    nuovo.push({ t: migliore.__firme.t, m: migliore.__firme.m, s: migliore.seme });
    while (nuovo.length > STORICO_MAX) nuovo.shift();
    scriviStorico(nuovo);
    return migliore;
  }

  /* ------------------------------------------------------------------ */
  /*  Disegno delle caselle (SVG in linea, simboli definiti in index.html) */
  /* ------------------------------------------------------------------ */
  var FILL = {
    bosco: '#cfe0b8', prato: '#ecdf9f', coltivo: '#dfe3b9', casa: '#efe9d8',
    borgo: '#efe3cd', lago: '#b7d6ea', strada: '#e6e1d4', roccia: '#d6d2c8'
  };
  var VIC8 = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];

  var G = {
    fiamme: function (n) {
      if (n <= 1) return '<use href="#f-fiamma" x="19" y="19" width="62" height="62"/>';
      if (n === 2) return '<use href="#f-fiamma" x="2" y="24" width="56" height="56"/><use href="#f-fiamma" x="42" y="20" width="56" height="56"/>';
      return '<use href="#f-fiamma" x="0" y="34" width="52" height="52"/><use href="#f-fiamma" x="48" y="34" width="52" height="52"/><use href="#f-fiamma" x="24" y="6" width="54" height="54"/>';
    },
    bordoFuoco: '<rect x="3" y="3" width="94" height="94" fill="none" stroke="#9d2a06" stroke-width="6" stroke-dasharray="12 7"/>',
    tag112: '<rect x="48" y="3" width="49" height="27" rx="3" fill="#fff" stroke="#17324d" stroke-width="3"/><text x="72.5" y="24" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="21" fill="#17324d">112</text>',
    spento: '<rect width="100" height="100" fill="#8c8780" opacity=".6"/><circle cx="34" cy="40" r="13" fill="#5f5a54" opacity=".8"/><circle cx="58" cy="30" r="16" fill="#5f5a54" opacity=".8"/><circle cx="70" cy="56" r="12" fill="#5f5a54" opacity=".8"/>',
    braci: '<circle cx="30" cy="76" r="6" fill="#ff7a1a"/><circle cx="52" cy="84" r="6" fill="#ff7a1a"/><circle cx="74" cy="76" r="6" fill="#ff7a1a"/>',
    bruciato: '<rect width="100" height="100" fill="#34312d"/>',
    croce: '<path d="M8 8 L92 92 M92 8 L8 92" stroke="#cfc8bb" stroke-width="6" stroke-linecap="round"/><path d="M0 34 L34 0 M0 68 L68 0 M0 100 L100 0 M32 100 L100 32 M66 100 L100 66" stroke="#6b655b" stroke-width="3"/>',
    taglio: '<path d="M-6 82 L106 22" stroke="#6e5a2c" stroke-width="28"/><path d="M-6 82 L106 22" stroke="#f6f1dd" stroke-width="19"/><path d="M-6 82 L106 22" stroke="#9c8a55" stroke-width="3" stroke-dasharray="9 7"/>',
    vasca: '<circle cx="50" cy="50" r="25" fill="#1e6fb0" stroke="#fff" stroke-width="5"/><path d="M50 32 C59 45 63 50 63 57 A13 13 0 0 1 37 57 C37 50 41 45 50 32 Z" fill="#fff"/>',
    rifornita: '<circle cx="50" cy="50" r="35" fill="none" stroke="#1e6fb0" stroke-width="5" stroke-dasharray="7 5"/>',
    vedetta: '<path d="M32 92 L43 48 H57 L68 92 M37 74 H63" stroke="#3d2c16" stroke-width="6" fill="none" stroke-linejoin="round"/><rect x="35" y="22" width="30" height="26" fill="#fff" stroke="#3d2c16" stroke-width="5"/><path d="M42 35 H58" stroke="#3d2c16" stroke-width="5"/>',
    staz: '<path d="M10 44 L50 14 L90 44 Z" fill="#b3261e"/><rect x="16" y="44" width="68" height="42" fill="#fff" stroke="#b3261e" stroke-width="5"/><text x="50" y="78" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="34" fill="#b3261e">D</text>',
    blocco: '<rect x="0" y="38" width="100" height="26" fill="#b3261e"/><path d="M8 64 L30 38 M32 64 L54 38 M56 64 L78 38 M80 64 L102 38" stroke="#fff" stroke-width="7"/>',
    fascia: '<rect x="6" y="6" width="88" height="88" fill="none" stroke="#1b7f3a" stroke-width="6" stroke-dasharray="14 8"/>',
    pattuglia: '<ellipse cx="50" cy="16" rx="17" ry="10" fill="#fff" stroke="#17324d" stroke-width="3.5"/><circle cx="50" cy="16" r="5" fill="#17324d"/>',
    prio: '<circle cx="50" cy="50" r="45" fill="none" stroke="#0b3d91" stroke-width="7"/><circle cx="50" cy="50" r="38" fill="none" stroke="#fff" stroke-width="3"/>',
    persona: function (stato) {
      var cx = 22, cy = 78, forma;
      if (stato === 'ignara') {
        forma = '<path d="M' + cx + ' ' + (cy - 20) + ' L' + (cx + 20) + ' ' + (cy + 14) + ' H' + (cx - 20) + ' Z" fill="#f2a900" stroke="#3d2c16" stroke-width="3" stroke-linejoin="round"/>' +
          '<text x="' + cx + '" y="' + (cy + 10) + '" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="22" fill="#3d2c16">!</text>';
      } else if (stato === 'allertata') {
        forma = '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="#fff" stroke="#0b4f8a" stroke-width="4"/>' +
          '<text x="' + cx + '" y="' + (cy + 8) + '" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="24" fill="#0b4f8a">i</text>';
      } else if (stato === 'evacuando') {
        forma = '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="#0b4f8a"/>' +
          '<path d="M' + (cx - 9) + ' ' + cy + ' H' + (cx + 8) + ' M' + (cx + 1) + ' ' + (cy - 8) + ' L' + (cx + 9) + ' ' + cy + ' L' + (cx + 1) + ' ' + (cy + 8) + '" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      } else {
        forma = '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="#1b7f3a"/>' +
          '<path d="M' + (cx - 9) + ' ' + cy + ' L' + (cx - 2) + ' ' + (cy + 8) + ' L' + (cx + 10) + ' ' + (cy - 8) + '" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      }
      return forma;
    },
    escursionisti: function (stato) {
      var col = stato === 'ignara' ? '#8a4b00' : '#1b7f3a';
      return '<circle cx="78" cy="76" r="19" fill="#fff" stroke="' + col + '" stroke-width="4"/>' +
        '<g style="color:' + col + '"><use href="#s-persona" x="62" y="60" width="32" height="32"/></g>' +
        (stato === 'ignara' ? '<text x="94" y="62" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="24" fill="#8a1c0c">!</text>' : '');
    }
  };

  function stradaCella(P, x, y) {
    if (x < 0 || y < 0 || x >= W || y >= H) return false;
    var t = P.celle[y * W + x];
    return t.t === 'strada';
  }
  function strada(P, i) {
    var c = P.celle[i], out = '', k;
    for (k = 0; k < VIC8.length; k++) {
      var dx = VIC8[k][0], dy = VIC8[k][1];
      if (!stradaCella(P, c.x + dx, c.y + dy)) continue;
      /* una diagonale si disegna solo se le due caselle accanto non sono strada */
      if (dx !== 0 && dy !== 0 && (stradaCella(P, c.x + dx, c.y) || stradaCella(P, c.x, c.y + dy))) continue;
      out += 'M50 50 L' + (50 + dx * 50) + ' ' + (50 + dy * 50) + ' ';
    }
    return '<path d="' + out + '" stroke="#8d8472" stroke-width="22" stroke-linecap="round" fill="none"/>' +
      '<path d="' + out + '" stroke="#faf7ee" stroke-width="13" stroke-linecap="round" fill="none"/>' +
      '<circle cx="50" cy="50" r="11" fill="#faf7ee" stroke="#8d8472" stroke-width="5"/>';
  }

  function svgCella(i) {
    var c = S.celle[i], p = [];
    p.push('<rect width="100" height="100" fill="' + FILL[c.t] + '"/>');
    if (c.h > 0) p.push('<rect width="100" height="100" fill="#3b2f18" opacity="' + (c.h * 0.05) + '"/>');
    var visto = c.stato === 'fuoco' && c.vis;
    if (visto) p.push('<rect width="100" height="100" fill="#ff9a62" opacity=".55"/>');
    var opaco = c.stato === 'bruciato' ? ' opacity=".28"' : '';
    if (c.stato === 'bruciato') p.push(G.bruciato);
    if (c.t === 'strada') p.push('<g' + opaco + '>' + strada(S, i) + '</g>');
    else p.push('<g' + opaco + '><use href="#t-' + c.t + '" width="100" height="100"/></g>');
    if (c.stato === 'bruciato') p.push(G.croce);
    if (c.stato === 'spento') { p.push(G.spento); if (c.braci > 0) p.push(G.braci); }
    var vegetale = (c.t === 'bosco' || c.t === 'prato' || c.t === 'coltivo');
    if (c.taglio) p.push(G.taglio);
    if (c.fascia) p.push(G.fascia);
    if (c.staz) p.push(G.staz);
    if (c.vasca) { p.push(G.vasca); if (c.rifornita === S.giorno) p.push(G.rifornita); }
    if (c.vedetta) p.push(G.vedetta);
    if (c.blocco > 0) p.push(G.blocco);
    if (visto) { p.push(G.fiamme(c.int)); p.push(G.bordoFuoco); if (c.segn !== null) p.push(G.tag112); }
    if (c.pattuglia === S.giorno && S.giorno > 0) p.push(G.pattuglia);
    if (c.pers > 0 && c.stato === 'ok') p.push(G.persona(c.pstato));
    if (c.tur && c.stato !== 'bruciato') p.push(G.escursionisti(c.tur.stato));
    if (S.prio === i) p.push(G.prio);
    var k;
    for (k = 0; k < c.h; k++) p.push('<path d="M5 ' + (9 + k * 7) + ' H22" stroke="#3b2f18" stroke-width="3.5" stroke-linecap="round"/>');
    if (vegetale && c.stato === 'ok' && c.fuel > 0 && !c.taglio && !c.vasca) {
      for (k = 0; k < c.fuel; k++) p.push('<rect x="' + (60 + k * 12) + '" y="86" width="9" height="9" fill="#7a5a12" stroke="#fff" stroke-width="1.5"/>');
    }
    return '<svg viewBox="0 0 100 100" focusable="false" aria-hidden="true">' + p.join('') + '</svg>';
  }

  /* Parole per descrivere una casella (etichetta vocale e pannello) */
  var STATO_PERSONE = {
    ignara: 'non sono state avvisate',
    allertata: 'sono state avvisate',
    evacuando: 'stanno evacuando',
    evacuata: 'sono al sicuro'
  };
  function parole(i, lungo) {
    var c = S.celle[i], out = [];
    out.push(D.TERRENI[c.t].nome);
    out.push('quota: ' + D.QUOTA[c.h]);
    var vegetale = (c.t === 'bosco' || c.t === 'prato' || c.t === 'coltivo');
    if (vegetale && c.stato === 'ok') out.push('vegetazione secca: ' + D.COMBUSTIBILE[c.fuel]);
    if (c.staz) out.push('distaccamento dei Vigili del Fuoco');
    if (c.taglio) out.push('viale tagliafuoco');
    if (c.vasca) out.push('punto d\'acqua' + (c.rifornita === S.giorno ? ' rifornito oggi' : ''));
    if (c.vedetta) out.push('posto di avvistamento');
    if (c.fascia) out.push('fascia di sicurezza attorno alla casa');
    if (c.blocco > 0) out.push('strada interrotta');
    if (c.pattuglia === S.giorno && S.giorno > 0) out.push('pattuglia di avvistamento oggi');
    if (c.stato === 'fuoco' && c.vis) out.push('INCENDIO in corso, intensità ' + c.int + ' su 3' + (c.segn !== null ? ', segnalato al 112' : ', non ancora segnalato'));
    if (c.stato === 'spento') out.push('zona spenta ma con braci: può riprendere');
    if (c.stato === 'bruciato') out.push('zona bruciata');
    if (c.pers > 0 && c.stato === 'ok') out.push(c.pers + ' persone, ' + STATO_PERSONE[c.pstato] + (c.necessita ? ' (alcune con specifiche necessità)' : ''));
    if (c.tur) out.push('gruppo di ' + c.tur.n + ' escursionisti ' + (c.tur.stato === 'ignara' ? 'non avvisati' : 'avvisati'));
    if (S.prio === i) out.push('indicata al direttore delle operazioni di spegnimento come priorità');
    if (lungo) out.push(c.rif ? 'riferimento per la telefonata: ' + c.rif : 'nessun riferimento vicino per la telefonata');
    return out;
  }

  /* ------------------------------------------------------------------ */
  /*  Costruzione e aggiornamento della mappa                            */
  /* ------------------------------------------------------------------ */
  function costruisciMappa() {
    var mappa = $('mappa');
    mappa.innerHTML = '';
    cellEls = [];
    var y, x;
    for (y = 0; y < H; y++) {
      var riga = document.createElement('div');
      riga.className = 'bai-riga';
      riga.setAttribute('role', 'row');
      for (x = 0; x < W; x++) {
        var i = y * W + x;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'bai-cella';
        b.setAttribute('role', 'gridcell');
        b.setAttribute('data-i', String(i));
        b.setAttribute('tabindex', i === foc ? '0' : '-1');
        b.setAttribute('aria-selected', 'false');
        riga.appendChild(b);
        cellEls.push(b);
      }
      mappa.appendChild(riga);
    }
  }

  function aggiornaCelle() {
    var i;
    for (i = 0; i < cellEls.length; i++) {
      var b = cellEls[i];
      b.innerHTML = svgCella(i);
      b.setAttribute('aria-label', M.nomeCasella(i) + ': ' + parole(i, false).join(', '));
      b.setAttribute('aria-selected', i === sel ? 'true' : 'false');
      b.setAttribute('tabindex', i === foc ? '0' : '-1');
    }
  }

  function spostaFocus(i) {
    if (i < 0 || i >= W * H) return;
    cellEls[foc].setAttribute('tabindex', '-1');
    foc = i;
    cellEls[foc].setAttribute('tabindex', '0');
    cellEls[foc].focus();
  }

  function scegli(i, daTocco) {
    sel = i;
    foc = i;
    aggiornaCelle();
    pannello();
    if (daTocco) {
      var pan = $('azioni');
      if (pan && pan.scrollIntoView && window.innerWidth < 1000) {
        pan.scrollIntoView({ block: 'nearest', behavior: ridotto() ? 'auto' : 'smooth' });
      }
    }
  }

  function tastiera(e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('bai-cella')) return;
    var i = parseInt(t.getAttribute('data-i'), 10);
    var x = i % W, y = Math.floor(i / W), n = -1;
    switch (e.key) {
      case 'ArrowRight': n = x < W - 1 ? i + 1 : i; break;
      case 'ArrowLeft': n = x > 0 ? i - 1 : i; break;
      case 'ArrowDown': n = y < H - 1 ? i + W : i; break;
      case 'ArrowUp': n = y > 0 ? i - W : i; break;
      case 'Home': n = y * W; break;
      case 'End': n = y * W + W - 1; break;
      default: return;
    }
    e.preventDefault();
    spostaFocus(n);
  }

  function impostaZoom(idx) {
    zoomIdx = Math.max(0, Math.min(ZOOM.length - 1, idx));
    $('mappa').style.setProperty('--cs', ZOOM[zoomIdx] + 'px');
    $('z-meno').setAttribute('aria-disabled', zoomIdx === 0 ? 'true' : 'false');
    $('z-piu').setAttribute('aria-disabled', zoomIdx === ZOOM.length - 1 ? 'true' : 'false');
  }
  function zoomPredefinito() {
    var cont = $('mappa-contenitore');
    var larg = cont ? cont.clientWidth : 0, k, best = 0;
    for (k = 0; k < ZOOM.length; k++) if (ZOOM[k] * W + 6 <= larg) best = k;
    return best;
  }

  /* ------------------------------------------------------------------ */
  /*  Barra della situazione, stato, cronaca                             */
  /* ------------------------------------------------------------------ */
  function testoVento(m) {
    return m.v === 0 ? 'calmo' : 'da ' + D.DIR_NOMI[m.dir] + ', ' + D.VENTO_NOMI[m.v];
  }
  function classePeric(m) { return 'bai-p-' + D.PERICOLO[M.pericolo(m)]; }
  function nomePeric(m) {
    var p = D.PERICOLO[M.pericolo(m)];
    return p.charAt(0).toUpperCase() + p.slice(1);
  }

  function hud() {
    var g = S.giorno;
    var m = S.meteo.giorni[g === 0 ? 1 : g];
    $('h-giorno').textContent = g === 0 ? 'Preparazione' : 'Giorno ' + g + ' di ' + GIORNI;
    $('h-azioni').textContent = S.pa + ' su ' + S.paMax;
    $('h-vento').textContent = testoVento(m) + (g === 0 ? ' (previsto per il giorno 1)' : '');
    var fr = $('h-freccia-segno');
    fr.setAttribute('transform', 'rotate(' + (m.dir * 45) + ' 20 20)');
    fr.setAttribute('opacity', m.v === 0 ? '0.25' : '1');
    var pe = $('h-peric');
    pe.textContent = nomePeric(m);
    pe.className = classePeric(m);
    var cond = 'Condizione: ' + D.CONDIZIONI[m.cond] + '.';
    if (m.cond === 'secco') cond += ' Possibili fulmini senza pioggia: un incendio può nascere da solo.';
    if (m.cond === 'pioggia') cond += ' La pioggia rallenta e spegne gli incendi.';
    if (m.cond === 'caldo') cond += ' Caldo e vegetazione secca: il fuoco corre più veloce.';
    $('h-cond').textContent = cond;
    var pv = $('h-prev'), pet = $('h-prev-et');
    if (g === 0) {
      pet.textContent = 'Stagione prevista';
      pv.textContent = { normale: 'nella norma', calda: 'più calda del solito', variabile: 'variabile' }[S.meteo.tipo] || 'variabile';
      pv.className = '';
    } else if (g < GIORNI) {
      var d = S.meteo.giorni[g + 1];
      pet.textContent = 'Domani (previsione)';
      pv.textContent = testoVento(d) + ', ' + D.CONDIZIONI[d.cond].toLowerCase() + ', pericolosità ' + D.PERICOLO[M.pericolo(d)];
      pv.className = classePeric(d);
    } else {
      pet.textContent = 'Domani';
      pv.textContent = 'ultimo giorno della stagione';
      pv.className = '';
    }
  }

  function statoLista() {
    var ul = $('stato'), righe = [], avv = 0, seg = 0;
    S.celle.forEach(function (c) { if (c.stato === 'fuoco' && c.vis) { avv++; if (c.segn !== null) seg++; } });
    if (S.giorno === 0) {
      righe.push(['Campagne informative', S.campagne + ' su ' + D.CAMPAGNE_MAX]);
      var op = { taglio: 0, vasca: 0, vedetta: 0, fascia: 0 };
      S.celle.forEach(function (c) { if (c.taglio) op.taglio++; if (c.vasca) op.vasca++; if (c.vedetta) op.vedetta++; if (c.fascia) op.fascia++; });
      righe.push(['Viali tagliafuoco', op.taglio]);
      righe.push(['Punti d\'acqua', op.vasca]);
      righe.push(['Posti di avvistamento', op.vedetta]);
      righe.push(['Case con fascia di sicurezza', op.fascia]);
    } else {
      righe.push(['Caselle in fiamme avvistate', avv + (avv ? ' (segnalate: ' + seg + ')' : '')]);
      righe.push(['Squadre antincendio oggi', S.sq - (S.giorno <= S.sqImp ? 1 : 0)]);
      righe.push(['Elicotteri ancora richiedibili', S.aerei]);
      righe.push(['Segnalazioni al 112', S.cont.segnalazioni]);
      righe.push(['Evacuazioni supportate', S.cont.evacuazioni]);
    }
    ul.innerHTML = righe.map(function (r) { return '<li><span>' + esc(r[0]) + '</span><strong>' + esc(r[1]) + '</strong></li>'; }).join('');
  }

  function sincronizzaCronaca() {
    var ol = $('cronaca');
    var k;
    for (k = logIdx; k < S.log.length; k++) {
      var e = S.log[k];
      var li = document.createElement('li');
      if (e.imp) li.className = 'imp';
      var g = document.createElement('span');
      g.className = 'g';
      g.textContent = e.g === 0 ? 'Prep.' : 'G' + e.g;
      li.appendChild(g);
      li.appendChild(document.createTextNode(e.t));
      ol.appendChild(li);
    }
    logIdx = S.log.length;
    while (ol.children.length > 80) ol.removeChild(ol.firstChild);
    ol.scrollTop = ol.scrollHeight;
  }

  /* ------------------------------------------------------------------ */
  /*  Pannello delle azioni e decisioni                                  */
  /* ------------------------------------------------------------------ */
  function pannello() {
    var descr = $('sel-descr'), box = $('azioni');
    box.innerHTML = '';
    if (sel < 0) {
      descr.textContent = 'Nessuna casella scelta. Tocca la mappa.';
    } else {
      descr.textContent = M.nomeCasella(sel) + ': ' + parole(sel, true).join('; ') + '.';
      var nonOk = [];
      M.azioni(S, sel).forEach(function (a) {
        if (!a.ok) { nonOk.push(a); return; }
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'bai-azione';
        b.setAttribute('data-id', a.id);
        b.setAttribute('aria-disabled', 'false');
        var txt = document.createElement('span');
        txt.textContent = a.etichetta;
        var cs = document.createElement('span');
        cs.className = 'c';
        cs.textContent = a.costo + (a.costo === 1 ? ' azione' : ' azioni');
        b.appendChild(txt);
        b.appendChild(cs);
        b.addEventListener('click', function () { eseguiAzione(a.id); });
        box.appendChild(b);
      });
      if (nonOk.length) {
        var det = document.createElement('details');
        det.className = 'bai-nonposs';
        var sm = document.createElement('summary');
        sm.textContent = box.children.length ? 'Altre azioni, non disponibili qui' : 'Nessuna azione possibile qui: perché';
        det.appendChild(sm);
        var ul = document.createElement('ul');
        nonOk.forEach(function (a) {
          var li = document.createElement('li');
          li.textContent = a.etichetta + ': ' + a.motivo;
          ul.appendChild(li);
        });
        det.appendChild(ul);
        box.appendChild(det);
      }
    }
    var inPrep = S.giorno === 0;
    var bc = $('b-campagna'), ba = $('b-annulla');
    if (inPrep) { mostra(bc); mostra(ba); } else { nascondi(bc); nascondi(ba); }
    bc.setAttribute('aria-disabled', (S.pa < D.COSTI.campagna || S.campagne >= D.CAMPAGNE_MAX) ? 'true' : 'false');
    ba.setAttribute('aria-disabled', S.undo.length ? 'false' : 'true');
    var av = $('b-avanti'), avt = $('b-avanti-testo');
    if (inPrep) avt.textContent = 'Inizia la stagione';
    else avt.textContent = S.giorno < GIORNI ? 'Fine giornata ' + S.giorno : 'Concludi la stagione';
    av.setAttribute('aria-disabled', S.carta ? 'true' : 'false');
    statoLista();
  }

  function cartaDef() {
    var cr = null;
    D.CARTE.forEach(function (x) { if (S.carta && x.id === S.carta.id) cr = x; });
    return cr;
  }

  function disegnaCarta() {
    var box = $('carta');
    if (S.carta) {
      var cr = cartaDef();
      var html = '<h2 id="carta-titolo">Decisione: ' + esc(cr.titolo) + '</h2><p>' + esc(cr.testo) + '</p>' +
        '<div role="group" aria-label="Come rispondi?">';
      S.carta.ordine.forEach(function (idx, k) {
        html += '<button type="button" class="btn btn-outline-primary bai-opz" data-k="' + k + '">' + esc(cr.opzioni[idx].t) + '</button>';
      });
      html += '</div><p class="small mb-0">Prima di chiudere la giornata devi rispondere.</p>';
      box.innerHTML = html;
      mostra(box);
      Array.prototype.forEach.call(box.querySelectorAll('.bai-opz'), function (b) {
        b.addEventListener('click', function () { rispondi(parseInt(b.getAttribute('data-k'), 10)); });
      });
    } else if (cartaEsito) {
      box.innerHTML = '<h2 id="carta-titolo">Decisione: ' + esc(cartaEsito.titolo) + '</h2>' +
        '<div class="' + (cartaEsito.ok ? 'esito-ok' : 'esito-ko') + '"><p><strong>' + (cartaEsito.ok ? 'Scelta giusta.' : 'Scelta sbagliata: domani avrai un\'azione in meno.') + '</strong></p>' +
        '<p>' + esc(cartaEsito.perche) + '</p><p class="small mb-0">Fonte: ' + esc(fontiTesto(cartaEsito.fonte)) + '.</p></div>' +
        '<button type="button" class="btn btn-primary bai-opz mt-2" id="carta-ok">Ho capito</button>';
      mostra(box);
      $('carta-ok').addEventListener('click', function () {
        cartaEsito = null; disegnaCarta(); pannello();
        if (sel >= 0) cellEls[sel].focus();
      });
    } else {
      box.innerHTML = '';
      nascondi(box);
    }
  }

  function rispondi(k) {
    var es = M.rispondiCarta(S, k);
    if (!es) return;
    cartaEsito = es;
    annuncia((es.ok ? 'Scelta giusta. ' : 'Scelta sbagliata. ') + es.perche);
    disegnaCarta();
    tutto();
    var okBtn = $('carta-ok');
    if (okBtn) okBtn.focus();
  }

  function annuncia(t) { $('bai-annuncio').textContent = t; }

  function tutto() {
    aggiornaCelle();
    hud();
    pannello();
    sincronizzaCronaca();
  }

  function eseguiAzione(id) {
    if (!S || sel < 0) return;
    var r = M.esegui(S, id, sel);
    if (!r.ok) { annuncia(r.msg); return; }
    ultimaAzione = id;
    annuncia(r.msg);
    tutto();
    var b = document.querySelector('.bai-azione[data-id="' + id + '"][aria-disabled="false"]');
    if (b && document.activeElement && document.activeElement.classList.contains('bai-azione')) b.focus();
    else if (document.activeElement === document.body && cellEls[sel]) cellEls[sel].focus();
  }

  function avanti() {
    if (!S || S.fine) return;
    if (S.giorno === 0) {
      M.iniziaGiorno(S, 1);
      cartaEsito = null;
      annuncia('Comincia la stagione. Giorno 1 di ' + GIORNI + '. Hai ' + S.pa + ' azioni.');
      disegnaCarta();
      tutto();
      if (S.carta) $('carta').focus();
      return;
    }
    if (S.carta) { annuncia('Prima rispondi alla decisione.'); $('carta').focus(); return; }
    cartaEsito = null;
    var finita = M.fineGiorno(S);
    if (finita) { fine(); return; }
    var m = S.meteo.giorni[S.giorno];
    annuncia('Giorno ' + S.giorno + ' di ' + GIORNI + '. Vento ' + testoVento(m) + ', pericolosità ' + D.PERICOLO[M.pericolo(m)] + '. Hai ' + S.pa + ' azioni.');
    disegnaCarta();
    tutto();
    if (S.carta) $('carta').focus();
  }

  /* ------------------------------------------------------------------ */
  /*  Fine della stagione                                                */
  /* ------------------------------------------------------------------ */
  function fine() {
    var p = S.punteggio;
    $('final-punti').textContent = p.totale;
    $('final-max').textContent = p.max;
    $('end-parti').innerHTML = p.parti.map(function (x) {
      var perc = Math.round(100 * x.val / x.max);
      return '<div class="bai-parte"><span>' + esc(x.nome) + '</span><span class="barra" aria-hidden="true"><span style="width:' + perc + '%"></span></span><span class="n">' + x.val + ' / ' + x.max + '</span></div>';
    }).join('');

    var fatti = [];
    var cont = S.cont, tot = S.totali;
    fatti.push('Persone che avrebbero avuto ancora bisogno di un avviso: ' + cont.coinvolte + '.');
    fatti.push('Case e borghi toccati dal fuoco: ' + cont.caseperse + ' su ' + tot.case + '.');
    fatti.push('Bosco, prati e coltivi bruciati: ' + S.bruciato + ' caselle su ' + tot.veg + '.');
    fatti.push('Segnalazioni al 112: ' + cont.segnalazioni + '; avvisi alla popolazione: ' + cont.avvisi + '; evacuazioni supportate: ' + cont.evacuazioni + '.');
    var cause = {};
    S.calendario.forEach(function (e) { if (e.esito === 'acceso') cause[e.causa] = (cause[e.causa] || 0) + 1; });
    var elencoCause = Object.keys(cause).map(function (k) { return cause[k] + ' per ' + D.CAUSE[k]; });
    fatti.push(elencoCause.length ? 'Come sono nati gli incendi: ' + elencoCause.join('; ') + '.' : 'In questa stagione non è nato nessun incendio.');
    if (cont.evitati) fatti.push('Comportamenti a rischio evitati grazie alla campagna informativa: ' + cont.evitati + '.');
    var ok = S.risposteCarte.filter(function (x) { return x.ok; }).length;
    if (S.risposteCarte.length) fatti.push('Decisioni giuste con i cittadini: ' + ok + ' su ' + S.risposteCarte.length + '.');
    fatti.push('Nella realtà il piano di emergenza si prepara insieme alla protezione civile del Comune.');
    $('end-fatti').innerHTML = fatti.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');

    $('end-lezioni').innerHTML = D.LEZIONI.map(function (l) {
      return '<li>' + esc(l.t) + ' <span class="small text-muted">(' + esc(fontiTesto(l.f)) + ')</span></li>';
    }).join('');

    var bosco = 0;
    S.celle.forEach(function (c) { if (c.t === 'bosco' && c.stato === 'bruciato') bosco++; });
    var art = $('end-art10');
    if (bosco > 0) {
      var vinc = null;
      D.LEZIONI.forEach(function (l) { if (l.id === 'vincoli') vinc = l; });
      art.textContent = 'Nella realtà un bosco bruciato non torna com\'era subito. ' + vinc.t + ' (' + fontiTesto(vinc.f) + ')';
      mostra(art);
    } else { nascondi(art); }

    $('end-codice').textContent = 'Codice di questa stagione: ' + S.seme + '. Ogni nuova stagione ha una mappa e un meteo diversi.';

    nascondi($('game')); nascondi($('intro')); mostra($('end'));
    if (window.GiochiUtil && typeof window.GiochiUtil.salvaEMostraAttestato === 'function') {
      try { window.GiochiUtil.salvaEMostraAttestato('brigata-anti-incendio', p.totale, p.max, '#end'); } catch (e) { /* l'attestato è accessorio */ }
    }
    var t = $('end-titolo');
    t.focus();
    if (t.scrollIntoView) t.scrollIntoView({ block: 'start' });
  }

  /* ------------------------------------------------------------------ */
  /*  Legenda                                                            */
  /* ------------------------------------------------------------------ */
  function legenda() {
    function v(inner, bg) { return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" fill="' + bg + '"/>' + inner + '</svg>'; }
    function t(nome) { return '<use href="#t-' + nome + '" width="100" height="100"/>'; }
    var voci = [
      [v(t('bosco'), FILL.bosco), 'Bosco: vegetazione media'],
      [v(t('prato'), FILL.prato), 'Prato e incolto secco: brucia in fretta'],
      [v(t('coltivo'), FILL.coltivo), 'Oliveto o vigneto: brucia meno, ma l\'erba secca tra le file sì'],
      [v(t('casa'), FILL.casa), 'Casa isolata'],
      [v(t('borgo'), FILL.borgo), 'Borgo'],
      [v(t('lago'), FILL.lago), 'Lago: non brucia'],
      [v('<path d="M0 50 H100" stroke="#8d8472" stroke-width="22"/><path d="M0 50 H100" stroke="#faf7ee" stroke-width="13"/>', FILL.strada), 'Strada'],
      [v(t('roccia'), FILL.roccia), 'Terreno roccioso: non brucia'],
      [v('<path d="M5 9 H22 M5 16 H22 M5 23 H22" stroke="#3b2f18" stroke-width="3.5" stroke-linecap="round"/><rect width="100" height="100" fill="#3b2f18" opacity=".15"/>', FILL.bosco), 'Tacche in alto a sinistra: più tacche, più in alto (il fuoco sale in fretta)'],
      [v('<rect x="60" y="43" width="9" height="9" fill="#7a5a12" stroke="#fff" stroke-width="1.5"/><rect x="72" y="43" width="9" height="9" fill="#7a5a12" stroke="#fff" stroke-width="1.5"/>', FILL.bosco), 'Quadratini in basso a destra: vegetazione secca (1 poca, 3 molta)'],
      [v(G.fiamme(2) + G.bordoFuoco + G.tag112, '#f6b88f'), 'Incendio avvistato: fiamme (più sono, più è intenso), bordo tratteggiato; «112» = già segnalato'],
      [v(G.spento + G.braci, FILL.bosco), 'Zona spenta con braci: può riprendere, va bonificata'],
      [v(G.bruciato + G.croce, '#34312d'), 'Zona bruciata'],
      [v(G.taglio, FILL.bosco), 'Viale tagliafuoco'],
      [v(G.vasca, FILL.bosco), 'Punto d\'acqua (anello tratteggiato: rifornito oggi)'],
      [v(G.vedetta, FILL.bosco), 'Posto di avvistamento'],
      [v(G.staz, FILL.strada), 'Distaccamento dei Vigili del Fuoco'],
      [v(G.blocco, FILL.strada), 'Strada interrotta'],
      [v(G.fascia + t('casa'), FILL.casa), 'Fascia di sicurezza attorno alla casa'],
      [v(G.persona('ignara'), FILL.casa), 'Persone non avvisate'],
      [v(G.persona('allertata'), FILL.casa), 'Persone avvisate'],
      [v(G.persona('evacuando'), FILL.casa), 'Evacuazione in corso'],
      [v(G.persona('evacuata'), FILL.casa), 'Persone al sicuro'],
      [v(G.escursionisti('ignara'), FILL.bosco), 'Escursionisti (non avvisati)'],
      [v(G.pattuglia, FILL.bosco), 'Pattuglia di avvistamento di oggi'],
      [v(G.prio, FILL.bosco), 'Zona indicata come priorità al direttore delle operazioni di spegnimento']
    ];
    $('legenda').innerHTML = voci.map(function (x) { return '<li>' + x[0] + '<span>' + esc(x[1]) + '</span></li>'; }).join('');
  }

  /* ------------------------------------------------------------------ */
  /*  Avvio                                                              */
  /* ------------------------------------------------------------------ */
  function inizia() {
    S = nuovaStagione();
    sceltaSeme = S.seme;
    sel = -1;
    foc = Math.floor(H / 2) * W + Math.floor(W / 2);
    logIdx = 0;
    cartaEsito = null;
    $('cronaca').innerHTML = '';
    costruisciMappa();
    nascondi($('intro')); nascondi($('end')); mostra($('game'));
    impostaZoom(zoomPredefinito());
    disegnaCarta();
    S.log.push({ g: 0, t: 'Prima della stagione hai ' + S.pa + ' azioni per preparare il territorio. ' + D.TESTI.ruoloSpegnimento, imp: true });
    S.log.push({ g: 0, t: D.TESTI.numero, imp: false });
    S.log.push({ g: 0, t: D.TESTI.campagna, imp: false });
    S.log.push({ g: 0, t: D.TESTI.evacuazione, imp: false });
    tutto();
    annuncia('Nuova stagione. Preparazione: hai ' + S.pa + ' azioni.');
    cellEls[foc].focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function collega() {
    $('start').addEventListener('click', inizia);
    $('restart').addEventListener('click', inizia);
    $('b-avanti').addEventListener('click', avanti);
    $('b-campagna').addEventListener('click', function () {
      if (!S || this.getAttribute('aria-disabled') === 'true') return;
      if (M.campagna(S)) { annuncia('Campagna informativa fatta.'); tutto(); }
    });
    $('b-annulla').addEventListener('click', function () {
      if (!S || this.getAttribute('aria-disabled') === 'true') return;
      if (M.annulla(S)) { annuncia('Ultima azione annullata.'); tutto(); }
    });
    $('z-meno').addEventListener('click', function () { impostaZoom(zoomIdx - 1); });
    $('z-piu').addEventListener('click', function () { impostaZoom(zoomIdx + 1); });
    $('z-reset').addEventListener('click', function () { impostaZoom(zoomPredefinito()); });
    $('mappa').addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== this && !(t.classList && t.classList.contains('bai-cella'))) t = t.parentNode;
      if (!t || t === this) return;
      scegli(parseInt(t.getAttribute('data-i'), 10), true);
    });
    $('mappa').addEventListener('keydown', tastiera);
    legenda();
  }

  collega();

  /* Lettura dello stato per le prove automatiche; non modifica nulla. */
  window.BAI_GIOCO = { stato: function () { return S; }, seme: function () { return sceltaSeme; } };
})();
