---
title: "Mappa del Sito"
description: "Tutte le pagine del sito della Protezione Civile di Genzano di Roma organizzate per area tematica: servizi, rischi, allerte, formazione, strumenti, contatti."
layout: "single"
aliases:
  - /sitemap.html
  - /mappa/
sitemap:
  priority: 0.6
  changefreq: monthly
---

In questa pagina trovi **tutte le sezioni del sito** organizzate per tema. Se sai già cosa cerchi, salta ai 4 accessi rapidi qui sotto.

{{< profili-rapidi >}}

<div class="alert alert-info" role="note">
<p class="mb-0"><i class="bi bi-search me-2" aria-hidden="true"></i><strong>Cerchi qualcosa di specifico?</strong> Usa il <a href="/cerca/">motore di ricerca interno</a> oppure premi <kbd>Ctrl+F</kbd> (Windows/Linux) o <kbd>Cmd+F</kbd> (Mac) sulla tastiera.</p>
</div>

<style>
.ms-section {
  margin: 2.5rem 0 1rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 3px solid #003366;
  color: #003366;
  display: flex;
  align-items: center;
  gap: 0.7rem;
}
.ms-section .ms-section-icon {
  width: 2.5rem;
  height: 2.5rem;
  background: #003366;
  color: #fff;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  flex-shrink: 0;
}
.ms-section h2 {
  margin: 0;
  font-size: 1.4rem;
  flex: 1;
}

.ms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}
.ms-card {
  background: #fff;
  border-radius: 12px;
  padding: 1.1rem 1.2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border-left: 5px solid #003366;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.ms-card:hover, .ms-card:focus {
  transform: translateY(-3px);
  box-shadow: 0 10px 22px rgba(0, 51, 102, 0.14);
  text-decoration: none;
  color: inherit;
}
.ms-card-icon {
  font-size: 2rem;
  color: #003366;
  margin-bottom: 0.5rem;
}
.ms-card-title {
  color: #003366;
  font-weight: 700;
  font-size: 1.05rem;
  margin: 0 0 0.3rem 0;
  line-height: 1.3;
}
.ms-card-desc {
  font-size: 0.9rem;
  color: #495057;
  line-height: 1.4;
  margin: 0;
}
.ms-card-arrow {
  margin-top: auto;
  padding-top: 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: #003366;
}

