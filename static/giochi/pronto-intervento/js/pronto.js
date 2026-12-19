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
  if (R.faro) v.push('torre faro e generatore');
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
    case 'frana':
      scelta('Detriti e fango sulla carreggiata, il versante sopra è bagnato e perde ancora qualche sasso. Dove si ferma la squadra?', [sc('Fuori dalla frana e lontano dal piede del versante, in piano, con la via di fuga libera; si avvisa la sala radio', true), sc('Vicino ai detriti, per vedere quanto è grande la frana', false, 'avvicinarsi_frana'), sc('Sotto il versante, da dove si vede meglio', false, 'sotto_versante')]);
      scelta('Un automobilista vuole passare sopra i detriti.', [sc('Gli si dice di non passare e si chiede alla sala radio di far intervenire la polizia locale per chiudere la strada', true), sc('Un volontario ferma le auto con le braccia e le fa passare una alla volta', false, 'traffico')]);
      scelta('Una famiglia che abita vicino al versante vuole rientrare a prendere le sue cose.', [sc('Si riferisce alla sala radio: se rientrare lo decide il Comune; intanto si resta con loro in un posto sicuro, lontano dal versante', true), sc('Li si accompagna dentro un momento', false, 'rientro_casa')]);
      break;
    case 'caditoie':
      scelta('In fondo alla discesa l\u2019acqua copre mezza carreggiata e le griglie sono piene di foglie e grandine. Dove si ferma il mezzo?', [sc('Sul lato alto della strada, fuori dall\u2019acqua, con le luci accese', true), sc('In fondo alla discesa, per guardare da vicino', false, 'fermarsi_in_basso'), sc('Si attraversa piano con il mezzo per arrivare dall\u2019altra parte', false, 'attraversare_acqua')]);
      scelta('Due griglie sono intasate e un tombino è senza coperchio, sotto l\u2019acqua.', [sc('I chiusini non si toccano: si dice alla sala radio dove sono, perché avvisi il Comune, e si resta fuori dall\u2019acqua', true), sc('Si solleva un chiusino per far scendere l\u2019acqua', false, 'sollevare_chiusino'), sc('Si entra in acqua per liberare la griglia', false, 'acqua_corrente')]);
      scelta('Mentre si stendono i teli si sente un tuono.', [sc('Si interrompe e si va al riparo nel mezzo con portiere e finestrini chiusi, o in un edificio; si riprende 30 minuti dopo l\u2019ultimo tuono', true), sc('Si continua: il temporale è ancora lontano', false, 'tuono_lontano'), sc('Ci si ripara sotto l\u2019albero del marciapiede', false, 'albero_isolato')]);
      break;
    case 'caldo':
      scelta('La signora apre la porta, ma parla a fatica, è confusa e barcolla.', [sc('Si chiama subito il 112, si dice che cosa si vede e si resta con lei in un posto fresco, seguendo le indicazioni della centrale', true), sc('Le si dà una pastiglia per la febbre', false, 'farmaco_di_iniziativa'), sc('Si aspetta mezz\u2019ora per vedere se passa', false, 'attesa_confusione')]);
      scelta('Un\u2019altra persona sola dice: «Il dottore mi ha detto di bere poco, per il cuore».', [sc('Si lascia l\u2019acqua a disposizione, senza insistere sulle quantità, e si consiglia di sentire il medico curante', true), sc('Le si dice di bere almeno due litri al giorno', false, 'acqua_forzata')]);
      scelta('In casa ci sono 36 gradi e il ventilatore è acceso.', [sc('Non puntarlo addosso, ombreggiare le finestre al sole e stare nella stanza più fresca; le si propone il luogo fresco indicato dal Comune', true), sc('Si gira il ventilatore verso di lei', false, 'ventilatore_sul_corpo')]);
      scelta('Un volontario dice: «Non ho sete, bevo dopo il giro».', [sc('Si beve acqua a intervalli anche senza sete, con una pausa all\u2019ombra fra una visita e l\u2019altra', true), sc('Un caffè freddo e una bibita gassata ghiacciata, e si riparte', false, 'bibita_sbagliata')]);
      break;
    case 'smarrita':
      scelta('Al punto di ritrovo, vicino al bosco, ci sono già altre squadre.', [sc('Si comunica l\u2019arrivo alla sala radio e si aspetta dal coordinatore il settore da cercare', true), sc('Si entra subito dal sentiero più vicino', false, 'settore_non_assegnato')]);
      scelta('Nel bosco comincia a fare buio. Come si resta in contatto?', [sc('In coppia, con radio accesa e controlli ai tempi stabiliti, dicendo il punto raggiunto; se il contatto si perde ci si ferma e si torna all\u2019ultimo punto noto', true), sc('Ci si separa per coprire più terreno', false, 'squadra_divisa'), sc('Si spegne la radio per non disturbare', false, 'squadra_divisa')]);
      scelta('Un volontario vede un uomo anziano che corrisponde alla descrizione.', [sc('Ci si avvicina con calma, ci si presenta, non lo si lascia solo e si dice alla sala «persona rintracciata», il punto e se sembra stare bene o ha bisogno di aiuto sanitario, senza il nome', true), sc('Gli si corre incontro chiamandolo per nome da lontano', false, 'avvicinamento_brusco'), sc('Si dice alla radio il nome della persona', false, 'nome_in_radio')]);
      break;
    case 'evento':
      scelta('Prima di aprire il punto informazioni, che cosa si chiede a chi coordina la festa?', [sc('Chi coordina l\u2019evento, quali compiti spettano alla squadra e chi sono i referenti di polizia locale e soccorso sanitario', true), sc('Niente: si apre subito e si decide strada facendo', false, 'senza_briefing'), sc('Si offre di aiutare a controllare gli ingressi', false, 'controllo_accessi')]);
      scelta('Un\u2019auto si ferma davanti al punto e il conducente chiede dove parcheggiare. Il vigile non si vede.', [sc('Si indica il percorso già deciso dal Comune e per il resto si chiama la polizia locale via radio', true), sc('Un volontario prende la paletta e fa passare le auto', false, 'traffico')]);
      scelta('Una bambina di sei anni piange: ha perso i genitori fra la gente.', [sc('Resta al punto informazioni con due volontari, in vista; si avvisa la sala radio e si annuncia un messaggio generico per i genitori', true), sc('Si annuncia il suo nome al microfono', false, 'nome_al_microfono'), sc('Una volontaria la porta da sola a cercarli fra la folla', false, 'bambino_da_solo')]);
      scelta('Un uomo anziano si siede a terra e dice che non si sente bene.', [sc('Si chiama il 112, si resta accanto a lui e si seguono le indicazioni della centrale', true), sc('Lo si lascia riposare e si torna al banco', false, 'lasciato_solo')]);
      break;
    case 'evacuazione':
      scelta('A una porta chiedono: «Chi ha deciso che dobbiamo uscire?»', [sc('Il sindaco, con un\u2019ordinanza: la squadra informa, accompagna e assiste', true), sc('La squadra, che sul posto decide chi deve uscire', false, 'decide_volontario')]);
      scelta('Un signore dice: «Io non esco, ci sono sempre stato».', [sc('Lo si ascolta, gli si ripete con calma l\u2019avviso e si offre aiuto; si annota l\u2019indirizzo e lo si segnala alla sala radio', true), sc('Si insiste finché cede', false, 'costringere'), sc('Si entra in casa a prenderlo', false, 'ingresso_forzato')]);
      scelta('Al primo piano abita una persona che usa la carrozzina.', [sc('Le si chiede che cosa le serve e si chiama la sala radio per il mezzo e il personale adatti; intanto si resta con lei', true), sc('La si porta giù a braccia', false, 'trasporto_improprio')]);
      scelta('Una famiglia chiede che cosa fare del cane e del gatto.', [sc('Gli animali vengono con le persone: lo si dice e lo si segnala alla sala', true), sc('Si dice di lasciarli in casa', false, 'animali_lasciati')]);
      break;
    case 'adr':
      scelta('Un camion con i pannelli arancioni è fermo, c\u2019è una pozza sull\u2019asfalto e un odore forte. Dove si ferma la squadra?', [sc('A distanza, sopravento e più in alto se si può, con il motore spento; si avvisa la sala radio', true), sc('Vicino al camion, per leggere meglio i numeri', false, 'avvicinarsi_adr'), sc('Sottovento, nello slargo vicino al fosso', false, 'sottovento_basso')]);
      scelta('Che cosa si dice alla sala sui pannelli?', [sc('I numeri letti da lontano con il binocolo, oppure che non si leggono', true), sc('Quale sostanza sembra, per fare prima', false, 'indovinare_sostanza')]);
      scelta('L\u2019autista è sceso e tossisce; un passante vuole andare ad aiutarlo.', [sc('Si tengono tutti lontani e si chiede alla sala di mandare subito i soccorsi: nessuno entra nell\u2019area', true), sc('Si va a prendere l\u2019autista', false, 'soccorso_in_zona')]);
      scelta('Dalle case vicine chiedono che cosa fare.', [sc('Si chiede alla sala l\u2019indicazione delle autorità: di solito restare al chiuso, porte e finestre chiuse, condizionatori spenti', true), sc('Si passa casa per casa a dire di scappare', false, 'evacuare_da_soli')]);
      break;
    case 'acqua':
      scelta('L\u2019acqua confezionata finisce e la gente ne chiede ancora. L\u2019autobotte antincendio è piena.', [sc('Si chiede alla sala radio altra acqua confezionata o una cisterna del gestore, con il via dell\u2019ASL', true), sc('Si riempiono le taniche dall\u2019autobotte antincendio', false, 'acqua_antincendio_da_bere')]);
      scelta('Una signora chiede se può bere l\u2019acqua del rubinetto dopo averla bollita.', [sc('Le si dice di seguire l\u2019ordinanza e le indicazioni di Comune e ASL; intanto c\u2019è l\u2019acqua distribuita', true), sc('Sì, bollita va bene', false, 'consigli_acqua')]);
      scelta('Prima di consegnare le confezioni, che cosa fa chi distribuisce?', [sc('Si lava le mani con sapone e acqua confezionata e tocca solo le confezioni chiuse', true), sc('Si sciacqua le mani al rubinetto della piazza', false, 'mani_acqua_rubinetto')]);
      scelta('Arrivano i bancali di bottiglie da scaricare.', [sc('Con il carrello e in due, a turno', true), sc('Uno scarica da solo il più possibile', false, 'movimentazione')]);
      break;
    case 'scossa':
      scelta('Nella via ci sono crepe sulle facciate e calcinacci a terra. Dove si ferma il mezzo?', [sc('Lontano dalle facciate danneggiate, all\u2019imbocco della via, lasciando libero il passaggio ai soccorsi', true), sc('Sotto il palazzo con le crepe più grandi, così si è vicini', false, 'sosta_sotto_facciata')]);
      scelta('Un signore dice che un vicino anziano è rimasto al terzo piano.', [sc('Si resta fuori, si dicono alla sala radio indirizzo e piano e si resta in contatto: entrano Vigili del Fuoco e soccorsi', true), sc('Si sale a vedere, in pochi minuti', false, 'entrare_edificio')]);
      scelta('Le persone in strada vogliono rientrare a prendere medicine e documenti.', [sc('Non si rientra: le si accompagna verso l\u2019area di attesa e si segnala alla sala che servono medicine', true), sc('Si dice che l\u2019edificio va bene perché la crepa è piccola', false, 'giudizio_agibilita'), sc('Li si lascia entrare, ma in fretta', false, 'rientro_casa')]);
      break;
    case 'blackout':
      scelta('Il generatore della torre faro va acceso per illuminare il punto di assistenza. Dove si mette?', [sc('All\u2019aperto, accanto al mezzo, lontano da porte, finestre e prese d\u2019aria della casa di riposo, su un fondo stabile', true), sc('Nell\u2019atrio della casa di riposo, con il portone aperto: così è al riparo', false, 'generatore_chiuso'), sc('Sotto la finestra della sala comune, così il cavo è più corto', false, 'generatore_chiuso')]);
      scelta('Si alza la torre faro. Che cosa si controlla prima?', [sc('La alza chi è formato sul manuale della torre: prima si guarda in alto che non ci siano cavi elettrici, nessuno resta sotto mentre sale e le luci si orientano lontano dalla strada', true), sc('Si alza subito sotto i cavi della strada: la torre è ferma sul mezzo', false, 'linee_aeree'), sc('Un volontario si mette sotto la torre per controllarla mentre sale', false, 'sotto_torre')]);
      scelta('La direttrice chiede di attaccare il generatore all\u2019impianto della casa di riposo.', [sc('Non lo fanno i volontari: un collegamento all\u2019impianto di un edificio lo fa solo un elettricista abilitato. Il generatore alimenta la torre faro; la richiesta si passa alla sala radio', true), sc('Si infila la spina del generatore in una presa della casa', false, 'quadro_fai_da_te'), sc('Si stacca il contatore e si collega il generatore al quadro', false, 'quadro_fai_da_te')]);
      scelta('Un vicino dice che sua madre, al secondo piano, usa un apparecchio per respirare che va a corrente, e la batteria si sta scaricando.', [sc('Si avvisa subito la sala radio, perché il caso arrivi a Comune, servizi sociali e ASL; se la signora respira male, è confusa, sviene o l\u2019apparecchio si ferma, si chiama subito il 112', true), sc('Si porta su una prolunga dal generatore della torre faro', false, 'salvavita_fai_da_te'), sc('Si aspetta il mattino: la corrente tornerà', false, 'salvavita_attesa')]);
      scelta('Una famiglia si scalda in casa con un braciere. Il padre esce: ha mal di testa e nausea.', [sc('Si fanno uscire tutti all\u2019aria aperta, si chiama il 112 da fuori e nessuno rientra', true), sc('Si apre la finestra e restano in casa', false, 'co_in_casa')]);
      scelta('Una signora anziana chiede: «Quando torna la luce?»', [sc('Ci si presenta, con la torcia rivolta verso terra: «Non so dirle quando torna. Le dico quello che so e torno a darle le novità appena ne ho»', true), sc('«Stia tranquilla, torna tra un\u2019ora»', false, 'orario_inventato'), sc('«Non è niente, è solo un po\u2019 di buio»', false, 'falsa_rassicurazione')]);
      break;
    case 'attesa':
      scelta('All\u2019area di attesa arriva gente dalle case vicine. Dove si mette la squadra?', [sc('All\u2019ingresso dell\u2019area, aperta e lontana da edifici, alberi, lampioni e linee elettriche, per accogliere chi arriva', true), sc('Contro il muro di un edificio, all\u2019ombra', false, 'sosta_sotto_facciata')]);
      scelta('Una signora trema e piange.', [sc('Ci si siede accanto e si resta, senza forzarla a parlare', true), sc('Le si dice: «Stia calma, non è niente»', false, 'falsa_rassicurazione'), sc('Le si chiede di raccontare tutto', false, 'racconto_forzato')]);
      scelta('Gira la voce che arriverà una scossa ancora più forte.', [sc('Le notizie le danno solo le fonti ufficiali: si dice dove e quando arriveranno gli aggiornamenti', true), sc('Si risponde con una propria previsione, per tranquillizzare', false, 'previsione_personale')]);
      scelta('Un bambino di cinque anni è senza i genitori.', [sc('Non lo si lascia solo: si resta con lui in due, in vista, e si avvisa la sala radio perché sia riunito alla famiglia', true), sc('Lo si porta da soli a cercare i genitori', false, 'bambino_da_solo')]);
      break;
  }
  return passi;
}

