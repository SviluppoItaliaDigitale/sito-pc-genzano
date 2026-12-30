/* Grafici interattivi dello shortcode grafico-interattivo (v2, 15/10/2026).
   Barre: i pulsanti cambiano la misura; nel grafico dei mesi ogni mese è un
   pulsante che filtra gli altri grafici dello stesso file di dati (calendario
   e barre ricalcolate dai valori per mese della serie, se ci sono, oppure
   dalle singole uscite). Calendario: un solo punto di tabulazione (frecce,
   Inizio, Fine), mouse e dito scelgono il giorno; il dettaglio elenca le
   uscite del giorno, se il file le ha, e l'articolo che le racconta; il
   cursore «Rivivi» scorre i giorni. Ogni grafico ha «Scarica i dati» (CSV).
   Le parole per il periodo intero («tutta la campagna», «tutto il periodo»)
   arrivano da data-gi-tutto. Senza questo script i grafici restano leggibili.
   Correzioni del 16/10/2026: scegliendo un mese il giorno selezionato passa
   dentro quel mese e il calendario lo porta in vista; «Pausa animazioni»
   ferma e nasconde «Rivivi» anche a pagina già aperta.
   Dal 30/12/2026: valori non pubblicati (null) e, nei file con la soglia, righe
   a zero nascoste; nel cruscotto degli interventi (.cru) l'annuncio del filtro
   lo dà il cruscotto, una volta sola, e i dati si scaricano anche in JSON. */
