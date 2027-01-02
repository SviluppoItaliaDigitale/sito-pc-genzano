// campo.js: la modalità «Campo di accoglienza dopo il terremoto» del Gruppo comunale di Protezione Civile di Genzano sopra il motore comune.
// Si sceglie l'area fra quattro (pregi e difetti inventati a ogni partita), si guida il mezzo con squadra e materiale, si posano dall'alto
// le parti del campo su una griglia, poi allestimento, segreteria ed eventi. Regole e fonti: pareri degli esperti del 17/12/2026.
// Il volontario fa solo ciò che fa davvero: niente atti sanitari, niente giudizi di agibilità, niente traffico.

import { avvia } from '../../motore-castelli/js/main.js?v=20270102c';
import { creaRng } from '../../motore-castelli/js/util.js';
import { generaCampo, firma, mezzoAdatto, DIFETTI, ELEMENTI, COLONNE, RIGHE } from './generatore.js';
import { controlla, perTipo, libera } from './costruttore.js';

let MEZZI_GRUPPO = null; // mezzi veri del Gruppo, dallo stesso file del Pronto intervento (un dato, una copia)

function conMezzi(dati) {
  if (MEZZI_GRUPPO && !dati._mezziGruppo) { dati.mezzi = Object.assign({}, dati.mezzi, MEZZI_GRUPPO, { mezzi: MEZZI_GRUPPO.mezzi }); dati._mezziGruppo = true; }
}

/** Nodi raggiungibili dalla sede solo su strade asfaltate (una volta per mondo). */
function raggiungibileAsfalto(M, nodo) {
  if (!M._caAsf) {
    const G = M.grafo, sede = M.punti['sede-gruppo-pc'], gia = new Set([sede.nodo]), coda = [sede.nodo];
    while (coda.length) { const q = coda.pop(); for (const ei of G.adiacenza[q]) { const ed = G.archi[ei]; if (ed.tipo === 'bianca' || ed.tipo === 'vicolo') continue; const m = ed.a === q ? ed.b : ed.a; if (!gia.has(m)) { gia.add(m); coda.push(m); } } }
    M._caAsf = gia;
  }
  return M._caAsf.has(nodo);
}

/** Missione per il motore: dalla sede all'area scelta, con la richiesta del Comune via sala radio. */
export function generaMissione(dati, seme, scelte) {
  conMezzi(dati);
  scelte = scelte || {};
  const p = generaCampo(dati, seme, scelte), M = dati.mondo, G = M.grafo, sede = M.punti['sede-gruppo-pc'];
  const asfalto = (ei) => G.archi[ei].tipo !== 'bianca' && G.archi[ei].tipo !== 'vicolo';
  // aggancio a un incrocio di strade asfaltate raggiungibile dalla sede con qualsiasi mezzo del Gruppo
  const pos = M.aMetri(p.area.lat, p.area.lon), n = G.piuVicino(pos.x, pos.z, (q) => G.adiacenza[q.id].length >= 1 && G.adiacenza[q.id].every(asfalto) && raggiungibileAsfalto(M, q.id)), N = G.nodi[n], e = G.archi[G.adiacenza[n][0]];
  const id = 'campo-' + seme;
  M.punti[id] = { id, nome: p.area.nome, x: N.x, z: N.z, nodo: n, psi: Math.atan2(e.dx * (e.a === n ? 1 : -1), e.dz * (e.a === n ? 1 : -1)) };
  const pc = G.percorso([{ nodo: sede.nodo, costo: 0 }], n, { ammesso: (ed) => ed.tipo !== 'bianca' && ed.tipo !== 'vicolo' });
  const mezzo = scelte.mezzo ? dati.mezzi.mezzi.find((x) => x.id === scelte.mezzo) : null;
  const tempo = { velocita_media_ms: 8.5, margine: 1.8, minimo_s: 300 };
  const limite = Math.max(tempo.minimo_s, (pc ? pc.lunghezza : 2000) / tempo.velocita_media_ms * tempo.margine) + 120;
  const sq = 'Squadra Genzano';
  return {
    id: 'campo-' + seme, nome: 'Campo di accoglienza', mezzo: mezzo ? mezzo.id : 'doblo-m05', partenza: { punto: 'sede-gruppo-pc' },
    meteo: { meteo: p.giornata.meteo, ora: p.ora }, carico_a_bordo: 0, tempo,
    obiettivi: [{ id: 'campo', tipo: 'sosta', punto: id, raggio: 22, azione: 'campo', durata_s: 3, testo_hud: 'Area di accoglienza: ' + p.area.nome, risposta_attesa: 'sul_posto', dialogo: 'campo', persona: { id: 30, pose: 'in-piedi', giacca: '#e0701a', fluo: true, alt: 1.74 } }],
    messaggi: { m1: { chiamato: sq, chiamante: 'Sala radio', corpo: 'su richiesta del Comune, allestire l\u2019area di accoglienza per circa ' + p.persone + ' persone, ' + p.area.nome + '. Materiale e generatore in arrivo con la colonna mobile. Confermate, passo.', attesa: 'ricevuto', chiusura: 'Ricevuto ' + sq + ', procedete, chiudo.' } },
    eventi: [{ id: 'e1', quando: { tipo: 'inizio' }, azioni: [{ tipo: 'radio', msg: 'm1' }] }],
    zone: [], strade_chiuse: 0, cantieri: 1, doppia_fila: 1, traffico: p.giornata.meteo === 'neve' ? 0.4 : 0.6,
    azioni_punteggio: ['campo'], esito: {}, urgenteConsentito: false, raggiungibile: !!pc, lunghezza_m: pc ? Math.round(pc.lunghezza) : 0, tempo_previsto_s: Math.round(limite),
    campo: p, seme_campo: seme
  };
}

