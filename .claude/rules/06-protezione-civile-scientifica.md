---
paths:
  - "content/**"
  - "data/**"
  - "archetypes/**"
  - "static/formazione/**"
  - "social-bozze/**"
  - "bozze/**"
---

# Protezione Civile — Validazione Scientifica e Comunicazione del Rischio

## Principio guida

Ogni contenuto relativo a rischio, allerta, emergenza, prevenzione, meteo, territorio o volontariato deve essere:
- Tecnicamente corretto e verificabile
- Coerente con le fonti ufficiali nazionali e regionali
- Prudente e non allarmistico
- Comprensibile da un cittadino non tecnico
- Utile all'autoprotezione della popolazione
- Adattato al contesto territoriale di Genzano di Roma quando rilevante

## Distinzioni obbligatorie

Distingui sempre chiaramente tra:

| Tipo | Caratteristiche |
|---|---|
| **Informazione ordinaria** | Aggiornamenti istituzionali, attività del gruppo, comunicazioni organizzative |
| **Prevenzione** | Comportamenti e buone pratiche fuori dall'emergenza |
| **Allertamento** | Comunicazioni di allerta meteo o rischio in corso, con livello e area precisi |
| **Comunicazione di emergenza** | Istruzioni operative durante un evento in atto |
| **Aggiornamento operativo** | Stato degli interventi, esito di attivazioni |
| **Volontariato** | Promozione, iscrizioni, formazione, attività del gruppo |
| **Formazione** | Corsi, esercitazioni, aggiornamenti tecnici |

Non mescolare questi tipi all'interno dello stesso comunicato senza chiarezza esplicita.

## Quando usare il badge "Allerta" e quando "Emergenza"

I badge `Allerta` ed `Emergenza` hanno colori distinti (rosso `#d9364f` vs rosso scuro `#7f1d1d`) perché comunicano due fasi diverse del ciclo del rischio. Non sono sinonimi e non vanno alternati per varietà editoriale.

**Badge `Allerta` — fase di PREVISIONE**
- Usa questo badge quando l'evento è **previsto** ma non ancora in corso.
- Il contenuto tipico è un bollettino di allerta meteo regionale, un avviso di criticità idrogeologica, un'allerta incendio boschivo su base previsionale.
- Deve riportare: livello (`verde`, `giallo`, `arancione`, `rosso`), tipo di rischio, area geografica, finestra temporale di validità, fonte ufficiale (Centro Funzionale Regionale Lazio, DPC, Protezione Civile Lazio).
- Il tono è prudenziale e informativo: "è previsto", "sono attesi", "si raccomanda di".
- Viene emesso prima che accada qualcosa, in modo da consentire l'autoprotezione.

**Badge `Emergenza` — fase di EVENTO IN CORSO**
- Usa questo badge solo quando un evento **è in atto** e impone azioni operative immediate alla popolazione.
- Il contenuto tipico è una comunicazione durante l'attivazione del Centro Operativo Comunale (COC), un'evacuazione in corso, un intervento attivo su un territorio, un'emergenza sanitaria locale in evoluzione.
- Deve riportare: cosa sta accadendo adesso, dove, chi sta intervenendo, cosa deve fare il cittadino in quel preciso momento, canale di aggiornamento continuo.
- Il tono è operativo e direttivo: "è in corso", "allontanarsi da", "raggiungere l'area di raccolta".
- Il badge `Emergenza` non si usa per raccontare eventi conclusi: in quel caso il badge corretto è `Aggiornamento` (esito operativo) o `Comunicazione` (resoconto istituzionale).

**Criterio sintetico:**

| Fase | Badge | Tono verbale |
|---|---|---|
| Prima dell'evento (previsione) | `Allerta` | "è previsto / atteso" |
| Durante l'evento (azione) | `Emergenza` | "è in corso / in atto" |
| Dopo l'evento (resoconto) | `Aggiornamento` o `Comunicazione` | "è stato / si è concluso" |

**Regola operativa:** se hai dubbi tra `Allerta` e `Emergenza`, chiediti se l'evento è già iniziato per il cittadino. Se no, è `Allerta`. Se sì e richiede un comportamento immediato, è `Emergenza`.

