---
title: "Piano di emergenza familiare"
description: "Crea e stampa un piano di emergenza per la tua famiglia. I dati restano sul tuo computer e non vengono inviati al sito."
tts: true
layout: "single"
aliases:
  - /pianofamiliare.html
  - /pianofamiliare/
toc: true
dataUltimaRevisione: "2026-06-28"
risorse_tema: "kit-emergenza"
---
Compila il modulo per creare un piano di emergenza da stampare e conservare in casa. **I dati restano sul tuo computer**: non vengono inviati al sito, non vengono salvati online e non vengono trasmessi al Gruppo.

Un piano familiare aiuta tutti a sapere cosa fare se non c'è tempo per decidere con calma. È utile soprattutto quando in famiglia ci sono bambini, anziani, persone con disabilità, terapie da seguire o animali domestici.

{{< callout tipo="info" titolo="Come usare questo piano" >}}
Compila il piano insieme alla famiglia. Rileggilo almeno una volta l'anno e aggiornalo quando cambiano casa, scuola, lavoro, numeri di telefono, farmaci, ausili o composizione del nucleo familiare.
{{< /callout >}}

<div class="card border-primary shadow-sm p-3 mb-4" role="note">

**Non sai da dove partire?** Prima di compilare il piano, scopri **quanto sei già preparato**: il [quiz "Quanto sei preparato?"](/quiz-preparazione/) ti fa qualche domanda e ti restituisce un profilo, senza voti, con il tuo programma a passi da spuntare. È il modo più veloce per capire cosa ti manca, prima di mettere nero su bianco il tuo piano.

</div>

## <i class="bi bi-question-circle-fill text-primary me-2" aria-hidden="true"></i>Perché serve un piano familiare {#perche-serve-piano-familiare}

Durante un'emergenza potresti non essere con i tuoi familiari. Se avete già deciso dove trovarvi, chi chiamare e cosa portare, sarà più facile agire in sicurezza.

Un piano familiare risponde a cinque domande:

{{< passi >}}
1. **Dove ci troviamo?** I punti di ritrovo concordati.
2. **Chi chiamiamo?** Un contatto fuori città o fuori zona.
3. **Cosa portiamo?** Il kit di emergenza e gli oggetti essenziali.
4. **Chi ha bisogno di aiuto?** Bambini, anziani, persone con disabilità, terapie e animali domestici.
5. **Cosa facciamo prima di uscire?** Gas, acqua, quadro elettrico, documenti, farmaci e chiavi, solo se si può fare in sicurezza.
{{< /passi >}}

## <i class="bi bi-clipboard-check-fill text-primary me-2" aria-hidden="true"></i>Prima di compilare {#prima-di-compilare}

Tieni a portata di mano:

- numeri di telefono aggiornati dei familiari;
- contatto di una persona fuori città o fuori zona;
- indirizzo dei punti di ritrovo scelti;
- elenco dei farmaci abituali e dei contatti sanitari essenziali;
- informazioni su ausili, dispositivi, allergie o bisogni specifici;
- dati utili per animali domestici, veterinario e trasportino;
- posizione del kit di emergenza, delle chiavi, del quadro elettrico e dei rubinetti principali.

Non inserire più dati personali o sanitari del necessario. Il piano stampato può contenere informazioni sensibili: conservalo in un luogo accessibile ai familiari ma protetto.

## <i class="bi bi-pencil-square text-primary me-2" aria-hidden="true"></i>Compila il tuo piano {#compila-il-tuo-piano}

<div class="card shadow-sm p-4 mb-4">

### 1. La mia famiglia

<div class="row g-3 mb-3">
<div class="col-md-6">
<label for="cognome" class="form-label">Cognome della famiglia</label>
<input type="text" class="form-control" id="cognome" placeholder="Es. Rossi">
</div>
<div class="col-md-6">
<label for="indirizzo" class="form-label">Indirizzo di casa</label>
<input type="text" class="form-control" id="indirizzo" placeholder="Es. Via Roma, 10">
</div>
<div class="col-md-3">
<label for="adulti" class="form-label">Adulti</label>
<input type="number" class="form-control" id="adulti" min="0" value="2">
</div>
<div class="col-md-3">
<label for="bambini" class="form-label">Bambini / ragazzi</label>
<input type="number" class="form-control" id="bambini" min="0" value="0">
</div>
<div class="col-md-3">
<label for="anziani" class="form-label">Anziani o persone fragili</label>
<input type="number" class="form-control" id="anziani" min="0" value="0">
</div>
<div class="col-md-3">
<label for="animali" class="form-label">Animali domestici</label>
<input type="text" class="form-control" id="animali" placeholder="Es. 1 cane, 2 gatti">
</div>
</div>

### 2. I nostri punti di ritrovo

<div class="row g-3 mb-3">
<div class="col-md-6">
<label for="ritrovo-vicino" class="form-label">Punto di ritrovo vicino casa</label>
<input type="text" class="form-control" id="ritrovo-vicino" placeholder="Es. Piazza Frasconi (AA1)">
<small class="text-muted">Consulta le <a href="/cartografia/">aree di attesa</a> più vicine</small>
</div>
<div class="col-md-6">
<label for="ritrovo-lontano" class="form-label">Punto di ritrovo lontano da casa</label>
<input type="text" class="form-control" id="ritrovo-lontano" placeholder="Es. Casa dei nonni a...">
</div>
</div>