function dialogo(sim, id, ui, chiudi) {
  const I = sim.miss.scheda.interventi[+id.slice(1) - 1], el = ui.el, passi = passiDi(I, sim);
  const r = creaRng((sim.seme ^ (I.k * 7919)) >>> 0);
  let i = 0;
  const spiega = (k, poi, txt) => { const d = ((sim.dati.testi || {}).errori || {})[k]; if (sim.modalita !== 'con-aiuto' || !d) { ui.annuncia(txt, 4); poi(); return; } ui.pannello('Da rivedere', el('div', { classe: 'pi-dialogo' }, [ui.p(d.esito), ui.p('Che cosa fare: ' + d.diverso), ui.p('Perché: ' + d.perche), ui.p('Da ricordare: ' + d.ricorda)]), [ui.bottone('Ho capito, avanti', poi, 'btn mc-btn-primario')], 'pi-pannello'); };
  const mostra = () => {
    if (i >= passi.length) { chiudi(); return; }
    const P = passi[i], corpo = el('div', { classe: 'pi-dialogo' }, [ui.p(P.testo)]), bott = [];
    if (P.info) { if (P.err) sim.errore(P.err); bott.push(ui.bottone('Avanti', () => { i++; mostra(); }, 'btn mc-btn-primario')); }
    else {
      const sc2 = P.scelte.slice(); for (let j = sc2.length - 1; j > 0; j--) { const q = r.intero(0, j); const t = sc2[j]; sc2[j] = sc2[q]; sc2[q] = t; }
      for (const s of sc2) bott.push(ui.bottone(s.t, () => { const avanti = () => { i++; mostra(); }; if (!s.ok) { sim.errore(s.err); spiega(s.err, avanti, 'Passo da rivedere: il perché è nel riepilogo finale.'); } else avanti(); }, 'btn pi-scelta'));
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
