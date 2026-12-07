/* quiz-preparazione.js — Quiz "Quanto sei preparato a un'emergenza?" (idea #7).
 *
 * Quiz adattivo: le domande di approfondimento dipendono dalla situazione
 * dichiarata (con chi vivi, casa, auto, animali). Alla fine: profilo di
 * preparazione + programma personale a passi da spuntare, in ordine di utilità,
 * con l'indice che si aggiorna (dal 07/12/2026), badge PNG scaricabile (canvas)
 * e versione stampabile (window.print).
 *
 * Tutto sul dispositivo: nessuna risposta inviata, nessun backend, niente
 * librerie esterne. localStorage per le risposte e per i passi fatti (data).
 * Tono non giudicante: niente voti, solo "ecco cosa puoi rafforzare".
 * Accessibile: radiogroup nativi, navigazione da tastiera, riga di stato.
 */
(function () {
  "use strict";

  var app = document.getElementById("quiz-app");
  if (!app) return;

  var KEY = "pcgenzano-quiz-preparazione";
  var BASE = (window.SITO_BASEURL || "/");
  function url(p) { return BASE.replace(/\/$/, "") + "/" + p.replace(/^\//, ""); }

  // ── Domande ──────────────────────────────────────────────────────────────
  // condizione(ans): se presente, la domanda compare solo se ritorna true.
  var DOMANDE = [
    { id: "situazione", testo: "Con chi vivi?", opzioni: [
      { val: "solo", testo: "Da solo / da sola" },
      { val: "famiglia", testo: "Con la mia famiglia" },
      { val: "fragili", testo: "Con persone anziane o fragili" },
      { val: "bambini", testo: "Con bambini piccoli" } ] },
    { id: "abitazione", testo: "Dove abiti?", opzioni: [
      { val: "indipendente", testo: "Casa indipendente" },
      { val: "appartamento", testo: "Appartamento ai piani bassi" },
      { val: "alto", testo: "Appartamento ai piani alti" } ] },
    { id: "auto", testo: "Hai un'auto che usi spesso?", opzioni: [
      { val: "si", testo: "Sì" }, { val: "no", testo: "No" } ] },
    { id: "animali", testo: "Vivono animali domestici con te?", opzioni: [
      { val: "si", testo: "Sì" }, { val: "no", testo: "No" } ] },

    { id: "kit", testo: "Hai un kit di emergenza pronto (acqua, torcia, radio a pile, power bank, fischietto)?",
      opzioni: [ { val: "si", testo: "Sì, è pronto e so dov'è" },
        { val: "parziale", testo: "Ho qualcosa, ma non è completo" },
        { val: "no", testo: "No" } ] },
    { id: "acqua", testo: "Hai in casa una scorta d'acqua potabile per qualche giorno?",
      opzioni: [ { val: "si", testo: "Sì" }, { val: "no", testo: "No / non lo so" } ] },
    { id: "documenti", testo: "Hai copie dei documenti importanti, anche in formato digitale?",
      opzioni: [ { val: "si", testo: "Sì" }, { val: "no", testo: "No" } ] },
    { id: "numeri", testo: "Hai i numeri utili a portata di mano e sai che in emergenza, nel Lazio, si chiama il 112?",
      opzioni: [ { val: "si", testo: "Sì" }, { val: "no", testo: "No / non ne sono sicuro" } ] },
    { id: "interruttori", testo: "Sai dove e come chiudere gas, acqua e corrente di casa?",
      opzioni: [ { val: "si", testo: "Sì" }, { val: "no", testo: "No" } ] },
    { id: "aree", testo: "Sai dove sono le aree di attesa del tuo Comune, dove andare in caso di evacuazione?",
      opzioni: [ { val: "si", testo: "Sì" }, { val: "no", testo: "No" } ] },
    { id: "piano", testo: "Hai concordato un piano: dove ritrovarsi, chi avvisare, cosa fare?",
      opzioni: [ { val: "si", testo: "Sì" }, { val: "no", testo: "No, non ancora" } ] },
    { id: "italert", testo: "Sai cos'è IT-alert e cosa fare quando arriva un messaggio sul telefono?",
      opzioni: [ { val: "si", testo: "Sì" }, { val: "no", testo: "No" } ] },

    { id: "fragili_lista", condizione: function (a) { return a.situazione === "fragili"; },
      testo: "Hai una lista aggiornata di farmaci, terapie e bisogni delle persone fragili che vivono con te?",
      opzioni: [ { val: "si", testo: "Sì" }, { val: "no", testo: "No" } ] },
    { id: "bambini_sanno", condizione: function (a) { return a.situazione === "bambini"; },
      testo: "I bambini conoscono il proprio nome e cognome e sanno chi e come chiamare in caso di bisogno?",
      opzioni: [ { val: "si", testo: "Sì" }, { val: "no", testo: "No / in parte" } ] },
    { id: "auto_kit", condizione: function (a) { return a.auto === "si"; },
      testo: "Tieni in auto un minimo di scorte (acqua, coperta, torcia, caricabatterie, triangolo)?",
      opzioni: [ { val: "si", testo: "Sì" }, { val: "no", testo: "No" } ] },
    { id: "animali_kit", condizione: function (a) { return a.animali === "si"; },
      testo: "Hai un kit per i tuoi animali (trasportino, cibo e acqua, libretto sanitario, guinzaglio)?",
      opzioni: [ { val: "si", testo: "Sì" }, { val: "no", testo: "No" } ] }
  ];

  // Per ogni "lacuna" possibile: l'azione consigliata e il link di supporto.
  var AZIONI = {
    kit:           { t: "Prepara un kit di emergenza essenziale: acqua, torcia, radio a pile, power bank, fischietto, documenti.", l: "rischi-prevenzione/kit-emergenza/",
                     s: { t: "Prepara la lista della spesa", l: "calcolatore-scorta/" } },
    acqua:         { t: "Tieni in casa una scorta d'acqua potabile per qualche giorno.", l: "rischi-prevenzione/kit-emergenza/",
                     s: { t: "Calcola quanta ne serve", l: "calcolatore-scorta/" } },
    documenti:     { t: "Fai delle copie dei documenti importanti e conservane una versione digitale.", l: "piano-familiare/" },
    numeri:        { t: "Salva i numeri utili e ricorda: nel Lazio in emergenza si chiama il 112.", l: "numeri-utili/" },
    interruttori:  { t: "Impara dove e come chiudere gas, acqua e corrente di casa.", l: "rischi-prevenzione/" },
    aree:          { t: "Scopri dove sono le aree di attesa del tuo Comune.", l: "cartografia/" },
    piano:         { t: "Concorda un piano: punto di ritrovo, chi avvisa chi, cosa fare.", l: "piano-familiare/" },
    italert:       { t: "Informati su IT-alert e su cosa fare quando ricevi un messaggio.", l: "comunicazioni/2026-07-10-app-it-alert-test-nazionale/" },
    fragili_lista: { t: "Prepara una lista aggiornata di farmaci e bisogni delle persone fragili con te.", l: "formazione/kit-calamita-anziani/" },
    bambini_sanno: { t: "Parla con i bambini di cosa fare in emergenza, in modo semplice e non spaventoso.", l: "formazione/kit-calamita-bambini/" },
    auto_kit:      { t: "Aggiungi un piccolo kit di scorte nell'auto.", l: "rischi-prevenzione/kit-emergenza/" },
    animali_kit:   { t: "Prepara un kit per i tuoi animali domestici.", l: "formazione/kit-calamita-animali/" }
  };
  var PUNTI_FORZA = {
    kit: "Hai un kit di emergenza", acqua: "Hai una scorta d'acqua",
    documenti: "Hai copie dei documenti", numeri: "Conosci i numeri utili e il 112",
    interruttori: "Sai chiudere gas, acqua e corrente", aree: "Sai dove sono le aree di attesa",
    piano: "Avete un piano condiviso", italert: "Conosci IT-alert",
    fragili_lista: "Hai la lista dei bisogni delle persone fragili",
    bambini_sanno: "I bambini sono coinvolti e informati",
    auto_kit: "Hai un kit in auto", animali_kit: "Hai un kit per gli animali"
  };

  var ans = {};
  try { ans = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { ans = {}; }
  var idx = 0;

  function attive() {
    return DOMANDE.filter(function (d) { return !d.condizione || d.condizione(ans); });
  }
  function salva() { try { localStorage.setItem(KEY, JSON.stringify(ans)); } catch (e) {} }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // ── Render di una domanda ────────────────────────────────────────────────
  function rendiDomanda() {
    var lista = attive();
    if (idx >= lista.length) { rendiRisultato(); return; }
    var d = lista[idx];
    var h = '<div class="quiz-progress">Domanda ' + (idx + 1) + " di " + lista.length + '</div>' +
      '<div class="quiz-barra" aria-hidden="true"><span style="width:' +
      Math.round(((idx) / lista.length) * 100) + '%"></span></div>' +
      '<fieldset class="quiz-fieldset">' +
      '<legend class="quiz-domanda">' + esc(d.testo) + "</legend>" +
      '<div class="quiz-opzioni" role="radiogroup" aria-label="' + esc(d.testo) + '">';
    d.opzioni.forEach(function (o) {
      var sel = ans[d.id] === o.val;
      h += '<button type="button" class="quiz-opt' + (sel ? " is-sel" : "") +
        '" role="radio" aria-checked="' + (sel ? "true" : "false") +
        '" data-val="' + esc(o.val) + '">' + esc(o.testo) + "</button>";
    });
    h += "</div></fieldset>" +
      '<div class="quiz-nav">' +
      (idx > 0 ? '<button type="button" class="quiz-btn quiz-btn-sec" data-az="indietro">Indietro</button>' : "<span></span>") +
      "</div>";
    app.innerHTML = h;

    app.querySelectorAll(".quiz-opt").forEach(function (b) {
      b.addEventListener("click", function () {
        ans[d.id] = b.getAttribute("data-val");
        salva();
        idx++;
        rendiDomanda();
      });
    });
    var ind = app.querySelector('[data-az="indietro"]');
    if (ind) ind.addEventListener("click", function () { idx = Math.max(0, idx - 1); rendiDomanda(); });
    var primo = app.querySelector(".quiz-opt");
    if (primo) primo.focus();
  }

  // ── Programma personale (I02, dal 07/12/2026) ───────────────────────────
  // Le lacune diventano passi da spuntare, in ordine di utilità. I passi fatti
  // si salvano solo nel browser (chiave a parte): l'indice e il profilo si
  // aggiornano senza rifare il quiz. Il primo passo è sempre il più utile
  // per la situazione dichiarata (persone fragili e bambini prima di tutto).
  var KEY_PASSI = "pcgenzano-programma-preparazione";
  var PRIORITA = ["numeri", "fragili_lista", "bambini_sanno", "piano", "kit", "acqua",
    "aree", "interruttori", "documenti", "italert", "animali_kit", "auto_kit"];
  var passi = {};
  // Lo stato salvato può essere corrotto o modificato a mano: si tengono solo
  // le coppie id noto → data AAAA-MM-GG (in strict mode scrivere su una
  // stringa o un numero letti dal JSON lancerebbe un errore al primo clic).
  try {
    var grezzo = JSON.parse(localStorage.getItem(KEY_PASSI));
    if (grezzo && typeof grezzo === "object" && !Array.isArray(grezzo)) {
      Object.keys(grezzo).forEach(function (k) {
        if (Object.prototype.hasOwnProperty.call(AZIONI, k) && /^\d{4}-\d{2}-\d{2}$/.test(String(grezzo[k]))) passi[k] = grezzo[k];
      });
    }
  } catch (e) { passi = {}; }
  function salvaPassi() { try { localStorage.setItem(KEY_PASSI, JSON.stringify(passi)); } catch (e) {} }
  function dataItaliana(iso) {
    var p = String(iso).split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d) ? "" : d.toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
  }
  function oggiIso() {
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }

  // ── Analisi e risultato ──────────────────────────────────────────────────
  function analizza() {
    var lista = attive();
    var forza = [], aperti = [], fatti = [];
    lista.forEach(function (d) {
      if (!AZIONI[d.id]) return; // le 4 domande "situazione" non sono punteggiate
      if (ans[d.id] === "si") forza.push(PUNTI_FORZA[d.id]);
      else if (passi[d.id]) fatti.push(d.id); // "no" o "parziale", poi fatto
      else aperti.push(d.id);
    });
    function ordina(a, b) { return PRIORITA.indexOf(a) - PRIORITA.indexOf(b); }
    aperti.sort(ordina); fatti.sort(ordina);
    var tot = forza.length + aperti.length + fatti.length;
    var pronti = forza.length + fatti.length;
    var quota = tot ? pronti / tot : 0;
    var tier;
    if (quota >= 0.8) tier = { id: "alto", t: "Ben preparato", d: "Hai già le basi solide. Mancano pochi dettagli per essere completo." };
    else if (quota >= 0.45) tier = { id: "medio", t: "A buon punto", d: "Sei sulla strada giusta. Ecco le cose che farebbero la differenza per te." };
    else tier = { id: "base", t: "Da rafforzare", d: "Nessun giudizio: si parte sempre da qui. Ecco i primi passi più utili." };
    return { tier: tier, forza: forza,
      aperti: aperti, fatti: fatti, pronti: pronti, tot: tot, totLacune: aperti.length };
  }

  // Aggiorna sul posto il passo, l'indice e il profilo: niente nuovo disegno
  // della pagina, così il fuoco resta sul pulsante e il lettore di schermo
  // annuncia solo la riga di stato (#quiz-stato), non l'intero risultato.
  // Etichetta fissa: lo stato lo dice aria-pressed (pattern APG del pulsante a levetta).
  function etichettaPasso(fatto) {
    return (fatto ? '<span aria-hidden="true">✓ </span>' : "") + "Segna come fatto";
  }
  var TESTO_COMPLETO = "Hai completato tutti i passi del tuo programma: tieni il kit aggiornato e rifai il quiz ogni tanto.";

  function aggiornaPasso(b, id) {
    var r = analizza(), fatto = !!passi[id], li = b.parentNode;
    li.className = "quiz-passo" + (fatto ? " quiz-passo-fatto" : "");
    var dt = li.querySelector(".quiz-passo-data");
    if (fatto && !dt) {
      dt = document.createElement("span"); dt.className = "quiz-passo-data";
      li.insertBefore(dt, b);
    }
    if (fatto) dt.textContent = "Fatto il " + dataItaliana(passi[id]) + ".";
    else if (dt) li.removeChild(dt);
    b.setAttribute("aria-pressed", fatto ? "true" : "false");
    b.innerHTML = etichettaPasso(fatto);
    var fine = app.querySelector(".quiz-completo");
    if (!r.aperti.length && !fine) {
      fine = document.createElement("p"); fine.className = "quiz-sez quiz-completo";
      fine.textContent = TESTO_COMPLETO;
      app.querySelector(".quiz-programma").insertAdjacentElement("afterend", fine);
    } else if (r.aperti.length && fine) fine.parentNode.removeChild(fine);
    app.querySelector(".quiz-indice strong").textContent = r.pronti + " su " + r.tot;
    var pr = app.querySelector(".quiz-indice-barra");
    pr.value = r.pronti; pr.textContent = r.pronti + " su " + r.tot;
    var badge = app.querySelector(".quiz-badge");
    badge.className = "quiz-badge quiz-badge-" + r.tier.id;
    badge.setAttribute("aria-label", "Profilo di preparazione: " + r.tier.t);
    badge.querySelector(".quiz-badge-tier").textContent = r.tier.t;
    app.querySelector(".quiz-risultato-intro").textContent = r.tier.d;
    document.getElementById("quiz-stato").textContent = (fatto ? "Passo segnato come fatto. " : "Segno tolto. ") +
      "Indice di preparazione: " + r.pronti + " su " + r.tot + ". Profilo: " + r.tier.t + ".";
    rAttuale = r;
  }
  var rAttuale = null;

  function rendiRisultato() {
    var r = analizza();
    var oggi = new Date().toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
    var h = '<div class="quiz-risultato">' +
      '<div class="quiz-badge quiz-badge-' + r.tier.id + '" role="img" aria-label="Profilo di preparazione: ' + esc(r.tier.t) + '">' +
      '<span class="quiz-badge-label">Profilo di preparazione</span>' +
      '<span class="quiz-badge-tier">' + esc(r.tier.t) + "</span></div>" +
      "<p class=\"quiz-risultato-intro\">" + esc(r.tier.d) + "</p>";

    if (r.forza.length) {
      h += '<h2 class="quiz-sez">I tuoi punti di forza</h2><ul class="quiz-forza">';
      r.forza.forEach(function (f) { h += "<li>" + esc(f) + "</li>"; });
      h += "</ul>";
    }
    h += '<h2 class="quiz-sez" id="quiz-indice-titolo">Il tuo indice di preparazione</h2>' +
      '<p class="quiz-indice">Già pronte: <strong>' + r.pronti + " su " + r.tot + "</strong>.</p>" +
      '<progress class="quiz-indice-barra" max="' + r.tot + '" value="' + r.pronti +
      '" aria-labelledby="quiz-indice-titolo">' + r.pronti + " su " + r.tot + "</progress>";

    if (r.aperti.length || r.fatti.length) {
      h += '<h2 class="quiz-sez">Il tuo programma, un passo alla volta</h2>' +
        '<p class="quiz-programma-nota">I passi sono in ordine di utilità per la tua situazione. ' +
        "Un consiglio: uno alla settimana. Quando ne fai uno, segnalo: l'indice si aggiorna e resta solo in questo browser.</p>" +
        '<ol class="quiz-programma">';
      r.aperti.concat(r.fatti).forEach(function (id) {
        var a = AZIONI[id], fatto = !!passi[id];
        h += '<li class="quiz-passo' + (fatto ? " quiz-passo-fatto" : "") + '">' +
          '<span class="quiz-passo-testo" id="passo-' + esc(id) + '">' + esc(a.t) + "</span> " +
          '<a href="' + esc(url(a.l)) + '">Vai alla guida</a>' +
          (a.s ? ' · <a href="' + esc(url(a.s.l)) + '">' + esc(a.s.t) + "</a>" : "") +
          (fatto ? '<span class="quiz-passo-data">Fatto il ' + esc(dataItaliana(passi[id])) + ".</span>" : "") +
          '<button type="button" class="quiz-btn quiz-btn-sec quiz-passo-btn no-print" data-passo="' + esc(id) +
          '" aria-describedby="passo-' + esc(id) + '" aria-pressed="' + (fatto ? "true" : "false") + '">' +
          etichettaPasso(fatto) + "</button></li>";
      });
      h += "</ol>";
    }
    if (!r.aperti.length) {
      h += '<p class="quiz-sez' + (r.fatti.length ? " quiz-completo" : "") + '">' + (r.fatti.length
        ? TESTO_COMPLETO
        : "Hai risposto sì a tutto: complimenti, sei davvero preparato. Tieni il kit aggiornato e rifai il quiz ogni tanto.") + "</p>";
    }

    h += '<div class="quiz-azioni no-print">' +
      '<button type="button" class="quiz-btn" data-az="attestato">Scarica attestato (A4)</button>' +
      '<button type="button" class="quiz-btn" data-az="badge">Scarica badge (quadrato)</button>' +
      '<button type="button" class="quiz-btn" data-az="stampa">Stampa il piano</button>' +
      '<button type="button" class="quiz-btn quiz-btn-sec" data-az="rifai">Rifai il quiz</button>' +
      "</div>" +
      '<p class="quiz-data">Quiz completato il ' + esc(oggi) + " · Protezione Civile Genzano di Roma</p>" +
      "</div>";
    app.innerHTML = h;
    app.querySelector(".quiz-risultato").setAttribute("tabindex", "-1");
    app.querySelector(".quiz-risultato").focus();
    rAttuale = r;

    app.querySelector('[data-az="rifai"]').addEventListener("click", function () {
      ans = {}; passi = {}; idx = 0; salva(); salvaPassi(); rendiDomanda();
    });
    app.querySelectorAll("[data-passo]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-passo");
        if (passi[id]) delete passi[id]; else passi[id] = oggiIso();
        salvaPassi();
        aggiornaPasso(b, id);
      });
    });
    app.querySelector('[data-az="stampa"]').addEventListener("click", function () { window.print(); });
    app.querySelector('[data-az="badge"]').addEventListener("click", function () { scaricaBadge(rAttuale, oggi); });
    app.querySelector('[data-az="attestato"]').addEventListener("click", function () { scaricaAttestato(rAttuale, oggi); });
  }

  // ── Attestato simbolico A4 generato su canvas ───────────────────────────
  // A4 verticale 210x297 mm → 2480x3508 px a 300 DPI. Usiamo 1240x1754
  // (150 DPI, qualità sufficiente per stampa A4 con peso file basso).
  // Layout: bordo doppio, intestazione istituzionale, titolo ATTESTATO,
  // corpo con profilo e statistiche, data, disclaimer "non abilitante".
  // Frase microtext (microstampa) personalizzabile, riferimento univoco al Gruppo.
  var MICRO_PHRASE = "Protezione Civile Genzano di Roma · protezionecivilegenzano.it · ";

  // Filigrana di micro-testo su canvas: velo diagonale tenue, leggibile da
  // vicino/in stampa, disegnato sotto i contenuti (non riduce la leggibilità).
  function microtextCanvas(ctx, W, H, opts) {
    opts = opts || {};
    var size = opts.size || 13;
    ctx.save();
    ctx.globalAlpha = opts.opacity || 0.06;
    ctx.fillStyle = opts.color || "#003366";
    ctx.font = size + "px monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-24 * Math.PI / 180);
    var diag = Math.sqrt(W * W + H * H);
    var lineH = size * 1.7;
    var phrase = opts.phrase || MICRO_PHRASE;
    var charW = ctx.measureText(phrase).width || size * phrase.length * 0.5;
    var reps = Math.ceil((diag * 1.4) / charW) + 2;
    var line = ""; for (var i = 0; i < reps; i++) line += phrase;
    for (var y = -diag / 2; y < diag / 2; y += lineH) {
      ctx.fillText(line, -diag / 2, y);
    }
    ctx.restore();
  }

  function scaricaAttestato(r, oggi) {
    var W = 1240, H = 1754;
    var c = document.createElement("canvas");
    c.width = W; c.height = H;
    var x = c.getContext("2d");
    var col = r.tier.id === "alto" ? "#15803d" : (r.tier.id === "medio" ? "#003366" : "#b45309");
    // Sfondo bianco
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, W, H);
    // Filigrana microtext (sotto i contenuti)
    microtextCanvas(x, W, H);
    // Bordo esterno doppio
    x.strokeStyle = col; x.lineWidth = 8;
    x.strokeRect(60, 60, W - 120, H - 120);
    x.lineWidth = 2;
    x.strokeRect(85, 85, W - 170, H - 170);
    // Intestazione
    x.fillStyle = col;
    x.textAlign = "center";
    x.font = "bold 38px Arial, sans-serif";
    x.fillText("PROTEZIONE CIVILE", W / 2, 200);
    x.font = "26px Arial, sans-serif";
    x.fillText("Gruppo Comunale Volontari — Genzano di Roma", W / 2, 245);
    // Linea separatore
    x.strokeStyle = col; x.lineWidth = 2;
    x.beginPath(); x.moveTo(W / 2 - 200, 290); x.lineTo(W / 2 + 200, 290); x.stroke();
    // Titolo grande
    x.fillStyle = "#1a1a1a";
    x.font = "bold 72px Georgia, serif";
    x.fillText("ATTESTATO SIMBOLICO", W / 2, 420);
    x.font = "italic 28px Georgia, serif";
    x.fillStyle = "#555";
    x.fillText("di partecipazione al percorso di autovalutazione", W / 2, 470);
    x.fillText('"Quanto sei preparato a un\'emergenza?"', W / 2, 510);
    // Corpo: si attesta che...
    x.fillStyle = "#1a1a1a";
    x.font = "26px Arial, sans-serif";
    wrap(x,
      "Si attesta che il/la cittadino/a ha completato il percorso di autovalutazione della propria preparazione alle emergenze sui rischi del territorio dei Castelli Romani.",
      W / 2, 660, W - 280, 38);
    // Profilo di preparazione (riquadro colorato)
    x.fillStyle = col;
    x.fillRect(W / 2 - 350, 850, 700, 180);
    x.fillStyle = "#ffffff";
    x.font = "bold 30px Arial, sans-serif";
    x.fillText("PROFILO DI PREPARAZIONE", W / 2, 900);
    x.font = "bold 60px Arial, sans-serif";
    wrap(x, r.tier.t.toUpperCase(), W / 2, 985, 660, 64);
    // Statistiche
    x.fillStyle = "#1a1a1a";
    x.font = "24px Arial, sans-serif";
    x.fillText(
      r.pronti + " punti di forza  ·  " + r.totLacune + " punti da rafforzare",
      W / 2, 1110
    );
    // Data e luogo
    x.font = "italic 22px Georgia, serif";
    x.fillStyle = "#555";
    x.fillText("Genzano di Roma, " + oggi, W / 2, 1220);
    // Firma istituzionale
    x.font = "bold 24px Arial, sans-serif";
    x.fillStyle = col;
    x.fillText("Il Gruppo Comunale Volontari", W / 2, 1380);
    x.font = "italic 20px Arial, sans-serif";
    x.fillStyle = "#555";
    x.fillText("Protezione Civile di Genzano di Roma", W / 2, 1410);
    // Disclaimer
    x.fillStyle = "#666";
    x.font = "italic 18px Arial, sans-serif";
    wrap(x,
      "Attestato simbolico, NON abilitante a funzioni di Protezione Civile. Non rilascia qualifiche operative né titoli di volontariato. Vale come riconoscimento personale di sensibilizzazione alla cultura del rischio.",
      W / 2, 1530, W - 300, 24);
    // URL del sito
    x.fillStyle = col;
    x.font = "bold 18px Arial, sans-serif";
    x.fillText("protezionecivilegenzano.it", W / 2, 1680);
    // Download
    c.toBlob(function (blob) {
      if (!blob) return;
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "attestato-preparazione-pc-genzano.png";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    }, "image/png");
  }

  // ── Badge PNG generato su canvas (niente librerie) ───────────────────────
  function scaricaBadge(r, oggi) {
    var S = 800;
    var c = document.createElement("canvas");
    c.width = S; c.height = S;
    var x = c.getContext("2d");
    var col = r.tier.id === "alto" ? "#15803d" : (r.tier.id === "medio" ? "#003366" : "#b45309");
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, S, S);
    x.fillStyle = col; x.fillRect(0, 0, S, S);
    x.fillStyle = "#ffffff";
    x.fillRect(40, 40, S - 80, S - 80);
    // Filigrana microtext nell'area bianca interna
    x.save(); x.beginPath(); x.rect(40, 40, S - 80, S - 80); x.clip();
    microtextCanvas(x, S, S, { size: 12 });
    x.restore();
    x.fillStyle = col;
    x.textAlign = "center";
    x.font = "bold 34px Arial, sans-serif";
    x.fillText("PROFILO DI PREPARAZIONE", S / 2, 180);
    x.font = "bold 76px Arial, sans-serif";
    wrap(x, r.tier.t.toUpperCase(), S / 2, 320, S - 160, 84);
    x.font = "24px Arial, sans-serif";
    x.fillStyle = "#333333";
    x.fillText(r.forza.length + " punti di forza · " + r.totLacune + " da rafforzare", S / 2, 470);
    x.fillText('"Quanto sei preparato a un\'emergenza?"', S / 2, 540);
    x.font = "20px Arial, sans-serif";
    x.fillStyle = "#666666";
    x.fillText("Protezione Civile — Genzano di Roma", S / 2, 660);
    x.fillText(oggi, S / 2, 695);
    x.fillStyle = col;
    x.fillRect(40, S - 80, S - 80, 14);
    c.toBlob(function (blob) {
      if (!blob) return;
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "preparazione-pc-genzano.png";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    }, "image/png");
  }
  function wrap(x, testo, cx, cy, max, lh) {
    var parole = testo.split(" "), riga = "", righe = [];
    parole.forEach(function (p) {
      var prova = riga ? riga + " " + p : p;
      if (x.measureText(prova).width > max && riga) { righe.push(riga); riga = p; }
      else riga = prova;
    });
    if (riga) righe.push(riga);
    var y = cy - ((righe.length - 1) * lh) / 2;
    righe.forEach(function (rg) { x.fillText(rg, cx, y); y += lh; });
  }

  // ── Avvio: se c'è già un quiz completo riprende dal risultato ────────────
  var completo = attive().every(function (d) { return ans[d.id]; });
  if (completo && Object.keys(ans).length) { idx = attive().length; rendiRisultato(); }
  else { rendiDomanda(); }
})();
