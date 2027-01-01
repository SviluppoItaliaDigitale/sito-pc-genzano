// Prova del gioco «Il giro dell'emergenza». Gioca partite intere da 1 a 4 giocatori con il dado comandato e un caso ripetibile,
// e a ogni mossa confronta caselle, turni, carte e risposte con le regole ricalcolate qui da dati.js. Controlla anche: tutte e 24
// le carte, la guida (in ogni fase una sola azione attiva, con il testo che corrisponde allo stato vero), mazzo finito, arrivo esatto alla 36, doppio tocco, Invio tenuto premuto, scheda nascosta, partita ricominciata a metà, tastiera, annunci,
// movimento ridotto, i pulsanti fissi del sito che non coprono niente, zoom e impaginazione da 360 a 3840 px. Dura circa due minuti.
// Uso: servire i file come online (tema e, sopra, static/: vedi validate-pr.yml, mezzi-simulatori) e lanciare: node static/giochi/primaria/giro-dell-emergenza/prove/prova-giro.cjs [indirizzo]
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const URL_GIOCO = process.argv[2] || 'http://127.0.0.1:8882/giochi/primaria/giro-dell-emergenza/';
const LOCALE = new URL(URL_GIOCO).host;
let falliti = 0, fatti = 0;
const ok = (c, m) => { fatti++; if (!c) { falliti++; console.log('NO  ' + m); } };

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});

  async function apri(opz) {
    const c = await b.newContext(Object.assign({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' }, opz));
    // Solo il server locale: la prova non dipende dal sito pubblicato né dalle statistiche.
    // Gli indirizzi completi del sito (barra di accessibilità, loghi) si leggono dagli stessi file, in locale; il resto non esce.
    await c.route('**/*', (r) => {
      const u = new URL(r.request().url());
      if (u.host === LOCALE) return r.continue();
      if (u.host !== 'www.protezionecivilegenzano.it') return r.abort();
      return r.fetch({ url: new URL(u.pathname, URL_GIOCO).href }).then((x) => r.fulfill({ response: x, headers: Object.assign({}, x.headers(), { 'access-control-allow-origin': '*' }) })).catch(() => r.abort().catch(() => 0));
    });
    await c.addInitScript(() => {
      let seme = 20270101;
      const vero = crypto.getRandomValues.bind(crypto);
      crypto.getRandomValues = (a) => {
        if (!(a instanceof Uint32Array) || a.length !== 1) return vero(a);
        if (window.__dado) { a[0] = window.__dado - 1; window.__dado = 0; return a; }
        seme = (Math.imul(seme, 1664525) + 1013904223) >>> 0; a[0] = seme; return a;
      };
      // Il gioco ignora i tocchi arrivati entro mezzo secondo dal cambio di fase: la prova sposta avanti l'orologio.
      const ora = Date.now.bind(Date);
      window.__avanti = 0; Date.now = () => ora() + window.__avanti;
      // A ogni cambio di fase conta i pulsanti attivi nella guida: 1, oppure 3 risposte, oppure 0 mentre dado e mezzo si muovono.
      window.__guida = []; window.__fasi = {};
      document.addEventListener('DOMContentLoaded', () => {
        const g = document.getElementById('game');
        new MutationObserver(() => {
          const f = g.getAttribute('data-fase'), a = [...document.querySelectorAll('#guida button')].filter((b) => !b.closest('[hidden]') && b.getAttribute('aria-disabled') !== 'true' && !b.disabled);
          window.__fasi[f] = 1;
          if (f === 'fine') return;
          const bene = f === 'moto' ? !a.length && document.getElementById('azione').textContent === 'Attendi…' : f === 'carta' ? a.length === 3 && a.every((b) => b.className === 'gr-risposta') : a.length === 1 && a[0].id === 'azione';
          if (!bene) window.__guida.push(f + ': ' + (a.map((b) => b.textContent).join(' + ') || 'nessuna azione'));
        }).observe(g, { attributes: true, attributeFilter: ['data-fase'] });
      });
      window.__annunci = [];
      document.addEventListener('DOMContentLoaded', () => {
        const s = document.getElementById('annuncio');
        new MutationObserver(() => { if (s.textContent) window.__annunci.push(s.textContent); }).observe(s, { childList: true, characterData: true, subtree: true });
      });
    });
    const p = await c.newPage();
    p.errori = [];
    p.on('pageerror', (e) => p.errori.push('errore: ' + e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|sprites\.svg/.test(m.text())) p.errori.push('console: ' + m.text()); });
    p.on('response', (r) => { if (r.status() >= 400 && r.url().includes('giro-dell-emergenza')) p.errori.push(r.status() + ' ' + r.url()); });
    await p.goto(URL_GIOCO);
    await p.waitForFunction(() => { const f = document.querySelector('.a11y-fab'); return document.querySelector('.gr-scelta svg') && document.getElementById('gioco-barra') && f && getComputedStyle(f).position === 'fixed'; });
    return p;
  }
  // Dopo la scelta il sito porta il gioco sotto la barra, con 120 ms di ritardo: si aspetta che l'abbia fatto.
  const inizia = async (p, n) => { await p.evaluate((q) => { window.__avanti += 1000; document.querySelector('.gr-scelta[data-giocatori="' + q + '"]').click(); }, n); await p.waitForTimeout(150); };
  const stato = (p) => p.evaluate(() => ({
    fase: document.getElementById('game').getAttribute('data-fase'), turno: Number(document.getElementById('game').getAttribute('data-turno')),
    pos: [...document.querySelectorAll('#giocatori .gr-dati')].map((x) => Number(/Casella (\d+)/.exec(x.textContent)[1])),
    punti: [...document.querySelectorAll('#giocatori .gr-dati')].map((x) => /giuste: (\d+)\s+su\s+(\d+)/.exec(x.textContent).slice(1).map(Number)),
    carta: document.getElementById('carta').hidden ? null : document.getElementById('carta').getAttribute('data-carta'),
    titolo: document.getElementById('carta-titolo').textContent, fine: !document.getElementById('end').hidden, gioco: !document.getElementById('game').hidden,
  }));
  const fermo = (p) => p.waitForFunction(() => document.getElementById('game').getAttribute('data-fase') !== 'moto', null, { timeout: 15000 });
  const premi = async (p, dado) => { await p.evaluate((v) => { window.__avanti += 1000; window.__dado = v || 0; document.getElementById('azione').click(); }, dado); await fermo(p); };
  // Le risposte cambiano posto a ogni pescata: k è il numero della risposta nei dati, il pulsante si trova dal testo.
  const rispondi = (p, k) => p.evaluate((q) => {
    const id = document.getElementById('carta').getAttribute('data-carta'), testo = GIRO[id[0] === 'I' ? 'imprevisti' : 'probabilita'][id.slice(1) - 1].risposte[q];
    window.__avanti += 1000; [...document.querySelectorAll('.gr-risposta')].find((b) => b.lastChild.textContent === testo).click();
  }, k);
  // Tira e, se la casella ha una carta, la pesca.
  const tiraEPesca = async (p, n) => { await premi(p, n); if ((await stato(p)).fase === 'pesca') await premi(p); };
  // Il dado che porta al punto sicuro: sei, oppure il numero esatto.
  const alla36 = async (p) => Math.min(6, 36 - Math.max(...(await stato(p)).pos));
  const leggiGuida = (p) => p.evaluate(() => { const t = (i) => document.getElementById(i).textContent.replace(/\u00a0/g, ' '); return { chi: t('turno'), dove: t('dove'), cosa: t('cosa'), testo: t('perche') + ' ' + t('poi'), pulsante: document.getElementById('azione').hidden ? '' : t('azione') }; });
  const dati = (p) => p.evaluate(() => ({ imprevisti: GIRO.imprevisti, probabilita: GIRO.probabilita, caselle: GIRO.caselle, mezzi: GIRO.mezzi, centri: GIRO.centri.length }));

  let p = await apri();
  const D = await dati(p);
  ok(D.centri === 36 && D.imprevisti.length === 12 && D.probabilita.length === 12, '36 caselle e 12 + 12 carte');
  ok(await p.evaluate(() => document.querySelectorAll('#tabellone .casella').length === 36 && [...document.querySelectorAll('#tabellone .casella .c-num text')].every((t, i) => t.textContent === String(i + 1))), 'le 36 caselle sono numerate da 1 a 36');
  ok(await p.evaluate(() => document.querySelectorAll('#regole li').length === GIRO.regole_schermo.length && document.querySelectorAll('#fonti a').length === Object.keys(GIRO.fonti).length), 'regole e fonti nella pagina');

  // Le regole, riscritte qui: se il gioco se ne scosta, la prova lo dice.
  const tipo = (n) => (D.caselle.imprevisti.includes(n) ? 'imprevisti' : D.caselle.probabilita.includes(n) ? 'probabilita' : '');
  const arriva = (n) => (n > 36 ? 72 - n : Math.max(1, n)); // oltre la 36 si torna indietro; l'arrivo ha anche la sua prova, prova-rimbalzo.cjs
  const viste = new Set();
  async function partita(p, quanti, dado, giusta, nome, aOgniFase) {
    await inizia(p, quanti);
    const pos = Array(quanti).fill(1), turni = pos.map(() => 0), punti = pos.map(() => [0, 0]), pescate = { imprevisti: [], probabilita: [] };
    const NOME = { imprevisti: 'Imprevisto', probabilita: 'Probabilità' };
    let t = 0, mosse = 0;
    // La guida deve dire chi gioca, con quale mezzo, dov'è, a che turno è e che cosa si fa: tutto ricalcolato qui.
    const guida = async (fase, pulsante, cosa, testo) => {
      const g = await leggiGuida(p), f = (await stato(p)).fase;
      ok(f === fase && g.pulsante === pulsante && g.chi === (quanti === 1 ? 'Tu' : 'Giocatore ' + (t + 1)) && g.dove === D.mezzi[t] + ', casella ' + pos[t] + ', turno ' + turni[t] && g.cosa.includes(cosa) && testo.every((x) => g.testo.includes(x)),
        nome + ': mossa ' + mosse + ', la guida della fase «' + fase + '» non corrisponde: ' + JSON.stringify([f, g, pulsante, cosa, testo]));
      if (aOgniFase) await aOgniFase(fase, nome);
    };
    const passa = quanti === 1 ? 'Continua' : 'Passa il turno';
    for (; mosse < 400; mosse++) {
      const n = dado(mosse, pos[t], t), poi = quanti === 1 ? 'tocca ancora a te' : 'tocca al giocatore ' + ((t + 1) % quanti + 1);
      turni[t]++;
      await guida('tiro', 'Tira il dado', 'tira il dado', []);
      await premi(p, n);
      const oltre = pos[t] + n > 36;
      pos[t] = arriva(pos[t] + n);
      let s = await stato(p);
      ok(!s.carta && !s.fine, nome + ': dopo il dado la carta non si apre e la partita non si chiude da sola');
      if (pos[t] === 36) { await guida('arrivo', 'Concludi la partita', 'al punto sicuro', ['È uscito ' + n]); await premi(p); break; }
      const m = tipo(pos[t]);
      ok(s.pos[t] === pos[t], nome + ': mossa ' + mosse + ', casella ' + s.pos[t] + ' invece di ' + pos[t]);
      if (m) {
        await guida('pesca', 'Pesca ' + NOME[m], 'Pesca una carta ' + NOME[m], ['È uscito ' + n, (oltre ? 'superi la 36 e torni indietro alla casella ' : 'sei alla casella ') + pos[t]]);
        await premi(p);
        s = await stato(p);
        ok(s.fase === 'carta' && s.carta && s.carta[0] === m[0].toUpperCase(), nome + ': alla casella ' + pos[t] + ' si pesca un mazzo sbagliato o nessuna carta');
        if (!s.carta) break;
        await guida('carta', '', 'Scegli una risposta', []);
        const i = Number(s.carta.slice(1)) - 1, c = D[m][i], bene = giusta(mosse), mossa = m === 'imprevisti' ? (bene ? 2 : -1) : bene ? 1 : 0, arrivo = arriva(pos[t] + mossa);
        ok(s.titolo === c.titolo, nome + ': titolo della carta ' + s.carta);
        viste.add(s.carta); pescate[m].push(i);
        const scritte = await p.evaluate(() => [...document.querySelectorAll('.gr-risposta')].map((b) => [b.firstChild.textContent, b.lastChild.textContent]));
        ok(scritte.map((x) => x[0]).join('') === 'ABC' && scritte.map((x) => x[1]).sort().join('|') === c.risposte.slice().sort().join('|'), nome + ': la carta ' + s.carta + ' non ha le sue tre risposte: ' + JSON.stringify(scritte));
        const posto = scritte.findIndex((x) => x[1] === c.risposte[c.giusta]);
        await rispondi(p, bene ? c.giusta : (c.giusta + 1) % 3);
        punti[t][1]++; if (bene) punti[t][0]++;
        ok(await p.evaluate((a) => { const x = [...document.querySelectorAll('.gr-risposta')]; return x.findIndex((r) => r.classList.contains('correct')) === a[0] && document.querySelectorAll('.gr-risposta.wrong').length === a[1]; }, [posto, bene ? 0 : 1]), nome + ': risposte segnate sulla carta ' + s.carta);
        await guida('esito', arrivo === 36 ? 'Concludi la partita' : passa, mossa > 0 ? 'avanzi di ' + mossa : mossa ? 'arretri di 1' : 'resti su questa casella',
          [c.spiegazione].concat(arrivo === 36 ? ['casella 36'] : [poi, mossa ? 'alla casella ' + arrivo : 'Non perdi il prossimo turno'], bene ? [] : ['La risposta giusta è ' + 'ABC'[posto]]));
        await premi(p);
        pos[t] = arrivo;
        s = await stato(p);
        if (pos[t] === 36) { ok(s.fine, nome + ': il bonus porta al traguardo'); break; }
      } else {
        await guida('passa', passa, 'nessuna carta', ['È uscito ' + n + (oltre ? ': superi la 36 e torni indietro alla casella ' + pos[t] : '.'), poi]);
        await premi(p);
        s = await stato(p);
      }
      ok(!s.carta, nome + ': la mossa della carta non fa pescare');
      t = (t + 1) % quanti;
      ok(s.fase === 'tiro' && s.turno === t, nome + ': il turno passa al giocatore ' + (t + 1));
      ok(JSON.stringify(s.pos) === JSON.stringify(pos) && JSON.stringify(s.punti) === JSON.stringify(punti), nome + ': posizioni e risposte ' + JSON.stringify([s.pos, s.punti]) + ' invece di ' + JSON.stringify([pos, punti]));
    }
    const s = await stato(p);
    ok(s.fine && !s.gioco, nome + ': la partita finisce');
    ok(await p.evaluate((a) => (a[0] === 1 ? /Sei al punto sicuro/ : new RegExp('giocatore ' + a[1] + ' ')).test(document.getElementById('fine-titolo').textContent) && document.getElementById('fine-testo').textContent.includes('in ' + a[2] + ' turni') && document.getElementById('ancora').textContent === 'Nuova partita', [quanti, t + 1, turni[t]]), nome + ': vince chi è arrivato, con i suoi turni');
    const g = await p.evaluate(() => window.__guida.splice(0));
    ok(!g.length, nome + ': in ogni fase una sola azione attiva: ' + g.slice(0, 4).join(' | '));
    return pescate;
  }
  const casuale = (k) => { let s = k; return () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 16) % 6 + 1; }; };
  for (const q of [1, 2, 3, 4]) for (const seme of [7, 99]) { const d = casuale(seme * q), g = casuale(seme + q); await partita(p, q, d, () => g() > 2, q + ' giocatori, partita ' + seme); }

  // Mazzo finito: fra la 2 e la 3 si pescano 26 Imprevisti; due giocatori passano da tutte le Probabilità.
  const lunga = await partita(p, 1, (k, x) => (k === 0 ? 2 : k <= 26 ? 1 : Math.min(6, 36 - x)), (k) => k > 26, 'mazzo Imprevisti');
  const I = lunga.imprevisti;
  ok(new Set(I.slice(0, 12)).size === 12 && new Set(I.slice(12, 24)).size === 12 && I[12] !== I[11], 'il mazzo dà 12 carte diverse, poi si rimescola senza ripetere subito l\'ultima');
  const prossima = (x) => D.caselle.probabilita.find((n) => n > x) || 36;
  const P = (await partita(p, 2, (k, x) => prossima(x) - x, () => false, 'mazzo Probabilità')).probabilita;
  ok(P.length === 24 && new Set(P.slice(0, 12)).size === 12 && new Set(P.slice(12)).size === 12, 'mazzo Probabilità: 24 pescate, due giri completi');
  ok(viste.size === 24, 'tutte le 24 carte si possono pescare (viste ' + viste.size + ')');
  ok(await p.evaluate(() => !!document.querySelector('#attestato .attestato-inject') && /giro-dell-emergenza/.test(JSON.stringify(localStorage))), 'a fine partita il risultato si salva e compare l\'attestato');

  // Scelte della schermata finale.
  await p.evaluate(() => { window.__avanti += 1000; });
  await p.click('#ancora');
  ok((await stato(p)).pos.length === 2, '«Nuova partita» tiene gli stessi giocatori');
  await p.click('#nuova'); await p.click('#nuova-no');
  ok(await p.evaluate(() => document.getElementById('conferma').hidden), '«No, continua» lascia la partita');

  // Tastiera, fuoco e annunci: uno solo per fase; carta ed esito si leggono con il fuoco, quindi senza annuncio.
  const invio = async (d, tasto) => { await p.evaluate((v) => { window.__annunci.length = 0; window.__avanti += 1000; window.__dado = v || 0; }, d); await p.keyboard.press(tasto || 'Enter'); await fermo(p); await p.waitForTimeout(150); return p.evaluate(() => ({ a: window.__annunci, f: document.activeElement.id || document.activeElement.className, fase: document.getElementById('game').getAttribute('data-fase') })); };
  await inizia(p, 2);
  ok(await p.evaluate(() => document.activeElement.id === 'azione' && document.querySelectorAll('#game [aria-live], #game [role="status"], #game [role="alert"], #game output').length === 0 && document.querySelectorAll('#annuncio[role="status"]').length === 1), 'il fuoco parte da «Tira il dado» e gli annunci hanno una zona sola');
  let x = await invio(5);
  ok(x.fase === 'passa' && x.f === 'azione' && x.a.length === 1 && /5/.test(x.a[0]) && /casella 6/i.test(x.a[0]) && /giocatore 2/.test(x.a[0]), 'casella normale: un solo annuncio: ' + JSON.stringify(x));
  x = await invio();
  ok(x.fase === 'tiro' && x.f === 'azione' && x.a.length === 1 && /Giocatore 2, tira il dado/.test(x.a[0]), 'turno dopo: un solo annuncio: ' + JSON.stringify(x));
  x = await invio(2);
  ok(x.fase === 'pesca' && x.f === 'azione' && x.a.length === 1 && /uscito 2/.test(x.a[0]) && /Pesca una carta Imprevisto/.test(x.a[0]), 'pesca: un solo annuncio: ' + JSON.stringify(x));
  x = await invio();
  ok(x.fase === 'carta' && x.f === 'carta' && !x.a.length && await p.evaluate(() => { const c = document.getElementById('carta'), t = c.getAttribute('aria-labelledby').split(' ').map((i) => document.getElementById(i).textContent).join(' '); return t.includes(document.getElementById('carta-domanda').textContent) && /Scegli una risposta/.test(t); }), 'carta: il fuoco va alla carta, che si legge una volta sola: ' + JSON.stringify(x));
  await p.keyboard.press('Tab');
  ok(await p.evaluate(() => { const e = document.activeElement, s = getComputedStyle(e); return e.className === 'gr-risposta' && parseFloat(s.outlineWidth) >= 3 && s.outlineStyle !== 'none'; }), 'Tab porta alla prima risposta, con il fuoco visibile');
  x = await invio(0, 'Space');
  ok(x.fase === 'esito' && x.f === 'azione' && !x.a.length && await p.getAttribute('#azione', 'aria-describedby') === 'cosa perche poi', 'esito: il fuoco va al pulsante, descritto dall\'esito, senza un secondo annuncio: ' + JSON.stringify(x));
  x = await invio();
  ok(x.fase === 'tiro' && x.f === 'azione' && x.a.length === 1 && await p.getAttribute('#azione', 'aria-describedby') === null, 'poi si torna al dado, con un annuncio solo: ' + JSON.stringify(x));
  // Invio tenuto premuto: le ripetizioni del tasto non fanno partire la fase dopo, neanche passato il mezzo secondo.
  await p.evaluate(() => { window.__avanti += 1000; window.__dado = 2; });
  await p.keyboard.down('Enter');
  for (let i = 0; i < 6; i++) { await p.evaluate(() => { window.__avanti += 1000; }); await p.keyboard.down('Enter'); await p.waitForTimeout(30); }
  await p.keyboard.up('Enter'); await fermo(p);
  ok((await stato(p)).fase === 'pesca', 'Invio tenuto premuto vale un tiro solo e non pesca da solo');

  // Zoom, vista intera, centra pedina e trascinamento.
  await p.focus('#vista');
  for (let i = 0; i < 12; i++) await p.keyboard.press('+');
  ok(await p.textContent('#livello') === '350%', 'zoom fino al 350%');
  await p.click('#centra');
  ok(await p.evaluate(() => { const v = document.getElementById('vista').getBoundingClientRect(), t = Number(document.getElementById('game').getAttribute('data-turno')), g = document.querySelector('[data-pedina="' + t + '"] rect').getBoundingClientRect(); return g.left > v.left && g.right < v.right && g.top > v.top && g.bottom < v.bottom; }), '«Centra pedina» la porta in vista');
  const r = await p.evaluate(() => { const v = document.getElementById('vista'); v.scrollIntoView({ block: 'center' }); v.scrollLeft = 500; v.scrollTop = 400; const x = v.getBoundingClientRect(); return [x.left + 200, x.top + 200]; });
  await p.mouse.move(r[0], r[1]); await p.mouse.down(); await p.mouse.move(r[0] + 120, r[1] + 90, { steps: 4 }); await p.mouse.up();
  ok(await p.evaluate(() => { const v = document.getElementById('vista'); return Math.abs(v.scrollLeft - 380) < 3 && Math.abs(v.scrollTop - 310) < 3; }), 'con il mouse il tabellone si trascina');
  await p.focus('#vista'); await p.keyboard.press('0'); await p.keyboard.press('-');
  ok(await p.textContent('#livello') === '100%' && await p.evaluate(() => { const v = document.getElementById('vista'); return v.scrollWidth <= v.clientWidth + 1 && v.scrollHeight <= v.clientHeight + 1; }), 'vista intera: il tabellone sta tutto nel riquadro');
  ok(!p.errori.length, 'nessun errore: ' + p.errori.join(' | '));
  await p.context().close();

  // Con le animazioni: doppio tocco, partita nuova a metà mossa, scheda nascosta, barra di accessibilità.
  p = await apri({ reducedMotion: 'no-preference' });
  await inizia(p, 1);
  await p.evaluate(() => { window.__avanti += 1000; window.__dado = 5; const t = document.getElementById('azione'); t.click(); t.click(); t.click(); });
  await p.waitForTimeout(300);
  ok((await stato(p)).fase === 'moto' && await p.evaluate(() => document.getElementById('dado').classList.contains('rotola')), 'il dado rotola');
  await fermo(p);
  await p.evaluate(() => document.getElementById('azione').click());
  ok((await stato(p)).pos[0] === 6 && (await stato(p)).fase === 'passa', 'tocchi veloci: un tiro solo, e quello in più non passa il turno');
  await premi(p);
  // Doppio tocco a ogni passo, senza animazioni di mezzo: tiro → pesca → risposta non si saltano.
  await p.evaluate(() => { document.documentElement.classList.add('a11y-pause-animations'); window.__avanti += 1000; window.__dado = 1; const t = document.getElementById('azione'); t.click(); });
  await fermo(p);
  await p.evaluate(() => { document.getElementById('azione').click(); });
  ok((await stato(p)).fase === 'pesca', 'doppio tocco sul dado: la carta non si pesca da sola');
  await p.evaluate(() => { window.__avanti += 1000; document.getElementById('azione').click(); document.querySelectorAll('.gr-risposta')[0].click(); });
  ok((await stato(p)).fase === 'carta', 'doppio tocco sulla pesca: nessuna risposta parte da sola');
  await p.evaluate(() => { window.__avanti += 1000; document.querySelectorAll('.gr-risposta')[0].click(); document.getElementById('azione').click(); });
  ok((await stato(p)).fase === 'esito', 'doppio tocco sulla risposta: l\'esito resta da leggere');
  await premi(p);
  await p.evaluate(() => { document.documentElement.classList.remove('a11y-pause-animations'); window.__avanti += 1000; window.__dado = 6; document.getElementById('azione').click(); });
  await p.waitForTimeout(1500);
  const meta = (await stato(p));
  await p.evaluate(() => { document.getElementById('nuova').click(); document.getElementById('nuova-si').click(); });
  await p.waitForTimeout(2500);
  let s = await stato(p);
  ok(meta.fase === 'moto' && s.pos[0] === 1 && s.fase === 'tiro' && !s.carta, 'partita nuova a metà mossa: la vecchia mossa si ferma');
  await p.evaluate(() => { window.__avanti += 1000; window.__dado = 5; document.getElementById('azione').click(); });
  await p.waitForTimeout(200);
  let ora = Date.now();
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
  await fermo(p);
  ok(Date.now() - ora < 700 && (await stato(p)).pos[0] === 6, 'scheda nascosta: la mossa si completa e il gioco non resta fermo');
  await p.evaluate(() => { delete document.hidden; document.documentElement.classList.add('a11y-pause-animations'); });
  await premi(p);
  ora = Date.now();
  await premi(p, 3);
  ok(Date.now() - ora < 400 && (await stato(p)).pos[0] === 9, '«Pausa animazioni» del sito: mossa senza animazione');
  ok(await p.evaluate(() => !window.__guida.length && window.__fasi.moto === 1), 'mentre dado e mezzo si muovono nessuna azione è attiva: ' + await p.evaluate(() => window.__guida.join(' | ')));
  ok(!p.errori.length, 'nessun errore con le animazioni: ' + p.errori.join(' | '));
  await p.context().close();

  // Contrasti della barra di accessibilità: ogni testo della guida resta leggibile sul fondo che ha dietro.
  p = await apri();
  await p.addStyleTag({ content: '* { transition: none !important; }' });
  await inizia(p, 2); await tiraEPesca(p, 2);
  for (const fase of ['carta', 'esito']) {
    for (const m of ['', 'high', 'invert', 'yellow-black', 'blue-cream']) {
      const no = await p.evaluate((c) => {
        const h = document.documentElement; if (c) h.classList.add('a11y-contrast-' + c);
        const rgb = (x) => (x.match(/[\d.]+/g) || []).map(Number), L = (x) => { const v = x.slice(0, 3).map((k) => { k /= 255; return k <= 0.03928 ? k / 12.92 : Math.pow((k + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
        const fondo = (e) => { for (; e; e = e.parentElement) { const b = rgb(getComputedStyle(e).backgroundColor); if (b.length === 3 || b[3] > 0.9) return b; } return [255, 255, 255]; };
        const brutti = ['#turno', '#dove', '#cosa', '#perche', '#carta-tipo', '#carta-titolo', '#carta-domanda', '.gr-risposta span', '.gr-risposta b', '#azione', '#giocatori strong', '#livello', '#legenda li', '#nuova'].filter((q) => { const e = document.querySelector(q); if (!e || !e.getClientRects().length) return false; const a = L(rgb(getComputedStyle(e).color)), b = L(fondo(e)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) < 4.5; });
        if (c) h.classList.remove('a11y-contrast-' + c);
        return brutti;
      }, m);
      ok(!no.length, 'contrasto ' + (m || 'normale') + ', fase «' + fase + '»: testo poco leggibile in ' + no.join(', '));
    }
    if (fase === 'carta') await rispondi(p, 0);
  }
  await p.context().close();

  // Lavagne con Chrome 64: senza le proprietà che non conosce la pagina resta intera e si gioca fino in fondo.
  p = await apri();
  await p.route('**/*.css*', async (r) => {
    const x = await r.fetch(); let t = (await x.text()).replace(/\/\*[\s\S]*?\*\//g, '');
    t = t.replace(/[^{}]*:(?:has|is|where|focus-visible)\b[^{}]*\{[^{}]*\}/g, '');
    t = t.replace(/([;{])\s*(?:aspect-ratio|inset|gap|row-gap|column-gap|container|container-type|overscroll-behavior)\s*:[^;}]*/g, '$1');
    t = t.replace(/([;{])\s*[\w-]+\s*:[^;{}]*(?:\bclamp\(|\bmin\(|\bmax\(|\d(?:cq|dv|sv|lv)[a-z]+)[^;}]*/g, '$1');
    await r.fulfill({ response: x, body: t });
  });
  await p.reload(); await p.waitForFunction(() => document.querySelector('.gr-scelta svg') && document.getElementById('gioco-barra'));
  { const d = casuale(64), g = casuale(65); await partita(p, 4, d, () => g() > 3, 'Chrome 64', async (fase, nome) => {
    const no = await p.evaluate((f) => { const q = (i) => document.getElementById(i).getBoundingClientRect(), v = q('vista'), g = q('guida'); return (v.right <= g.left && v.width > 500 && v.bottom <= innerHeight + 1 && g.right <= innerWidth && (f === 'carta' || q('azione').bottom <= innerHeight + 1)) ? '' : JSON.stringify([v, g]); }, fase);
    ok(!no, nome + ', fase «' + fase + '»: guida accanto al tabellone e dentro la finestra ' + no); }); }
  ok(!p.errori.length, 'Chrome 64: nessun errore ' + p.errori.join(' | '));
  if (process.env.FOTO) await inizia(p, 4), await p.screenshot({ path: process.env.FOTO });
  await p.context().close();

  // Pulsanti fissi del sito (112 e accessibilità): nessun comando del gioco ci finisce sotto. Rettangoli veri, tolleranza zero.
  // «zona» limita i comandi da guardare; di un comando dentro un riquadro che scorre conta solo la parte che si vede.
  const coperti = (p, zona) => p.evaluate((zona) => {
    const no = [], q = (e) => e.getBoundingClientRect();
    const fissi = [...document.querySelectorAll('.sos-button, .a11y-fab')].filter((e) => e.offsetWidth && getComputedStyle(e).visibility !== 'hidden').map((e) => [e.className.split(' ')[0], q(e)]);
    for (const [n, r] of fissi) if (r.width < 44 || r.top < 0 || r.left < 0 || r.right > innerWidth || r.bottom > innerHeight) no.push(n + ' non si vede intero');
    for (const c of document.querySelectorAll(zona || 'main button, main a.btn, main input, main summary')) {
      if (!c.getClientRects().length) continue;
      let { left, top, right, bottom } = q(c);
      for (let e = c.parentElement; e && e !== document.body; e = e.parentElement) if (/auto|scroll|hidden/.test(getComputedStyle(e).overflowY)) { const r = q(e); left = Math.max(left, r.left); top = Math.max(top, r.top); right = Math.min(right, r.right); bottom = Math.min(bottom, r.bottom); }
      if (right <= left || bottom <= top) continue;
      for (const [n, r] of fissi) { const a = Math.max(0, Math.min(right, r.right) - Math.max(left, r.left)) * Math.max(0, Math.min(bottom, r.bottom) - Math.max(top, r.top)); if (a > 0) no.push(n + ' sopra «' + (c.id || c.textContent.trim().slice(0, 30)) + '» per ' + Math.round(a) + ' px²'); }
    }
    return no;
  }, zona);
  // Lo stesso a qualsiasi scorrimento della pagina, per i comandi che stanno fuori dalla guida.
  const scorrendo = async (p, zona, dove) => {
    const no = new Set(), fine = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight), y0 = await p.evaluate(() => scrollY);
    for (let y = 0; y <= fine; y += 37) { await p.evaluate((k) => scrollTo(0, k), y); (await coperti(p, zona)).forEach((x) => no.add(x.replace(/ per .*/, ''))); }
    await p.evaluate((k) => scrollTo(0, k), y0);
    ok(!no.size, dove + ', scorrendo: ' + [...no].join(' | '));
  };
  for (const [w, h] of [[360, 740], [390, 844], [412, 915], [667, 375], [844, 390], [768, 1024], [1366, 768]]) {
    p = await apri({ viewport: { width: w, height: h }, hasTouch: w < 1000 });
    const misura = w + '×' + h, libero = async (dove) => { const no = await coperti(p); ok(!no.length, misura + ', ' + dove + ': ' + no.join(' | ')); };
    ok(await p.evaluate(() => innerWidth >= 992 || !!document.querySelector('.sos-button').offsetWidth && !!document.querySelector('.a11y-fab').offsetWidth), misura + ': 112 e accessibilità ci sono');
    await p.click('.vg-cop-btn'); await p.waitForTimeout(60); await libero('scelta dei giocatori');
    await inizia(p, 4); await libero('tiro');
    await scorrendo(p, '.gr-zoom button, #nuova', misura + ', partita');
    await p.click('#nuova'); await scorrendo(p, '.gr-conferma button', misura + ', conferma'); await p.click('#nuova-no');
    // Tutte e 24 le carte, prima e dopo una risposta sbagliata (l'esito più lungo).
    let pos = 99;
    for (const [m, c] of ['imprevisti', 'probabilita'].reduce((l, m) => l.concat(D[m].map((c) => [m, c])), [])) {
      if (pos > 28) { await inizia(p, 1); pos = 1; }
      const meta = D.caselle[m].find((n) => n > pos);
      await p.evaluate((q) => { for (let i = 0; i < 12; i++) GIRO[q[0]][i] = q[1]; }, [m, c]);
      await premi(p, meta - pos); await libero('pesca'); await premi(p); await libero('carta «' + c.titolo + '»');
      ok(await p.evaluate(() => { const g = document.getElementById('guida').getBoundingClientRect(), alto = Math.max(g.top, document.getElementById('gioco-barra').getBoundingClientRect().bottom), t = document.getElementById('cosa').getBoundingClientRect(); return t.top >= alto - 1; }), misura + ', carta «' + c.titolo + '»: si comincia dall\'istruzione');
      await rispondi(p, (c.giusta + 1) % 3); await libero('esito «' + c.titolo + '»');
      await premi(p); pos = Math.max(1, meta + (m === 'imprevisti' ? -1 : 0)); await libero('turno dopo');
    }
    for (let k = 0; k < 60 && !(await stato(p)).fine; k++) { const f = (await stato(p)).fase; await libero(f); if (f === 'carta') await rispondi(p, 0); else await premi(p, await alla36(p)); }
    await libero('fine'); await scorrendo(p, '#end button, #end input, #end a', misura + ', fine');
    ok(!p.errori.length, misura + ': nessun errore ' + p.errori.join(' | '));
    await p.context().close();
  }

  // Telefono girato in ogni fase, andata e ritorno: comandi liberi, partita identica. Con la sola altezza che cambia la pagina non si sposta.
  for (const [a, z] of [[[667, 375], [390, 844]], [[390, 844], [844, 390]], [[740, 360], [360, 740]], [[1024, 768], [768, 1024]]]) {
    p = await apri({ viewport: { width: a[0], height: a[1] }, hasTouch: true });
    const foto = () => p.evaluate(() => JSON.stringify([document.getElementById('game').getAttribute('data-fase'), document.getElementById('giocatori').textContent, document.getElementById('carta-titolo').textContent, document.getElementById('cosa').textContent, document.getElementById('perche').textContent, document.getElementById('dove').textContent]));
    const gira = async (dove) => {
      const prima = await foto();
      for (const m of [z, a, z, a]) {
        await p.setViewportSize({ width: m[0], height: m[1] }); await p.waitForTimeout(220);
        const no = await coperti(p); ok(!no.length, a.join('×') + ' girato a ' + m.join('×') + ', ' + dove + ': ' + no.join(' | '));
        const v = await p.evaluate(() => { const b = [...document.querySelectorAll('#azione, #ancora')].find((x) => x.offsetWidth); if (!b) return true; const r = b.getBoundingClientRect(), n = document.querySelector('.bottom-nav'); return r.top >= document.getElementById('gioco-barra').getBoundingClientRect().bottom - 1 && r.bottom <= innerHeight - (n ? n.offsetHeight : 0) + 1; });
        ok(v, a.join('×') + ' girato a ' + m.join('×') + ', ' + dove + ': il pulsante non si vede');
      }
      ok(await foto() === prima, a.join('×') + ', ' + dove + ': girando il telefono la partita è cambiata');
    };
    await inizia(p, 2); await gira('tiro');
    for (const [m, titolo] of [['imprevisti', 'Tuono al parco'], ['imprevisti', 'Fumo sulle scale'], ['probabilita', 'Aiuto per tutti']]) {
      await inizia(p, 1);
      const c = D[m].find((x) => x.titolo === titolo);
      await p.evaluate((q) => { for (let i = 0; i < 12; i++) GIRO[q[0]][i] = q[1]; }, [m, c]);
      await premi(p, D.caselle[m][0] - 1); await gira('pesca «' + titolo + '»'); await premi(p); await gira('carta «' + titolo + '»');
      await rispondi(p, (c.giusta + 1) % 3); await gira('esito «' + titolo + '»');
    }
    await premi(p);
    const y = await p.evaluate(() => { scrollTo(0, 120); return scrollY; });
    await p.setViewportSize({ width: a[0], height: a[1] - 40 }); await p.waitForTimeout(150);
    ok(Math.abs(await p.evaluate(() => scrollY) - y) < 2, a.join('×') + ': cambia solo l\'altezza e la pagina si sposta');
    await p.setViewportSize({ width: a[0], height: a[1] });
    for (let k = 0; k < 60 && !(await stato(p)).fine; k++) { if ((await stato(p)).fase === 'carta') await rispondi(p, 0); else await premi(p, await alla36(p)); }
    await gira('fine');
    // Margine per i caratteri di altre macchine (31/12/2026: in CI «Nuova partita» finiva di pochi pixel sotto la barra).
    await p.addStyleTag({ content: '.gr-fine { font-size: 1.12em }' }); await gira('fine con caratteri più grandi');
    ok(!p.errori.length, 'telefono girato: nessun errore ' + p.errori.join(' | '));
    await p.context().close();
  }

  // Impaginazione: partite intere a 1, 2 e 4 giocatori e le carte più lunghe, a ogni misura.
  const lunghezza = (c) => c.titolo.length + c.domanda.length + c.risposte.join('').length + c.spiegazione.length;
  for (const [w, h] of [[360, 740], [390, 844], [667, 375], [844, 390], [768, 1024], [1024, 768], [1366, 768], [1920, 1080], [2560, 1440], [3840, 2160]]) {
    p = await apri({ viewport: { width: w, height: h }, hasTouch: w < 1000 });
    const controlla = async (dove) => {
      const x = await p.evaluate(() => {
        const vis = (e) => e.getClientRects().length > 0, m = document.querySelector('main');
        return {
          sbordo: document.documentElement.scrollWidth - innerWidth,
          fuori: [...m.querySelectorAll('button, p, li, h2, strong, .gr-carta, .gr-turno, #vista')].filter((e) => vis(e) && !e.closest('svg, .visually-hidden') && !e.classList.contains('visually-hidden') && !e.closest('.app-page-hero, .lim-pronto') && (e.getBoundingClientRect().right > innerWidth + 1 || e.getBoundingClientRect().left < -1)).map((e) => (e.id || e.className) + ''),
          tagliati: [...m.querySelectorAll('button, .gr-carta p, #guida p, .gr-chi, .gr-dati')].filter((e) => vis(e) && !e.closest('.visually-hidden') && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight * 1.04 + 2) && getComputedStyle(e).display !== 'inline').map((e) => (e.id || e.className) + ''),
          piccoli: [...m.querySelectorAll('button')].filter((e) => vis(e) && (e.offsetHeight < 44 || e.offsetWidth < 44)).map((e) => (e.id || e.className) + ''),
        };
      });
      ok(x.sbordo <= 0 && !x.fuori.length && !x.tagliati.length && !x.piccoli.length, w + '×' + h + ', ' + dove + ': ' + JSON.stringify(x));
    };
    await controlla('avvio');
    await inizia(p, 4);
    await controlla('partita');
    const v = await p.evaluate(() => { const t = document.getElementById('dado').getBoundingClientRect(), x = document.getElementById('vista').getBoundingClientRect(), alto = document.getElementById('gioco-barra').getBoundingClientRect().bottom; const z = document.getElementById('azione').getBoundingClientRect(); return { dado: t.top >= alto && z.bottom <= innerHeight && t.bottom <= innerHeight, tavola: Math.min(innerHeight, x.bottom) - Math.max(alto, x.top), h: x.height }; });
    ok(v.dado && v.tavola > v.h * (w > h ? 0.999 : 0.95), w + '×' + h + ': dado e tabellone insieme sullo schermo ' + JSON.stringify(v));
    // In ogni fase il pulsante giusto è sullo schermo e niente lo copre; mentre si gioca si vedono anche dado e mezzo di turno.
    const visibile = async (fase, nome) => {
      const guarda = () => p.evaluate((f) => {
        const alto = document.getElementById('gioco-barra').getBoundingClientRect().bottom, q = (e) => e.getBoundingClientRect();
        const dentro = (r) => r.top >= alto - 1 && r.bottom <= innerHeight + 1, no = [];
        if (f === 'carta') { if (q(document.getElementById('cosa')).top < alto - 1) no.push('istruzione'); return no; }
        const a = q(document.getElementById('azione')), cima = document.elementFromPoint(a.left + a.width / 2, a.top + a.height / 2);
        // Al computer e sulla lavagna guida e tabellone stanno interi nella finestra, tutti e due, anche con la carta aperta.
        if (innerWidth > 1200 && !(dentro(q(document.getElementById('guida'))) && dentro(q(document.getElementById('vista'))))) no.push('guida e tabellone interi');
        if (innerWidth > innerHeight && !dentro(q(document.getElementById('vista')))) no.push('tabellone intero');
        if (!dentro(a) || !cima || cima.id !== 'azione') no.push('pulsante');
        if (!dentro(q(document.getElementById('cosa')))) no.push('istruzione');
        if (f !== 'esito') { if (!dentro(q(document.getElementById('dado')))) no.push('dado'); if (!dentro(q(document.querySelector('.gr-pedina.di-turno rect')))) no.push('mezzo'); }
        return no;
      }, fase);
      const v = await guarda();
      ok(!v.length, w + '×' + h + ', ' + nome + ', fase «' + fase + '»: non si vede ' + v.join(', '));
    };
    for (const q of [1, 2, 4]) { const d = casuale(w + q), g = casuale(h + q); await partita(p, q, d, () => g() > 3, w + '×' + h + ', ' + q + ' giocatori', visibile); }
    await controlla('fine');
    await inizia(p, 4);
    for (const [m, n] of [['imprevisti', 2], ['probabilita', 3]]) {
      const c = D[m].slice().sort((x, y) => lunghezza(y) - lunghezza(x))[0];
      await p.evaluate((q) => { for (let i = 0; i < 12; i++) GIRO[q[0]][i] = q[1]; }, [m, c]);
      await tiraEPesca(p, n);
      await controlla('carta «' + c.titolo + '»');
      await rispondi(p, (c.giusta + 1) % 3);
      await controlla('esito «' + c.titolo + '»');
      await visibile('esito', 'carta «' + c.titolo + '»');
      await premi(p);
    }
    ok(!p.errori.length, w + '×' + h + ': nessun errore: ' + p.errori.join(' | '));
    await p.context().close();
  }
  await b.close();
  console.log(falliti ? falliti + ' controlli falliti su ' + fatti : 'Il giro dell\'emergenza: ' + fatti + ' controlli superati');
  process.exit(falliti ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
