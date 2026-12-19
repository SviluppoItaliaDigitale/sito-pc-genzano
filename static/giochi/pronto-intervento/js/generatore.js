// generatore.js: costruisce, dal seme, un turno del Gruppo comunale di Protezione Civile di Genzano: tre interventi a catena
// su attivazione della sala radio, sempre nuovi e sempre fattibili. Nessun DOM: si prova da Node (prove/prova-semi.mjs).
// Chi gioca sceglie il mezzo nell'autoparco (scelte.mezzo): il turno resta lo stesso, cambia solo che cosa il mezzo può fare.
// Luoghi: punti del mondo dei Castelli Romani, con indirizzi DI FANTASIA dichiarati tali. Nessuna persona vera.

import { creaRng } from '../../motore-castelli/js/util.js';

const VIE = ['Via dei Castagni', 'Via delle Ginestre', 'Via del Poggio', 'Via Piana', 'Via dei Lecci', 'Via delle Fontane', 'Via dei Pini', 'Via della Cerreta', 'Via Collinare', 'Via dei Tigli', 'Via del Mandorlo', 'Via delle Querce', 'Via del Vigneto', 'Via della Sorgente'];
const LOCALITA = ['località Valle Oscura', 'località Colle dei Pini', 'località Fosso delle Ginestre', 'località Piano dei Lecci', 'località Poggio Alto', 'località Prato Grande'];

