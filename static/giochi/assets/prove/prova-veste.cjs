// Prova della veste grafica comune dei giochi (veste.css): per ogni pagina con la copertina controlla che l'illustrazione
// esista, che dentro la copertina non finiscano elementi inseriti da altri script (riquadro LIM, «Consigli per giocare»),
// che a 1280, 640 (zoom 200%) e 360 px titolo e pulsante restino dentro la copertina senza scorrimento orizzontale in main,
// che ci sia un solo h1 e che il pulsante di avvio, dove c'è, faccia partire il gioco. Nata dai difetti trovati il 17/12/2026.
// Uso: servire static/ (python3 -m http.server 8882 --bind 127.0.0.1) e lanciare: node static/giochi/assets/prove/prova-veste.cjs

const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const RADICE = path.join(__dirname, '..', '..'), BASE = process.argv[2] || 'http://127.0.0.1:8882/giochi/';
const giochi = [];
for (const d of ['', 'infanzia/', 'primaria/', 'ragazzi/']) {
  for (const g of fs.readdirSync(path.join(RADICE, d))) {
    const f = path.join(RADICE, d, g, 'index.html');
    if (fs.existsSync(f) && fs.readFileSync(f, 'utf8').includes('class="vg-copertina')) giochi.push(d + g);
  }
}
let falliti = 0; const ok = (c, m) => { if (!c) { console.log('NO  ' + m); falliti++; } };
(async () => {
  const b = await chromium.launch();
  const coda = [...giochi], totale = giochi.length;
  await Promise.all([1, 2, 3, 4].map(async () => { while (coda.length) {
    const g = coda.shift();
    ok(fs.existsSync(path.join(RADICE, g, 'img', 'copertina.jpg')), g + ': manca img/copertina.jpg');
    ok(fs.existsSync(path.join(RADICE, g, 'img', 'scheda.jpg')), g + ': manca img/scheda.jpg (640x360, per gli indici e l\'Arena)');
    ok(/ambiente\.css/.test(fs.readFileSync(path.join(RADICE, g, 'index.html'), 'utf8')) && /ambiente\.js/.test(fs.readFileSync(path.join(RADICE, g, 'index.html'), 'utf8')), g + ': mancano ambiente.css e ambiente.js');
    ok(!/Immagin[ei] illustrativ|Sfondo illustrativo/i.test(fs.readFileSync(path.join(RADICE, g, 'index.html'), 'utf8')), g + ': dicitura sull\'origine dell\'immagine da togliere');
    for (const w of [1280, 640, 360]) {
      const p = await b.newPage({ viewport: { width: w, height: 800 }, reducedMotion: w === 640 ? 'reduce' : 'no-preference' }); const errori = [];
      p.on('pageerror', (e) => errori.push(e.message));
      await p.goto(BASE + g + '/'); await p.waitForTimeout(1000);
      const r = await p.evaluate(() => {
        const c = document.querySelector('.vg-copertina'), f = c.querySelector('.vg-cop-fascia'), bt = f.querySelector('.vg-cop-btn');
        const cr = c.getBoundingClientRect();
        const dentro = (e) => { const x = e.getBoundingClientRect(); return x.left >= cr.left - 1 && x.right <= cr.right + 1; };
        return {
          figliCop: [...c.children].every((e) => e.matches('img.vg-cop-img, p.vg-didascalia, div.vg-cop-fascia')),
          figliFascia: [...f.children].every((e) => e.matches('.vg-cop-titolo, .vg-cop-sotto, .vg-cop-btn')),
          larga: cr.left <= 1 && cr.right >= innerWidth - 1 && (function () { let e = c.parentElement; while (e && e !== document.body) { if (getComputedStyle(e).overflowX !== 'visible') return false; e = e.parentElement; } return true; })(),
          aderente: (function () { const q = [document.querySelector('.app-page-hero'), document.querySelector('.inf-main > nav'), document.getElementById('gioco-barra')].filter((e) => e && e.offsetHeight)[0]; return Math.abs(cr.top - q.getBoundingClientRect().bottom) <= 1.5; })(),
          sotto: cr.height > 150 && cr.top >= document.getElementById('gioco-barra').getBoundingClientRect().bottom - 2,
          lim: !!document.querySelector('main .lim-pronto'),
          backLeggibile: [...document.querySelectorAll('.inf-back')].every((e) => { const c = getComputedStyle(e); return c.color !== c.backgroundColor; }),
          h1: document.querySelectorAll('h1').length,
          img: c.querySelector('img.vg-cop-img').naturalWidth > 0,
          titoloDentro: dentro(f.querySelector('.vg-cop-titolo')) && f.querySelector('.vg-cop-titolo').getBoundingClientRect().width > 150,
          btnDentro: !bt || dentro(bt),
          over: [...document.querySelectorAll('main .vg-copertina, main .vg-copertina *:not(img)')].some((e) => e.getBoundingClientRect().right > innerWidth + 1),
          btn: bt ? bt.id : null,
          idFascia: [...f.querySelectorAll('[id]')].filter((e) => e !== bt).map((e) => e.id),
          idDoppi: [...new Set([...document.querySelectorAll('[id]')].map((e) => e.id).filter((id, i, a) => a.indexOf(id) !== i))],
        };
      });
      const n = g + ' a ' + w + ' px: ';
      ok(r.figliCop && r.figliFascia, n + 'elementi estranei dentro la copertina');
      ok(!r.idFascia.length, n + 'elementi con id nella fascia (testi del gioco copiati?): ' + r.idFascia.join(', '));
      ok(!r.idDoppi.length, n + 'id duplicati nella pagina: ' + r.idDoppi.join(', '));
      ok(r.h1 === 1, n + 'h1 presenti: ' + r.h1);
      ok(r.sotto, n + 'copertina nascosta sotto la barra');
      ok(r.larga, n + 'copertina non a tutta larghezza');
      ok(r.aderente, n + 'spazio fra la copertina e ciò che sta sopra');
      ok(r.backLeggibile, n + '«Altri giochi» dello stesso colore del suo sfondo');
      ok(r.lim, n + 'manca il riquadro LIM');
      ok(r.img, n + 'illustrazione non caricata');
      ok(r.titoloDentro && r.btnDentro && !r.over, n + 'titolo o pulsante fuori dalla copertina o troppo stretti');
      if (r.btn && w === 1280) {
        await p.click('#' + r.btn); await p.waitForTimeout(600);
        ok(await p.evaluate(() => document.querySelector('.vg-copertina').offsetParent === null), n + 'il pulsante non avvia il gioco');
      }
      ok(!errori.length, n + 'errori: ' + errori.join(' | '));
      await p.close();
    }
  } }));
  for (const ind of ['infanzia/', 'primaria/', 'ragazzi/', '']) {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); await p.goto(BASE + ind); await p.waitForTimeout(1000);
    const q = await p.evaluate(() => { document.querySelectorAll('.amb-scheda-img img, .arena-card-img img').forEach((i) => { i.loading = 'eager'; }); return new Promise((r) => setTimeout(() => { const l = [...document.querySelectorAll('.amb-scheda-img img, .arena-card-img img')]; r([l.length, l.filter((i) => !i.naturalWidth || i.getBoundingClientRect().width < 100).length]); }, 1500)); });
    ok(q[0] >= 10 && q[1] === 0, 'indice /' + ind + ': illustrazioni ' + q[0] + ', mancanti o invisibili ' + q[1]); await p.close();
  }
  await b.close();
  console.log(falliti ? 'Veste dei giochi: ' + falliti + ' problemi su ' + totale + ' giochi' : 'Veste dei giochi: tutto a posto (' + totale + ' giochi)');
  process.exit(falliti ? 1 : 0);
})();
