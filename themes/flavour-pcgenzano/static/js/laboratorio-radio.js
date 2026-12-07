/* Laboratorio delle comunicazioni — modelli didattici di
   /formazione/laboratorio-delle-comunicazioni/ (shortcode laboratorio-radio).
   Senza JavaScript restano le tabelle già calcolate al build con le stesse
   formule e gli stessi dati; qui compaiono i comandi.
   Formule e fonti nel commento dello shortcode e nella pagina.
   Nessuna richiesta di rete, nessun dato salvato. ECMAScript 2018. */
(function () {
  'use strict';

  function fmt(n, dec) {
    var parti = Number(n).toFixed(dec).split('.');
    var intera = parti[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return parti.length > 1 ? intera + ',' + parti[1] : intera;
  }
  function q(box, sel) { return box.querySelector(sel); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function elenco(nomi) {
    if (nomi.length === 1) return nomi[0];
    return nomi.slice(0, -1).join(', ') + ' e ' + nomi[nomi.length - 1];
  }

  /* ---------- Orizzonte radio ----------
     d = radice(2 k a h), k = 4/3, a = 6.370 km: d ≈ 4,12 radice(h) km. */
  function orizzonte(box) {
    var a = q(box, '#lr-o-a'), b = q(box, '#lr-o-b');
    var out = q(box, '.lf-risultato');
    function aggiorna() {
      var ha = parseInt(a.value, 10), hb = parseInt(b.value, 10);
      q(box, '#lr-o-a-val').textContent = fmt(ha, 0);
      q(box, '#lr-o-b-val').textContent = fmt(hb, 0);
      var da = 4.12 * Math.sqrt(ha), db = 4.12 * Math.sqrt(hb);
      var d = da + db;
      out.innerHTML = '<p>Su un terreno liscio e senza ostacoli, le due antenne si «vedono» fino a <strong>circa ' +
        fmt(Math.round(d), 0) + ' chilometri</strong> di distanza: circa ' + fmt(Math.round(da), 0) +
        ' dalla parte della prima e circa ' + fmt(Math.round(db), 0) + ' dalla parte della seconda.</p>' +
        '<p>Oltre, la curvatura della Terra si mette in mezzo. Una collina, un palazzo o un bosco possono bloccare il segnale anche molto prima.</p>';
    }
    a.addEventListener('input', aggiorna);
    b.addEventListener('input', aggiorna);
    aggiorna();
  }

  /* ---------- Rete con stazioni spente ----------
     Gli stessi dati dello shortcode (stazioni e collegamenti). */
  var NOMI = { sala: 'Sala operativa', ponte: 'Ponte radio sulla collina', a: 'Squadra A', b: 'Squadra B', c: 'Squadra C', area: 'Area di attesa' };
  var ORDINE = ['ponte', 'a', 'b', 'c', 'area'];
  var LINK = [['sala', 'ponte'], ['ponte', 'a'], ['ponte', 'b'], ['ponte', 'c'], ['a', 'b'], ['b', 'area'], ['c', 'area'], ['sala', 'c']];

  function rete(box) {
    var out = q(box, '.lf-risultato');
    var caselle = box.querySelectorAll('.lf-comandi input[type="checkbox"]');
    function aggiorna() {
      var spenti = {};
      Array.prototype.forEach.call(caselle, function (c) { if (c.checked) spenti[c.value] = true; });
      /* Ricerca in ampiezza dalla sala operativa, solo fra stazioni accese. */
      var raggiunte = { sala: true }, coda = ['sala'];
      while (coda.length) {
        var x = coda.shift();
        LINK.forEach(function (l) {
          var y = l[0] === x ? l[1] : (l[1] === x ? l[0] : null);
          if (y && !spenti[y] && !raggiunte[y]) { raggiunte[y] = true; coda.push(y); }
        });
      }
      var ok = [], isolate = [], spente = [];
      ORDINE.forEach(function (id) {
        if (spenti[id]) spente.push(NOMI[id]);
        else if (raggiunte[id]) ok.push(NOMI[id]);
        else isolate.push(NOMI[id]);
      });
      Array.prototype.forEach.call(box.querySelectorAll('.lr-nodo'), function (n) {
        var id = n.getAttribute('data-id');
        n.classList.toggle('lr-spento', !!spenti[id]);
        n.classList.toggle('lr-isolato', !spenti[id] && !raggiunte[id]);
      });
      Array.prototype.forEach.call(box.querySelectorAll('.lr-link'), function (l) {
        l.classList.toggle('lr-spento', !!(spenti[l.getAttribute('data-da')] || spenti[l.getAttribute('data-a')]));
      });
      var h = '';
      if (spente.length) h += '<p>Spente: ' + elenco(spente) + '.</p>';
      if (ok.length) h += '<p>Riescono ancora a parlare con la sala operativa, direttamente o con l\'aiuto di altre stazioni: <strong>' + elenco(ok) + '</strong>.</p>';
      if (isolate.length) h += '<p>Restano <strong>isolate</strong>: ' + elenco(isolate) + '. Nessun percorso porta più alla sala operativa: servirebbe una stazione in più a fare da ponte, o qualcuno che porti il messaggio a mano.</p>';
      else h += '<p>Nessuna stazione accesa è isolata.</p>';
      out.innerHTML = h;
    }
    Array.prototype.forEach.call(caselle, function (c) { c.addEventListener('change', aggiorna); });
    aggiorna();
  }

  /* ---------- Alfabeto fonetico (SERA.14020, tabella S14-2) ---------- */
  var ALFA = ['Alfa', 'Bravo', 'Charlie', 'Delta', 'Echo', 'Foxtrot', 'Golf', 'Hotel', 'India', 'Juliett', 'Kilo', 'Lima', 'Mike',
    'November', 'Oscar', 'Papa', 'Quebec', 'Romeo', 'Sierra', 'Tango', 'Uniform', 'Victor', 'Whiskey', 'X-ray', 'Yankee', 'Zulu'];

  function alfabeto(box) {
    var campo = q(box, '#lr-a-testo');
    var out = q(box, '.lf-risultato');
    function aggiorna() {
      /* Lettere accentate ricondotte alla lettera base (è → E). */
      var t = campo.value.normalize ? campo.value.normalize('NFD').replace(/[̀-ͯ]/g, '') : campo.value;
      var voci = [];
      for (var i = 0; i < t.length; i++) {
        var ch = t.charAt(i).toUpperCase();
        var c = ch.charCodeAt(0);
        if (c >= 65 && c <= 90) voci.push(ch + ' come ' + ALFA[c - 65]);
        else if (c >= 48 && c <= 57) voci.push('cifra ' + ch);
      }
      if (!voci.length) {
        out.innerHTML = '<p>Scrivi almeno una lettera per vedere come si compita.</p>';
        return;
      }
      out.innerHTML = '<p>Si compita così, una parola alla volta:</p><ol class="lr-sillabe">' +
        voci.map(function (v) { return '<li>' + esc(v) + '</li>'; }).join('') + '</ol>';
    }
    var esempi = box.querySelectorAll('[data-parola]');
    function segnaEsempio() {
      Array.prototype.forEach.call(esempi, function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-parola') === campo.value ? 'true' : 'false');
      });
    }
    /* Parole d'esempio da toccare: alla LIM non serve la tastiera. */
    Array.prototype.forEach.call(esempi, function (b) {
      b.addEventListener('click', function () {
        campo.value = b.getAttribute('data-parola');
        aggiorna();
        segnaEsempio();
      });
    });
    campo.addEventListener('input', function () { aggiorna(); segnaEsempio(); });
    aggiorna();
    segnaEsempio();
  }

  var MODELLI = { orizzonte: orizzonte, rete: rete, alfabeto: alfabeto };

  function avvia() {
    Array.prototype.forEach.call(document.querySelectorAll('.lf[data-modello]'), function (box) {
      var f = MODELLI[box.getAttribute('data-modello')];
      if (!f) return;
      box.classList.add('lf-js');
      ['.lf-comandi', '.lf-risultato', '.lr-rete-schema'].forEach(function (s) {
        var el = box.querySelector(s);
        if (el) el.removeAttribute('hidden');
      });
      f(box);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia);
  else avvia();
})();
