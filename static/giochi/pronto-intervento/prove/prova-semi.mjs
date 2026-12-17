// prova-semi.mjs: prova da Node del simulatore «Pronto intervento». Uso: node prove/prova-semi.mjs [numero_semi=1000] [partite_complete=10]
// 1) per ogni seme genera un turno e controlla che sia fattibile: tre interventi raggiungibili, per ognuno almeno un mezzo del Gruppo idoneo
//    che ci arriva con il suo accesso, tempo abbastanza largo, radio con «cambio», nessun turno uguale ai 6 precedenti;
// 2) controlla che i passi sul posto esistano per ogni tipo e che ogni errore abbia il suo testo spiegato;
// 3) gioca turni interi con un pilota automatico: mezzo giusto, risposte radio giuste e passi giusti (deve vincere), poi mezzo e passi sbagliati.
import fs from 'fs';
const B = new URL('../../motore-castelli/', import.meta.url).pathname, P = new URL('../', import.meta.url).pathname;
const J = (b, f) => JSON.parse(fs.readFileSync(b + 'dati/' + f + '.json'));
const fondi = (a, b) => (Array.isArray(b) || b === null || typeof b !== 'object' || typeof a !== 'object' || a === null || Array.isArray(a)) ? b : Object.keys(b).reduce((o, k) => { o[k] = k in a ? fondi(a[k], b[k]) : b[k]; return o; }, Object.assign({}, a));
const { costruisciMondo } = await import(B + 'js/mondo.js');
const { Simulazione } = await import(B + 'js/sim.js');
const { generaTurno, firma, idoneo, TIPI } = await import(P + 'js/generatore.js');
const { passiDi, dopoCreazione } = await import(P + 'js/pronto.js');
const regole = fondi(J(B, 'regole'), J(P, 'regole'));
const dati = { superfici: J(B, 'superfici'), mezzi: fondi(J(B, 'mezzi'), J(P, 'mezzi')), regole, meteo: J(B, 'meteo'), testi: fondi(J(B, 'testi'), J(P, 'testi')) };
dati.mondo = costruisciMondo(J(B, 'mondo'), dati.superfici, regole);
const M = dati.mondo, G = M.grafo, MEZZI = dati.mezzi.mezzi, T = dati.testi;
const N = +process.argv[2] || 1000, GIOCATE = process.argv[3] === undefined ? 10 : +process.argv[3];
let ko = 0; const firme = [], tipi = {}, giornate = {}, comuni = new Set();
const falli = (m) => { ko++; console.log('KO', m); };
const ammesso = (acc) => (e) => (e.tipo === 'bianca' ? (e.stretta ? !!acc.stretta : !!acc.bianca) : e.tipo === 'vicolo' ? !!acc.vicolo : !!acc.asfalto);
const arriva = (mz, da, a) => !!G.percorso([{ nodo: da, costo: 0 }], a, { ammesso: ammesso(mz.accesso || {}) });
const sede = M.punti['sede-gruppo-pc'];
// ogni mezzo deve poter uscire dalla sede
for (const mz of MEZZI) if (!G.adiacenza[sede.nodo].some((ei) => ammesso(mz.accesso || {})(G.archi[ei]))) falli('il mezzo ' + mz.id + ' non può uscire dalla sede');
// ogni errore e ogni fine usati dal gioco hanno il testo
const usati = new Set(Object.keys(regole.punteggio.pulizia));
for (const k of usati) if (!T.errori[k]) falli('errore senza testo spiegato: ' + k);
for (const k of ['vittoria', 'ribaltamento', 'acqua', 'fumo', 'tempo', 'pedone', 'urti', 'carburante', 'annullata']) if (!T.fine[k]) falli('fine senza testo: ' + k);
for (const [k, e] of Object.entries(T.errori)) for (const c of ['esito', 'momento', 'diverso', 'perche', 'fonte', 'ricorda']) if (!e[c] || /\{giusto\}/.test(e[c])) falli('errore ' + k + ': campo ' + c + ' mancante o con segnaposto');
// ogni errore che un passo sul posto può dare ha testo spiegato e penalità (per tutti i tipi, con un mezzo idoneo)
for (const t of Object.keys(TIPI)) {
  const mz = MEZZI.find((x) => idoneo(t, x, { idrovora: true })); if (!mz) { falli('nessun mezzo idoneo per il tipo ' + t); continue; }
  const passi = passiDi({ k: 1, tipo: t, idoneo: true, temp: -8, vento_kmh: 85 }, { mezzo: mz, pi: { idrovora: true } });
  if (passi.length < 2) falli('tipo ' + t + ': meno di due passi sul posto');
  for (const P of passi) for (const sc of (P.scelte || [])) {
    if (sc.ok) continue;
    if (!T.errori[sc.err]) falli('tipo ' + t + ': errore senza testo ' + sc.err);
    if (!(sc.err in regole.punteggio.pulizia)) falli('tipo ' + t + ': errore senza penalità ' + sc.err);
  }
  if (passi.some((P) => P.scelte && P.scelte.filter((x) => x.ok).length !== 1)) falli('tipo ' + t + ': un passo senza una sola risposta giusta');
}
for (let i = 0; i < N; i++) {
  const seme = (i * 2654435761 + 12345) >>> 0;
  const m = generaTurno(dati, seme, {});
  if (!m.raggiungibile) falli('seme ' + seme + ': intervento non raggiungibile');
  if (m.obiettivi.length !== 4) falli('seme ' + seme + ': obiettivi ' + m.obiettivi.length);
  let da = sede.nodo;
  for (const I of m.scheda.interventi) {
    const ok = MEZZI.filter((mz) => idoneo(I.tipo, mz, { idrovora: true }) && arriva(mz, sede.nodo, I.nodo));
    if (!ok.length) falli('seme ' + seme + ': nessun mezzo idoneo arriva all\u2019intervento ' + I.k + ' (' + I.tipo + ')');
    if (!passiDi(I, { mezzo: ok[0] || MEZZI[0], pi: { idrovora: true } }).length) falli('seme ' + seme + ': nessun passo per ' + I.tipo);
    tipi[I.tipo] = (tipi[I.tipo] || 0) + 1; comuni.add(I.comune); da = I.nodo;
  }
  if (m.tempo_previsto_s < m.lunghezza_m / 9 * 1.3) falli('seme ' + seme + ': tempo ' + m.tempo_previsto_s + ' s per ' + m.lunghezza_m + ' m');
  const testo = JSON.stringify(m.messaggi);
  if (/118|codice (rosso|giallo|verde)|passo\b/i.test(testo)) falli('seme ' + seme + ': parole non ammesse nei messaggi radio');
  for (const k of Object.keys(m.messaggi)) if (!/cambio\.$/i.test(m.messaggi[k].corpo)) falli('seme ' + seme + ': messaggio ' + k + ' non finisce con «cambio»');
  giornate[m.scheda.giornata] = (giornate[m.scheda.giornata] || 0) + 1;
  const f = firma(m);
  if (firme.slice(-6).indexOf(f) >= 0) falli('seme ' + seme + ': turno uguale a uno dei 6 precedenti');
  firme.push(f);
}
const distinte = new Set(firme).size;
console.log('semi', N, 'KO', ko, 'firme distinte', distinte, '(' + (100 * distinte / N).toFixed(1) + '%)', 'tipi', JSON.stringify(tipi), 'giornate', JSON.stringify(giornate), 'comuni', comuni.size);
if (distinte < N * 0.97) falli('varietà troppo bassa: ' + distinte + ' su ' + N);

