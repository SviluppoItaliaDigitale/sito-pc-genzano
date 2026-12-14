---
title: "Open data"
description: "Dataset aperti delle attività del Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma in formato CSV e JSON, riusabili sotto licenza CC BY 4.0."
layout: "single"
toc: true
tts: true
dataUltimaRevisione: "2026-10-16"
---

Il **Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma** pubblica i dati delle proprie attività in **formato aperto** (CSV + JSON), riusabili da chiunque sotto **licenza Creative Commons BY 4.0** ai sensi del **D.Lgs. 36/2006** ("Codice di riutilizzo dell'informazione del settore pubblico") e della direttiva **(UE) 2019/1024** sui dati aperti.

Oltre ai dati, mettiamo a disposizione anche il **codice** di alcune funzioni del sito, da riusare in altri siti di protezione civile: lo trovi nell'[Open Kit](/open-kit/).

## Dataset disponibili

I seguenti dataset sono pubblicati **ora**, con dati reali e verificati, in formato **CSV** e **JSON**. Ogni file è scaricabile e riutilizzabile sotto licenza CC BY 4.0 (vedi sezione *Licenza*).

| Dataset | Contenuto | Record | Scarica |
|---|---|---|---|
| **Aree di emergenza** | Aree di attesa della popolazione, aree di ricovero e aree di ammassamento dei soccorritori del Piano comunale, con coordinate GPS verificate sul campo | 16 | [CSV](/open-data/aree-emergenza.csv) · [JSON](/open-data/aree-emergenza.json) |
| **Numeri utili di emergenza** | Numeri di emergenza validi nel Lazio | 2 | [CSV](/open-data/numeri-utili-emergenza.csv) · [JSON](/open-data/numeri-utili-emergenza.json) |
| **Codici colore allerta** | Significato e comportamenti dei livelli di allerta meteo della Regione Lazio | 4 | [CSV](/open-data/codici-colore-allerta.csv) · [JSON](/open-data/codici-colore-allerta.json) |
| **Timeline storica del rischio** | Eventi geologici, sismici, idrogeologici, normativi dei Castelli Romani, ognuno con fonte istituzionale | 12 | [CSV](/open-data/eventi-storici-castelli-romani.csv) · [JSON](/open-data/eventi-storici-castelli-romani.json) |
| **Clima di Genzano (Laboratorio meteo)** | Serie dal 2005 all'ultimo anno concluso per le coordinate di Genzano: temperatura massima media di luglio, pioggia annua, giorni con massima di almeno 30 °C e di almeno 35 °C, più le medie mensili dell'ultimo anno. Rianalisi ERA5-Land (temperature) ed ERA5 (pioggia) del Copernicus Climate Change Service, via Open-Meteo: una ricostruzione su celle di circa dieci chilometri (25 per la pioggia), non le letture di una stazione | 21 anni | [luglio](/open-data/clima-luglio-temperature-genzano.json) · [pioggia](/open-data/clima-pioggia-annuale-genzano.json) · [30 °C](/open-data/clima-giorni-30-gradi-genzano.json) · [35 °C](/open-data/clima-giorni-molto-caldi-genzano.json) · [mesi](/open-data/clima-anno-temperature-genzano.json) (JSON) |
| **Laboratorio di dati reali: estate 2026** | Temperatura massima, minima e pioggia di ogni giorno dal 1° giugno al 30 settembre 2026 per una cella vicina a Genzano dell'archivio Open-Meteo, che dal 2017 usa il modello IFS del Centro europeo ECMWF (non una rianalisi), con la pioggia per settimana; istantanea per uso didattico | 122 | [CSV](/open-data/laboratorio-genzano-estate-2026.csv) · [JSON](/open-data/laboratorio-genzano-estate-2026.json) · [settimane CSV](/open-data/laboratorio-genzano-estate-2026-settimane.csv) |

> Il dataset **Aree di emergenza** è il riferimento per altri Comuni, enti e applicazioni di terzi: contiene le coordinate GPS, verificate sul campo, dei punti del Piano comunale (aree di attesa della popolazione, aree di ricovero e aree di ammassamento dei soccorritori).

I file sono rigenerati automaticamente a partire dai dati strutturati del sito. Titolo, fonte, licenza e data di aggiornamento di ciascun dataset sono raccolti nel [catalogo dei dataset](/open-data/catalogo.json) (JSON): i file di dati restano semplici elenchi, così chi li riusa non deve cambiare nulla.

### Feed allerta in tempo reale (CAP)