function nuovoSeme(mem, dati) {
  const recenti = mem.leggi('firme-campo', []);
  let seme = 0, f = '';
  for (let i = 0; i < 60; i++) { seme = (Math.random() * 4294967296) >>> 0; f = firma(generaCampo(dati, seme, {})); if (recenti.indexOf(f) < 0) break; }
  recenti.push(f); while (recenti.length > 6) recenti.shift(); mem.scrivi('firme-campo', recenti);
  return seme;
}

const VENTO_TESTO = { e: 'il lato est (a destra)', o: 'il lato ovest (a sinistra)', s: 'il lato sud (in basso)', n: 'il lato nord (in alto)' };

function inizio(ctx) {
  const { ui, H, dati, T } = ctx, P = dati.missione.campo, el = ui.el, p = ui.p;
  const modo = el('fieldset', { classe: 'mc-scelte' }, [el('legend', { testo: T.ui.modalita })]);
  const rb = (id, tx, sel) => { const r = el('input', { type: 'radio', name: 'ca-modo', id: 'ca-m-' + id, value: id }); if (sel) r.checked = true; modo.appendChild(el('div', null, [r, el('label', { for: 'ca-m-' + id, testo: tx })])); return r; };
  rb('con-aiuto', T.modalita['con-aiuto'], true); const rL = rb('libera', T.modalita.libera, false);
  const riga = (a, b) => el('li', { classe: 'pi-voce' }, [el('strong', { testo: a + ': ' }), b]);
  const scheda = el('ul', { classe: 'pi-scheda', 'aria-label': 'Richiesta della sala radio' }, [
    riga('Che cosa è successo', 'una scossa di terremoto avvertita in tutti i Castelli Romani; nessuno è ferito, ma molte famiglie non possono rientrare a casa finché i tecnici non controllano gli edifici'),
    riga('Richiesta del Comune', 'allestire un\u2019area di accoglienza per circa ' + P.persone + ' persone'),
    riga('Tempo', P.giornata.nome + '; vento da ' + P.vento.da),
    riga('Partenza', 'Sede del Gruppo comunale di Protezione Civile, Genzano di Roma')
  ]);
  const scelte = { area: null, mezzo: null, dpi: null };
  const go = ui.bottone(T.ui.inizia, () => H.inizia({ modalita: rL.checked ? 'libera' : 'con-aiuto', cinture: true, scelte }), 'btn mc-btn-primario');
  const aggiorna = () => { go.disabled = !(scelte.area && scelte.mezzo && scelte.dpi); };
  const aree = el('fieldset', { classe: 'mc-scelte ca-aree' }, [el('legend', { testo: 'Scegli l\u2019area dove montare il campo' })]);
  for (const a of P.aree) {
    const r = el('input', { type: 'radio', name: 'ca-area', id: 'ca-a-' + a.id, value: a.id });
    r.addEventListener('change', () => { scelte.area = a.id; aggiorna(); });
    const voci = a.pregi.map((x) => el('li', { classe: 'ca-pregio', testo: '+ ' + x })).concat(a.difetti.map((d) => el('li', { classe: 'ca-difetto', testo: '\u2212 ' + DIFETTI[d].testo })));
    voci.push(el('li', { testo: 'Superficie circa ' + a.m2.toLocaleString('it-IT') + ' m\u00b2, cioè ' + a.mqPersona + ' m\u00b2 a persona' }));
    aree.appendChild(el('div', { classe: 'pi-mezzo' }, [r, el('label', { for: 'ca-a-' + a.id }, [el('strong', { testo: a.nome }), el('ul', { classe: 'ca-voci' }, voci)])]));
  }
  const parco = el('fieldset', { classe: 'mc-scelte pi-parco' }, [el('legend', { testo: 'Autoparco: il mezzo per squadra, tende, brande e attrezzi' })]);
  for (const m of dati.mezzi.mezzi) {
    const r = el('input', { type: 'radio', name: 'ca-mezzo', id: 'ca-z-' + m.id, value: m.id });
    r.addEventListener('change', () => { scelte.mezzo = m.id; aggiorna(); });
    const posti = (m.ruoli && m.ruoli.posti) || 0;
    parco.appendChild(el('div', { classe: 'pi-mezzo' }, [r, el('label', { for: 'ca-z-' + m.id }, [el('strong', { testo: m.nome }), el('span', { classe: 'pi-sa', testo: posti + ' posti' + (m.ruoli && m.ruoli.acqua_l ? '; serbatoio d\u2019acqua da ' + m.ruoli.acqua_l.toLocaleString('it-IT') + ' litri' : '') })])]));
  }
  const dpi = el('fieldset', { classe: 'mc-scelte' }, [el('legend', { testo: 'Prima di partire: dispositivi di protezione della squadra' })]);
  for (const [v, tx] of [['ok', 'Controllati: guanti, scarpe di sicurezza, protezione per l\u2019udito e abbigliamento per tutti'], ['dopo', 'Partiamo subito, li prendiamo dopo']]) {
    const r = el('input', { type: 'radio', name: 'ca-dpi', id: 'ca-dpi-' + v, value: v }); r.addEventListener('change', () => { scelte.dpi = v; aggiorna(); });
    dpi.appendChild(el('div', null, [r, el('label', { for: 'ca-dpi-' + v, testo: tx })]));
  }
  aggiorna();
  const corpo = el('div', null, [p(T.avviso_iniziale), p(T.modalita.intro), modo,
    el('h3', { testo: 'Richiesta della sala radio' }), scheda,
    el('h3', { testo: 'Le aree' }), p('Aree ispirate al territorio, non coincidenti con quelle del Piano comunale; pregi e difetti sono inventati dal gioco a ogni partita.', 'mc-nota'), aree,
    el('h3', { testo: 'Autoparco' }), parco, dpi, p(T.guida_reale), p(ctx.stato.senzaWebgl ? T.ui.senza_webgl : '', 'mc-nota'), p(T.nota_docenti, 'mc-nota'), p(T.simulazione_radio, 'mc-nota')]);
  ui.pannello(T.titolo_prova, corpo, [go, ui.bottone(T.ui.nuovo_caso, H.nuovoCaso), ui.bottone(T.ui.impostazioni, () => ui.impostazioni(() => inizio(ctx)))], 'pi-pannello');
}