function gioca(seme, giusto, modalita) {
  const m0 = generaTurno(dati, seme, {}), I1 = m0.scheda.interventi[0];
  const mz = giusto ? MEZZI.find((x) => idoneo(I1.tipo, x, { idrovora: !!x.ruoli.traino }) && arriva(x, sede.nodo, I1.nodo)) : MEZZI.find((x) => !idoneo(I1.tipo, x, { idrovora: false }));
  const scelte = { mezzo: mz.id, idrovora: giusto ? !!mz.ruoli.traino : true, controlli: { carburante: giusto ? 'segnala' : 'va' } };
  const m = generaTurno(dati, seme, scelte); m.scheda.carburante = 'ok';
  dati.missione = m;
  const s = new Simulazione(dati, { seme, modalita: modalita || 'con-aiuto', cinture: true, tempoX: 2 });
  dopoCreazione(s, scelte);
  s.su('radio', (e) => { const msg = e.msg; setTimeout0(() => s.rispondiRadio(e.id, giusto ? msg.attesa : (msg.attesa === 'ricevuto' ? 'ricevuto' : 'ricevuto'))); });
  s.su('dialogo', (e) => {
    const I = m.scheda.interventi[+e.id.slice(1) - 1];
    for (const P of passiDi(I, s)) { if (P.info) { if (P.err) s.errore(P.err); continue; } const sc = P.scelte.find((x) => x.ok === giusto) || P.scelte[0]; if (!sc.ok) s.errore(sc.err); }
    s.completaDialogo();
  });
  s.avvia();
  const pil = () => {
    const v = s.v, Pp = s.nav.punti, o = s.obiettivi[s.iObj]; if (!o) return { acc: 0, freno: 1, sterzo: 0 };
    let best = 1e9, bi = 0; for (let i = 0; i + 1 < Pp.length; i++) { const ax = Pp[i][0], az = Pp[i][1], bx = Pp[i + 1][0], bz = Pp[i + 1][1]; const l2 = (bx - ax) ** 2 + (bz - az) ** 2 || 1; const t = Math.max(0, Math.min(1, ((v.x - ax) * (bx - ax) + (v.z - az) * (bz - az)) / l2)); const d = Math.hypot(v.x - ax - (bx - ax) * t, v.z - az - (bz - az) * t); if (d < best) { best = d; bi = i; } }
    let tx = o.punto.x, tz = o.punto.z, rest = 11; if (Pp.length > 1) { const ax = Pp[bi][0], az = Pp[bi][1], bx = Pp[bi + 1][0], bz = Pp[bi + 1][1]; const l2 = (bx - ax) ** 2 + (bz - az) ** 2 || 1; const t = Math.max(0, Math.min(1, ((v.x - ax) * (bx - ax) + (v.z - az) * (bz - az)) / l2)); rest += t * Math.sqrt(l2); }
    for (let i = bi; i + 1 < Pp.length; i++) { const sg = Math.hypot(Pp[i + 1][0] - Pp[i][0], Pp[i + 1][1] - Pp[i][1]); if (rest <= sg) { const t = rest / sg; tx = Pp[i][0] + (Pp[i + 1][0] - Pp[i][0]) * t; tz = Pp[i][1] + (Pp[i + 1][1] - Pp[i][1]) * t; break; } rest -= sg; }
    let a = Math.atan2(tx - v.x, tz - v.z) - v.psi; while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI;
    const dd = Math.hypot(v.x - o.punto.x, v.z - o.punto.z);
    let vt = Math.abs(a) > 0.6 ? 3 : Math.abs(a) > 0.25 ? 5.5 : 8; vt = Math.min(vt, Math.max(0.5, (dd - 8) / 2.5));
    return { acc: v.vel < vt ? 1 : 0, freno: v.vel > vt + 1.5 ? 0.6 : 0, sterzo: -Math.max(-1, Math.min(1, a * 2)) };
  };
  let Tt = 0; const dt = 1 / 30; let fermo = 0, retro = 0, ultimo = 0, iUlt = 0, salti = 0;
  while (!s.finita && Tt < 4000) {
    corriCoda();
    if (s.iObj !== iUlt) { iUlt = s.iObj; ultimo = Tt; }
    if (Tt - ultimo > 500 && s.obiettivi[s.iObj]) { const o = s.obiettivi[s.iObj]; s.v.x = o.punto.x; s.v.z = o.punto.z; s.v.vel = 0; ultimo = Tt; salti++; }
    let c = pil(); fermo = s.v.vel < 0.4 && !s.inCorso ? fermo + dt : 0; if (fermo > 6) { retro = 2.5; fermo = 0; } if (retro > 0) { retro -= dt; c = { acc: -1, freno: 0, sterzo: 0.6 }; }
    if (s.vicinoObiettivo()) { s.azione(); c.acc = 0; c.freno = 1; } s.passo(dt, c); Tt += dt;
  }
  return { mezzo: mz.id, salti, causa: s.risultato && s.risultato.causa, t: Tt | 0, medaglia: s.risultato && s.risultato.punteggio.medaglia, totale: s.risultato && s.risultato.punteggio.totale, saltati: s.obiettivi.filter((o) => o.saltato).length, idonei: m.scheda.interventi.map((I) => I.idoneo), errlista: s.reg.lista.map((e) => e.tipo) };
}
// i salti di obiettivo dopo «non idoneo» usano setTimeout: in Node li eseguiamo a ogni passo, in ordine
const coda = []; const setTimeout0 = (f) => coda.push(f); globalThis.setTimeout = (f) => { coda.push(f); return 0; };
function corriCoda() { while (coda.length) coda.shift()(); }
let vinte = 0;
for (let i = 0; i < GIOCATE; i++) {
  const seme = (i * 40503 + 77) >>> 0, r = gioca(seme, true);
  console.log('giusto  seme', seme, JSON.stringify(r));
  if (r.causa === 'vittoria') vinte++; else falli('partita ' + seme + ' non vinta: ' + r.causa);
  if (r.errlista.some((e) => !/^(urto_lieve|urto_forte|frenata_brusca|fuori_strada|semaforo_rosso|mancata_precedenza_pedone|mancata_precedenza_soccorso|strada_non_idonea|emergenza_senza_rallentare|sirena_non_dovuta)$/.test(e))) falli('partita ' + seme + ' giocata bene con errori di procedura: ' + r.errlista.join(','));
  if (r.saltati !== r.idonei.filter((x) => x === false).length) falli('partita ' + seme + ': interventi non idonei ' + r.idonei + ' ma saltati ' + r.saltati);
}
console.log('partite giuste vinte', vinte, 'su', GIOCATE);
const rr = GIOCATE ? gioca(777, false) : null;
if (rr) { console.log('sbagliato', JSON.stringify(rr)); if (rr.errlista.indexOf('mezzo_scelto_male') < 0) falli('mezzo sbagliato non registrato'); if (rr.medaglia !== 'nessuna') falli('medaglia data sotto le soglie: ' + rr.medaglia); }
// carburante in riserva: il livello mostrato nella schermata iniziale deve arrivare alla missione giocata, che rigenera la scheda
for (const [scelta, atteso] of [['va', true], ['segnala', false]]) {
  const sc = { mezzo: MEZZI[0].id, idrovora: false, controlli: { carburante: scelta }, carburanteLivello: 'basso' };
  const m = generaTurno(dati, 4242, sc); dati.missione = m;
  const s = new Simulazione(dati, { seme: 4242, modalita: 'con-aiuto', cinture: true }); const lim0 = s.limite;
  let visto = false; s.su('errore', (e) => { if (e.tipo === 'carburante_ignorato') visto = true; });
  dopoCreazione(s, sc);
  if (visto !== atteso) falli('carburante in riserva con «' + scelta + '»: errore ' + (visto ? 'registrato' : 'non registrato'));
  if (scelta === 'segnala' && !(s.limite > lim0)) falli('carburante segnalato: tempo non aggiunto');
}
console.log(ko ? 'ESITO: ' + ko + ' problemi' : 'ESITO: tutto a posto');
process.exit(ko ? 1 : 0);
