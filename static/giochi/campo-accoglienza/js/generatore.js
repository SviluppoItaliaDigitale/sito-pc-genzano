// generatore.js: dal seme nasce una partita del «Campo di accoglienza»: ora, meteo, quattro aree candidate con pregi e difetti,
// la griglia dell'area scelta (ingresso, vento, punto basso, tratto in pendenza), le richieste in segreteria e gli eventi.
// Pregi e difetti delle aree sono scelti dal gioco a ogni partita: non descrivono le aree vere. Non usa il DOM: si prova da Node.
// Regole dai pareri degli esperti del 17/12/2026 (documenti/giochi-2026-12/simulatori-esperti/campo-pareri.md nel repository di lavoro).

import { creaRng } from '../../motore-castelli/js/util.js';

/** Aree ispirate al territorio (posizioni da OpenStreetMap, © OpenStreetMap contributors, ODbL; superfici dai poligoni OSM).
 *  Non coincidono con le aree del Piano comunale di protezione civile. */
export const AREE = [
  { id: 'a-palazzetto', nome: 'Campo da calcio vicino al palazzetto, Genzano di Roma', lat: 41.7006, lon: 12.6953, m2: 7900 },
  { id: 'a-alto', nome: 'Campo sportivo di quartiere, zona alta di Genzano di Roma', lat: 41.7125, lon: 12.6879, m2: 6300 },
  { id: 'a-albano', nome: 'Campo sportivo di Albano Laziale', lat: 41.7313, lon: 12.6516, m2: 7200 },
  { id: 'a-cecchina', nome: 'Campo sportivo in zona Cecchina', lat: 41.6976, lon: 12.6500, m2: 5100 }
];

/** Difetti possibili di un'area. bloccante: con questo difetto l'area non va scelta (scheda DPC 2014: coefficiente 0). */
export const DIFETTI = {
  pendio: { testo: 'Il terreno è in pendenza su quasi tutta l\u2019area', errore: 'area_su_pendio', bloccante: true },
  torrente: { testo: 'Un fosso che raccoglie l\u2019acqua passa lungo un lato: con la pioggia forte esce', errore: 'area_alluvionabile', bloccante: true },
  scarpata: { testo: 'Sul lato nord c\u2019è una scarpata ripida con massi', errore: 'area_sotto_scarpata', bloccante: true },
  impianto: { testo: 'Confina con un deposito industriale', errore: 'area_vicino_cimitero_industria', bloccante: true },
  lontana: { testo: 'La strada asfaltata più vicina è a più di un chilometro: si arriva da una sterrata', errore: 'area_lontana_dalla_strada', bloccante: true },
  sterrato: { testo: 'Il fondo è di terra battuta, senza drenaggio', errore: null, bloccante: false },
  senza_reti: { testo: 'Acqua, corrente e fogna sono lontane: serviranno serbatoi e generatore', errore: null, bloccante: false }
};
export const PREGI = ['Terreno pianeggiante', 'Strada asfaltata accanto all\u2019ingresso', 'Acqua, corrente e fogna vicine', 'Spazio aperto, lontano da edifici alti'];