function dopoCreazione(sim, scelte) {
  const P = sim.miss.campo, a = P.area;
  for (const d of a.difetti) if (DIFETTI[d].bloccante) sim.errore(DIFETTI[d].errore);
  if (a.mqPersona < 20) sim.errore('area_troppo_piccola');
  if (!mezzoAdatto(sim.mezzo)) sim.errore('mezzo_scelto_male');
  if (scelte.dpi !== 'ok') sim.errore('dpi_mancanti');
}

const sc = (t, ok, err) => ({ t, ok, err });
/** Passi dopo la griglia. {nome} = nome di fantasia della persona. */
export const PASSI = {
  picchetti: ['Si monta la prima tenda. I picchetti fanno fatica a entrare nel terreno.', [sc('Si piantano finché i ganci dei tiranti sono a filo del terreno, poi si tendono i tiranti', true), sc('Si lasciano a metà: la tenda sta su lo stesso', false, 'picchetti_a_meta')]],
  terreno: ['Dove va la tenda ci sono sassi e qualche ramo.', [sc('Si pulisce e si livella il terreno, poi si stende il telo', true), sc('Si monta subito: il pavimento della tenda li copre', false, 'terreno_con_sassi')]],
  carico: ['Arrivano le brande, in casse pesanti.', [sc('Con il carrello, oppure in due a turno', true), sc('Un volontario le scarica da solo, per fare prima', false, 'carico_da_solo')]],
  rifornimento: ['Il generatore della colonna mobile è quasi senza carburante.', [sc('Si spegne, si aspetta qualche minuto e si rifornisce, senza fumare', true), sc('Si rifornisce mentre gira, così la luce non manca', false, 'rifornimento_a_motore_acceso')]],
  cavo: ['Bisogna portare la corrente alla segreteria.', [sc('Il cavo passa lungo il bordo del campo, fuori dai corridoi, protetto dove serve', true), sc('Il cavo attraversa il corridoio fra le tende: è la strada più corta', false, 'cavo_nel_passaggio')]],
  cartello_acqua: ['Arriva una vasca con l\u2019acqua per i servizi, accanto a quella da bere.', [sc('Sui rubinetti dei servizi si mette il cartello «acqua non potabile»; l\u2019acqua da bere resta per la cucina e per i pasti', true), sc('È acqua anche quella: si usano tutte e due come capita', false, 'acqua_servizi_come_potabile')]],
  manovra: ['Il camion della colonna mobile deve fare retromarcia vicino alle prime tende.', [sc('Si fanno spostare le persone e un volontario guida il camion da terra', true), sc('Il camion fa manovra da solo: le persone si spostano quando lo vedono', false, 'mezzo_manovra_senza_guida')]],
  famiglia: ['{nome} arriva con il compagno e due figli piccoli.', [sc('La famiglia ha una tenda insieme', true), sc('Due in una tenda e due in un\u2019altra, dove c\u2019è posto', false, 'famiglia_divisa')]],
  deambulatore: ['{nome}, 84 anni, cammina con il deambulatore.', [sc('Le si chiede che cosa le serve e le si dà un posto vicino ai servizi accessibili, su un percorso senza gradini', true), sc('L\u2019ultima tenda libera, in fondo al campo', false, 'anziano_tenda_lontana_servizi')]],
  elettromedicale: ['{nome} di notte usa un apparecchio per respirare che va a corrente.', [sc('Le si chiede che cosa le serve, si avvisa subito il punto sanitario e si assicura una presa con corrente sicura per l\u2019apparecchio', true), sc('Una tenda qualunque: una presa si troverà', false, 'tenda_elettromedicali_senza_corrente')]],
  celiachia: ['{nome} dice in segreteria di avere la celiachia.', [sc('Le si dice chi lo saprà e lo si fa sapere al punto sanitario e alla cucina', true), sc('Si ringrazia: alla mensa sceglierà da sola che cosa mangiare', false, 'dieta_senza_segnalazione')]],
  cane: ['{nome} arriva con il suo cane.', [sc('Si registrano lei e il cane, si spiegano le regole e dove starà il cane, che va nell\u2019area animali', true), sc('Entra con il cane senza registrarlo: c\u2019è tanta fila', false, 'animale_non_censito'), sc('Il cane resta con lei nella tenda', false, 'animali_nelle_tende')]],
  cane_guida: ['{nome} è una persona non vedente e arriva con il suo cane guida.', [sc('Il cane guida resta con la persona, anche nella tenda', true), sc('Il cane va nell\u2019area animali, come tutti gli altri', false, 'cane_guida_separato')]],
  sola: ['{nome}, 70 anni, è arrivata da sola e non conosce nessuno.', [sc('Le si chiede se vuole conoscere un volontario di riferimento e i vicini di tenda', true), sc('La si registra e le si indica la tenda', false, 'persona_sola_ignorata')]],
  riservatezza: ['In segreteria bisogna sapere se qualcuno ha bisogno di assistenza sanitaria.', [sc('Lo si chiede a ognuno a voce bassa, in un angolo riservato, e chi ne ha bisogno va al punto sanitario: non si scrivono diagnosi né farmaci', true), sc('Lo si chiede ad alta voce a tutta la fila, per fare prima', false, 'dati_ad_alta_voce')]],
  promessa: ['{nome} chiede: «Quando torniamo a casa?»', [sc('Si riconosce che l\u2019attesa è faticosa e si dice che ancora non si sa, chi darà le notizie e dove saranno scritte', true), sc('«Domani di sicuro, non si preoccupi»', false, 'promessa_falsa')]],
  bambino: ['Un bambino di sei anni è arrivato con i vicini di casa e non è con i suoi genitori.', [sc('Si resta con lui in due, in vista, e si chiama il responsabile del campo', true), sc('Un volontario lo porta in giro da solo a cercare i genitori', false, 'bambino_solo_gestito_da_soli')]],
  farmaco: ['{nome} chiede una pastiglia per il mal di testa.', [sc('La si accompagna al punto sanitario', true), sc('Le si dà una pastiglia dalla propria borsa', false, 'volontario_dosa_farmaci')]],
  scossa: ['Una scossa di assestamento: la terra trema per qualche secondo. Nessuno si è fatto male.', [sc('Ci si ferma, si fanno uscire le persone dalle tende, si fa il giro del campo (picchetti, tiranti, pali delle luci, vie di esodo) e si avvisa la sala radio', true), sc('Si continua a lavorare: è già passata', false, 'dopo_scossa_nessun_controllo')]],
  vento: ['Il vento rinforza e le tende sbattono.', [sc('Si ricontrollano picchetti e tiranti e si chiudono porte e finestre delle tende', true), sc('Si aspetta che passi', false, 'picchetti_a_meta')]],
  neve: ['Nevica da un\u2019ora: sul telo delle tende c\u2019è uno strato di neve.', [sc('Si toglie spingendo piano il telo dall\u2019interno, senza salire sulle tende', true), sc('Si aspetta domattina', false, 'neve_sul_tetto')]],
  pioggia: ['Piove forte e l\u2019acqua comincia a correre fra le tende.', [sc('Si scava una canaletta attorno alle tende per allontanare l\u2019acqua', true), sc('Non si fa niente: l\u2019acqua andrà via da sola', false, 'terreno_nudo_con_pioggia')]],
  malore: ['In mensa un signore dice che si sente molto male e si siede a terra.', [sc('Uno resta con lui, l\u2019altro chiama il 112 e avvisa il punto sanitario; si tiene libero il passaggio', true), sc('Gli si dice di andare a sdraiarsi in tenda', false, 'malore_senza_112'), sc('Gli si dà un farmaco che uno dei volontari ha con sé', false, 'volontario_dosa_farmaci')]]
};

