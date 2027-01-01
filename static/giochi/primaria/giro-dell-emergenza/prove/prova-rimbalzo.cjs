// Prova dell'arrivo di «Il giro dell'emergenza»: si vince solo con il numero esatto, dalla 36 i passi in più si fanno tornando indietro.
// Legge dal tabellone, casella per casella, la strada che il mezzo fa davvero. Controlla: tutte le posizioni da 30 a 35 per i dadi da 1 a 6
// (strada, arrivo, vittoria), partenza uguale ad arrivo, testi e annunci, mosse delle carte che superano la 36 senza nuova pesca, limite alla
// casella 1, partite da 1 a 4 giocatori, partita nuova e clic ripetuti mentre il mezzo passa dalla 36, movimento ridotto, impaginazione.
// Dura circa un minuto. Uso: come prova-giro.cjs; con FOTO=cartella salva le schermate.
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const URL_GIOCO = process.argv[2] || 'http://127.0.0.1:8882/giochi/primaria/giro-dell-emergenza/';
const LOCALE = new URL(URL_GIOCO).host;
let falliti = 0, fatti = 0;
const ok = (c, m) => { fatti++; if (!c) { falliti++; console.log('NO  ' + m); } };
const uguali = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// La regola, riscritta qui con un altro calcolo: la 36 è uno specchio, e sotto la 1 non si va.
const specchio = (n) => (n > 36 ? 72 - n : Math.max(1, n));
const strada = (da, passi) => Array.from({ length: Math.abs(passi) }, (_, k) => specchio(da + Math.sign(passi) * (k + 1))).filter((n, k, a) => n !== (k ? a[k - 1] : da));

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  async function apri(opz) {
    const c = await b.newContext(Object.assign({ viewport: { width: 1366, height: 768 }, reducedMotion: 'no-preference' }, opz));
    await c.route('**/*', (r) => {
      const u = new URL(r.request().url());
      if (u.host === LOCALE) return r.continue();
      if (u.host !== 'www.protezionecivilegenzano.it') return r.abort();
      return r.fetch({ url: new URL(u.pathname, URL_GIOCO).href }).then((x) => r.fulfill({ response: x, headers: Object.assign({}, x.headers(), { 'access-control-allow-origin': '*' }) })).catch(() => r.abort().catch(() => 0));
    });
    await c.addInitScript(() => {
      const vero = crypto.getRandomValues.bind(crypto), ora = Date.now.bind(Date), tempo = window.setTimeout.bind(window);
      crypto.getRandomValues = (a) => { if (a instanceof Uint32Array && a.length === 1 && window.__dado) { a[0] = window.__dado - 1; window.__dado = 0; return a; } return vero(a); };
      window.__avanti = 0; Date.now = () => ora() + window.__avanti;
      // __veloce accorcia dado (85 ms), attesa (600) e passi (280) senza saltarne nessuno.
      window.__veloce = true;
      window.setTimeout = (f, ms, ...x) => tempo(f, window.__veloce && [85, 280, 600].includes(ms) ? 4 : ms, ...x);
      window.__strada = []; window.__fasi = []; window.__annunci = []; window.__finito = 0;
      document.addEventListener('DOMContentLoaded', () => {
        const g = document.getElementById('game'), s = document.getElementById('annuncio');
        new MutationObserver((l) => l.forEach((m) => { const t = m.target; if (t.classList.contains('attiva') && !/\battiva\b/.test(m.oldValue || '')) window.__strada.push(Number(t.getAttribute('data-casella'))); }))
          .observe(document.getElementById('vista'), { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });
        new MutationObserver(() => window.__fasi.push(g.getAttribute('data-fase'))).observe(g, { attributes: true, attributeFilter: ['data-fase'] });
        new MutationObserver(() => { if (s.textContent) window.__annunci.push(s.textContent); }).observe(s, { childList: true, characterData: true, subtree: true });
      });
      // Porta il giocatore di turno alla casella voluta, senza animazioni: 30 e 33 con il dado, le altre passando dalle carte.
      window.__porta = async (meta, quanti) => {
        const h = document.documentElement.classList, $ = (i) => document.getElementById(i), f = () => $('game').getAttribute('data-fase'), respiro = () => new Promise((r) => tempo(r, 0));
        const premi = async (d) => { window.__avanti += 1000; window.__dado = d || 0; $('azione').click(); do await respiro(); while (f() === 'moto'); };
        const rispondi = async (bene) => {
          const id = $('carta').getAttribute('data-carta'), c = GIRO[id[0] === 'I' ? 'imprevisti' : 'probabilita'][id.slice(1) - 1];
          window.__avanti += 1000; [...document.querySelectorAll('.gr-risposta')].find((x) => x.lastChild.textContent === c.risposte[bene ? c.giusta : (c.giusta + 1) % 3]).click(); await premi();
        };
        h.add('a11y-pause-animations'); window.__avanti += 1000; window.__dado = 0;
        document.querySelector('.gr-scelta[data-giocatori="' + (quanti || 1) + '"]').click();
        // [dado, risposta]: risposta vera o falsa quando la casella ha una carta.
        const SALTI = { 30: [], 31: [[1, false]], 32: [[1, true]], 33: [[3]], 34: [[2, true]], 35: [[5, false]], 2: null }[meta];
        for (const [d, r] of meta === 2 ? [[1, false]] : [[5]].concat(Array(8).fill([3]), SALTI)) {
          await premi(d);
          if (f() === 'pesca') { await premi(); await rispondi(r); } else await premi();
        }
        h.remove('a11y-pause-animations');
        await new Promise((r) => tempo(r, 90)); // gli annunci arrivano 60 ms dopo il cambio di fase
        window.__avanti += 1000; window.__strada = []; window.__fasi = []; window.__annunci = [];
        return f() === 'tiro' && Number(/Casella (\d+)/.exec($('giocatori').querySelector('.gr-dati').textContent)[1]);
      };
    });
    const p = await c.newPage();
    p.errori = []; p.on('pageerror', (e) => p.errori.push(e.message));
    await p.goto(URL_GIOCO);
    await p.waitForFunction(() => document.querySelector('.gr-scelta svg') && document.getElementById('gioco-barra'));
    return p;
  }
  const fermo = (p) => p.waitForFunction(() => document.getElementById('game').getAttribute('data-fase') !== 'moto', null, { timeout: 15000 });
  const premi = async (p, d) => { await p.evaluate((v) => { window.__avanti += 1000; window.__dado = v || 0; document.getElementById('azione').click(); }, d); await fermo(p); };
  const rispondi = (p, bene) => p.evaluate((q) => {
    const id = document.getElementById('carta').getAttribute('data-carta'), c = GIRO[id[0] === 'I' ? 'imprevisti' : 'probabilita'][id.slice(1) - 1];
    window.__avanti += 1000; window.__strada = []; window.__fasi = []; window.__annunci = [];
    [...document.querySelectorAll('.gr-risposta')].find((x) => x.lastChild.textContent === c.risposte[q ? c.giusta : (c.giusta + 1) % 3]).click();
  }, bene);
  const leggi = (p) => p.evaluate(() => {
    const t = (i) => document.getElementById(i).textContent.replace(/\u00a0/g, ' ');
    return { fase: document.getElementById('game').getAttribute('data-fase'), strada: window.__strada, fasi: window.__fasi, annunci: window.__annunci, fine: !document.getElementById('end').hidden,
      turno: Number(document.getElementById('game').getAttribute('data-turno')), pos: [...document.querySelectorAll('#giocatori .gr-dati')].map((x) => Number(/Casella (\d+)/.exec(x.textContent)[1])), testo: t('cosa') + ' ' + t('perche') + ' ' + t('poi'), pulsante: t('azione') };
  });

  let p = await apri();
  const D = await p.evaluate(() => GIRO.caselle);
  const fase = (n) => (n === 36 ? 'arrivo' : D.imprevisti.includes(n) || D.probabilita.includes(n) ? 'pesca' : 'passa');
  ok(uguali(strada(31, 6), [32, 33, 34, 35, 36, 35]) && uguali(strada(33, 6), [34, 35, 36, 35, 34, 33]) && uguali(strada(35, 6), [36, 35, 34, 33, 32, 31]) && uguali(strada(2, -3), [1]), 'il calcolo della prova segue gli esempi della regola');

  // 1. Tutta la matrice, con l'animazione.
  for (let da = 30; da <= 35; da++) for (let n = 1; n <= 6; n++) {
    const nome = 'dalla ' + da + ' con ' + n, attesa = strada(da, n), arrivo = attesa[n - 1], oltre = da + n > 36;
    ok(await p.evaluate((m) => window.__porta(m), da) === da, nome + ': la partita di prova è pronta');
    await premi(p, n); await p.waitForTimeout(90);
    const s = await leggi(p);
    ok(uguali(s.strada, attesa), nome + ': strada ' + s.strada + ' invece di ' + attesa);
    ok(s.pos[0] === arrivo && s.fase === fase(arrivo) && uguali(s.fasi.filter((f) => f !== 'moto'), [fase(arrivo)]) && !s.fine, nome + ': arrivo ' + JSON.stringify([s.pos, s.fase, s.fasi, s.fine]));
    ok((s.pulsante === 'Concludi la partita') === (da + n === 36), nome + ': vittoria solo con il numero esatto');
    ok(s.annunci.length === 1 && s.annunci[0].includes('È uscito ' + n) && (da + n === 36 || fase(arrivo) === 'passa' && !oltre || s.annunci[0].includes('casella ' + arrivo)) && /torni indietro/.test(s.annunci[0]) === oltre && /torni indietro/.test(s.testo) === oltre, nome + ': annuncio ' + JSON.stringify(s.annunci));
    await premi(p);
    const d = await leggi(p);
    ok(arrivo === 36 ? d.fine : !d.fine && d.fase === { pesca: 'carta', passa: 'tiro' }[fase(arrivo)], nome + ': poi viene la casella d\'arrivo (' + d.fase + ')');
  }

  // 2. Mosse delle carte. Con le carte di oggi la 36 si raggiunge al massimo esatta; i valori più alti servono a provare la regola.
  const carta = async (da, dado, mazzo, mossa, quanti) => {
    await p.evaluate((m) => window.__porta(m), da);
    await p.evaluate((q) => { window.__mosse = JSON.stringify(GIRO.mosse); if (q[1] !== null) GIRO.mosse[q[0]] = { giusta: q[1], sbagliata: q[1] }; }, [mazzo, mossa]);
    await premi(p, dado); const casella = (await leggi(p)).pos[0];
    await premi(p); await p.waitForTimeout(90); await rispondi(p, true);
    const esito = await leggi(p);
    await premi(p); await p.waitForTimeout(90);
    const s = await leggi(p);
    await p.evaluate(() => { GIRO.mosse = JSON.parse(window.__mosse); });
    return { casella, esito, s };
  };
  for (const [da, dado, mazzo, mossa] of [[33, 1, 'imprevisti', null], [33, 2, 'probabilita', null], [33, 2, 'probabilita', 2], [33, 2, 'probabilita', 3], [33, 1, 'imprevisti', 3], [33, 1, 'imprevisti', 4], [33, 1, 'imprevisti', 6]]) {
    const r = await carta(da, dado, mazzo, mossa), m = mossa === null ? { imprevisti: 2, probabilita: 1 }[mazzo] : mossa, attesa = strada(r.casella, m), arrivo = attesa[m - 1], nome = 'carta alla ' + r.casella + ', mossa +' + m;
    ok(uguali(r.s.strada, attesa), nome + ': strada ' + r.s.strada + ' invece di ' + attesa);
    if (arrivo === 36) ok(r.s.fine && r.esito.pulsante === 'Concludi la partita', nome + ': vittoria');
    else ok(!r.s.fine && r.s.fase === 'tiro' && r.s.pos[0] === arrivo && !r.s.fasi.includes('pesca') && !r.s.fasi.includes('carta') && r.esito.pulsante === 'Continua' && r.esito.testo.includes('torna indietro alla casella ' + arrivo) && r.s.annunci.length === 1 && r.s.annunci[0].includes('indietro dalla 36 alla casella ' + arrivo), nome + ': torna indietro e non pesca più ' + JSON.stringify(r));
  }
  // Sotto la casella 1 non si va.
  for (const mossa of [-1, -3]) {
    await p.evaluate(() => { window.__mosse = JSON.stringify(GIRO.mosse); });
    await p.evaluate(() => { window.__avanti += 1000; document.querySelector('.gr-scelta[data-giocatori="1"]').click(); });
    await p.evaluate((m) => { GIRO.mosse.probabilita.sbagliata = m; }, mossa);
    await premi(p, 1); await premi(p); await rispondi(p, false); await premi(p); await p.waitForTimeout(90);
    const s = await leggi(p);
    ok(uguali(s.strada, [1]) && s.pos[0] === 1 && s.fase === 'tiro', 'dalla 2 con ' + mossa + ': ci si ferma alla 1 ' + JSON.stringify(s));
    await p.evaluate(() => { GIRO.mosse = JSON.parse(window.__mosse); });
  }

  // 3. Partite intere con 1, 2, 3 e 4 giocatori: prima di vincere ogni mezzo supera la 36 almeno una volta.
  for (const quanti of [1, 2, 3, 4]) {
    await p.evaluate((q) => { document.documentElement.classList.add('a11y-pause-animations'); window.__avanti += 1000; document.querySelector('.gr-scelta[data-giocatori="' + q + '"]').click(); }, quanti);
    const pos = Array(quanti).fill(1); const oltre = Array(quanti).fill(0); let t = 0, k = 0, bene = true;
    for (; k < 300 && bene; k++) {
      const tutti = oltre.every(Boolean), x = pos[t], dado = x < 30 ? 6 : tutti ? 36 - x : x === 30 ? 3 : 37 - x + k % (x - 30);
      if (x + dado > 36) oltre[t]++;
      pos[t] = specchio(pos[t] + dado);
      await premi(p, dado);
      let s = await leggi(p);
      bene = s.pos[t] === pos[t] && s.fase === fase(pos[t]);
      if (pos[t] === 36) { await premi(p); break; }
      if (s.fase === 'pesca') { const m = D.imprevisti.includes(pos[t]) ? [2, -1] : [1, 0], giusta = pos[t] < 34 && k % 3 > 0; await premi(p); await rispondi(p, giusta); pos[t] = specchio(pos[t] + m[giusta ? 0 : 1]); }
      await premi(p);
      if (pos[t] === 36) break;
      t = (t + 1) % quanti; s = await leggi(p);
      bene = bene && uguali(s.pos, pos) && s.turno === t && !s.fine;
    }
    const s = await leggi(p);
    ok(bene && s.fine && pos[t] === 36 && oltre.every(Boolean) && await p.evaluate((q) => q[0] === 1 || document.getElementById('fine-titolo').textContent.includes('giocatore ' + q[1]), [quanti, t + 1]), quanti + ' giocatori: partita con ' + oltre.join(' + ') + ' passaggi oltre la 36 ' + JSON.stringify([bene, s.fine, s.pos, pos, t]));
  }

  // 4. Mentre il mezzo passa dalla 36, a velocità vera: clic ripetuti, nessuna vittoria; poi partita nuova a metà.
  const sulla36 = () => p.waitForFunction(() => window.__strada.includes(36), null, { polling: 10, timeout: 15000 });
  await p.evaluate(() => window.__porta(33)); await p.evaluate(() => { window.__veloce = false; });
  await p.evaluate(() => { window.__dado = 6; document.getElementById('azione').click(); });
  await sulla36();
  const mezzo = await p.evaluate(() => {
    for (let i = 0; i < 8; i++) { window.__avanti += 1000; document.getElementById('azione').click(); }
    return { fase: document.getElementById('game').getAttribute('data-fase'), ferma: document.getElementById('azione').getAttribute('aria-disabled'), fine: !document.getElementById('end').hidden, testo: document.getElementById('perche').textContent };
  });
  ok(mezzo.fase === 'moto' && mezzo.ferma === 'true' && !mezzo.fine && /tocca la 36 e torna indietro alla casella 33/.test(mezzo.testo), 'sulla 36 di passaggio: nessuna vittoria, pulsante fermo ' + JSON.stringify(mezzo));
  await fermo(p);
  let s = await leggi(p);
  ok(uguali(s.strada, [34, 35, 36, 35, 34, 33]) && s.fase === 'passa' && s.pos[0] === 33, 'clic ripetuti sulla 36: la mossa resta una ' + JSON.stringify(s));
  await p.evaluate(() => window.__porta(35, 1));
  await p.evaluate(() => { window.__dado = 6; document.getElementById('azione').click(); });
  await sulla36();
  await p.evaluate(() => { document.getElementById('nuova').click(); document.getElementById('nuova-si').click(); });
  await p.waitForTimeout(2200);
  s = await leggi(p);
  ok(s.pos[0] === 1 && s.fase === 'tiro' && !s.fine && s.strada[s.strada.length - 1] === 1, 'partita nuova mentre il mezzo è sulla 36: la vecchia mossa si ferma ' + JSON.stringify(s));
  // «Pausa animazioni» accesa a metà mossa: si va subito alla casella giusta.
  await p.evaluate(() => window.__porta(31, 1));
  await p.evaluate(() => { window.__dado = 6; document.getElementById('azione').click(); });
  await p.waitForFunction(() => window.__strada.includes(33), null, { polling: 10 });
  await p.evaluate(() => document.documentElement.classList.add('a11y-pause-animations'));
  await fermo(p); s = await leggi(p);
  ok(s.pos[0] === 35 && s.fase === 'pesca' && s.strada.length < 6, 'animazioni fermate a metà: arrivo giusto ' + JSON.stringify(s));
  ok(!p.errori.length, 'nessun errore: ' + p.errori.join(' | '));
  await p.context().close();

  // 5. Movimento ridotto: un salto solo fino all'arrivo, subito e senza blocchi.
  p = await apri({ reducedMotion: 'reduce' });
  for (const [da, n] of [[31, 5], [31, 6], [33, 6], [35, 6]]) {
    await p.evaluate((m) => window.__porta(m), da);
    const t = Date.now(); await premi(p, n); const ms = Date.now() - t; s = await leggi(p);
    const a = specchio(da + n);
    ok(ms < 700 && s.pos[0] === a && uguali(s.strada, a === da ? [] : [a]) && s.fase === fase(a), 'movimento ridotto, dalla ' + da + ' con ' + n + ': ' + JSON.stringify([ms, s]));
  }
  await p.context().close();

  // 6. Impaginazione di telefono, tablet, lavagna e schermo grande: con i testi del ritorno indietro niente esce, si taglia o copre il pulsante.
  await Promise.all([[360, 740], [390, 844], [844, 390], [768, 1024], [1024, 768], [1920, 1080]].map(async ([w, h]) => {
    const q = await apri({ viewport: { width: w, height: h }, hasTouch: w < 1100 });
    const guarda = async (nome, mobile) => {
      const no = await q.evaluate((f) => {
        const r = (e) => e.getBoundingClientRect(), vis = (e) => e.getClientRects().length > 0, no = [], a = document.getElementById('azione'), alto = r(document.getElementById('gioco-barra')).bottom;
        if (document.documentElement.scrollWidth > innerWidth) no.push('pagina più larga dello schermo');
        for (const e of document.querySelectorAll('#game button, #game p, #game h2, #vista')) if (vis(e) && !e.closest('.visually-hidden') && !e.classList.contains('visually-hidden') && (r(e).right > innerWidth + 1 || r(e).left < -1)) no.push('fuori: ' + (e.id || e.textContent));
        for (const e of document.querySelectorAll('#guida p, #guida button')) if (vis(e) && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight * 1.04 + 2) && getComputedStyle(e).display !== 'inline') no.push('tagliato: ' + (e.id || e.className));
        if (r(a).top < alto - 1 || r(a).bottom > innerHeight + 1) no.push('pulsante fuori dallo schermo');
        else { const c = document.elementFromPoint(r(a).left + r(a).width / 2, r(a).top + r(a).height / 2); if (c !== a) no.push('pulsante coperto'); }
        if (f) { const m = r(document.querySelector('.gr-pedina.di-turno rect')); if (m.top < alto - 1 || m.bottom > innerHeight + 1) no.push('mezzo fuori dallo schermo'); }
        return no;
      }, mobile);
      ok(!no.length, w + '×' + h + ', ' + nome + ': ' + no.join(', '));
      if (process.env.FOTO) await q.screenshot({ path: process.env.FOTO + '/' + w + 'x' + h + '-' + nome.replace(/[^a-z0-9]+/gi, '-') + '.png' });
    };
    for (const [da, n] of [[31, 6], [33, 6]]) {
      await q.evaluate((m) => window.__porta(m, 1), da);
      await q.evaluate((v) => { window.__veloce = false; window.__dado = v; document.getElementById('azione').click(); }, n);
      await q.waitForFunction(() => window.__strada.includes(36), null, { polling: 10, timeout: 15000 });
      await guarda('dalla ' + da + ' con ' + n + ' sulla 36', true);
      await fermo(q); await q.waitForTimeout(350);
      await guarda('dalla ' + da + ' con ' + n + ' arrivo', true);
    }
    ok(!q.errori.length, w + '×' + h + ': nessun errore ' + q.errori.join(' | '));
    await q.context().close();
  }));
  await b.close();
  console.log(falliti ? falliti + ' controlli falliti su ' + fatti : 'Arrivo esatto alla 36: ' + fatti + ' controlli superati');
  process.exit(falliti ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