/** Elementi da posare sulla griglia. n = quanti ne servono; obbligatorio = senza non si apre il campo. */
export const ELEMENTI = [
  { id: 'segreteria', nome: 'Segreteria e accoglienza', sigla: 'SG', n: 1, obbligatorio: true },
  { id: 'tenda', nome: 'Tende per le persone', sigla: 'T', n: 6, obbligatorio: true },
  { id: 'servizi', nome: 'Servizi igienici', sigla: 'WC', n: 1, obbligatorio: true },
  { id: 'lavamani', nome: 'Lavamani con sapone', sigla: 'LM', n: 2, obbligatorio: false },
  { id: 'cucina', nome: 'Cucina e mensa', sigla: 'CU', n: 1, obbligatorio: true },
  { id: 'acqua', nome: 'Acqua potabile', sigla: 'AP', n: 1, obbligatorio: true },
  { id: 'sanitario', nome: 'Punto sanitario (del servizio sanitario)', sigla: 'PS', n: 1, obbligatorio: true },
  { id: 'bambini', nome: 'Area bambini', sigla: 'BA', n: 1, obbligatorio: false },
  { id: 'animali', nome: 'Area animali', sigla: 'AN', n: 1, obbligatorio: false },
  { id: 'generatore', nome: 'Generatore (dalla colonna mobile)', sigla: 'GE', n: 1, obbligatorio: true },
  { id: 'rifiuti', nome: 'Piazzola rifiuti', sigla: 'RI', n: 1, obbligatorio: true },
  { id: 'parcheggio', nome: 'Parcheggio dei mezzi', sigla: 'PM', n: 1, obbligatorio: true }
];

export const COLONNE = 7, RIGHE = 8;
const VENTI = [
  { da: 'ovest', verso: 'est', lato: 'e' }, { da: 'est', verso: 'ovest', lato: 'o' },
  { da: 'nord', verso: 'sud', lato: 's' }, { da: 'sud', verso: 'nord', lato: 'n' }
];
const GIORNATE = [
  { meteo: 'sereno', ore: ['giorno', 'tramonto'], nome: 'Cielo sereno', evento: 'scossa' },
  { meteo: 'pioggia', ore: ['giorno', 'tramonto'], nome: 'Pioggia in arrivo nel pomeriggio', evento: 'pioggia' },
  { meteo: 'sereno', ore: ['giorno'], nome: 'Vento forte da metà giornata', evento: 'vento' },
  { meteo: 'neve', ore: ['giorno'], nome: 'Freddo, neve prevista in serata', evento: 'neve' }
];
// solo nomi femminili: i testi dei passi sono accordati al femminile («le si dà», «è arrivata da sola»)
const NOMI = ['Marta', 'Rosa', 'Anna', 'Elena', 'Giulia', 'Amina', 'Irina', 'Teresa', 'Sofia', 'Lucia', 'Chiara', 'Paola'];

/** Lato della griglia sottovento: le celle della metà verso cui soffia il vento. */
export function sottovento(c, vento) {
  return vento.lato === 'e' ? c.x >= Math.ceil(COLONNE / 2) : vento.lato === 'o' ? c.x < Math.floor(COLONNE / 2) : vento.lato === 's' ? c.y >= Math.ceil(RIGHE / 2) : c.y < Math.floor(RIGHE / 2);
}

/** Griglia dell'area: ingresso dalla strada (riga in basso), punto basso dove si raccoglie l'acqua, eventuale tratto in pendenza. */
export function griglia(r, area) {
  const celle = []; for (let y = 0; y < RIGHE; y++) for (let x = 0; x < COLONNE; x++) celle.push({ x, y, tipo: 'piano' });
  const at = (x, y) => celle[y * COLONNE + x];
  const ingresso = { x: r.intero(1, COLONNE - 2), y: RIGHE - 1 };
  at(ingresso.x, ingresso.y).tipo = 'ingresso';
  // punto basso 2x2 in un angolo in alto (lontano dall'ingresso), sempre: insegna a non mettere le tende dove scende l'acqua
  const bx = r() < 0.5 ? 0 : COLONNE - 2;
  for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) at(bx + dx, dy).tipo = 'basso';
  // tratto in pendenza (riga in alto sul lato opposto) solo in alcune aree: usabile per il magazzino e i parcheggi, non per le tende
  if (area.pendioParziale) for (let x = 0; x < COLONNE; x++) if (at(x, 0).tipo === 'piano') at(x, 0).tipo = 'pendio';
  return { celle, ingresso };
}