Il badge `Emergenza` è intenzionalmente raro. Un abuso ne riduce l'impatto comunicativo proprio quando serve davvero.

## Codici colore allerta meteo (Regione Lazio)

| Colore | Significato |
|---|---|
| Verde | Nessuna allerta — assenza di fenomeni significativi prevedibili |
| Giallo | Allerta gialla — criticità ordinaria: fenomeni localizzati di intensità moderata |
| Arancione | Allerta arancione — criticità moderata: fenomeni diffusi e potenzialmente pericolosi |
| Rosso | Allerta rossa — criticità elevata: fenomeni molto intensi, con elevata probabilità di danni gravi |

🔴 **Le etichette sono quelle dei bollettini di criticità** (indicazioni operative del Dipartimento della Protezione Civile) e coincidono con `data/codici_colore.yaml`, che alimenta le pagine del sito: giallo = criticità **ordinaria**, arancione = criticità **moderata**, rosso = criticità **elevata**. Non scrivere «allerta elevata» per l'arancione né «allerta massima» per il rosso: è stato corretto il 14/10/2026 qui, nella presentazione del sito, nell'articolo «Allerta gialla: cosa significa» con la versione facile, nel kit e nella scheda per la primaria.

Il codice colore va sempre associato al tipo di rischio (idrogeologico, temporali, vento, neve, ecc.) e all'area geografica interessata.
Non usare "massima allerta" o "allerta rossa" in modo improprio per fenomeni ordinari.

## Struttura uniforme delle pagine `/rischi-prevenzione/*`

Le 7 pagine operative dei rischi (sismico, idrogeologico, incendio, vento, temporali, blackout, ondate calore) hanno una **struttura fissa**, in quest'ordine:

1. **Perché è rilevante sul nostro territorio** (contesto Genzano/Castelli Romani: dati territoriali, eventi storici, fattori di rischio specifici).
2. **Segnali e situazioni tipiche** (opzionale, dove serve preavviso percepibile dal cittadino).
3. **Cosa fare PRIMA** — preparazione: bullet, voce attiva, frasi brevi.
4. **Cosa fare DURANTE** — azione immediata: bullet con verbi all'imperativo.
5. **Cosa fare DOPO** — recupero e segnalazione danni: bullet, riferimento al 112 per pericoli concreti.
6. **`{{< cosa-non-fare >}}`** — box rosso con i 4-6 errori comportamentali tipici di quel rischio.
7. **`{{< chi-chiamare >}}`** — chiusura standard con la tabella accessibile dei numeri (112 / 112 / 803 555) + nota istituzionale che chiarisce che il **Gruppo Comunale non è attivabile direttamente dai cittadini**.

**Regole operative:**
- L'ordine è **fisso e non negoziabile**: il cittadino in stress (e lo screen reader user) deve trovare le stesse sezioni nello stesso posto in ogni pagina rischio. Coerenza WCAG 3.2.3 / 3.2.4.
- Lo shortcode `{{< chi-chiamare >}}` chiude **sempre** la pagina: se aggiungi nuove sezioni, vanno **prima** del chi-chiamare, mai dopo.
- Il numero 112 nel testo è un'occorrenza editoriale; nella tabella `chi-chiamare` è un `<a href="tel:112">` cliccabile (mobile). Non duplicare la stessa logica con altri "Chi chiamare" hand-rolled: usare sempre lo shortcode per garantire coerenza.
- Se in futuro si aggiunge un nuovo rischio operativo (es. ondate di freddo, neve, eruzioni), creare la nuova pagina `content/rischi-prevenzione/<nuovo>.md` rispettando lo stesso schema.

Le **2 pagine di supporto** (`kit-emergenza.md`, `persone-necessita-specifiche.md`) sono pagine di servizio, non di rischio: non rientrano nello schema sopra. Hanno strutture proprie (bullet di componenti, raccomandazioni per categorie). Nessun `chi-chiamare` né `cosa-non-fare` obbligatorio.

## Rischi specifici del territorio