### 3. Contatti e risorse

<div class="row g-3 mb-3">
<div class="col-md-6">
<label for="contatto-fuori" class="form-label">Contatto di riferimento fuori città</label>
<input type="text" class="form-control" id="contatto-fuori" placeholder="Es. Zio Pasquale — 333 1234567">
</div>
<div class="col-md-6">
<label for="medico" class="form-label">Medico di famiglia (nome e telefono)</label>
<input type="text" class="form-control" id="medico" placeholder="Es. Dott. Bianchi — 06 123456">
</div>
<div class="col-md-6">
<label for="kit-emergenza" class="form-label">Dove si trova il kit di emergenza?</label>
<input type="text" class="form-control" id="kit-emergenza" placeholder="Es. Armadio ingresso">
</div>
<div class="col-md-6">
<label for="chiusure" class="form-label">Dove sono rubinetti gas/acqua e quadro elettrico?</label>
<input type="text" class="form-control" id="chiusure" placeholder="Es. Gas: cucina; Quadro: ingresso">
</div>
</div>

### 4. Esigenze specifiche (opzionale)

{{< piano-inclusivo >}}

<div class="row g-3 mb-3">
<div class="col-md-6">
<label for="farmaci" class="form-label">Farmaci indispensabili</label>
<input type="text" class="form-control" id="farmaci" placeholder="Es. insulina, farmaco salvavita, terapia abituale...">
</div>
<div class="col-md-6">
<label for="ausili" class="form-label">Ausili o necessità particolari</label>
<input type="text" class="form-control" id="ausili" placeholder="Es. sedia a rotelle, apparecchio acustico, ossigenoterapia prescritta...">
</div>
<div class="col-12">
<label for="note" class="form-label">Note aggiuntive</label>
<textarea class="form-control" id="note" rows="2" placeholder="Es. allergia nota; animale che si spaventa; persona che deve essere accompagnata..."></textarea>
</div>
</div>

<button type="button" class="btn btn-primary btn-lg" onclick="generaPiano()">
  <i class="bi bi-file-earmark-check me-2" aria-hidden="true"></i>Crea il mio piano
</button>
</div>

<div id="piano-output" class="d-none">
<div id="piano-stampabile" class="card shadow p-4 mb-4">
<div class="piano-print-header text-center">
<h2 class="mb-1">Piano di emergenza familiare</h2>
<p class="text-muted mb-0">Protezione Civile Genzano di Roma &mdash; Gruppo Comunale Volontari</p>
<p class="text-muted small mb-0">Documento generato il <span id="data-piano"></span></p>
</div>
<hr>
<div id="piano-contenuto"></div>
<div class="piano-numeri text-center mt-4 p-3">
<strong>Numeri di emergenza</strong><br>
<strong>112</strong> Numero Unico Europeo per le emergenze<br>
<strong>803&nbsp;555</strong> Sala Operativa Protezione Civile Lazio &mdash; segnalazioni secondo le indicazioni regionali<br>
<small class="text-muted">Conservare in un luogo accessibile ai familiari ma protetto. Aggiornare almeno una volta all'anno.</small>
</div>
<div class="piano-qr d-flex align-items-center justify-content-center gap-3 mt-3">
<img src="../qr/emergenza.png" alt="Codice QR che apre la pagina di emergenza del sito della Protezione Civile di Genzano" width="110" height="110">
<p class="small mb-0 text-start">Inquadra il codice con il telefono: apre la pagina <strong>Emergenza</strong> del sito, con cosa fare subito, l'allerta del giorno e i numeri utili. Funziona anche con la rete lenta.</p>
</div>
<div id="piano-print-appendice"></div>
</div>
<div class="d-flex flex-wrap gap-2 mb-4 piano-buttons">
<button type="button" class="btn btn-success btn-lg" onclick="stampaPiano()"><i class="bi bi-printer me-2" aria-hidden="true"></i>Stampa / salva PDF</button>
<button type="button" class="btn btn-outline-success btn-lg" onclick="salvaPianoOffline()"><i class="bi bi-download me-2" aria-hidden="true"></i>Salva piano offline (HTML)</button>
<button type="button" class="btn btn-outline-primary btn-lg" onclick="document.getElementById('piano-output').classList.add('d-none');window.scrollTo({top:0,behavior:'smooth'})"><i class="bi bi-pencil me-2" aria-hidden="true"></i>Modifica</button>
</div>
<p class="small text-muted mb-4"><i class="bi bi-info-circle me-1" aria-hidden="true"></i><strong>Salva piano offline</strong> scarica un file <code>.html</code> con il tuo piano, i numeri di emergenza e la checklist: si apre dal telefono o dal computer <strong>anche senza connessione</strong> (utile in caso di blackout o rete satura). Il file resta solo sul tuo dispositivo.</p>
</div>

<div class="piano-screen-only">

## <i class="bi bi-emoji-smile-fill text-primary me-2" aria-hidden="true"></i>Consigli per famiglie con bambini {#consigli-bambini}

{{< pittogramma src="/pittogrammi/arasaac/bambino.png" alt="Pittogramma: bambino" size="medium" >}}

