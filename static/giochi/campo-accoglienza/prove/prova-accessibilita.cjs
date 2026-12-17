// Prova di accessibilità del campo con Playwright: scelte iniziali da tastiera, griglia usabile con Tab e Spazio, Tab che resta nel dialogo, focus mai perso, una sola regione di annuncio, nessun errore in console.
// Uso: servire static/ (python3 -m http.server 8882 --bind 127.0.0.1) e lanciare: node prove/prova-accessibilita.cjs [indirizzo della pagina]

const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const URL = (process.argv[2] || 'http://127.0.0.1:8882/giochi/campo-accoglienza/index.html') + '?senzawebgl';
let falliti = 0; const ok = (c, m) => { console.log((c ? 'OK  ' : 'NO  ') + m); if (!c) falliti++; };
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage();
  const errori = []; page.on('pageerror', e => errori.push(e.message)); page.on('console', m => { if (m.type() === 'error') errori.push(m.text()); });
  await page.goto(URL); await page.waitForSelector('#gioco[data-pronto="1"]');
  ok(await page.evaluate(() => document.querySelector('.mc-pannello .mc-btn-primario').disabled), '«Parti» resta fermo finché mancano area, mezzo e protezioni');
  // le scelte si fanno da tastiera: focus sul primo pulsante di ogni gruppo e Spazio
  for (const nome of ['ca-area', 'ca-mezzo', 'ca-dpi']) {
    await page.evaluate((n) => { const P = window.motoreCastelli.dati.missione.campo, buona = P.aree.find((a) => a.mqPersona >= 20 && !a.difetti.some((d) => ['pendio', 'torrente', 'scarpata', 'impianto', 'lontana'].includes(d))); const r = n === 'ca-area' ? document.getElementById('ca-a-' + buona.id) : n === 'ca-mezzo' ? document.getElementById('ca-z-doblo-m05') : document.getElementById('ca-dpi-ok'); r.focus(); }, nome);
    await page.keyboard.press('Space');
  }
  ok(await page.evaluate(() => !document.querySelector('.mc-pannello .mc-btn-primario').disabled), 'scelte fatte con Spazio: «Parti» si attiva');
  await page.evaluate(() => document.querySelector('.mc-pannello .mc-btn-primario').focus()); await page.keyboard.press('Space'); await page.waitForTimeout(1200);
  ok(await page.evaluate(() => document.activeElement !== document.body), 'dopo «Parti» il focus non è perso');
  await page.evaluate(() => { const s = window.motoreCastelli.sim, o = s.obiettivi[0]; s.v.x = o.punto.x; s.v.z = o.punto.z; s.v.vel = 0; s.azione(); });
  await page.waitForSelector('.ca-griglia', { timeout: 5000 }).catch(() => {});
  ok(await page.evaluate(() => !!document.querySelector('.mc-pannello .ca-griglia')), 'griglia del campo aperta nel dialogo');
  ok(await page.evaluate(() => [...document.querySelectorAll('.ca-cella')].every((c) => c.tagName === 'BUTTON' && c.getAttribute('aria-label'))), 'ogni casella è un pulsante con il suo nome');
  ok(await page.evaluate(() => [...document.querySelectorAll('.ca-parte')].every((c) => c.tagName === 'BUTTON' && /\w{4,}/.test(c.getAttribute('aria-label') || ''))), 'ogni parte del campo ha il nome per esteso');
  let fuori = 0; for (let i = 0; i < 25; i++) { await page.keyboard.press('Tab'); if (!(await page.evaluate(() => !!document.activeElement.closest('.mc-pannello')))) fuori++; }
  ok(fuori === 0, 'Tab resta nel dialogo (uscite: ' + fuori + ')');
  // posa una parte da tastiera: Spazio sulla parte, poi Spazio su una casella libera
  const prima = await page.evaluate(() => [...document.querySelectorAll('.ca-cella')].filter((c) => /togliere/.test(c.getAttribute('aria-label'))).length);
  await page.evaluate(() => document.querySelector('.ca-parte').focus()); await page.keyboard.press('Space');
  await page.evaluate(() => { const c = [...document.querySelectorAll('.ca-cella')].find((x) => !x.disabled && !/ingresso/i.test(x.getAttribute('aria-label'))); c.focus(); }); await page.keyboard.press('Space'); await page.waitForTimeout(150);
  const dopo = await page.evaluate(() => [...document.querySelectorAll('.ca-cella')].filter((c) => /togliere/.test(c.getAttribute('aria-label'))).length);
  ok(dopo === prima + 1, 'una parte si posa con la tastiera (' + prima + ' → ' + dopo + ')');
  ok(await page.evaluate(() => document.activeElement !== document.body), 'dopo la posa il focus non è perso: ' + await page.evaluate(() => document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.slice(0, 30)));
  await page.keyboard.press('KeyH'); await page.waitForTimeout(100);
  ok(await page.evaluate(() => !window.motoreCastelli.sim.v.sirena), 'H non agisce con il dialogo aperto');
  const live = await page.evaluate(() => [...document.querySelectorAll('[aria-live]:not([aria-live=off]),[role=status]')].map(e => e.className + ':' + getComputedStyle(e).display));
  ok(live.length === 1 && !/none/.test(live[0]), 'una sola regione di annuncio, sempre presente: ' + live.join(', '));
  ok(errori.length === 0, 'nessun errore in console ' + errori.join(' | '));
  await b.close(); console.log(falliti ? 'ESITO: ' + falliti + ' da rivedere' : 'ESITO: tutto a posto'); process.exit(falliti ? 1 : 0);
})();