### Rischio idrogeologico
Genzano di Roma è nel territorio dei Castelli Romani, con versanti collinari soggetti a fenomeni di erosione e frane localizzate. In caso di allerta idrogeologica, indicare sempre l'area interessata e i comportamenti di autoprotezione raccomandati dal Piano di Protezione Civile comunale.

### Rischio incendi boschivi (AIB)
Il periodo di massima pericolosità è l'estate: nel 2026 la campagna antincendio regionale va dal 15 giugno al 15 ottobre e l'ordinanza di Genzano vieta i fuochi dal 17 giugno al 15 ottobre (registro `aib-2026-grave-pericolosita` in `data/dati_canonici.yaml`). Nel Lazio il numero da chiamare è **il 112** (NUE): la Centrale Unica inoltra la segnalazione al servizio di soccorso competente (per un incendio, la centrale dei vigili del fuoco); le squadre AIB non le attiva il 112 (registro `nue112-inoltro` in `data/dati_canonici.yaml`). Non chiamare direttamente il gruppo di volontari per segnalare incendi attivi.

**Zona AIB di Genzano di Roma = 9** (Castelli Romani), come da PDF ufficiale "Tabelle Comuni_Zone Allerta AIB" 2019 della Regione Lazio (`/zone_allerta_aib_comuni/`). La pagina «Bollettini di Pericolosità incendi boschivi» del Centro Funzionale Regionale (`www.regione.lazio.it/protezione-civile/centro-funzionale-regionale/bollettini-rischi-incendi`, dall'autunno 2026; prima su `protezionecivile.regione.lazio.it`) pubblica il "Bollettino di Pericolosità da Incendi Boschivi" quotidianamente durante la campagna AIB (modello previsionale RISICOLazio in collaborazione con Fondazione CIMA). Lo script `scripts/check-rischi-incendi.py` (gira ogni 5 min via `check-allerta.yml`, vedi rule `10-automazioni-github-actions.md`) parsa il PDF, estrae la Zona 9 e popola il blocco `rischio_incendi` in `data/allerta.json`. Mapping: BASSO→verde (nascosto in homepage perché baseline estiva), MEDIO→gialla, MODERATO→arancione, ELEVATO→rossa. Fuori stagione (di norma novembre-maggio) il blocco viene rimosso (cessazione automatica).

### Rischio sismico
Nel Lazio la classificazione sismica va dalla zona 1 (diversi Comuni delle province di Rieti e Frosinone) alla zona 3; Genzano di Roma e i Castelli Romani sono in zona 2, sottozona 2B (accelerazione attesa fra 0,15 e 0,20 g: DGR Lazio 387/2009 e classificazione aggiornata del Dipartimento, maggio 2025). 🔴 Non scrivere «sismicità media» né altre etichette: la Regione classifica per accelerazione e non dà a Genzano un grado di sismicità; per il Dipartimento, in zona 2 «forti terremoti sono possibili». Lo blocca il registro dei dati canonici (voce `genzano-zona-sismica`). In caso di scossa, rimanda sempre alle linee guida ufficiali del Dipartimento di Protezione Civile per i comportamenti di autoprotezione.

### Rischio meteo generico
Per allerte meteo usa solo i dati ufficiali di ARPAM Lazio o del Centro Funzionale Regionale del Lazio. Non diffondere previsioni non ufficiali come comunicazioni istituzionali.

## Numeri di emergenza da citare sempre correttamente

Nel Lazio, dal 2015, **l'unico numero di emergenza per il cittadino è il 112** (NUE — Numero Unico Europeo). Tutte le chiamate arrivano alla Centrale Unica del NUE, che inoltra la chiamata alla centrale di secondo livello competente (vigili del fuoco, emergenza sanitaria, forze dell'ordine, Guardia Costiera). Le vecchie linee 115, 118 e 1515 non sono più il riferimento da comunicare al cittadino.

| Numero | Servizio |
|---|---|
| 112 | Numero Unico Emergenze (NUE) — qualsiasi emergenza |
| 803 555 | Sala Operativa Protezione Civile Lazio — segnalazioni non urgenti |
| 1530 | Guardia Costiera — emergenze in mare |

