/* Laboratorio dei fenomeni — modelli didattici di /formazione/laboratorio-dei-fenomeni/.
   Shortcode laboratorio-fenomeni. Senza JavaScript restano le tabelle già
   calcolate al build con le stesse formule; qui compaiono i comandi.
   Formule e fonti nel commento dello shortcode e nella pagina.
   Nessuna richiesta di rete, nessun dato salvato. ECMAScript 2018. */
(function () {
  'use strict';

  /* Numero all'italiana, con il punto delle migliaia anche a quattro cifre
     (5.600, come lang.FormatNumber nelle tabelle della build: toLocaleString
     scrive 5600). */
  function fmt(n, dec) {
    var parti = Number(n).toFixed(dec).split('.');
    var intera = parti[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return parti.length > 1 ? intera + ',' + parti[1] : intera;
  }
  /* «Quante volte», arrotondato come il partial laboratorio-fenomeni-volte. */
  function volte(r) {
    if (r < 10) return fmt(Math.round(r), 0);
    var e = Math.floor(Math.log(r) / Math.LN10);
    var p = Math.pow(10, e - 1);
    return fmt(Math.round(r / p) * p, 0);
  }
  function movimentoRidotto() {
    var h = document.documentElement.classList;
    return h.contains('a11y-pause-anim') || h.contains('a11y-pause-animations') ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function mostra(box, sel) {
    var el = box.querySelector(sel);
    if (el) el.removeAttribute('hidden'); // anche sull'SVG, che non ha la proprietà hidden
    return el;
  }
  function q(box, sel) { return box.querySelector(sel); }
  function scelto(box, nome) {
    var r = box.querySelector('input[name="' + nome + '"]:checked');
    return r ? r.value : '';
  }

  /* ---------- Terremoto ---------- */
  function terremoto(box) {
    var a = q(box, '#lf-t-a'), b = q(box, '#lf-t-b');
    var out = q(box, '.lf-risultato');
    function aggiorna() {
      var ma = parseFloat(a.value), mb = parseFloat(b.value);
      q(box, '#lf-t-a-val').textContent = fmt(ma, 1);
      q(box, '#lf-t-b-val').textContent = fmt(mb, 1);
      var d = Math.round(Math.abs(mb - ma) * 10) / 10;
      if (d === 0) {
        out.innerHTML = '<p>I due terremoti hanno la stessa magnitudo: liberano circa la stessa energia.</p>';
        return;
      }
      var forte = mb > ma ? 'secondo' : 'primo', debole = mb > ma ? 'primo' : 'secondo';
      out.innerHTML = '<p>La differenza è di ' + fmt(d, 1) + ' punti di magnitudo. Il ' + forte +
        ' terremoto libera <strong>circa ' + volte(Math.pow(10, 1.5 * d)) + ' volte</strong> l\'energia del ' + debole +
        '. Sul sismogramma le sue onde sono circa ' + volte(Math.pow(10, d)) + ' volte più ampie.</p>' +
        '<p>Questo non dice quanti danni farà: dipende da distanza, profondità, terreno ed edifici.</p>';
    }
    a.addEventListener('input', aggiorna);
    b.addEventListener('input', aggiorna);
    aggiorna();
  }

  /* ---------- Allagamento ---------- */
  function allagamento(box) {
    var imp = q(box, '#lf-a-imp'), pio = q(box, '#lf-a-pioggia');
    var out = q(box, '.lf-risultato');
    var scorre = q(box, '.lf-barra-scorre'), resta = q(box, '.lf-barra-resta');
    function aggiorna() {
      var i = parseInt(imp.value, 10), mm = parseInt(pio.value, 10);
      q(box, '#lf-a-imp-val').textContent = i;
      q(box, '#lf-a-pioggia-val').textContent = mm;
      var f = i / 100;
      var phi = 0.9 * f + 0.2 * (1 - f);
      var totale = mm * 1000;
      var arriva = Math.round(phi * totale / 100) * 100;
      var resto = totale - arriva;
      scorre.style.width = (phi * 100).toFixed(1) + '%';
      resta.style.width = ((1 - phi) * 100).toFixed(1) + '%';
      out.innerHTML = '<p>Su 1.000 metri quadrati cadono ' + fmt(totale, 0) + ' litri d\'acqua in un\'ora. ' +
        'Con il ' + i + ' per cento di superficie impermeabile ne scorrono verso i tombini <strong>circa ' +
        fmt(arriva, 0) + '</strong> (coefficiente ' + fmt(phi, 2) + '). Gli altri ' + fmt(resto, 0) +
        ' non arrivano subito alla rete: restano nelle pozzanghere o entrano nel terreno.</p>';
    }
    imp.addEventListener('input', aggiorna);
    pio.addEventListener('input', aggiorna);
    aggiorna();
  }

  /* ---------- Frana ---------- */
  function frana(box) {
    var pend = q(box, '#lf-f-pend');
    var out = q(box, '.lf-risultato');
    var svg = q(box, '.lf-pendio');
    var tphi = Math.tan(30 * Math.PI / 180);
    function esito(fs) {
      var r = Math.round(fs * 100) / 100;
      if (r < 1) return 'scivola';
      if (r < 1.15) return 'limite';
      return 'regge';
    }
    function disegna(beta, saturo, es) {
      var t = Math.tan(beta * Math.PI / 180);
      var w = 280, h = w * t;
      if (h > 130) { h = 130; w = h / t; }
      var x0 = 20, y0 = 150, x1 = x0 + w, y1 = y0 - h;
      var s = Math.sin(beta * Math.PI / 180), c = Math.cos(beta * Math.PI / 180), sp = 9;
      q(svg, '.lf-pendio-roccia').setAttribute('points', x0 + ',' + y0 + ' ' + x1 + ',' + y0 + ' ' + x1 + ',' + y1);
      q(svg, '.lf-pendio-strato').setAttribute('points',
        x0 + ',' + y0 + ' ' + x1 + ',' + y1 + ' ' + (x1 + sp * s).toFixed(1) + ',' + (y1 + sp * c).toFixed(1) + ' ' +
        (x0 + sp * s).toFixed(1) + ',' + (y0 + sp * c).toFixed(1));
      var ax = x0 + 40 * c, ay = y0 - 40 * s;
      q(svg, '.lf-pendio-arco').setAttribute('d', 'M' + (x0 + 40) + ',' + y0 + ' A40,40 0 0,0 ' + ax.toFixed(1) + ',' + ay.toFixed(1));
      q(svg, '.lf-pendio-testo').textContent = beta + '°';
      svg.classList.toggle('lf-saturo', saturo);
      svg.classList.toggle('lf-scivola', es === 'scivola');
    }
    function aggiorna() {
      var beta = parseInt(pend.value, 10);
      var saturo = scelto(box, 'lf-f-acqua') === 'saturo';
      q(box, '#lf-f-pend-val').textContent = beta;
      var fs = tphi / Math.tan(beta * Math.PI / 180);
      if (saturo) fs = fs / 2;
      var es = esito(fs);
      var parole = {
        regge: 'Nel modello lo strato <strong>regge</strong>: le forze che lo trattengono superano quelle che lo spingono giù.',
        limite: 'Nel modello lo strato è <strong>al limite</strong>: basta poco, per esempio altra acqua o uno scavo alla base, perché scivoli.',
        scivola: 'Nel modello lo strato <strong>scivola</strong>: le forze che lo spingono giù superano quelle che lo trattengono.'
      };
      out.className = 'lf-risultato lf-esito-' + es;
      out.innerHTML = '<p>Pendenza ' + beta + ' gradi, terreno ' + (saturo ? 'pieno d\'acqua' : 'asciutto') +
        ': fattore di sicurezza ' + fmt(Math.round(fs * 100) / 100, 2) + '. ' + parole[es] + '</p>';
      disegna(beta, saturo, es);
    }
    pend.addEventListener('input', aggiorna);
    Array.prototype.forEach.call(box.querySelectorAll('input[name="lf-f-acqua"]'), function (r) {
      r.addEventListener('change', aggiorna);
    });
    aggiorna();
  }

  /* ---------- Vulcano ---------- */
  function vulcano(box) {
    var out = q(box, '.lf-risultato');
    function aggiorna() {
      var chiave = scelto(box, 'lf-v-visc') + '-' + scelto(box, 'lf-v-gas');
      Array.prototype.forEach.call(box.querySelectorAll('td[data-v]'), function (td) {
        var sel = td.getAttribute('data-v') === chiave;
        td.classList.toggle('lf-sel', sel);
        if (sel) {
          var p = document.createElement('p');
          p.textContent = td.textContent;
          out.textContent = '';
          out.appendChild(p);
        }
      });
    }
    Array.prototype.forEach.call(box.querySelectorAll('input[type="radio"]'), function (r) {
      r.addEventListener('change', aggiorna);
    });
    aggiorna();
  }

  /* ---------- Incendio: automa cellulare con numeri casuali ripetibili ---------- */
  function incendio(box) {
    var C = 30, R = 20, L = 20;
    var VEG = 0, FUOCO = 1, BRUCIATO = 2, TAGLIA = 3;
    var canvas = q(box, '#lf-i-canvas'), ctx = canvas.getContext ? canvas.getContext('2d') : null;
    if (!ctx) return;
    var out = q(box, '.lf-risultato');
    var bAvvia = q(box, '#lf-i-avvia'), bPasso = q(box, '#lf-i-passo'), bFerma = q(box, '#lf-i-ferma'), bNuovo = q(box, '#lf-i-nuovo');
    var griglia, passo, timer = null, seme = 20261207, saltoOltre = false, vegetali = 0;

    function casuale(s) { /* mulberry32 */
      return function () {
        s |= 0; s = s + 0x6D2B79F5 | 0;
        var t = Math.imul(s ^ s >>> 15, 1 | s);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }
    var rnd = casuale(seme);
    function opzioni() {
      return {
        vento: parseInt(scelto(box, 'lf-i-vento') || '0', 10),
        secca: scelto(box, 'lf-i-veg') === 'secca',
        pendio: q(box, '#lf-i-pendio').checked,
        taglia: q(box, '#lf-i-taglia').checked
      };
    }
    function nuovo() {
      ferma();
      var o = opzioni();
      seme += 1; rnd = casuale(seme);
      griglia = []; vegetali = 0; passo = 0; saltoOltre = false;
      for (var r = 0; r < R; r++) {
        var riga = [];
        for (var c = 0; c < C; c++) {
          var t = o.taglia && (c === 17 || c === 18);
          riga.push(t ? TAGLIA : VEG);
          if (!t) vegetali++;
        }
        griglia.push(riga);
      }
      griglia[10][5] = FUOCO;
      disegna();
      racconta(true);
    }
    function prob(o, dc, dr) {
      var p = o.secca ? 0.55 : 0.22;
      if (o.vento === 1) { if (dc > 0) p *= 1.8; else if (dc < 0) p *= 0.5; }
      if (o.vento === 2) { if (dc > 0) p *= 2.8; else if (dc < 0) p *= 0.2; else p *= 0.8; }
      if (o.pendio) { if (dr < 0) p *= 1.8; else if (dr > 0) p *= 0.6; }
      if (dc !== 0 && dr !== 0) p *= 0.6; /* diagonali più lontane */
      return Math.min(p, 0.95);
    }
    function unPasso() {
      var o = opzioni(), accesi = [], r, c, dr, dc;
      for (r = 0; r < R; r++) for (c = 0; c < C; c++) {
        if (griglia[r][c] !== FUOCO) continue;
        for (dr = -1; dr <= 1; dr++) for (dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          var nr = r + dr, nc = c + dc;
          if (nr < 0 || nr >= R || nc < 0 || nc >= C || griglia[nr][nc] !== VEG) continue;
          if (rnd() < prob(o, dc, dr)) accesi.push([nr, nc]);
        }
        /* Con vento forte le faville possono saltare in avanti, anche oltre il tagliafuoco */
        if (o.vento === 2 && rnd() < (o.secca ? 0.06 : 0.03)) {
          var fr = r + Math.floor(rnd() * 3) - 1, fc = c + 3 + Math.floor(rnd() * 3);
          if (fr >= 0 && fr < R && fc < C && griglia[fr][fc] === VEG) accesi.push([fr, fc]);
        }
        griglia[r][c] = BRUCIATO;
      }
      accesi.forEach(function (p) {
        griglia[p[0]][p[1]] = FUOCO;
        if (o.taglia && p[1] > 18) saltoOltre = true;
      });
      passo++;
      return accesi.length > 0;
    }
    function conta() {
      var f = 0, b = 0;
      for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) {
        if (griglia[r][c] === FUOCO) f++; else if (griglia[r][c] === BRUCIATO) b++;
      }
      return { fuoco: f, bruciati: b };
    }
    function disegna() {
      var secca = opzioni().secca;
      var col = [secca ? '#c9a227' : '#2f7d32', '#e4572e', '#3a3a3a', '#e8dcc0'];
      for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) {
        ctx.fillStyle = col[griglia[r][c]];
        ctx.fillRect(c * L, r * L, L, L);
        ctx.strokeStyle = 'rgba(0,0,0,.15)';
        ctx.strokeRect(c * L + 0.5, r * L + 0.5, L - 1, L - 1);
      }
    }
    function racconta(inizio) {
      var n = conta(), o = opzioni();
      var perc = Math.round((n.bruciati + n.fuoco) / vegetali * 100);
      var t;
      if (inizio) {
        t = 'Il fuoco parte da una cella a sinistra, al centro del bosco. Premi «Accendi e guarda» o «Un passo».';
      } else if (n.fuoco > 0) {
        t = 'Passo ' + passo + '. Bruciano ora ' + n.fuoco + ' celle; il fuoco ha raggiunto il ' + perc + ' per cento del bosco.';
      } else {
        t = 'Il fuoco si è spento al passo ' + passo + ': ha bruciato il ' + perc + ' per cento del bosco.';
      }
      if (!inizio && o.taglia) {
        t += saltoOltre ? ' Il fuoco ha superato la fascia tagliafuoco.' : ' Finora il fuoco non ha superato la fascia tagliafuoco.';
      }
      out.innerHTML = '<p>' + t + '</p>';
      canvas.setAttribute('aria-label', 'Griglia del bosco simulato. ' + t);
    }
    function ferma() {
      if (timer) { clearInterval(timer); timer = null; }
      out.removeAttribute('aria-busy');
      bAvvia.disabled = false; bFerma.disabled = true;
    }
    function avvia() {
      if (conta().fuoco === 0) nuovo();
      if (movimentoRidotto()) { /* nessuna animazione: si mostra subito l'esito */
        var guard = 0;
        while (unPasso() && guard++ < 400) { /* fino allo spegnimento */ }
        if (conta().fuoco > 0) unPasso();
        disegna(); racconta(false);
        return;
      }
      bAvvia.disabled = true; bFerma.disabled = false;
      out.setAttribute('aria-busy', 'true');
      timer = setInterval(function () {
        var vivo = unPasso();
        disegna();
        if (!vivo && conta().fuoco === 0) { ferma(); }
        racconta(false);
      }, 180);
    }
    bAvvia.addEventListener('click', avvia);
    bPasso.addEventListener('click', function () {
      ferma();
      if (conta().fuoco === 0) nuovo();
      unPasso(); disegna(); racconta(false);
    });
    bFerma.addEventListener('click', function () { ferma(); racconta(false); });
    bNuovo.addEventListener('click', nuovo);
    Array.prototype.forEach.call(box.querySelectorAll('.lf-comandi input'), function (i) {
      i.addEventListener('change', nuovo);
    });
    /* «Pausa animazioni» attivata a pagina aperta ferma la simulazione */
    if (window.MutationObserver) {
      new MutationObserver(function () { if (timer && movimentoRidotto()) { ferma(); racconta(false); } })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden && timer) { ferma(); racconta(false); } });
    nuovo();
  }

  var MODELLI = { terremoto: terremoto, allagamento: allagamento, frana: frana, vulcano: vulcano, incendio: incendio };

  function avvia() {
    Array.prototype.forEach.call(document.querySelectorAll('.lf[data-modello]'), function (box) {
      var f = MODELLI[box.getAttribute('data-modello')];
      if (!f) return;
      box.classList.add('lf-js');
      ['.lf-comandi', '.lf-risultato', '.lf-barre', '.lf-pendio', '.lf-incendio-quadro'].forEach(function (s) { mostra(box, s); });
      f(box);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia);
  else avvia();
})();
