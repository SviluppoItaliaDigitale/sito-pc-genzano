# Sito Protezione Civile Genzano di Roma

Sito istituzionale del **Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma**.

- **Produzione**: https://www.protezionecivilegenzano.it/
- **Preview GitHub Pages**: https://sviluppoitaliadigitale.github.io/sito-pc-genzano/ (copia alleggerita: video, audio, presentazioni e i PDF più pesanti si aprono dal sito di produzione)
- **Tecnologia**: [Hugo](https://gohugo.io/) (static site generator) + [Bootstrap Italia](https://italia.github.io/bootstrap-italia/) 2.x
- **Conformità**: AGID / Designers Italia, WCAG 2.2 AA
- **Deploy**: automatico a ogni push su `main` (GitHub Actions → Aruba via FTPS, FTP cifrato, + GitHub Pages)

---

## Guida ai file di documentazione (`.md`)

Questo repository contiene diversi file Markdown con ruoli diversi. Non vanno eliminati: ognuno ha una funzione operativa o di governance.

### File in root

| File | A cosa serve | Quando aprirlo |
|---|---|---|
| [`README.md`](README.md) | Panoramica del progetto, guida ai file, comandi principali. | Primo file da leggere. |
| [`MANUALE-SITO.md`](MANUALE-SITO.md) | **Indice del manuale operativo** (v3.0). Da maggio 2026 il manuale è split per Parti nella cartella [`manuale/`](manuale/) (1 file = 1 Parte). Questo file resta come indice/redirect. | Per orientarti fra le Parti. La singola Parte è poi in `manuale/parte-NN-*.md`. |
| [`manuale/`](manuale/) | **Manuale operativo split** (1 file per Parte): procedura articoli, regole AGID, immagini fascia blu, social, comunicati stampa, configurazione dell'ambiente di sviluppo, coach giochi + TTS, lettura accessibile. | Quando devi scrivere un articolo, gestire emergenza, configurare workflow ecc. Apri il file della Parte specifica. |
| [`MANUALE-MOBILE.md`](MANUALE-MOBILE.md) | **Workflow mobile-first** — guida per pubblicare articoli, modificare il sito, attivare emergenza, pubblicare sui social dal telefono, con GitHub web mobile. Niente PC. | Quando gestisci il sito dal telefono. |
| [`PIANO-EDITORIALE.md`](PIANO-EDITORIALE.md) | Fonti ufficiali da monitorare (DPC, INGV, ISPRA, Regione Lazio, ASL, Parco Castelli), calendario redazionale mensile e biblioteca di 250+ titoli evergreen. Obiettivo: tendere a un articolo al giorno (300-365/anno), minimo sostenibile 3-4 a settimana. | Quando devi proporre nuovi contenuti o cerchi ispirazione sulle fonti. |
| [`CLAUDE.md`](CLAUDE.md) | Istruzioni operative per l'assistente di redazione — mandato, priorità, regole di qualità e sicurezza. Importa automaticamente le 11 regole in `.claude/rules/`. Include la tabella dei **16 agent custom `pc-*`** e la politica delle skill invocate col tool `Skill`. | Lettura automatica a ogni sessione di lavoro. Va aggiornato solo se cambia la governance. |
| [`AGENTS.md`](AGENTS.md) | Le stesse regole di `CLAUDE.md` in una variante per assistenti che lavorano direttamente sul repository via GitHub Connector. Stessi vincoli, stesso linguaggio, stessa governance. | Solo se usi un assistente diverso da quello abituale. |

### File in `.claude/rules/` (governance di dettaglio)

Questi 8 file sono importati automaticamente da `CLAUDE.md` e definiscono le regole operative per dominio. Non vanno eliminati.

| File | Dominio |
|---|---|
| [`01-governance-pa.md`](.claude/rules/01-governance-pa.md) | Riferimenti AGID, priorità, divieti assoluti. |
| [`02-content-design-pa.md`](.claude/rules/02-content-design-pa.md) | Scrittura PA, frontmatter articoli, fascia blu immagini, 13 categorie badge, regola foto utente (banner cover col titolo, foto nel corpo). |
| [`03-accessibility.md`](.claude/rules/03-accessibility.md) | Checklist WCAG 2.2 AA: HTML semantico, focus, alt text, contrasto, toolbar a11y, TTS, social media accessibility. |
| [`04-hugo-architecture.md`](.claude/rules/04-hugo-architecture.md) | Mappa generale: struttura del progetto, regole Hugo fondamentali, homepage dual-mode, articoli, comandi, divieti. Punta ai 3 file di dettaglio sotto. |
| [`04a-hugo-shortcode-partial.md`](.claude/rules/04a-hugo-shortcode-partial.md) | Shortcode (`foto`, `pittogramma`, `cosa-non-fare`, `chi-chiamare`, `pagina-emergenza-lite`), render hook tabelle/link, partial (article-cover, leggi-ad-alta-voce, articolo-navigazione, articoli-correlati, share buttons, modal SOS-112, striscia pittogrammi, FAQ accordion, **structured-data JSON-LD, meta-social Open Graph**), **assistente guidato `/assistente/`**. |
| [`04b-hugo-template-css.md`](.claude/rules/04b-hugo-template-css.md) | Menu di navigazione mega-menu, TOC, pagine legali con `dataUltimaRevisione`, regole stampa, tipografia `.article-body` v7.2, toolbar di accessibilità, sistema bozze social automatiche, pagina 404 istituzionale. |
| [`04c-hugo-static-cartelle.md`](.claude/rules/04c-hugo-static-cartelle.md) | Cartelle `static/` canoniche (manuali, allegati, comunicati, cartelli, immagini, pittogrammi), cartella `riferimenti-interni/` non deployata. |
| [`05-github-aruba-deploy.md`](.claude/rules/05-github-aruba-deploy.md) | Deploy CI/CD su Aruba e GitHub Pages, rollback, header HTTP, workflow scarica-foto-automatica, divieti. |
| [`06-protezione-civile-scientifica.md`](.claude/rules/06-protezione-civile-scientifica.md) | Codici colore allerte, rischi territoriali, numeri emergenza (NUE 112), comunicazione del rischio, gerarchia fonti. |
| [`07-proattivita-coerenza.md`](.claude/rules/07-proattivita-coerenza.md) | Verifica proattiva di pattern simili dopo ogni fix: completare il fix sul tutto, non solo dove richiesto. |
| [`08-claude-code-setup.md`](.claude/rules/08-claude-code-setup.md) | Setup dell'ambiente di sviluppo: sandbox `.claude/settings.local.json` per sblocco domini foto (7 fonti: Wikipedia, NASA, USGS, NOAA + Pexels, Pixabay, Unsplash). |

### Storie e Racconti per le scuole (`/formazione/storie-e-racconti/`)

**18 storie di qualità letteraria** per bambini 3-11 anni, distribuite per fascia d'età:

- **3-5 anni** (6 fiabe brevi, mascotte Tina la Tartaruga): autoprotezione di base con linguaggio semplice
- **6-8 anni** (6 racconti, protagonista Flavio, attimo decisivo ispirato a campagna DPC *Attimo Decisivo*)
- **9-11 anni** (6 racconti più letterari su memoria, ricostruzione, volontariato tecnico, lessico PC)

Ogni storia ha:
- **Box "Cosa abbiamo imparato"** con 2-3 consigli pratici
- **"Per parlarne insieme"** (domande di comprensione)
- **"Per il/la docente — valore pedagogico"**: obiettivi di apprendimento, discipline coinvolte, competenze chiave europee, attività in classe, riferimenti curricolari (Indicazioni Nazionali 2012, L. 92/2019, D.Lgs. 1/2018, campagne DPC *Io non rischio* / *Attimo Decisivo*)
- **Bottone "🔊 Ascolta la storia"** che legge la fiaba ad alta voce in italiano via Web Speech API (browser-native, gratis, niente file MP3). Fondamentale per bambini che non leggono ancora bene, anziani che leggono con un nipote, persone con dislessia.

Le storie sono usabili come materiale didattico per l'educazione civica nelle scuole; il Gruppo apprezza la citazione nelle programmazioni.

### Coach didattico nei giochi (`/giochi/`)

Tutti i giochi della sezione **Giochi della Sicurezza** hanno un sistema di onboarding e teoria di rinforzo:

- **Bottone "💡 Consigli per giocare"** sotto il titolo: apre un dialog con la regola del gioco, "Come si gioca" e link alle pagine teoria del sito (rischi-prevenzione, numeri-utili, pittogrammi, ecc.).
- **Bottone "🔊 Ascolta i consigli"** dentro il dialog (Web Speech API).
- **Suggerimento contestuale su errore**: quando un bambino sbaglia, appare un riquadro con un suggerimento mirato e un link "Scopri perché →" alla teoria pertinente.

Pattern ispirato a campagna DPC "Io non rischio" e linee guida AGID per accessibilità cognitiva. Riduce l'abbandono dei bambini che giocano senza nozioni di base.

### Kit Calamità per categorie vulnerabili (`/formazione/kit-calamita/`)

Iniziativa autonoma del Gruppo (maggio 2026): **12 kit operativi A4 stampabili** per assistere persone particolarmente vulnerabili durante una calamità.

Hub centrale: `/formazione/kit-calamita/` — cruscotto cruscotto-style: il visitatore sceglie la propria situazione ("Sono...") e arriva in 1 click al kit giusto.

**12 kit pubblicati**:

| Kit | Standard adottati |
|---|---|
| 👧 Bambini 3-14 anni | Primo soccorso psicologico NCTSN/NCPTSD (2006) e OMS (2011) + IASC MHPSS + Sphere 2018 |
| 👶 Neonati 0-3 anni | IFE Core Group v3.0 + WHO Code latte materno + Sphere |
| 👴 Anziani in casa | HelpAge International + WHO mhGAP + SIGG/AIP |
| 🤝 Caregiver familiari | L. 205/2017 + Carta Eurocarers 2014 + WHO Self-care 2022 |
| 🏥 Strutture sanitarie / RSA | Min. Salute + AGENAS + WHO Hospital Safety Index |
| ♿ Disabilità adulti | CRPD ONU art. 11 + L. 18/2009 + WHO Disability 2013 |
| 🩺 Terapie salvavita | WHO Health Cluster + Sphere § Essential health + ARERA 258/2015/R/com (TIMOE) |
| 🤰 Gravidanza e neomamme | MISP IAWG 2018 + WHO Pregnancy + UNFPA + Sphere |
| 🏚️ Senza fissa dimora | FEANTSA ETHOS + FIO.PSD + Min. Lavoro 2015 + Housing First |
| 🌐 Italiano L2 / stranieri | UNHCR CwC 2020 + IOM CCCM + Sphere § Communication |
| 🐕 Animali domestici | D.Lgs. 1/2018 art. 12 + L. 281/1991 + WSAVA |
| 🟢 Volontari PC (auto-cura) | IFRC Caring 2015 + NCTSN STS + WHO mhGAP + ProQOL-5 |

Ogni kit ha guida operatori + carte d'identità di emergenza compilabili + checklist evacuazione, tutto in formato A4 con font **eco-print URW Gothic L** (~30% inchiostro in meno di Arial). I giochi (cruciverba, sudoku) hanno la **soluzione capovolta** in fondo alla scheda (paradigma enigmistico).

Materiali **rilasciati gratuitamente**, liberi e riutilizzabili da altri Comuni/Gruppi PC. La citazione del nostro Gruppo è gradita ma non obbligatoria.

Specifiche complete in [`manuale/parte-20-kit-calamita-categorie-vulnerabili.md`](manuale/parte-20-kit-calamita-categorie-vulnerabili.md).

### Kit per le organizzazioni (`/kit-organizzazioni/`)

Famiglia di schede di preparazione all'emergenza (giugno 2026) rivolte all'**organizzazione-come-entità**, parallela ai Kit Calamità (che sono rivolti alle *persone*). Sul modello *Ready Business* (FEMA) e *Prepare* (UK), adattate ai Castelli Romani. Colma il punto "toolkit per organizzazioni" emerso da un audit esterno del sito.

Hub `/kit-organizzazioni/` (auto-elenca le schede) + 4 schede AGID a struttura uniforme PRIMA/DURANTE/DOPO + `{{< cosa-non-fare >}}` + `{{< chi-chiamare >}}`:

| Scheda | Target |
|---|---|
| Attività commerciali | negozi, bar, ristoranti: clienti+dipendenti, vie di fuga, kit, 4 scenari |
| Condominio | amministratore+residenti: punto di raccolta, fragili ai piani, gas/ascensori |
| Associazioni e sedi | referenti+volontari: piano interno, registro presenze, fragili |
| Organizzatori di eventi | sicurezza dell'organizzatore + **gate Circolare DPC 6/8/2018** (nessuna viabilità al volontariato) |

Voce di menu **"Kit per le organizzazioni"** sotto *Per il Cittadino* (`hugo.toml` + `site-chrome.js`), presente in mappa-sito e assistente virtuale.

### Allerta meteo: cosa significa a Genzano (`/allerte-meteo/cosa-significa-a-genzano/`)

Pagina (giugno 2026) che traduce ogni colore di allerta sul territorio reale: per ciascun livello (verde/giallo/arancione/rosso) una tabella con **cosa significa a Genzano**, **zone più delicate**, **cosa fai tu**, **cosa fa il Comune con il Gruppo**. Fonti dal sito (Zona di allerta F — Bacini Costieri Sud, morfologia cratere/lago di Nemi, `codici_colore.yaml`, logica COC); le aree puntuali rimandano a IdroGEO/ISPRA e PAI (NO INVENZIONI). Cross-link da `/allerte-meteo/` e `/cosa-succede-quando-scatta-allerta/`.

### Guard anti-dato-stantio sullo stato allerta

Lo shortcode `allerta-stato-attuale` (in `/allerte-meteo/` e `/cruscotto/`) mostra un avviso neutro se `ultimo_controllo` della fonte supera **12 ore**, invece di lasciar credere fresco uno stato (anche verde) potenzialmente fermo. Doppio livello: controllo a build-time (Hugo) + mini-script client-side che rivaluta sull'orologio del visitatore (HTML congelato a deploy bloccato).

### Feed RSS pubblici (`/feed-rss/`)

Hugo genera **39 feed RSS** automaticamente, uno per sezione del sito (homepage, comunicazioni, allerte, rischi, formazione, glossario, standard ISO, ecc.). Tutti i feed sono live su Aruba (`https://www.protezionecivilegenzano.it/<sezione>/index.xml`) e auto-discoverable via `<link rel="alternate" type="application/rss+xml">` nell'`<head>` di ogni pagina.

A maggio 2026 è stata pubblicata una **pagina divulgativa** [`/feed-rss/`](content/feed-rss/_index.md) per cittadini e maintainer di altri Gruppi PC con: spiegazione di cosa sono i feed, 3 modi per iscriversi (aggregatori web, programmi desktop/mobile, browser), elenco dei 14 feed più utili, nota privacy (zero registrazione, zero cookie, zero dati personali). Voce **"Feed RSS"** nel **footer** del sito + nella **mappa-sito** + nell'**assistente virtuale** sotto "Servizi e documenti".

Standard tecnico: RSS 2.0 generato da Hugo, content-type `application/xml`. Nessuna configurazione manuale richiesta — Hugo li mantiene aggiornati a ogni build.

### Standard ISO per la Protezione Civile (`/standard-iso/`)

Hub permanente di consultazione (8 maggio 2026) con **30 schede brevi** sugli standard internazionali ISO rilevanti per la PC, organizzate per famiglia: **ISO/TC 292** emergency management (16 standard), **ISO 31000** risk management family (3), **ISO 14090** adattamento climatico (3), **ISO 7010** segnaletica (3), settori connessi (5: città resilienti, acqua, antincendio, sicurezza lavoro, GIS).

Ogni scheda spiega cosa è la norma, a chi serve, come si collega alla prassi italiana (D.Lgs. 1/2018, AGID, DPC, normativa di settore).

**Vincolo copyright**: gli ISO sono norme a pagamento, le schede contengono solo titolo, ambito e contestualizzazione italiana — mai testo della norma. Per il dettaglio si rinvia a [iso.org](https://www.iso.org/) e al [catalogo UNI](https://store.uni.com/).

Accompagnano l'hub **10 news divulgative** calendarizzate dal 12 maggio al 12 giugno 2026 sui 10 ISO più utili al cittadino: 22324 (codici colore allerta), 22322 (public warning + IT-alert), 22329 (social in emergenza), 22361 (gestione crisi), 22398 (esercitazioni), 22395 (persone vulnerabili), 31000 (gestione rischio), 22327 (allerta frane), 7010 (segnaletica), 14090 (adattamento clima).

### Aggiornamenti contenuti didattici e prevenzione (maggio 2026)

Sessione di consolidamento del 6 maggio 2026 con esiti strutturali sul sito.

**Nuove pagine di prevenzione**:

- [`content/rischi-prevenzione/scuole-genzano-rischi-locali.md`](content/rischi-prevenzione/scuole-genzano-rischi-locali.md) — pagina di raccordo tra scuola, famiglie, rischi locali e materiali didattici. Non contiene dati inventati su singoli istituti: rimanda ai piani interni e al Piano Comunale.
- [`content/rischi-prevenzione/rischi-in-parole-semplici.md`](content/rischi-prevenzione/rischi-in-parole-semplici.md) — versione semplificata dei rischi principali per bambini, BES, persone con disabilità cognitive e parlanti italiano L2.
- [`content/rischi-prevenzione/kit-emergenza-economico-progressivo.md`](content/rischi-prevenzione/kit-emergenza-economico-progressivo.md) — guida per costruire il kit poco alla volta, senza marchi, negozi o prodotti sponsorizzati.

**Schede didattiche aggiornate** (`static/formazione/kit-calamita-bambini/`): lavaggio completo delle mani (rinominato dal vecchio "5 passi"), unisci i puntini casco PC, mandala del sole.

**Regole editoriali consolidate**:

- Nei contenuti istituzionali non si indicano marchi commerciali, negozi o prodotti sponsorizzati.
- Le pagine rivolte alle scuole non inventano dati su istituti, indirizzi, referenti o procedure interne: rimandano sempre al piano del singolo istituto e alle fonti ufficiali.
- La mappa manuale del sito si aggiorna quando si pubblicano nuove pagine informative importanti. Il `sitemap.xml` tecnico resta generato da Hugo.

**Drift documentale corretto**: `14° COI` allineato in tutti i file, bandiera SPQR errata rimossa dall'articolo Reggio Emilia 1996, caption ShakeMap INGV corrette in 5 articoli storici, duplicato editoriale Amatrice 2016 risolto. Asset -2.85 MB ottimizzati.

Specifiche complete in [`manuale/parte-21-aggiornamenti-contenuti-didattici-prevenzione.md`](manuale/parte-21-aggiornamenti-contenuti-didattici-prevenzione.md).

### Iniziative roadmap (maggio 2026)

Blocco di 13 iniziative dalla roadmap di evoluzione del sito (libreria prompt in `riferimenti-interni/PROMPT-ROADMAP-PC-GENZANO.md`):

- **#24 Ricerca Pagefind** — ricerca full-text con modal `Ctrl+K`; indice `static/pagefind/` rigenerato da `scripts/genera-indice-ricerca.sh`.
- **#21 Glossario interattivo** — filtri alfabetici + ricerca live sulla pagina `/glossario/`.
- **#25 Stato del sistema** — pagina `/stato-sistema/`, cruscotto di trasparenza tecnica con semaforo, alimentato da `aggiorna-stato-sistema.yml`.
- **#22 Podcast** — `/podcast/` con episodi MP3 + feed RSS iTunes; la vecchia pagina TTS si è spostata su `/articoli-da-ascoltare/`.
- **#8 Storia del territorio** — timeline `/storia/` dei Castelli Romani, voci con fonte istituzionale (`data/eventi_storici.yaml`).
- **#5 Assistente vocale** — input vocale (`SpeechRecognition`) nell'`/assistente/`.
- **#4 Modalità Lanterna** — `/lanterna/`, pagina standalone ultra-leggera (torcia, bussola, Wake Lock, 112 sticky).
- **#10 Contenuti LIS** — `/lis/` + badge "Disponibile in LIS" su pagine con `lis_video:` nel frontmatter (`data/lis.yaml`).
- **#2 Notifiche allerta browser** — opt-in su `/allerte-meteo/`, polling dell'endpoint JSON `/allerta-stato/`, senza Service Worker.
- **#7 Quiz "Quanto sei preparato?"** — `/quiz-preparazione/`, quiz adattivo con badge PNG e stampa.
- **#11 Hub "Arena PC Genzano"** — `/giochi/` ridisegnato come launcher (skin Arena/Classica, badge progressi, "continua").
- **#6 QR articoli** + **Open Data** reinserita (`/open-data/`).
- Più: agent `pc-site-auditor`, workflow `backup-documenti-aruba.yml`, fix pipeline Telegram allerta.

### Materiali pronti (`/risorse-pronte/`) — pipeline dei materiali multimediali (maggio 2026)

Hub pubblico in `/risorse-pronte/` che raccoglie podcast, infografiche e presentazioni divisi per tema (allerta meteo, kit emergenza, rischio sismico, idrogeologico, incendio). Tutti i materiali sono pubblicati con licenza **CC BY-NC-SA 4.0**, liberamente scaricabili e condivisibili per scuola, formazione e divulgazione.

I materiali sono prodotti a partire dalle fonti istituzionali del sito (DPC, INGV, ISPRA, CFR Lazio, standard ISO). Workflow:

1. `scripts/prepara-pacchetto-materiali.py` → genera pacchetti pronti in `~/Scrivania/materiali-pacchetti/<tema>/` con fonti aggregate + prompt copia-incolla.
2. Si caricano le fonti nello strumento di produzione e si generano podcast/infografica/presentazione (~30 min/tema).
3. L'utente trascina i file scaricati in `~/Scrivania/materiali-output/<tema>/` con qualunque nome.
4. `scripts/pubblica-materiali-multimediali.py <tema>` → classifica per estensione, rinomina canonicamente, copia in `static/podcast/episodi/`, `static/infografiche/`, `static/presentazioni/`, aggiunge voci a `data/risorse_pronte.yaml`, crea `content/podcast/<slug>.md` per il feed RSS iTunes.
5. Cross-link automatico: il partial `materiali-correlati.html` mostra "Materiali pronti su questo tema" in fondo alle pagine rischio/sezione tematica corrispondente.

Architettura di dettaglio nella tabella "Architettura — riferimenti rapidi" di [`CLAUDE.md`](CLAUDE.md) e nelle rules `.claude/rules/04a` / `04b`. Riepilogo operativo in [`manuale/parte-29-iniziative-roadmap.md`](manuale/parte-29-iniziative-roadmap.md).

### Conoscere la Protezione Civile (`/conoscere/`) — livello dottrinale (maggio 2026)

Sezione che spiega la protezione civile **come materia** (non come servizio operativo): è un livello additivo, complementare alle pagine operative (`/cosa-fare-adesso/`, `/rischi-prevenzione/`, `/allerte-meteo/`). Voce di menu di primo livello "Conoscere la Protezione Civile" (in `hugo.toml` + `static/app-shared/site-chrome.js`).

- `/conoscere/` — landing della sezione.
- `/conoscere/servizio-nazionale/` — componenti, strutture operative, ruolo del Sindaco (D.Lgs. 1/2018 artt. 4, 12, 13).
- `/conoscere/le-quattro-fasi/` — previsione, prevenzione, soccorso, superamento + modello del rischio R = P×V×E (art. 2); una pagina per ciascuna fase.
- `/conoscere/telecomunicazioni-emergenza/` — reti radio, radioamatori, IT-alert + `rete-zamberletti`.
- `/conoscere/rischio-vulcanico-colli-albani/` — il Vulcano Laziale spiegato (fonti INGV + DPC); pagina "materia" affiancata alla pagina operativa `/rischi-prevenzione/rischio-vulcanico/`.

Ogni fatto normativo è verificato su Normattiva; ogni pagina ha un disclaimer divulgativo e rimanda alle pagine operative. Scopribile anche dall'**assistente virtuale** (`/assistente/`, ramo "Conoscere la Protezione Civile") e dalla mappa del sito.

### Dossier interattivi (`/dossier/`) — racconti visivi scrollytelling (giugno 2026)

Racconti visivi immersivi: storie che si leggono scorrendo, con immagini a tutto schermo, dati che si animano, slider di confronto e mappe da esplorare con un tocco. Qualità da rivista digitale ma **interamente web-native, accessibile (WCAG 2.2 AA) e auto-ospitata** — niente Adobe, niente flipbook di terzi, niente cookie.

È un **"motore" riusabile**: sezione Hugo `dossier` + layout `single`/`list` + 9 shortcode `dossier-*` (`dossier-hero`, `dossier-scena`, `dossier-dati`/`dossier-dato`, `dossier-confronto`, `dossier-hotspot`/`dossier-punto`, `dossier-chiusura`, `dossier-fonti`) + `static/css/dossier.css` + `static/js/dossier.js`. **Ogni nuovo dossier è un singolo file** in `content/dossier/<slug>.md`. Voce di menu sotto **Risorse** (`hugo.toml` + `site-chrome.js`), box in homepage con il dossier più recente. Tutte le animazioni rispettano `prefers-reduced-motion` e il toggle "Pausa animazioni" del toolbar. Immagini solo con licenza chiara (NASA PD, Copernicus/ESA CC BY) e credito onesto.

Pilota: **"La Terra vista dallo spazio"** — i satelliti che osservano la Terra al servizio della protezione civile (Copernicus, EFFIS, Copernicus EMS, CAMS, i Castelli Romani dall'orbita, la costellazione italiana IRIDE). Guida operativa in `manuale/parte-39-dossier-interattivi.md`.

### Manuale di Protezione Civile (`/manuale/`) — opera a impianto accademico (giugno 2026)

Opera di riferimento sulla protezione civile, **online (lettore accessibile) + PDF impaginato** generati dalla stessa fonte Markdown. Voce di menu sotto **Risorse**. Copre tutte e 14 le Parti del piano dell'opera; al lancio (giugno 2026) include la **Parte I (Fondamenti)** e l'intero **Commentario del Codice della protezione civile (d.lgs. 1/2018), articolo per articolo, artt. 1–50** (testo vigente da Normattiva + spiegazione), più le Parti tematiche (scienza del rischio, modello d'intervento e **Metodo Augustus**, ciclo del rischio, catalogo rischi, pianificazione, logistica/continuità, post-evento, fattore umano, dimensione internazionale, diritto/etica, territorio/Vulcano Laziale). Regola cogente: **NO INVENZIONI** — ogni affermazione su fonte primaria verificata.

- **Motore**: sezione Hugo `manuale` + layout `manuale/{list,single,stampa}.html` + partial `manuale-toc.html` + shortcode infobox **`{{< box >}}`** (def/chiave/esempio/norma/attenzione/approfondimento) + CSS `manuale.css` (reader) e `manuale-print.css` (PDF). **Ogni nuovo capitolo è un file** in `content/manuale/<NN-slug>.md` (ordine per `weight`, raggruppato per `parte`).
- **PDF**: `scripts/genera-manuale-pdf.py` (WeasyPrint + paged.js vendorizzato in `static/vendor/pagedjs/`), rigenerato in automatico dal workflow `genera-manuale-pdf.yml` a ogni push su `content/manuale/**`.
- **Opera viva**: regola di sincronizzazione obbligatoria in `CLAUDE.md` § "Manuale di Protezione Civile — opera viva". Testi normativi autentici cachati (non deployati) in `riferimenti-interni/commentario-testi-unici/`. Coesiste con `/conoscere/` (livello divulgativo).

### Notifiche automatiche dei fallimenti CI (`notifica-ci-fallita.yml`) — watchdog (giugno 2026)

Quando un workflow critico (allerta meteo, deploy, smoke-test, pubblicazione programmata) fallisce su `main`, un watchdog apre/aggiorna un'**issue GitHub** assegnata al proprietario → notifica **via email** (mai Telegram: il canale è quello pubblico dei cittadini). Nasce dopo che i fallimenti dell'allerta meteo (apt 404 su poppler) erano stati scoperti solo per caso accedendo a GitHub.

### Comunicazione di emergenza accessibile e interoperabile (giugno 2026)

Quattro novità per raggiungere chi ha bisogni comunicativi/linguistici in emergenza e per rendere l'allerta leggibile dalle macchine. Guida completa in [`manuale/parte-40-comunicazione-emergenza-accessibile.md`](manuale/parte-40-comunicazione-emergenza-accessibile.md).

- **Feed CAP 1.2** (`/allerta-cap.xml`) — lo stato di allerta meteo in **Common Alerting Protocol** (standard OASIS), leggibile da app/aggregatori/bot. Output format Hugo da `data/allerta.json`, un `<info>` per pericolo (oggi/domani/avviso meteo/incendi AIB Zona 9), `identifier` byte-stabile per non generare allerte spurie a ogni rigenerazione oraria. Privacy-first, self-hosted.
- **Tabelle di comunicazione CAA** (`/tabelle-comunicazione/`) — board di pittogrammi ARASAAC + parola che chi **non riesce a parlare** in emergenza (afasia, disabilità cognitive, non parlanti italiano, bambini, anziani) può **indicare**. Shortcode `caa-tabella`/`caa-voce`, stampabili A4, visibili anche con "Nascondi immagini" (sono contenuto). Voce di menu sotto "Accessibilità e Supporti".
- **Piano familiare offline** (`/piano-familiare/`) — pulsante "Salva piano offline (HTML)": scarica un file HTML solo-testo autoconsistente, apribile **senza connessione** (blackout/rete satura). Generato sul dispositivo via Blob, nessun dato inviato al sito.
- **Facile da leggere multilingua** (`/facile-da-leggere/`) — la pagina in linguaggio chiaro ora ha le versioni **inglese, esperanto, rumeno, arabo** (selettore lingua interno con `hreflang`).

A queste si aggiunge la **news-sitemap Google News** (`/news-sitemap.xml`, articoli delle ultime 48h, dichiarata in `robots.txt`) per l'indicizzazione rapida delle notizie, e le **strisce homepage** stagionale "Consigli sul caldo" (giugno–settembre) e campagna Regione Lazio "Non c'è Protezione Civile senza di te" (`partials/banner-caldo.html` / `banner-volontariato.html`).

### File in `archetypes/` (template Hugo)

| File | A cosa serve |
|---|---|
| [`archetypes/comunicazioni.md`](archetypes/comunicazioni.md) | Template frontmatter per nuovi articoli (`hugo new comunicazioni/AAAA-MM-GG-titolo.md`). |
| [`archetypes/default.md`](archetypes/default.md) | Template minimale per pagine generiche. |

### File in `content/` (contenuti pubblicati)

- `content/comunicazioni/*.md` — articoli e news. Uno per file, frontmatter + corpo Markdown.
- `content/<sezione>/_index.md` — pagine statiche (una per sezione del sito).

---

## Struttura del progetto

```
sito-pc-genzano/
├── README.md                   ← sei qui
├── MANUALE-SITO.md             ← indice del manuale (v3.0) — split in manuale/
├── manuale/                    ← file Parte (split da maggio 2026, 1 file = 1 Parte)
│   ├── README.md               ← indice navigabile
│   └── parte-NN-*.md           ← 1 file per Parte (redazione articoli, AGID,
│                                 immagini, social, comunicati, deploy, ecc.)
├── MANUALE-MOBILE.md           ← workflow mobile-first (app + GitHub web)
├── PIANO-EDITORIALE.md         ← fonti e calendario redazionale
├── CLAUDE.md                   ← istruzioni di governance (importa .claude/rules/)
├── hugo.toml                   ← configurazione Hugo
│
├── .claude/rules/              ← 11 regole di governance (01-08, 04 split a/b/c)
├── .github/workflows/          ← 17 workflow CI/CD e controlli periodici
├── .manuale/sources-hashes.json ← stato hash fonti AGID (gestito dal workflow)
│
├── archetypes/                 ← template per nuovi contenuti
│   ├── comunicazioni.md        ← frontmatter articoli completo
│   └── default.md              ← template minimale pagine
│
├── content/                    ← contenuti del sito (Markdown + frontmatter)
│   ├── comunicazioni/          ← articoli/news (uno per file)
│   └── <altre-sezioni>/        ← pagine statiche (chi-siamo, contatti, faq,
│                                  rischi-prevenzione, cosa-fare-adesso,
│                                  formazione, area-download, allerte-meteo,
│                                  diventa-volontario, accessibilita, ecc.)
│
├── data/                       ← file dati (JSON/YAML) per contenuti dinamici
│   ├── emergenza.json          ← modalità emergenza on/off
│   ├── allerta.json            ← livello allerta meteo
│   ├── risk_cards.yaml         ← 9 card rischi
│   ├── numeri_utili.yaml       ← numeri emergenza
│   ├── quick_links.yaml        ← CTA homepage
│   ├── social_links.yaml       ← link social
│   ├── codici_colore.yaml      ← descrizioni codici allerta
│   ├── glossario.yaml          ← voci glossario inline (sigle PC)
│   ├── aree_emergenza.yaml     ← 16 punti del Piano Emergenza (verified)
│   ├── idranti.yaml            ← idranti antincendio territorio (template)
│   └── dae.yaml                ← DAE territorio (template, registro IRC)
│
├── scripts/                    ← script Python/bash di automazione
│   ├── genera-cover.py             ← cover tipografica con titolo (gradiente blu)
│   ├── auto-cover-mancanti.py      ← genera cover per articoli con image:""
│   ├── applica-fascia-foto.{py,sh} ← applica fascia blu istituzionale a foto
│   ├── audit-grammatica-italiana.py ← audit testuale italiano (40 sez. workflow)
│   ├── fix-grammatica-italiana.py  ← fix automatici sicuri (apostrofi, accenti)
│   ├── genera-social.{py,sh}       ← bozze X/FB/IG/Telegram (vedi GEMINI_API_KEY)
│   ├── genera-immagini-social.py   ← immagini Instagram (post + carosello + story)
│   ├── foto-da-wikipedia.sh        ← download foto da Wikipedia + fascia blu
│   ├── foto-da-nasa.sh             ← idem da NASA Image Library
│   ├── foto-da-usgs.sh             ← idem da USGS (ShakeMap eventid)
│   ├── foto-da-noaa.sh             ← idem da NOAA (URL diretto)
│   ├── aggiorna-frontmatter-foto.py ← popola image:/credit:/source_url:
│   ├── scarica-pittogrammi.sh      ← libreria pittogrammi ISO 7010+ARASAAC
│   ├── smoke-test-live.sh          ← smoke test post-deploy (chiamato da CI)
│   ├── hash-fonte-agid.py          ← hashing testuale fonti AGID per drift detection
│   └── export-contesto-progetto.sh       ← genera CONTESTO-PROGETTO.md per altri strumenti
│
├── static/                     ← asset statici (deployati al pubblico)
│   ├── images/                 ← copertine articoli + foto evento
│   ├── manuali/                ← PDF, manuali tecnici, loghi e locandine ufficiali
│   │   ├── loghi/              ← stemmi/loghi del Gruppo per personalizzazioni
│   │   └── locandine/          ← locandine ufficiali (es. Diventa Volontario)
│   ├── pittogrammi/            ← pittogrammi ISO 7010 + ARASAAC
│   ├── cartelli/               ← segnaletica aree di emergenza
│   ├── giochi/, quizpc/, formazionepc/, abili-a-proteggere/, giochi-bambini/
│   │                              ← micro-siti HTML autonomi educativi/didattici
│   ├── allegati/               ← PDF allegati specifici di articoli
│   ├── comunicati/             ← comunicati stampa firmati
│   ├── formazione/             ← schede stampabili, kit didattici
│   ├── .htaccess               ← redirect 301/410 + header sicurezza Aruba
│   └── robots.txt              ← regole indicizzazione (sincronizzato col tema)
│
├── social-bozze/               ← bozze testuali per i social (NON deployata)
│   └── <slug>/                 ← per ogni articolo: x.txt, facebook.txt,
│                                  instagram.txt, telegram.txt + README
│
├── riferimenti-interni/        ← documentazione di lavoro (NON deployata,
│                                  visibile solo nel repo: norme copyrighted,
│                                  draft consultazioni, materiale interno)
│
└── themes/flavour-pcgenzano/   ← tema custom (Bootstrap Italia 2.x)
    ├── layouts/                ← template Hugo
    │   ├── _default/           ← baseof, list, single, 404, _markup hooks
    │   ├── partials/           ← navbar, footer, banner, sos-112, share, ecc.
    │   ├── shortcodes/         ← {{< foto >}}, {{< pittogramma >}},
    │   │                          {{< cosa-non-fare >}}, {{< chi-chiamare >}},
    │   │                          {{< pagina-emergenza-lite >}}
    │   ├── comunicazioni/      ← list.html (archivio + filtri + accordion anni)
    │   ├── assistente/         ← albero decisionale autoprotezione
    │   └── pittogrammi/        ← catalogo pubblico libreria
    └── static/                 ← asset deployati col tema
        ├── css/custom.css      ← override CSS + @media print + tipografia v7.2
        ├── css/a11y-toolbar.css ← FAB strumenti accessibilità
        ├── js/                 ← share.js, a11y-toolbar.js, ecc.
        ├── .htaccess           ← regole Apache (replicato in static/ root)
        └── robots.txt          ← (sincronizzato con static/robots.txt)
```

---

## Comandi principali

### Dev server e build

```bash
hugo server              # solo contenuti pubblicati
hugo server -D           # anche bozze (draft: true)
hugo --minify            # build per GitHub Pages
hugo --minify --baseURL "https://www.protezionecivilegenzano.it/"  # build Aruba
```

### Nuovo articolo

```bash
# Crea articolo dall'archetype
hugo new comunicazioni/AAAA-MM-GG-titolo-articolo.md

# Genera cover tipografica con titolo grande (per articoli con image:"")
python3 scripts/auto-cover-mancanti.py

# Pubblica
git add . && git commit -m "..." && git push
```

> 🤖 **Se redigi con l'assistente (CLI/mobile/cloud/agent):** il workflow ha un **gate AGID obbligato** prima del `git add` — viene invocato automaticamente l'agent `pc-article-reviewer` sul file appena scritto e applica i fix di linguaggio AGID livello ChatGPT 9.5/10 (frasi <20 parole, voce attiva, sigle sciolte, fonti istituzionali, badge corretto). Eccezione: se chiedi esplicitamente un comunicato stampa, una lettera istituzionale, un paper scientifico o **qualsiasi altro documento in registro non-AGID**, il gate è sospeso e Claude applica le convenzioni di genere. Specifiche in `CLAUDE.md` § *"Auto-gate AGID prima del commit di un nuovo articolo"*.

### Foto

```bash
# Cover tipografica banner (gradiente blu + titolo) — generata automatica
# se l'articolo ha image:"". MAI sostituita da foto, la cover serve per
# Open Graph (anteprima social) e fallback emergenza. Vedi CLAUDE.md punto 9.
python3 scripts/auto-cover-mancanti.py

# Per inserire una foto INLINE nel corpo articolo (Wikipedia/NASA/foto utente):
# chiedi in italiano all'assistente (es. "trovami una foto gratuita per X" oppure
# "ecco una foto, mettila nell'articolo Y") — l'agent pc-image-fixer fa
# WebFetch (per fonti web) + applica fascia blu + shortcode {{< foto >}}
# inline nel corpo. NON usare il marker # TODO-foto-* nel frontmatter
# (bandito dopo incidente del 3 maggio 2026: viene reso da Hugo come H1
# in produzione + sovrascrive il banner).

# Comandi shell singoli (per chi preferisce eseguire a mano):
bash scripts/applica-fascia-foto.sh /path/foto.jpg <nome-DIVERSO-da-slug>
# Output: static/images/<nome>.webp (1200px, fascia blu, max 200KB)
# Poi inserisci manualmente {{< foto src="/images/<nome>.webp" alt="..." caption="..." >}}
```

### Bozze social

```bash
# Genera bozze X/Facebook/Instagram/Telegram + immagini IG per UN articolo
bash scripts/genera-social.sh content/comunicazioni/<file>.md

# Tutti gli articoli pubblicati senza bozze
bash scripts/genera-social.sh --all

# Solo articoli da una data in poi
bash scripts/genera-social.sh --since 2026-04-01

# Solo anteprima senza salvare
bash scripts/genera-social.sh --dry-run <file>.md
# Richiede GEMINI_API_KEY in env (gratuita: aistudio.google.com/apikey).
```

### Microtext / microstampa (filigrane anti-falsificazione)

```bash
python3 scripts/genera-microtext.py text --macro "PROTEZIONE|CIVILE" --out static/images/microtext/banner.png
python3 scripts/genera-microtext.py image --in <foto> --out <out.png>
python3 scripts/genera-microtext.py watermark --in <cover.webp> --out <out.png>
```
Da lontano sembra testo/immagine normale, da vicino le linee sono micro-testo personalizzato. Già integrato negli attestati dei giochi e del quiz. Dettagli in `manuale/parte-33-autorevolezza-geo.md`.

### Versione Braille degli articoli (BRF)

```bash
# Prerequisito una sola volta (Ubuntu/Debian):
sudo apt-get install -y python3-louis liblouis-data python3-yaml

# Genera/aggiorna i .brf di tutti gli articoli (idempotente: skip se up-to-date)
python3 scripts/genera-braille.py

# Solo i primi N (utile per test)
python3 scripts/genera-braille.py --limit 10

# Forza rigenerazione completa
python3 scripts/genera-braille.py --force

# Solo un articolo specifico
python3 scripts/genera-braille.py --article 2026-05-12-iso-22324-codici-colore-allerta

# Output: static/braille/comunicazioni/<slug>.brf (ASCII puro, BRF/ICEB-compliant)
# Tabella: it-it-comp6.utb (braille italiano 6 punti standard, output ASCII).
# Per display braille e stampanti braille (Index, ViewPlus). UICI Roma + BIC Monza
# leggono nativamente questo formato. Specifiche: manuale/parte-24-output-braille-articoli.md
```

### Pagina Podcast + Scarica trascrizione PDF (P15)

Pagina automatica `/podcast/` con elenco di tutti gli articoli ascoltabili + durata stimata audio (`ReadingTime × 1.33`). Su ogni articolo c'è anche un bottone "Scarica trascrizione PDF" che chiama `window.print()` — il sito ha già un CSS `@media print` globale che produce stampa pulita senza chrome.

Niente da generare a mano: la pagina podcast si aggiorna automaticamente ad ogni build Hugo (gli articoli con TTS attivo + WordCount > 30 entrano nella lista). Specifiche complete: `manuale/parte-26-podcast-pdf-trascrizione.md`.

### Versione "italiano semplice" (A2 CEFR) — workflow on-demand (P16)

Per articoli ad alta priorità (bollettini allerta, procedure autoprotezione, ISO densi) si può affiancare una versione semplificata in italiano L2 livello A2 CEFR.

```bash
# Convenzione: file affiancati nella stessa cartella
content/comunicazioni/<slug>.md          # versione completa AGID
content/comunicazioni/<slug>-facile.md   # versione italiano semplice A2

# Frontmatter incrociato:
# Sull'articolo completo:  versione_facile: "<slug>-facile"
# Sull'articolo facile:    versione_facile_di: "<slug>"
```

Hugo genera due pagine distinte. Un banner giallo in cima a ciascuna permette di passare all'altra. Eccezione gate AGID: NON invocare `pc-article-reviewer` sui file `*-facile.md` (è registro CEFR A2 deliberato, non AGID). Articolo campione live: ISO 22324. Specifiche: `manuale/parte-25-italiano-l2-versione-facile.md`.

### Audit grammaticale italiano

```bash
# Rileva errori ortografici/grammaticali (apostrofi finti, accenti mancanti, refusi)
python3 scripts/audit-grammatica-italiana.py

# Applica fix automatici sicuri (e' → è, piu' → più, città', perché, ecc.)
python3 scripts/fix-grammatica-italiana.py            # dry-run (default)
python3 scripts/fix-grammatica-italiana.py --apply    # applica
```

### Gestione e contesto

```bash
# Script interattivo di gestione (menu per articoli, emergenza, allerta)
bash ~/gestione-sito.sh

# Export del contesto completo per un altro strumento o un'altra sessione
bash scripts/export-contesto-progetto.sh
# → Genera CONTESTO-PROGETTO.md nella root con TUTTA la documentazione del sito
#   in un unico file, pronto da copia-incollare in qualsiasi altro strumento per
#   avere continuità di gestione senza perdere nulla.
```

---

## Continuità su un altro strumento o un'altra sessione

Per lavorare sul sito con uno strumento diverso da quello abituale o in una
nuova sessione dove non si ha accesso automatico ai file del repo, esiste uno
**script di export** che raccoglie tutta la documentazione in un singolo file:

```bash
bash scripts/export-contesto-progetto.sh
```

Produce `CONTESTO-PROGETTO.md` (~300 KB) contenente:
- README, CLAUDE.md, 11 regole di governance (`.claude/rules/01-08` con 04a/b/c)
- Manuale operativo completo (indice `MANUALE-SITO.md` + file `manuale/parte-NN.md`) + `MANUALE-MOBILE.md`
- Piano editoriale (fonti + calendario + biblioteca evergreen)
- Archetype articoli, configurazione Hugo, shortcode (`foto`, `pittogramma`, `cosa-non-fare`, `chi-chiamare`)
- Memorie utente (feedback durevoli raccolti nelle sessioni di lavoro)

Basta copiare il contenuto di `CONTESTO-PROGETTO.md` e incollarlo come primo messaggio
nell'altro strumento per avere continuità operativa senza perdere contesto.

Il file è `.gitignore`d perché si rigenera on-demand dallo stato corrente del repo.

---

## Automazioni attive (GitHub Actions)

Tutti i workflow di manutenzione girano **ogni lunedì** (primo giorno della settimana), scaglionati in orari diversi per ridurre il carico sul runner.

| Workflow | Frequenza | Scopo |
|---|---|---|
| `deploy.yml` | Ogni push su `main` | Build + deploy Aruba (FTPS) + GitHub Pages |
| `check-allerta.yml` | **Doppio trigger fail-safe**: cron-job.org ogni 5 min (primario, ~15 sec latenza) + GitHub schedule `17 * * * *` (fail-safe orario) | **Pipeline a tre script** (refactor 13/05/2026): (a) `check-allerta.py` — criticità idrogeologica/idraulica (repository ufficiale del Dipartimento + PDF Regione Lazio a ogni giro, CSV opendatasicilia come riserva dall'11/11/2026, MAX time-aware oggi+domani, fuso Europe/Rome dinamico); (b) `check-avvisi-meteo.py` — avvisi vento/neve/calore (PDF Regione Lazio); (c) `check-rischi-incendi.py` — rischio AIB Zona 9 = Genzano (PDF Regione Lazio, campagna giugno-ottobre). Commit unico combinato se almeno uno modifica `data/allerta.json`. |
| `pubblica-programmata.yml` | Giornaliero 06:00 UTC | Pubblica articoli programmati |
| `lighthouse-audit.yml` | Post-deploy | Audit performance/accessibilità/SEO |
| `smoke-test-post-deploy.yml` | Post-deploy | Smoke test live: status HTTP, marker JS, header sicurezza |
| `aggiorna-manuale.yml` | Lunedì 06:00 UTC | Hash fonti AGID/Designers Italia → issue se cambiano |
| `update-bootstrap-italia.yml` | Lunedì 06:00 UTC | Aggiornamenti Bootstrap Italia |
| `audit-sito.yml` | Lunedì 09:00 UTC | **Audit completo (40 sezioni)**: contenuti, codice/template, governance docs, audit aggiuntivo, link critici normativa, **audit grammaticale italiano** (apostrofi finti, accenti mancanti, errori italiani tipici via `audit-grammatica-italiana.py`). Fusi `coerenza-docs.yml` + `check-normativa-links.yml` il 26 aprile 2026, sezione 40 grammaticale aggiunta il 29 aprile 2026. |
| `check-links-sito.yml` | Lunedì 10:00 UTC | Crawl completo lychee: tutti i link (interni + esterni) |
| `genera-social-bozze.yml` | Push su `content/comunicazioni/**.md` o `.claude/rules/**.md` (o `workflow_dispatch`) | Genera bozze post X/Facebook/Instagram/Telegram via Gemini API + immagini feed (1080x1350, 4:5) e storia (1080x1920) via Pillow, font Titillium Web. Output **tutto insieme** in `social-bozze/<slug>/` (`feed-*.jpg` + `storia.jpg` + 4 `.txt`). Tier gratuito Gemini, costo zero. |
| `indexnow.yml` | Push su `content/comunicazioni/**.md` | Avvisa Bing/Yandex (IndexNow) degli articoli nuovi o aggiornati: attende il deploy e invia gli URL via `scripts/indexnow-ping.py`. Notizie indicizzate in minuti invece che in giorni. Ping non bloccante. |
| `scarica-foto-automatica.yml` | Push su `content/comunicazioni/**` o sui suoi script foto | Step 2 attivo: cover tipografica auto col titolo per articoli con `image:""` (`auto-cover-mancanti.py` + protezione regenerate-missing). **Step 1 marker `# TODO-foto-*` deprecato** dal 3 maggio 2026 (CLAUDE.md punto 9: il marker veniva reso da Hugo come H1 in produzione + sovrascriveva il banner col foto, contro la regola "BANNER COL TITOLO INTOCCABILE"). Per inserire foto da fonti ufficiali nel corpo articolo, usare l'agent `pc-image-fixer` (procedura WebFetch + curl + applica-fascia + shortcode `{{< foto >}}` inline). |

Le issue generate automaticamente compaiono nella [tab Issues](https://github.com/SviluppoItaliaDigitale/sito-pc-genzano/issues) con label `manutenzione`, `documentazione`, `link-rotti`, ecc.

---

## Regole permanenti chiave

Il progetto ha alcune regole non negoziabili da avere a portata di vista:

- **Banner articoli** = **sempre cover tipografica con titolo grande** (gradiente blu + badge categoria + titolo articolo + fascia istituzionale). Generata da `scripts/auto-cover-mancanti.py`. Mai vuota in produzione, mai una foto utente.
- **Foto fornite dall'utente** = sempre nel **corpo dell'articolo** come `{{< foto >}}` (mai nel campo `image:` del frontmatter). ≥4 foto → galleria nel corpo. Sui social diventano automaticamente carosello Instagram.
- **NUE 112** è l'unico numero di emergenza nel Lazio: 115/118/1515 non vanno mai citati come numeri da chiamare al cittadino.
- **14° COI** della Provincia di Roma (non 15°) è il riferimento del Gruppo.
- **Formato data nel frontmatter**: sempre `AAAA-MM-GG`. Mai con timezone (`AAAA-MM-DDTHH:MM:SSZ` causa esclusione dell'articolo dalla build).
- **Nessun articolo `draft: true`** — solo pubblicazione immediata (data passata) o programmata (data futura).
- **Lingua AGID**: frasi brevi (max ~20 parole), voce attiva, niente burocratese, linguaggio inclusivo.

Specifiche complete in [CLAUDE.md](CLAUDE.md) e nelle 11 regole `.claude/rules/`.

---

## Flusso di lavoro tipico per pubblicare un articolo

1. Apri [`manuale/parte-01-scrivere-un-articolo-passo-per-passo.md`](manuale/parte-01-scrivere-un-articolo-passo-per-passo.md) (procedura completa) o [`MANUALE-SITO.md`](MANUALE-SITO.md) (indice).
2. Identifica lo slug: `AAAA-MM-GG-titolo-breve`.
3. Esegui `hugo new comunicazioni/AAAA-MM-GG-titolo-breve.md`.
4. Compila il frontmatter (vedi Parte 1.5 del manuale): `image: ""` (cover tipografica generata dopo).
5. Scrivi il corpo seguendo le regole AGID (Parte 2 del manuale).
6. Foto evento: inseriscile **nel corpo** con `{{< foto >}}` (Parte 3.14) — nome file diverso dallo slug. Per articoli storici con eventi multipli (anniversari, memoria, sequenze sismiche): 1ª foto dopo 1° H2, 2ª dopo 2° H2, ecc. (Parte 14.9). Mai foto nel banner `image:`.
7. Genera la cover tipografica col titolo: `python3 scripts/auto-cover-mancanti.py` (popola automaticamente `image:` con la cover).
8. (Opzionale) Verifica audit grammaticale: `python3 scripts/audit-grammatica-italiana.py` → se restituisce findings, lancia `python3 scripts/fix-grammatica-italiana.py --apply`.
9. Verifica con `hugo server` in locale.
10. Esegui la checklist pre-pubblicazione (Parte 5).
11. `git add . && git commit -m "Nuovo articolo: titolo" && git push`.
12. Al push automaticamente: deploy + bozze social generate + immagini feed/storia (Pillow, Titillium Web). Risultato **tutto insieme** in `social-bozze/<slug>/` (4 .txt + `feed-*.jpg` + `storia.jpg`) entro 5–10 minuti.
13. Controlla il deploy nella tab Actions.

---

## Pubblicare da mobile (senza PC)

Workflow completo in [`MANUALE-MOBILE.md`](MANUALE-MOBILE.md): **assistente da telefono** + **GitHub web mobile**. Niente PC, niente git clone.

In sintesi:
- L'articolo si scrive direttamente su GitHub web (modifica un file in `content/comunicazioni/` o crearne uno nuovo).
- Banner: lasciare `image: ""` vuoto, la cover tipografica viene generata automaticamente al deploy.
- Per inserire una foto inline nel corpo: chiedi all'assistente dal telefono di trovartene una gratuita pertinente — l'agent `pc-image-fixer` cerca su Wikipedia/NASA/USGS, scarica, applica fascia blu, e inserisce shortcode `{{< foto >}}` nel corpo. **Non usare** il marker `# TODO-foto-*` nel frontmatter (bandito dopo incidente 3 maggio 2026).
- Bozze social e immagini Instagram vengono generate automaticamente al push.

---

## Contatti

- Repository: [github.com/SviluppoItaliaDigitale/sito-pc-genzano](https://github.com/SviluppoItaliaDigitale/sito-pc-genzano)
- Sito pubblico: [protezionecivilegenzano.it](https://www.protezionecivilegenzano.it/)
- Email istituzionale: vedi pagina [Contatti](https://www.protezionecivilegenzano.it/contatti/)

---

## Licenza e diritti

Contenuti (testi, foto e grafiche del Gruppo, video, podcast, kit, schede, documenti): © Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma, licenza [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it) dal 24 ottobre 2026 (prima CC BY 4.0).
Dati aperti (`static/open-data/`, JSON dello stato del territorio, feed CAP): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it).
Componenti dell'Open Kit: codice EUPL 1.2. Materiali di terzi: licenza del titolare.
Dettagli ed eccezioni: pagina [Note legali](https://www.protezionecivilegenzano.it/note-legali/#licenza-dei-contenuti).
Codice del tema: vedi `themes/flavour-pcgenzano/`.
Riferimenti normativi: AGID, Designers Italia, Dipartimento Protezione Civile.