- Spiega ai bambini cosa potrebbe succedere con parole semplici, senza immagini o racconti spaventosi.
- Assicurati che sappiano il loro nome completo, l'indirizzo e almeno un numero di telefono da chiamare.
- Insegna loro a riconoscere il suono di un allarme e a seguire l'adulto di riferimento.
- Fai piccole prove in forma di gioco per raggiungere il punto di ritrovo.
- Metti un documento identificativo o un contatto utile nello zainetto, se adatto all'età.
- Prepara un piccolo oggetto rassicurante: peluche, libro, gioco semplice o foto familiare.

## <i class="bi bi-person-arms-up text-primary me-2" aria-hidden="true"></i>Consigli per famiglie con anziani {#consigli-anziani}

{{< pittogramma src="/pittogrammi/arasaac/anziano.png" alt="Pittogramma: persona anziana" size="medium" >}}

- Verifica che le vie di fuga dalla casa siano accessibili e senza ostacoli.
- Tieni una lista scritta e aggiornata dei farmaci abituali, secondo le indicazioni del medico.
- Lascia una copia delle chiavi di casa a un familiare o vicino di fiducia, se la persona è d'accordo.
- Programma il telefono con i numeri importanti in memoria rapida.
- Se la persona vive sola, organizza una verifica periodica con un familiare, un vicino o un caregiver.
- Prepara occhiali, apparecchi acustici, bastone, deambulatore o altri ausili in un punto facile da raggiungere.

## <i class="bi bi-universal-access text-primary me-2" aria-hidden="true"></i>Consigli per persone con disabilità o bisogni specifici {#consigli-disabilita}

- Includi nel piano tutti gli ausili necessari: sedia a rotelle, bastone, apparecchi acustici, protesi, comunicatore o altri dispositivi.
- Se dipendi da apparecchiature elettriche o dispositivi elettromedicali, concorda in anticipo un piano con medico, servizi sanitari e gestore elettrico.
- Individua almeno due persone di fiducia che possano aiutare in caso di evacuazione.
- Verifica percorsi di uscita accessibili e alternative se scale, ascensori o passaggi non sono utilizzabili.
- Prepara una scheda sintetica con comunicazione, farmaci, allergie, contatti e bisogni essenziali.

## <i class="bi bi-house-heart-fill text-primary me-2" aria-hidden="true"></i>Consigli per gli animali domestici {#consigli-animali}

- Includi nel kit cibo, acqua, ciotola, sacchetti, farmaci prescritti e oggetti familiari in quantità adeguata.
- Tieni pronto guinzaglio, pettorina, trasportino e museruola se necessaria.
- Conserva libretto sanitario, microchip, foto recente e contatto del veterinario.
- Identifica in anticipo un familiare, amico o luogo adatto dove portare l'animale se la casa non è agibile.
- Verifica le indicazioni del Comune o del piano locale per l'accoglienza degli animali.

## <i class="bi bi-check2-square text-primary me-2" aria-hidden="true"></i>Checklist finale {#checklist-finale}

Verifica di aver fatto tutto:

- ☐ Compilato e stampato il piano familiare.
- ☐ Conservato il piano in un luogo accessibile ai familiari ma protetto.
- ☐ Individuato le aree di attesa più vicine a casa, scuola e lavoro.
- ☐ Preparato o aggiornato il [kit di emergenza](/rischi-prevenzione/kit-emergenza/).
- ☐ Concordato i punti di ritrovo con tutti i familiari.
- ☐ Comunicata l'esistenza del piano al contatto di riferimento fuori città.
- ☐ Verificato dove sono rubinetti del gas/acqua e quadro elettrico.
- ☐ Aggiornati numeri di telefono, farmaci, ausili, documenti e dati degli animali.
- ☐ Scaricata, se utile, l'app [Where Are U](/comunicazioni/2026-04-27-app-where-are-u-112-localizzazione-emergenza/) per le chiamate al 112 con localizzazione.
- ☐ Riletto il piano con bambini, anziani, caregiver o persone con bisogni specifici.

## <i class="bi bi-arrow-clockwise text-primary me-2" aria-hidden="true"></i>Quando aggiornare il piano {#quando-aggiornare}

Aggiorna il piano familiare:

- almeno una volta l'anno;
- quando cambi casa, scuola, lavoro o numero di telefono;
- quando cambia la composizione della famiglia;
- quando cambiano farmaci, terapie, ausili o bisogni specifici;
- quando arriva o manca un animale domestico;
- dopo una prova di evacuazione o dopo aver scoperto un problema pratico.

## <i class="bi bi-backpack4-fill text-primary me-2" aria-hidden="true"></i>Calcolatore dello zaino delle 72 ore {#calcolatore-zaino}

<div class="card border-primary shadow-sm p-4 mb-4 d-print-none" id="zaino-card">

Indica chi compone il nucleo familiare: il calcolatore stima l'**acqua** da tenere pronta e ti mostra una **lista di controllo** che si salva sul tuo dispositivo. Niente viene inviato al sito.

