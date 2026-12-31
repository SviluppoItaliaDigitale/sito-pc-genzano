// Prova del pulsante unico di «Il giro dell'emergenza»: doppio clic, doppio tocco, Invio e Spazio doppi o tenuti premuti non devono
// far partire anche l'azione dopo. Per ogni passaggio (dado, pesca, risposta, esito, turno, arrivo, nuova partita) preme con mouse,
// dito e tastiera veri del browser e controlla: un passaggio solo, giocatore, casella e turni giusti, nessun dado partito da sé.
// Controlla anche il caso buono: pressioni volute, a un secondo l'una dall'altra, funzionano tutte. Dura circa un minuto.
// Uso: servire i file come online (tema e, sopra, static/: vedi validate-pr.yml, mezzi-simulatori) e lanciare: node static/giochi/primaria/giro-dell-emergenza/prove/prova-doppio.cjs [indirizzo]
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const URL_GIOCO = process.argv[2] || 'http://127.0.0.1:8882/giochi/primaria/giro-dell-emergenza/';
const LOCALE = new URL(URL_GIOCO).host;
let falliti = 0, fatti = 0;
const ok = (c, m) => { fatti++; if (!c) { falliti++; console.log('NO  ' + m); } };

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  async function apri(dito) {
    // Movimento ridotto: il caso peggiore, perché la fase dopo comincia subito.
    const c = await b.newContext({ viewport: dito ? { width: 390, height: 844 } : { width: 1366, height: 768 }, hasTouch: dito, reducedMotion: 'reduce' });
    // Gli indirizzi completi del sito (barra di accessibilità, loghi) si leggono dagli stessi file, in locale; il resto non esce.
    await c.route('**/*', (r) => {
      const u = new URL(r.request().url());
      if (u.host === LOCALE) return r.continue();
      if (u.host !== 'www.protezionecivilegenzano.it') return r.abort();
      return r.fetch({ url: new URL(u.pathname, URL_GIOCO).href }).then((x) => r.fulfill({ response: x, headers: Object.assign({}, x.headers(), { 'access-control-allow-origin': '*' }) })).catch(() => r.abort().catch(() => 0));
    });
    await c.addInitScript(() => {
      const vero = crypto.getRandomValues.bind(crypto), ora = Date.now.bind(Date);
      window.__tiri = 0; window.__avanti = 0; window.__fasi = [];
      // __avanti serve solo a preparare la partita; le pressioni in prova hanno i loro tempi veri.
      Date.now = () => ora() + window.__avanti;
      // Si contano solo i dadi: nella fase «pesca» il caso serve a mescolare le risposte della carta.
      const pesca = () => document.getElementById('game').getAttribute('data-fase') === 'pesca';
      crypto.getRandomValues = (a) => { if (a instanceof Uint32Array && a.length === 1 && window.__dado && !pesca()) { window.__tiri++; a[0] = window.__dado - 1; return a; } return vero(a); };
      document.addEventListener('DOMContentLoaded', () => {
        const g = document.getElementById('game');
        new MutationObserver(() => window.__fasi.push(g.getAttribute("data-fase"))).observe(g, { attributes: true, attributeFilter: ['data-fase'] });
      });
      // Prepara la partita fino alla fase voluta.
      window.__porta = async (fase, quanti) => {
        const g = document.getElementById('game'), f = () => g.getAttribute('data-fase'), respiro = () => new Promise((r) => setTimeout(r, 0));
        const premi = async (d) => { window.__avanti += 1000; window.__dado = d || 0; document.getElementById('azione').click(); do await respiro(); while (f() === 'moto'); };
        window.__avanti += 1000; window.__dado = 0;
        document.querySelector('.gr-scelta[data-giocatori="' + quanti + '"]').click();
        await new Promise((r) => setTimeout(r, 150)); // il sito porta il gioco sotto la barra 120 ms dopo la scelta
        if (fase === 'pesca' || fase === 'carta' || fase === 'esito') await premi(2);
        if (fase === 'carta' || fase === 'esito') await premi();
        if (fase === 'esito') { window.__avanti += 1000; document.querySelector('.gr-risposta').click(); }
        if (fase === 'passa') await premi(5);
        if (fase === 'arrivo' || fase === 'fine') { await premi(5); while (f() !== 'arrivo') { await premi(); await premi(3); } }
        if (fase === 'fine') await premi();
        await respiro();
        window.__avanti += 1000; window.__tiri = 0; window.__fasi = []; window.__dado = 5;
        return f() === fase;
      };
    });
    const p = await c.newPage();
    p.errori = []; p.on('pageerror', (e) => p.errori.push(e.message));
    await p.goto(URL_GIOCO);
    await p.waitForFunction(() => document.querySelector('.gr-scelta svg') && document.getElementById('gioco-barra'));
    return p;
  }
  const stato = (p) => p.evaluate(() => ({ fase: document.getElementById('game').getAttribute('data-fase'), chi: document.getElementById('turno').textContent, dove: document.getElementById('dove').textContent.replace(/\u00a0/g, ' ').replace(/^.*?, /, ''),
    fine: !document.getElementById('end').hidden, risposte: Number(/su\s+(\d+)/.exec(document.querySelector('#giocatori .gr-dati').textContent)[1]), tiri: window.__tiri, passaggi: window.__fasi.filter((f) => f !== 'moto') }));
  const bersaglio = (fase) => (fase === 'carta' ? '.gr-risposta' : fase === 'fine' ? '#ancora' : '#azione');
  const centro = async (p, fase) => { const l = p.locator(bersaglio(fase)).first(); if (fase === 'fine') await l.scrollIntoViewIfNeeded(); const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
  const clic = async (p, x, y, n) => { await p.mouse.move(x, y); await p.mouse.down({ clickCount: n }); await p.mouse.up({ clickCount: n }); };
  const doppioClic = (ms) => async (p, fase) => { const [x, y] = await centro(p, fase); await clic(p, x, y, 1); await p.waitForTimeout(ms); await clic(p, x, y, 2); };
  const doppioTocco = (ms) => async (p, fase) => { const [x, y] = await centro(p, fase); await p.touchscreen.tap(x, y); await p.waitForTimeout(ms); await p.touchscreen.tap(x, y); };
  const fuoco = (p, fase) => p.locator(bersaglio(fase)).first().focus();
  const doppioTasto = (k, ms) => async (p, fase) => { await fuoco(p, fase); await p.keyboard.press(k); await p.waitForTimeout(ms); await p.keyboard.press(k); };
  const tenuto = (k) => async (p, fase) => { await fuoco(p, fase); for (let i = 0; i < 12; i++) { await p.keyboard.down(k); await p.waitForTimeout(i ? 60 : 300); } await p.keyboard.up(k); };
  const MODI = [
    ['doppio clic a 80 ms', doppioClic(80)], ['doppio clic a 300 ms', doppioClic(300)], ['doppio clic a 480 ms', doppioClic(480)], ['doppio clic lento, a 850 ms', doppioClic(850)],
    ['doppio tocco a 80 ms', doppioTocco(80), true], ['doppio tocco a 300 ms', doppioTocco(300), true], ['doppio tocco a 480 ms', doppioTocco(480), true],
    ['Invio doppio a 80 ms', doppioTasto('Enter', 80)], ['Invio doppio a 480 ms', doppioTasto('Enter', 480)], ['Invio doppio a 30 ms', doppioTasto('Enter', 30)], ['Invio doppio a 100 ms', doppioTasto('Enter', 100)], ['Invio doppio a 300 ms', doppioTasto('Enter', 300)], ['Spazio doppio a 80 ms', doppioTasto('Space', 80)], ['Spazio doppio a 480 ms', doppioTasto('Space', 480)],
    ['Invio tenuto premuto', tenuto('Enter')], ['Spazio tenuto premuto', tenuto('Space')],
  ];
  // [passaggio, fase di partenza, giocatori, fase d'arrivo, chi, casella e turno, dadi tirati]
  const PASSI = [
    ['tiro → casella', 'tiro', 2, 'passa', 'Giocatore 1', 'casella 6, turno 1', 1],
    ['pesca → carta', 'pesca', 2, 'carta', 'Giocatore 1', 'casella 3, turno 1', 0],
    ['risposta → esito', 'carta', 2, 'esito', 'Giocatore 1', 'casella 3, turno 1', 0],
    ['esito → turno dopo', 'esito', 2, 'tiro', 'Giocatore 2', 'casella 1, turno 1', 0],
    ['passa → turno dopo', 'passa', 2, 'tiro', 'Giocatore 2', 'casella 1, turno 1', 0],
    ['continua, da solo → turno dopo', 'passa', 1, 'tiro', 'Tu', 'casella 6, turno 2', 0],
    ['arrivo → fine', 'arrivo', 1, 'fine', 'Tu', 'casella 36, turno 11', 0],
    ['fine → nuova partita', 'fine', 1, 'tiro', 'Tu', 'casella 1, turno 1', 0],
  ];
  const lavora = async (modi) => {
    for (const [nome, premi, dito] of modi) {
      const p = await apri(!!dito);
      for (const [passo, da, quanti, a, chi, dove, tiri] of PASSI) {
        ok(await p.evaluate((q) => window.__porta(q[0], q[1]), [da, quanti]), passo + ': la partita di prova è pronta');
        await premi(p, da);
        await p.waitForTimeout(150);
        const s = await stato(p);
        // Il mescolamento di una partita nuova usa lo stesso generatore del dado: lì conta che il giocatore sia ancora alla casella 1.
        ok(s.fase === a && s.passaggi.length === 1 && s.chi === chi && s.dove === dove && s.fine === (a === 'fine') && (da === 'fine' || s.tiri === tiri) && (da !== 'carta' || s.risposte === 1), nome + ', ' + passo + ': ' + JSON.stringify(s));
      }
      ok(!p.errori.length, nome + ': nessun errore ' + p.errori.join(' | '));
      await p.context().close();
    }
  };
  await Promise.all([0, 1, 2, 3].map((k) => lavora(MODI.filter((m, i) => i % 4 === k))));

  // Spazio premuto in una fase e lasciato nella successiva.
  let p = await apri(false);
  await p.evaluate(() => window.__porta('passa', 2));
  await fuoco(p, 'passa');
  await p.keyboard.down('Space');
  await p.evaluate(() => { document.getElementById('azione').click(); window.__avanti += 1000; });
  await p.keyboard.up('Space');
  await p.waitForTimeout(100);
  let s = await stato(p);
  ok(s.fase === 'tiro' && s.tiri === 0, 'Spazio lasciato dopo il cambio di turno non tira il dado: ' + JSON.stringify(s));

  // L'attesa non deve uscire spenta o accorciata.
  const attesa = Number((/var ATTESA = (\d+)/.exec(await p.evaluate(() => fetch('js/script.js').then((r) => r.text()))) || [])[1]);
  ok(attesa >= 500, 'js/script.js: ATTESA è ' + attesa + ', deve essere almeno 500 ms');

  // Il pulsante attenuato dice di aspettare, poi torna pieno; il fuoco non si perde.
  await p.evaluate(() => window.__porta('passa', 2)); await p.waitForTimeout(700);
  await fuoco(p, 'passa'); await p.keyboard.press('Enter');
  const op = () => p.evaluate(() => [Number(getComputedStyle(document.getElementById('azione')).opacity), document.activeElement.id]);
  await p.waitForTimeout(60); const prima = await op(); await p.waitForTimeout(800); const dopo = await op();
  ok(prima[0] < 0.7 && dopo[0] === 1 && prima[1] === 'azione' && dopo[1] === 'azione', 'dopo un passo il pulsante è attenuato per poco e tiene il fuoco: ' + JSON.stringify([prima, dopo]));

  // Caso buono: pressioni volute a un secondo l'una dall'altra, tutte valide.
  const GIRO = [[5, 'passa'], [0, 'tiro'], [2, 'pesca'], [0, 'carta'], [0, 'esito'], [0, 'tiro']];
  for (const [nome, premi, dito] of [['mouse', async (q, f) => { const [x, y] = await centro(q, f); await clic(q, x, y, 1); }], ['dito', async (q, f) => { const [x, y] = await centro(q, f); await q.touchscreen.tap(x, y); }, true],
    ['Invio', async (q, f) => { if (f === 'carta') await fuoco(q, f); await q.keyboard.press('Enter'); }], ['Spazio', async (q, f) => { if (f === 'carta') await fuoco(q, f); await q.keyboard.press('Space'); }]]) {
    const q = await apri(!!dito);
    await q.evaluate(() => window.__porta('tiro', 2));
    let f = 'tiro', bene = '';
    for (const [d, attesa] of GIRO) {
      await q.evaluate((v) => { window.__dado = v; }, d);
      await premi(q, f); await q.waitForTimeout(1000);
      f = (await stato(q)).fase; bene += f + ' ';
      if (f !== attesa) break;
    }
    ok(bene === GIRO.map((g) => g[1] + ' ').join(''), nome + ', pressioni volute a un secondo: ' + bene);
    await q.context().close();
  }
  await b.close();
  console.log(falliti ? falliti + ' controlli falliti su ' + fatti : 'Pulsante unico: ' + fatti + ' controlli superati');
  process.exit(falliti ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