/** Tipi di intervento: chi lo fa (mezzi idonei), dove, con che tempo. Idoneità dai ruoli del mezzo (dati/mezzi.json), mai dal nome. */
export const TIPI = {
  aib: { nome: 'Principio d\u2019incendio nel bosco, al margine di una strada bianca', breve: 'Principio d\u2019incendio boschivo', luogo: 'bianca', idoneo: (m) => !!m.ruoli.aib, serve: 'un mezzo con modulo antincendio che entra nelle strade bianche (Defender M02, VM90 M03 o Atego AB01 con il modulo)', zona: 'fumo' },
  rifornimento: { nome: 'Rifornimento d\u2019acqua ai mezzi antincendio già sul posto', breve: 'Rifornimento d\u2019acqua', luogo: 'bosco-asfalto', idoneo: (m) => (m.ruoli.acqua_l || 0) >= 6000, serve: 'un\u2019autobotte grande: la chilolitrica Actros AB02 o l\u2019Atego AB01 con il modulo' },
  ramo: { nome: 'Ramo pericolante sulla carreggiata dopo il vento', breve: 'Ramo pericolante', luogo: 'abitato', idoneo: (m) => !!m.ruoli.cestello, serve: 'la piattaforma aerea, il Cabstar PA01 con il cestello' },
  allagamento: { nome: 'Scantinato allagato dopo il temporale', breve: 'Scantinato allagato', luogo: 'abitato', idoneo: (m, sc) => !!m.ruoli.traino && !!sc.idrovora, serve: 'un pick-up con l\u2019idrovora carrellata agganciata (Defender M02 o EVO M04)', zona: 'acqua' },
  sacchi: { nome: 'Sacchi di sabbia davanti agli ingressi di una scuola', breve: 'Sacchi agli ingressi', luogo: 'abitato', idoneo: (m) => (m.ruoli.sacchi || 0) > 0, serve: 'il pick-up EVO M04, che porta i sacchi' },
  neve: { nome: 'Salita innevata davanti a una casa di riposo', breve: 'Salita innevata', luogo: 'salita', idoneo: (m) => !!m.ruoli.lama, serve: 'l\u2019Atego AB01 con lama e spargisale' },
  spalatura: { nome: 'Accesso da liberare per una persona in carrozzina che deve andare a una visita', breve: 'Accesso da liberare', luogo: 'abitato', idoneo: (m) => (m.ruoli.posti || 0) >= 4 && !m.ruoli.lama, serve: 'un mezzo con la squadra e le pale: pick-up EVO M04, Defender M02 o Doblò M05' },
  frana: { nome: 'Frana sulla strada dopo le piogge forti', breve: 'Frana sulla strada', luogo: 'bosco-asfalto', idoneo: (m) => (m.ruoli.posti || 0) >= 4, serve: 'un mezzo che porta la squadra: Doblò M05, pick-up EVO M04 o Defender M02' },
  caditoie: { nome: 'Strada in discesa che si allaga dopo un temporale con grandine', breve: 'Caditoie ostruite', luogo: 'salita', idoneo: (m) => (m.ruoli.posti || 0) >= 4, serve: 'un mezzo che porta la squadra: Doblò M05, pick-up EVO M04 o Defender M02' },
  caldo: { nome: 'Ondata di calore: acqua e visita a persone anziane che vivono sole, segnalate dai servizi sociali', breve: 'Persone sole col caldo', luogo: 'abitato', idoneo: (m) => (m.ruoli.posti || 0) >= 5, serve: 'un mezzo con la squadra e le casse d\u2019acqua: Doblò M05 o pick-up EVO M04' },
  smarrita: { nome: 'Ricerca di una persona anziana non rientrata a casa, vicino al bosco', breve: 'Persona smarrita', luogo: 'bosco-asfalto', idoneo: (m) => (m.ruoli.posti || 0) >= 4, serve: 'un mezzo che porta la squadra: Doblò M05, pick-up EVO M04 o Defender M02' },
  evento: { nome: 'Festa in paese: presidio del punto informazioni e assistenza', breve: 'Punto informazioni alla festa', luogo: 'abitato', idoneo: (m) => (m.ruoli.posti || 0) >= 5, serve: 'un mezzo con la squadra e il materiale: Doblò M05 o pick-up EVO M04' },
  evacuazione: { nome: 'Evacuazione preventiva porta a porta su ordinanza del sindaco', breve: 'Evacuazione preventiva', luogo: 'abitato', idoneo: (m) => (m.ruoli.posti || 0) >= 4, serve: 'un mezzo che porta la squadra: Doblò M05, pick-up EVO M04 o Defender M02' },
  adr: { nome: 'Camion con pannelli arancioni fermo sul margine della strada, con perdita di liquido e odore forte', breve: 'Camion con perdita', luogo: 'bosco-asfalto', idoneo: (m) => (m.ruoli.posti || 0) >= 5, serve: 'un mezzo leggero con la squadra, che osserva da lontano: Doblò M05 o pick-up EVO M04' },
  acqua: { nome: 'Acqua del rubinetto non potabile dopo un guasto: distribuzione di acqua confezionata', breve: 'Acqua da distribuire', luogo: 'abitato', idoneo: (m) => (m.ruoli.posti || 0) >= 5, serve: 'un mezzo con la squadra e il materiale: Doblò M05 o pick-up EVO M04' },
  scossa: { nome: 'Dopo la scossa: via con crepe e calcinacci, persone in strada', breve: 'Via con crepe', luogo: 'abitato', idoneo: (m) => (m.ruoli.posti || 0) >= 5, serve: 'un mezzo con la squadra e il materiale: Doblò M05 o pick-up EVO M04' },
  blackout: { nome: 'Blackout prolungato di notte: illuminare il punto di assistenza davanti alla casa di riposo', breve: 'Blackout: luce al punto di assistenza', luogo: 'abitato', idoneo: (m) => !!m.ruoli.faro, serve: 'l\u2019Atego AB01 con la torre faro e il generatore' },
  attesa: { nome: 'Area di attesa dopo una scossa avvertita: accoglienza della popolazione', breve: 'Area di attesa', luogo: 'abitato', idoneo: (m) => (m.ruoli.posti || 0) >= 4, serve: 'un mezzo che porta la squadra: Doblò M05, pick-up EVO M04 o Defender M02' }
};

