// Prova della ricerca dei giochi (/giochi/) e del campo della ricerca generale («Cerca nel sito»).
// 1) Parole, senza browser: ricerche di tutti i giorni, errori di scrittura, ogni gioco trovabile per nome.
//    node static/giochi/arena/prove/prova-ricerca.cjs --solo-parole      (gira in validate-pr.yml)
// 2) Nel browser: 320, 375, 768, 1280 e 3840 px, tocco e tastiera, filtri combinati, indirizzo, nessun gioco perso, nessuno scorrimento di lato.
//    Serve il sito costruito (hugo --baseURL http://127.0.0.1:8893/) e servito:
//    PLAYWRIGHT=/percorso/playwright node static/giochi/arena/prove/prova-ricerca.cjs http://127.0.0.1:8893 [cartella per le schermate]
const fs = require('fs'), path = require('path'), vm = require('vm');
const QUI = path.join(__dirname, '..');
let falliti = 0, fatti = 0;
const ok = (c, m) => { fatti++; if (!c) { console.log('NO  ' + m); falliti++; } };

const c = { window: {} }; vm.createContext(c);
for (const f of ['giochi', 'ricerca']) vm.runInContext(fs.readFileSync(path.join(QUI, f + '.js'), 'utf8'), c);
const ELENCO = c.window.GIOCHI_ELENCO, R = c.window.GiochiRicerca.crea(ELENCO), TOT = ELENCO.giochi.length;
const ids = (q) => R.cerca(q).giochi.map((g) => g.id);

// [ricerca, giochi che devono esserci, quanti al massimo fra i primi (0 = ovunque)]
const PAROLE = [
  ['scossa', ['rifugio-tina', 'fuga-dal-terremoto', 'abili-casa-che-trema'], 0], ['TERREMOTI', ['fuga-dal-terremoto', 'campo-accoglienza'], 3],
  ['ambulanza', ['mezzo-giusto', 'chiamata-112', 'triage-start'], 0], ['telefono', ['chiamata-112', 'numero-emergenza', 'abili-chiama-112'], 0],
  ['112', ['numero-emergenza', 'chiamata-112', 'abili-chiama-112'], 3], ['fuoco', ['brigata-anti-incendio', 'labirinto-evacuazione'], 0],
  ['incendi', ['brigata-anti-incendio', 'abili-acqua-o-fuoco'], 0], ['zaini', ['vesti-tina', 'zaino-emergenza', 'abili-zaino-facile'], 3],
  ['kit', ['vesti-tina', 'zaino-emergenza'], 0], ['pompieri', ['mezzo-giusto'], 1], ['pompiere', ['mezzo-giusto'], 1], ['puzzle', ['puzzle-scenari', 'puzzle-emergenze'], 2],
  ['memory', ['memory-facile', 'memory-primaria'], 2], ['gioco dell\'oca', ['giro-dell-emergenza'], 1], ['città', ['citta-dell-emergenza'], 1],
  ['citta', ['citta-dell-emergenza'], 1], ['fake news', ['vero-o-bufala'], 1], ['neve', ['cielo-oggi'], 1], ['cane', ['abili-animale-e-io'], 1],
  ['paura', ['abili-mie-emozioni'], 0], ['quiz', ['quiz-primaria', 'quizpc', 'quiz-preparazione'], 3], ['112 elementari', ['chiamata-112'], 1],
  ['guidare', ['pronto-intervento'], 1], ['triage start', ['triage-start'], 1], ['teremoto', ['fuga-dal-terremoto'], 3], ['ambulnza', ['mezzo-giusto'], 0], ['dell’emergenza', ['citta-dell-emergenza'], 0],
];
for (const [q, attesi, primi] of PAROLE) { const t = ids(q), dove = primi ? t.slice(0, primi) : t; for (const a of attesi) ok(dove.includes(a), `«${q}» non trova ${a}${primi ? ' fra i primi ' + primi : ''}: ${t.slice(0, 5)}`); }
for (const g of ELENCO.giochi) ok(ids(g.nome).slice(0, 2).includes(g.id), `«${g.nome}» scritto per intero non è fra i primi due`);
ok(ids('').length === TOT, 'senza parole non ci sono tutti'); ok(ids('giochi per').length === TOT, '«giochi per» toglie qualcosa');
// Collaudo del 01/01/2027: parole di tutti i giorni che non trovavano niente, o troppo poco
for (const q of ['giochi educativi', 'giochi didattici', 'giochi online gratis']) ok(ids(q).length === TOT, `«${q}» non propone tutti i giochi`);
for (const [a, b] of [['bambini 12 anni', '12 anni'], ['ragazzo di 12 anni', '12 anni'], ['bimbi', 'bambini'], ['droni', 'drone'], ['scuola media', 'medie']]) ok(ids(a).length > 1 && ids(a).length === ids(b).length, `«${a}» ${ids(a).length} giochi, «${b}» ${ids(b).length}`);
ok(ids('droni').includes('citta-dell-emergenza') && ids('droni').length < 6, '«droni»: ' + ids('droni'));
for (const q of ['pronto soccorso', 'primo soccorso']) ok(ids(q).length >= 8 && R.cerca(q).giochi.every((g) => g.temi.includes('soccorso') || /soccorso/i.test(g.nome + g.parole + g.testo)), `«${q}»: ` + ids(q));
ok(ids('primo soccorso')[0] === 'abili-cassetta-soccorso', '«primo soccorso» non comincia dalla cassetta');
ok(ids('xyzzy').length === 0, '«xyzzy» trova qualcosa'); ok(R.cerca('teremoto').corretta === 'terremoto', 'errore di scrittura non spiegato');
ok(R.cerca('5 anni').giochi.every((g) => g.anni[0] <= 5), '«5 anni» propone giochi per grandi');
for (const [chiave, campo] of [['eta', 'eta'], ['tipi', 'tipo'], ['temi', 'tema']]) for (const v of ELENCO[chiave]) ok(ELENCO.giochi.some((g) => R.passa(g, { [campo]: v[0] })), `filtro «${v[1]}» vuoto`);

