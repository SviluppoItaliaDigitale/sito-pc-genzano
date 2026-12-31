// Prova del caso nelle carte di «Il giro dell'emergenza», con il generatore vero del browser. La risposta giusta non deve stare sempre
// allo stesso posto: a ogni pescata le tre risposte si rimescolano, tutte e sei le disposizioni escono con la stessa frequenza, e la
// carta segnata giusta resta quella dei dati. Controlla anche: ordine fermo mentre la carta è aperta (rotazione, zoom), mazzi
// rimescolati a ogni partita e quando finiscono, senza ripetizioni, e carte dei dati mai toccate. Dura circa mezzo minuto.
// Uso: come prova-giro.cjs: node static/giochi/primaria/giro-dell-emergenza/prove/prova-risposte.cjs [indirizzo]
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const URL_GIOCO = process.argv[2] || 'http://127.0.0.1:8882/giochi/primaria/giro-dell-emergenza/';
const LOCALE = new URL(URL_GIOCO).host;
let falliti = 0, fatti = 0;
const ok = (c, m) => { fatti++; if (!c) { falliti++; console.log('NO  ' + m); } };
// Scarto dall'uniforme: con k casi equiprobabili supera il limite meno di una volta su un milione.
const uniforme = (conti, limite) => { const v = Object.values(conti), a = v.reduce((x, y) => x + y, 0) / v.length; return v.reduce((s, x) => s + (x - a) * (x - a) / a, 0) < limite; };

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const c = await b.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' });
  await c.route('**/*', (r) => (new URL(r.request().url()).host === LOCALE ? r.continue() : r.abort()));
  await c.addInitScript(() => {
    const vero = crypto.getRandomValues.bind(crypto), ora = Date.now.bind(Date);
    window.__avanti = 0; Date.now = () => ora() + window.__avanti;
    // Si comanda solo il dado; mazzi e risposte usano il caso vero.
    crypto.getRandomValues = (a) => { if (window.__dado) { a[0] = window.__dado - 1; window.__dado = 0; return a; } return vero(a); };
  });
  const p = await c.newPage(), errori = [];
  p.on('pageerror', (e) => errori.push(e.message));
  await p.goto(URL_GIOCO);
  await p.waitForFunction(() => document.querySelector('.gr-scelta svg') && document.getElementById('gioco-barra'));

  // Partite vere, in pagina: per ogni carta pescata, dove sta la risposta giusta e che cosa succede toccandone una.
  const gioca = (giocatori, partite) => p.evaluate(async ([quanti, volte]) => {
    const el = (i) => document.getElementById(i), g = el('game'), f = () => g.getAttribute('data-fase'), respiro = () => new Promise((r) => setTimeout(r, 0));
    const tocca = async (x, dado) => { window.__avanti += 1000; window.__dado = dado || 0; x.click(); do await respiro(); while (f() === 'moto'); };
    const tutte = [], sbagli = [];
    for (let k = 0; k < volte; k++) {
      await tocca(document.querySelector('.gr-scelta[data-giocatori="' + quanti + '"]'));
      const partita = { imprevisti: [], probabilita: [] };
      for (let giro = 0; giro < 900 && el('end').hidden; giro++) {
        const fase = f();
        if (fase !== 'carta') { await tocca(el('azione'), fase === 'tiro' ? 1 + giro % 2 : 0); continue; }
        const id = el('carta').getAttribute('data-carta'), m = id[0] === 'I' ? 'imprevisti' : 'probabilita', i = id.slice(1) - 1, carta = GIRO[m][i];
        const pulsanti = [...document.querySelectorAll('.gr-risposta')], testi = pulsanti.map((x) => x.lastChild.textContent), ordine = testi.map((x) => carta.risposte.indexOf(x));
        const posto = ordine.indexOf(carta.giusta), scelta = (k + giro) % 3, chi = Number(g.getAttribute('data-turno')) || 0;
        if (ordine.slice().sort().join('') !== '012' || pulsanti.map((x) => x.firstChild.textContent).join('') !== 'ABC') sbagli.push(id + ': risposte ' + testi.join(' | '));
        await tocca(pulsanti[scelta]);
        const segnata = pulsanti.findIndex((x) => x.classList.contains('correct')), testo = el('cosa').textContent + ' ' + el('perche').textContent;
        if (segnata !== posto) sbagli.push(id + ': segnata giusta la ' + 'ABC'[segnata] + ' invece della ' + 'ABC'[posto]);
        if (scelta === posto ? testo.indexOf('Giusto: ') !== 0 : testo.indexOf('La risposta giusta è ' + 'ABC'[posto] + '.') < 0) sbagli.push(id + ': toccata la ' + 'ABC'[scelta] + ', giusta la ' + 'ABC'[posto] + ', il gioco dice «' + testo + '»');
        partita[m].push(i); tutte.push({ id, ordine: ordine.join(''), posto });
      }
      if (el('end').hidden) sbagli.push('partita ' + k + ' mai finita');
      tutte.push({ partita });
      if (k < volte - 1) await tocca(el('cambia'));
    }
    return { tutte, sbagli };
  }, [giocatori, partite]);

  const dati = () => p.evaluate(() => JSON.stringify([GIRO.imprevisti, GIRO.probabilita]));
  const prima = await dati(), pescate = [], partite = [];
  for (const [q, n] of [[1, 14], [2, 6], [4, 2]]) {
    const r = await gioca(q, n);
    ok(!r.sbagli.length, q + ' giocatori: ' + r.sbagli.slice(0, 5).join(' / '));
    r.tutte.forEach((x) => (x.partita ? partite.push(x.partita) : pescate.push(x)));
    await p.evaluate(() => { window.__avanti += 1000; document.getElementById('cambia').click(); });
  }
  const conta = (l, chiavi) => l.reduce((o, x) => { o[x]++; return o; }, Object.fromEntries(chiavi.map((x) => [x, 0])));
  const posti = conta(pescate.map((x) => 'ABC'[x.posto]), ['A', 'B', 'C']), ordini = conta(pescate.map((x) => x.ordine), ['012', '021', '102', '120', '201', '210']);
  ok(pescate.length > 600, 'poche carte pescate: ' + pescate.length);
  ok(uniforme(posti, 27.6), 'la risposta giusta non cade con la stessa frequenza in A, B e C: ' + JSON.stringify(posti));
  ok(uniforme(ordini, 35.9), 'le sei disposizioni non escono con la stessa frequenza: ' + JSON.stringify(ordini));
  // La stessa carta, pescata più volte, cambia posto alla risposta giusta.
  const perCarta = {}; pescate.forEach((x) => { (perCarta[x.id] = perCarta[x.id] || []).push(x.posto); });
  ok(Object.keys(perCarta).length === 24, 'uscite solo ' + Object.keys(perCarta).length + ' carte su 24');
  Object.entries(perCarta).forEach(([id, l]) => ok(l.length < 14 || new Set(l).size > 1, 'carta ' + id + ': in ' + l.length + ' pescate la risposta giusta è sempre la ' + 'ABC'[l[0]]));
  // Mazzi: dodici carte diverse prima di rimescolare, mai la stessa due volte di fila, partenze diverse da una partita all'altra.
  let finiti = 0;
  partite.forEach((x, k) => ['imprevisti', 'probabilita'].forEach((m) => {
    const l = x[m];
    for (let i = 0; i < l.length; i += 12) { const giro = l.slice(i, i + 12); ok(new Set(giro).size === giro.length, 'partita ' + k + ', ' + m + ': carta ripetuta prima della fine del mazzo'); if (i) finiti++; }
    ok(l.every((v, i) => !i || v !== l[i - 1]), 'partita ' + k + ', ' + m + ': la stessa carta due volte di fila');
  }));
  ok(finiti > 0, 'nessun mazzo è arrivato in fondo: la prova non ha visto il rimescolamento');
  ok(new Set(partite.map((x) => x.imprevisti.slice(0, 3).join())).size > partite.length / 2, 'le partite cominciano troppo spesso con le stesse carte');
  ok(await dati() === prima, 'le carte dei dati sono cambiate giocando');

  // Con la carta aperta l'ordine non cambia più: girare lo schermo, ingrandire o tornare sulla scheda non rimescola.
  await p.evaluate(async () => {
    window.__avanti += 1000; document.querySelector('.gr-scelta[data-giocatori="2"]').click(); await new Promise((r) => setTimeout(r, 200));
    window.__avanti += 1000; window.__dado = 2; document.getElementById('azione').click(); await new Promise((r) => setTimeout(r, 200));
    window.__avanti += 1000; document.getElementById('azione').click();
  });
  const scritte = () => p.evaluate(() => [...document.querySelectorAll('.gr-risposta')].map((x) => x.textContent).join('|')), aperta = await scritte();
  ok(aperta.split('|').length === 3, 'la carta da tenere aperta non si è aperta');
  for (const [w, h] of [[390, 844], [667, 375], [1366, 768]]) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(150); ok(await scritte() === aperta, w + '×' + h + ': le risposte si sono spostate con la carta aperta'); }
  await p.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('focus')); });
  ok(await scritte() === aperta, 'tornando sulla scheda le risposte si sono spostate');

  ok(!errori.length, 'errori nella pagina: ' + errori.join(' | '));
  console.log(falliti ? falliti + ' prove non superate su ' + fatti : fatti + ' prove superate: ' + pescate.length + ' carte in ' + partite.length + ' partite, risposta giusta ' + JSON.stringify(posti) + ', disposizioni ' + JSON.stringify(ordini));
  await b.close();
  process.exit(falliti ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
