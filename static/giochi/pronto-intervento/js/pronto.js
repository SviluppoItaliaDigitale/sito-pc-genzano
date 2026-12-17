// pronto.js: la modalità «Pronto intervento» del Gruppo comunale di Protezione Civile di Genzano sopra il motore comune (../motore-castelli).
// Autoparco con i mezzi veri del Gruppo, turno di tre interventi a catena chiesti dalla sala radio, passi sul posto e punteggio.
// Regole dei passi dai pareri degli esperti (agronomo forestale, geologo, meteorologo, RSPP, tecnico radio: cartella simulatori-esperti
// del progetto). Il volontario fa solo ciò che fa davvero: niente lavoro di Vigili del Fuoco, 118 o polizia, niente traffico.

import { avvia } from '../../motore-castelli/js/main.js';
import { generaTurno, firma, idoneo, TIPI } from './generatore.js';
import { creaRng } from '../../motore-castelli/js/util.js';

function nuovoSeme(mem, dati) {
  const recenti = mem.leggi('firme-pi', []);
  let seme = 0, f = '';
  for (let i = 0; i < 80; i++) {
    seme = (Math.random() * 4294967296) >>> 0;
    const m = generaTurno(dati, seme, {});
    f = firma(m);
    if (m.raggiungibile && recenti.indexOf(f) < 0) break;
  }
  recenti.push(f); while (recenti.length > 6) recenti.shift(); mem.scrivi('firme-pi', recenti);
  return seme;
}

/** Breve scheda di che cosa sa fare un mezzo: dai ruoli dei dati, non dal nome. */
function sa(m) {
  const R = m.ruoli || {}, a = m.accesso || {}, v = [];
  if (R.acqua_l) v.push((R.aib ? 'antincendio, ' : 'rifornimento, ') + R.acqua_l.toLocaleString('it-IT') + ' litri');
  if (R.lama) v.push('lama spazzaneve e spargisale');
  if (R.cestello) v.push('piattaforma aerea (cestello)');
  if (R.sacchi) v.push('porta ' + R.sacchi + ' sacchi di sabbia');
  if (R.traino) v.push('può trainare l\u2019idrovora carrellata');
  if (R.drone) v.push('squadra e drone');
  v.push(R.posti + ' posti');
  v.push(a.bianca ? (a.stretta ? 'entra anche nelle strade bianche strette' : 'entra nelle strade bianche larghe') : 'solo strade asfaltate');
  return v.join('; ');
}