<div class="row g-3 mb-3">
<div class="col-6 col-md-3">
<label for="z-persone" class="form-label">Persone</label>
<input type="number" class="form-control" id="z-persone" min="1" max="30" value="2" oninput="aggiornaZaino()">
</div>
<div class="col-6 col-md-3">
<label for="z-neonati" class="form-label">di cui neonati o bambini piccoli</label>
<input type="number" class="form-control" id="z-neonati" min="0" max="30" value="0" oninput="aggiornaZaino()">
</div>
<div class="col-6 col-md-3">
<label for="z-animali" class="form-label">Animali domestici</label>
<input type="number" class="form-control" id="z-animali" min="0" max="30" value="0" oninput="aggiornaZaino()">
</div>
<div class="col-6 col-md-3">
<label for="z-farmaci" class="form-label">Terapie o farmaci salvavita</label>
<select class="form-select" id="z-farmaci" onchange="aggiornaZaino()">
<option value="no">No</option>
<option value="si">Sì</option>
</select>
</div>
</div>

<div id="z-acqua" class="alert alert-info" role="status" aria-live="polite"></div>

<p class="small text-muted">Riferimento per l'acqua: circa <strong>4 litri a persona al giorno</strong> (Ready.gov/FEMA, ~3,8 litri arrotondati), per 3 giorni. Per <strong>neonati e animali</strong> serve una <strong>scorta dedicata in più</strong>: il fabbisogno varia e non è compreso nel totale. Quantità orientative e fonti complete nella pagina <a href="/rischi-prevenzione/kit-emergenza/">Kit di emergenza</a>. Per la lista della spesa completa, con pasti, farmaci e materiali, usa il <a href="/calcolatore-scorta/">calcolatore della scorta per 72 ore</a>; da stampare e tenere in vista ci sono la <a href="/formazione/schede-stampabili/scheda-frigorifero/">scheda da frigorifero</a> e il <a href="/formazione/schede-stampabili/piano-continuita-domestica/">piano di continuità domestica</a>.</p>

<div class="d-flex justify-content-between align-items-center mb-2 mt-4">
<strong>La mia lista di controllo</strong>
<span id="z-progress-label" class="badge bg-primary">0%</span>
</div>
<div class="progress mb-3" id="z-progressbar-wrap" role="progressbar" aria-label="Avanzamento preparazione dello zaino" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
<div class="progress-bar" id="z-progressbar" style="width:0%"></div>
</div>

<ul class="list-unstyled mb-3" id="z-lista"></ul>

<button type="button" class="btn btn-outline-secondary btn-sm" onclick="resetZaino()"><i class="bi bi-trash me-1" aria-hidden="true"></i>Cancella i dati salvati</button>
</div>

## <i class="bi bi-calendar-check-fill text-primary me-2" aria-hidden="true"></i>Promemoria di controllo delle scorte {#promemoria-scorte}

<div class="card border-primary shadow-sm p-4 mb-4 d-print-none">

Le scorte vanno controllate con regolarità: l'acqua va cambiata, farmaci e alimenti scadono, le batterie si scaricano. Aggiungi un **promemoria ricorrente ogni 6 mesi** al calendario del telefono o del computer.

<button type="button" class="btn btn-primary" onclick="scaricaPromemoriaIcs()"><i class="bi bi-calendar-plus me-2" aria-hidden="true"></i>Aggiungi il promemoria al calendario</button>

<p class="small text-muted mt-2">Scarichi un file standard <code>.ics</code> che si apre con Google Calendar, Apple Calendario o Outlook. Nessun dato viene inviato al sito.</p>

Vuoi un promemoria ogni mese, con i gesti di stagione e il controllo del kit al cambio dell'ora? C'è il [Calendario della prevenzione](/calendario-prevenzione/).

</div>

</div>

<script>
function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML}