/** Elenco dei passi dopo la griglia, in ordine: allestimento, segreteria, evento del tempo, eventuale malore. */
export function passiCampo(P) {
  const out = [];
  for (const k of P.allestimento) out.push({ k, fase: 'Allestimento' });
  for (const q of P.richieste) out.push({ k: q.id, nome: q.nome, fase: 'Segreteria' });
  // fango: errore solo se c'era un'area buona con il fondo non sterrato (nessuna penalità per una scelta che non c'era)
  const alternativa = P.aree.some((a) => a.id !== P.area.id && a.difetti.indexOf('sterrato') < 0 && !a.difetti.some((d) => DIFETTI[d].bloccante) && a.mqPersona >= 20);
  if (P.evento === 'pioggia' && P.area.difetti.indexOf('sterrato') >= 0) out.push({ k: 'pioggia', fase: 'Il tempo cambia', info: 'Con la pioggia il fondo di terra battuta diventa fango.' + (alternativa ? '' : ' Fra le aree proposte non ce n\u2019era una migliore: si scava una canaletta.'), err: alternativa ? 'terreno_nudo_con_pioggia' : null });
  else out.push({ k: P.evento, fase: P.evento === 'scossa' ? 'Scossa di assestamento' : 'Il tempo cambia' });
  if (P.malore) out.push({ k: 'malore', fase: 'In mensa' });
  return out;
}