/** Giornate: stesso tempo per tutto il turno; i tre interventi vengono dall'elenco, in ordine casuale. */
export const GIORNATE = {
  estate: { nome: 'Giornata estiva, caldo e secco', meteo: 'sereno', ore: ['giorno'], tipi: ['aib', 'rifornimento', 'ramo', 'aib', 'caldo', 'smarrita'] },
  vento: { nome: 'Giornata di vento forte', meteo: 'vento', ore: ['giorno'], tipi: ['ramo', 'aib', 'rifornimento'] },
  pioggia: { nome: 'Giornata di temporali', meteo: 'pioggia', ore: ['giorno', 'tramonto'], tipi: ['allagamento', 'sacchi', 'ramo', 'allagamento', 'frana', 'caditoie', 'evacuazione'] },
  neve: { nome: 'Giornata di neve', meteo: 'neve', ore: ['giorno'], tipi: ['neve', 'spalatura', 'ramo', 'spalatura'] },
  terremoto: { nome: 'Giornata dopo una scossa di terremoto avvertita', meteo: 'sereno', ore: ['giorno', 'tramonto'], tipi: ['scossa', 'attesa', 'acqua', 'attesa', 'scossa'] },
  festa: { nome: 'Giornata di festa in paese', meteo: 'sereno', ore: ['giorno', 'tramonto'], tipi: ['evento', 'caldo', 'smarrita', 'evento'] },
  blackout: { nome: 'Notte senza corrente dopo un guasto alla rete elettrica', meteo: 'sereno', ore: ['notte'], tipi: ['blackout', 'acqua', 'blackout', 'smarrita'] },
  ordinaria: { nome: 'Giornata di servizio ordinario', meteo: 'sereno', ore: ['giorno'], tipi: ['adr', 'acqua', 'ramo', 'smarrita'] }
};

/** Frase in più nel messaggio della sala radio, per i tipi nuovi (pareri degli esperti del 17/12/2026). */
const EXTRA_RADIO = {
  frana: ' Detriti sulla carreggiata, versante ancora bagnato.',
  caditoie: ' Griglie intasate dalla grandine, acqua che sale.',
  caldo: ' Portate acqua confezionata e restate in contatto con noi.',
  smarrita: ' Raggiungete il punto di ritrovo e attendete il settore dal coordinatore.',
  evento: ' Prendete contatto con il coordinamento dell\u2019evento.',
  evacuazione: ' Supporto alla polizia locale per l\u2019informazione alla popolazione.',
  adr: ' Avvicinatevi solo fino a distanza di sicurezza.',
  acqua: ' Il gestore ha messo a disposizione acqua confezionata.',
  scossa: ' Raggiungete e riferite, senza entrare negli edifici.',
  attesa: ' Il centro operativo comunale chiede il presidio dell\u2019area.',
  blackout: ' Il gestore della rete lavora al guasto; il Comune chiede luce al punto di assistenza.'
};

/** Il mezzo è adatto all'intervento? (scelte: { mezzo, idrovora }) */
export function idoneo(tipo, mezzo, scelte) { return TIPI[tipo].idoneo(mezzo, scelte || {}); }

const ammessoDa = (acc) => (e) => (e.tipo === 'bianca' ? (e.stretta ? !!acc.stretta : !!acc.bianca) : e.tipo === 'vicolo' ? !!acc.vicolo : !!acc.asfalto);
const ACC_4X4 = { asfalto: true, bianca: true, stretta: false, vicolo: false }, ACC_STRADA = { asfalto: true, bianca: false, stretta: false, vicolo: false };

/** Nodi raggiungibili dalla sede con un certo accesso (una volta per mondo). */
function raggiungibili(M, acc, chiave) {
  M._pi = M._pi || {}; if (M._pi[chiave]) return M._pi[chiave];
  const G = M.grafo, sede = M.punti['sede-gruppo-pc'], ok = ammessoDa(acc), gia = new Set([sede.nodo]), coda = [sede.nodo];
  while (coda.length) { const n = coda.pop(); for (const ei of G.adiacenza[n]) { const e = G.archi[ei]; if (!ok(e)) continue; const m = e.a === n ? e.b : e.a; if (!gia.has(m)) { gia.add(m); coda.push(m); } } }
  return (M._pi[chiave] = gia);
}