function inizio(ctx) {
  const { ui, H, dati, T } = ctx, M = dati.missione, S = M.scheda, el = ui.el, p = ui.p, I1 = S.interventi[0];
  const modo = el('fieldset', { classe: 'mc-scelte' }, [el('legend', { testo: T.ui.modalita })]);
  const rb = (id, tx, sel) => { const r = el('input', { type: 'radio', name: 'pi-modo', id: 'pi-m-' + id, value: id }); if (sel) r.checked = true; modo.appendChild(el('div', null, [r, el('label', { for: 'pi-m-' + id, testo: tx })])); return r; };
  rb('con-aiuto', T.modalita['con-aiuto'], true); const rL = rb('libera', T.modalita.libera, false);
  const riga = (a, b) => el('li', { classe: 'pi-voce' }, [el('strong', { testo: a + ': ' }), b]);
  const scheda = el('ul', { classe: 'pi-scheda', 'aria-label': 'Attivazione della sala radio' }, [
    riga('Giornata', S.nome_giornata),
    riga('Primo intervento', I1.nome + ', ' + I1.luogo),
    riga('Dopo', 'altri due interventi arrivano via radio, senza rientrare in sede: il mezzo resta quello scelto adesso'),
    riga('Partenza', 'Sede del Gruppo comunale di Protezione Civile, Genzano di Roma'),
    riga('Tempo a disposizione', 'circa ' + Math.round(M.tempo_previsto_s / 60) + ' minuti per tutto il turno (solo in modalità Libera)')
  ]);
  const scelte = { mezzo: null, idrovora: false, controlli: {} };
  const parco = el('fieldset', { classe: 'mc-scelte pi-parco' }, [el('legend', { testo: 'Autoparco: scegli il mezzo per il primo intervento' })]);
  const go = ui.bottone(T.ui.inizia, () => { scelte.idrovora = !!idr.checked; H.inizia({ modalita: rL.checked ? 'libera' : 'con-aiuto', cinture: true, scelte }); }, 'btn mc-btn-primario');
  const aggiorna = () => { go.disabled = !(scelte.mezzo && cint.checked && dpi.checked && scelte.controlli.carburante); };
  for (const m of dati.mezzi.mezzi) {
    const r = el('input', { type: 'radio', name: 'pi-mezzo', id: 'pi-z-' + m.id, value: m.id });
    r.addEventListener('change', () => { scelte.mezzo = m.id; aggiorna(); });
    parco.appendChild(el('div', { classe: 'pi-mezzo' }, [r, el('label', { for: 'pi-z-' + m.id }, [el('strong', { testo: m.nome }), el('span', { classe: 'pi-sa', testo: sa(m) })])]));
  }
  const idr = el('input', { type: 'checkbox', id: 'pi-idrovora' });
  const att = el('div', { classe: 'mc-campo' }, [idr, el('label', { for: 'pi-idrovora', testo: 'Aggancia l\u2019idrovora carrellata della Regione (solo i pick-up possono trainarla)' })]);
  const cint = el('input', { type: 'checkbox', id: 'pi-cint' }), dpi = el('input', { type: 'checkbox', id: 'pi-dpi' });
  cint.addEventListener('change', aggiorna); dpi.addEventListener('change', aggiorna);
  const carb = S.carburante = scelte.carburanteLivello = S.carburante || (creaRng((ctx.seme ^ 0x77) >>> 0)() < 0.28 ? 'basso' : 'ok'); // nelle scelte, perché la partenza rigenera la scheda
  const gr = el('fieldset', { classe: 'mc-scelte' }, [el('legend', { testo: carb === 'basso' ? 'Carburante: spia della riserva accesa' : 'Carburante: tre quarti di serbatoio' })]);
  for (const [v, tx] of [['va', 'Va bene'], ['segnala', 'Non va bene: faccio rifornimento prima di partire']]) {
    const r = el('input', { type: 'radio', name: 'pi-carb', id: 'pi-carb-' + v, value: v }); r.addEventListener('change', () => { scelte.controlli.carburante = v; aggiorna(); });
    gr.appendChild(el('div', null, [r, el('label', { for: 'pi-carb-' + v, testo: tx })]));
  }
  aggiorna();
  const corpo = el('div', null, [p(T.avviso_iniziale), p(T.modalita.intro), p(T.modalita.nota_piccoli), modo,
    el('h3', { testo: 'Attivazione della sala radio' }), scheda, p('Indirizzi e località sono di fantasia; i mezzi sono quelli veri del Gruppo.', 'mc-nota'),
    el('h3', { testo: 'Autoparco' }), parco, att,
    el('h3', { testo: 'Prima di partire' }),
    el('div', { classe: 'mc-campo' }, [cint, el('label', { for: 'pi-cint', testo: 'Cinture allacciate per tutta la squadra' })]),
    el('div', { classe: 'mc-campo' }, [dpi, el('label', { for: 'pi-dpi', testo: 'Controllato: squadra formata per i compiti della giornata e dispositivi di protezione completi a bordo' })]),
    gr, p(T.guida_reale), p(ctx.stato.senzaWebgl ? T.ui.senza_webgl : '', 'mc-nota'), p(T.nota_docenti, 'mc-nota'), p(T.simulazione_radio, 'mc-nota')]);
  ui.pannello(T.titolo_prova, corpo, [go, ui.bottone(T.ui.nuovo_caso, H.nuovoCaso), ui.bottone(T.ui.impostazioni, () => ui.impostazioni(() => inizio(ctx)))], 'pi-pannello');
}

