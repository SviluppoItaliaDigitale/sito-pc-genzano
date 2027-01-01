/* ricerca.js: trova i giochi dell'elenco unico (giochi.js) con parole di tutti i giorni. Nessun accesso alla pagina: la usa arena.js
   e la prova in Node. Non conta accenti, maiuscole, singolare e plurale; «scossa» trova il terremoto e «pompieri» il fuoco
   perché cerca anche nelle parole dell'argomento, del tipo e dell'età. Se una parola è scritta male prova la più simile.
   JavaScript per le lavagne meno recenti (ES2018). */
(function (radice) {
  "use strict";
  var VUOTE = " il lo la l i gli le un uno una di del dello della dell dei degli delle d a al allo alla all ai agli alle da dal dalla in nel nella nell" +
    " su sul sulla sull con per tra fra e ed o che chi come cosa mi si voglio vorrei cerco perche quando dove gioco giochi giocare gioca giocattolo giochino giochini attivita" +
    " educativo educativa educativi educative didattico didattica didattici didattiche imparare impara online gratis gratuito gratuiti bello belli divertente divertenti ";
  // Con l'età scritta («bambini di 12 anni») queste parole non aggiungono niente e toglierebbero i giochi giusti
  var PERSONE = " bambino bambina bambini bambine bimbo bimba bimbi bimbe ragazzo ragazza ragazzi ragazze figlio figlia figli alunno alunni studenti piccoli ";

  function norma(t) {
    t = String(t || "").toLowerCase();
    if (t.normalize) t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return t.replace(/s\.t\.a\.r\.t\./g, "start").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function parole(t) { t = norma(t); return t ? t.split(" ") : []; }
  // «pompieri» e «pompiere», «fuochi» e «fuoco», «incendi» e «incendio» diventano uguali
  function radiceDi(p) {
    if (p.length < 4 || /\d/.test(p)) return p;
    var r = p.replace(/[aeiou]$/, "").replace(/([cg])h$/, "$1");
    return r.length > 4 ? r.replace(/i$/, "") : r;
  }
  function distanza(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prima = [], ora, i, j;
    for (j = 0; j <= b.length; j++) prima[j] = j;
    for (i = 1; i <= a.length; i++) {
      ora = [i];
      for (j = 1; j <= b.length; j++) {
        ora[j] = Math.min(prima[j] + 1, ora[j - 1] + 1, prima[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      }
      prima = ora;
    }
    return prima[b.length];
  }

  function crea(elenco) {
    var vocabolario = {}, schede;
    function voce(gruppo, id) {
      for (var i = 0; i < gruppo.length; i++) if (gruppo[i][0] === id) return gruppo[i];
      return [id, "", ""];
    }
    function campo(testo, punti) {
      return parole(testo).filter(function (p) { return VUOTE.indexOf(" " + p + " ") < 0; }).map(function (p) {
        if (p.length > 3) vocabolario[p] = 1;
        return { p: p, r: radiceDi(p), punti: punti };
      });
    }
    schede = elenco.giochi.map(function (g, ordine) {
      var tipo = voce(elenco.tipi, g.tipo), c = campo(g.nome, 20).concat(campo(g.parole, 9), campo(tipo[1] + " " + tipo[2], 6), campo(g.testo, 4), campo(g.eta, 3));
      // il primo argomento è quello principale del gioco
      g.temi.forEach(function (t, i) { var v = voce(elenco.temi, t); c = c.concat(campo(v[1] + " " + v[2], i ? 5 : 7)); });
      g.filtri.forEach(function (t) { c = c.concat(campo(voce(elenco.eta, t)[2], 3)); });
      return { g: g, parole: c, ordine: ordine };
    });

    function punti(s, token, r) {
      var meglio = 0, i, w, v;
      for (i = 0; i < s.parole.length; i++) {
        w = s.parole[i];
        v = w.p === token || w.r === r ? w.punti : w.p.indexOf(token) === 0 ? w.punti * 0.8 : 0;
        if (v > meglio) meglio = v;
      }
      return meglio;
    }
    // Giochi che hanno tutte le parole, dal più vicino; anni = età scritta («5 anni»), se c'è
    function trova(token, anni) {
      var esito = [];
      schede.forEach(function (s) {
        var tot = 0, i, p;
        if (anni !== null && (anni < s.g.anni[0] || anni > s.g.anni[1])) return;
        for (i = 0; i < token.length; i++) {
          p = punti(s, token[i], radiceDi(token[i]));
          if (!p) return;
          tot += p;
        }
        esito.push({ g: s.g, punti: tot, ordine: s.ordine });
      });
      return esito.sort(function (a, b) { return b.punti - a.punti || a.ordine - b.ordine; }).map(function (e) { return e.g; });
    }
    function correggi(token) {
      var max = token.length > 7 ? 2 : 1, meglio = null, d, k;
      if (token.length < 4 || /\d/.test(token)) return null;
      for (k in vocabolario) {
        d = distanza(token, k, max);
        if (d <= max) { max = d - 1; meglio = k; if (max < 0) break; }
      }
      return meglio;
    }
    return {
      // { giochi: [...], corretta: "parola usata al posto di quella scritta" oppure "" }
      cerca: function (testo) {
        // «scuola media» e «scuola primaria» dicono l'età, non l'argomento «A scuola»
        testo = norma(testo).replace(/\bscuol[ae] (?=(?:medi|superior|elementar|matern|primari|secondari|dell infanzia))/g, "");
        var m = norma(testo).match(/(?:^| )(\d{1,2}) anni?(?: |$)/), anni = m ? parseInt(m[1], 10) : null;
        var token = parole(m ? norma(testo).replace(m[0], " ") : testo).filter(function (p) { return VUOTE.indexOf(" " + p + " ") < 0 && (anni === null || PERSONE.indexOf(" " + p + " ") < 0); });
        var giochi = trova(token, anni), cambiato = false, nuovi;
        if (!giochi.length && token.length) {
          nuovi = token.map(function (t) {
            if (trova([t], null).length) return t;
            var c = correggi(t);
            if (c) cambiato = true;
            return c || t;
          });
          if (cambiato) giochi = trova(nuovi, anni);
        }
        return { giochi: giochi, corretta: cambiato && giochi.length ? nuovi.join(" ") : "" };
      },
      passa: function (g, filtri) {
        return (!filtri.eta || g.filtri.indexOf(filtri.eta) >= 0) && (!filtri.tipo || g.tipo === filtri.tipo) && (!filtri.tema || g.temi.indexOf(filtri.tema) >= 0);
      }
    };
  }
  radice.GiochiRicerca = { crea: crea, norma: norma };
})(typeof window !== "undefined" ? window : this);