/** Candidati per ogni tipo di luogo, calcolati una volta per mondo. */
function candidati(M) {
  if (M._piCand) return M._piCand;
  const G = M.grafo, sede = M.punti['sede-gruppo-pc'], strada = raggiungibili(M, ACC_STRADA, 's'), fuori = raggiungibili(M, ACC_4X4, 'f');
  const vicinoBosco = (x, z) => { for (let a = 0; a < 8; a++) { const xx = x + Math.cos(a * Math.PI / 4) * 70, zz = z + Math.sin(a * Math.PI / 4) * 70; if (M.inBosco(xx, zz)) return true; } return !!M.inBosco(x, z); };
  const comuneDi = (x, z) => { let best = null, bd = 1e9; for (const c of M.comuni) { const d = Math.hypot(x - c.x, z - c.z); if (d < bd) { bd = d; best = c; } } return { c: best, d: bd }; };
  const pend = (n) => { const N = G.nodi[n]; let p = 0; for (const ei of G.adiacenza[n]) { const e = G.archi[ei], m = G.nodi[e.a === n ? e.b : e.a], L = Math.hypot(m.x - N.x, m.z - N.z) || 1; p = Math.max(p, Math.abs(M.altezza(m.x, m.z) - M.altezza(N.x, N.z)) / L); } return p; };
  const out = { bianca: [], 'bosco-asfalto': [], abitato: [], salita: [] };
  const info = (n) => { const N = G.nodi[n], e = G.archi[G.adiacenza[n][0]], cm = comuneDi(N.x, N.z); return { nodo: n, x: N.x, z: N.z, psi: Math.atan2(e.dx * (e.a === n ? 1 : -1), e.dz * (e.a === n ? 1 : -1)), comune: cm.c.nome || cm.c.id, dCom: cm.d, raggioCom: cm.c.raggio || 600 }; };
  for (const n of fuori) {
    const N = G.nodi[n]; if (Math.hypot(N.x - sede.x, N.z - sede.z) < 350) continue;
    const bianca = G.adiacenza[n].some((ei) => G.archi[ei].tipo === 'bianca' && !G.archi[ei].stretta);
    const soloStrada = strada.has(n) && G.adiacenza[n].every((ei) => G.archi[ei].tipo !== 'bianca');
    const I = info(n);
    if (bianca && !strada.has(n) && vicinoBosco(N.x, N.z)) out.bianca.push(I);
    if (soloStrada && vicinoBosco(N.x, N.z) && G.adiacenza[n].length >= 2) out['bosco-asfalto'].push(I);
    if (soloStrada && G.adiacenza[n].length >= 2 && I.dCom < I.raggioCom * 1.1) { out.abitato.push(I); I.pend = pend(n); }
  }
  out.salita = out.abitato.filter((c) => c.pend > 0.045).sort((a, b) => b.pend - a.pend).slice(0, 40);
  if (out.salita.length < 8) out.salita = out.abitato.slice().sort((a, b) => b.pend - a.pend).slice(0, 12);
  if (!out.bianca.length) out.bianca = out['bosco-asfalto'].slice();
  return (M._piCand = out);
}

const lontano = (a, b, d) => Math.hypot(a.x - b.x, a.z - b.z) >= d;

/** Zona di pericolo (fumo, acqua) vicino al luogo ma lontana dal percorso che porta lì: si vede, non chiude la strada. */
function zonaVicino(M, r, c, tipo, percorso) {
  const raggio = tipo === 'fumo' ? 22 : 16, margine = raggio * 0.75 + 14;
  let best = null, bd = -1;
  for (let k = 0; k < 12; k++) {
    const a = r() * Math.PI * 2, d = 46 + r() * 20, x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d;
    let md = 1e9; for (const p of percorso) md = Math.min(md, Math.hypot(p[0] - x, p[1] - z));
    if (md > bd) { bd = md; best = { x, z }; }
    if (md > margine + 10) break;
  }
  return bd >= margine ? { tipo, x: best.x, z: best.z, raggio, profondita: tipo === 'acqua' ? 0.8 : undefined } : null;
}

export function firma(m) { return [m.scheda.giornata].concat(m.scheda.interventi.map((i) => i.tipo + ':' + i.nodo)).join('|'); }