function generaPiano(){
  var cognome=esc(document.getElementById('cognome').value||'Non indicato');
  var indirizzo=esc(document.getElementById('indirizzo').value||'Non indicato');
  var adulti=parseInt(document.getElementById('adulti').value)||0;
  var bambini=parseInt(document.getElementById('bambini').value)||0;
  var anziani=parseInt(document.getElementById('anziani').value)||0;
  var animali=esc(document.getElementById('animali').value||'Nessuno');
  var vicino=esc(document.getElementById('ritrovo-vicino').value||'Non indicato');
  var lontano=esc(document.getElementById('ritrovo-lontano').value||'Non indicato');
  var contatto=esc(document.getElementById('contatto-fuori').value||'Non indicato');
  var medico=esc(document.getElementById('medico').value||'Non indicato');
  var kit=esc(document.getElementById('kit-emergenza').value||'Non indicato');
  var chiusure=esc(document.getElementById('chiusure').value||'Non indicato');
  var farmaci=esc(document.getElementById('farmaci').value||'Nessuno');
  var ausili=esc(document.getElementById('ausili').value||'Nessuno');
  var note=esc(document.getElementById('note').value||'');

  var h='';

  h+='<h3 class="piano-section-title">La mia famiglia</h3>';
  h+='<table class="piano-table" role="presentation"><tbody>';
  h+='<tr><td>Cognome</td><td><strong>'+cognome+'</strong></td></tr>';
  h+='<tr><td>Indirizzo</td><td><strong>'+indirizzo+'</strong></td></tr>';
  h+='<tr><td>Composizione</td><td>Adulti: <strong>'+adulti+'</strong> &mdash; Bambini/ragazzi: <strong>'+bambini+'</strong> &mdash; Anziani/fragili: <strong>'+anziani+'</strong></td></tr>';
  h+='<tr><td>Animali domestici</td><td><strong>'+animali+'</strong></td></tr>';
  h+='</tbody></table>';

  h+='<h3 class="piano-section-title">Punti di ritrovo</h3>';
  h+='<table class="piano-table" role="presentation"><tbody>';
  h+='<tr><td>Vicino casa</td><td><strong>'+vicino+'</strong></td></tr>';
  h+='<tr><td>Lontano da casa</td><td><strong>'+lontano+'</strong></td></tr>';
  h+='</tbody></table>';

  h+='<h3 class="piano-section-title">Contatti e risorse</h3>';
  h+='<table class="piano-table" role="presentation"><tbody>';
  h+='<tr><td>Riferimento fuori città</td><td><strong>'+contatto+'</strong></td></tr>';
  h+='<tr><td>Medico di famiglia</td><td><strong>'+medico+'</strong></td></tr>';
  h+='<tr><td>Kit di emergenza</td><td><strong>'+kit+'</strong></td></tr>';
  h+='<tr><td>Rubinetti e quadro elettrico</td><td><strong>'+chiusure+'</strong></td></tr>';
  h+='</tbody></table>';

  if(farmaci!=='Nessuno'||ausili!=='Nessuno'||note){
    h+='<h3 class="piano-section-title">Esigenze specifiche</h3>';
    h+='<table class="piano-table" role="presentation"><tbody>';
    if(farmaci!=='Nessuno') h+='<tr><td>Farmaci</td><td><strong>'+farmaci+'</strong></td></tr>';
    if(ausili!=='Nessuno') h+='<tr><td>Ausili</td><td><strong>'+ausili+'</strong></td></tr>';
    if(note) h+='<tr><td>Note</td><td><strong>'+note+'</strong></td></tr>';
    h+='</tbody></table>';
  }

  h+=pianoInclusivoHtml();

  document.getElementById('piano-contenuto').innerHTML=h;
  document.getElementById('data-piano').textContent=new Date().toLocaleDateString('it-IT');
  document.getElementById('piano-output').classList.remove('d-none');
  document.getElementById('piano-output').scrollIntoView({behavior:'smooth'});
}

/* Piano inclusivo (I12): azioni e kit per i profili spuntati, calcolati qui sul
   dispositivo da data/piano_inclusivo.yaml (shortcode piano-inclusivo). */
function pianoInclusivoHtml(){
  var el=document.getElementById('piano-inclusivo-dati');
  if(!el) return '';
  var profili;
  try{profili=JSON.parse(el.textContent);}catch(e){return '';}
  var scelti=[];
  var caselle=document.querySelectorAll('input[name="piano-incl"]:checked');
  for(var i=0;i<caselle.length;i++) scelti.push(caselle[i].value);
  if(!scelti.length) return '';
  var h='<h3 class="piano-section-title">Le azioni per le nostre esigenze</h3>';
  var kitVisti={}, kit=[];
  for(var p=0;p<profili.length;p++){
    var pr=profili[p];
    if(scelti.indexOf(pr.id)<0) continue;
    h+='<p class="piano-incl-titolo"><strong>'+esc(pr.etichetta)+'</strong></p><ul class="piano-incl-lista">';
    for(var a=0;a<pr.azioni.length;a++) h+='<li>&#9744; '+esc(pr.azioni[a])+'</li>';
    h+='</ul>';
    for(var k=0;k<pr.kit.length;k++){
      if(!kitVisti[pr.kit[k].url]){kitVisti[pr.kit[k].url]=1;kit.push(pr.kit[k]);}
    }
  }
  h+='<p class="piano-incl-titolo"><strong>Se chiamate il 112</strong></p><ul class="piano-incl-lista"><li>In caso di pericolo immediato chiamate subito il 112.</li><li>Dite dove siete e che cosa è successo. Segnalate se in casa ci sono persone che non possono muoversi da sole, terapie salvavita, ossigeno o dispositivi elettromedicali, ausili, gravidanza avanzata, parto recente, neonati o lattanti, difficoltà di comunicazione, animali che incidono sull’evacuazione.</li><li>Seguite le istruzioni ricevute.</li></ul>';
  h+='<p class="piano-incl-titolo"><strong>Schede da stampare</strong></p><ul class="piano-incl-lista">';
  for(var j=0;j<kit.length;j++) h+='<li><a href="'+esc(kit[j].url)+'">'+esc(kit[j].titolo)+'</a> &mdash; '+esc(kit[j].url)+'</li>';
  h+='</ul>';
  return h;
}

function stampaPiano(){
  var source=document.querySelector('.piano-screen-only');
  var target=document.getElementById('piano-print-appendice');
  if(source&&target){
    target.innerHTML='';
    var clone=source.cloneNode(true);
    clone.classList.remove('piano-screen-only');
    clone.className='piano-appendice-content';
    target.appendChild(clone);
  }

  document.body.classList.add('piano-printing');
  var cleanup=function(){
    document.body.classList.remove('piano-printing');
    if(target) target.innerHTML='';
  };
  window.addEventListener('afterprint',function handler(){
    cleanup();
    window.removeEventListener('afterprint',handler);
  });
  window.print();
  setTimeout(function(){
    if(document.body.classList.contains('piano-printing')) cleanup();
  },2000);
}

