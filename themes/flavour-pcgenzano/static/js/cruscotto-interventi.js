/* Cruscotto degli interventi di /open-data/ (shortcode interventi-anni, 30/12/2026).
   Scelta dell'anno, filtro del mese con azzeramento, contatori e viste
   (tipologia, mezzi, ore di inizio) sopra i grafici di grafico-interattivo.js:
   il filtro è lo stesso evento «gi:filtro», quindi menu, grafico dei mesi,
   calendario e barre restano d'accordo. Un solo annuncio per ogni scelta.
   Senza questo script la pagina mostra tutti gli anni e tutte le viste. */
(function () {
  'use strict';

  function lista(nodi) { return Array.prototype.slice.call(nodi); }
  function movimentoRidotto() {
    var h = document.documentElement.classList;
    return (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
      h.contains('a11y-pause-anim') || h.contains('a11y-pause-animations');
  }
  function scrivi(v, decimali) {
    var p = v.toFixed(decimali).split('.');
    return p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (p[1] ? ',' + p[1] : '');
  }

  /* Contatore: chi legge con la voce trova subito il valore giusto; le cifre
     che scorrono sono solo visive (aria-hidden) e non annunciano nulla. */
  function contatore(dd) {
    var testo = dd.textContent.trim();
    var valore = dd.hasAttribute('data-valore') ? parseFloat(dd.getAttribute('data-valore')) : null;
    var decimali = dd.getAttribute('data-cru') === 'ore' ? 1 : 0;
    var fermo = document.createElement('span'), mosso = document.createElement('span');
    fermo.className = 'visually-hidden';
    mosso.setAttribute('aria-hidden', 'true');
    fermo.textContent = mosso.textContent = testo;
    dd.textContent = '';
    dd.appendChild(fermo);
    dd.appendChild(mosso);
    var giro = 0;
    function vai(nuovo, da) {
      var mio = ++giro;
      var partenza = da === undefined ? (valore || 0) : da;
      valore = nuovo;
      dd.classList.toggle('cru-senza', nuovo === null);
      fermo.textContent = nuovo === null ? 'non pubblicate' : scrivi(nuovo, decimali);
      if (nuovo === null || movimentoRidotto() || !window.requestAnimationFrame || document.hidden) {
        mosso.textContent = fermo.textContent;
        return;
      }
      var inizio = null;
      function passo(t) {
        if (mio !== giro) return;
        if (inizio === null) inizio = t;
        var x = Math.min(1, (t - inizio) / 700);
        mosso.textContent = scrivi(partenza + (nuovo - partenza) * (1 - Math.pow(1 - x, 3)), x < 1 ? 0 : decimali);
        if (x < 1) window.requestAnimationFrame(passo);
      }
      window.requestAnimationFrame(passo);
      /* se il browser sospende le animazioni il valore finale arriva lo stesso */
      setTimeout(function () { if (mio === giro) { giro++; mosso.textContent = fermo.textContent; } }, 1200);
    }
    return { vai: vai, valore: function () { return valore; } };
  }

  function pannello(el, annuncia) {
    var chiave = el.getAttribute('data-chiave');
    var filtri = el.querySelector('.cru-filtri');
    var titolo = el.querySelector('h4').textContent.trim();
    if (!filtri) return { titolo: titolo, sintesi: function () { return titolo + ': nessun rapporto approvato finora.'; }, azzera: function () {}, mostra: function () {}, vista: function () {} };
    var menu = filtri.querySelector('.cru-mese');
    var azzera = filtri.querySelector('.cru-azzera');
    var dl = el.querySelector('.cru-numeri');
    var mesi = JSON.parse(dl.getAttribute('data-cru-mesi'));
    var campi = {}, tutti = {};
    lista(dl.querySelectorAll('[data-cru]')).forEach(function (dd) {
      var k = dd.getAttribute('data-cru');
      campi[k] = contatore(dd);
      tutti[k] = campi[k].valore();
    });
    filtri.hidden = false;
    el.querySelector('.cru-nota-fissi').hidden = false;

    function filtra(mese) {
      var o = menu.querySelector('option[value="' + (mese || '') + '"]');
      var e = o.textContent.trim();
      document.dispatchEvent(new CustomEvent('gi:filtro', { detail: {
        chiave: chiave, mese: mese || null, etichetta: mese ? e.charAt(0).toLowerCase() + e.slice(1) : null } }));
    }
    menu.addEventListener('change', function () { filtra(menu.value); });
    azzera.addEventListener('click', function () { filtra(''); menu.focus(); });

    function sintesi() {
      var o = menu.options[menu.selectedIndex].textContent.trim();
      var n = campi.n.valore(), ore = campi.ore.valore(), g = campi.g.valore();
      return titolo + ', ' + o.charAt(0).toLowerCase() + o.slice(1) + ': ' + scrivi(n, 0) + (n === 1 ? ' intervento' : ' interventi') +
        ' in ' + g + (g === 1 ? ' giornata, ' : ' giornate, ') + scrivi(ore, 1) + ' ore.';
    }
    document.addEventListener('gi:filtro', function (ev) {
      if (ev.detail.chiave !== chiave) return;
      var m = ev.detail.mese;
      menu.value = m || '';
      azzera.disabled = !m;
      var valori = m ? mesi[m] : tutti;
      Object.keys(campi).forEach(function (k) { campi[k].vai(valori[k]); });
      annuncia(sintesi());
    });

    var gruppo = el.querySelector('.cru-viste');
    var bottoni = lista(gruppo.querySelectorAll('.cru-vista-btn'));
    var viste = lista(el.querySelectorAll('.cru-vista'));
    function vista(nome) {
      viste.forEach(function (v) { v.classList.toggle('cru-attiva', v.getAttribute('data-vista') === nome); });
      bottoni.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vista') === nome ? 'true' : 'false'); });
    }
    gruppo.hidden = false;
    gruppo.addEventListener('click', function (ev) {
      var b = ev.target.closest('.cru-vista-btn');
      if (b) vista(b.getAttribute('data-vista'));
    });

    return {
      titolo: titolo, sintesi: sintesi, vista: vista,
      azzera: function () { if (menu.value) filtra(''); },
      mostra: function () { Object.keys(campi).forEach(function (k) { campi[k].vai(tutti[k], 0); }); }
    };
  }

  function cruscotto(cru) {
    var stato = cru.querySelector('.cru-stato');
    var muto = true;
    function annuncia(t) { if (!muto) stato.textContent = t; }
    var anni = lista(cru.querySelectorAll('.cru-anno-btn'));
    var pannelli = {};
    lista(cru.querySelectorAll('.cru-pannello')).forEach(function (el) {
      pannelli[el.getAttribute('data-anno')] = { el: el, p: pannello(el, annuncia) };
    });
    var visto = {};

    function anno(a, parla) {
      Object.keys(pannelli).forEach(function (k) {
        var x = pannelli[k];
        if (k !== a) {
          /* la riproduzione del calendario non va avanti nell'anno nascosto */
          var play = x.el.querySelector('.gi-play');
          if (play && x.el.querySelector('.gi-play-testo').textContent === 'Pausa') play.click();
          muto = true;
          x.p.azzera();
        }
        x.el.classList.toggle('cru-attivo', k === a);
      });
      anni.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-anno') === a ? 'true' : 'false'); });
      muto = false;
      if (parla) { annuncia(pannelli[a].p.sintesi()); conta(a); }
    }
    /* Le cifre scorrono la prima volta che l'anno si vede. */
    function conta(a) {
      if (visto[a]) return;
      visto[a] = true;
      pannelli[a].p.mostra();
    }
    var iniziale = anni.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0] || anni[anni.length - 1];
    cru.querySelector('.cru-anni').hidden = false;
    cru.classList.add('cru-js');
    anno(iniziale.getAttribute('data-anno'), false);
    cru.querySelector('.cru-anni').addEventListener('click', function (ev) {
      var b = ev.target.closest('.cru-anno-btn');
      if (b) anno(b.getAttribute('data-anno'), true);
    });

    /* Un collegamento a un punto del cruscotto apre l'anno e la vista giusti. */
    function daIndirizzo() {
      var el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      var pan = el && cru.contains(el) && el.closest('.cru-pannello');
      if (!pan) return;
      var a = pan.getAttribute('data-anno');
      anno(a, false);
      var v = el.closest('.cru-vista');
      if (v) pannelli[a].p.vista(v.getAttribute('data-vista'));
      el.scrollIntoView();
    }
    daIndirizzo();
    window.addEventListener('hashchange', daIndirizzo);

    var aperto = function () { return cru.querySelector('.cru-pannello.cru-attivo').getAttribute('data-anno'); };
    var numeri = cru.querySelector('.cru-pannello.cru-attivo .cru-numeri');
    if (window.IntersectionObserver && numeri) {
      var io = new IntersectionObserver(function (v) {
        if (!v.some(function (x) { return x.isIntersecting; })) return;
        io.disconnect();
        conta(aperto());
      });
      io.observe(numeri);
    }
  }

  function avvia() { lista(document.querySelectorAll('.cru')).forEach(cruscotto); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia);
  else avvia();
})();
