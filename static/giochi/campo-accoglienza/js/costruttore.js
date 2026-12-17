// costruttore.js: regole della griglia del campo (dove va ogni parte) e risolutore usato dalle prove per dimostrare che ogni griglia
// generata ha almeno una disposizione giusta. Distanze in caselle (scala di gioco): «lontano» = almeno 3 caselle, «non accanto» = almeno 2,
// «vicino» = al massimo 1-2. Nessuna casella vale un numero di metri: le distanze vere (modello Emilia-Romagna 2023) sono regionali e
// nel gioco sono dichiarate regola di gioco. Fonti di ogni regola: dati/testi.json, sezione «errori». Non usa il DOM.

import { ELEMENTI, COLONNE, RIGHE, sottovento } from './generatore.js';

export const dist = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
const minDist = (a, lista) => lista.reduce((m, b) => Math.min(m, dist(a, b)), 99);

/** Posizioni per tipo: { tenda: [{x,y}], ... } da un elenco di posati [{id, x, y}]. */
export function perTipo(posati) { const o = {}; for (const p of posati) (o[p.id] = o[p.id] || []).push(p); return o; }

/** Una casella si può occupare? (non l'ingresso, non già occupata) */
export function libera(G, posati, x, y) {
  if (x < 0 || y < 0 || x >= COLONNE || y >= RIGHE) return false;
  if (G.ingresso.x === x && G.ingresso.y === y) return false;
  return !posati.some((p) => p.x === x && p.y === y);
}

/** C'è un passaggio libero (caselle vuote, a croce) dall'ingresso al punto sanitario? */
export function corridoioLibero(G, posati) {
  const ps = posati.find((p) => p.id === 'sanitario'); if (!ps) return false;
  const occ = new Set(posati.map((p) => p.x + ',' + p.y)), vis = new Set([G.ingresso.x + ',' + G.ingresso.y]), coda = [G.ingresso];
  while (coda.length) {
    const c = coda.shift();
    if (Math.abs(c.x - ps.x) + Math.abs(c.y - ps.y) === 1) return true;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = c.x + dx, y = c.y + dy, k = x + ',' + y;
      if (x < 0 || y < 0 || x >= COLONNE || y >= RIGHE || vis.has(k) || occ.has(k)) continue;
      vis.add(k); coda.push({ x, y });
    }
  }
  return false;
}

/** Controllo del campo: elenco degli errori (chiavi di testi.json), senza doppioni. Manca = elementi obbligatori non posati. */
export function controlla(G, posati, vento) {
  const T = perTipo(posati), err = [], add = (k) => { if (err.indexOf(k) < 0) err.push(k); };
  const tipo = (p) => G.celle[p.y * COLONNE + p.x].tipo;
  const manca = ELEMENTI.filter((e) => e.obbligatorio && (T[e.id] || []).length < e.n).map((e) => e.id);
  const uno = (id) => (T[id] || [])[0], tutti = (id) => T[id] || [];
  const sg = uno('segreteria'), wc = uno('servizi'), cu = uno('cucina'), ap = uno('acqua'), ps = uno('sanitario'), ge = uno('generatore'), ri = uno('rifiuti'), pm = uno('parcheggio'), ba = uno('bambini'), an = uno('animali');
  const cibo = [cu, ap].filter(Boolean);
  if (sg && dist(sg, G.ingresso) > 1) add('ingresso_senza_censimento');
  if (wc && minDist(wc, cibo) < 3) add('servizi_vicino_cucina');
  if (ri && (minDist(ri, cibo) < 3 || !sottovento(ri, vento))) add('rifiuti_vicino_acqua_cucina');
  if (ge && minDist(ge, tutti('tenda').concat([cu, ps, ba, sg].filter(Boolean))) < 2) add('generatore_vicino_tende');
  if (!ba) add('area_bambini_assente');
  else { if (minDist(ba, [ge, pm].filter(Boolean)) < 2) add('area_bambini_vicino_macchine'); if (wc && dist(ba, wc) > 4) add('area_bambini_senza_servizi'); }
  if (!an) add('animale_senza_area'); else if (minDist(an, cibo) < 2) add('animali_vicino_cucina');
  if (ps && dist(ps, G.ingresso) > 2) add('punto_sanitario_nel_fondo_campo');
  if (ps && !corridoioLibero(G, posati)) add('corridoio_ambulanza_bloccato');
  if (tutti('tenda').some((t) => tipo(t) === 'basso')) add('tende_in_impluvio');
  if (tutti('tenda').some((t) => tipo(t) === 'pendio')) add('area_su_pendio');
  const lm = tutti('lavamani');
  if (cu && minDist(cu, lm) > 1) add('cucina_senza_lavamani');
  if (wc && minDist(wc, lm) > 1) add('servizi_senza_lavamani');
  if (pm && dist(pm, G.ingresso) > 1) add('ammassamento_dentro_il_campo');
  return { manca, errori: err };
}

/** Risolutore a tentativi (per le prove): una disposizione senza errori, o null. Ordine pensato: prima ciò che sta all'ingresso,
 *  poi cucina con il suo lavamani, servizi con il loro, e per ultime le tende. */
export function risolvi(G, vento, rng, tentativi) {
  const ordine = ['segreteria', 'parcheggio', 'sanitario', 'cucina', 'lavamani', 'acqua', 'servizi', 'lavamani', 'rifiuti', 'generatore', 'bambini', 'animali', 'tenda', 'tenda', 'tenda', 'tenda', 'tenda', 'tenda'];
  const futuri = (i) => { const f = new Set(['area_bambini_assente', 'animale_senza_area']); if (i <= 3) f.add('cucina_senza_lavamani'); if (i <= 6) f.add('servizi_senza_lavamani'); return f; };
  for (let t = 0; t < (tentativi || 400); t++) {
    const posati = [];
    let ok = true;
    for (let i = 0; i < ordine.length; i++) {
      const id = ordine[i], ign = futuri(i);
      const buoni = G.celle.filter((c) => libera(G, posati, c.x, c.y) && !(id === 'tenda' && c.tipo !== 'piano') &&
        controlla(G, posati.concat([{ id, x: c.x, y: c.y }]), vento).errori.every((k) => ign.has(k)));
      if (!buoni.length) { ok = false; break; }
      const c = buoni[Math.floor(rng() * buoni.length)];
      posati.push({ id, x: c.x, y: c.y });
    }
    if (ok) { const r = controlla(G, posati, vento); if (!r.manca.length && !r.errori.length) return posati; }
  }
  return null;
}