/** Turno: giornata, tre interventi, messaggi radio, zone. Con scelte.mezzo dice anche quali interventi il mezzo non può fare. */
export function generaTurno(dati, seme, scelte) {
  scelte = scelte || {};
  const M = dati.mondo, r = creaRng((seme ^ 0x2c1b3c6d) >>> 0), C = candidati(M), G = M.grafo, sede = M.punti['sede-gruppo-pc'];
  const gId = r.scegli(Object.keys(GIORNATE)), GI = GIORNATE[gId], ora = r.scegli(GI.ore);
  const pool = GI.tipi.slice(); for (let j = pool.length - 1; j > 0; j--) { const q = r.intero(0, j); const t = pool[j]; pool[j] = pool[q]; pool[q] = t; }
  const tipi = []; for (const t of pool) { if (tipi.length < 3 && tipi[tipi.length - 1] !== t) tipi.push(t); }
  while (tipi.length < 3) tipi.push(r.scegli(GI.tipi.filter((t) => t !== tipi[tipi.length - 1])));
  const mezzo = scelte.mezzo ? dati.mezzi.mezzi.find((x) => x.id === scelte.mezzo) : null;
  // il primo intervento è quello della scheda (uguale con e senza mezzo); i due successivi arrivano via radio dopo la scelta del mezzo:
  // di solito (7 volte su 10) sono lavori che il mezzo sa fare, a volte no, e allora si risponde «Mezzo non idoneo». Seme a parte, così il resto non cambia.
  if (mezzo) {
    const r2 = creaRng((seme ^ 0x51ed270b) >>> 0), tutti = Object.keys(GIORNATE[gId].tipi.reduce((o, t) => (o[t] = 1, o), {}));
    const si = tutti.filter((t) => idoneo(t, mezzo, scelte)), no = tutti.filter((t) => !idoneo(t, mezzo, scelte));
    for (let k = 1; k < 3; k++) {
      // un tipo diverso dal precedente quando c'è, altrimenti lo stesso in un altro luogo (due allagamenti nella stessa giornata di temporali)
      const base = r2() < 0.7 ? (si.length ? si : no) : (no.length ? no : si), diversi = base.filter((t) => t !== tipi[k - 1]);
      if (base.length) tipi[k] = r2.scegli(diversi.length ? diversi : base);
    }
  }
  const interventi = [], zone = [], usati = [sede];
  let da = sede.nodo, totale = 0, fattibile = true;
  for (let k = 0; k < 3; k++) {
    const t = tipi[k], T = TIPI[t], lista = C[T.luogo].length ? C[T.luogo] : C.abitato;
    let c = null; for (let g = 0; g < 40; g++) { const q = r.scegli(lista); if (usati.every((u) => lontano(u, q, 500))) { c = q; break; } }
    if (!c) c = r.scegli(lista);
    usati.push(c);
    const id = 'int' + (k + 1) + '-' + seme, via = T.luogo === 'bianca' || T.luogo === 'bosco-asfalto' ? r.scegli(LOCALITA) : r.scegli(VIE) + ' ' + r.intero(2, 60);
    const nome = via + ', ' + c.comune + ' (indirizzo di fantasia)';
    M.punti[id] = { id, nome, x: c.x, z: c.z, nodo: c.nodo, psi: c.psi, comune: c.comune };
    // percorso con l'accesso del mezzo idoneo più largo (4x4 per le strade bianche): serve al tempo e a tenere le zone fuori strada
    const pc = G.percorso([{ nodo: da, costo: 0 }], c.nodo, { ammesso: ammessoDa(T.luogo === 'bianca' ? ACC_4X4 : ACC_STRADA) }) || G.percorso([{ nodo: da, costo: 0 }], c.nodo, {});
    if (!pc) fattibile = false; else totale += pc.lunghezza;
    let zona = null;
    if (T.zona) { zona = zonaVicino(M, r, c, T.zona, pc ? pc.punti : []); if (zona) { const zid = id + '-z'; M.punti[zid] = { id: zid, nome: 'zona', x: zona.x, z: zona.z }; zone.push({ tipo: zona.tipo, punto: zid, raggio: zona.raggio, profondita: zona.profondita }); } }
    const temp = t === 'neve' ? r.scegli([-1, -2, -5, -8]) : null, ventoKmh = t === 'ramo' ? r.scegli([45, 55, 70, 85]) : null;
    interventi.push({ k: k + 1, id, tipo: t, nome: T.nome, breve: T.breve, nodo: c.nodo, luogo: nome, comune: c.comune, zona: !!zona, temp, vento_kmh: ventoKmh, idoneo: mezzo ? idoneo(t, mezzo, scelte) : null });
    da = c.nodo;
  }
  const rit = G.percorso([{ nodo: da, costo: 0 }], sede.nodo, {}); if (rit) totale += rit.lunghezza;
  const obiettivi = [], messaggi = {}, eventi = [], azioni = [];
  const sq = 'Squadra Genzano';
  for (const I of interventi) {
    const ok = I.idoneo !== false;
    obiettivi.push({ id: 'i' + I.k, tipo: 'sosta', punto: I.id, raggio: 18, azione: 'intervento', durata_s: 4, testo_hud: 'Intervento ' + I.k + ': ' + I.breve + ', ' + I.comune, risposta_attesa: 'sul_posto', dialogo: 'i' + I.k, persona: { id: 20 + I.k, pose: 'in-piedi', giacca: '#e0701a', fluo: true, alt: 1.74 } });
    azioni.push('i' + I.k);
    const corpo = (I.k === 1 ? 'attivazione della sala: ' : 'nuovo intervento senza rientrare: ') + I.nome.charAt(0).toLowerCase() + I.nome.slice(1) + ', ' + I.luogo.replace(' (indirizzo di fantasia)', '') + '.' +
      (I.tipo === 'aib' ? ' Vento da ovest, fumo verso est.' : I.tipo === 'rifornimento' ? ' Le squadre sul posto hanno quasi finito l\u2019acqua.' : I.tipo === 'allagamento' ? ' Il livello non sale più da mezz\u2019ora.' : I.tipo === 'neve' ? ' Temperatura ' + (I.temp < 0 ? 'meno ' + (-I.temp) : I.temp) + ' gradi.' : I.tipo === 'ramo' ? ' Raffiche fino a ' + I.vento_kmh + ' chilometri orari.' : (EXTRA_RADIO[I.tipo] || '')) +
      ' Confermate il mezzo, cambio.';
    messaggi['m' + I.k] = { chiamato: sq, chiamante: 'Sala radio', corpo, attesa: ok ? 'ricevuto' : 'non_idoneo', chiusura: ok ? 'Ricevuto ' + sq + ', procedete, chiudo.' : 'Ricevuto ' + sq + ': mandiamo un altro mezzo, voi restate liberi. Chiudo.', intervento: I.k };
  }
  messaggi.m4 = { chiamato: sq, chiamante: 'Sala radio', corpo: 'turno concluso, rientrate alla sede di Genzano. Cambio.', attesa: 'concluso', chiusura: 'Ricevuto, buon rientro, chiudo.' };
  eventi.push({ id: 'e1', quando: { tipo: 'inizio' }, azioni: [{ tipo: 'radio', msg: 'm1' }] });
  eventi.push({ id: 'e2', quando: { tipo: 'obiettivo_completato', id: 'i1' }, azioni: [{ tipo: 'radio', msg: 'm2' }] });
  eventi.push({ id: 'e3', quando: { tipo: 'obiettivo_completato', id: 'i2' }, azioni: [{ tipo: 'radio', msg: 'm3' }] });
  eventi.push({ id: 'e4', quando: { tipo: 'obiettivo_completato', id: 'i3' }, azioni: [{ tipo: 'radio', msg: 'm4' }] });
  obiettivi.push({ id: 'rientro', tipo: 'sosta', punto: 'sede-gruppo-pc', raggio: 22, azione: 'rientro', durata_s: 2, testo_hud: 'Rientra alla sede del Gruppo, Genzano di Roma', risposta_attesa: 'concluso' });
  azioni.push('rientro');
  const tempo = { velocita_media_ms: 8.5, margine: 1.6, minimo_s: 420 };
  const limite = Math.max(tempo.minimo_s, totale / tempo.velocita_media_ms * tempo.margine) + 3 * 45;
  return {
    id: 'turno-' + seme, nome: 'Turno del Gruppo di Protezione Civile', mezzo: mezzo ? mezzo.id : 'evo-m04', partenza: { punto: 'sede-gruppo-pc' },
    meteo: { meteo: GI.meteo, ora }, carico_a_bordo: 0, tempo, obiettivi, messaggi, eventi, zone, strade_chiuse: r.intero(0, 1), cantieri: 1, doppia_fila: 1, traffico: GI.meteo === 'neve' ? 0.5 : 0.8,
    azioni_punteggio: azioni, esito: { mezzo_giusto: true }, urgenteConsentito: false, raggiungibile: fattibile, lunghezza_m: Math.round(totale), tempo_previsto_s: Math.round(limite),
    scheda: { giornata: gId, nome_giornata: GI.nome, ora, interventi, mezzo: mezzo ? mezzo.nome : null, idrovora: !!scelte.idrovora },
    seme_turno: seme
  };
}