/** Partita dal seme. scelte: { area, mezzo }. */
export function generaCampo(dati, seme, scelte) {
  scelte = scelte || {};
  const r = creaRng((seme ^ 0x6a5e11c3) >>> 0);
  const gi = r.scegli(GIORNATE), ora = r.scegli(gi.ore), vento = r.scegli(VENTI);
  const persone = r.scegli([90, 110, 130, 150, 170, 200, 240, 280, 320]);
  // quattro aree, ognuna con difetti scelti dal gioco; almeno una buona (nessun difetto bloccante e spazio sufficiente)
  const ordine = AREE.slice(); for (let j = ordine.length - 1; j > 0; j--) { const q = r.intero(0, j); const t = ordine[j]; ordine[j] = ordine[q]; ordine[q] = t; }
  const bloccanti = Object.keys(DIFETTI).filter((k) => DIFETTI[k].bloccante), leggeri = Object.keys(DIFETTI).filter((k) => !DIFETTI[k].bloccante);
  const aree = ordine.map((A, i) => {
    const dif = [];
    if (i > 0 && r() < 0.8) dif.push(r.scegli(bloccanti));
    if (r() < 0.45) dif.push(r.scegli(leggeri));
    const pregi = PREGI.filter((p, k) => !(k === 0 && dif.indexOf('pendio') >= 0) && !(k === 1 && dif.indexOf('lontana') >= 0) && !(k === 2 && dif.indexOf('senza_reti') >= 0));
    return Object.assign({}, A, { difetti: dif, pregi: pregi.slice(0, 2), mqPersona: Math.round(A.m2 / persone), pendioParziale: dif.indexOf('pendio') < 0 && r() < 0.4 });
  });
  const buona = (a) => !a.difetti.some((d) => DIFETTI[d].bloccante) && a.mqPersona >= 20;
  if (!aree.some(buona)) { aree[0].difetti = aree[0].difetti.filter((d) => !DIFETTI[d].bloccante); if (aree[0].mqPersona < 20) aree[0].m2 = persone * 30, aree[0].mqPersona = 30; }
  // ricolloco le aree: la buona non è sempre la prima
  for (let j = aree.length - 1; j > 0; j--) { const q = r.intero(0, j); const t = aree[j]; aree[j] = aree[q]; aree[q] = t; }
  const area = aree.find((a) => a.id === scelte.area) || aree.find(buona);
  const G = griglia(creaRng((seme ^ 0x13579bdf) >>> 0), area);
  // richieste in segreteria e passi dell'allestimento: sottoinsiemi diversi a ogni partita
  const r2 = creaRng((seme ^ 0x2468ace0) >>> 0);
  const pesca = (lista, n) => { const l = lista.slice(); for (let j = l.length - 1; j > 0; j--) { const q = r2.intero(0, j); const t = l[j]; l[j] = l[q]; l[q] = t; } return l.slice(0, n); };
  const richieste = pesca(RICHIESTE, 4).map((id) => ({ id, nome: r2.scegli(NOMI) }));
  const allestimento = pesca(ALLESTIMENTO, 3);
  return { giornata: gi, ora, vento, persone, aree, area, griglia: G, richieste, allestimento, evento: gi.evento, malore: r2() < 0.5 };
}

export const RICHIESTE = ['famiglia', 'deambulatore', 'elettromedicale', 'celiachia', 'cane', 'cane_guida', 'sola', 'riservatezza', 'promessa', 'bambino', 'farmaco'];
export const ALLESTIMENTO = ['picchetti', 'terreno', 'carico', 'rifornimento', 'cavo', 'cartello_acqua', 'manovra'];

export function firma(p) { return [p.giornata.evento, p.vento.lato, p.persone].concat(p.aree.map((a) => a.id + ':' + a.difetti.join('+'))).concat(p.richieste.map((x) => x.id)).join('|'); }

/** Mezzo adatto a portare squadra e materiale del campo: almeno quattro posti (tende, brande, attrezzi). */
export const mezzoAdatto = (m) => ((m.ruoli && m.ruoli.posti) || 0) >= 4;