Lo stato di allerta meteo per Genzano di Roma è pubblicato anche come **feed CAP** (*Common Alerting Protocol*), lo standard internazionale **OASIS** per i messaggi di allerta, leggibile dalle macchine e interoperabile:

| Feed | Formato | Contenuto | Indirizzo |
|---|---|---|---|
| **Allerta meteo (CAP 1.2)** | XML | Livello di allerta odierno, pre-allerta per il giorno dopo, avvisi meteo avversi e rischio incendi boschivi, con area geografica e codici | [allerta-cap.xml](/allerta-cap.xml) |
| **Stato allerta (sintetico)** | JSON | Livello, titolo, descrizione e timestamp dell'ultimo controllo | [allerta-stato.json](/allerta-stato/index.json) |

Il feed CAP è generato automaticamente da `data/allerta.json` (a sua volta alimentato dai bollettini ufficiali del Centro Funzionale Regionale del Lazio) e resta stabile finché lo stato di allerta non cambia, così gli strumenti che lo consumano non ricevono allerte duplicate. Lo possono usare aggregatori, app di terzi, bot e altri enti per ripubblicare l'allerta senza dipendere dal nostro sito. **In emergenza il riferimento per il cittadino resta sempre il 112**: il feed è uno strumento tecnico, non un canale di soccorso.

### Statistiche operative del Gruppo (dati provvisori)

> ⚠️ **Dati provvisori.** Queste statistiche sono censite **solo a partire dall'adozione del nuovo sistema gestionale (aprile 2026)**: **non coprono l'intero anno** e non includono i mesi precedenti. Sono **aggregate e anonime** — nessun nome, nessun indirizzo, nessun dato personale. Si aggiornano a ogni nuovo export del gestionale.

{{< statistiche-attivita >}}

#### Mese per mese e giorno per giorno

I grafici di questa sezione sono collegati. Scegli un mese nel primo: il calendario e i grafici di tipologie, ore di inizio e mezzi mostreranno solo quel mese. Nel calendario ogni casella è un giorno: sceglilo per sapere quanti interventi ci sono stati e, quando c'è, leggere l'articolo che li racconta. Ogni grafico ha il pulsante per scaricarne i dati in CSV.

Per non rendere riconoscibile il singolo intervento, il calendario dice solo quanti interventi ci sono stati ogni giorno e quante ore sono durati. Tipologie, ore di inizio e mezzi sono contati mese per mese.

{{< grafico-interattivo dati="open_data_interventi" grafico="mesi" titolo="Interventi mese per mese" nota="Le ore di servizio sommano il tempo di ogni volontario presente." >}}

{{< grafico-interattivo dati="open_data_interventi" grafico="calendario" titolo="Gli interventi giorno per giorno" >}}

#### Interventi per tipologia

{{< grafico-interattivo dati="open_data_interventi" grafico="tipologie" titolo="Interventi per tipologia" nota="Le voci sono quelle del registro: dove manca la tipologia si usa il motivo dell'uscita, per questo alcune voci si somigliano." >}}

#### Ora di inizio degli interventi

{{< grafico-interattivo dati="open_data_interventi" grafico="orari" titolo="Interventi per ora di inizio" >}}

#### Automezzi impiegati

{{< grafico-interattivo dati="open_data_interventi" grafico="mezzi" titolo="Automezzi impiegati (numero di interventi per mezzo)" nota="In un intervento possono uscire più mezzi insieme." >}}

Il periodo coperto e la data di aggiornamento sono indicati nel riquadro in cima alle statistiche e nel campo `periodo` di ogni dataset. I dati sono **generati automaticamente** dall'export del gestionale, che **resta riservato e non viene pubblicato** perché contiene dati personali: il sito ne espone solo i numeri aggregati.

**Scarica i dati grezzi:**

- Statistiche interventi — [CSV](/open-data/statistiche-interventi.csv) · [JSON](/open-data/statistiche-interventi.json)
- Interventi per tipologia — [CSV](/open-data/interventi-per-tipologia.csv) · [JSON](/open-data/interventi-per-tipologia.json)
- Automezzi impiegati (senza targhe) — [CSV](/open-data/automezzi-impiegati.csv) · [JSON](/open-data/automezzi-impiegati.json)
- Statistiche volontari — [CSV](/open-data/statistiche-volontari.csv) · [JSON](/open-data/statistiche-volontari.json)

### In preparazione

