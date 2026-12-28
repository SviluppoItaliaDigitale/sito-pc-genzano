// Prova della «Città dell'emergenza»: la pagina parte senza errori, ogni luogo si apre con testi, fonti e voce,
// la partita da soli e quella a squadre arrivano alla fine, i comandi misurano almeno 44 px e, senza 3D, restano le indicazioni scritte.
// Uso: servire static/ (python3 -m http.server 8882 -d static) e lanciare node static/giochi/citta-dell-emergenza/prove/prova-citta.cjs
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const URL = (process.argv[2] || 'http://127.0.0.1:8882') + '/giochi/citta-dell-emergenza/';
let falliti = 0; const ok = (c, m) => { if (!c) { console.log('NO  ' + m); falliti++; } };
const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
(async () => {
  const b = await chromium.launch({ args: GL });
  for (const [w, h] of [[1024, 768], [375, 740]]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await c.newPage(), errori = [];
    p.setDefaultTimeout(120000);
    p.on('pageerror', (e) => errori.push(e.message)); p.on('response', (r) => { if (r.status() > 399) errori.push(r.status() + ' ' + r.url()); });
    p.on('request', (r) => { if (!r.url().startsWith(new (require('url').URL)(URL).origin) && !r.url().startsWith('blob:') && !r.url().startsWith('data:')) errori.push('servizio esterno: ' + r.url()); });
    await p.addInitScript('self.__prova=1'); // ferma il ciclo di disegno: la prova dura poco anche senza scheda grafica
    await p.goto(URL); await p.waitForFunction('window.cittaPronta');
    const n = w + ' px: ';
    const luoghi = await p.evaluate(() => { const r = []; for (const q of document.querySelectorAll('#gruppi button')) { q.click(); const t = (i) => document.getElementById(i); r.push([t('tit').textContent, t('si').children.length, t('no').children.length, t('casi').children.length, t('fonti').children.length, location.hash.slice(1)]); } return r; });
    ok(luoghi.length === 24, n + 'luoghi ' + luoghi.length);
    for (const l of luoghi) { ok(l.slice(1, 5).every((x) => x > 0), n + 'scheda incompleta: ' + l); ok(fs.existsSync(path.join(__dirname, '..', 'voci', l[5] + '.mp3')), 'manca la voce ' + l[5]); }
    await p.evaluate(() => document.getElementById('chiudi').click());
    for (const modo of ['gSolo', 'gSquadre']) {
      await p.evaluate(() => document.getElementById('bGioca').click());
      const fine = await p.evaluate((m) => { document.getElementById(m).click(); for (let i = 0; i < 80; i++) { const a = document.getElementById('gAvanti'); if (a) { a.click(); continue; } if (document.getElementById('gAncora')) return document.getElementById('gCorpo').textContent; const r = document.querySelector('#gCorpo .risp button:not(:disabled)'); if (!r) return ''; r.click(); } return ''; }, modo);
      ok(fine.length > 5, n + 'partita non finita: ' + modo);
      await p.evaluate(() => document.getElementById('gFine').click());
    }
    const piccoli = await p.evaluate(() => [...document.querySelectorAll('button')].filter((e) => e.offsetParent !== null || getComputedStyle(e).position === 'fixed').map((e) => [e.id || e.textContent, e.getBoundingClientRect()]).filter((x) => x[1].width && (x[1].width < 43.5 || x[1].height < 43.5)).map((x) => x[0] + ' ' + Math.round(x[1].width) + '×' + Math.round(x[1].height)));
    ok(!piccoli.length, n + 'comandi piccoli: ' + piccoli.join(', '));
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), n + 'pagina più larga dello schermo');
    ok(!errori.length, n + errori.join(' | ')); await c.close();
  }
  await b.close();
  // senza WebGL e senza JavaScript restano le indicazioni scritte
  const s = await chromium.launch({ args: ['--disable-gpu', '--disable-3d-apis'] });
  for (const js of [true, false]) {
    const c = await s.newContext({ javaScriptEnabled: js, viewport: { width: 1024, height: 768 } }), p = await c.newPage(); await p.goto(URL); await p.waitForTimeout(2500);
    ok(await p.locator('#dett').isVisible(), 'versione testuale non visibile, JavaScript ' + js);
    if (js) ok(await p.locator('#tutto h3').first().isVisible(), 'versione testuale chiusa senza 3D'); await c.close();
  }
  await s.close();
  console.log(falliti ? falliti + ' problemi' : 'Città dell\'emergenza: tutto a posto'); process.exit(falliti ? 1 : 0);
})();