(function () {
  'use strict';

  var MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  var SETTIMANA = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  var archivi = {};

  function numero(v) { return String(v).replace('.', ','); }
  function maiuscola(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function minuscola(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function lista(nodi) { return Array.prototype.slice.call(nodi); }
  /* Movimento ridotto: impostazione del sistema oppure «Pausa animazioni» del
     pannello accessibilità, che scrive su <html> sia a11y-pause-animations
     sia a11y-pause-anim (si leggono tutte e due). */
  function movimentoRidotto() {
    var h = document.documentElement.classList;
    return (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
      h.contains('a11y-pause-anim') || h.contains('a11y-pause-animations');
  }
  /* Richiama fn quando la preferenza può essere cambiata a pagina aperta. */
  function alCambioMovimento(fn) {
    if (window.MutationObserver) {
      new MutationObserver(fn).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mq.addEventListener) mq.addEventListener('change', fn);
      else if (mq.addListener) mq.addListener(fn);
    }
  }
  function dataLunga(iso) {
    var p = iso.split('-');
    var g = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay();
    return SETTIMANA[g] + ' ' + (+p[2]) + ' ' + MESI[+p[1] - 1];
  }
  function durata(ore) {
    var mezze = Math.round(ore * 2) / 2;
    if (mezze < 0.5) return "meno di mezz'ora";
    if (mezze === 0.5) return "circa mezz'ora";
    var intere = Math.floor(mezze);
    return 'circa ' + (intere === 1 ? "un'ora" : intere + ' ore') + (mezze > intere ? ' e mezza' : '');
  }
  function fascia(f) {
    if (/^prima/i.test(f) || /^dopo/i.test(f)) return minuscola(f);
    var p = f.split('–');
    return p.length === 2 ? 'tra le ' + p[0] + ' e le ' + p[1] : f;
  }
  function elenco(nomi) {
    return nomi.length < 2 ? nomi.join('') : nomi.slice(0, -1).join(', ') + ' e ' + nomi[nomi.length - 1];
  }
  function quante(n, uno, molti) { return n + ' ' + (n === 1 ? uno : molti); }
  function periodoIntero(fig) { return fig.getAttribute('data-gi-tutto') || 'tutta la campagna'; }

  /* Dati comuni ai grafici di uno stesso file: le uscite (se il file le
     pubblica) e i racconti. Senza questo blocco i grafici non si collegano. */
  function archivio(chiave) {
    if (!(chiave in archivi)) {
      var el = document.querySelector('script.gi-dati[data-gi-chiave="' + chiave + '"]');
      var dati = null;
      if (el) { try { dati = JSON.parse(el.textContent); } catch (e) { dati = null; } }
      archivi[chiave] = dati ? { interventi: dati.interventi || [], racconti: dati.racconti || {} } : null;
    }
    return archivi[chiave];
  }

  function filtra(chiave, mese, etichetta) {
    document.dispatchEvent(new CustomEvent('gi:filtro', { detail: { chiave: chiave, mese: mese, etichetta: etichetta } }));
  }

  /* Avviso «Stai guardando solo …» con il pulsante per tornare al periodo intero. */
  function avvisoFiltro(fig) {
    var p = document.createElement('p');
    p.className = 'gi-filtro';
    p.hidden = true;
    var testo = document.createElement('span');
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'gi-azzera';
    b.textContent = 'Mostra ' + periodoIntero(fig);
    p.appendChild(testo);
    p.appendChild(document.createTextNode(' '));
    p.appendChild(b);
    var titolo = fig.querySelector('.gi-titolo');
    titolo.parentNode.insertBefore(p, titolo.nextSibling);
    b.addEventListener('click', function () {
      filtra(fig.getAttribute('data-gi-chiave'), null, null);
      titolo.tabIndex = -1;
      titolo.focus();
    });
    return function (etichetta) {
      testo.textContent = '';
      if (!etichetta) { p.hidden = true; return; }
      testo.appendChild(document.createTextNode('Stai guardando solo '));
      var forte = document.createElement('strong');
      forte.textContent = etichetta;
      testo.appendChild(forte);
      testo.appendChild(document.createTextNode('.'));
      p.hidden = false;
    };
  }

  function scarica(nome, testo, tipo) {
    var url = URL.createObjectURL(new Blob([testo], { type: tipo + ';charset=utf-8' }));
    var a = document.createElement('a');
    a.href = url;
    a.download = nome;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function scaricaCsv(nome, righe) {
    var testo = '﻿' + righe.map(function (r) {
      return r.map(function (c) {
        var s = String(c);
        return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(',');
    }).join('\r\n') + '\r\n';
    scarica(nome, testo, 'text/csv');
  }

  function pulsanteCsv(fig, righe) {
    var fonte = fig.querySelector('.gi-fonte');
    if (!fonte || !window.Blob || !window.URL || !URL.createObjectURL) return;
    var p = document.createElement('p');
    p.className = 'gi-azioni';
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'gi-scarica';
    b.textContent = 'Scarica i dati (CSV)';
    var nome = (fig.getAttribute('data-gi-chiave') + '-' + fig.getAttribute('data-gi-grafico')).replace(/_/g, '-') + '.csv';
    b.addEventListener('click', function () { scaricaCsv(nome, righe()); });
    p.appendChild(b);
    if (fig.closest('.cru')) {
      var j = document.createElement('button');
      j.type = 'button';
      j.className = 'gi-scarica';
      j.textContent = 'Scarica i dati (JSON)';
      j.addEventListener('click', function () {
        var tutte = righe(), testata = tutte[0];
        scarica(nome.replace(/csv$/, 'json'), JSON.stringify(tutte.slice(1).map(function (r) {
          var o = {};
          testata.forEach(function (c, i) {
            var v = r[i];
            o[c] = v === '' ? null : i && !isNaN(v) ? Number(v) : v;
          });
          return o;
        }), null, 2) + '\n', 'application/json');
      });
      p.appendChild(document.createTextNode(' '));
      p.appendChild(j);
    }
    fonte.parentNode.insertBefore(p, fonte.nextSibling);
  }

  /* Unità di una misura per un valore: "37 interventi", "1 ora di intervento". */
  function conUnita(v, m, completa) {
    var nome = m.nome.toLowerCase();
    if (v === null) return nome + ' non pubblicate';
    var u = v === 1 && m.unita1 ? m.unita1 : m.unita;
    if (completa && nome.indexOf(m.unita) === 0) u = u + nome.slice(m.unita.length);
    return numero(v) + ' ' + u;
  }

  function barre(ul) {
    var misure, perMese = null;
    try { misure = JSON.parse(ul.getAttribute('data-gi-barre')); } catch (e) { return; }
    try { perMese = JSON.parse(ul.getAttribute('data-gi-per-mese') || 'null'); } catch (e) { perMese = null; }
    var fig = ul.closest('.gi');
    var chiave = fig.getAttribute('data-gi-chiave');
    var gruppo = fig.querySelector('.gi-misure');
    var annuncio = fig.querySelector('.gi-annuncio');
    var righe = lista(ul.querySelectorAll('.gi-riga'));
    var etichette = righe.map(function (r) { return r.querySelector('.gi-etichetta').textContent.trim(); });
    var misura = 0;
    var soglia = ul.hasAttribute('data-gi-soglia');
    var cruscotto = fig.closest('.cru');

    function disegna(valori, m) {
      var max = Math.max.apply(null, valori) || 1;
      righe.forEach(function (r, i) {
        /* con la soglia una riga vuota non è uno zero certo: non si mostra */
        if (!r.hasAttribute('data-chiave')) r.hidden = valori[i] === null || (soglia && valori[i] === 0);
        r.querySelector('.gi-barra').style.width = (valori[i] / max * 100) + '%';
        var val = r.querySelector('.gi-valore');
        val.textContent = valori[i] === null ? 'non pubblicato' : '';
        if (valori[i] === null) return;
        var forte = document.createElement('strong');
        forte.textContent = numero(valori[i]);
        val.appendChild(forte);
        val.appendChild(document.createTextNode(' ' + (valori[i] === 1 && m.unita1 ? m.unita1 : m.unita)));
      });
    }

    if (gruppo && misure.length > 1) {
      gruppo.hidden = false;
      var pulsanti = lista(gruppo.querySelectorAll('.gi-misura'));
      gruppo.addEventListener('click', function (ev) {
        var b = ev.target.closest('.gi-misura');
        if (!b) return;
        misura = parseInt(b.getAttribute('data-indice'), 10);
        disegna(misure[misura].valori, misure[misura]);
        pulsanti.forEach(function (p, j) { p.setAttribute('aria-pressed', j === misura ? 'true' : 'false'); });
        if (annuncio) annuncio.textContent = 'Il grafico ora mostra: ' + misure[misura].nome.toLowerCase() + '.';
      });
    }

    /* Con i valori per mese il CSV ha una colonna per mese (chiave AAAA-MM). */
    var chiaviMesi = perMese ? Object.keys(perMese) : [];
    pulsanteCsv(fig, function () {
      var out = [['voce'].concat(misure.map(function (m) { return m.nome.toLowerCase(); }), chiaviMesi)];
      etichette.forEach(function (e, i) {
        out.push([e].concat(misure.map(function (m) { return m.valori[i]; }), chiaviMesi.map(function (k) { return perMese[k][i]; })).map(function (x) { return x === null ? '' : x; }));
      });
      return out;
    });

    var dati = archivio(chiave);
    if (!dati) return;

    /* Grafico dei mesi: ogni mese diventa un pulsante che filtra la pagina. */
    if (righe.every(function (r) { return r.hasAttribute('data-chiave'); })) {
      var suggerimento = document.createElement('p');
      suggerimento.className = 'gi-suggerimento';
      suggerimento.textContent = 'Scegli un mese: il calendario e gli altri grafici ' + (cruscotto ? "dell'anno" : 'della pagina') + ' mostreranno solo quei giorni.';
      ul.parentNode.insertBefore(suggerimento, ul);
      var riepilogo = document.createElement('p');
      riepilogo.className = 'gi-riepilogo';
      riepilogo.setAttribute('aria-hidden', 'true');
      ul.parentNode.insertBefore(riepilogo, ul.nextSibling);
      var bottoni = righe.map(function (r, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'gi-riga-btn';
        b.setAttribute('aria-pressed', 'false');
        while (r.firstChild) b.appendChild(r.firstChild);
        var tutte = document.createElement('span');
        tutte.className = 'visually-hidden';
        tutte.id = fig.id + '-mese-' + i;
        tutte.textContent = 'In tutto: ' + misure.map(function (m) { return conUnita(m.valori[i], m, true); }).join(', ') +
          '. Premi per vedere solo questo mese negli altri grafici.';
        b.setAttribute('aria-describedby', tutte.id);
        r.appendChild(b);
        r.appendChild(tutte);
        r.classList.add('gi-riga-filtro');
        function mostraRiepilogo() {
          riepilogo.textContent = etichette[i] + ': ' + misure.map(function (m) { return conUnita(m.valori[i], m, true); }).join(', ') + '.';
        }
        b.addEventListener('mouseenter', mostraRiepilogo);
        b.addEventListener('focus', mostraRiepilogo);
        b.addEventListener('click', function () {
          var attivo = b.getAttribute('aria-pressed') === 'true';
          filtra(chiave, attivo ? null : r.getAttribute('data-chiave'), attivo ? null : minuscola(etichette[i]));
        });
        return b;
      });
      ul.addEventListener('mouseleave', function () { riepilogo.textContent = ''; });
      document.addEventListener('gi:filtro', function (ev) {
        if (ev.detail.chiave !== chiave) return;
        righe.forEach(function (r, i) {
          bottoni[i].setAttribute('aria-pressed', ev.detail.mese && r.getAttribute('data-chiave') === ev.detail.mese ? 'true' : 'false');
        });
      });
      return;
    }

    /* Barre che seguono il filtro: i valori per mese della serie (dati
       aperti) oppure il campo delle uscite con le stesse voci (es. fascia
       oraria, mezzi) e gli stessi totali del grafico pubblicato. */
    if (misure.length !== 1) return;
    var valoriDelMese;
    if (perMese) {
      valoriDelMese = function (mese) {
        return !mese ? misure[0].valori : (perMese[mese] || etichette.map(function () { return 0; }));
      };
    } else {
      var campo = null;
      Object.keys(dati.interventi[0] || {}).some(function (k) {
        var conta = etichette.map(function (e) {
          return dati.interventi.filter(function (x) {
            return Array.isArray(x[k]) ? x[k].indexOf(e) >= 0 : x[k] === e;
          }).length;
        });
        if (conta.join() === misure[0].valori.join()) { campo = k; return true; }
        return false;
      });
      if (!campo) return;
      valoriDelMese = function (mese) {
        var scelte = dati.interventi.filter(function (x) { return !mese || x.d.indexOf(mese) === 0; });
        return etichette.map(function (e) {
          return scelte.filter(function (x) {
            return Array.isArray(x[campo]) ? x[campo].indexOf(e) >= 0 : x[campo] === e;
          }).length;
        });
      };
    }
    var mostraAvviso = avvisoFiltro(fig);
    document.addEventListener('gi:filtro', function (ev) {
      if (ev.detail.chiave !== chiave) return;
      var mese = ev.detail.mese;
      disegna(valoriDelMese(mese), misure[0]);
      mostraAvviso(ev.detail.etichetta);
      if (annuncio && !cruscotto) annuncio.textContent = 'Il grafico ora mostra ' + (mese ? ev.detail.etichetta : periodoIntero(fig)) + '.';
    });
  }

  function calendario(cal) {
    var fig = cal.closest('.gi');
    var chiave = fig.getAttribute('data-gi-chiave');
    var dettaglio = fig.querySelector('.gi-dettaglio');
    var celle = lista(cal.querySelectorAll('.gi-cella[data-d]'));
    if (!celle.length || !dettaglio) return;
    var titoloDet = dettaglio.querySelector('.gi-det-titolo');
    var listaDet = dettaglio.querySelector('.gi-det-lista');
    var raccontoDet = dettaglio.querySelector('.gi-det-racconto');
    var dati = archivio(chiave);
    var perGiorno = {};
    if (dati) dati.interventi.forEach(function (x) { (perGiorno[x.d] = perGiorno[x.d] || []).push(x); });
    var racconti = (dati && dati.racconti) || {};
    var corrente = -1;
    var tutto = periodoIntero(fig);
    /* Calendari lunghi scorrono in orizzontale (su telefono): la casella
       scelta da tastiera o dal cursore resta in vista, senza muovere la pagina. */
    var scorrevole = fig.querySelector('.gi-cal-wrap');
    function inVista(c) {
      if (!scorrevole || scorrevole.scrollWidth <= scorrevole.clientWidth) return;
      var r = c.getBoundingClientRect(), w = scorrevole.getBoundingClientRect();
      var x = r.left - w.left + scorrevole.scrollLeft;   /* posizione nel contenuto */
      if (r.left < w.left + 4) {
        var meta = x - 32;
        scorrevole.scrollLeft = meta < 48 ? 0 : meta;   /* vicino all'inizio: si vedono anche i giorni */
      } else if (r.right > w.right - 4) {
        scorrevole.scrollLeft = x + r.width + 32 - scorrevole.clientWidth;
      }
    }
    /* Mese scelto nel grafico dei mesi (null = periodo intero). */
    var meseFiltro = null;
    function nelMese(c) { return !meseFiltro || c.getAttribute('data-d').indexOf(meseFiltro) === 0; }
    /* Primo giorno con interventi del mese mostrato, altrimenti il primo giorno. */
    function primoGiorno() {
      var primo = -1;
      for (var k = 0; k < celle.length; k++) {
        if (!nelMese(celle[k])) continue;
        if (primo < 0) primo = k;
        if (celle[k].getAttribute('data-n') !== '0') return k;
      }
      return primo < 0 ? 0 : primo;
    }
    /* Porta in vista un mese intero: se la sua prima o la sua ultima casella
       sono fuori dal riquadro, il mese si allinea a sinistra. */
    function mostraMese(primo, ultimo) {
      if (!scorrevole || scorrevole.scrollWidth <= scorrevole.clientWidth) return;
      var w = scorrevole.getBoundingClientRect();
      var a = celle[primo].getBoundingClientRect(), z = celle[ultimo].getBoundingClientRect();
      if (a.left >= w.left + 4 && z.right <= w.right - 4) return;
      var x = a.left - w.left + scorrevole.scrollLeft - 32;
      scorrevole.scrollLeft = x < 48 ? 0 : x;
    }
    cal.tabIndex = 0;
    dettaglio.hidden = false;
    pulsanteCsv(fig, function () {
      return [['giorno', 'interventi', 'ore di intervento']].concat(celle.map(function (c) {
        return [c.getAttribute('data-d'), c.getAttribute('data-n'), c.getAttribute('data-ore')];
      }));
    });
    titoloDet.textContent = 'Scegli un giorno, con il mouse, con il dito o con le frecce, per leggerne il dettaglio.';

    function scegli(i) {
      if (i < 0 || i >= celle.length) return;
      if (corrente >= 0) celle[corrente].classList.remove('gi-scelta');
      corrente = i;
      var c = celle[i];
      c.classList.add('gi-scelta');
      var d = c.getAttribute('data-d');
      var n = parseInt(c.getAttribute('data-n'), 10);
      titoloDet.textContent = maiuscola(dataLunga(d)) + ': ' +
        (n === 0 ? 'nessun intervento' : quante(n, 'intervento', 'interventi') + ', ' + numero(c.getAttribute('data-ore')) + ' ore') + '.';
      listaDet.textContent = '';
      (perGiorno[d] || []).forEach(function (x) {
        var li = document.createElement('li');
        var parti = [maiuscola(fascia(x.fascia)), durata(x.ore)];
        if (x.volontari) parti.push(quante(x.volontari, 'volontario', 'volontari'));
        if (x.mezzi && x.mezzi.length) parti.push(elenco(x.mezzi));
        li.textContent = parti.join(' · ');
        listaDet.appendChild(li);
      });
      listaDet.hidden = !listaDet.children.length;
      raccontoDet.textContent = '';
      var art = racconti[d] || [];
      art.forEach(function (a, j) {
        if (j === 0) raccontoDet.appendChild(document.createTextNode(art.length > 1 ? 'I racconti: ' : 'Il racconto: '));
        else raccontoDet.appendChild(document.createTextNode(j === art.length - 1 ? ' e ' : ', '));
        var link = document.createElement('a');
        link.href = a.u;
        link.textContent = a.t;
        raccontoDet.appendChild(link);
      });
      raccontoDet.hidden = !art.length;
    }

    /* Il passaggio del mouse mostra un'anteprima; il clic, il dito e la
       tastiera fissano il giorno, che torna quando il mouse esce dal
       calendario (così si può raggiungere il link del racconto). */
    var fissato = -1;
    cal.addEventListener('click', function (ev) { var i = celle.indexOf(ev.target); if (i >= 0) { fissato = i; scegli(i); } });
    cal.addEventListener('mouseover', function (ev) { var i = celle.indexOf(ev.target); if (i >= 0) scegli(i); });
    cal.addEventListener('mouseleave', function () { if (fissato >= 0 && fissato !== corrente) scegli(fissato); });
    cal.addEventListener('focus', function () {
      if (corrente >= 0) return;
      fissato = primoGiorno();
      scegli(fissato);
      inVista(celle[fissato]);
    });
    cal.addEventListener('keydown', function (ev) {
      var passi = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 7, ArrowLeft: -7 };
      var nuovo = null;
      if (ev.key in passi) nuovo = corrente + passi[ev.key];
      else if (ev.key === 'Home') nuovo = 0;
      else if (ev.key === 'End') nuovo = celle.length - 1;
      if (nuovo === null) return;
      ev.preventDefault();
      fissato = Math.max(0, Math.min(celle.length - 1, nuovo));
      scegli(fissato);
      inVista(celle[fissato]);
    });

    /* Filtro per mese. */
    var numeri = fig.querySelector('.gi-sintesi-numeri');
    var numeriTutti = numeri ? numeri.textContent : '';
    var mostraAvviso = dati ? avvisoFiltro(fig) : null;
    document.addEventListener('gi:filtro', function (ev) {
      if (ev.detail.chiave !== chiave || !dati) return;
      var mese = ev.detail.mese;
      meseFiltro = mese;
      var n = 0, attivi = 0, giorni = 0, primo = -1, ultimo = -1;
      celle.forEach(function (c, i) {
        var dentro = nelMese(c);
        c.classList.toggle('gi-fuori', !dentro);
        if (!dentro) return;
        if (primo < 0) primo = i;
        ultimo = i;
        var k = parseInt(c.getAttribute('data-n'), 10);
        giorni++;
        n += k;
        if (k > 0) attivi++;
      });
      if (numeri) numeri.textContent = mese ? maiuscola(ev.detail.etichetta) + ': ' + quante(n, 'intervento', 'interventi') + ' in ' + quante(attivi, 'giornata', 'giornate') + ' su ' + giorni + '.' : numeriTutti;
      mostraAvviso(ev.detail.etichetta);
      if (!mese || primo < 0) return;
      /* Il giorno scelto non resta fuori dal mese mostrato: passa al primo
         giorno con interventi del mese, e lì torna anche quando il mouse esce. */
      if (corrente >= 0 && !nelMese(celle[corrente])) {
        var nuovo = primoGiorno();
        if (fissato >= 0) fissato = nuovo;
        scegli(nuovo);
      }
      mostraMese(primo, ultimo);
    });

    /* Rivivi il periodo giorno per giorno. */
    var rivivi = fig.querySelector('.gi-rivivi');
    if (!rivivi) return;
    var cursore = rivivi.querySelector('.gi-cursore');
    var play = rivivi.querySelector('.gi-play');
    var playTesto = rivivi.querySelector('.gi-play-testo');
    var playSegno = rivivi.querySelector('.gi-play-segno');
    var contatore = rivivi.querySelector('.gi-contatore');
    var cumN = [], cumOre = [], tn = 0, to = 0;
    celle.forEach(function (c) {
      tn += parseInt(c.getAttribute('data-n'), 10);
      to += parseFloat(c.getAttribute('data-ore')) || 0;
      cumN.push(tn);
      cumOre.push(Math.round(to * 10) / 10);
    });
    var timer = null;
    /* Circa 18 secondi per l'intero periodo, mai più di 140 ms per giorno. */
    var passo = Math.max(70, Math.min(140, Math.round(18000 / celle.length)));
    function posiziona(k, seguire) {
      celle.forEach(function (c, i) { c.classList.toggle('gi-dopo', i > k); });
      var testo = (k === celle.length - 1 ? maiuscola(tutto) + ', fino a ' : 'Fino a ') + dataLunga(celle[k].getAttribute('data-d')) + ': ' +
        quante(cumN[k], 'intervento', 'interventi') + ', ' + numero(cumOre[k]) + ' ore.';
      contatore.textContent = testo;
      cursore.setAttribute('aria-valuetext', testo);
      if (seguire) inVista(celle[k]);
    }
    function ferma() {
      if (!timer) return;
      clearInterval(timer);
      timer = null;
      playTesto.textContent = 'Avvia';
      playSegno.textContent = '▶';
    }
    cursore.addEventListener('input', function () { ferma(); posiziona(parseInt(cursore.value, 10), true); });
    play.addEventListener('click', function () {
      if (timer) { ferma(); return; }
      var k = parseInt(cursore.value, 10);
      if (k >= celle.length - 1) k = -1;
      playTesto.textContent = 'Pausa';
      playSegno.textContent = '❚❚';
      timer = setInterval(function () {
        k++;
        cursore.value = k;
        posiziona(k, true);
        if (k >= celle.length - 1) ferma();
      }, passo);
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) ferma(); });
    /* Con movimento ridotto il cursore resta, Avvia no; vale anche se la
       preferenza cambia a pagina aperta (e ferma la riproduzione in corso). */
    function aggiornaMovimento() {
      var ridotto = movimentoRidotto();
      if (ridotto) ferma();
      play.hidden = ridotto;
    }
    aggiornaMovimento();
    alCambioMovimento(aggiornaMovimento);
    rivivi.hidden = false;
    posiziona(celle.length - 1);
    window.addEventListener('beforeprint', function () {
      ferma();
      cursore.value = celle.length - 1;
      posiziona(celle.length - 1);
    });
  }

  function avvia() {
    document.querySelectorAll('[data-gi-barre]').forEach(barre);
    document.querySelectorAll('[data-gi-cal]').forEach(calendario);
    window.addEventListener('beforeprint', function () {
      Object.keys(archivi).forEach(function (k) { if (archivi[k]) filtra(k, null, null); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia);
  else avvia();
})();