Le **statistiche aggregate** (interventi, automezzi, volontari) sono già pubblicate qui sopra in forma provvisoria e si aggiornano a ogni nuovo export del gestionale. Essendo un gruppo di dimensioni contenute, **non** pubblichiamo dataset di dettaglio per ogni singolo evento: i numeri restano sempre aggregati e anonimi.

I dataset su **defibrillatori (DAE)** e **idranti antincendio** saranno pubblicati **solo dopo** la verifica dei dati con gli enti responsabili: ARES 118, che tiene l'anagrafe dei DAE del Lazio, e il Comando provinciale dei Vigili del Fuoco. Intanto la [Cartografia](/cartografia/) mostra i tre idranti indicati dal Piano di Protezione Civile Comunale, con la fonte accanto.

## Licenza

Tutti i dataset pubblicati su questa pagina sono rilasciati sotto **licenza Creative Commons Attribuzione 4.0 Internazionale (CC BY 4.0)**.

È un'eccezione voluta: dal 24 ottobre 2026 il resto del sito è distribuito con licenza CC BY-NC-SA 4.0, che esclude gli usi commerciali ([Note legali](/note-legali/#licenza-dei-contenuti)). I dati restano CC BY 4.0 perché il [Codice dell'amministrazione digitale](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-03-07;82~art1) considera aperti solo i dati che chiunque può riusare, anche per finalità commerciali.

Sei libero di:

- **Condividere** — copiare e ridistribuire il materiale con qualsiasi mezzo e formato
- **Adattare** — remixare, trasformare e basarti su questi dati per qualsiasi scopo, anche commerciale

A condizione che:

- **Attribuisca** la fonte: *"Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma — www.protezionecivilegenzano.it — CC BY 4.0"*
- **Indichi** se hai modificato il materiale
- **Non insinui** che il Gruppo o il Comune approvino il tuo riutilizzo specifico

Testo completo della licenza: <https://creativecommons.org/licenses/by/4.0/deed.it>

## Privacy e anonimizzazione

I dataset sono **anonimi per costruzione**. Non sono pubblicati:

- Nomi e cognomi di persone fisiche assistite o coinvolte negli interventi.
- Indirizzi precisi che permettano di identificare singole abitazioni.
- Targhe veicoli, codici fiscali, dati sanitari.
- Identità di volontari minorenni o di volontari che non abbiano firmato il consenso al trattamento dati.

Eventuali microdati sensibili sono **aggregati** a livello mensile o di macro-area territoriale.

## Frequenza di aggiornamento

| Dataset | Frequenza | Stato |
|---|---|---|
| `aree-emergenza.{csv,json}` | a ogni variazione del Piano comunale | **pubblicato** |
| `numeri-utili-emergenza.{csv,json}` | a ogni variazione | **pubblicato** |
| `codici-colore-allerta.{csv,json}` | a ogni variazione | **pubblicato** |
| `eventi-storici-castelli-romani.{csv,json}` | a ogni nuovo evento documentato | **pubblicato** |
| `statistiche-interventi.{csv,json}` | a ogni export del gestionale | **pubblicato (provvisorio)** |
| `interventi-per-tipologia.{csv,json}` | a ogni export del gestionale | **pubblicato (provvisorio)** |
| `automezzi-impiegati.{csv,json}` | a ogni export del gestionale | **pubblicato (provvisorio)** |
| `statistiche-volontari.{csv,json}` | a ogni export del gestionale | **pubblicato (provvisorio)** |
| `clima-*.json` | ogni mese (il 1°); da febbraio comprende l'anno appena concluso | **pubblicato** |
| `laboratorio-genzano-estate-2026*.{csv,json}` | istantanea dell'estate 2026, non si aggiorna | **pubblicato** |

## Strumenti di consultazione

Per chi vuole consultare i dati senza scaricare i file:

