// Prova della «Città dell'emergenza»: la pagina parte senza errori, ogni luogo si apre con testi, fonti e voce,
// la partita da soli e quella a squadre arrivano alla fine, i comandi misurano almeno 44 px, i suoni si spengono e, senza 3D, restano le indicazioni scritte.
// Uso: servire static/ (python3 -m http.server 8882 -d static) e lanciare node static/giochi/citta-dell-emergenza/prove/prova-citta.cjs
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const URL = (process.argv[2] || 'http://127.0.0.1:8882') + '/giochi/citta-dell-emergenza/';
/* voci ancora da registrare: la scheda resta muta e si legge. Registrato il file, il nome si toglie da qui */
const SENZA_VOCE = ['bagnante-in-difficolta', 'barca-in-avaria', 'incendio-a-bordo', 'mareggiata', 'maremoto', 'inquinamento-marino'];
let falliti = 0; const ok = (c, m) => { if (!c) { console.log('NO  ' + m); falliti++; } };
const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
(async () => {
  const b = await chromium.launch({ args: GL });
  /* i cinque schermi si provano insieme: uno dopo l'altro la prova superava i 20 minuti (30/12/2026) */
  await Promise.all([[1024, 768], [900, 700], [375, 740], [844, 390], [667, 375]].map(async ([w, h]) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await c.newPage(), errori = [];
    p.setDefaultTimeout(600000);
    p.on('pageerror', (e) => errori.push(e.message)); p.on('console', (m) => m.type() === 'error' && errori.push(m.text().slice(0, 200))); p.on('response', (r) => { if (r.status() > 399) errori.push(r.status() + ' ' + r.url()); });
    p.on('request', (r) => { if (!r.url().startsWith(new (require('url').URL)(URL).origin) && !r.url().startsWith('blob:') && !r.url().startsWith('data:')) errori.push('servizio esterno: ' + r.url()); });
    await p.addInitScript('self.__prova=1'); // ferma il ciclo di disegno: la prova dura poco anche senza scheda grafica
    const n = w + ' px: ';
    await p.goto(URL); await p.waitForFunction('window.cittaPronta');
    // Un calo di frame non deve mai rendere sfocato l'intero modello, su PC, LIM e telefono.
    const nitido = await p.evaluate(() => { const iniziale=P.nitidezza(), lenta=P.nitidezza(70,600), fluida=P.nitidezza(16,8000); return {iniziale,lenta,fluida,w:innerWidth,h:innerHeight}; });
    ok(nitido.lenta.larghezza >= nitido.w && nitido.lenta.altezza >= nitido.h, n + 'canvas 3D sotto la risoluzione CSS'); ok(nitido.fluida.pr >= nitido.iniziale.pr - .02, n + 'nitidezza non recuperata'); ok(nitido.fluida.ombre===1, n + 'ombre non recuperate'); ok(nitido.iniziale.texture.join('x')===(nitido.iniziale.tel?'560x700':'1120x1400'), n + 'texture IT-alert imprevista');
    ok(await p.isVisible('#aGioca'), n + 'manca il pulsante aGioca'); await p.evaluate(() => document.getElementById('aGioca').click()); ok(await p.evaluate(() => !!document.querySelector('.risp button') && !!document.querySelector('.come')), n + 'dalla schermata d’inizio il gioco non parte');
    await p.evaluate(() => { location.reload(); }); await p.waitForTimeout(500); await p.waitForFunction('window.cittaPronta');
    ok(await p.isVisible('#aEsplora'), n + 'manca il pulsante aEsplora'); await p.evaluate(() => document.getElementById('aEsplora').click()); ok(await p.evaluate(() => document.getElementById('avvio').hidden && document.querySelectorAll('.guida').length === 1), n + 'dopo «Esplora» manca l’invito a toccare un numero');
    ok(await p.evaluate(() => { document.querySelector('.guida').click(); P.avanza(.1); const c = document.getElementById('scheda'); if (innerWidth <= 599 && (!c.classList.contains('compatta') || c.offsetHeight > innerHeight * .5)) return false; const r = !document.getElementById('scheda').hidden && !document.querySelector('.guida'); document.getElementById('chiudi').click(); return r; }), n + 'il numero indicato non si apre');
    const luoghi = await p.evaluate(() => { const r = []; for (const q of document.querySelectorAll('#gruppi button')) { q.click(); const t = (i) => document.getElementById(i); r.push([t('tit').textContent, t('si').children.length, t('no').children.length, t('casi').children.length, t('fonti').children.length, location.hash.slice(1)]); } return r; });
    ok(luoghi.length === 37, n + 'luoghi ' + luoghi.length);
    // three.js nasconde un oggetto solo con visible === false: un valore come 0 lo lascia visibile in tutta la città (29/12/2026)
    ok(await p.evaluate(() => { P.vai(null); P.avanza(.2); return P.visibiliStrani().length === 0; }), n + 'oggetti con visible non booleano: lasciati visibili fuori dal loro luogo');
    for (const l of luoghi) { ok(l.slice(1, 5).every((x) => x > 0), n + 'scheda incompleta: ' + l); ok(SENZA_VOCE.includes(l[5]) || fs.existsSync(path.join(__dirname, '..', 'voci', l[5] + '.mp3')), 'manca la voce ' + l[5]); }
    await p.evaluate(() => document.getElementById('chiudi').click());
    for (const modo of ['gSolo', 'gSquadre']) {
      await p.evaluate(() => document.getElementById('bGioca').click());
      const fine = await p.evaluate((m) => { document.getElementById(m).click(); for (let i = 0; i < 80; i++) { const a = document.getElementById('gAvanti'); if (a) { a.click(); continue; } if (document.getElementById('gAncora')) return document.getElementById('gCorpo').textContent; const r = document.querySelector('#gCorpo .risp button:not(:disabled)'); if (!r) return ''; r.click(); } return ''; }, modo);
      ok(fine.length > 5, n + 'partita non finita: ' + modo);
      await p.evaluate(() => { document.getElementById('gFine').click(); const m = !document.getElementById('avvio').hidden; document.getElementById('aEsplora').click(); return m; }) || ok(false, n + 'a fine partita non si torna al menu');
    }
    // girare e avvicinarsi senza trascinare: i pulsanti restano visibili e liberi con la scheda aperta e nel gioco
    for (const stato of ['insieme', 'scheda', 'gioco']) {
      const coperti = await p.evaluate((st) => { if (st === 'scheda') document.querySelector('#gruppi button').click(); if (st === 'gioco') document.getElementById('bGioca').click(); return [...document.querySelectorAll('#mossa > button')].filter((e) => { const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !r.width || !e.contains(t); }).length; }, stato);
      ok(!coperti, n + 'pulsanti per girare nascosti o coperti: ' + stato);
      await p.evaluate((st) => { if (st === 'scheda') document.getElementById('chiudi').click(); if (st === 'gioco') { const c = document.querySelector('#gioco .testa button'); if (c) c.click(); } }, stato);
    }
    // scene con più passaggi: gas che esce, valanga con il soccorso alpino, giro del campo; mezzi mai a retromarcia
    const scene = await p.evaluate(() => { const g = (i) => document.getElementById(i), n = (id) => P.Z.findIndex((z) => z.id === id), e = [], av = () => document.querySelector('#targhe .avviso').textContent;
      P.vai(n('gas')); P.avanza(1); if (!/pericolo/.test(av())) e.push('gas: ' + av()); P.attiva(n('gas'), 1); P.avanza(9); if (!/pulita/.test(av())) e.push('gas alla fine: ' + av());
      P.vai(n('ricovero')); const zone = new Set(); for (let i = 0; i < 7; i++) { g('due').click(); P.avanza(.2); zone.add(g('faseV').textContent); } if (zone.size !== 7) e.push('zone del campo: ' + zone.size); g('due').click(); if (g('faseV').textContent) e.push('il giro del campo non torna all\'inizio');
      P.vai(n('neve')); g('due').click(); P.avanza(36); if (!/^Ritrovato!/.test(g('faseV').textContent) || !/consegna ai sanitari dove l’ambulanza può arrivare/.test(g('faseV').textContent)) e.push('valanga: ' + g('faseV').textContent); g('due').click();
      P.vai(n('112')); P.attiva(n('112'), 1); P.avanza(8); P.attiva(n('112'), 0); P.avanza(45, 0); if (P.Z[n('112')].q !== 0) e.push('i mezzi del 112 non tornano'); P.vai(null); return e; });
    ok(!scene.length, n + scene.join('; '));
    // sicurezza (30/12/2026): fermata la perdita non si esce, il cessato allarme lo comunicano le autorità; placche solo sul torace nudo; niente «sali ai piani alti» o uscita nel fumo senza condizioni
    const sicuro = await p.evaluate(async () => { const e = [], i = P.Z.findIndex((z) => z.id === 'sostanze'), f = () => document.getElementById('faseV').textContent, T = (id) => { const z = P.Z.find((q) => q.id === id); return z.si.join(' ') + ' ' + z.v; };
      P.vai(i); P.attiva(i, 1); for (let k = 0; k < 100 && document.getElementById('viag').hidden; k++) await new Promise((r) => setTimeout(r, 200)); /* i mezzi partono con un orologio vero, dopo circa 4,6 secondi */ document.querySelector('#viag button').click(); P.avanza(12); P.attiva(i, 0); P.avanza(6); if (/comunicano il cessato allarme/.test(f()) || !/perdita è ferma|non è ancora arrivato/.test(f())) e.push('cessato allarme troppo presto: ' + f()); P.avanza(14); if (!/autorità comunicano il cessato allarme/.test(f())) e.push('cessato allarme mai comunicato: ' + f()); P.vai(null);
      if (/piani alti/.test(T('sostanze')) || !/autorità/.test(T('sostanze'))) e.push('piano di riparo senza autorità'); if (!/via di uscita è libera/.test(T('incendio-casa')) || !/112/.test(T('incendio-casa'))) e.push('uscita dal fumo senza condizioni'); if (!/torace nudo/.test(T('defibrillatore'))) e.push('placche: manca il torace nudo'); /* collegamenti: un solo sito, mai due barre dopo il dominio (31/12/2026) */ for (const z of P.Z) { P.vai(P.Z.indexOf(z)); for (const a of document.querySelectorAll('#link a, #fonti a')) { const h = a.getAttribute('href') || ''; if (/^https?:\/\/[^/]+\/\//.test(h) || !/^(https:\/\/|\/)/.test(h)) e.push('collegamento sbagliato in ' + z.id + ': ' + h); } } P.vai(null);
      /* chi fa cosa: riparo ed evacuazione dipendono dalle autorità, sui binari serve il via libera del gestore, a scuola nessuno rientra (DPC «Io non rischio», 30/12/2026) */
      const R = (id, r) => (P.ruoli[id].find((x) => x[0].includes(r)) || ['', ''])[1];
      for (const r of ['Cittadini', 'Comune']) if (!/autorità/.test(R('sostanze', r)) || !/evacuazione|andare via/.test(R('sostanze', r))) e.push('sostanze, ' + r + ': riparo senza condizioni');
      if (!/segnale di rifugio/.test(R('sostanze', 'Cittadini'))) e.push('sostanze, Cittadini: manca il segnale di rifugio');
      if (!/autorizza/.test(R('treno', 'Vigili')) || !/elettrica/.test(R('treno', 'Vigili'))) e.push('treno: binari senza autorizzazione del gestore');
      if (!/piano lo prevede/.test(R('scuola', 'Insegnanti')) || !/nessuno rientra/.test(R('scuola', 'Insegnanti'))) e.push('scuola: controllo delle aule senza condizioni');
      const S = P.Z.find((q) => q.id === 'sostanze'), TR = P.Z.find((q) => q.id === 'treno');
      if (!/segnale di rifugio/.test(S.si[0]) || !/evacuare/.test(S.si[4]) || !/andare via/.test(S.v)) e.push('sostanze: riparo universale nella scheda o nella voce');
      if (!/luogo chiuso più vicino/.test(JSON.stringify(P.casi.sostanze[0]))) e.push('sostanze, in auto: manca il luogo chiuso');
      if (/segnali che fermano i treni/.test(TR.si.join(' ')) || !/non sempre/.test(TR.si.join(' '))) e.push('treno: la sbarra rotta non ferma sempre i treni');
      if (JSON.stringify(P.ruoli).includes('Istituto dei terremoti') || !R('terremoto', 'Istituto Nazionale di Geofisica e Vulcanologia')) e.push('INGV: nome non ufficiale'); return e; });
    ok(!sicuro.length, n + sicuro.join('; '));
    // ogni mezzo ha il suo percorso e nessuno passa vicino alle fiamme (28/12/2026, quelli dell'elisoccorso tagliavano per il bosco); strade, urti e soste li misura prova-mezzi.cjs
    if (w === 1024) { const t = await p.evaluate(() => P.tragitti()), fuori = t.filter(([id, punti, , , , fuoco]) => punti < 4 || (fuoco < 9 && !/^(incendio|dispersi) /.test(id))); ok(t.length > 50 && !fuori.length, n + 'mezzi senza percorso o vicini alle fiamme: ' + fuori.map((x) => x[0]).join(', ')); }
    // apertura dei luoghi: dal 15 al 25% più ampia di prima (30/12/2026), così si vede tutta la scena; la frana inquadra anche le due chiusure della strada
    if (w === 1024) { await p.setViewportSize({ width: 1366, height: 768 }); await p.waitForTimeout(400); const PRIMA = {"allerta":17,"casa":16.2,"temporale":19,"alluvione":23,"frana":22,"terremoto":19,"incendio":21.5,"neve":21,"112":16,"attesa":17,"coc":15.5,"ricovero":25,"calore":17,"siccita":16,"incendio-casa":16.5,"gas":13.5,"blackout":17,"scuola":20,"sostanze":21,"animali":17,"it-alert":16,"defibrillatore":10.5,"dispersi":18,"sede":21,"treno":25,"elicottero":27,"ospedale":24,"incidente":22,"ordigno":20,"grotta":20,"caserme":25};
      const stretti = await p.evaluate((PRIMA) => { const no = []; for (const id in PRIMA) { P.vai(P.Z.findIndex((z) => z.id === id)); P.avanza(.05); const k = P.D.r / PRIMA[id]; if (k < 1.14 || k > (id === 'frana' ? 1.7 : 1.27)) no.push(id + ' ' + k.toFixed(2)); } P.vai(null); return no; }, PRIMA); ok(!stretti.length, n + 'apertura troppo stretta o troppo larga: ' + stretti.join(', ')); await p.setViewportSize({ width: w, height: h }); }
    // nella stessa partita da soli un luogo non esce due volte
    if (w === 1024) ok(await p.evaluate(() => { for (let i = 0; i < 300; i++) { const l = P.missioni(10).map((x) => x[0]); if (l.length !== 10 || new Set(l).size !== 10) return false; } return true; }), n + 'partita con lo stesso luogo due volte');
    // chi è a terra si vede solo nella sua scena, e il drone vola solo durante la ricerca
    if (w === 1024) { const fuori = await p.evaluate(() => { const no = []; let dr; P.S.traverse((o) => { if (o.name === 'drone') dr = o; }); for (const z of [null, ...P.Z]) { P.vai(z ? P.Z.indexOf(z) : null); P.avanza(.2); const f = P.figure(); if (f.vittima && (!z || z.id !== 'defibrillatore')) no.push('persona dell’arresto cardiaco in ' + (z ? z.id : 'vista intera')); if (dr.visible && (!z || z.id !== 'dispersi')) no.push('drone in ' + (z ? z.id : 'vista intera')); } P.vai(null); return no; }); ok(!fuori.length, n + fuori.join(', ')); }
    // chi chiama il 112, i coinvolti, i cerchi e il fumo stanno solo in quella scena; il controllo deve accorgersi di un resto messo apposta
    if (w === 1024) { const r = await p.evaluate(() => { const no = []; for (const z of P.Z) { P.vai(P.Z.indexOf(z)); P.avanza(.2, 0); no.push(...P.visibiliStrani()); } P.vai(P.Z.findIndex((z) => z.id === 'siccita')); P.avanza(.2, 0); /* un luogo senza cose solo sue */ const solo = new Set(); P.S.traverse((o) => { if (o.userData.solo) solo.add(o); }); let trovati = 0; for (const o of solo) { const v = o.visible; o.visible = true; if (P.visibiliStrani().length) trovati++; o.visible = v; } P.vai(null); return { no: [...new Set(no)], solo: solo.size, trovati }; });
      ok(!r.no.length, n + 'resti di un altro luogo: ' + r.no.join(', ')); ok(r.solo >= 5 && r.trovati === r.solo, n + 'il controllo dei resti non trova quelli messi apposta: ' + r.trovati + ' su ' + r.solo); }
    // la scheda non copre i comandi, neanche sul telefono in orizzontale
    /* regia: dopo un gesto la camera resta dove l'ha messa chi gioca; un'azione nuova la rimette al suo posto */
    { const r = await p.evaluate(async () => { const f = () => [P.D.r, P.D.t].map((x) => x.toFixed(2)).join(); P.vai(P.Z.findIndex((z) => z.id === 'incidente')); P.avanza(1); document.querySelector('#azione button').click(); P.parti(); P.avanza(4);
      document.querySelector('#mossa [data-m]').click(); const a = f(); await new Promise((r) => setTimeout(r, 1300)); P.avanza(25); const b = f(), m = P.manuale(); document.querySelector('#azione button').click(); const d = P.manuale(); P.vai(null); return { a, b, m, d }; });
      ok(r.a === r.b && r.m && !r.d, n + 'la regia riprende la camera da sola: ' + JSON.stringify(r)); }
    /* temporale: al riparo, attesa di 30 minuti, uscita */
    { const r = await p.evaluate(() => { const i = P.Z.findIndex((z) => z.id === 'temporale'), t = () => document.getElementById('faseV').textContent; P.vai(i); P.attiva(i, 1); P.avanza(12); const a = t(); P.attiva(i, 0); P.avanza(4); const b = t(); P.avanza(12); const c = t(); P.vai(null); return [a, b, c]; });
      ok(/riparo dentro casa/.test(r[0]) && /aspettare 30 minuti/.test(r[1]) && /si può uscire/.test(r[2]), n + 'temporale: ' + r.join(' | ')); }
    /* sereno rimesso dopo 2 secondi: si entra lo stesso, si aspetta e solo dopo si esce; un secondo temporale ricomincia da fuori */
    { const r = await p.evaluate(() => { const i = P.Z.findIndex((z) => z.id === 'temporale'), t = () => document.getElementById('faseV').textContent; P.vai(i); P.attiva(i, 1); P.avanza(2); P.attiva(i, 0); const x = [t()]; P.avanza(8); x.push(t()); P.avanza(14); x.push(t()); P.avanza(8); P.attiva(i, 1); P.avanza(2); x.push(t()); P.vai(null); return x; });
      ok(/entrano in casa/.test(r[0]) && /aspettare 30 minuti/.test(r[1]) && /si può uscire/.test(r[2]) && /entrano in casa/.test(r[3]), n + 'temporale interrotto: ' + r.join(' | ')); }
    /* i mezzi partono anche se si tocca subito il pulsante; le scene a fasi arrivano in fondo e ripartono */
    { const r = await p.evaluate(() => { const v = (id) => P.vai(P.Z.findIndex((z) => z.id === id)), t = () => document.getElementById('faseV').textContent, b = () => document.querySelector('#azione button').click(), o = [];
      v('dispersi'); b(); P.avanza(1); o.push(P.stato().pas > 0); P.avanza(70); o.push(/Rientrano/.test(t())); b(); P.avanza(2); o.push(!/Rientrano/.test(t()));
      v('scuola'); b(); P.avanza(85, 0); o.push(/via libera/.test(t())); b(); P.avanza(2); o.push(/Suona l’allarme/.test(t())); P.vai(null); return o; });
      ok(r.every(Boolean), n + 'fine e ricominciamento di dispersi e scuola: ' + r.join()); }
    /* mare e costa (02/01/2027): ruoli veri, numeri giusti, costa dichiarata di fantasia, scene che arrivano in fondo e ripartono; mareggiata e maremoto restano distinti */
    { const r = await p.evaluate(() => { const e = [], g = P.Z.filter((z) => ['annegamento', 'avaria', 'incendio-barca', 'mareggiata', 'maremoto', 'mare-inquinato'].includes(z.id)), t = () => document.getElementById('faseV').textContent, T = (z) => JSON.stringify([z, P.ruoli[z.id], P.casi[z.id]]);
      if (g.length !== 6) e.push('luoghi del mare: ' + g.length); if (!/costa di fantasia/.test(JSON.stringify(g))) e.push('la costa non è dichiarata di fantasia');
      for (const z of g) { const R = P.ruoli[z.id] || [], chi = (r) => R.filter((x) => x[0].includes(r)).map((x) => x[1]).join(' '); if (z.id !== 'mareggiata' && z.id !== 'maremoto' && !/1530/.test(T(z))) e.push(z.id + ': manca il 1530'); if (/viabilità|traffico|palett/.test(chi('Volontari') + chi('Misericordia'))) e.push(z.id + ': volontari sulla viabilità'); if (/illustrativ/i.test(T(z))) e.push(z.id + ': dicitura da togliere'); }
      for (const [id, s, fine] of [['annegamento', 90, /ambulanza parte/], ['avaria', 100, /Tutti a terra/], ['incendio-barca', 105, /fuoco è spento/], ['mareggiata', 65, /riaprono gli accessi/], ['maremoto', 85, /quando lo dicono le autorità/], ['mare-inquinato', 90, /chiazza è quasi sparita/]]) { const b = () => document.querySelector('#azione button').click(); P.vai(P.Z.findIndex((z) => z.id === id)); P.avanza(.3, 0); b(); P.avanza(.5, 0); const a = t(); P.avanza(s, 0); if (!fine.test(t())) e.push(id + ' non arriva in fondo: ' + t()); b(); P.avanza(.5, 0); if (t() !== a) e.push(id + ' non riparte: ' + t()); }
      const M = P.Z.find((z) => z.id === 'maremoto'), W = P.Z.find((z) => z.id === 'mareggiata'); if (!/terremoto/.test(M.si.join(' ')) || !/a piedi/.test(M.si.join(' ')) || /avviso meteo/.test(M.v) || !/avviso meteo/.test(W.i)) e.push('mareggiata e maremoto confusi'); P.vai(null); P.avanza(.2, 0); return e; });
      ok(!r.length, n + 'mare e costa: ' + r.join('; ')); }
    /* valanga: la persona passa dalla neve alla slitta, alla barella e nel vano; prima della partenza un sanitario è con lei e l'altro guida */
    { const r = await p.evaluate(() => { P.vai(P.Z.findIndex((z) => z.id === 'neve')); document.getElementById('due').click(); let v, n = 0; const e = [], fino = (t) => { while ((v = P.valanga()).t < t && n++ < 400) P.avanza(.25, 0); return v; };
      if (!fino(6).sullaSlitta) e.push('non è sulla slitta'); if (!fino(15.5).sullaBarella || v.sullaSlitta) e.push('non passa sulla barella'); fino(22.5); if (!v.nelVano || !v.sullaBarella || !v.persona || v.partita) e.push('nel vano senza sanitario o senza barella: ' + JSON.stringify(v)); if (!v.guida) e.push('nessuno va alla guida'); fino(30); if (!v.partita || v.aperta || v.persona) e.push('l’ambulanza non riparte chiusa'); P.vai(null); return e; });
      ok(!r.length, n + 'valanga: ' + r.join('; ')); }
    /* «Chi fa cosa?»: per ogni compito una divisa disegnata e un testo breve */
    { const r = await p.evaluate(() => { const no = []; P.Z.forEach((z, i) => { P.vai(i); const a = document.getElementById('ruoliApri'); if (!a || a.hidden) return; a.click(); const s = document.getElementById('ruoloSelect') || document.querySelector('#ruoliPannello select'); for (let k = 0; k < s.options.length; k++) { const g = document.querySelector('#ruoloSegno svg'), x = document.getElementById('ruoloVoce').textContent; if (!g || x.length < 40 || x.length > 330) no.push(z.id + ' ' + k + ' ' + x.length); const d = document.getElementById('ruoliDopo'); if (!d.disabled) d.click(); } a.click(); }); P.vai(null); return no; });
      ok(!r.length, n + 'compiti senza divisa o con testo fuori misura: ' + r.slice(0, 8).join(' | ')); }
    ok(await p.evaluate(() => { P.vai(3); const a = document.getElementById('scheda').getBoundingClientRect(), m = document.getElementById('mossa').getBoundingClientRect(); P.vai(null); return m.right <= a.left + 1 || a.right <= m.left + 1 || m.bottom <= a.top + 1 || a.bottom <= m.top + 1; }), n + 'la scheda copre i comandi');
    // suoni: nessuno prima del primo tocco, poi si spengono dal pannello e la scelta resta
    ok(await p.evaluate(() => !P.suoni().c), n + 'i suoni partono prima di un tocco');
    await p.click('#bSuoni'); ok(await p.evaluate(() => { const s = P.suoni(); return s.c && [...document.querySelectorAll('#pSuoni [aria-checked=true]')].length === 2; }), n + 'suoni non avviati');
    const pannello = await p.evaluate(() => [...document.querySelectorAll('#pSuoni button')].every((e) => { const r = e.getBoundingClientRect(); return r.height > 43.5 && [0.1, 0.9].every((x) => e.contains(document.elementFromPoint(r.x + r.width * x, r.y + r.height / 2))); })); ok(pannello, n + 'pannello dei suoni coperto o piccolo');
    await p.click('[data-s=musica]'); await p.click('[data-s=effetti]'); ok(await p.evaluate(() => localStorage.getItem('citta-musica') === '0' && localStorage.getItem('citta-effetti') === '0' && document.getElementById('bSuoni').classList.contains('muto')), n + 'i suoni non si spengono');
    await p.keyboard.press('Escape'); ok(await p.isHidden('#pSuoni'), n + 'il pannello dei suoni non si chiude');
    const piccoli = await p.evaluate(() => [...document.querySelectorAll('button')].filter((e) => e.offsetParent !== null || getComputedStyle(e).position === 'fixed').map((e) => [e.id || e.textContent, e.getBoundingClientRect()]).filter((x) => x[1].width && (x[1].width < 43.5 || x[1].height < 43.5)).map((x) => x[0] + ' ' + Math.round(x[1].width) + '×' + Math.round(x[1].height)));
    ok(!piccoli.length, n + 'comandi piccoli: ' + piccoli.join(', '));
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), n + 'pagina più larga dello schermo');
    ok(!errori.length, n + errori.join(' | ')); await c.close();
  }));
  
  { // persona dispersa: il recupero arriva in fondo anche se si preme il pulsante prima che partano i mezzi
    const c = await b.newContext({ viewport: { width: 700, height: 500 } }), p = await c.newPage(); p.setDefaultTimeout(600000);
    await p.addInitScript('self.__prova=1'); await p.goto(URL); await p.waitForFunction('window.cittaPronta');
    const k = await p.evaluate(() => { document.getElementById('aEsplora').click(); P.vai(P.Z.findIndex((z) => z.id === 'dispersi')); P.avanza(1); document.querySelector('#azione button').click(); P.avanza(40); return P.disperso(); });
    ok(k >= 1, 'persona dispersa: il recupero non arriva in fondo (' + k + ')'); await c.close();
  }
  { // «riduci movimento»: arresto cardiaco e persona dispersa mostrano una scena ferma con le persone, non un luogo vuoto (29/12/2026)
    const c = await b.newContext({ viewport: { width: 900, height: 700 }, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(600000);
    await p.addInitScript('self.__prova=1'); await p.goto(URL); await p.waitForFunction('window.cittaPronta');
    const r = await p.evaluate(async () => { document.getElementById('aEsplora').click(); const v = (id) => P.vai(P.Z.findIndex((z) => z.id === id)), o = {};
      v('defibrillatore'); await new Promise((f) => setTimeout(f, 300)); P.avanza(1); o.a = P.figure(); v('dispersi'); await new Promise((f) => setTimeout(f, 300)); P.avanza(1); o.d = P.figure(); return o; });
    ok(r.a.vittima && r.a.massaggio && r.a.dae && r.a.placche, 'riduci movimento: arresto cardiaco senza persone o senza DAE collegato ' + JSON.stringify(r.a));
    ok(r.d.disperso && r.d.squadra, 'riduci movimento: persona dispersa senza la persona o la squadra ' + JSON.stringify(r.d)); await c.close();
  }
  { // «Ricomincia» riporta il paziente e la persona dispersa all'inizio, anche a scena finita (29/12/2026)
    const c = await b.newContext({ viewport: { width: 900, height: 700 } }), p = await c.newPage(); p.setDefaultTimeout(600000);
    await p.addInitScript('self.__prova=1'); await p.goto(URL); await p.waitForFunction('window.cittaPronta');
    const r = await p.evaluate(async () => { document.getElementById('aEsplora').click(); const o = {}, salta = () => { const b = document.querySelector('#viag:not([hidden]) button'); if (b) b.click(); };
      for (const id of ['defibrillatore', 'dispersi']) { P.vai(P.Z.findIndex((z) => z.id === id)); await new Promise((f) => setTimeout(f, id === "defibrillatore" ? 14500 : 5000)); if (!P.Z.find((z) => z.id === id).go) document.querySelector('#azione button').click();
        for (let i = 0; i < (id === 'defibrillatore' ? 240 : 60); i++) { salta(); P.avanza(1, 0); } const fine = P.stato(); document.querySelector('#azione button').click(); P.avanza(.5); o[id] = [JSON.parse(JSON.stringify(fine)), JSON.parse(JSON.stringify(P.stato())), P.figure()]; if (id === 'defibrillatore') { P.avanza(22, 0); o.preme = P.figure().massaggio; } }
      return o; });
    const [fa, ia, fga] = r.defibrillatore, [fd, id2, fgd] = r.dispersi;
    ok(fa.rcpT >= .995 && ia.rcpT < .05 && fga.vittima && !fga.massaggio && r.preme, 'arresto cardiaco: «Ricomincia» non riporta all’inizio (prima si controlla la persona, poi si comincia a premere) ' + JSON.stringify(r.defibrillatore));
    ok(fd.dispT >= .995 && id2.dispT < .05 && fgd.disperso, 'persona dispersa: «Ricomincia» non riporta la scena all\'inizio ' + JSON.stringify(r.dispersi)); await c.close();
  }
  { // uscire a metà di una scena, anche mentre la barella sale in ambulanza: nella vista intera e in un altro luogo non resta niente. «Ricomincia» a metà riparte dalla prima fase
    const c = await b.newContext({ viewport: { width: 500, height: 400 } }), p = await c.newPage(); p.setDefaultTimeout(900000);
    await p.addInitScript('self.__prova=1'); await p.goto(URL); await p.waitForFunction('window.cittaPronta');
    const r = await p.evaluate(() => { document.getElementById('aEsplora').click(); const no = [], N = (id) => P.Z.findIndex((z) => z.id === id), testo = () => document.getElementById('faseV').textContent;
      const premi = () => (document.querySelector('#azione .tre button') || document.querySelector('#azione > button')).click();
      /* chi cammina o gioca nei luoghi compare e scompare per conto suo: non fa parte delle scene */
      const vis = () => { const m = new Map(); P.S.updateMatrixWorld(true); P.S.traverse((o) => { if (!(o.isMesh || o.isPoints) || o.isInstancedMesh) return; for (let v = o; v; v = v.parent) if (!v.visible) return; const e = o.matrixWorld.elements; if (e[13] < -20) return; let R = o; while (R.parent && R.parent !== P.S) R = R.parent; if (/^persona a /.test(R.name)) return; m.set(o.uuid, (R.name || o.name || 'oggetto') + ' ' + e[12].toFixed(1) + ',' + e[14].toFixed(1)); }); return m; };
      const fondo = (id) => { const m = new Map(); P.vai(id ? N(id) : null); for (let i = 0; i < 24; i++) { P.avanza(id ? .1 : 1.7, 0); for (const [k, v] of vis()) m.set(k, v); } return m; };
      const base = { vista: fondo(null), siccita: fondo('siccita') };
      const T = { treno: [3, 15], frana: [5, 20], alluvione: [20, 30], incidente: [20, 33, 40, 55, 70, 85], 112: [18, 26, 36, 45], grotta: [30, 45, 54, 60], dispersi: [25, 55], scuola: [20, 40, 70], 'incendio-casa': [20, 30], ospedale: [30, 45, 55, 58, 62], calore: [15, 45, 57, 60, 63, 70], defibrillatore: [60, 100, 120, 135, 140, 145], neve: [35, 45], elicottero: [30], ordigno: [30, 45], annegamento: [10, 30, 44, 60], avaria: [20, 32, 63], 'incendio-barca': [20, 40, 67], mareggiata: [12, 30], maremoto: [25, 45], 'mare-inquinato': [20, 45] };
      const apri = (id) => { P.vai(null); P.avanza(.2, 0); P.vai(N(id)); P.avanza(.3, 0); if (id === 'neve') document.getElementById('due').click(); else if (id !== 'alluvione') premi(); if (P.pa.id) P.parti(); };
      for (const id in T) for (const t of T[id]) for (const via of ['vista', 'siccita']) { apri(id); P.avanza(t, 0); P.vai(via === 'vista' ? null : N(via)); P.avanza(.3, 0); const resti = [...vis()].filter(([k]) => !base[via].has(k)).map((x) => x[1]), carichi = Object.keys(P.carichi); if (resti.length || carichi.length) no.push(id + ' dopo ' + t + ' s, in ' + via + ': ' + [...new Set(resti)].slice(0, 4).join('; ') + ' ' + carichi.join()); }
      /* Ricomincia: stesso testo e niente di già avvenuto, un secondo e mezzo dopo averlo premuto */
      /* arresto cardiaco: chi c'è dopo «Ricomincia» è chi c'era all'inizio, a qualunque punto del finale si prema (31/12/2026) */
      const chi = () => { let k = 0; P.S.traverse((o) => { if (!o.userData.figure) return; let v = o, r = o; while (v && v.visible) v = v.parent; if (v) return; while (r.parent !== P.S) r = r.parent; if (Math.hypot(r.position.x + 19, r.position.z - 51) < 7) k += o.userData.figure.length; }); return k; };
      apri('defibrillatore'); P.avanza(2, 0); const inizio = chi(); for (const u of [2, 24, 29, 32.5, 34.6, 36, 39, 45, 51, 60]) { apri('defibrillatore'); for (let i = 0; i < 6000 && P.stato().cuore.U < u; i++) P.avanza(.05, 0); premi(); P.avanza(2, 0); if (!inizio || chi() !== inizio) no.push('«Ricomincia» dell’arresto cardiaco al secondo ' + u + ' dei sanitari: ' + chi() + ' persone invece di ' + inizio); }
      for (const id of ['treno', 'incidente', 'grotta', 'dispersi', 'scuola', 'ospedale', 'calore', 'defibrillatore', 'elicottero', 'ordigno', 'caserme', 'annegamento', 'avaria', 'incendio-barca', 'mareggiata', 'maremoto', 'mare-inquinato']) { const tempi = T[id] || [20]; for (const t of tempi) { apri(id); P.avanza(60, 0); P.vai(null); P.avanza(.2, 0); P.vai(N(id)); P.avanza(.3, 0); premi(); P.avanza(1.5, 0); const primo = testo(); if (P.pa.id) P.parti(); P.avanza(t, 0); if (P.pa.s === 1) P.avanza(20, 0); premi(); P.avanza(1.5, 0); const c = P.cal(); if (testo() !== primo || Object.keys(P.carichi).length || c[0] > 2 || c[1] > 0) no.push('«Ricomincia» ' + id + ' dopo ' + t + ' s: «' + testo().slice(0, 60) + '» invece di «' + primo.slice(0, 60) + '» ' + Object.keys(P.carichi) + ' ' + c); } }
      P.vai(null); return no; });
    ok(!r.length, r.length + ' scene che lasciano resti o non ripartono:\n   ' + r.slice(0, 30).join('\n   ')); await c.close();
  }
  await b.close();
  // senza WebGL e senza JavaScript restano le indicazioni scritte
  const s = await chromium.launch({ args: ['--disable-gpu', '--disable-3d-apis'] });
  for (const js of [true, false]) {
    const c = await s.newContext({ javaScriptEnabled: js, viewport: { width: 1024, height: 768 } }), p = await c.newPage(); if (js) await p.addInitScript("self.audioCreati=0;const A=self.AudioContext;self.AudioContext=function(){self.audioCreati++;return new A()}"); await p.goto(URL); await p.waitForTimeout(2500);
    ok(await p.locator('#dett').isVisible(), 'versione testuale non visibile, JavaScript ' + js);
    if (js) ok(await p.locator('#tutto h3').first().isVisible(), 'versione testuale chiusa senza 3D');
    if (js) await p.mouse.click(500, 300); if (js) ok(await p.evaluate('audioCreati') === 0, 'senza 3D partono suoni che non si possono spegnere');
    await p.keyboard.press('Escape'); ok(await p.locator('#dett').isVisible(), 'senza 3D la versione testuale si può chiudere'); ok(!(await p.locator('#eChiudi').isVisible()), 'senza 3D resta il pulsante Chiudi'); await c.close();
  }
  await s.close();
  console.log(falliti ? falliti + ' problemi' : 'Città dell\'emergenza: tutto a posto'); process.exit(falliti ? 1 : 0);
})();