function dopoCreazione(sim, scelte) {
  const S = sim.miss.scheda, mezzo = sim.mezzo;
  sim.flag.mezzo_giusto = S.interventi[0].idoneo !== false; sim.pi = { acqua: (mezzo.ruoli && mezzo.ruoli.acqua_l) || 0, sacchi: (mezzo.ruoli && mezzo.ruoli.sacchi) || 0, idrovora: !!scelte.idrovora };
  if (scelte.idrovora && !(mezzo.ruoli && mezzo.ruoli.traino)) { sim.errore('idrovora_non_agganciabile'); sim.pi.idrovora = false; }
  if (S.interventi[0].idoneo === false) sim.errore('mezzo_scelto_male', { giusto: TIPI[S.interventi[0].tipo].serve });
  if ((S.carburante || scelte.carburanteLivello) === 'basso') { if ((scelte.controlli || {}).carburante === 'segnala') sim.limite += 40; else { sim.errore('carburante_ignorato'); const f0 = sim._regole.bind(sim); sim._regole = function (h) { f0(h); if (!this.finita && this.tempoUtile > this.limite * 0.5) this._fallimento('carburante'); }; } }
  // intervento antincendio: per regola di gioco dichiarata la sala consente sirena e lampeggiante finché l'intervento non è concluso
  // risposta «Mezzo non idoneo»: la sala manda un altro mezzo e la squadra passa all'intervento dopo
  sim.su('radio_risposta', (e) => {
    const msg = sim.miss.messaggi[e.id]; if (!msg || !msg.intervento) return;
    const o = sim.obiettivi[sim.iObj]; if (!o || o.id !== 'i' + msg.intervento) return;
    if (e.chiave === 'non_idoneo' && msg.attesa === 'non_idoneo') setTimeout(() => salta(sim, o), 1200);
    else if (e.chiave === 'non_idoneo') sim.errore('non_idoneo_sbagliato');
    if (S.interventi[msg.intervento - 1].tipo === 'aib' && msg.attesa === 'ricevuto' && e.chiave === 'ricevuto') { sim.urgenteConsentito = true; sim.emetti('urgente_abilitato', {}); }
  });
  // finito l'intervento antincendio l'urgenza cessa: sirena e lampeggiante si spengono
  sim.su('obiettivo', () => { if (sim.urgenteConsentito) { sim.urgenteConsentito = false; sim.v.sirena = false; sim.v.lampeggiante = false; } });
}

function salta(sim, o) {
  if (sim.finita || o.fatto) return;
  o.fatto = true; o.saltato = true; sim.inCorso = null; sim.iObj++;
  sim._valutaEventi({ tipo: 'obiettivo_completato', id: o.id });
  sim.emetti('obiettivo', { id: o.id, nome: o.testo_hud + ' (affidato a un altro mezzo)' });
  sim._navCalcola();
  if (sim.iObj >= sim.obiettivi.length) sim._termina('vittoria');
}

