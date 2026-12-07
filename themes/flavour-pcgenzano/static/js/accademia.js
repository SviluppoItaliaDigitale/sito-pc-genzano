/* Accademia della prevenzione (shortcode accademia).
   Senza JavaScript la pagina mostra tutte le domande con la risposta in un
   riquadro apribile. Con JavaScript: estrae a caso le domande della verifica,
   le corregge con la spiegazione, propone un ripasso dopo due errori di fila,
   calcola il risultato, salva l'avanzamento solo in questo browser (chiave
   pcgenzano-accademia) e prepara l'attestato da stampare. Il nome scritto per
   l'attestato non si salva. JavaScript entro ECMAScript 2018 (regola LIM). */
(function () {
  'use strict';

  var CHIAVE = 'pcgenzano-accademia';
  var root = document.getElementById('acc');
  if (!root) return;

  /* ---------- Memoria nel browser ---------- */
  var memoriaOk = (function () {
    try {
      localStorage.setItem(CHIAVE + '-prova', '1');
      localStorage.removeItem(CHIAVE + '-prova');
      return true;
    } catch (e) { return false; }
  })();

  function leggi() {
    var vuoto = { lezioni: {}, corsi: {} };
    if (!memoriaOk) return vuoto;
    try {
      var s = JSON.parse(localStorage.getItem(CHIAVE) || 'null');
      if (!s || typeof s !== 'object') return vuoto;
      if (!s.lezioni || typeof s.lezioni !== 'object') s.lezioni = {};
      if (!s.corsi || typeof s.corsi !== 'object') s.corsi = {};
      return s;
    } catch (e) { return vuoto; }
  }

  function salva(stato) {
    if (!memoriaOk) return;
    try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); } catch (e) { /* memoria piena o negata */ }
  }

  /* Data del giorno in ora locale (toISOString darebbe il giorno UTC:
     dopo la mezzanotte italiana sarebbe ancora «ieri»). */
  function oggiLocale() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  function dataEstesa(iso) {
    var p = String(iso).split('-');
    var d = p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  /* «il 67%», ma «l'80%» e «l'11%» */
  function ilPerc(n) {
    var t = String(n);
    return (t.charAt(0) === '8' || t === '11' || (t.length === 3 && t.slice(0, 2) === '11') ? 'l\'' : 'il ') + t + '%';
  }

  function lezioniLette(stato, corso) {
    var l = stato.lezioni[corso];
    return Array.isArray(l) ? l : [];
  }

  function mescola(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function el(tag, testo, classe) {
    var n = document.createElement(tag);
    if (testo) n.textContent = testo;
    if (classe) n.className = classe;
    return n;
  }

  /* ---------- Attestato ---------- */
  function preparaStampa() {
    var btn = document.getElementById('acc-stampa');
    var att = document.getElementById('acc-attestato');
    if (!btn || !att) return;
    btn.addEventListener('click', function () {
      var campo = document.getElementById('acc-nome');
      var nome = campo ? campo.value.trim() : '';
      document.getElementById('acc-att-nome').textContent = nome || '______________________________';
      document.getElementById('acc-att-data').textContent = 'Genzano di Roma, ' +
        new Date().toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
      if (att.parentNode !== document.body) document.body.appendChild(att);
      var html = document.documentElement;
      html.classList.add('stampa-attestato-accademia');
      var via = function () {
        html.classList.remove('stampa-attestato-accademia');
        window.removeEventListener('afterprint', via);
      };
      window.addEventListener('afterprint', via);
      window.print();
      setTimeout(via, 60000); /* ripiego se il browser non segnala la fine della stampa */
    });
  }

  /* ---------- Pagina principale ---------- */
  function hub() {
    if (!memoriaOk) return;
    var stato = leggi();
    var corsi = root.querySelectorAll('.acc-corso');
    var superati = 0;
    Array.prototype.forEach.call(corsi, function (li) {
      var id = li.getAttribute('data-corso');
      var tot = (li.getAttribute('data-lezioni') || '').split(',').filter(Boolean);
      var lette = lezioniLette(stato, id).filter(function (x) { return tot.indexOf(x) !== -1; }).length;
      var c = stato.corsi[id];
      var riga = li.querySelector('.acc-stato');
      if (!riga) return;
      var testo = 'Lezioni lette: ' + lette + ' di ' + tot.length + '.';
      if (c && c.superato) {
        superati++;
        testo += ' Corso superato il ' + dataEstesa(c.data) + ' con ' + ilPerc(c.punteggio) + ' dei punti.';
        li.classList.add('acc-corso-superato');
      }
      riga.textContent = testo;
      riga.hidden = false;
    });
    var riep = document.getElementById('acc-riepilogo');
    if (!riep) return;
    document.getElementById('acc-riepilogo-testo').textContent =
      'Corsi superati: ' + superati + ' di ' + corsi.length + '. L\'avanzamento resta solo in questo browser.';
    riep.hidden = false;
    if (superati === corsi.length && corsi.length) {
      document.getElementById('acc-attestato-form').hidden = false;
    }
    document.getElementById('acc-azzera').addEventListener('click', function () {
      if (!window.confirm('Vuoi cancellare l\'avanzamento di tutti i corsi da questo browser?')) return;
      try { localStorage.removeItem(CHIAVE); } catch (e) { /* niente da cancellare */ }
      window.location.reload();
    });
    preparaStampa();
  }

  /* ---------- Pagina di un corso ---------- */
  function corso() {
    var id = root.getAttribute('data-corso');
    var mostra = parseInt(root.getAttribute('data-mostra'), 10) || 5;
    var soglia = parseInt(root.getAttribute('data-soglia'), 10) || 80;
    var simulatore = root.getAttribute('data-simulatore') === 'true';
    var lezioniTot = (root.getAttribute('data-lezioni') || '').split(',').filter(Boolean);
    var stato = leggi();

    /* Elementi pensati per chi ha JavaScript */
    Array.prototype.forEach.call(root.querySelectorAll('.acc-istr-js, .acc-controlla-riga'), function (n) { n.hidden = false; });
    Array.prototype.forEach.call(root.querySelectorAll('.acc-istr-nojs, .acc-soluzione'), function (n) { n.hidden = true; });
    document.getElementById('acc-azioni').hidden = false;

    /* Stato del corso */
    var rigaStato = root.querySelector('.acc-stato-corso');
    function aggiornaStato() {
      if (!memoriaOk || !rigaStato) return;
      var c = stato.corsi[id];
      var lette = lezioniLette(stato, id).filter(function (x) { return lezioniTot.indexOf(x) !== -1; }).length;
      var t = (lezioniTot.length > 1 ? 'Lezioni lette: ' + lette + ' di ' + lezioniTot.length + '.' : '');
      if (c && c.superato) {
        t += (t ? ' ' : '') + 'Hai già superato questo corso il ' + dataEstesa(c.data) + ' con ' + ilPerc(c.punteggio) + ' dei punti: puoi rifare la verifica quando vuoi.';
      }
      rigaStato.textContent = t;
      rigaStato.hidden = !t;
      document.getElementById('acc-attestato-form').hidden = !(c && c.superato);
    }

    /* Lezioni lette */
    if (memoriaOk) {
      Array.prototype.forEach.call(root.querySelectorAll('.acc-segna'), function (b) {
        var lez = b.getAttribute('data-lezione');
        function disegna() {
          var letta = lezioniLette(stato, id).indexOf(lez) !== -1;
          b.setAttribute('aria-pressed', letta ? 'true' : 'false');
          b.textContent = letta ? 'Letta ✓ (premi per togliere il segno)' : 'Segna come letta';
        }
        b.parentNode.hidden = false;
        disegna();
        b.addEventListener('click', function () {
          /* Si rilegge la memoria prima di scrivere: un corso aperto in
             un'altra scheda può averla cambiata, e non va sovrascritto. */
          stato = leggi();
          var l = lezioniLette(stato, id).slice();
          var i = l.indexOf(lez);
          if (i === -1) l.push(lez); else l.splice(i, 1);
          stato.lezioni[id] = l;
          salva(stato);
          disegna();
          aggiornaStato();
        });
      });
    }

    /* Verifica */
    var lista = document.getElementById('acc-domande');
    var tutte = Array.prototype.slice.call(lista.querySelectorAll('.acc-domanda'));
    var ripasso = document.getElementById('acc-ripasso');
    var ripassoCasa = ripasso.parentNode;
    var ripassoPrima = ripasso.nextSibling;
    var risultato = document.getElementById('acc-risultato');
    var inGioco = [];
    var risposte = 0, totale = 0, zeriDiFila = 0, ripassoMostrato = false;

    function nuovaPartita() {
      risposte = 0; totale = 0; zeriDiFila = 0; ripassoMostrato = false;
      ripasso.hidden = true;
      ripassoCasa.insertBefore(ripasso, ripassoPrima);
      risultato.textContent = '';
      risultato.className = 'acc-risultato';
      var scelte = mescola(tutte.slice()).slice(0, Math.min(mostra, tutte.length));
      tutte.forEach(function (li) { li.hidden = scelte.indexOf(li) === -1; });
      scelte.forEach(function (li) {
        lista.appendChild(li);
        var box = li.querySelector('.acc-opzioni');
        mescola(Array.prototype.slice.call(box.children)).forEach(function (o) { box.appendChild(o); });
        Array.prototype.forEach.call(li.querySelectorAll('input'), function (r) { r.checked = false; r.disabled = false; });
        li.querySelector('.acc-controlla-riga').hidden = false;
        li.querySelector('.acc-esito').textContent = '';
        li.classList.remove('acc-ok', 'acc-meh', 'acc-no');
      });
      inGioco = scelte;
    }

    function testoEtichetta(input) {
      var lab = root.querySelector('label[for="' + input.id + '"]');
      return lab ? lab.textContent.trim() : '';
    }

    function correggi(li) {
      var esito = li.querySelector('.acc-esito');
      var scelta = li.querySelector('input:checked');
      esito.textContent = '';
      if (!scelta) {
        esito.appendChild(el('p', 'Scegli una risposta prima di controllare.', 'acc-avviso'));
        return;
      }
      var opzioni = Array.prototype.slice.call(li.querySelectorAll('input'));
      opzioni.forEach(function (r) { r.disabled = true; });
      li.querySelector('.acc-controlla-riga').hidden = true;
      var punti = parseInt(scelta.getAttribute('data-punti'), 10) || 0;
      var migliore = opzioni.filter(function (r) { return r.getAttribute('data-punti') === '3'; })[0];
      risposte++; totale += punti;
      li.classList.add(punti === 3 ? 'acc-ok' : (punti === 1 ? 'acc-meh' : 'acc-no'));

      if (simulatore) {
        esito.appendChild(el('p', (punti === 3 ? 'Scelta migliore: ' : (punti === 1 ? 'Scelta accettabile, ma non la migliore: ' : 'Scelta sbagliata: ')) +
          punti + (punti === 1 ? ' punto.' : ' punti.'), 'acc-giudizio'));
        esito.appendChild(el('p', scelta.getAttribute('data-spiega')));
        if (punti !== 3 && migliore) {
          esito.appendChild(el('p', 'La scelta migliore era: «' + testoEtichetta(migliore) + '». ' + migliore.getAttribute('data-spiega')));
        }
      } else {
        esito.appendChild(el('p', punti === 3 ? 'Risposta giusta.' : 'Risposta sbagliata.', 'acc-giudizio'));
        if (punti !== 3 && migliore) esito.appendChild(el('p', 'La risposta giusta è: «' + testoEtichetta(migliore) + '».'));
        esito.appendChild(el('p', scelta.getAttribute('data-spiega')));
      }
      var fonte = li.querySelector('.acc-fonte-link');
      if (fonte) {
        var p = el('p', 'Per saperne di più: ', 'acc-fonte');
        var a = document.createElement('a');
        a.href = fonte.getAttribute('href');
        a.textContent = fonte.textContent;
        p.appendChild(a);
        p.appendChild(document.createTextNode('.'));
        esito.appendChild(p);
      }

      zeriDiFila = punti === 0 ? zeriDiFila + 1 : 0;
      if (zeriDiFila >= 2 && !ripassoMostrato) {
        ripassoMostrato = true;
        li.appendChild(ripasso);
        ripasso.hidden = false;
        esito.appendChild(el('p', 'Due risposte sbagliate di fila: qui sotto trovi un breve ripasso dei punti chiave.', 'acc-avviso'));
      }
      if (risposte === inGioco.length) fine();
    }

    function fine() {
      var max = 3 * inGioco.length;
      var perc = Math.round(totale / max * 100);
      var ok = perc >= soglia;
      risultato.textContent = '';
      risultato.className = 'acc-risultato ' + (ok ? 'acc-risultato-ok' : 'acc-risultato-no');
      risultato.appendChild(el('p', 'Risultato: ' + totale + ' punti su ' + max + ', cioè ' + ilPerc(perc) + '.', 'acc-risultato-titolo'));
      if (ok) {
        risultato.appendChild(el('p', 'Corso superato. ' + (memoriaOk ? 'Il risultato resta salvato in questo browser e ' : '') + 'qui sotto puoi stampare l\'attestato.'));
        if (memoriaOk) {
          stato = leggi(); /* come sopra: niente sovrascritture fra schede */
          var prima = stato.corsi[id];
          if (!prima || !prima.superato || perc >= prima.punteggio) {
            stato.corsi[id] = { superato: true, punteggio: perc, data: oggiLocale() };
            salva(stato);
          }
        }
        aggiornaStato();
        document.getElementById('acc-attestato-form').hidden = false;
      } else {
        risultato.appendChild(el('p', 'Per superare il corso serve almeno ' + ilPerc(soglia) + '. Rileggi le lezioni e premi «' +
          document.getElementById('acc-nuova').textContent.trim() + '»: le domande cambiano ogni volta.'));
      }
      risultato.focus();
    }

    tutte.forEach(function (li) {
      li.querySelector('.acc-controlla').addEventListener('click', function () { correggi(li); });
    });
    document.getElementById('acc-nuova').addEventListener('click', function () {
      nuovaPartita();
      var primo = inGioco[0] && inGioco[0].querySelector('input');
      if (primo) primo.focus();
    });

    nuovaPartita();
    aggiornaStato();
    preparaStampa();
  }

  if (root.getAttribute('data-modo') === 'hub') hub(); else corso();
})();