/* Variante colore per area "emergenza" */
.ms-card.ms-emerg { border-left-color: #dc3545; }
.ms-card.ms-emerg .ms-card-icon, .ms-card.ms-emerg .ms-card-title, .ms-card.ms-emerg .ms-card-arrow { color: #dc3545; }
/* Variante per "formazione" */
.ms-card.ms-edu { border-left-color: #7c3aed; }
.ms-card.ms-edu .ms-card-icon, .ms-card.ms-edu .ms-card-title, .ms-card.ms-edu .ms-card-arrow { color: #7c3aed; }
/* Variante per "strumenti" */
.ms-card.ms-tool { border-left-color: #0e7490; }
.ms-card.ms-tool .ms-card-icon, .ms-card.ms-tool .ms-card-title, .ms-card.ms-tool .ms-card-arrow { color: #0e7490; }
/* Variante per "comunicazione" */
.ms-card.ms-comm { border-left-color: #15803d; }
.ms-card.ms-comm .ms-card-icon, .ms-card.ms-comm .ms-card-title, .ms-card.ms-comm .ms-card-arrow { color: #15803d; }
/* Variante per "documenti" */
.ms-card.ms-doc { border-left-color: #6c757d; }
.ms-card.ms-doc .ms-card-icon, .ms-card.ms-doc .ms-card-title, .ms-card.ms-doc .ms-card-arrow { color: #6c757d; }
/* Variante per "speciale/accessibilità" */
.ms-card.ms-spec { border-left-color: #b45309; }
.ms-card.ms-spec .ms-card-icon, .ms-card.ms-spec .ms-card-title, .ms-card.ms-spec .ms-card-arrow { color: #b45309; }
</style>

<div class="ms-section"><span class="ms-section-icon"><i class="bi bi-house-heart-fill"></i></span><h2>Servizi al cittadino</h2></div>

<div class="ms-grid">
<a class="ms-card" href="/assistente/">
  <div class="ms-card-icon"><i class="bi bi-question-circle-fill"></i></div>
  <p class="ms-card-title">Cosa devo fare?</p>
  <p class="ms-card-desc">Assistente guidato passo-passo: rispondi a domande semplici, ricevi indicazioni in emergenza e orientati tra le pagine del sito.</p>
  <span class="ms-card-arrow">Apri assistente →</span>
</a>
<a class="ms-card" href="/vivo-qui-da-poco/">
  <div class="ms-card-icon"><i class="bi bi-house-door-fill"></i></div>
  <p class="ms-card-title">Vivo qui da poco</p>
  <p class="ms-card-desc">Per chi è appena arrivato a Genzano: i rischi del territorio, come arrivano gli avvisi, l'area di attesa, i numeri da salvare e sei cose da fare nella prima settimana.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
<a class="ms-card" href="/piano-familiare/">
  <div class="ms-card-icon"><i class="bi bi-house-heart"></i></div>
  <p class="ms-card-title">Piano Familiare</p>
  <p class="ms-card-desc">Crea e stampa il piano di emergenza della tua famiglia: numeri, punti di ritrovo, kit.</p>
  <span class="ms-card-arrow">Crea il piano →</span>
</a>
<a class="ms-card" href="/formazione/accademia/">
  <div class="ms-card-icon"><i class="bi bi-mortarboard-fill"></i></div>
  <p class="ms-card-title">Accademia della prevenzione</p>
  <p class="ms-card-desc">Corsi brevi per i cittadini con lezioni, verifica finale e attestato da stampare: famiglia preparata, rischi del territorio, sistema di protezione civile e simulatore di scenari.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
<a class="ms-card" href="/calcolatore-scorta/">
  <div class="ms-card-icon"><i class="bi bi-calculator-fill"></i></div>
  <p class="ms-card-title">Calcolatore della scorta per 72 ore</p>
  <p class="ms-card-desc">Persone, bambini piccoli, animali e terapie: acqua, pasti e farmaci per tre giorni con la lista della spesa da spuntare e stampare.</p>
  <span class="ms-card-arrow">Calcola →</span>
</a>
<a class="ms-card" href="/calendario-prevenzione/">
  <div class="ms-card-icon"><i class="bi bi-calendar-check-fill"></i></div>
  <p class="ms-card-title">Calendario della prevenzione</p>
  <p class="ms-card-desc">Mese per mese, i gesti di prevenzione di stagione, con il file da aggiungere al calendario del telefono e il controllo del kit al cambio dell'ora.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
<a class="ms-card" href="/cartografia/">
  <div class="ms-card-icon"><i class="bi bi-map-fill"></i></div>
  <p class="ms-card-title">Cartografia Operativa</p>
  <p class="ms-card-desc">Le aree di emergenza del Piano Comunale: aree di attesa, ricovero e ammassamento.</p>
  <span class="ms-card-arrow">Consulta →</span>
</a>
<a class="ms-card" href="{{< url "/aree-attesa/schede/" >}}">
  <div class="ms-card-icon"><i class="bi bi-printer-fill"></i></div>
  <p class="ms-card-title">Schede delle aree di attesa</p>
  <p class="ms-card-desc">Una scheda A4 per ogni area di attesa, con mappa, numeri utili e spazio per il tuo percorso a piedi.</p>
  <span class="ms-card-arrow">Stampa →</span>
</a>
<a class="ms-card" href="{{< url "/cartografia/genzano-in-3d/" >}}">
  <div class="ms-card-icon"><i class="bi bi-badge-3d-fill"></i></div>
  <p class="ms-card-title">Genzano in 3D</p>
  <p class="ms-card-desc">Il rilievo del territorio, dal Lago di Nemi alla pianura, con le aree di emergenza del Piano.</p>
  <span class="ms-card-arrow">Esplora →</span>
</a>
<a class="ms-card ms-tool" href="/strumenti/">
  <div class="ms-card-icon"><i class="bi bi-broadcast-pin"></i></div>
  <p class="ms-card-title">Strumenti in Tempo Reale</p>
  <p class="ms-card-desc">strumenti istituzionali: Windy, INGV, Radar DPC, MeteoAM, ISPRA, EFFIS, ARPA, ANAS.</p>
  <span class="ms-card-arrow">Apri hub →</span>
</a>
<a class="ms-card ms-tool" href="/cruscotto/">
  <div class="ms-card-icon"><i class="bi bi-speedometer2"></i></div>
  <p class="ms-card-title">Cruscotto e dati in tempo reale</p>
  <p class="ms-card-desc">Dati di rischio in tempo reale in un'unica pagina: terremoti, vulcani, radar pioggia, satellite, meteo, allerta, incendi, aria e mare.</p>
  <span class="ms-card-arrow">Apri il cruscotto →</span>
</a>
<a class="ms-card ms-tool" href="/cruscotto/mappe-raccontate/">
  <div class="ms-card-icon"><i class="bi bi-chat-square-text"></i></div>
  <p class="ms-card-title">Mappe e grafici spiegati a parole</p>
  <p class="ms-card-desc">Ogni scheda del cruscotto e ogni grafico del Laboratorio meteo spiegati a parole: che cosa mostrano, come si leggono, che cosa non dicono. Da leggere o ascoltare.</p>
  <span class="ms-card-arrow">Apri la pagina →</span>
</a>
</div>

<div class="ms-section"><span class="ms-section-icon" style="background:#dc3545"><i class="bi bi-exclamation-triangle-fill"></i></span><h2>Allerte ed emergenze</h2></div>

<div class="ms-grid">
<a class="ms-card ms-emerg" href="/allerte-meteo/">
  <div class="ms-card-icon"><i class="bi bi-cloud-rain-heavy-fill"></i></div>
  <p class="ms-card-title">Allerte Meteo</p>
  <p class="ms-card-desc">Codici colore, sistema di allertamento, widget Windy/Radar DPC/MeteoAM, fonti ufficiali.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
<a class="ms-card ms-emerg" href="/cartina-meteo-italia/">
  <div class="ms-card-icon"><i class="bi bi-cloud-sun-fill"></i></div>
  <p class="ms-card-title">Cartina meteo Italia</p>
  <p class="ms-card-desc">Cartina interattiva dell'Italia, del Lazio e dei Castelli Romani: modelli, tempo previsto, animazione e download.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
<a class="ms-card ms-emerg" href="/mappe-meteo-professionali/">
  <div class="ms-card-icon"><i class="bi bi-layers-fill"></i></div>
  <p class="ms-card-title">Mappe meteo professionali</p>
  <p class="ms-card-desc">Carte di previsione per l'Italia e l'Europa: temperatura, vento, pioggia, neve e nuvole con i valori sulle città, più le carte sinottiche. Aggiornate a ogni corsa dei modelli.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
<a class="ms-card ms-emerg" href="/non-e-vero-che/">
  <div class="ms-card-icon"><i class="bi bi-megaphone-fill"></i></div>
  <p class="ms-card-title">Non è vero che</p>
  <p class="ms-card-desc">Durante un evento in corso: le voci false che circolano e che cosa risulta davvero, con data, ora e fonte ufficiale.</p>
</a>
<a class="ms-card ms-emerg" href="/allerte-meteo/cosa-significa-a-genzano/">
  <div class="ms-card-icon"><i class="bi bi-palette-fill"></i></div>
  <p class="ms-card-title">Allerta: cosa significa a Genzano</p>
  <p class="ms-card-desc">Colore per colore (verde/giallo/arancione/rosso): cosa significa sul territorio, zone più delicate, cosa fai tu, cosa fa il Comune con il Gruppo.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
<a class="ms-card ms-emerg" href="/numeri-utili/">
  <div class="ms-card-icon"><i class="bi bi-telephone-fill"></i></div>
  <p class="ms-card-title">Numeri Utili</p>
  <p class="ms-card-desc">112, ARES 118, 803&nbsp;555, contatti del Comune e del Gruppo. Solo numeri verificati.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
<a class="ms-card ms-emerg" href="/cosa-fare-adesso/">
  <div class="ms-card-icon"><i class="bi bi-list-check"></i></div>
  <p class="ms-card-title">Cosa fare adesso</p>
  <p class="ms-card-desc">Comportamenti concreti durante un'emergenza in corso. Pagina di consultazione rapida.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
<a class="ms-card ms-emerg" href="/piano-emergenza/">
  <div class="ms-card-icon"><i class="bi bi-shield-fill-check"></i></div>
  <p class="ms-card-title">Piano di Emergenza Comunale</p>
  <p class="ms-card-desc">Struttura e contenuti del Piano di Emergenza del Comune di Genzano di Roma.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
</div>

<div class="ms-section"><span class="ms-section-icon" style="background:#dc3545"><i class="bi bi-bookmark-star-fill"></i></span><h2>Cosa fare in caso di…</h2></div>

<div class="ms-grid">
<a class="ms-card ms-emerg" href="/rischi-prevenzione/">
  <div class="ms-card-icon"><i class="bi bi-shield-exclamation"></i></div>
  <p class="ms-card-title">Rischi e prevenzione</p>
  <p class="ms-card-desc">Tutti i rischi del territorio in una pagina: cosa fare prima, durante e dopo, e le schede di consultazione rapida.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/rischio-sismico/">
  <div class="ms-card-icon"><i class="bi bi-activity"></i></div>
  <p class="ms-card-title">Terremoto</p>
  <p class="ms-card-desc">Comportamenti prima/durante/dopo, mappa terremoti recenti INGV, Genzano in zona sismica 2B.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/rischio-vulcanico/">
  <div class="ms-card-icon"><i class="bi bi-droplet-half"></i></div>
  <p class="ms-card-title">Rischio vulcanico (Colli Albani)</p>
  <p class="ms-card-desc">Vulcano Laziale quiescente, sismicità di bassa magnitudo, emissioni di CO₂ in spazi confinati (cantine, pozzi, scantinati). Fonti INGV e ISPRA.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/rischio-idrogeologico/">
  <div class="ms-card-icon"><i class="bi bi-water"></i></div>
  <p class="ms-card-title">Frane e alluvioni</p>
  <p class="ms-card-desc">Rischio idrogeologico sul territorio dei Castelli Romani, comportamenti, fonti ISPRA.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/rischio-incendio/">
  <div class="ms-card-icon"><i class="bi bi-fire"></i></div>
  <p class="ms-card-title">Incendi boschivi</p>
  <p class="ms-card-desc">Campagna AIB 2026 dal 15 giugno al 15 ottobre, prevenzione, segnalazione tramite 112.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/temporali-intensi/">
  <div class="ms-card-icon"><i class="bi bi-lightning-charge-fill"></i></div>
  <p class="ms-card-title">Temporali intensi</p>
  <p class="ms-card-desc">Pioggia forte, fulmini, grandine. Mappa fulmini in tempo reale (Lightning Maps).</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/vento-forte/">
  <div class="ms-card-icon"><i class="bi bi-wind"></i></div>
  <p class="ms-card-title">Vento forte</p>
  <p class="ms-card-desc">Raffiche, mareggiate, alberi caduti, precauzioni domestiche.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/ondate-di-calore/">
  <div class="ms-card-icon"><i class="bi bi-thermometer-sun"></i></div>
  <p class="ms-card-title">Ondate di calore</p>
  <p class="ms-card-desc">Temperature estreme, attenzione ad anziani e bambini, idratazione, qualità dell'aria.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/blackout/">
  <div class="ms-card-icon"><i class="bi bi-lightning-charge"></i></div>
  <p class="ms-card-title">Blackout</p>
  <p class="ms-card-desc">Interruzioni elettriche prolungate, comportamenti, riferimenti.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/siccita/">
  <div class="ms-card-icon"><i class="bi bi-droplet"></i></div>
  <p class="ms-card-title">Siccità e crisi idrica</p>
  <p class="ms-card-desc">Risparmio idrico, ordinanze comunali, sospensioni dell'erogazione e falda dei Colli Albani.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/maremoto/">
  <div class="ms-card-icon"><i class="bi bi-tsunami"></i></div>
  <p class="ms-card-title">Maremoto: cosa fare al mare</p>
  <p class="ms-card-desc">Segnali naturali, allontanamento dalla spiaggia, sistema di allertamento SiAM e IT-alert.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/rischio-industriale/">
  <div class="ms-card-icon"><i class="bi bi-radioactive"></i></div>
  <p class="ms-card-title">Rischio chimico-industriale</p>
  <p class="ms-card-desc">Riparo al chiuso, incidenti con merci pericolose, normativa Seveso e segnali di allarme.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/rischio-nucleare-radiologico/">
  <div class="ms-card-icon"><i class="bi bi-shield-exclamation"></i></div>
  <p class="ms-card-title">Rischio nucleare e radiologico</p>
  <p class="ms-card-desc">Riparo al chiuso, iodoprofilassi solo su indicazione ufficiale, Piano nazionale di emergenza.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/persone-necessita-specifiche/">
  <div class="ms-card-icon"><i class="bi bi-person-arms-up"></i></div>
  <p class="ms-card-title">Persone con esigenze specifiche</p>
  <p class="ms-card-desc">Disabilità, anziani fragili, donne in gravidanza, bambini molto piccoli.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/kit-emergenza/">
  <div class="ms-card-icon"><i class="bi bi-bag-check-fill"></i></div>
  <p class="ms-card-title">Kit di emergenza</p>
  <p class="ms-card-desc">Cosa mettere nello zaino di emergenza domestico, lista completa e priorità.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/idee-sbagliate/">
  <div class="ms-card-icon"><i class="bi bi-lightbulb-off-fill"></i></div>
  <p class="ms-card-title">Biblioteca delle idee sbagliate</p>
  <p class="ms-card-desc">I luoghi comuni su terremoti, alluvioni, incendi, blackout, caldo e allerte: perché sono sbagliati, la fonte ufficiale e una domanda di verifica.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/kit-emergenza-economico-progressivo/">
  <div class="ms-card-icon"><i class="bi bi-piggy-bank"></i></div>
  <p class="ms-card-title">Kit di emergenza economico e progressivo</p>
  <p class="ms-card-desc">Come comporre il kit un pezzo alla volta, senza marchi né prodotti specifici.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/rischi-in-parole-semplici/">
  <div class="ms-card-icon"><i class="bi bi-easel"></i></div>
  <p class="ms-card-title">Rischi principali in parole semplici</p>
  <p class="ms-card-desc">Spiegazione accessibile per bambini, persone con bisogni cognitivi e parlanti italiano L2.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/scuole-genzano-rischi-locali/">
  <div class="ms-card-icon"><i class="bi bi-mortarboard"></i></div>
  <p class="ms-card-title">Scuole di Genzano di Roma e rischi locali</p>
  <p class="ms-card-desc">Riferimenti generali per famiglie e personale scolastico, da integrare con il piano di emergenza del singolo istituto.</p>
</a>
<a class="ms-card ms-emerg" href="/rischi-prevenzione/sicurezza-scuolabus/">
  <div class="ms-card-icon"><i class="bi bi-bus-front"></i></div>
  <p class="ms-card-title">Sicurezza sullo scuolabus</p>
  <p class="ms-card-desc">Cosa fare in emergenza durante il tragitto: regole per bambini, autista e genitori, e quando chiamare il 112.</p>
</a>
</div>

<div class="ms-section"><span class="ms-section-icon" style="background:#7c3aed"><i class="bi bi-mortarboard-fill"></i></span><h2>Formazione e didattica</h2></div>

<div class="ms-grid">
<a class="ms-card ms-edu" href="/formazione/">
  <div class="ms-card-icon"><i class="bi bi-book-half"></i></div>
  <p class="ms-card-title">Hub Formazione</p>
  <p class="ms-card-desc">Punto centrale della formazione: kit didattici, schede, giochi, primo soccorso.</p>
</a>
<a class="ms-card ms-edu" href="/scuole/">
  <div class="ms-card-icon"><i class="bi bi-people-fill"></i></div>
  <p class="ms-card-title">Scuole — parti da qui</p>
  <p class="ms-card-desc">Pagina unica per le scuole: percorsi per docenti di ogni ordine, sostegno, dirigenti, DSGA e RSPP, genitori e studenti, con i materiali consigliati per ciascuno.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/programma-dell-anno/">
  <div class="ms-card-icon"><i class="bi bi-calendar3"></i></div>
  <p class="ms-card-title">Programma dell'anno per la classe</p>
  <p class="ms-card-desc">Cinque incontri da ottobre a maggio per ogni età, con le lezioni già composte, il compito a casa e il lavoro finale della classe.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/il-gruppo-a-scuola/">
  <div class="ms-card-icon"><i class="bi bi-people"></i></div>
  <p class="ms-card-title">Il Gruppo nella tua scuola</p>
  <p class="ms-card-desc">Incontri in classe, percorsi, prove di evacuazione affiancate, giornate di plesso e uscite con i volontari: che cosa possiamo fare e come chiederlo.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/verifica-prima-e-dopo/">
  <div class="ms-card-icon"><i class="bi bi-clipboard-data"></i></div>
  <p class="ms-card-title">Verifica prima e dopo</p>
  <p class="ms-card-desc">Cinque domande per classe, uguali prima e dopo il percorso, senza voto e senza nomi.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/video-per-la-classe/">
  <div class="ms-card-icon"><i class="bi bi-play-btn-fill"></i></div>
  <p class="ms-card-title">Video per la classe</p>
  <p class="ms-card-desc">Video brevi con voce e sottotitoli da proiettare sulla LIM: terremoto, alluvione, colori dell'allerta, kit di emergenza, notizie false e incendi, con la trascrizione.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/crea-la-mia-lezione/">
  <div class="ms-card-icon"><i class="bi bi-magic"></i></div>
  <p class="ms-card-title">Crea la mia lezione</p>
  <p class="ms-card-desc">Scegli classe, minuti e argomento: il sito compone una lezione in fasi con schede, storie, giochi ed esperimenti già pubblicati.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/settimana-protezione-civile/">
  <div class="ms-card-icon"><i class="bi bi-calendar-week-fill"></i></div>
  <p class="ms-card-title">Settimana della protezione civile a scuola</p>
  <p class="ms-card-desc">Un programma pronto per tutto l'istituto: un tema al giorno per tutte le classi, le lezioni composte per età, il compito in famiglia e la prova di evacuazione del venerdì.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/scatola-delle-esercitazioni/">
  <div class="ms-card-icon"><i class="bi bi-box-seam-fill"></i></div>
  <p class="ms-card-title">Scatola delle esercitazioni</p>
  <p class="ms-card-desc">Dalla lezione alla prova in aula: scenari, ruoli per gli alunni, carte degli imprevisti, materiali e guida alla discussione finale.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/dalla-carta-al-territorio/">
  <div class="ms-card-icon"><i class="bi bi-signpost-split-fill"></i></div>
  <p class="ms-card-title">Dalla carta al territorio</p>
  <p class="ms-card-desc">L'uscita sui luoghi del Piano: come prepararla in aula, cinque stazioni sul territorio (cartelli, aree di attesa, acqua, DAE) e la mappa della classe dopo.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/laboratorio-dati-reali/">
  <div class="ms-card-icon"><i class="bi bi-graph-up"></i></div>
  <p class="ms-card-title">Piccolo laboratorio di dati reali</p>
  <p class="ms-card-desc">Un'estate di temperature e piogge di Genzano in un file: ipotesi da verificare, metodo in cinque passi e la differenza fra osservazione, correlazione e conclusione.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/percorsi-didattici/">
  <div class="ms-card-icon"><i class="bi bi-rocket-takeoff-fill"></i></div>
  <p class="ms-card-title">Percorsi didattici pronti</p>
  <p class="ms-card-desc">Percorsi pronti all'uso per docenti con poco tempo: PC base, rischio meteo, terremoto, piano familiare, notizie false, sicurezza nei luoghi di lavoro/PCTO. Ognuno con destinatari, durata, obiettivi e materiali linkati.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/scuole-strumenti/">
  <div class="ms-card-icon"><i class="bi bi-folder-fill"></i></div>
  <p class="ms-card-title">Strumenti per le scuole (moduli)</p>
  <p class="ms-card-desc">Fac-simile editabili e stampabili in A4: Pacchetto A (ingaggio generico — richiesta, liberatoria minori GDPR, circolare, attestato) e Pacchetto B (PCTO formale — convenzione, progetto formativo, registro+valutazione+certificazione). Per Dirigenti, DSGA, DPO, tutor scolastici.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/dirigenti-e-rspp/">
  <div class="ms-card-icon"><i class="bi bi-building-fill-check"></i></div>
  <p class="ms-card-title">Dirigenti scolastici e RSPP</p>
  <p class="ms-card-desc">Pagina dedicata DS, DSGA, RSPP, ASPP: ruoli del Gruppo, cosa può/non può fare, coordinamento con il piano di emergenza, gestione alunni con disabilità in evacuazione, PCTO con copertura INAIL, casi specifici.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/quadro-normativo-scuola/">
  <div class="ms-card-icon"><i class="bi bi-journals"></i></div>
  <p class="ms-card-title">Quadro normativo per la scuola</p>
  <p class="ms-card-desc">Riepilogo delle norme che regolano l'uso dei materiali del Gruppo nelle scuole: Educazione Civica, PCTO, sicurezza, inclusione, privacy, accessibilità. Una pagina, una fonte unica di verità.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/curricolo-verticale/">
  <div class="ms-card-icon"><i class="bi bi-bar-chart-steps"></i></div>
  <p class="ms-card-title">Curricolo verticale</p>
  <p class="ms-card-desc">Traguardi di protezione civile dall'infanzia alla quinta superiore, con i materiali per ogni età, da inserire nel PTOF e nell'educazione civica.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/educazione-civica/">
  <div class="ms-card-icon"><i class="bi bi-mortarboard-fill"></i></div>
  <p class="ms-card-title">Per i docenti — Ed. Civica</p>
  <p class="ms-card-desc">Mappa dei materiali sui 3 Nuclei Concettuali del D.M. 183/2024 (a.s. 2024/2025), Goal Agenda 2030, calendario delle 33 ore, rubriche di valutazione, sezione PCTO e disponibilità del Gruppo nelle scuole.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/schede-stampabili/">
  <div class="ms-card-icon"><i class="bi bi-printer-fill"></i></div>
  <p class="ms-card-title">Schede stampabili</p>
  <p class="ms-card-desc">Schede A4 pronte per la stampa: schede colorabili, caso studio delle maxi-emergenze italiane (Primaria, Sec I, Sec II), discipline curriculari, ed. civica, allertamento, rubriche valutative.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/storie-e-racconti/">
  <div class="ms-card-icon"><i class="bi bi-book-half"></i></div>
  <p class="ms-card-title">Storie e Racconti</p>
  <p class="ms-card-desc">Fiabe e racconti per bambini 3-11 anni con valore pedagogico per la scuola: ogni storia ha un attimo decisivo + sezione "Per il/la docente" con obiettivi, competenze chiave europee, attività in classe e riferimenti curricolari.</p>
</a>
<a class="ms-card ms-edu" href="/lim/">
  <div class="ms-card-icon"><i class="bi bi-easel"></i></div>
  <p class="ms-card-title">Protezione civile sulla LIM</p>
  <p class="ms-card-desc">Giochi, storie, schede, quiz e lezioni da usare col dito sulla lavagna interattiva: che cosa è controllato e come si usano in classe.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/libro-che-si-esplora/">
  <div class="ms-card-icon"><i class="bi bi-book"></i></div>
  <p class="ms-card-title">Il libro che si esplora</p>
  <p class="ms-card-desc">Libro di protezione civile in 3D: capitoli su terremoto, allagamenti, incendi, allerte, zaino, caldo, temporali, vento, blackout, gas, maremoto, incidenti industriali e radiologici, siccità, con previsione e risposta da scoprire.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/libro-che-si-esplora-schede/">
  <div class="ms-card-icon"><i class="bi bi-printer"></i></div>
  <p class="ms-card-title">Il libro che si esplora: schede da stampare</p>
  <p class="ms-card-desc">Un capitolo per foglio A4, con le risposte da segnare e la risposta capovolta in fondo, da usare anche senza lavagna digitale.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/esperimenti/">
  <div class="ms-card-icon"><i class="bi bi-eyedropper"></i></div>
  <p class="ms-card-title">Esperimenti e attività</p>
  <p class="ms-card-desc">Esperimenti scientifici e giochi da fare a scuola o a casa, con materiali semplici, per capire terremoti, vulcani, frane, alluvioni, incendi, maremoti, caldo, neve, temporali e i rischi antropici. Per ogni attività: età consigliata, materiali, sicurezza.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/laboratorio-dei-fenomeni/">
  <div class="ms-card-icon"><i class="bi bi-sliders"></i></div>
  <p class="ms-card-title">Laboratorio dei fenomeni</p>
  <p class="ms-card-desc">Cinque modelli semplici da provare in classe: terremoto, allagamento, frana, incendio e vulcano. Si cambia un valore e si legge che cosa succede, con i limiti di ogni modello.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/laboratorio-delle-comunicazioni/">
  <div class="ms-card-icon"><i class="bi bi-broadcast"></i></div>
  <p class="ms-card-title">Laboratorio delle comunicazioni di emergenza</p>
  <p class="ms-card-desc">Tre modelli da provare in classe: fin dove arriva una radio secondo l'altezza delle antenne, che cosa succede a una rete quando una stazione si spegne, come si compita un nome con l'alfabeto fonetico.</p>
</a>
<a class="ms-card ms-edu" href="/laboratorio-meteo/">
  <div class="ms-card-icon"><i class="bi bi-graph-up"></i></div>
  <p class="ms-card-title">Laboratorio meteo</p>
  <p class="ms-card-desc">Strumento interattivo per esplorare i dati meteo e climatici dei Castelli Romani: scegli luogo, periodo e variabile, costruisci il grafico e leggi la tabella dei dati. Con esempi pronti sul clima locale (rianalisi ERA5-Land ed ERA5, via Open-Meteo).</p>
</a>
<a class="ms-card ms-edu" href="/laboratorio-meteo/macchina-del-tempo/">
  <div class="ms-card-icon"><i class="bi bi-clock-history"></i></div>
  <p class="ms-card-title">Macchina del tempo del meteo</p>
  <p class="ms-card-desc">Tre episodi di maltempo del 2026 a Genzano rivisti giorno per giorno: pioggia, raffiche e temperature ricostruite, l'allerta in vigore e i fatti raccontati nelle nostre comunicazioni.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/kit-scuola-infanzia/">
  <div class="ms-card-icon"><i class="bi bi-stars"></i></div>
  <p class="ms-card-title">Kit Scuola Infanzia</p>
  <p class="ms-card-desc">Materiale didattico per insegnanti 3-6 anni: percorso 4 incontri, filastrocche, schede.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/kit-scuola-primaria/">
  <div class="ms-card-icon"><i class="bi bi-pencil-fill"></i></div>
  <p class="ms-card-title">Kit Scuola Primaria</p>
  <p class="ms-card-desc">Materiale didattico per insegnanti 6-11 anni: percorso modulare, esperimenti, gioco di ruolo, verifiche.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/kit-scuola-secondaria-primo-grado/">
  <div class="ms-card-icon"><i class="bi bi-bookmark-fill"></i></div>
  <p class="ms-card-title">Kit Secondaria I grado</p>
  <p class="ms-card-desc">Materiale 11-14 anni: UdA, casi studio italiani (Amatrice, Ischia), service learning.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/kit-scuola-secondaria-secondo-grado/">
  <div class="ms-card-icon"><i class="bi bi-journal-bookmark-fill"></i></div>
  <p class="ms-card-title">Kit Secondaria II grado</p>
  <p class="ms-card-desc">Materiale 14-19 anni: PCTO, tracce Esame di Stato, dibattiti, compiti di realtà.</p>
</a>
<a class="ms-card ms-edu" href="/giochi/">
  <div class="ms-card-icon"><i class="bi bi-controller"></i></div>
  <p class="ms-card-title">Giochi della Sicurezza</p>
  <p class="ms-card-desc">Giochi educativi gratuiti per bambini 3-19 anni: terremoto, evacuazione, 112.</p>
</a>
<a class="ms-card ms-edu" href="/giochi/genzano-si-prepara/">
  <div class="ms-card-icon"><i class="bi bi-map-fill"></i></div>
  <p class="ms-card-title">Genzano si prepara</p>
  <p class="ms-card-desc">Gioco di simulazione per tutti sulla mappa vera di Genzano: temporale, terremoto, incendio boschivo e ondata di calore.</p>
</a>
<a class="ms-card ms-edu" href="/catalogo-giochi/">
  <div class="ms-card-icon"><i class="bi bi-card-checklist"></i></div>
  <p class="ms-card-title">Catalogo dei giochi</p>
  <p class="ms-card-desc">Scheda informativa di ogni gioco con fascia d'età, durata, obiettivo didattico, accessibilità e link al gioco interattivo.</p>
</a>
<a class="ms-card ms-edu" href="/abili-a-proteggere/">
  <div class="ms-card-icon"><i class="bi bi-heart-fill"></i></div>
  <p class="ms-card-title">Abili a Proteggere</p>
  <p class="ms-card-desc">Attività accessibili per persone con difficoltà cognitive o motorie, anziani e bambini fragili: pulsanti grandi, testi semplici, nessun timer.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/easy-to-read-scuola/">
  <div class="ms-card-icon"><i class="bi bi-bookmark-heart-fill"></i></div>
  <p class="ms-card-title">Easy-to-Read per le scuole</p>
  <p class="ms-card-desc">Schede semplificate (112, terremoto, evacuazione, zaino) con frasi corte e pittogrammi ARASAAC. Per alunni con disabilità intellettiva, BES/DSA, italiano L2.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/psicologia-emergenza/">
  <div class="ms-card-icon"><i class="bi bi-emoji-smile"></i></div>
  <p class="ms-card-title">Psicologia dell'emergenza</p>
  <p class="ms-card-desc">Reazioni emotive normali e segnali di attenzione, modello OMS Psychological First Aid (Look · Listen · Link), indicazioni per fascia d'età e per la scuola dopo un evento avverso. Pagina divulgativa: non sostituisce lo psicologo.</p>
</a>
<a class="ms-card ms-edu" href="/glossario/">
  <div class="ms-card-icon"><i class="bi bi-book"></i></div>
  <p class="ms-card-title">Glossario PC</p>
  <p class="ms-card-desc">50+ sigle e termini tecnici (PAI, COC, DICOMAC, IT-alert, ecc.) spiegati in parole semplici.</p>
</a>
<a class="ms-card ms-edu" href="/standard-iso/">
  <div class="ms-card-icon"><i class="bi bi-rulers"></i></div>
  <p class="ms-card-title">Standard ISO per la PC</p>
  <p class="ms-card-desc">Hub di consultazione su 30 standard internazionali ISO rilevanti per la Protezione Civile (emergency management, gestione del rischio, comunicazione di crisi, segnaletica, adattamento climatico).</p>
</a>
<a class="ms-card ms-edu" href="/i-miei-contenuti/">
  <div class="ms-card-icon"><i class="bi bi-bookmark"></i></div>
  <p class="ms-card-title">I miei contenuti</p>
  <p class="ms-card-desc">Le pagine che hai salvato con il pulsante «Salva tra i miei contenuti». Restano solo sul tuo dispositivo, senza registrazione.</p>
</a>
<a class="ms-card ms-edu" href="/feed-rss/">
  <div class="ms-card-icon"><i class="bi bi-rss-fill"></i></div>
  <p class="ms-card-title">Feed RSS</p>
  <p class="ms-card-desc">Ricevi le notizie del Gruppo nel tuo aggregatore preferito (Feedly, Inoreader, Thunderbird, NetNewsWire). 14 feed dedicati per sezione del sito. Niente registrazione, niente cookie, niente dati personali.</p>
</a>
<a class="ms-card ms-edu" href="/risorse-pronte/">
  <div class="ms-card-icon"><i class="bi bi-collection-play"></i></div>
  <p class="ms-card-title">Materiali pronti da scaricare</p>
  <p class="ms-card-desc">Video, infografiche, presentazioni divisi per tema di Protezione Civile (allerta meteo, kit emergenza, rischio sismico, idrogeologico, incendio). Liberamente scaricabili con licenza CC BY-NC-SA 4.0 per scuola, formazione e divulgazione.</p>
</a>
<a class="ms-card ms-edu" href="/schede-1-minuto/">
  <div class="ms-card-icon"><i class="bi bi-stopwatch"></i></div>
  <p class="ms-card-title">Schede "1 minuto per proteggerti"</p>
  <p class="ms-card-desc">Sei micro-schede A5 stampabili con azioni concrete di autoprotezione in un minuto: torcia, 112, punto di ritrovo, kit auto, terremoto per bambini, documenti essenziali. Per casa, bacheca, sede.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/volontari/">
  <div class="ms-card-icon"><i class="bi bi-mortarboard"></i></div>
  <p class="ms-card-title">Formazione dei volontari</p>
  <p class="ms-card-desc">Simulatore d'esame a tempo con attestato, quiz di allenamento con le spiegazioni, scenari guidati e presentazioni del corso base per gli istruttori, in PDF e PowerPoint.</p>
</a>
<a class="ms-card ms-edu" href="/formazione/giochi-bambini-emergenza/">
  <div class="ms-card-icon"><i class="bi bi-balloon"></i></div>
  <p class="ms-card-title">Giochi con i bambini in emergenza</p>
  <p class="ms-card-desc">Attività che i volontari possono proporre ai bambini nelle aree di accoglienza: regole di sicurezza e schede pratiche, bolle di sapone in tutte le forme, giochi di attenzione e di calma, giochi della tradizione scout.</p>
</a>
<a class="ms-card ms-edu" href="/stampa-3d/">
  <div class="ms-card-icon"><i class="bi bi-printer"></i></div>
  <p class="ms-card-title">Stampa 3D</p>
  <p class="ms-card-desc">Per i volontari: oggetti con il nominativo ALFA da scaricare o ordinare online, divisi per uso (giubbetto, radio, attrezzatura, sede), con vista in 3D e scheda tecnica.</p>
</a>
<a class="ms-card ms-edu" href="/elettronica-emergenza/">
  <div class="ms-card-icon"><i class="bi bi-cpu"></i></div>
  <p class="ms-card-title">Elettronica per l'emergenza</p>
  <p class="ms-card-desc">Progetti con Arduino, ESP32 e Raspberry Pi per i volontari: sensore del livello dell'acqua, pluviometro, stazione meteo, monitor del caldo, batteria a 12 V, nodo Meshtastic e posizione dei mezzi, schermo dell'allerta, sismografo, ricevitore di aerei. Codice, istruzioni e custodie da stampare.</p>
</a>
<a class="ms-card ms-edu" href="/cucina-emergenza/">
  <div class="ms-card-icon"><i class="bi bi-cup-hot"></i></div>
  <p class="ms-card-title">Cucina in emergenza</p>
  <p class="ms-card-desc">Per chi cucina in un campo o in una mensa di emergenza: documenti ufficiali su igiene, allergeni, pasti per molte persone e donazioni, e il catalogo dei disciplinari DOP, IGP e STG.</p>
</a>
<a class="ms-card ms-edu" href="/esercitazioni/">
  <div class="ms-card-icon"><i class="bi bi-list-task"></i></div>
  <p class="ms-card-title">Addestramento e buone pratiche</p>
  <p class="ms-card-desc">Come si addestra il Gruppo: addestramento continuo nei turni operativi (mezzi, attrezzature, radio), esercitazioni programmate (antincendio boschivo, sismica, idrogeologica, logistica, sanitaria). Vetrina educativa.</p>
</a>
<a class="ms-card ms-edu" href="/stato-sistema/">
  <div class="ms-card-icon"><i class="bi bi-activity"></i></div>
  <p class="ms-card-title">Stato del sistema</p>
  <p class="ms-card-desc">Cruscotto pubblico di trasparenza tecnica: stato di allerta, modalità del sito, automazioni di manutenzione con semaforo, conformità AGID e WCAG.</p>
</a>
<a class="ms-card ms-edu" href="/storia/">
  <div class="ms-card-icon"><i class="bi bi-clock-history"></i></div>
  <p class="ms-card-title">Storia del territorio</p>
  <p class="ms-card-desc">Linea del tempo dei Castelli Romani: natura vulcanica, terremoti storici, evoluzione del sistema di protezione civile. Ogni voce con fonte istituzionale.</p>
</a>
<a class="ms-card ms-edu" href="{{< url "/museo-delle-calamita/" >}}">
  <div class="ms-card-icon"><i class="bi bi-bank"></i></div>
  <p class="ms-card-title">Museo digitale delle calamità</p>
  <p class="ms-card-desc">Terremoti, alluvioni, frane, eruzioni e incidenti industriali in sale ordinate per tempo, con i dossier e gli articoli che li raccontano.</p>
</a>
<a class="ms-card ms-edu" href="/lanterna/">
  <div class="ms-card-icon"><i class="bi bi-lightbulb"></i></div>
  <p class="ms-card-title">Modalità Lanterna</p>
  <p class="ms-card-desc">Pagina ultra-leggera di sopravvivenza: torcia, bussola, schermo sempre acceso, 112 sempre in alto. Per poca batteria, rete debole, di notte.</p>
</a>
<a class="ms-card ms-edu" href="/lis/">
  <div class="ms-card-icon"><i class="bi bi-hand-index-thumb"></i></div>
  <p class="ms-card-title">Contenuti in LIS</p>
  <p class="ms-card-desc">I contenuti vitali sulla sicurezza in Lingua Italiana dei Segni, per le persone sorde segnanti. Video con sottotitoli e trascrizione completa.</p>
</a>
<a class="ms-card ms-edu" href="/tabelle-comunicazione/">
  <div class="ms-card-icon"><i class="bi bi-grid-3x3-gap-fill"></i></div>
  <p class="ms-card-title">Tabelle di comunicazione (CAA)</p>
  <p class="ms-card-desc">Tabelle con simboli da indicare per comunicare in emergenza: per afasia, disabilità cognitive o chi non parla italiano. Da usare a schermo o stampare.</p>
</a>
<a class="ms-card ms-edu" href="/poster-emergenza/">
  <div class="ms-card-icon"><i class="bi bi-translate"></i></div>
  <p class="ms-card-title">Poster di emergenza multilingua</p>
  <p class="ms-card-desc">Il testo dei poster del 112 in 8 lingue, leggibile da screen reader: i PDF/PNG stampabili sono immagini, questa pagina è l'equivalente accessibile.</p>
</a>
<a class="ms-card ms-edu" href="/quiz-preparazione/">
  <div class="ms-card-icon"><i class="bi bi-clipboard-check"></i></div>
  <p class="ms-card-title">Quanto sei preparato?</p>
  <p class="ms-card-desc">Quiz adattivo e non giudicante: scopri cosa ti manca per essere pronto a un'emergenza. Profilo di preparazione, programma personale a passi da spuntare, badge scaricabile.</p>
</a>
<a class="ms-card ms-edu" href="/open-kit/">
  <div class="ms-card-icon"><i class="bi bi-box-seam"></i></div>
  <p class="ms-card-title">Open Kit</p>
  <p class="ms-card-desc">Componenti del sito da riusare in altri siti di protezione civile (lettura ad alta voce, accessibilità, tabelle CAA, feed CAP, Modalità Aula), con licenza EUPL 1.2.</p>
</a>
<a class="ms-card ms-edu" href="/open-data/">
  <div class="ms-card-icon"><i class="bi bi-database"></i></div>
  <p class="ms-card-title">Open Data</p>
  <p class="ms-card-desc">I dataset delle attività del Gruppo (interventi, ore di volontariato, esercitazioni, formazione, dotazioni) in formato aperto CSV e JSON, riusabili sotto licenza CC BY 4.0.</p>
</a>
<a class="ms-card ms-edu" href="/audio-e-podcast/">
  <div class="ms-card-icon"><i class="bi bi-headphones"></i></div>
  <p class="ms-card-title">Audio e podcast</p>
  <p class="ms-card-desc">Punto d'ingresso unico per i contenuti audio: gli articoli letti ad alta voce dal browser e i podcast del Dipartimento della Protezione Civile. Il podcast del Gruppo è in rifacimento.</p>
</a>
<a class="ms-card ms-edu" href="/podcast/">
  <div class="ms-card-icon"><i class="bi bi-mic-fill"></i></div>
  <p class="ms-card-title">Podcast</p>
  <p class="ms-card-desc">Il podcast del Gruppo Comunale: le puntate, tolte il 5 novembre 2026, tornano una per volta, rifatte e confrontate con le pagine del sito, con la trascrizione.</p>
</a>
<a class="ms-card ms-edu" href="/articoli-da-ascoltare/">
  <div class="ms-card-icon"><i class="bi bi-volume-up-fill"></i></div>
  <p class="ms-card-title">Articoli da ascoltare</p>
  <p class="ms-card-desc">Tutti gli articoli del sito ascoltabili ad alta voce direttamente dal browser, con voce italiana e selettore di velocità. Niente account, niente cookie, niente connessione a server esterni.</p>
</a>
<a class="ms-card ms-edu" href="/faq/">
  <div class="ms-card-icon"><i class="bi bi-patch-question-fill"></i></div>
  <p class="ms-card-title">Domande frequenti</p>
  <p class="ms-card-desc">domande con risposta su allerte, emergenze, prevenzione, volontariato e numeri.</p>
</a>
<a class="ms-card ms-edu" href="/trasparenza/">
  <div class="ms-card-icon"><i class="bi bi-eye-fill"></i></div>
  <p class="ms-card-title">Trasparenza</p>
  <p class="ms-card-desc">Natura giuridica del Gruppo (articolazione del Comune iscritta al RUNTS, determina G14230 del 28/10/2024), riferimenti al portale RUNTS per statuto e atti, procedura di accesso civico generalizzato (D.Lgs. 33/2013).</p>
</a>
</div>

<div class="ms-section"><span class="ms-section-icon" style="background:#7f1d1d"><i class="bi bi-printer-fill"></i></span><h2>Kit Calamità — Schede stampabili per categorie vulnerabili</h2></div>

<div class="ms-grid">
<a class="ms-card ms-emerg" href="/formazione/kit-calamita/">
  <div class="ms-card-icon"><i class="bi bi-grid-3x3-gap-fill"></i></div>
  <p class="ms-card-title">Hub Kit Calamità</p>
  <p class="ms-card-desc">Cruscotto dei kit operativi per categorie vulnerabili: scegli la tua situazione e arrivi alle schede pronte. Standard NCTSN, IFRC, WHO, Sphere, FEANTSA, UNHCR, IOM, IFE, MISP, WOAH, Eurocarers.</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-bambini/">
  <div class="ms-card-icon"><i class="bi bi-emoji-smile"></i></div>
  <p class="ms-card-title">Kit Bambini 3-14 anni</p>
  <p class="ms-card-desc">Primo soccorso psicologico NCTSN e OMS, Sphere. 4 fasce + inclusione (autismo, L2, ipovisione).</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-neonati/">
  <div class="ms-card-icon"><i class="bi bi-balloon-heart"></i></div>
  <p class="ms-card-title">Kit Neonati 0-3 anni</p>
  <p class="ms-card-desc">IFE Core Group v3.0 + WHO Code latte materno. Termoregolazione, allattamento, segnali rossi.</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-anziani/">
  <div class="ms-card-icon"><i class="bi bi-person-arms-up"></i></div>
  <p class="ms-card-title">Kit Anziani in casa</p>
  <p class="ms-card-desc">Riferimenti HelpAge International e WHO. Carta identità, ricordi di vita, calendario orientativo.</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-caregiver-familiari/">
  <div class="ms-card-icon"><i class="bi bi-heart-pulse-fill"></i></div>
  <p class="ms-card-title">Kit Caregiver familiari</p>
  <p class="ms-card-desc">L. 205/2017 + COFACE «European Charter for Family Carers» + WHO Self-care 2022. Carta assistito, piano allettato.</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-strutture-sanitarie/">
  <div class="ms-card-icon"><i class="bi bi-hospital-fill"></i></div>
  <p class="ms-card-title">Kit Strutture Sanitarie / RSA</p>
  <p class="ms-card-desc">D.Lgs. 81/2008 + antincendio strutture sanitarie + WHO Hospital Safety Index. Triage ispirato a SALT, comfort sensoriale.</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-disabilita-adulti/">
  <div class="ms-card-icon"><i class="bi bi-universal-access-circle"></i></div>
  <p class="ms-card-title">Kit Disabilità Adulti</p>
  <p class="ms-card-desc">CRPD ONU art. 11 + L. 18/2009 + WHO. 4 categorie (motoria, sensoriale, cognitiva, psichiatrica).</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-terapie-salvavita/">
  <div class="ms-card-icon"><i class="bi bi-capsule-pill"></i></div>
  <p class="ms-card-title">Kit Terapie Salvavita</p>
  <p class="ms-card-desc">WHO Health Cluster + Sphere + ARERA. Dialisi, ossigenoterapia, oncologici, trapiantati.</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-gravidanza/">
  <div class="ms-card-icon"><i class="bi bi-flower2"></i></div>
  <p class="ms-card-title">Kit Gravidanza e neomamme</p>
  <p class="ms-card-desc">MISP IAWG + WHO + UNFPA + Sphere. 5 priorità MISP, segnali rossi, parto improvviso.</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-senza-fissa-dimora/">
  <div class="ms-card-icon"><i class="bi bi-house-x"></i></div>
  <p class="ms-card-title">Kit Senza Fissa Dimora</p>
  <p class="ms-card-desc">FEANTSA ETHOS + FIO.PSD + Min. Lavoro 2015. Identificazione minima, mappa risorse Castelli.</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-italiano-l2/">
  <div class="ms-card-icon"><i class="bi bi-translate"></i></div>
  <p class="ms-card-title">Kit Italiano L2 / Stranieri</p>
  <p class="ms-card-desc">UNHCR CwC 2020 + IOM CCCM + Sphere. Carta multilingua + frasario in 7 lingue.</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-animali/">
  <div class="ms-card-icon"><i class="bi bi-piggy-bank"></i></div>
  <p class="ms-card-title">Kit Animali domestici</p>
  <p class="ms-card-desc">D.Lgs. 1/2018 art. 1 + L. 281/1991 + WOAH. Lezione Katrina/PETS Act 2006.</p>
</a>
<a class="ms-card ms-emerg" href="/formazione/kit-calamita-volontari-pc/">
  <div class="ms-card-icon"><i class="bi bi-shield-shaded"></i></div>
  <p class="ms-card-title">Kit Volontari PC (auto-cura)</p>
  <p class="ms-card-desc">IFRC Caring + NCTSN STS + WHO mhGAP + ProQOL-5. Auto-valutazione, decompressione.</p>
</a>
</div>

<div class="ms-section"><span class="ms-section-icon" style="background:#003366"><i class="bi bi-shop"></i></span><h2>Kit per le organizzazioni</h2></div>

<div class="ms-grid">
<a class="ms-card ms-tool" href="/kit-organizzazioni/">
  <div class="ms-card-icon"><i class="bi bi-buildings-fill"></i></div>
  <p class="ms-card-title">Hub Kit Organizzazioni</p>
  <p class="ms-card-desc">Schede di preparazione all'emergenza per chi gestisce un luogo o un gruppo di persone. Modello Ready Business/Prepare adattato ai Castelli Romani.</p>
</a>
<a class="ms-card ms-tool" href="/kit-organizzazioni/attivita-commerciali/">
  <div class="ms-card-icon"><i class="bi bi-shop"></i></div>
  <p class="ms-card-title">Attività commerciali</p>
  <p class="ms-card-desc">Negozi, bar, ristoranti: clienti e dipendenti, vie di fuga, kit, terremoto/incendio/allerta/blackout.</p>
</a>
<a class="ms-card ms-tool" href="/kit-organizzazioni/condominio/">
  <div class="ms-card-icon"><i class="bi bi-building"></i></div>
  <p class="ms-card-title">Condominio</p>
  <p class="ms-card-desc">Amministratore e residenti: punto di raccolta, persone fragili ai piani, gas e ascensori.</p>
</a>
<a class="ms-card ms-tool" href="/kit-organizzazioni/associazioni-e-sedi/">
  <div class="ms-card-icon"><i class="bi bi-people-fill"></i></div>
  <p class="ms-card-title">Associazioni e sedi</p>
  <p class="ms-card-desc">Referenti e volontari: piano interno, registro presenze, persone fragili.</p>
</a>
<a class="ms-card ms-tool" href="/kit-organizzazioni/organizzatori-di-eventi/">
  <div class="ms-card-icon"><i class="bi bi-calendar-event-fill"></i></div>
  <p class="ms-card-title">Organizzatori di eventi</p>
  <p class="ms-card-desc">Sicurezza di sagre, feste e manifestazioni; cosa può e non può fare il volontariato di PC (Circolare DPC 6/8/2018).</p>
</a>
</div>

<div class="ms-section"><span class="ms-section-icon" style="background:#15803d"><i class="bi bi-megaphone-fill"></i></span><h2>Comunicazioni e canali</h2></div>

<div class="ms-grid">
<a class="ms-card ms-comm" href="/comunicazioni/">
  <div class="ms-card-icon"><i class="bi bi-newspaper"></i></div>
  <p class="ms-card-title">Archivio Comunicazioni</p>
  <p class="ms-card-desc">Tutte le notizie pubblicate dal Gruppo: allerte, eventi, formazione, attivazioni, novità.</p>
</a>
<a class="ms-card ms-comm" href="/social-media-policy/">
  <div class="ms-card-icon"><i class="bi bi-share-fill"></i></div>
  <p class="ms-card-title">Social Media Policy</p>
  <p class="ms-card-desc">Le regole con cui il Gruppo usa i propri canali social: Facebook, Instagram, X, Telegram.</p>
</a>
<a class="ms-card ms-comm" href="/cerca/">
  <div class="ms-card-icon"><i class="bi bi-search"></i></div>
  <p class="ms-card-title">Motore di ricerca interno</p>
  <p class="ms-card-desc">Cerca tra tutte le pagine del sito per parole chiave, titolo, contenuto.</p>
</a>
</div>

<div class="ms-section"><span class="ms-section-icon"><i class="bi bi-people-fill"></i></span><h2>Sul Gruppo</h2></div>

<div class="ms-grid">
<a class="ms-card" href="/chi-siamo/">
  <div class="ms-card-icon"><i class="bi bi-info-circle-fill"></i></div>
  <p class="ms-card-title">Chi siamo</p>
  <p class="ms-card-desc">Storia, struttura e missione del Gruppo Comunale Volontari di Genzano (dal 1981).</p>
</a>
<a class="ms-card" href="/contatti/">
  <div class="ms-card-icon"><i class="bi bi-envelope-fill"></i></div>
  <p class="ms-card-title">Contatti</p>
  <p class="ms-card-desc">Sede in Via Sicilia 13-15, email, recapiti per emergenze e attività ordinarie.</p>
</a>
<a class="ms-card" href="/diventa-volontario/">
  <div class="ms-card-icon"><i class="bi bi-person-plus-fill"></i></div>
  <p class="ms-card-title">Diventa Volontario</p>
  <p class="ms-card-desc">Come iscriversi al Gruppo, requisiti, formazione obbligatoria, cosa puoi fare.</p>
</a>
<a class="ms-card" href="/campagna-volontari/">
  <div class="ms-card-icon"><i class="bi bi-megaphone"></i></div>
  <p class="ms-card-title">La campagna social</p>
  <p class="ms-card-desc">«Non c'è Protezione Civile senza di te»: spot, caroselli, storie e video della campagna della Regione Lazio per nuovi volontari.</p>
</a>
<a class="ms-card" href="/per-gli-enti/">
  <div class="ms-card-icon"><i class="bi bi-diagram-3"></i></div>
  <p class="ms-card-title">Per gli enti e le scuole</p>
  <p class="ms-card-desc">Come il Gruppo collabora con le scuole, con il Comune e con gli altri gruppi di protezione civile dei Castelli Romani.</p>
</a>
<a class="ms-card" href="/sala-stampa/">
  <div class="ms-card-icon"><i class="bi bi-newspaper"></i></div>
  <p class="ms-card-title">Sala stampa</p>
  <p class="ms-card-desc">Per giornalisti e redazioni: contatti, comunicati stampa, ultime notizie, dati, foto e logo, come citare il Gruppo e le fonti ufficiali in emergenza.</p>
</a>
<a class="ms-card" href="/sala-stampa/comunicati/">
  <div class="ms-card-icon"><i class="bi bi-megaphone"></i></div>
  <p class="ms-card-title">Comunicati stampa</p>
  <p class="ms-card-desc">L'archivio dei comunicati del Gruppo, con il filtro per anno e mese, il testo da copiare, il PDF da scaricare e il feed RSS.</p>
</a>
<a class="ms-card" href="/san-pio-da-pietrelcina/">
  <div class="ms-card-icon"><i class="bi bi-star"></i></div>
  <p class="ms-card-title">Il nostro patrono</p>
  <p class="ms-card-desc">San Pio da Pietrelcina, patrono dei volontari della protezione civile italiana: biografia e motivi della proclamazione.</p>
</a>
</div>

<div class="ms-section"><span class="ms-section-icon" style="background:#003366"><i class="bi bi-journals"></i></span><h2>Normativa di Protezione Civile</h2></div>

<div class="ms-grid">
<a class="ms-card ms-doc" href="/normativa/">
  <div class="ms-card-icon"><i class="bi bi-bookmark-fill"></i></div>
  <p class="ms-card-title">Hub Normativa</p>
  <p class="ms-card-desc">Indice degli approfondimenti normativi: chi fa cosa nel Servizio Nazionale, dal Sindaco al Capo Dipartimento.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
<a class="ms-card ms-doc" href="/normativa/testo-unico-protezione-civile/">
  <div class="ms-card-icon"><i class="bi bi-book-fill"></i></div>
  <p class="ms-card-title">Codice della Protezione Civile</p>
  <p class="ms-card-desc">D.Lgs. 1/2018 spiegato in 7 Capi: finalità, organizzazione, previsione, emergenze, volontariato, fondi.</p>
  <span class="ms-card-arrow">Apri →</span>
</a>
<a class="ms-card ms-doc" href="/normativa/testo-unico-protezione-civile/capo-3-previsione-prevenzione/">
  <div class="ms-card-icon"><i class="bi bi-eye-fill"></i></div>
  <p class="ms-card-title">Capo III — Previsione e prevenzione</p>
  <p class="ms-card-desc">Sistema di allertamento, comunicazione del rischio, formazione: il cuore della cultura di protezione civile.</p>
  <span class="ms-card-arrow">Leggi →</span>
</a>
<a class="ms-card ms-doc" href="/normativa/testo-unico-protezione-civile/capo-4-emergenze-nazionali/">
  <div class="ms-card-icon"><i class="bi bi-clipboard-data-fill"></i></div>
  <p class="ms-card-title">Capo IV — Gestione delle emergenze nazionali</p>
  <p class="ms-card-desc">Stato di mobilitazione, stato di emergenza nazionale, ordinanze di protezione civile, rientro nell'ordinario.</p>
  <span class="ms-card-arrow">Leggi →</span>
</a>
<a class="ms-card ms-doc" href="/normativa/testo-unico-protezione-civile/capo-5-volontariato/">
  <div class="ms-card-icon"><i class="bi bi-person-hearts"></i></div>
  <p class="ms-card-title">Capo V — Volontariato</p>
  <p class="ms-card-desc">Diritti e doveri del volontario di Protezione Civile: tutele lavorative, rimborsi, formazione.</p>
  <span class="ms-card-arrow">Leggi →</span>
</a>
<a class="ms-card ms-doc" href="/normativa/evoluzione-procedure-emergenza/">
  <div class="ms-card-icon"><i class="bi bi-clock-history"></i></div>
  <p class="ms-card-title">Evoluzione delle procedure di emergenza</p>
  <p class="ms-card-desc">Come sono cambiate le procedure di Protezione Civile in Italia: da Vajont (1963) al sistema attuale.</p>
  <span class="ms-card-arrow">Leggi →</span>
</a>
</div>

<div class="ms-section"><span class="ms-section-icon" style="background:#0e7490"><i class="bi bi-grid-3x3-gap-fill"></i></span><h2>Strumenti, risorse, download</h2></div>

<div class="ms-grid">
<a class="ms-card ms-tool" href="/strumenti/">
  <div class="ms-card-icon"><i class="bi bi-broadcast-pin"></i></div>
  <p class="ms-card-title">Strumenti in Tempo Reale</p>
  <p class="ms-card-desc">Hub dei strumenti online: meteo, terremoti, idrogeologico, incendi, qualità aria.</p>
</a>
<a class="ms-card ms-tool" href="/cartografia/">
  <div class="ms-card-icon"><i class="bi bi-geo-alt-fill"></i></div>
  <p class="ms-card-title">Cartografia Operativa</p>
  <p class="ms-card-desc">Aree di Attesa (10), Aree di Ricovero (4), Aree di Ammassamento (2) con cartelli e indirizzi.</p>
</a>
<a class="ms-card ms-tool" href="/area-download/">
  <div class="ms-card-icon"><i class="bi bi-download"></i></div>
  <p class="ms-card-title">Area Download</p>
  <p class="ms-card-desc">Documenti, modulistica, normativa: PDF scaricabili del Piano, ordinanze, materiale ufficiale.</p>
</a>
<a class="ms-card ms-tool" href="/siti-utili/">
  <div class="ms-card-icon"><i class="bi bi-link-45deg"></i></div>
  <p class="ms-card-title">Siti utili</p>
  <p class="ms-card-desc">Link a istituzioni di Protezione Civile: DPC, Regione Lazio, INGV, ISPRA, Comune.</p>
</a>
<a class="ms-card ms-tool" href="/dossier/">
  <div class="ms-card-icon"><i class="bi bi-journal-richtext"></i></div>
  <p class="ms-card-title">Dossier interattivi</p>
  <p class="ms-card-desc">Racconti visivi della protezione civile: storie da scorrere con immagini, dati animati e mappe da esplorare.</p>
</a>
</div>

<div class="ms-section"><span class="ms-section-icon" style="background:#b45309"><i class="bi bi-universal-access-circle"></i></span><h2>Versioni speciali e accessibilità</h2></div>

<div class="ms-grid">
<a class="ms-card ms-spec" href="/facile-da-leggere/">
  <div class="ms-card-icon"><i class="bi bi-emoji-smile-fill"></i></div>
  <p class="ms-card-title">Facile da leggere</p>
  <p class="ms-card-desc">Le informazioni essenziali in versione semplice. Frasi corte, parole facili. Per tutti.</p>
</a>
<a class="ms-card ms-spec" href="/english/">
  <div class="ms-card-icon"><i class="bi bi-translate"></i></div>
  <p class="ms-card-title">English version</p>
  <p class="ms-card-desc">Essential Civil Protection info in English for tourists and foreign residents.</p>
</a>
<a class="ms-card ms-spec" href="/accessibilita/">
  <div class="ms-card-icon"><i class="bi bi-eye-fill"></i></div>
  <p class="ms-card-title">Dichiarazione di Accessibilità</p>
  <p class="ms-card-desc">Conformità WCAG 2.2 AA, contenuti di terze parti, meccanismo di feedback.</p>
</a>
</div>

<div class="ms-section"><span class="ms-section-icon" style="background:#6c757d"><i class="bi bi-file-earmark-text-fill"></i></span><h2>Documenti legali e privacy</h2></div>

<div class="ms-grid">
<a class="ms-card ms-doc" href="/privacy/">
  <div class="ms-card-icon"><i class="bi bi-shield-lock-fill"></i></div>
  <p class="ms-card-title">Privacy e Cookie</p>
  <p class="ms-card-desc">Informativa GDPR, gestione dei cookie, widget di terze parti, diritti dell'utente.</p>
</a>
<a class="ms-card ms-doc" href="/note-legali/">
  <div class="ms-card-icon"><i class="bi bi-file-text-fill"></i></div>
  <p class="ms-card-title">Note Legali</p>
  <p class="ms-card-desc">Titolarità, condizioni d'uso, copyright dei contenuti del sito.</p>
</a>
<a class="ms-card ms-doc" href="/social-media-policy/">
  <div class="ms-card-icon"><i class="bi bi-chat-square-quote-fill"></i></div>
  <p class="ms-card-title">Social Media Policy</p>
  <p class="ms-card-desc">Linee guida e regole di comportamento sui canali social ufficiali del Gruppo.</p>
</a>
<a class="ms-card ms-doc" href="/metodo-editoriale/">
  <div class="ms-card-icon"><i class="bi bi-patch-check"></i></div>
  <p class="ms-card-title">Metodo editoriale</p>
  <p class="ms-card-desc">Come scriviamo e verifichiamo i contenuti: fonti ufficiali, controllo delle norme, aggiornamento, accessibilità e correzioni.</p>
</a>
</div>

---

<p class="text-center text-muted mt-4">
<i class="bi bi-info-circle me-1" aria-hidden="true"></i>
Pagina aggiornata automaticamente quando vengono pubblicate nuove sezioni del sito.
Se trovi un link rotto o una pagina mancante, segnalacelo a
<a href="mailto:segreteria@protezionecivilegenzano.it">segreteria@protezionecivilegenzano.it</a>.
</p>

## Conoscere la Protezione Civile

La protezione civile spiegata come materia.

- [Conoscere la Protezione Civile](/conoscere/) — la panoramica della sezione
- [Manuale di Protezione Civile](/manuale/) — il manuale completo, online e in PDF
- [Il catalogo dei rischi](/conoscere/catalogo-dei-rischi/) — i rischi naturali e di origine umana, spiegati come materia
- [Il Servizio Nazionale](/conoscere/servizio-nazionale/)
- [Le quattro fasi](/conoscere/le-quattro-fasi/)
  - [Previsione](/conoscere/le-quattro-fasi/previsione/)
  - [Prevenzione](/conoscere/le-quattro-fasi/prevenzione/)
  - [Soccorso e gestione dell'emergenza](/conoscere/le-quattro-fasi/soccorso/)
  - [Superamento dell'emergenza](/conoscere/le-quattro-fasi/superamento/)
- [Oltre il ciclo: le fasi, le persone, la memoria](/conoscere/oltre-il-ciclo/)
- [Lo stato del territorio (matrice dei rischi)](/stato-del-territorio/)
  - [La specifica aperta della matrice (v1.0)](/stato-del-territorio/specifica/)
- [Il registro dei disastri che non sono successi](/registro-prevenzione/)
- [Da dove comincio? (l'ingresso giusto per la tua situazione)](/da-dove-comincio/)
- [Clima e protezione civile: la fine dell'eccezione](/conoscere/clima-e-protezione-civile/)
- [Protezione civile e Agenda 2030](/conoscere/agenda-2030/)
- [Da piramide a rete](/conoscere/da-piramide-a-rete/)
- [Telecomunicazioni in emergenza](/conoscere/telecomunicazioni-emergenza/)
  - [La Rete Radio nazionale di emergenza (Zamberletti)](/conoscere/telecomunicazioni-emergenza/rete-zamberletti/)
- [Il vulcanismo dei Colli Albani](/conoscere/rischio-vulcanico-colli-albani/)