/** Passi sul posto per tipo di intervento. ok = scelta giusta; err = chiave dell'errore spiegato nel riepilogo (testi.json). */
function passiDi(I, sim) {
  const R = sim.mezzo.ruoli || {}, passi = [], sc = (t, ok, err) => ({ t, ok, err });
  const info = (testo, err) => passi.push({ testo, info: true, err });
  const scelta = (testo, sc2) => passi.push({ testo, scelte: sc2 });
  if (I.idoneo === false) { info('Sul posto si vede che il mezzo non può fare questo intervento: serve ' + TIPI[I.tipo].serve + '. Si avvisa la sala radio, che manda il mezzo giusto: il tempo del viaggio è perso.', I.k > 1 ? 'mezzo_non_idoneo_accettato' : null); return passi; }
  switch (I.tipo) {
    case 'aib':
      scelta('Il fumo va verso est, il vento arriva da ovest. Dove si ferma il mezzo?', [sc('Sopravvento, fuori dal fumo, con la strada libera alle spalle per andare via in fretta', true), sc('Sottovento, vicino alle fiamme, per stendere meno tubo', false, 'aib_sottovento'), sc('In mezzo alla strada bianca, senza lasciare passaggio', false, 'via_fuga')]);
      scelta('Prima di scendere con la lancia?', [sc('Dispositivi antincendio completi per tutti e avviso alla sala radio con luogo, vento ed eventuali case vicine; se c\u2019è il direttore delle operazioni di spegnimento, si seguono le sue istruzioni', true), sc('Si comincia subito: è solo un piccolo fuoco', false, 'dpi')]);
      scelta('Da che parte si attacca il fuoco?', [sc('Dalla coda o dai fianchi, avanzando verso la testa e tenendo libera la via di fuga', true), sc('Dalla testa, davanti alle fiamme che avanzano', false, 'testa_fuoco')]);
      if ((R.acqua_l || 0) < 1000) scelta('L\u2019operatore al mezzo vede che l\u2019acqua del modulo sta finendo. Che cosa si fa?', [sc('Si avvisa chi è alla lancia e si chiede per tempo il rifornimento alla sala radio', true), sc('Si continua finché esce acqua, poi si vedrà', false, 'acqua_finita')]);
      scelta('Le fiamme non si vedono più. E ora?', [sc('Bonifica: si bagna e si smuove il terreno caldo lungo tutto il bordo finché non fuma più, poi lo si dice alla sala', true), sc('Si riparte subito: il fuoco è spento', false, 'bonifica'), sc('Si copre di terra ciò che fuma ancora', false, 'bonifica')]);
      break;
    case 'rifornimento':
      scelta('Dove si mette l\u2019autobotte?', [sc('Su strada asfaltata, lontano dal fronte e fuori dal fumo, con lo spazio per far arrivare e ripartire i mezzi', true), sc('Dentro la strada bianca, più vicino al fuoco', false, 'via_fuga')]);
      scelta('Come si travasa l\u2019acqua?', [sc('Si collega la manichetta, si apre piano e si controlla il livello del mezzo che riceve', true), sc('Si apre tutto e si lascia andare', false, 'travaso')]);
      scelta('Finito il travaso?', [sc('Si chiude, si scollega e si dice alla sala quanta acqua resta', true), sc('Si riparte senza dire nulla', false, 'comunicazione')]);
      break;
    case 'ramo': {
      const forte = I.vento_kmh >= 60;
      scelta('Il ramo pende sulla carreggiata e le auto ci passano sotto.', [sc('Si delimita con il nastro la zona di lavoro, restando fuori dalla carreggiata, e si chiede alla sala radio di far intervenire la polizia locale per chiudere o regolare la strada', true), sc('Un volontario ferma le auto con la paletta', false, 'traffico')]);
      if (forte) scelta('Raffiche fino a ' + I.vento_kmh + ' km/h. Si alza il cestello?', [sc('No: con vento forte il cestello resta giù; si tengono le persone lontane dalla zona di caduta e si aspetta che il vento cali, come dice il manuale della piattaforma', true), sc('Sì, si fa in fretta', false, 'cestello_vento')]);
      scelta('Chi sale sul cestello e taglia?', [sc('Un volontario formato per la piattaforma e per la motosega, con casco con sottogola, visiera e cuffie, imbracatura agganciata e protezioni antitaglio; nessuno sotto', true), sc('Il primo libero della squadra', false, 'formazione')]);
      break;
    }
    case 'allagamento':
      if (!sim.pi.idrovora) { info('L\u2019idrovora non è agganciata: senza pompa l\u2019acqua non cala. Si chiede alla sala radio di mandarla.', 'mezzo_non_idoneo_accettato'); }
      scelta('Lo scantinato ha mezzo metro d\u2019acqua e il livello non sale più. Prima di calare la pompa?', [sc('Si chiede il via alla sala radio e si fa togliere la corrente all\u2019edificio', true), sc('Si scende in cantina a vedere quanta acqua c\u2019è', false, 'scendere_acqua'), sc('Si cala subito la pompa: l\u2019acqua sta rovinando tutto', false, 'corrente')]);
      scelta('Dove va il tubo di scarico?', [sc('Lontano dall\u2019edificio e dalle bocche di lupo, dove indicano la sala o il tecnico del Comune', true), sc('Sul marciapiede davanti al portone', false, 'scarico')]);
      scelta('In fondo alla strada c\u2019è un sottopasso con l\u2019acqua che scorre.', [sc('Lo si segnala alla sala radio da lontano: in acqua che scorre e nei sottopassi non si entra', true), sc('Lo si attraversa a piedi per controllare', false, 'acqua_corrente')]);
      break;
    case 'sacchi':
      scelta('Dove si mettono i sacchi?', [sc('Davanti a porte e bocche di lupo, a file sfalsate come i mattoni', true), sc('Uno per porta, in fila', false, 'sacchi')]);
      scelta('Come si sollevano?', [sc('In due, piegando le gambe e con la schiena dritta; guanti, scarpe antinfortunistiche e alta visibilità', true), sc('Da soli, tirando con la schiena per fare prima', false, 'movimentazione')]);
      scelta('L\u2019acqua scorre forte sulla strada vicino a un sottopasso.', [sc('Lo si segnala alla sala radio e si sta lontani', true), sc('Si attraversa a piedi per fare prima', false, 'acqua_corrente')]);
      break;
    case 'neve':
      scelta('Quando si sparge il sale?', [sc('Appena comincia a nevicare e di nuovo dopo il passaggio della lama', true), sc('Solo quando la neve è già diventata ghiaccio', false, 'sale')]);
      // soglie di gioco (parere del meteorologo, AINEVA 2006): sale efficace fino a circa -3 °C, meno efficace fra -3 e -7 °C, insufficiente sotto -7 °C
      if (I.temp <= -7) scelta('Il termometro segna ' + I.temp + ' °C, un freddo eccezionale per i Castelli. Che cosa si usa?', [sc('Ghiaino o sabbia, e catene: con questo freddo il sale non basta', true), sc('Più sale', false, 'sale_freddo')]);
      else if (I.temp < -3) scelta('Il termometro segna ' + I.temp + ' °C. Il sale funziona?', [sc('Sì, ma funziona meno: se ne sparge di più, si ripassa e si tiene pronto il ghiaino', true), sc('Sì, basta una passata come sempre', false, 'sale_freddo')]);
      else scelta('Il termometro segna ' + I.temp + ' °C. Il sale funziona?', [sc('Sì, a questa temperatura il sale funziona', true), sc('No, serve solo la sabbia', false, 'sale_freddo')]);
      scelta('Come si affronta la salita con le catene?', [sc('Piano, senza fermarsi a metà e senza frenate brusche', true), sc('Ci si ferma a metà per controllare', false, 'salita')]);
      break;
    case 'spalatura':
      scelta('La persona usa la carrozzina e deve andare a una visita. Che cosa si libera?', [sc('Il passaggio dalla porta al punto in cui si ferma l\u2019auto, largo quanto la carrozzina, poi si sparge un po\u2019 di sale', true), sc('Solo il gradino davanti alla porta', false, 'spalatura')]);
      scelta('Come si spala?', [sc('A turno, spingendo la neve invece di sollevarla, con pause; chi ha problemi di cuore non spala', true), sc('Una persona sola, senza pause', false, 'fatica')]);
      break;
  }
  return passi;
}

