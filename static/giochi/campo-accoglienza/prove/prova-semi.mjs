// prova-semi.mjs: node prove/prova-semi.mjs [semi=500]. Per ogni seme e ogni area: la partita è raggiungibile dalla sede, la griglia ha
// almeno una disposizione giusta (risolutore), ogni errore usato ha testo, fonte e penalità, ogni passo ha una sola risposta giusta.
// Misura anche la varietà (partite diverse su 100). Esce con codice 1 se qualcosa non va.
import { readFileSync } from 'node:fs';
import { generaCampo, firma, DIFETTI, ALLESTIMENTO, RICHIESTE } from '../js/generatore.js';
import { risolvi, controlla } from '../js/costruttore.js';
import { PASSI } from '../js/campo.js';
import { creaRng } from '../../motore-castelli/js/util.js';
const qui = new URL('..', import.meta.url).pathname;
const T = JSON.parse(readFileSync(qui + 'dati/testi.json', 'utf8')), R = JSON.parse(readFileSync(qui + 'dati/regole.json', 'utf8'));
const N = +(process.argv[2] || 500);
let ko = 0; const no = (m) => { ko++; if (ko < 15) console.log('KO', m); };
const usati = new Set();
for (const k of Object.keys(DIFETTI)) if (DIFETTI[k].errore) usati.add(DIFETTI[k].errore);
['area_troppo_piccola', 'mezzo_scelto_male', 'dpi_mancanti', 'terreno_nudo_con_pioggia'].forEach((k) => usati.add(k));
for (const [k, D] of Object.entries(PASSI)) {
  const giuste = D[1].filter((s) => s.ok).length; if (giuste !== 1) no('passo ' + k + ': risposte giuste ' + giuste);
  if (D[1].length > 3) no('passo ' + k + ': più di tre scelte');
  for (const s of D[1]) if (!s.ok) usati.add(s.err);
}
for (const k of ALLESTIMENTO.concat(RICHIESTE, ['scossa', 'vento', 'neve', 'pioggia', 'malore'])) if (!PASSI[k]) no('manca il passo ' + k);
// errori della griglia: li fa uscire una disposizione vuota e una a caso
const firme = new Set(); let buone = 0;
for (let s = 1; s <= N; s++) {
  const p = generaCampo({}, s, {});
  if (s <= 100) firme.add(firma(p));
  if (!p.aree.some((a) => !a.difetti.some((d) => DIFETTI[d].bloccante) && a.mqPersona >= 20)) no('seme ' + s + ': nessuna area buona');
  for (const a of p.aree) {
    const q = generaCampo({}, s, { area: a.id });
    const sol = risolvi(q.griglia, q.vento, creaRng(s ^ 99), 300);
    if (!sol) no('seme ' + s + ' area ' + a.id + ': nessuna disposizione giusta'); else buone++;
    if (s <= 50) { const rr = creaRng(s); const casuale = []; for (const c of q.griglia.celle) if (rr() < 0.3 && c.tipo !== 'ingresso') casuale.push({ id: ['tenda', 'servizi', 'cucina', 'acqua', 'generatore', 'rifiuti', 'bambini', 'animali', 'sanitario', 'segreteria', 'parcheggio', 'lavamani'][Math.floor(rr() * 12)], x: c.x, y: c.y }); for (const k of controlla(q.griglia, casuale, q.vento).errori) usati.add(k); }
  }
}
for (const k of usati) { const t = T.errori[k]; if (!t || !t.esito || !t.diverso || !t.perche || !t.fonte || !t.ricorda) no('errore senza testo completo: ' + k); if (!R.punteggio.pulizia[k]) no('errore senza penalità: ' + k); }
for (const k of Object.keys(T.errori)) if (!usati.has(k)) no('testo di errore mai usato: ' + k);
console.log('Semi:', N, '· disposizioni giuste trovate:', buone, '· partite diverse su 100:', firme.size, '· errori controllati:', usati.size);
console.log(ko ? 'ESITO: ' + ko + ' problemi' : 'ESITO: tutto a posto');
process.exit(ko ? 1 : 0);