/** Griglia dall'alto: si sceglie una parte nell'elenco e si tocca una casella; toccando una parte posata la si toglie. */
function costruzione(sim, ui, fatto) {
  const P = sim.miss.campo, G = P.griglia, el = ui.el, posati = [];
  let scelto = 'segreteria', fuoco = -1;
  const conta = (id) => posati.filter((q) => q.id === id).length;
  const terreno = { piano: 'prato in piano', basso: 'punto basso, dove si raccoglie l\u2019acqua', pendio: 'tratto in pendenza', ingresso: 'ingresso dalla strada' };
  const mostra = () => {
    const Esc = ELEMENTI.find((z) => z.id === scelto);
    const pal = el('div', { classe: 'ca-palette', role: 'group', 'aria-label': 'Parti del campo da posare' });
    for (const E of ELEMENTI) {
      const b = ui.bottone(E.sigla + ' ' + conta(E.id) + '/' + E.n, () => { scelto = E.id; mostra(); }, 'btn ca-parte' + (scelto === E.id ? ' ca-scelta' : '') + (conta(E.id) >= E.n ? ' ca-completa' : ''), E.nome + ', posate ' + conta(E.id) + ' su ' + E.n);
      b.setAttribute('aria-pressed', scelto === E.id ? 'true' : 'false');
      pal.appendChild(b);
    }
    const stato = ui.p('Stai posando: ' + Esc.sigla + ' = ' + Esc.nome + ' (' + conta(scelto) + ' su ' + Esc.n + ')', 'ca-stato');
    const gr = el('div', { classe: 'ca-griglia', role: 'group', 'aria-label': 'Area del campo vista dall\u2019alto, nord in alto: ' + COLONNE + ' colonne e ' + RIGHE + ' righe' });
    const T = perTipo(posati);
    G.celle.forEach((c, i) => {
      const q = posati.find((z) => z.x === c.x && z.y === c.y), E = q && ELEMENTI.find((z) => z.id === q.id);
      const etich = 'Riga ' + (c.y + 1) + ', colonna ' + (c.x + 1) + ': ' + terreno[c.tipo] + (E ? ', ' + E.nome + ' (tocca per togliere)' : '');
      const b = ui.bottone(E ? E.sigla : c.tipo === 'ingresso' ? 'IN' : c.tipo === 'basso' ? '\u25bc' : c.tipo === 'pendio' ? '\u2571' : '', () => {
        fuoco = i;
        if (q) posati.splice(posati.indexOf(q), 1);
        else if (libera(G, posati, c.x, c.y)) { const EE = ELEMENTI.find((z) => z.id === scelto); if (conta(scelto) < EE.n) { posati.push({ id: scelto, x: c.x, y: c.y }); if (conta(scelto) >= EE.n) { const nx = ELEMENTI.find((z) => conta(z.id) < z.n); if (nx) scelto = nx.id; } } else ui.annuncia('Hai già posato tutte le parti «' + EE.nome + '»: toccane una per spostarla.', 4); }
        mostra();
      }, 'btn ca-cella ca-' + c.tipo + (E ? ' ca-pieno ca-e-' + E.id : ''), etich);
      gr.appendChild(b);
    });
    void T;
    const leg = el('ul', { classe: 'ca-legenda' }, [
      el('li', { testo: 'IN = ingresso dalla strada (resta libero: è da qui che entrano persone e ambulanza).' }),
      el('li', { testo: '\u25bc = punto basso, dove con la pioggia si raccoglie l\u2019acqua.' + (P.area.pendioParziale ? ' \u2571 = tratto in pendenza.' : '') }),
      el('li', { testo: 'Vento da ' + P.vento.da + ': sottovento è ' + VENTO_TESTO[P.vento.lato] + '. Nord in alto.' }),
      el('li', { testo: 'Distanze in caselle, scala di gioco: «lontano» vuol dire almeno tre caselle.' })
    ]);
    const apri = ui.bottone('Apri il campo', () => {
      const r = controlla(G, posati, P.vento);
      if (r.manca.length) { ui.annuncia('Mancano ancora: ' + r.manca.map((m) => ELEMENTI.find((z) => z.id === m).nome).join(', ') + '.', 6); return; }
      if (r.errori.length && sim.modalita === 'con-aiuto') {
        const lista = el('ul', { classe: 'mc-errori' }, r.errori.map((k) => { const t = sim.dati.testi.errori[k]; return el('li', { classe: 'mc-errore' }, [el('p', { testo: t.esito }), el('p', { testo: 'Che cosa fare: ' + t.diverso })]); }));
        ui.pannello('Prima di aprire il campo', el('div', null, [ui.p('Qualcosa non va ancora. Proviamo così:'), lista]), [ui.bottone('Correggo la disposizione', mostra, 'btn mc-btn-primario'), ui.bottone('Apro lo stesso', () => { for (const k of r.errori) sim.errore(k); fatto(posati); })], 'pi-pannello');
        return;
      }
      for (const k of r.errori) sim.errore(k);
      fatto(posati);
    }, 'btn mc-btn-primario');
    ui.pannello('Allestisci il campo: ' + P.area.nome, el('div', { classe: 'ca-costruttore' }, [ui.p('Scegli una parte, poi tocca una casella. Tocca una parte già posata per toglierla.'), el('div', { classe: 'ca-zona' }, [el('div', { classe: 'ca-comandi' }, [stato, pal]), gr, el('div', { classe: 'ca-info' }, [el('ul', { classe: 'ca-nomi' }, ELEMENTI.map((z) => el('li', { testo: z.sigla + ' = ' + z.nome }))), leg])])]), [apri], 'pi-pannello ca-pannello');
    if (fuoco >= 0) { const cc = document.querySelectorAll('.ca-cella')[fuoco]; if (cc) cc.focus(); }
  };
  mostra();
}