function dialogo(sim, id, ui, chiudi) {
  const I = sim.miss.scheda.interventi[+id.slice(1) - 1], el = ui.el, passi = passiDi(I, sim);
  const r = creaRng((sim.seme ^ (I.k * 7919)) >>> 0);
  let i = 0;
  const mostra = () => {
    if (i >= passi.length) { chiudi(); return; }
    const P = passi[i], corpo = el('div', { classe: 'pi-dialogo' }, [ui.p(P.testo)]), bott = [];
    if (P.info) { if (P.err) sim.errore(P.err); bott.push(ui.bottone('Avanti', () => { i++; mostra(); }, 'btn mc-btn-primario')); }
    else {
      const sc2 = P.scelte.slice(); for (let j = sc2.length - 1; j > 0; j--) { const q = r.intero(0, j); const t = sc2[j]; sc2[j] = sc2[q]; sc2[q] = t; }
      for (const s of sc2) bott.push(ui.bottone(s.t, () => { if (!s.ok) { sim.errore(s.err); ui.annuncia('Passo da rivedere: il perché è nel riepilogo finale.', 4); } i++; mostra(); }, 'btn pi-scelta'));
    }
    ui.pannello('Intervento ' + I.k + ': ' + I.breve, corpo, bott, 'pi-pannello');
  };
  mostra();
}

export function avviaPronto(radice) {
  return avvia(radice, { propri: ['mezzi', 'regole', 'testi'], generatore: generaTurno, nuovoSeme, inizio, dopoCreazione, dialogo, titolo: 'pronto' });
}
if (typeof document !== 'undefined') { const r = document.getElementById('gioco'); if (r) avviaPronto(r).catch((e) => { r.textContent = 'Il gioco non si è avviato: ' + e.message; if (window.console) console.error(e); }); }
void idoneo;
export { passiDi, salta, dopoCreazione };