/* ----------------------------------------------------------------------
   Salva piano OFFLINE — genera un file .html autoconsistente (solo testo,
   nessuna immagine né risorsa esterna) con il piano + numeri di emergenza +
   checklist. Si apre senza connessione (blackout / rete satura). Stesso
   pattern Blob della funzione .ics. I dati restano sul dispositivo: nulla
   viene inviato al sito (coerente con la privacy del generatore PEF).
   ---------------------------------------------------------------------- */
function salvaPianoOffline(){
  /* assicura che il piano sia stato generato */
  var corpo=document.getElementById('piano-contenuto');
  if(!corpo||!corpo.innerHTML.trim()){ generaPiano(); corpo=document.getElementById('piano-contenuto'); }
  var cognomeRaw=(document.getElementById('cognome').value||'').trim();
  var dataOggi=new Date().toLocaleDateString('it-IT');
  var slug=cognomeRaw.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'familiare';

  var css=''+
    'body{font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1a1a1a;line-height:1.6;max-width:720px;margin:0 auto;padding:1.5rem;}'+
    'h1{color:#003366;font-size:1.5rem;margin:0 0 .2rem;}'+
    '.sub{color:#555;font-size:.9rem;margin:0;}'+
    '.piano-section-title{font-size:1.1rem;color:#003366;border-bottom:2px solid #003366;padding-bottom:.25rem;margin:1.4rem 0 .5rem;}'+
    '.piano-table{width:100%;border-collapse:collapse;margin-bottom:.5rem;}'+
    '.piano-table td{padding:.4rem .6rem;border-bottom:1px solid #dee2e6;vertical-align:top;font-size:.95rem;}'+
    '.piano-table td:first-child{width:40%;color:#555;}'+
    '.numeri{background:#f0f4f8;border:1px solid #003366;border-radius:6px;padding:1rem;margin:1.4rem 0;text-align:center;}'+
    '.numeri .n{font-size:1.6rem;font-weight:bold;color:#7f1d1d;}'+
    'ul{padding-left:1.2rem;}li{margin:.3rem 0;}'+
    '.nota{background:#fff8e1;border-left:4px solid #ffbe2e;padding:.8rem 1rem;border-radius:4px;font-size:.9rem;margin:1.4rem 0;}'+
    '.noprint{margin:1.5rem 0;}button{font-size:1rem;padding:.5rem 1rem;background:#003366;color:#fff;border:0;border-radius:6px;cursor:pointer;}'+
    '@media print{.noprint{display:none;}}';

  var doc=''+
    '<!DOCTYPE html><html lang="it"><head><meta charset="utf-8">'+
    '<meta name="viewport" content="width=device-width, initial-scale=1">'+
    '<title>Piano di emergenza familiare'+(cognomeRaw?(' — '+esc(cognomeRaw)):'')+'</title>'+
    '<style>'+css+'<\/style></head><body>'+
    '<h1>Piano di emergenza familiare</h1>'+
    '<p class="sub">Protezione Civile Genzano di Roma — Gruppo Comunale Volontari</p>'+
    '<p class="sub">Documento generato il '+esc(dataOggi)+'</p>'+
    corpo.innerHTML+
    '<div class="numeri"><div>Numeri di emergenza</div>'+
    '<div class="n">112</div><div>Numero Unico Europeo per le emergenze</div>'+
    '<div style="margin-top:.5rem"><strong>803 555</strong> — Sala Operativa Protezione Civile Lazio (segnalazioni non urgenti)</div></div>'+
    '<h3 class="piano-section-title">Prima di uscire, solo se puoi farlo in sicurezza</h3>'+
    '<ul><li>Chiudi il gas e l’acqua.</li><li>Stacca il quadro elettrico.</li>'+
    '<li>Prendi documenti, farmaci indispensabili e chiavi.</li><li>Indossa scarpe chiuse e robuste.</li></ul>'+
    '<h3 class="piano-section-title">Checklist essenziale</h3>'+
    '<ul><li>&#9744; Punti di ritrovo concordati con tutta la famiglia.</li>'+
    '<li>&#9744; Kit di emergenza pronto e aggiornato.</li>'+
    '<li>&#9744; Contatto fuori città avvisato dell’esistenza del piano.</li>'+
    '<li>&#9744; Rubinetti gas/acqua e quadro elettrico individuati.</li>'+
    '<li>&#9744; Documenti, farmaci e chiavi pronti da prendere.</li>'+
    '<li>&#9744; Numeri importanti salvati nei telefoni di tutti.</li></ul>'+
    '<div class="nota">Questo file funziona <strong>senza connessione internet</strong>: conservalo sul telefono e sul computer. Rileggi e aggiorna il piano almeno una volta all’anno. In caso di emergenza chiama il <strong>112</strong>.</div>'+
    '<div class="noprint"><button type="button" onclick="window.print()">Stampa questo piano</button></div>'+
    '</body></html>';

  var blob=new Blob([doc],{type:'text/html;charset=utf-8'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');
  a.href=url;
  a.download='piano-emergenza-'+slug+'.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(url);},1000);
  if(window.pcNotifica){pcNotifica('Piano salvato sul dispositivo','File HTML scaricato: si apre anche senza connessione.');}
}

/* ----------------------------------------------------------------------
   Calcolatore zaino 72 ore — acqua (cifra Ready.gov del sito) + checklist
   persistita in localStorage. Solo dati a bassa sensibilità: composizione
   e spunte. Nessun dato del PEF (nomi, farmaci, indirizzo) viene salvato.
   ---------------------------------------------------------------------- */
var ZAINO_KEY='pcgenzano-zaino-72h';
var ZAINO_LITRI_PERSONA_GIORNO=4; /* ~3,8 L Ready.gov/FEMA arrotondati */
var ZAINO_GIORNI=3;

function zaModello(){
  var persone=Math.max(0,parseInt(document.getElementById('z-persone').value)||0);
  var neonati=Math.max(0,parseInt(document.getElementById('z-neonati').value)||0);
  var animali=Math.max(0,parseInt(document.getElementById('z-animali').value)||0);
  var farmaci=document.getElementById('z-farmaci').value==='si';
  /* voci checklist con id stabili → la spunta sopravvive al ricalcolo */
  var voci=[
    {id:'acqua',t:'Acqua in bottiglia (vedi quantità sopra)'},
    {id:'cibo',t:'Cibo a lunga conservazione per 72 ore (non deperibile, pronto)'},
    {id:'apriscatole',t:'Apriscatole manuale e posate usa e getta'},
    {id:'torcia',t:'Torcia a pile (meglio se a manovella o a LED) e pile di scorta'},
    {id:'radio',t:'Radio a pile o a manovella per i bollettini'},
    {id:'powerbank',t:'Caricabatterie e powerbank carico per il telefono'},
    {id:'primosoccorso',t:'Kit di primo soccorso e farmaci da banco di base'},
    {id:'igiene',t:'Igiene: salviette, gel mani, sacchetti, carta igienica'},
    {id:'documenti',t:'Copia dei documenti e dei contatti utili in busta impermeabile'},
    {id:'contanti',t:'Un po’ di contanti in piccoli tagli'},
    {id:'coperta',t:'Coperta termica e un cambio di vestiti a persona'},
    {id:'fischietto',t:'Fischietto per segnalare la propria presenza'},
    {id:'chiavi',t:'Chiavi di casa e dell’auto di riserva'}
  ];
  if(farmaci) voci.push({id:'salvavita',t:'Farmaci salvavita personali: almeno 7 giorni di scorta, secondo indicazione medica'});
  if(neonati>0) voci.push({id:'neonati',t:'Per neonati e bambini piccoli: latte, pannolini, omogeneizzati, acqua dedicata in più'});
  if(animali>0) voci.push({id:'animali',t:'Per gli animali: cibo, acqua dedicata, guinzaglio, trasportino, libretto sanitario'});
  return {persone:persone,neonati:neonati,animali:animali,farmaci:farmaci,voci:voci};
}

function zaStatoSalvato(){
  try{var s=JSON.parse(localStorage.getItem(ZAINO_KEY));return s&&typeof s==='object'?s:{};}
  catch(e){return {};}
}

function zaSalva(spunte){
  try{
    localStorage.setItem(ZAINO_KEY,JSON.stringify({
      persone:document.getElementById('z-persone').value,
      neonati:document.getElementById('z-neonati').value,
      animali:document.getElementById('z-animali').value,
      farmaci:document.getElementById('z-farmaci').value,
      spunte:spunte
    }));
  }catch(e){/* localStorage non disponibile: il calcolatore funziona lo stesso, senza memoria */}
}

function aggiornaZaino(){
  var m=zaModello();
  var litri=m.persone*ZAINO_LITRI_PERSONA_GIORNO*ZAINO_GIORNI;
  var aq=document.getElementById('z-acqua');
  if(m.persone>0){
    aq.innerHTML='<i class="bi bi-droplet-half me-2" aria-hidden="true"></i>Acqua per bere e igiene minima: circa <strong>'+litri+' litri</strong> per '+m.persone+(m.persone===1?' persona':' persone')+' in 3 giorni.'+((m.neonati>0||m.animali>0)?' <span class="d-block mt-1">Aggiungi una scorta dedicata in più per neonati e animali.</span>':'');
  } else {
    aq.innerHTML='Indica almeno una persona per stimare l’acqua.';
  }
  /* spunte correnti dal DOM + quelle salvate (al primo render il DOM è vuoto) */
  var precedenti={};
  document.querySelectorAll('#z-lista input[type=checkbox]').forEach(function(c){precedenti[c.value]=c.checked;});
  var salvate=zaStatoSalvato().spunte||{};
  var lista=document.getElementById('z-lista');
  var html='';
  m.voci.forEach(function(v){
    var on=(v.id in precedenti)?precedenti[v.id]:!!salvate[v.id];
    html+='<li class="mb-2"><div class="form-check">'+
      '<input class="form-check-input" type="checkbox" id="z-chk-'+v.id+'" value="'+v.id+'"'+(on?' checked':'')+' onchange="zaSpunta()">'+
      '<label class="form-check-label" for="z-chk-'+v.id+'">'+v.t+'</label></div></li>';
  });
  lista.innerHTML=html;
  zaProgresso();
  zaSpunta(true);
}

function zaSpunta(soloSalva){
  var box=document.querySelectorAll('#z-lista input[type=checkbox]');
  var spunte={};
  box.forEach(function(c){spunte[c.value]=c.checked;});
  zaSalva(spunte);
  if(!soloSalva) zaProgresso();
}

function zaProgresso(){
  var box=document.querySelectorAll('#z-lista input[type=checkbox]');
  var tot=box.length,fatte=0;
  box.forEach(function(c){if(c.checked) fatte++;});
  var pct=tot?Math.round(fatte/tot*100):0;
  var bar=document.getElementById('z-progressbar');
  bar.style.width=pct+'%';
  document.getElementById('z-progress-label').textContent=pct+'%';
  document.getElementById('z-progressbar-wrap').setAttribute('aria-valuenow',pct);
}

function resetZaino(){
  try{localStorage.removeItem(ZAINO_KEY);}catch(e){}
  document.getElementById('z-persone').value=2;
  document.getElementById('z-neonati').value=0;
  document.getElementById('z-animali').value=0;
  document.getElementById('z-farmaci').value='no';
  aggiornaZaino();
}

/* ----------------------------------------------------------------------
   Promemoria .ics — evento ricorrente ogni 6 mesi (RFC 5545)
   ---------------------------------------------------------------------- */
function icsEsc(t){return String(t).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');}

function icsFold(line){
  /* righe ≤ 75 ottetti, continuazione con CRLF + spazio (RFC 5545 §3.1).
     Conta i BYTE UTF-8, non i caratteri: l’apostrofo tipografico pesa 3 byte.
     Margine a 72 byte di contenuto + spazio iniziale ⇒ riga fisica ≤ 73. */
  function byti(ch){return unescape(encodeURIComponent(ch)).length;}
  var out='',cur='',n=0;
  for(var i=0;i<line.length;i++){
    var b=byti(line[i]);
    if(n+b>72){out+=cur+'\r\n ';cur='';n=0;}
    cur+=line[i];n+=b;
  }
  return out+cur;
}

function scaricaPromemoriaIcs(){
  var pad=function(n){return (n<10?'0':'')+n;};
  var oggi=new Date();
  var inizio=new Date(oggi.getFullYear(),oggi.getMonth()+6,oggi.getDate());
  var fine=new Date(inizio.getFullYear(),inizio.getMonth(),inizio.getDate()+1);
  var ymd=function(d){return d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());};
  var stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
  var uid='pcgenzano-scorte-'+Date.now()+'-'+Math.random().toString(36).slice(2)+'@protezionecivilegenzano.it';
  var desc='Controlla le scadenze di farmaci, alimenti e batterie nel kit e nello zaino di emergenza. Cambia l’acqua. Verifica torcia, radio e powerbank. Aggiorna il piano familiare. Guida: https://www.protezionecivilegenzano.it/rischi-prevenzione/kit-emergenza/';
  var righe=[
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Protezione Civile Genzano di Roma//Promemoria scorte//IT',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:'+uid,
    'DTSTAMP:'+stamp,
    'DTSTART;VALUE=DATE:'+ymd(inizio),
    'DTEND;VALUE=DATE:'+ymd(fine),
    'RRULE:FREQ=MONTHLY;INTERVAL=6',
    icsFold('SUMMARY:'+icsEsc('Protezione Civile Genzano: controlla scorte e kit di emergenza')),
    icsFold('DESCRIPTION:'+icsEsc(desc)),
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    icsFold('DESCRIPTION:'+icsEsc('Controlla le scorte e il kit di emergenza')),
    'TRIGGER:PT9H',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ];
  var contenuto=righe.join('\r\n')+'\r\n';
  var blob=new Blob([contenuto],{type:'text/calendar;charset=utf-8'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');
  a.href=url;
  a.download='promemoria-scorte-protezione-civile-genzano.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(url);},1000);
}

/* init: ripristina la composizione salvata e disegna il calcolatore */
(function(){
  if(!document.getElementById('z-persone')) return;
  var s=zaStatoSalvato();
  if(s.persone!==undefined) document.getElementById('z-persone').value=s.persone;
  if(s.neonati!==undefined) document.getElementById('z-neonati').value=s.neonati;
  if(s.animali!==undefined) document.getElementById('z-animali').value=s.animali;
  if(s.farmaci!==undefined) document.getElementById('z-farmaci').value=s.farmaci;
  aggiornaZaino();
})();
</script>

## Vedi anche

- [Quanto sei preparato? (quiz)](/quiz-preparazione/) — verifica in pochi minuti il tuo livello di preparazione e ricevi un programma personale, un passo alla volta
- [Schede "1 minuto per proteggerti"](/schede-1-minuto/) — sei azioni concrete di autoprotezione in un minuto, stampabili A5 per casa e bacheca
- [Rischi e prevenzione](/rischi-prevenzione/) — i rischi del territorio di Genzano di Roma
- [Kit di emergenza](/rischi-prevenzione/kit-emergenza/) — cosa preparare per casa, auto ed evacuazione
- [Cosa fare adesso](/cosa-fare-adesso/) — azioni immediate per il cittadino
- [Numeri utili](/numeri-utili/) — chi chiamare in caso di emergenza
