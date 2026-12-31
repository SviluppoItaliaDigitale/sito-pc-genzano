/* Misure per la prova dei mezzi: gira dentro la pagina (la carica prova-citta.cjs). Ogni mezzo porta in userData.ruote le sue ruote e il suo ingombro.
   La superficie è quella vera: i triangoli visibili sotto la ruota. Vale solo se è una superficie da mezzi: strada, piazzola, piazzale, ponte o rampa
   (registro SUPERF di scena.js, scritto mentre le strade si disegnano). Un tetto, una tenda o un prato non vanno bene, anche se la ruota li tocca. */
self.MISURA = (() => {
  const P = self.P, TOL = .18; // ruote: scarto massimo dalla superficie, in unità della scena (un'auto è alta 0,82)
  /* mezzi che per scelta didattica non stanno su una strada */
  const ECCEZIONI = ['auto alluvionata', 'gommone', 'barca', 'elicottero', 'treno'];
  const vero = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const radice = (o) => { while (o.parent && o.parent !== P.S) o = o.parent; return o; };
  const per = (m, x, y, z) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
  const mol = (a, b) => { const r = []; for (let c = 0; c < 4; c++) for (let k = 0; k < 4; k++) r.push(a[k] * b[c * 4] + a[4 + k] * b[c * 4 + 1] + a[8 + k] * b[c * 4 + 2] + a[12 + k] * b[c * 4 + 3]); return r; };
  /* triangoli di un oggetto, in celle di 1 unità; si ricalcolano solo se l'oggetto si muove */
  const memoria = new WeakMap();
  const celle = (o) => {
    const e = o.matrixWorld.elements, chiave = e.map((x) => x.toFixed(3)).join(), v = memoria.get(o); if (v && v.chiave === chiave) return v;
    const g = o.geometry, p = g.attributes.position.array, ix = g.index && g.index.array, n = ix ? ix.length : p.length / 3, C = new Map(); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let i = 0; i < n; i += 3) {
      const t = []; for (let j = 0; j < 3; j++) { const a = (ix ? ix[i + j] : i + j) * 3; t.push(...per(e, p[a], p[a + 1], p[a + 2])); }
      const a0 = Math.min(t[0], t[3], t[6]), a1 = Math.max(t[0], t[3], t[6]), b0 = Math.min(t[2], t[5], t[8]), b1 = Math.max(t[2], t[5], t[8]); x0 = Math.min(x0, a0); x1 = Math.max(x1, a1); z0 = Math.min(z0, b0); z1 = Math.max(z1, b1);
      for (let u = Math.floor(a0); u <= Math.floor(a1); u++) for (let w = Math.floor(b0); w <= Math.floor(b1); w++) { const k = u * 1000 + w; let l = C.get(k); if (!l) C.set(k, l = []); l.push(t); }
    }
    const r = { chiave, C, x0, x1, z0, z1 }; memoria.set(o, r); return r;
  };
  const quota = (t, x, z) => { const d = (t[5] - t[8]) * (t[0] - t[6]) + (t[6] - t[3]) * (t[2] - t[8]); if (Math.abs(d) < 1e-9) return null; const a = ((t[5] - t[8]) * (x - t[6]) + (t[6] - t[3]) * (z - t[8])) / d, b = ((t[8] - t[2]) * (x - t[6]) + (t[0] - t[6]) * (z - t[8])) / d, c = 1 - a - b; return a < -1e-6 || b < -1e-6 || c < -1e-6 ? null : a * t[1] + b * t[4] + c * t[7]; };
  /* triangolo contro scatola centrata nell'origine: assi separatori */
  const tocca = (v, h) => {
    const sep = (ax, ay, az) => { const l = [0, 3, 6].map((i) => v[i] * ax + v[i + 1] * ay + v[i + 2] * az), r = h[0] * Math.abs(ax) + h[1] * Math.abs(ay) + h[2] * Math.abs(az); return Math.min(...l) > r || Math.max(...l) < -r; };
    if (sep(1, 0, 0) || sep(0, 1, 0) || sep(0, 0, 1)) return false;
    const e = [[v[3] - v[0], v[4] - v[1], v[5] - v[2]], [v[6] - v[3], v[7] - v[4], v[8] - v[5]], [v[0] - v[6], v[1] - v[7], v[2] - v[8]]], n = [e[0][1] * e[1][2] - e[0][2] * e[1][1], e[0][2] * e[1][0] - e[0][0] * e[1][2], e[0][0] * e[1][1] - e[0][1] * e[1][0]];
    if (sep(...n)) return false; for (const q of e) if (sep(0, -q[2], q[1]) || sep(q[2], 0, -q[0]) || sep(-q[1], q[0], 0)) return false; return true;
  };
  const elenco = () => { const mezzi = [], solidi = [], acque = [], tronchi = []; P.S.updateMatrixWorld(true);
    P.S.traverse((o) => { if (o.name === 'alberi') { const a = o.instanceMatrix.array; for (let i = 0; i < o.count; i++) if (a[i * 16 + 13] > -50) tronchi.push([a[i * 16 + 12], a[i * 16 + 13], a[i * 16 + 14], Math.hypot(a[i * 16], a[i * 16 + 2]) * .13]); return; } if (!o.isMesh || o.isInstancedMesh || !vero(o) || !o.geometry || o.geometry.attributes.aP) return; if (o.name === 'acqua') return acque.push(o); const m = o.material; const R = radice(o);
      if (o.userData.ruote) o.userData.ruote.forEach((r, i) => mezzi.push({ o, R, i, ...r, W: mol(o.matrixWorld.elements, r.M), nome: R.name || (o.userData.ruote.length > 1 || R === o ? 'fermo' : 'mezzo') }));
      if (m && (m.transparent && (m.opacity < .6 || m.isMeshBasicMaterial) || m.fog === false && !o.userData.ruote)) return; solidi.push(o); });
    return { mezzi, solidi, acque, tronchi }; };
  const nome = (m) => { const r = m.nome, w = m.W; return `${r}@${w[12].toFixed(1)},${w[14].toFixed(1)}`; };
  const uid = (m) => m.o.uuid + m.i, id = uid;
  /* violazioni di un istante: [tipo, mezzo, misura] */
  const spinta = (o) => { for (; o && o !== P.S; o = o.parent) if (!o.visible) return false; return !!o; };
  /* scena: l'elenco già fatto; mossi: solo i mezzi da ricontrollare (gli altri restano come ostacoli) */
  const istante = (scena, mossi) => { const { mezzi, solidi, acque, tronchi } = scena || elenco(), out = [], box = [];
    for (const m of mezzi) { if (ECCEZIONI.includes(m.R.name) || m.ing[4] === 'rovesciata' || m.R.userData.rimorchiata) continue; /* l'autocisterna dell'incidente chimico è coricata su un fianco */ const s = Math.hypot(m.W[0], m.W[1], m.W[2]); if (s < .3) continue; const cx = m.W[12], cz = m.W[14]; if (Math.hypot(cx, cz) > 89) continue;
      const box1 = () => { const [a, b, w] = m.ing, u = [m.W[0] / s, m.W[2] / s], l = Math.hypot(...u) || 1; box.push({ m, s, c: per(m.W, (a + b) / 2, 0, 0), u: [u[0] / l, u[1] / l], a: (b - a) / 2 * s - .03, w: (w - .05) * s }); };
      if (mossi && !mossi.has(id(m))) { box1(); continue; }
      const vicini = solidi.filter((q) => { if (!mossi) return true; const c = memoria.get(q); return !c || cx > c.x0 - 6 && cx < c.x1 + 6 && cz > c.z0 - 6 && cz < c.z1 + 6; }).filter((q) => !mossi || spinta(q)).map((q) => [q, celle(q)]).filter(([, c]) => cx > c.x0 - 3 && cx < c.x1 + 3 && cz > c.z0 - 3 && cz < c.z1 + 3), [a, b, w] = m.ing;
      const inv = (() => { const M = m.W, S2 = s * s; return (x, y, z) => { x -= M[12]; y -= M[13]; z -= M[14]; return [(x * M[0] + y * M[1] + z * M[2]) / S2, (x * M[4] + y * M[5] + z * M[6]) / S2, (x * M[8] + y * M[9] + z * M[10]) / S2]; }; })();
      const mio = (t) => { const c = inv((t[0] + t[3] + t[6]) / 3, (t[1] + t[4] + t[7]) / 3, (t[2] + t[5] + t[8]) / 3); return c[0] > a - .5 - (m.ing[5] || 0) && c[0] < (m.ing[3] || b + .3) && Math.abs(c[2]) < w + .3 && c[1] > -.02 && c[1] < 2.3; };
      /* la barella che sale nel vano, i tubi e gli attrezzi dei soccorritori accanto a un mezzo fermo, l'auto che sta salendo sul carro attrezzi */ const fermo = !mossi || m.fermo, proprio = (q) => { const R = radice(q); return m.R !== m.o && R === m.R || R.name === 'barella' || R.name === 'carico sul mezzo' || fermo && (q.name === 'tubo' || R.name === 'attrezzo' || /stabilizzatori|^scala dei/.test(R.name)) || R.userData.rimorchiata || m.R.name === 'auto sui binari' && R.name === 'sbarra del passaggio a livello'; };
      let su = 0, giu = 0, bagna = 0, prato = 0, sopraC = 0;
      for (const x of [m.l[0], m.l[m.l.length - 1]]) for (const z of [-m.w, m.w]) { const p = per(m.W, x, 0, z); let y = -1e9, sopra = 1e9;
        for (const [q, c] of vicini) { if (proprio(q)) continue; for (const t of c.C.get(Math.floor(p[0]) * 1000 + Math.floor(p[2])) || []) { if (q === m.o && mio(t) || q.name === 'neve sulla strada' || q.userData.ruote && radice(q) !== q) continue; const h = quota(t, p[0], p[2]); if (h === null) continue; if (h < p[1] + .42 * s) y = Math.max(y, h); else sopra = Math.min(sopra, h); } } if (p[1] - y > 3 && sopra < p[1] + 3) y = sopra; // sepolto
       
        const d = p[1] - y; su = Math.max(su, d); giu = Math.min(giu, d);
        if (y > -50) sopraC = Math.max(sopraC, y - P.suolo(p[0], p[2]));
        if (!P.superficie(p[0], p[2], .12) && !P.ponte(p[0], p[2])) prato++; }
      /* acqua sotto tutta l'impronta, non solo sotto le ruote: un mezzo a cavallo del fiume non passa */
      for (let i = 0; i <= 6; i++) for (let j = 0; j <= 4; j++) { const p = per(m.W, a + (b - a) * i / 6, 0, -w + 2 * w * j / 4); let ac = -1e9; for (const q of acque) for (const t of celle(q).C.get(Math.floor(p[0]) * 1000 + Math.floor(p[2])) || []) { const h = quota(t, p[0], p[2]); if (h !== null) ac = Math.max(ac, h); } if (ac < -1e8 || ac < p[1] - 4) continue; let y = -1e9; for (const [q, c] of vicini) if (!proprio(q)) for (const t of c.C.get(Math.floor(p[0]) * 1000 + Math.floor(p[2])) || []) { if (q === m.o && mio(t)) continue; const h = quota(t, p[0], p[2]); if (h !== null && h < p[1] + .42 * s) y = Math.max(y, h); } if (ac > y + .02) bagna = Math.max(bagna, ac - y); }
      if (su > TOL) out.push(['sospeso', nome(m), +Math.min(su, 99).toFixed(2), id(m)]); if (giu < -TOL) out.push(['interrato', nome(m), +(-giu).toFixed(2), id(m)]); if (sopraC > .22) out.push(['sopra un oggetto', nome(m), +sopraC.toFixed(2), id(m)]); if (prato) out.push(['fuori strada', nome(m), prato, id(m)]); if (bagna > .02) out.push(['in acqua', nome(m), +bagna.toFixed(2), id(m)]);
      /* scatola intera, da poco sopra il terreno al tetto; il terreno lo controllano le ruote */const cb = [(a + b) / 2, .72, 0], h = [(b - a) / 2 - .04, .53, w - .06]; let urto = null;
      const cc = per(m.W, cb[0], 0, 0); for (const [q, c] of vicini) { if (urto || q.name === 'terreno' || q.name === 'neve sulla strada' || proprio(q) || q.userData.ruote && q !== m.o && radice(q) !== q) continue; for (let u = Math.floor(cc[0] - 2.2); u <= cc[0] + 2.2 && !urto; u++) for (let v = Math.floor(cc[2] - 2.2); v <= cc[2] + 2.2 && !urto; v++) for (const t of c.C.get(u * 1000 + v) || []) { if ((q === m.o || m.ing[5]) && mio(t)) continue; const L = [0, 3, 6].flatMap((i) => { const k = inv(t[i], t[i + 1], t[i + 2]); return [k[0] - cb[0], k[1] - cb[1], k[2]]; }); if (tocca(L, h)) { urto = (radice(q).name || q.name || 'ostacolo') + ' ' + [0, 1, 2].map((i) => ((t[i] + t[i + 3] + t[i + 6]) / 3).toFixed(1)).join(','); break; } } }
      for (const [x, y, z, r] of tronchi) if (Math.abs(x - cx) < 3 && Math.abs(z - cz) < 3) { const k = inv(x, m.W[13], z), q = r / s; if (k[0] > a - q && k[0] < b + q && Math.abs(k[2]) < w + q && Math.abs(y - m.W[13]) < 2) urto = 'albero ' + x.toFixed(1) + ',0.0,' + z.toFixed(1); }
      if (urto) out.push(['contro', nome(m), urto, id(m)]);
      box1(); }
    for (let i = 0; i < box.length; i++) for (let j = i + 1; j < box.length; j++) { const p = box[i], q = box[j]; if (mossi && !mossi.has(id(p.m)) && !mossi.has(id(q.m))) continue; if (Math.abs(p.c[1] - q.c[1]) > .35 || p.m.R === q.m.R && p.m.R !== p.m.o) continue; const d = [q.c[0] - p.c[0], q.c[2] - p.c[2]]; if (Math.hypot(...d) > 5) continue;
      const assi = [p.u, [-p.u[1], p.u[0]], q.u, [-q.u[1], q.u[0]]], est = (k, n) => k.a * Math.abs(k.u[0] * n[0] + k.u[1] * n[1]) + k.w * Math.abs(-k.u[1] * n[0] + k.u[0] * n[1]); let pen = 1e9; for (const n of assi) pen = Math.min(pen, est(p, n) + est(q, n) - Math.abs(d[0] * n[0] + d[1] * n[1])); if (pen > .03) out.push(['due mezzi', nome(p.m) + ' + ' + nome(q.m), +pen.toFixed(2), id(p.m) + id(q.m)]); }
    return { n: box.length, out }; };
  /* figure umane: nessuna dentro i muri di una casa, dentro il fuoco o dentro un mezzo. Ogni figura porta il punto a metà del petto (userData.figure), ogni casa il suo
     volume (userData.case, disegnato da edificio() e interno()). Eccezioni: per nome del gruppo in scena, ognuna con il motivo; chi è disegnato con la stanza ci abita (casa: 1). */
  const DENTRO = {
    'famiglia sotto il tavolo': ['casa '], // terremoto: durante la scossa ci si ripara dentro casa
    'abitante alla finestra': ['casa '], // incendio in casa: scale piene di fumo, si aspetta alla finestra
    'Vigile del fuoco sulla scala': ['casa '], // incendio in casa: il cestello arriva al davanzale
    'chi si ripara dal temporale': ['casa '], 'famiglia al riparo in casa': ['casa '], // temporale e nube tossica: il riparo è la casa
    'scuola': ['casa '], 'Vigile del fuoco nelle aule': ['casa '], // evacuazione: si parte dalle aule, i Vigili le controllano
    'barella': ['ambulanza', 'mezzo'], 'persona della valanga': ['ambulanza'], 'sanitario nel vano': ['ambulanza', 'mezzo'], // chi sale nel vano dell'ambulanza
    'persona liberata dall’auto': ['mezzo'], // estricazione: esce dall'auto aperta dai Vigili del fuoco
    'equipaggio della sede': ['mezzo'] }; // caserme: l'equipaggio sale sul suo mezzo
  /* barella e persona: chi ci viene steso sopra o ne viene sollevato */
  const SOPRA = { 'persona liberata dall’auto': 1, 'persona del malore': 1, 'persona della valanga': 1, 'elisoccorso': 1 /* la barella sale in cabina accanto all'equipaggio */ };
  /* un mezzo su ruote gira solo avanzando: in ogni quarto di giro il centro percorre almeno AVANTI unità (un'ambulanza è lunga 2,7) e di lato non scivola */
  const AVANTI = 1.3, FERMI_ = /^(gommone|treno|elicottero|elisoccorso|drone|auto alluvionata)/;
  const gira90 = (s, da, ds) => { if (Math.abs(da) < .02 && ds < .002) return null; s.l.push([da, ds]); s.a += da; s.s += ds; while (s.l.length > 1 && Math.abs(s.a - s.l[0][0]) >= 90) { const [a, d] = s.l.shift(); s.a -= a; s.s -= d; } if (s.l.length > 400) { const [a, d] = s.l.shift(); s.a -= a; s.s -= d; } return Math.abs(s.a) >= 90 ? s.s : null; };
  const locale = (M, p) => { const s = M[0] * M[0] + M[1] * M[1] + M[2] * M[2], x = p[0] - M[12], y = p[1] - M[13], z = p[2] - M[14]; return [(x * M[0] + y * M[1] + z * M[2]) / s, (x * M[4] + y * M[5] + z * M[6]) / s, (x * M[8] + y * M[9] + z * M[10]) / s]; };
  const altezze = new WeakMap(), alto = (m) => { if (m.o.userData.ruote.length > 1) return .82; let h = altezze.get(m.o); if (h === undefined) { const p = m.o.geometry.attributes.position.array; h = 0; for (let i = 0; i < p.length; i += 3) h = Math.max(h, locale(m.M, [p[i], p[i + 1], p[i + 2]])[1]); altezze.set(m.o, h); } return h; };
  const ammessa = (R, dove) => (DENTRO[R.name] || []).some((d) => dove.includes(d));
  const figure = (scena) => { const { mezzi, solidi, tronchi } = scena || elenco(), out = [], F = [], C = [], fuochi = [];
    P.S.traverse((o) => { if (!(o.userData.figure || o.userData.case || /^fuoco/.test(o.name)) || !vero(o)) return; const E = o.matrixWorld.elements; if (/^fuoco/.test(o.name)) return fuochi.push(o);
      (o.userData.case || []).forEach((c) => C.push({ o, c, M: mol(E, c.M) })); (o.userData.figure || []).forEach((f, i) => { const W = mol(E, f.M), s = Math.hypot(W[0], W[1], W[2]); if (s > .3) F.push({ o, i, f, s, R: radice(o), p: per(W, 0, f.h, 0), b: per(W, 0, .1, 0) }); }); });
    for (const q of F) { const [x, y, z] = q.p; if (y < -20) continue; const chi = (q.R.name || 'figura') + '@' + x.toFixed(1) + ',' + z.toFixed(1), u = q.o.uuid + 'f' + q.i, no = (tipo, dove) => { if (!ammessa(q.R, dove)) out.push([tipo, chi, dove, u]); };
      for (const c of C) { if (Math.hypot(c.M[12] - x, c.M[14] - z) > 9) continue; const l = locale(c.M, q.p); if (Math.abs(l[0]) < c.c.w / 2 && Math.abs(l[2]) < c.c.d / 2 && l[1] > 0 && l[1] < c.c.h && !(q.f.casa && q.o.parent === c.o)) { no('figura in casa', 'casa ' + c.M[12].toFixed(0) + ',' + c.M[14].toFixed(0)); break; } }
      for (const o of fuochi) { const a = o.geometry.attributes, A = a.position.array, K = a.col.array; let n = 0; for (let i = 0; i < a.position.count; i++) if (K[i * 4 + 3] > .25 && Math.hypot(A[i * 3] - x, A[i * 3 + 2] - z) < .3 && Math.abs(A[i * 3 + 1] - y) < .6 * q.s) n++; if (n > 1) no('figura nel fuoco', o.name); }
      for (const [a, b, c, r] of tronchi) if (Math.hypot(a - x, c - z) < r + .1 && Math.abs(b - y) < 2) { no('figura nell’albero', 'albero'); break; }
      for (const m of mezzi) { if (Math.hypot(m.W[12] - x, m.W[14] - z) > 4 || q.R === m.R && q.R !== q.o) continue; const l = locale(m.W, q.p), [a, b, w] = m.ing; if (l[0] > a + .08 && l[0] < b - .08 && Math.abs(l[2]) < w - .08 && l[1] > .1 && l[1] < alto(m) - .08) { no('figura nel mezzo', m.nome); break; } } }
    /* barelle: il piano con la persona non attraversa muri, colonne, segnali o altri mezzi. Nel vano dell'ambulanza ci entra per davvero. */
    P.S.children.forEach((g) => { if (g.name !== 'barella' || !vero(g)) return; const W = g.matrixWorld.elements, x = W[12], z = W[14], fatti = new Set(); if (W[13] < -20) return;
      /* barella contro persona: il corpo di chi è in piedi, in ginocchio o seduto non sta dentro il piano della barella. Chi la spinge e chi cammina accanto sono fuori dal piano,
         quindi non serve escluderli; chi è disegnato con la barella ci sta sopra. Eccezioni per nome in SOPRA. */
      for (const q of F) { if (q.R === g || SOPRA[q.R.name] || Math.hypot(q.p[0] - x, q.p[2] - z) > 1.2) continue; const l = locale(W, q.p), b = locale(W, q.b); if (b[1] > .75 || l[1] < .15) continue; if ([l, b].some((v) => Math.abs(v[0]) < .25 + .13 * q.s && Math.abs(v[2]) < .68 + .13 * q.s)) out.push(['barella contro persona', 'barella@' + x.toFixed(1) + ',' + z.toFixed(1), (q.R.name || 'figura') + ' ' + q.p[0].toFixed(1) + ',' + q.p[1].toFixed(1) + ',' + q.p[2].toFixed(1), g.uuid + q.o.uuid + q.i]); }
      for (const q of solidi) { if (!vero(q)) continue; /* nascosto dopo l'ultimo elenco */ const R = radice(q); if (R === g || q.name === 'terreno' || /^neve/.test(q.name) || /^(ambulanza|elisoccorso|attrezzo|persona |fune)/.test(R.name) /* ci sale davvero; sono la persona che ci si stende e la corda che la solleva */) continue; const c = celle(q); if (x < c.x0 - 1 || x > c.x1 + 1 || z < c.z0 - 1 || z > c.z1 + 1) continue;
        for (let u = Math.floor(x - .7); u <= x + .7; u++) for (let v = Math.floor(z - .7); v <= z + .7; v++) for (const t of c.C.get(u * 1000 + v) || []) { const L = [0, 3, 6].flatMap((i) => { const k = locale(W, [t[i], t[i + 1], t[i + 2]]); return [k[0], k[1] - .52, k[2]]; }); if (!tocca(L, [.2, .09, .58])) continue; const cosa = R.name || q.name || 'oggetto'; if (fatti.has(cosa)) continue; fatti.add(cosa); out.push(['barella contro', 'barella@' + x.toFixed(1) + ',' + z.toFixed(1), cosa + ' ' + [0, 1, 2].map((i) => ((t[i] + t[i + 3] + t[i + 6]) / 3).toFixed(1)).join(','), g.uuid]); } } });
    return { n: F.length, out }; };
  /* un luogo intero: andata, sosta, azione e rientro. Ogni violazione una volta sola, con la misura peggiore e il secondo in cui si vede */
  const FASI = { elicottero: 90, ospedale: 90, incidente: 195, ordigno: 100, grotta: 95, caserme: 60, incendio: 110, scuola: 110, dispersi: 95, defibrillatore: 80, calore: 80, blackout: 90 }, UNA = ['scuola', 'dispersi', 'defibrillatore', 'incendio', 'allerta', 'calore'], PRIMA = ['neve', '112', 'ricovero', 'gas', 'scuola', 'animali', 'dispersi'], EVENTI = ['elicottero', 'ospedale', 'incidente', 'ordigno', 'grotta', 'caserme'];
  /* il tempo avanza a passi di 0,05 secondi, come nel gioco. A ogni passo si ricontrolla ogni mezzo che si è mosso (fra due controlli fa meno strada della sua
     lunghezza: nessun ostacolo resta saltato); ogni mezzo secondo tutta la scena, compresi i mezzi fermi e i rimorchi. */
  const fase = () => { const p = P.pa; return !p.id ? 'scena' : p.s === 0 ? 'prima della partenza' : p.s === 1 ? 'andata' : p.z > 0 ? 'rientro' : 'sul posto'; };
  let cielo = null; const ARRIVO = 25; const luogo = (id, passo = .05, vedi) => { const n = P.Z.findIndex((z) => z.id === id), z = P.Z[n], tutte = new Map(), ogni = Math.max(1, Math.round(.5 / passo)); const giri = new Map(); let t = 0, istanti = 0, massimo = 0, persone = 0, scena = null, k0 = 0, viaggio = 0, visti = new Map(), scambi = new Set(); const minGiro = [];
    const segna = (out) => { for (const [k, m, v, u] of out) { /* ogni ostacolo diverso è una voce a parte: il primo urto non nasconde i successivi */ const o = /(-?\d+)\.\d+,-?\d+\.\d+,(-?\d+)/.exec(String(v)), q = k + u + (o ? Math.round(o[1] / 3) + ',' + Math.round(o[2] / 3) : ''), w = tutte.get(q); if (!w || typeof v === 'number' && v > w[2]) tutte.set(q, [k, m, v, t, fase()]); } };
    /* un mezzo che si muoveva e non si vede più, o che compare già sulla strada: va bene solo alla sede, in un parcheggio, oltre il bordo della città,
       oppure se nello stesso istante e nello stesso punto un altro modello dello stesso mezzo prende il suo posto (per esempio l'ambulanza con i portelloni aperti) */
    const lontano = (a) => Math.hypot(a.x, a.z) >= 84 || P.sede(a.x, a.z), cambio = (a, M, N) => { for (const [u, b] of M) if (!N.has(u) && Math.hypot(a.x - b.x, a.z - b.z) < 1.2) return true; return false; };
    const spariti = (ora) => { for (const [u, a] of visti) if (!ora.has(u) && !lontano(a) && !cambio(a, ora, visti)) segna([[a.corre ? 'sparito' : 'tolto', a.nome, 'in vista', u]]); if (visti.size) for (const [u, a] of ora) if (!visti.has(u) && !lontano(a) && !cambio(a, visti, ora)) segna([['comparso', a.nome, 'in vista', u]]); };
    const gira = (s) => { for (let i = 0; i < Math.round(s / passo); i++) { P.avanza(passo, 0); t += passo; istanti++; P.S.updateMatrixWorld(true); const tutto = !scena || k0++ % ogni === 0; if (tutto) scena = elenco(); else { for (const m of scena.mezzi) m.W = mol(m.o.matrixWorld.elements, m.M); if (scena.mezzi.some((m) => !vero(m.o))) scena = elenco(); }
        const ora = new Map(), mossi = new Set(); for (const m of scena.mezzi) { const u = uid(m), p = visti.get(u), x = m.W[12], z1 = m.W[14], y = m.W[13], r = Math.atan2(m.W[2], m.W[0]), d = p ? Math.hypot(x - p.x, y - p.y, z1 - p.z) : 0; if (!p || d > .004 || Math.abs(r - p.r) > .004) mossi.add(u); m.fermo = !p || d <= .004; ora.set(u, { x, y, z: z1, r, nome: nome(m), rim: m.R.userData.rimorchiata, corre: d > .02 || p && p.corre && d > .001 }); if (!p) ora.get(u).corre = false; }
        /* niente scatti: in 0,05 secondi un mezzo non fa mezzo giro e non salta da un posto all'altro */
        for (const [u, a] of ora) { const p = visti.get(u); if (!p || /^(gommone|treno|elicottero|elisoccorso)/.test(a.nome)) continue; const g = Math.abs(Math.atan2(Math.sin(a.r - p.r), Math.cos(a.r - p.r))) * 57.3, d = Math.hypot(a.x - p.x, a.z - p.z); if (g > 17) segna([['scatto', a.nome, +g.toFixed(0), u]]); if (d > 1.6) segna([['salto', a.nome, +d.toFixed(1), u]]);
          if (FERMI_.test(a.nome) || a.rim) { giri.delete(u); continue; } let s = giri.get(u); if (!s) giri.set(u, s = { l: [], a: 0, s: 0 }); const q = gira90(s, Math.atan2(Math.sin(a.r - p.r), Math.cos(a.r - p.r)) * 57.3, d); if (q !== null && q < AVANTI) segna([['gira sul posto', a.nome, 'un quarto di giro in ' + q.toFixed(2), u]]); if (q !== null) minGiro.push([+q.toFixed(2), a.nome, +t.toFixed(1)]); }
        for (const u of giri.keys()) if (!ora.has(u) || !visti.has(u)) giri.delete(u);
        spariti(ora); visti = ora;
        /* i mezzi chiamati devono esserci e vedersi per tutto il viaggio e sul posto */
        const pa = P.pa, sost = (i) => { const f = pa.f[i], q = 'v' + pa.id + i; if (scambi.has(q)) return true; for (const a of ora.values()) if (Math.hypot(a.x - f.g.position.x, a.z - f.g.position.z) < 1.2) { scambi.add(q); return true; } return false; }; if (pa.id && pa.f && pa.s === 1) scambi.clear(); if (pa.id && pa.f && pa.s) P.SPED[pa.id].m.forEach((a, i) => { const f = pa.f[i], q = pa.id + ' ' + a[0]; if (f.mancante) segna([['mancante', q, 'nessun percorso', q + i]]); else if (!vero(f.g) && !(a.fisso && vero(a.fisso)) && !sost(i) && !(pa.rientri && pa.rientri[i] && pa.rientri[i].fine)) segna([['nascosto', q, 'non si vede', q + i]]); }); const r = tutto ? istante(scena) : mossi.size ? istante(scena, mossi) : { n: 0, out: [] }; massimo = Math.max(massimo, r.n);
        /* mai due mezzi aerei nello stesso punto */ if (!cielo) { cielo = []; P.S.traverse((o) => { if (/^(drone|elicottero|elisoccorso)$/.test(o.name)) cielo.push(o); }); } { const su = cielo.filter(vero).map((o) => [o.name, o.matrixWorld.elements]); for (let i = 0; i < su.length; i++) for (let j = i + 1; j < su.length; j++) { const a = su[i][1], b = su[j][1], d = Math.hypot(a[12] - b[12], a[13] - b[13], a[14] - b[14]); if (d < 6) segna([['mezzi aerei vicini', su[i][0] + ' + ' + su[j][0], +d.toFixed(1), 'cielo' + i + j]]); } }
        /* chi è partito deve arrivare: due mezzi che si aspettano a vicenda restano fermi per sempre */ viaggio = P.pa.s === 1 ? viaggio + passo : 0; if (viaggio > ARRIVO) segna([['bloccato', P.pa.id, 'non arriva entro ' + ARRIVO + ' s', 'arrivo']]); if (vedi) vedi(t, scena); segna(r.out); if (istanti % 3 === 0) { const f = figure(scena); persone = Math.max(persone, f.n); segna(f.out); } } }, /* un altro episodio dello stesso luogo è una scena nuova: si ricomincia a contare da lì */ premi = (i = 0) => { visti = new Map(); scena = null; const b = document.querySelectorAll('#azione > button, #azione .tre button')[i]; if (b) b.click(); };
    P.vai(n); P.avanza(.1, 0); /* il luogo lasciato rimette a posto i suoi mezzi nel primo istante */ gira(1);
    if (id === 'treno') for (let k = 0; k < 3; k++) { premi(k); if (!k) P.parti(); gira(28); }
    else { if (EVENTI.includes(id)) premi(); else if (z.on && !PRIMA.includes(id) && id !== 'incendio') P.attiva(n, 1); if (P.pa.id) P.parti(); gira(FASI[id] || 45);
      if (id === 'neve') { premi(1); gira(36); premi(1); }
      if (z.range) { const a = document.getElementById('acqua'); a.value = 0; a.dispatchEvent(new Event('input')); } else if (z.on && !UNA.includes(id) && !EVENTI.includes(id)) P.attiva(n, 0);
      gira(id === '112' ? 135 : P.pa.id ? 45 : 5); }
    const s = P.pa.id; P.vai(null); return { id, istanti, mezzi: massimo, persone, partenze: s, giro: minGiro.sort((a, b) => a[0] - b[0]).slice(0, 400), violazioni: [...tutte.values()].map(([k, m, v, t, f]) => [k, m, v, 't ' + t.toFixed(1), f]) }; };
  return { istante, figure, DENTRO, SOPRA, gira90, AVANTI, luogo, elenco, TOL, ECCEZIONI, quota, celle };
})();
