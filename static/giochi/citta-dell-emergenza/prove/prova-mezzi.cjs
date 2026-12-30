// Prova dei mezzi della «Città dell'emergenza»: in tutti i luoghi, a passi di 0,05 secondi, nessun mezzo esce di strada, attraversa un oggetto,
// un altro mezzo o l'acqua, compare o sparisce in vista, si gira di scatto o resta bloccato (misure in mezzi.js). Prima si rompe la scena apposta:
// ogni errore messo a mano deve essere trovato, altrimenti la prova non vale. Poi il treno: dove si ferma, quando riparte, anche alla seconda piena.
// Uso: servire static/ e lanciare node static/giochi/citta-dell-emergenza/prove/prova-mezzi.cjs [indirizzo] [luogo,luogo|guasti]
const path = require('path'), { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const URL = (process.argv[2] || 'http://127.0.0.1:8882') + '/giochi/citta-dell-emergenza/', SOLO = process.argv[3], PAGINE = +process.env.PAGINE || 3;
let falliti = 0; const no = (m) => { falliti++; console.log('NO  ' + m); };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const apri = async () => { const p = await (await b.newContext({ viewport: { width: 500, height: 400 } })).newPage(); p.setDefaultTimeout(600000); p.on('pageerror', (e) => no('errore nella pagina: ' + e.message)); await p.addInitScript('self.__prova=1'); await p.goto(URL); await p.waitForFunction('window.cittaPronta'); await p.evaluate(() => document.getElementById('aEsplora').click()); await p.addScriptTag({ path: path.join(__dirname, 'mezzi.js') }); return p; };
  /* 1. guasti messi apposta: [nome, violazione attesa, che cosa si rompe] */
  if (!SOLO || SOLO === 'guasti') { const p = await apri();
    const r = await p.evaluate(() => { const esiti = [], id = 'siccita', n = P.Z.findIndex((z) => z.id === id);
      const su = () => { const n = P.Z.findIndex((z) => z.id === 'scuola'); P.vai(null); P.avanza(.1); P.vai(n); P.avanza(1); P.parti(); for (let i = 0; i < 40 && P.pa.s === 1; i++) P.avanza(1); P.S.updateMatrixWorld(true); const f = P.pa.f.find((f) => f.g.visible); if (!f) throw new Error('nessun mezzo sul posto'); return f.g; };
      const cima = (x, z) => { let y = -99; for (const q of MISURA.elenco().solidi) { if (q.userData.ruote) continue; for (const t of MISURA.celle(q).C.get(Math.floor(x) * 1000 + Math.floor(z)) || []) { const h = MISURA.quota(t, x, z); if (h !== null) y = Math.max(y, h); } } return y; };
      const tipi = (g) => { P.S.updateMatrixWorld(true); const e = MISURA.istante(), suoi = new Set(); g.traverse((o) => suoi.add(o.uuid)); return [...new Set(e.out.filter((v) => [...suoi].some((u) => String(v[3]).includes(u))).map((v) => v[0]))]; };
      const prova = (nome, atteso, fai, dopo) => { const g = su(), prima = tipi(g); fai(g); const t = tipi(g); if (dopo) dopo(); esiti.push([nome, atteso, prima.join(), t.join(), !prima.length && t.includes(atteso)]); };
      /* sul tetto: il punto più alto entro 40 unità dal centro, sopra una casa */
      prova('mezzo sul tetto', 'sopra un oggetto', (g) => { let m = [0, 0, 0]; for (let x = -10; x <= 10; x += .5) for (let z = -12; z <= 10; z += .5) { const y = cima(x, z) - P.suolo(x, z); if (y > m[2] && y < 9) m = [x, z, y]; } g.position.set(m[0], cima(m[0], m[1]) + .03, m[1]); g.rotation.set(0, 0, 0); });
      /* a cavallo del fiume: ruote all'altezza degli argini, acqua in mezzo */
      prova('mezzo a cavallo del fiume', 'in acqua', (g) => { const e = MISURA.elenco(); let c = null; for (const q of e.acque) { const k = MISURA.celle(q); for (const l of k.C.values()) for (const t of l) { const x = (t[0] + t[3] + t[6]) / 3, z = (t[2] + t[5] + t[8]) / 3, y = (t[1] + t[4] + t[7]) / 3; if (!c && cima(x, z) < y - .3 && Math.hypot(x, z) < 60 && y > 0) c = [x, y, z]; } } g.position.set(c[0], c[1] + .8, c[2]); g.rotation.set(0, 0, 0); });
      let sasso; const metti = (x, y, z, l, h) => { let m = 0; P.S.traverse((o) => { if (!m && o.isMesh && !o.isInstancedMesh && o.material && !o.material.transparent) m = o; }); const G = new m.geometry.constructor(), A = m.geometry.attributes.position.constructor, B = Object.getPrototypeOf(A) !== Object.getPrototypeOf(Object) && A.name ? A : A, v = [], q = [[-1, 0, -1], [1, 0, -1], [1, 0, 1], [-1, 0, 1], [-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]].map(([a, b, c]) => [a * l, b * h, c * l]); for (const f of [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7]]) for (const k of [0, 1, 2, 0, 2, 3]) v.push(...q[f[k]]); G.setAttribute('position', new B(new Float32Array(v), 3)); sasso = new m.constructor(G, m.material); sasso.position.set(x, y, z); P.S.add(sasso); };
      prova('ostacolo basso fra le ruote', 'contro', (g) => metti(g.position.x, g.position.y, g.position.z, .12, .32), () => P.S.remove(sasso));
      prova('mezzo sul prato', 'fuori strada', (g) => { for (let x = 10; x < 70; x += 1) for (let z = 20; z < 70; z += 1) if (![[0, 0], [2.4, 0], [-2.4, 0], [0, 2], [0, -2]].some(([a, c]) => P.superficie(x + a, z + c, .5))) { g.position.set(x, P.suolo(x, z) + .03, z); g.rotation.set(0, 0, 0); return; } });
      prova('mezzo sospeso', 'sospeso', (g) => { g.position.y += .4; });
      prova('mezzo affondato', 'interrato', (g) => { g.position.y -= .4; });
      prova('due mezzi nello stesso punto', 'due mezzi', (g) => { const a = P.flotta('coc', 0, P.SPED.coc.m[0]).g; a.visible = true; a.position.copy(g.position); a.rotation.copy(g.rotation); a.position.x += .6; }, () => { P.flotta('coc', 0, P.SPED.coc.m[0]).g.visible = false; });
      /* figure e barelle: una persona nella stanza in fiamme, una nel fuoco, una dentro un mezzo, una in un albero; una barella contro un muro */
      const fig = (nome, atteso, fai) => { P.vai(P.Z.findIndex((z) => z.id === 'incendio-casa')); P.avanza(.1); P.parti(); for (let i = 0; i < 60 && P.pa.s === 1; i++) P.avanza(1, 0); P.avanza(4, 0); P.S.updateMatrixWorld(true); const prima = MISURA.figure().out.length, w = P.pa.f.find((f) => f.e.length).e[0]; w.f.visible = true; const nota = w.f.position.clone(); const altro = fai(w.f.position); P.S.updateMatrixWorld(true); const t = [...new Set(MISURA.figure().out.map((v) => v[0]))]; w.f.position.copy(nota); if (altro) altro(); esiti.push([nome, atteso, prima ? prima + ' prima' : '', t.join(), !prima && t.includes(atteso)]); };
      fig('soccorritore nella stanza in fiamme', 'figura in casa', (p) => { p.set(14.8, 3.74, 48.5); });
      fig('persona nel fuoco', 'figura nel fuoco', (p) => { let f; P.S.traverse((o) => { if (o.name === 'fuoco nella casa') f = o; }); const a = f.geometry.attributes, i = [...Array(a.position.count).keys()].sort((x, y) => a.col.array[y * 4 + 3] - a.col.array[x * 4 + 3])[0]; for (let k = 0; k < 6; k++) { a.position.array.set([15, 6, 48.4], k * 3); a.col.array[k * 4 + 3] = .6; } void i; p.set(15, 5.4, 48.4); });
      fig('persona dentro un mezzo', 'figura nel mezzo', (p) => { const g = P.pa.f[0].g.position; p.set(g.x, g.y, g.z); });
      fig('persona dentro un albero', 'figura nell’albero', (p) => { const t = MISURA.elenco().tronchi[0]; p.set(t[0], t[1], t[2]); });
      fig('barella contro un muro', 'barella contro', () => { let b; P.S.children.forEach((o) => { if (!b && o.name === 'barella') b = o; }); const v = b.visible, q = b.position.clone(); b.visible = true; b.position.set(13.95, 3.75, 49.4); return () => { b.visible = v; b.position.copy(q); }; });
      /* guasti lungo il viaggio: si provano con la misura intera di un luogo */
      const viaggio = (nome, atteso, fai, dopo) => { let fatto = 0; const r = MISURA.luogo(id, .05, (t) => { if (P.pa.s === 1 && t > 6) { fai(fatto); fatto++; } }); if (dopo) dopo(); const t = [...new Set(r.violazioni.map((v) => v[0]))]; esiti.push([nome, atteso, '', t.join(), t.includes(atteso)]); };
      viaggio('mezzo nascosto in viaggio', 'nascosto', (k) => { if (!k) Object.defineProperty(P.pa.f[0].g, 'visible', { configurable: true, get: () => false, set() {} }); }, () => { delete P.flotta(id, 0, P.SPED[id].m[0]).g.visible; P.flotta(id, 0, P.SPED[id].m[0]).g.visible = false; });
      viaggio('salto da un punto all’altro', 'salto', (k) => { if (!k) P.pa.t += 1.5; });
      viaggio('mezzo che non arriva mai', 'bloccato', () => { P.pa.f[0].rit += .05; });
      const f0 = P.flotta(id, 0, P.SPED[id].m[0]); f0.mancante = true; viaggio('mezzo senza percorso', 'mancante', () => {}); f0.mancante = false;
      const pulito = MISURA.luogo(id); esiti.push(['senza guasti', 'niente', '', pulito.violazioni.map((v) => v[0]).join(), !pulito.violazioni.length]);
      P.vai(null); return esiti; });
    for (const [nome, atteso, prima, t, ok] of r) if (!ok) no(`guasto non trovato: ${nome}, atteso «${atteso}», trovato «${t}», prima «${prima}»`);
    console.log(r.length + ' guasti messi apposta, ' + r.filter((x) => x[4]).length + ' trovati');
    /* 2. il treno e la piena */
    const e = await p.evaluate(() => { const no = [], n = P.Z.findIndex((z) => z.id === 'alluvione'); let tr = null; P.S.traverse((o) => { if (o.name === 'treno') tr = o; });
      const lim = () => { tr.updateMatrixWorld(true); let a = 1e9, z = -1e9; tr.traverse((o) => { if (!o.isMesh) return; const c = MISURA.celle(o); a = Math.min(a, c.x0); z = Math.max(z, c.x1); }); return [a, z]; };
      P.vai(n); P.avanza(1); for (const giro of ['prima', 'seconda']) { P.attiva(n, 1); if (P.pa.s === 0) P.parti(); let fermo = 0, x = tr.position.x;
        for (let i = 0; i < 300; i++) { P.avanza(.1); const d = Math.abs(tr.position.x - x); x = tr.position.x; if (d > 1.2) no.push(giro + ' piena: il treno salta di ' + d.toFixed(1)); fermo = d < .001 ? fermo + 1 : 0; if (P.Z[n].q >= .35 && d >= .001) { no.push(giro + ' piena: l’acqua sale con il treno in movimento'); break; } }
        const [a, z] = lim(); if (fermo < 100) no.push(giro + ' piena: il treno non si ferma'); if (a < 53.6 && z > 51.25) no.push(giro + ' piena: il treno fermo occupa il passaggio a livello (' + a.toFixed(1) + ' ' + z.toFixed(1) + ')'); if (a < 34) no.push(giro + ' piena: il treno fermo è sul ponte (' + a.toFixed(1) + ')');
        P.attiva(n, 0); const x0 = tr.position.x; P.avanza(12); if (Math.abs(tr.position.x - x0) > .01) no.push(giro + ' piena: il treno riparte prima dei controlli'); P.avanza(25); if (Math.abs(tr.position.x - x0) < 5) no.push(giro + ' piena: il treno non riparte'); }
      /* i mezzi partono mentre il treno frena (LIM lente, chi preme subito): la frenata finisce e nessuno resta fermo alle sbarre */
      for (const s of [.3, .8, 1.5, 2.5]) { const m = P.Z.findIndex((z) => z.id === 'treno'); P.vai(null); P.avanza(.2, 0); P.vai(m); P.avanza(.2, 0); document.querySelector('#azione .tre button').click(); P.avanza(s, 0); P.parti(); P.avanza(34, 0); const [a, z] = lim(); if (P.pa.s !== 2) no.push('mezzi partiti dopo ' + s + ' s: ancora fermi dopo 34 s'); if (a < 53.6 && z > 51.25) no.push('mezzi partiti dopo ' + s + ' s: il treno resta sul passaggio a livello'); }
      /* riaprire l'alluvione dopo averla lasciata a metà: il rimorchio dell'idrovora riparte dietro al fuoristrada, non addosso */
      for (const s of [3, 8, 20, 50, 58, 66, 74, 90]) { const m = P.Z.findIndex((z) => z.id === 'alluvione'), a = document.getElementById('acqua'), va = (v) => { a.value = v; a.dispatchEvent(new Event('input')); }; const via = () => { P.vai(m); P.avanza(.2, 0); P.attiva(m, 1); P.parti(); };
        P.vai(null); P.avanza(.2, 0); via(); P.avanza(Math.min(s, 45), 0); if (s > 45) { va(0); P.avanza(s - 45, 0); } P.vai(null); P.avanza(.2, 0); via(); for (let i = 0; i < 12; i++) { P.avanza(.5, 0); for (const v of MISURA.istante().out) no.push('alluvione riaperta dopo ' + s + ' s: ' + v.slice(0, 3).join(' | ')); } }
      P.vai(null); return [...new Set(no)]; });
    e.forEach((x) => no('treno e rimorchio, ' + x)); await p.context().close(); }
  /* 3. tutti i luoghi */
  if (SOLO !== 'guasti') { const uno = await apri(), ids = SOLO ? SOLO.split(',') : await uno.evaluate(() => P.Z.map((z) => z.id)), coda = ids.slice(); let fatti = 0;
    await Promise.all(Array.from({ length: Math.min(PAGINE, ids.length) }, async (_, k) => { const p = k ? await apri() : uno; for (let id; (id = coda.shift());) { const r = await p.evaluate((x) => MISURA.luogo(x), id); fatti++; console.log(`${id}: ${r.violazioni.length} (${r.istanti} istanti, ${r.mezzi} mezzi)`); if (r.mezzi < 15) no(id + ': misurati solo ' + r.mezzi + ' mezzi'); r.violazioni.forEach((v) => no(id + ': ' + v.join(' | '))); } await p.context().close(); }));
    if (!SOLO && fatti !== 31) no('luoghi misurati: ' + fatti); }
  await b.close(); console.log(falliti ? falliti + ' problemi' : 'Mezzi: tutto a posto'); process.exit(falliti ? 1 : 0);
})().catch((e) => { console.log('FALLITA ' + e.message); process.exit(1); });