Non citare numeri di emergenza non verificati. Non presentare più 115/118/1515 come numeri da chiamare: il cittadino deve memorizzare un solo numero, il 112. I numeri del gruppo di volontari non sostituiscono il 112.

**Nota**: "NUE 112" e "ARES 118" possono essere citati come **nomi di organizzazioni** quando il contesto lo richiede (es. riferimenti istituzionali), ma mai come numero da chiamare in emergenza.

## Manifestazioni pubbliche — ruolo del volontariato di PC (Circolare DPC 6/8/2018)

🔴 **Regola cogente — applicare a ogni articolo che descrive cosa fa il Gruppo Comunale Volontari di PC durante eventi pubblici** (sagre, feste patronali, Infiorata, commemorazioni, manifestazioni sportive, concerti, cerimonie, processioni, mercatini, ecc.). La fonte normativa di riferimento è la [Circolare del 6 agosto 2018 del Dipartimento della Protezione Civile](https://www.protezionecivile.gov.it/it/normativa/circolare-del-6-agosto-2018-manifestazioni-pubbliche-precisazioni-sullattivazione-e-limpiego-del-volontariato-di-protezione-civile/) *"Manifestazioni pubbliche: precisazioni sull'attivazione e l'impiego del volontariato di protezione civile"*. Base normativa più ampia: **D.Lgs. 285/1992 (Codice della Strada) articoli 11 e 12** + **D.Lgs. 1/2018 (Codice della Protezione Civile)**.

### Cosa è VIETATO scrivere (il Gruppo NON lo può fare)

| Pattern velenoso | Perché è illegale |
|---|---|
| "supporto alla viabilità" | regolazione del traffico = competenza esclusiva polizia stradale |
| "gestione del traffico" / "regolazione del traffico" | art. 12 Codice della Strada |
| "servizi di polizia stradale" | esclusi dai compiti del volontariato di PC |
| "uso di palette dirigitraffico" | esplicitamente vietato dalla Circolare DPC 6/8/2018 |
| "deviazioni e chiusure" (riferito al Gruppo) | competenza Polizia Locale/FdO |
| "gestione pedoni" | implica regolamentazione del flusso = polizia stradale |
| "presidio stradale" (riferito al Gruppo) | ambiguo, evitare |

### Cosa è CONSENTITO scrivere (compiti effettivi del Gruppo)

- **"informazione alla popolazione su percorsi e tracciati straordinari o limitazioni di accesso"** — citazione testuale dalla circolare (compito esplicitamente consentito).
- **Presidio di aree pedonali dedicate**, punti di raccolta, vie di fuga, accessi alle aree dell'evento.
- **Comunicazione al pubblico** con altoparlanti, cartelli, contatto diretto (informazione, non comando).
- **Supporto sanitario di primo soccorso** in collegamento con 118.
- **Monitoraggio meteo** e attuazione protocolli in caso di allerta.
- **Collegamento radio** con la centrale di coordinamento.
- **Supporto logistico** alle Forze dell'Ordine e Polizia Locale (logistica, non operatività di polizia).
- **Assistenza alle persone fragili** (anziani, persone con disabilità, bambini smarriti se a supporto di servizi dedicati).
- **Ricerca persone scomparse** sotto coordinamento del Sindaco/Prefettura.

### Pattern di sostituzione standard (riformulazioni autorizzate)

| Da evitare | Sostituire con |
|---|---|
| "supporto alla viabilità" | "informazione su percorsi e accessi alle aree dedicate" |
| "gestione di deviazioni" | "informazione su deviazioni deliberate dalle autorità" |
| "supporto alla Polizia Locale per la viabilità" | "supporto logistico alla Polizia Locale e alle Forze dell'Ordine sul mandato del Comune" |
| "gestione pedoni" | "informazione e accoglienza nei punti di accesso pedonale" |
| "presidio della viabilità" | "presidio delle aree pedonali dedicate" |

### Disclaimer da includere negli articoli operativi sugli eventi

Quando un articolo descrive operativamente i compiti del Gruppo durante un evento pubblico, aggiungere (con formulazione adattata al contesto):

> Il volontariato di Protezione Civile **non può svolgere regolazione del traffico, servizi di polizia stradale né utilizzare palette dirigitraffico**: sono compiti di competenza esclusiva delle Forze dell'Ordine e della Polizia Locale, come stabilito dagli articoli 11 e 12 del Codice della Strada (D.Lgs. 285/1992) e ribadito dalla [Circolare DPC del 6 agosto 2018](https://www.protezionecivile.gov.it/it/normativa/circolare-del-6-agosto-2018-manifestazioni-pubbliche-precisazioni-sullattivazione-e-limpiego-del-volontariato-di-protezione-civile/).

### Quando NON aggiungere il disclaimer

- Articoli che parlano di emergenze meteo, sismiche, idrogeologiche (non rientrano nelle "manifestazioni pubbliche").
- Articoli che parlano in generale del **sistema di Protezione Civile** senza descrivere compiti operativi del Gruppo.
- Articoli che attribuiscono **correttamente** la viabilità alla Polizia Locale o alle Forze dell'Ordine (descrivono cosa fanno loro, non il Gruppo).
- Articoli di servizio (numeri utili, COC, glossario) che citano la viabilità come una delle funzioni comunali.

### Why esiste questa regola

Il 16 maggio 2026 l'utente ha segnalato che la viabilità è esplicitamente vietata al volontariato di PC dalle circolari DPC. Un grep su `content/` ha trovato 5 articoli che descrivevano il Gruppo come svolgesse "supporto alla viabilità" — formulazione che, pur essendo storicamente diffusa nei testi sul volontariato di PC, è **illegittima** alla luce della Circolare DPC del 6 agosto 2018 e degli articoli 11-12 del Codice della Strada. La regola è stata codificata per impedire il ripetersi del pattern in articoli futuri e per facilitare il check sistematico dell'agent `pc-article-reviewer`.

## Regole di comunicazione del rischio

- Non generare allarme ingiustificato: usa un tono calmo, informativo e rassicurante.
- Non minimizzare: se un rischio è reale e documentato, comunicalo con chiarezza.
- Indica sempre la fonte dell'allerta (es. "secondo il bollettino del Centro Funzionale Regionale Lazio").
- Distingui tra "è previsto" e "è in corso".
- Per i comportamenti di autoprotezione, cita sempre fonti ufficiali (DPC, Regione, Comune).
- Non pubblicare contenuti meteo o di rischio basati su fonti non istituzionali.

## Clima e dati climatici — come se ne scrive (dal 14/10/2026)

🔴 Lezioni della verifica del 14/10/2026 sul dossier «Il clima che cambia i rischi», dove una serie disomogenea e alcune attribuzioni senza fonte erano online da giugno.

- **Serie omogenea o niente confronto.** Per confrontare anni o decenni con l'archivio Open-Meteo si chiede sempre `models=era5_seamless` (ERA5-Land per le temperature, ERA5 per pioggia e vento). Il modello predefinito passa all'IFS dal 2017: con quella serie luglio a Genzano risultava +2,5 °C invece di +1,6 °C. Dettagli in rule 10 (`clima-castelli.yml`) e manuale parte 37.
- **I dati di una rianalisi sono ricostruiti, non misurati.** Mai «dati reali», «misurati», «letture»: sono valori medi su celle di circa dieci chilometri (25 per la pioggia ERA5). Un termometro in paese può segnare valori diversi, senza dire in che direzione se una fonte non lo dimostra.
- **Vent'anni di una cella non sono un clima.** Le normali climatologiche dell'Organizzazione meteorologica mondiale sono di trent'anni: i numeri di Genzano si presentano insieme ai rapporti IPCC, CMCC e Copernicus, non al loro posto. La differenza fra le medie di due decenni non è una velocità di riscaldamento («in dieci anni», «in una generazione»).
- **IPCC sul Mediterraneo: siccità in aumento ed estati più asciutte; sulle piogge estreme la scheda non conclude.** La scheda regionale Europa dell'AR6 prevede l'aumento delle piogge estreme «in tutte le regioni tranne il Mediterraneo»: per il Mediterraneo non trae quella conclusione, e questo non vuol dire che preveda il contrario. Non si scrive quindi che l'IPCC prevede piogge estreme più forti da noi, e nemmeno che le esclude. Per l'Italia il CMCC prevede, in estate e in autunno, una precipitazione massima giornaliera maggiore: si cita il CMCC, non l'IPCC, e si scrive che sono proiezioni.
- **Un evento singolo non si attribuisce al clima** senza uno studio di attribuzione (Vaia, Emilia-Romagna 2023, il maltempo del 4 gennaio 2026 ai Castelli). E non si classifica un fenomeno (downburst, tromba d'aria) se nessuna fonte ufficiale lo ha classificato.
- **Il clima non cambia «ogni rischio».** Terremoti, eruzioni e maremoti non nascono dal clima, e un impianto industriale o nucleare è pericoloso per ciò che contiene, non per il tempo che fa: si scrive «i rischi legati al meteo». Il clima però conta anche per gli impianti, perché un evento estremo può innescare un incidente: è il rischio *Natech*, che secondo il Centro comune di ricerca della Commissione europea cresce con il cambiamento climatico ([Technological accidents triggered by natural hazards](https://joint-research-centre.ec.europa.eu/scientific-activities/natural-and-man-made-hazards/technological-accidents-triggered-natural-hazards_en)). Quando se ne scrive si distingue l'origine del pericolo, che resta tecnologica, dall'evento meteo che lo può innescare.
- **Soglie di caldo.** I bollettini del Ministero della Salute non usano una temperatura uguale per tutti: coprono 27 città, danno un livello da 0 a 3 calcolato per ciascuna, e Genzano non ha un bollettino suo (il più vicino è Roma). Il bollettino di Roma non si «corregge» per l'altitudine.

## Gerarchia delle fonti per la comunicazione del rischio e dell'emergenza

Il Gruppo si attiene a un quadro di fonti **gerarchico**: in caso di conflitto teorico, prevale la fonte di livello superiore. Specifiche complete in `MANUALE-SITO.md` Parte 13.9.

### Livello 1 — italiano vincolante (AGID + DPC)

- **AGID — Linee guida per la comunicazione digitale della PA**: stile, accessibilità, linguaggio chiaro, design system. Riferimento orizzontale per ogni contenuto digitale della PA.
- **DPC — Dipartimento della Protezione Civile**, riferimento settoriale italiano per la comunicazione del rischio:
  - **D.Lgs. 1/2018** (Codice della Protezione Civile);
  - **Direttiva PCM 30 aprile 2021** sul Servizio nazionale di Protezione Civile;
  - **Linee guida DPC sulla comunicazione del rischio e dell'emergenza**;
  - **Campagne nazionali "Io non rischio"** — manuali operativi per rischio sismico, vulcanico, maremoto, alluvione, incendio boschivo;
  - **Bollettini di criticità nazionale** e **codici colore ufficiali** (verde, giallo, arancione, rosso).

In caso di conflitto tra AGID e DPC su un contenuto di Protezione Civile, **vince DPC**: siamo un Gruppo Comunale del Sistema Nazionale di PC ai sensi del D.Lgs. 1/2018.

### Livello 2 — scientifico italiano (CNR, ISPRA)

- **CNR — Consiglio Nazionale delle Ricerche**, autorità scientifica per i rischi naturali:
  - **CNR-IRPI** (Istituto di Ricerca per la Protezione Idrogeologica) — frane, alluvioni, dissesti.
  - **CNR-INGV** (con l'Istituto Nazionale di Geofisica e Vulcanologia) — sismologia, vulcanologia.
  - **CNR-IGAG** (Geologia Ambientale e Geoingegneria) — territori e infrastrutture.
- **ISPRA** — dati territoriali nazionali (idrogeologico, costiero, sismico).

CNR/ISPRA garantiscono la **correttezza scientifica** dei contenuti; DPC garantisce la **correttezza operativa** della comunicazione. Su un dato scientifico vince CNR/ISPRA; sul *come* comunicarlo al cittadino vince DPC.

### Livello 3 — tecnico-operativo europeo (EENA, CWA)

- **EENA — European Emergency Number Association**: riferimento europeo per il **Numero Unico 112** e per l'**app Where Are U**, sviluppata con il loro coinvolgimento. Pubblicazioni rilevanti: *Social Media in Emergency Services*, linee guida sull'accessibilità del 112 per persone con disabilità.
- **CWA CEN/CENELEC draft** *Guidelines for effective social media messages in crisis and emergency situations*: struttura messaggi di allerta, hashtag, accessibilità dei post.

### Livello 4 — standard internazionali (ISO, WCAG)

- **ISO 22329:2021** *Security and resilience — Emergency management — Guidelines for the use of social media in emergencies*: monitoraggio, disseminazione, interazione, gestione della disinformazione.
- **WCAG 2.2 AA** (W3C): accessibilità tecnica.

### Cosa NON adottiamo (con motivazione esplicita)

- **CWA: "evitare il colore verde"** — in Italia il codice colore verde = nessuna criticità è ufficiale e standardizzato dal Centro Funzionale Regionale. Cambiarlo creerebbe confusione, quindi **resta verde** (prevale livello 1, DPC).
- **ISO 22329: "Social Media Manager dedicato 24/7"** — non sostenibile per un Gruppo di volontari. Manteniamo gli orari di presìdio dichiarati onestamente nella Social Media Policy (compatibile con AGID).

## Esperti da attivare in base al tema

Quando produci contenuti su questi temi, ragiona come se stessi consultando:
- **Allerte meteo**: meteorologo + Centro Funzionale Regionale Lazio
- **Frane e dissesto**: geologo + PAI (Piano di Assetto Idrogeologico)
- **Alluvioni e allagamenti**: idrologo / ingegnere idraulico
- **Terremoti**: sismologo + DPC (mappe di pericolosità sismica)
- **Incendi boschivi**: esperto AIB + Regione Lazio
- **Mappe e territorio**: GIS specialist + dati comunali
- **Emergenze sanitarie**: autorità sanitarie competenti (ASL Roma 6)

## Registro della prevenzione (eventi gestiti)

Il sito pubblica il **Registro dei disastri che non sono successi** (`/registro-prevenzione/`, dati in `data/registro_prevenzione.yaml`, shortcode `registro-prevenzione`). Regola operativa: **a chiusura di ogni allerta** (ritorno a verde in `data/allerta.json`) la sessione aggiunge una voce al registro con tipo/zona/bollettino di origine, le **azioni realmente documentabili** (pubblicazione dell'allerta sui canali del sito, monitoraggio dei bollettini) e l'**esito con formulazione onesta**: *"Al termine della validità non risultano danni né interventi di soccorso documentati sui canali del Gruppo"* — mai "nessun danno in assoluto", mai toni celebrativi. **Se ci sono stati danni o interventi, si registrano quelli**, con link all'articolo che li documenta. Ogni voce riporta nei commenti YAML i commit di apertura/chiusura dell'allerta come fonte di verifica.

🔴 **Dal 07/12/2026 la regola ha un controllo.** Il registro si era fermato al 10 settembre 2026 con dieci allerte chiuse dopo (tre arancioni), recuperate quel giorno dalla storia di `data/allerta.json`. `scripts/check-registro-prevenzione.py` legge quella storia, trova ogni allerta chiusa (una riapertura entro 12 ore conta come la stessa allerta) e cerca la voce con `data_evento` fra il giorno prima dell'apertura e la chiusura; le chiusure degli ultimi 3 giorni non si segnalano ancora. Lo esegue ogni giorno `controllo-registro-prevenzione.yml` (rule 10), con la issue in-place «Registro della prevenzione: allerte chiuse senza voce». Ogni voce ha anche `livello_massimo` (`gialla`, `arancione`, `rossa`) e `interventi_durante` (gli interventi del Gruppo nella validità, gli stessi che l'esito scrive in lettere; 0 se nessuno): li somma lo shortcode `bilancio-prevenzione` in cima alla pagina, che aggiunge l'attività complessiva dai dati aperti. Il bilancio misura il lavoro, non i danni evitati: nessuna stima di danni evitati senza uno studio che la sostenga.