- **CSV**: apribile con qualsiasi foglio elettronico (Excel, LibreOffice Calc, Numbers, Google Sheets) o editor di testo.
- **JSON**: parsabile con qualsiasi linguaggio di programmazione moderno (Python, JavaScript, R, ecc.).
- **Cruscotto e dati in tempo reale**: per i dati di rischio in tempo reale (terremoti, vulcani, radar pioggia, satellite, meteo, allerta, incendi, aria e mare) il sito offre il [cruscotto del territorio](/cruscotto/), che legge le fonti ufficiali e aperte direttamente nel browser.
- **Visualizzazioni personali**: per elaborazioni grafiche dei file CSV/JSON scaricabili da questa pagina, puoi usare strumenti come [Datawrapper](https://www.datawrapper.de/), [Flourish](https://flourish.studio/), [Tableau Public](https://public.tableau.com/) o tool open source.

## Hai bisogno di un dataset specifico?

Se hai un'esigenza particolare (ricerca accademica, articolo giornalistico, comparazione tra Comuni, tesi universitaria), scrivici: <segreteria@protezionecivilegenzano.it>.

## Dati aperti di altri enti

Oltre ai dataset del Gruppo, queste sono le fonti aperte ufficiali utili per inquadrare i dati locali nel contesto regionale e nazionale.

### Soccorso, rischi ed emergenze

- **[Open Data dei Vigili del Fuoco](https://opendata.vigilfuoco.it/)** — statistiche e dataset del Corpo Nazionale sugli interventi di soccorso.
- **[INGV — terremoti](https://terremoti.ingv.it/)** — eventi sismici in tempo reale (servizio FDSN, open data). Alimentano le schede *Terremoti* e *Vulcani* del nostro [cruscotto del territorio](/cruscotto/).
- **[EFFIS — Copernicus](https://forest-fire.emergency.copernicus.eu/)** — incendi boschivi in Europa (focolai da satellite, aree bruciate). Stessa fonte della scheda *Incendi* del [cruscotto](/cruscotto/).
- **[ARPA Lazio — Qualità dell'aria](https://qa.arpalazio.net/)** — mappe ufficiali di previsione di PM10, NO₂, ozono e polveri sahariane per il Lazio. Stessa fonte della scheda *Aria* del [cruscotto](/cruscotto/).

### Catalogo nazionale

Il portale **[dati.gov.it](https://www.dati.gov.it/)** è il catalogo nazionale dei dati aperti della Pubblica Amministrazione: non è un singolo archivio, ma l'**indice** da cui partire per trovare i dataset di ministeri, regioni e comuni. Per la protezione civile sono utili le ricerche per parole chiave come *"protezione civile"*, *"rischio idrogeologico"*, *"aree di emergenza"*, *"frane"* e *"alluvioni"*.

A livello regionale, il riferimento è **[dati.lazio.it](https://dati.lazio.it/)**, il portale open data della Regione Lazio.

### Statistica ufficiale (ISTAT)

L'**[ISTAT](https://www.istat.it/dati/open-data/)** pubblica le statistiche ufficiali in formato aperto (popolazione, famiglie, edifici, censimenti), consultabili anche dal portale **[esploradati.istat.it](https://esploradati.istat.it/)**. Sono la base per la pianificazione di protezione civile sulle **persone fragili**: la popolazione per fascia d'età aiuta a stimare quante persone potrebbero aver bisogno di assistenza in un'evacuazione, e gli edifici per epoca di costruzione aiutano a valutare la vulnerabilità sismica.

#### Genzano di Roma in cifre (fonte ISTAT)

<div class="table-responsive">
<table>
<caption>Dati statistici di base del Comune di Genzano di Roma, fonte ISTAT</caption>
<thead>
<tr><th scope="col">Indicatore</th><th scope="col">Valore</th><th scope="col">Riferimento</th></tr>
</thead>
<tbody>
<tr><td>Popolazione residente</td><td>22.329 abitanti</td><td>ISTAT, 1° gennaio 2026 (<a href="https://www.regione.lazio.it/sites/default/files/documentazione/2026/G12982_25_09-2026-Popolazione%20residente%20al%202026%20Lazio.pdf">tabella della Regione Lazio</a>)</td></tr>
<tr><td>Superficie comunale</td><td>17,9 km²</td><td>ISTAT</td></tr>
<tr><td>Altitudine del centro</td><td>458 m s.l.m.</td><td>ISTAT, Altimetria dei Comuni al 31/12/2021</td></tr>
</tbody>
</table>
</div>

> Per i dati aggiornati e di dettaglio (popolazione per fascia d'età, per sezione di censimento, edifici), consulta il portale [ISTAT](https://esploradati.istat.it/). I numeri qui riportati sono l'ultimo dato consolidato disponibile e servono come riferimento di pianificazione, non come anagrafe in tempo reale.

## Vedi anche

- [Trasparenza](/trasparenza/) — quadro istituzionale e documenti
- [Comunicazioni](/comunicazioni/) — narrativa delle attività in formato giornalistico
- [Area download](/area-download/) — documenti normativi e manuali
- [Privacy](/privacy/) — politica di protezione dati
- [Accessibilità](/accessibilita/) — dichiarazione AGID
- [Metodo editoriale](/metodo-editoriale/) — fonti, verifica e aggiornamento dei contenuti