function dialogo(sim, id, ui, chiudi) {
  const P = sim.miss.campo, el = ui.el, passi = passiCampo(P), r = creaRng((sim.seme ^ 0x5eed) >>> 0);
  let i = 0;
  const spiega = (k, poi, txt) => { const d = ((sim.dati.testi || {}).errori || {})[k]; if (sim.modalita !== 'con-aiuto' || !d) { ui.annuncia(txt, 4); poi(); return; } ui.pannello('Da rivedere', el('div', { classe: 'pi-dialogo' }, [ui.p(d.esito), ui.p('Che cosa fare: ' + d.diverso), ui.p('Perché: ' + d.perche), ui.p('Da ricordare: ' + d.ricorda)]), [ui.bottone('Ho capito, avanti', poi, 'btn mc-btn-primario')], 'pi-pannello'); };
  const mostra = () => {
    if (i >= passi.length) { chiudi(); return; }
    const X = passi[i], D = PASSI[X.k], bott = [];
    if (X.info && !X.mostrata) { X.mostrata = true; if (X.err) sim.errore(X.err); ui.pannello(X.fase, el('div', { classe: 'pi-dialogo' }, [ui.p(X.info)]), [ui.bottone('Avanti', mostra, 'btn mc-btn-primario')], 'pi-pannello'); return; }
    const sc2 = D[1].slice(); for (let j = sc2.length - 1; j > 0; j--) { const q = r.intero(0, j); const t = sc2[j]; sc2[j] = sc2[q]; sc2[q] = t; }
    for (const s of sc2) bott.push(ui.bottone(s.t, () => { const avanti = () => { i++; mostra(); }; if (!s.ok) { sim.errore(s.err); spiega(s.err, avanti, 'Scelta da rivedere: il perché è nel riepilogo finale.'); } else avanti(); }, 'btn pi-scelta'));
    ui.pannello(X.fase, el('div', { classe: 'pi-dialogo' }, [ui.p(D[0].replace('{nome}', X.nome || ''))]), bott, 'pi-pannello');
  };
  costruzione(sim, ui, () => mostra());
}

export function avviaCampo(radice) {
  const base = radice.getAttribute('data-mezzi') || '../pronto-intervento/dati/mezzi.json';
  return fetch(base).then((r) => { if (!r.ok) throw new Error('mezzi: ' + r.status); return r.json(); }).then((m) => {
    MEZZI_GRUPPO = m;
    return avvia(radice, { propri: ['regole', 'testi'], generatore: generaMissione, nuovoSeme, inizio, dopoCreazione, dialogo, titolo: 'campo' });
  });
}
if (typeof document !== 'undefined') { const r = document.getElementById('gioco'); if (r) avviaCampo(r).catch((e) => { r.textContent = 'Il gioco non si è avviato: ' + e.message; if (window.console) console.error(e); }); }
export { costruzione, dopoCreazione, RIGHE };