const fine = () => { console.log(falliti ? `❌ ${falliti} problemi su ${fatti} verifiche` : `✅ ${fatti} verifiche riuscite, ${TOT} giochi e attività`); process.exit(falliti ? 1 : 0); };
if (process.argv.includes('--solo-parole')) fine();

const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8893', FOTO = process.argv[3];
const visibili = (p) => p.$$eval('#arena-trovati a', (a) => a.filter((x) => x.offsetHeight).map((x) => x.dataset.gid));
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[320, 568], [375, 667], [768, 1024], [1280, 800], [3840, 2160]]) {
    const tocco = w < 1000, x = await b.newContext({ viewport: { width: w, height: h }, hasTouch: tocco, isMobile: w < 700, reducedMotion: w === 768 ? 'reduce' : 'no-preference' });
    const p = await x.newPage(), n = w + ' px: ', errori = [];
    p.on('pageerror', (e) => errori.push(e.message));
    await p.route((u) => !u.href.startsWith(BASE), (r) => r.abort());
    const premi = (s) => tocco ? p.tap(s) : p.click(s), largo = async (m) => ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), n + 'scorrimento di lato ' + m);
    await p.goto(BASE + '/giochi/'); await p.waitForTimeout(900);
    const campo = await p.evaluate(() => { const r = document.querySelector('#arena-campo').getBoundingClientRect(), nav = document.querySelector('.bottom-nav'), f = nav && nav.offsetHeight ? nav.getBoundingClientRect().top : innerHeight; const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { giu: r.bottom, f, h: r.height, libero: e && e.id === 'arena-campo' }; });
    ok(campo.giu < campo.f && campo.libero && campo.h >= 44, n + 'campo non subito visibile: ' + JSON.stringify(campo));
    await largo('iniziale');
    ok(await p.evaluate(() => !/\d/.test(document.querySelector('#arena-conta').textContent + document.querySelector('#arena-tipo').textContent)), n + 'conteggio dell’inventario nella pagina iniziale (AGENTS.md § 5.5)');
    const tutti = await p.$$eval('#arena-griglia a', (a) => a.map((e) => e.dataset.gid));
    ok(tutti.length === TOT && new Set(tutti).size === TOT, n + `griglia con ${tutti.length} giochi su ${TOT}`);
    if (FOTO) await p.screenshot({ path: path.join(FOTO, `giochi-${w}.png`) });
    // Ricerca mentre si scrive
    await premi('#arena-campo');
    ok(await p.evaluate(() => document.activeElement.id === 'arena-campo'), n + 'il tocco non mette il fuoco nel campo');
    await p.keyboard.type('Scossa'); await p.waitForTimeout(500);
    let v = await visibili(p);
    ok(v.length && v.join() === ids('scossa').join(), n + 'i risultati di «Scossa» non sono quelli attesi');
    ok(new RegExp('^' + v.length + ' giochi trovati').test(await p.textContent('#arena-conta')), n + 'numero annunciato sbagliato');
    ok(await p.$eval('#arena-conta', (e) => e.getAttribute('role') === 'status'), n + 'numero non annunciato');
    ok(/\?cerca=Scossa$/.test(p.url()), n + 'parole non nell\'indirizzo: ' + p.url());
    ok(await p.evaluate(() => document.activeElement.id === 'arena-campo'), n + 'scrivendo si perde il fuoco');
    ok(await p.evaluate(() => { const r = document.querySelector('#arena-trovati a').getBoundingClientRect(); return r.top < innerHeight - 40; }), n + 'primo risultato fuori dalla prima schermata');
    await largo('con i risultati');
    if (FOTO) await p.screenshot({ path: path.join(FOTO, `giochi-ricerca-${w}.png`) });
    // Filtri combinati
    if (w < 768) { ok(!(await p.isVisible('#arena-tipo')), n + 'filtri già aperti'); await premi('#arena-apri-filtri'); ok(await p.getAttribute('#arena-apri-filtri', 'aria-expanded') === 'true', n + 'pulsante Filtri senza stato'); }
    await premi('[data-eta="primaria"]'); await p.selectOption('#arena-tipo', 'parole');
    v = await visibili(p);
    ok(v.join() === R.cerca('scossa').giochi.filter((g) => R.passa(g, { eta: 'primaria', tipo: 'parole' })).map((g) => g.id).join() && v.length > 0, n + 'filtri combinati sbagliati: ' + v);
    ok(/eta=primaria&tipo=parole/.test(p.url()), n + 'filtri non nell\'indirizzo');
    await largo('con i filtri');
    const piccoli = await p.$$eval('#arena-cerca button, #arena-cerca input, #arena-cerca select, #arena-avviso button', (a) => a.filter((e) => e.offsetHeight && (e.offsetHeight < 44 || e.offsetWidth < 44)).map((e) => e.id || e.textContent));
    ok(!piccoli.length, n + 'comandi sotto 44 px: ' + piccoli);
    const link = p.url();
    await premi('#arena-azzera'); ok((await visibili(p)).length === ids('scossa').length, n + '«Azzera filtri» non azzera');
    await premi('#arena-cancella');
    ok(await p.isVisible('#arena-griglia') && !(await p.isVisible('#arena-risultati')) && !/\?/.test(p.url()) && await p.evaluate(() => document.activeElement.id === 'arena-campo'), n + 'cancellare non riporta all\'inizio');
    // Un link già filtrato, poi niente risultati
    await p.goto(link); await p.waitForTimeout(600);
    ok((await visibili(p)).join() === v.join() && await p.inputValue('#arena-campo') === 'Scossa' && await p.isVisible('#arena-tipo'), n + 'il link filtrato non si apre filtrato');
    await p.goto(BASE + '/giochi/?cerca=oca&eta=infanzia'); await p.waitForTimeout(500);
    ok(/Prova a toglierli/.test(await p.textContent('#arena-avviso')), n + 'nessun consiglio con i filtri vuoti'); await premi('.arena-proposta'); ok((await visibili(p))[0] === 'giro-dell-emergenza', n + '«Togli i filtri» non funziona');
    await p.goto(BASE + '/giochi/?cerca=xyzzy%3Cimg%3E&eta=boh'); await p.waitForTimeout(500);
    ok(/Nessun gioco trovato/.test(await p.textContent('#arena-conta')) && (await p.$$('.arena-proposta')).length === 5 && !(await p.$('#arena-avviso img')), n + 'messaggio senza risultati');
    await largo('senza risultati');
    await p.goto(BASE + '/giochi/?cerca=teremoto'); await p.waitForTimeout(500); ok(/per «terremoto»/.test(await p.textContent('#arena-avviso')), n + 'correzione non detta');
    // Tastiera: Invio porta ai risultati, Tab al primo gioco
    await p.focus('#arena-campo'); await p.keyboard.press('Enter'); await p.keyboard.press('Tab');
    ok(await p.evaluate(() => !!document.activeElement.closest('#arena-trovati')), n + 'da Invio e Tab non si arriva al primo gioco');
    // «Continua» e badge restano
    await p.goto(BASE + '/giochi/'); await p.evaluate(() => { localStorage.setItem('pcgenzano.giochi.ultimo', 'quiz-primaria'); localStorage.setItem('pcgenzano.giochi.v1.quiz-primaria', '{"punteggio":9,"max":10,"percentuale":90}'); });
    await p.reload(); await p.waitForTimeout(500);
    ok(await p.isVisible('#arena-continua a[data-gid="quiz-primaria"]') && /Hai 1 badge/.test(await p.textContent('#arena-riepilogo')) && /Badge · 90%/.test(await p.textContent('#arena-griglia a[data-gid="quiz-primaria"]')), n + '«Continua» o badge persi');
    await p.click('[data-skin="classica"]'); ok(!(await p.evaluate(() => document.body.classList.contains('arena-skin-on'))), n + 'stile Classica fermo');
    ok(!errori.length, n + 'errori: ' + errori.join(' | '));
    // Ricerca generale: il fuoco arriva nel tocco, anche se Pagefind è lento, e ciò che si scrive intanto non si perde
    await p.route('**/pagefind-ui.js', async (r) => { await new Promise((f) => setTimeout(f, 1200)); await r.continue(); });
    await p.goto(BASE + '/'); await p.waitForTimeout(500);
    ok(await p.isVisible('#cerca-giochi-home'), n + 'in home manca la ricerca dei giochi'); await largo('in home');
    await p.evaluate(() => { window.scrollTo(0, 0); document.querySelector('[data-ricerca-trigger]').addEventListener('click', () => { window.subito = document.activeElement.id; }); });
    await premi('[data-ricerca-trigger]');
    ok(await p.evaluate(() => window.subito) === 'pcg-ricerca-campo', n + 'nella ricerca generale il fuoco non arriva dentro il tocco');
    await p.keyboard.type('puzzle'); await p.waitForTimeout(3200);
    const g = await p.evaluate(() => ({ campo: document.activeElement.id, r: [...document.querySelectorAll('#pcg-ricerca-ui .pagefind-ui__result-link')].map((a) => a.getAttribute('href')), s: [...document.querySelectorAll('.ricerca-servizio-lista a')].map((a) => a.getAttribute('href')), visti: [...document.querySelectorAll('#pcg-ricerca-dialog input:not([type=checkbox])')].filter((e) => e.offsetHeight).length }));
    ok(g.campo === 'pcg-ricerca-campo' && g.visti === 1, n + 'caricato Pagefind il fuoco si sposta o i campi sono due: ' + JSON.stringify(g));
    ok(g.r.some((u) => /puzzle-emergenze/.test(u)), n + 'la ricerca generale non trova il puzzle: ' + g.r);
    ok(g.s.some((u) => /\/giochi\/$/.test(u)), n + 'manca la scorciatoia ai giochi');
    if (FOTO) await p.screenshot({ path: path.join(FOTO, `cerca-${w}.png`) });
    await premi('#pcg-ricerca-pulisci'); await p.waitForTimeout(500);
    ok(!(await p.$('#pcg-ricerca-ui .pagefind-ui__result')), n + '«Pulisci» lascia i risultati');
    await p.keyboard.press('Escape'); ok(!(await p.evaluate(() => document.querySelector('#pcg-ricerca-dialog').open)), n + 'Esc non chiude');
    await p.fill('#cerca-giochi-home', 'scossa'); await p.press('#cerca-giochi-home', 'Enter'); await p.waitForURL(/\/giochi\/\?cerca=scossa/, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(500);
    ok((await visibili(p)).length === ids('scossa').length, n + 'dalla home non si arriva ai giochi filtrati');
    await p.goto(BASE + '/catalogo-giochi/'); ok(await p.isVisible('#cerca-giochi-pagina') && !!(await p.$('main a[href$="/giochi/"]')), n + 'catalogo senza collegamento alla ricerca'); await largo('nel catalogo');
    if (FOTO) await p.screenshot({ path: path.join(FOTO, `catalogo-${w}.png`) });
    await x.close();
  }
  await b.close();
  fine();
})();
