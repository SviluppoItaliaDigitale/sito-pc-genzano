# Verifica dell'audit strategico del 7 dicembre 2026

Rapporto di verifica dei rilievi di `2026-12-07-audit-strategico.md` (stessa cartella), nel formato chiesto al § 25 di quel documento. File interno, non pubblicato.

## Perimetro e metodo

- **Data e ora delle verifiche:** 7 dicembre 2026, fra le 06:00 e le 06:30 ora italiana.
- **Commit:** `4af4a75626652c5c3240d834f49b2e681bdb9ee6` (ramo di lavoro allineato a `origin/main`, nessun commit di differenza).
- **Ambiente:** sessione cloud Linux; copia del repository **superficiale** (`git rev-parse --is-shallow-repository` = `true`), quindi niente analisi della cronologia completa.
- **Sola lettura.** Nessuna modifica al sito, ai dati o ai workflow. L'unica scrittura è questo rapporto e la copia dell'audit originario.
- **Comandi eseguiti** (estratto): `curl` su 25 indirizzi del sito pubblicato (codici HTTP, pesi, intestazioni di sicurezza, `hreflang`, endpoint JSON dell'allerta); `gh api` su metadati del repository, PR aperte, issue di automazione, run falliti dal 30/11 e ultimi run di `deploy.yml`; lettura di `hugo.toml`, `data/allerta.json`, `data/audit-pdf.yaml`, `data/aree_emergenza.yaml`, `data/dae.yaml`, `data/idranti.yaml`, `data/stato_territorio.yaml`, `content/accessibilita/_index.md`, `themes/flavour-pcgenzano/static/js/home-allerta.js`, `scripts/carica-aruba.py`, dei 67 workflow; esecuzione di `python3 scripts/test-check-allerta.py` (29 prove, tutte superate).
- **Non eseguito, e perché:** Lighthouse/PageSpeed e Core Web Vitals (servono misure ripetute su dispositivi e reti definite; non si inventano punteggi); test manuali WCAG con NVDA, VoiceOver, TalkBack (non disponibili qui); Google Search Console (accesso del titolare); `git-sizer` e analisi degli oggetti Git (copia superficiale); veraPDF; scansioni di sicurezza attive (non autorizzate). Restano «Da verificare» nella matrice.

## Sintesi

1. **Allerte (C03): il comportamento chiesto dall'audit c'è già.** Il dato del 6 dicembre visto il 7 non si riproduce: alle 06:27 di oggi `ultimo_controllo` è `2026-12-07T05:27:36+01:00`. La barra della home, se l'ultimo controllo ha più di 6 ore, passa al grigio con «STATO DELL'ALLERTA DA CONFERMARE» e il rimando al bollettino (`home-allerta.js:233-258`); fonte muta, mezzanotte, bollettino scaduto e mirror fermo sono coperti da 29 prove bloccanti sulle PR (`validate-pr.yml:629`). Restano due lacune minori (righe A03-a e A03-b).
2. **PDF (C01): rilievo confermato e più ampio di quanto scritto.** La dichiarazione di accessibilità dice ancora «Stato al 17 ottobre 2026: 66 PDF, 52 senza tag, 24 senza testo» (`content/accessibilita/_index.md:53`), mentre l'inventario che alimenta la pagina di audit è del 1° dicembre: **154 PDF, 49 senza tag, 16 senza testo estraibile**, 18 dei nostri senza tag. Due numeri diversi sullo stesso fatto in due pagine collegate.
3. **DAE e idranti (C07): confermato.** `data/dae.yaml` e `data/idranti.yaml` sono scheletri vuoti in attesa dei registri di ASL Roma 6 / ARES 118 e dei Vigili del Fuoco: dipende da enti esterni.
4. **Dichiarazione AgID (C02): confermato, non risolvibile da qui.** `hugo.toml:57` `dichiarazioneAccessibilita = ""` e `:63` `dichiarazioneAccessibilita_attesa_ente = true`: il deposito spetta al Comune.
5. **Repository (C04): confermato** (5.127.700 KB dichiarati da GitHub, 2,26 GiB di pacchetti anche nella copia superficiale). Le cause probabili sono documentate (snapshot committati ogni 15 minuti, media in `static/`), ma vanno misurate su un clone completo prima di qualsiasi strategia.
6. **Sicurezza:** HTTPS con HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` e CSP applicata dal server; tutti i 67 workflow dichiarano `permissions`; deploy su **FTPS** (`carica-aruba.py:206-230`), mentre README dice «FTP» (`README.md:9`, `:534`). Due `uses:` non fissati a commit in `controllo-podcast.yml:34,45`. La CSP ammette ancora `'unsafe-inline'` e `'unsafe-eval'` (rilievo già noto).

Nessuna delle verifiche ha trovato un difetto con conseguenza immediata per la sicurezza del cittadino.

## Matrice di verifica

Stati: `Confermato` · `Già risolto` · `Già presente` · `Parzialmente presente` · `Da verificare` · `Non applicabile` · `Proposta nuova`. Gravità: P1 (sicurezza del cittadino o dato sbagliato) · P2 (da correggere) · P3 (miglioramento).

### Criticità del § 3

| ID | Sezione | Evidenza riproducibile | Stato | Gravità | Soluzione | Test di accettazione | Dipendenze |
|---|---|---|---|---|---|---|---|
| C01 | Accessibilità PDF | `content/accessibilita/_index.md:53` (66/52/24 al 17/10) contro `data/audit-pdf.yaml` (`ultimo_audit: 2026-12-01`, 154 PDF, `tagged: false` 49, `searchable: false` 16; GRUPPO non taggati 18; 19 voci classificate GRUPPO «di default»). La pagina `/accessibilita/audit-pdf/` legge il dataset con `{{< audit-pdf-table >}}` (`audit-pdf.md:50`), la dichiarazione no | Confermato | P2 | (1) Numeri della dichiarazione calcolati a build dallo stesso `data/audit-pdf.yaml` (shortcode o partial), con data dell'inventario e perimetro; (2) rigenerare con tag i 18 PDF nostri non taggati; (3) rivedere le 19 classificazioni «di default» (`origine_descrizione`) per non contare come nostri PDF di terzi o viceversa | Build: i numeri in `/accessibilita/` coincidono con `/accessibilita/audit-pdf/`; `audit-pdf-accessibilita.py --check-inventario` verde; nessun numero scritto a mano nella pagina | Pagina legale: PR pronta, la unisce Alessandro (`COORDINAMENTO.md` § «Quando qui ChatGPT non unisce»); `pc-conformita-legale` |
| C02 | Dichiarazione AgID | `hugo.toml:57`, `:63`; `content/accessibilita/_index.md:68` (deposito in capo al Comune) | Confermato | P2 | Nessuna modifica al sito. Richiesta formale al Comune: chi deposita su form.agid.gov.it, entro quando (scadenza annuale 23 settembre già passata per il 2026), chi fornisce gli obiettivi entro il 31 marzo 2027 | URL reale del deposito inserito in `dichiarazioneAccessibilita` e flag a `false` solo dopo il deposito | Comune di Genzano di Roma |
| C03 | Allerte | Vedi A03 sotto | Già presente (non riprodotto) | — | Vedi A03 | Vedi A03 | — |
| C04 | Repository | `gh api repos/...` → `size: 5127700`; `git count-objects -vH` → `size-pack: 2.26 GiB` su copia superficiale; `du -sh static` 6,4 GB nella copia di lavoro; `aggiorna-dati-sala.yml` committa `volo-soccorso.json` ogni 15 minuti (rule 04a § «Peso sul repository») | Confermato (misura); cause Da verificare | P3 | Analisi su clone completo: `git-sizer`, `git rev-list --objects --all` ordinato per peso, quota degli snapshot frequenti contro i media. Nessuna riscrittura della cronologia senza autorizzazione e backup | Rapporto con i 50 oggetti più pesanti e la crescita per mese; proposta motivata da approvare | Clone completo; autorizzazione di Alessandro |
| C05 | Homepage | Home: 105.524 byte HTML; nessun dato di comportamento | Da verificare | P3 | Prova con 5-8 persone reali da telefono su 6 compiti (112, allerta di oggi, area di attesa, numeri utili, diventare volontario, scheda per la classe), tempi e percorsi annotati; poi decidere | Mediana ≤ 30 s per il 112 e l'allerta, nessun compito fallito | Volontari, docenti, persone anziane disponibili |
| C06 | Matrice dei rischi | `/stato-del-territorio/` con shortcode `matrice-territorio`; `data/stato_territorio.yaml:46-104` `verificato: "2026-12-06"` su ogni riga; aggiornamento automatico `aggiorna-stato-territorio.yml` | Già presente | — | Nessuna | — | — |
| C07 | DAE e idranti | `data/dae.yaml` e `data/idranti.yaml`: «STATO: scheletro vuoto in attesa di dati ufficiali», nessuna voce | Confermato | P2 (dato utile mancante, non errato) | Richiesta scritta di registro e autorizzazione alla pubblicazione: ASL Roma 6 / ARES 118 per i DAE (L. 116/2021), Comando VVF e gestore idrico per gli idranti; pubblicare solo dati autorizzati | File popolati con fonte e data; mappa e tabella coerenti (`pc-cartografo-gis`) | ASL Roma 6, ARES 118, VVF Roma, Comune, gestore idrico |
| C08 | Traduzioni | 7 hub linguistici (`content/english` … `content/esperanto`); «Facile da leggere» in `en`, `eo`, `ro`, `ar`; `hreflang` reciproci su home e `/english/` (9 valori, `x-default` compreso) | Parzialmente presente | P2 per le istruzioni salvavita | Elencare le frasi salvavita tradotte e far rivedere a madrelingua competenti almeno 112, autoprotezione sismica e alluvione; annotare revisore e data nella pagina | Ogni pagina tradotta riporta «testo rivisto il … da …»; `pc-revisore-traduzioni` senza rilievi | Revisori madrelingua |

### Allerte e emergenze (§ 5)

| ID | Sezione | Evidenza riproducibile | Stato | Gravità | Soluzione | Test di accettazione | Dipendenze |
|---|---|---|---|---|---|---|---|
| A03 | Validità temporale | `data/allerta.json`: `ultimo_controllo 2026-12-07T05:27:36+01:00`; `/allerta-stato/index.json` → 200, `generato 2026-12-07T05:30`; `home-allerta.js:233-258` (oltre 6 ore → grigio, «da confermare», rimando al Centro Funzionale); `test-check-allerta.py` 29/29 OK (fonte muta, mezzanotte, bollettino scaduto, mirror fermo, regione più alta) | Già presente | — | Nessuna sul comportamento | Già coperto da `validate-pr.yml:629` | — |
| A03-a | Endpoint dello stato | `/allerta-stato/` → **403** con la pagina «non trovata»; esiste solo `/allerta-stato/index.json` (200) | Confermato (minore) | P3 | Documentare l'indirizzo JSON nella pagina open data o aggiungere una pagina HTML minima che lo descriva | `/allerta-stato/` risponde 200 o 301 verso la documentazione | — |
| A03-b | Fonte indisponibile senza JavaScript | La degradazione a «da confermare» è in JavaScript; il rendering di build usa l'ultimo controllo. La build gira almeno ogni ora (run di `deploy.yml` orari il 6-7/12), quindi la finestra è limitata | Da verificare | P3 | Valutare la stessa soglia di 6 ore anche a build (template), così vale senza JavaScript e sulla pagina lite `/emergenza/` | Con `ultimo_controllo` vecchio di 7 ore e JS spento, home ed `/emergenza/` dicono «da confermare» | `pc-esercitazione-emergenza` |
| A05 | Distinzione allerta/previsione | Cruscotto e Sala situazioni dichiarano le fonti; `/monitor/` porta «STRUMENTO SPERIMENTALE, DATI INDICATIVI» e la scheda MeteoAlarm dice che per Genzano fa fede la Zona F (rule 04a) | Già presente | — | — | — | — |
| A06 | Archivio storico delle allerte | `/archivio-allerte/` → 404; nessuna pagina d'archivio trovata in `content/`; esiste `/registro-prevenzione/` (attività, non livelli) | Proposta nuova | P3 | Archivio aperto dei livelli giornalieri (data, zona, livello, rischi, link al bollettino DPC/regionale) generato da `check-allerta.py`, in `static/open-data/` | CSV/JSON con una riga al giorno, coerente con i bollettini | — |
| A07 | Validazione automatica CAP | `/allerta-cap.xml` → 200; nessun controllo contro lo schema OASIS trovato in `scripts/` o nei workflow (citato solo da `genera-open-kit.py` e `verifica-deploy-aruba.py`) | Parzialmente presente | P3 | Validazione `xmllint --schema` CAP 1.2 nel job di PR | La PR fallisce se il CAP non è valido | Schema XSD OASIS in copia locale |
| A08 | Notifiche push | Non verificato in questa sessione | Da verificare | — | Esercitazione con `pc-esercitazione-emergenza` (senza invii reali) | Verbale di esercitazione | — |
| A09 | Pagina essenziale leggera | `/emergenza/` → 15.134 byte | Già presente | — | — | — | — |

### Cruscotto e sala situazioni (§ 6)

| ID | Evidenza | Stato | Nota |
|---|---|---|---|
| S01 | `/cruscotto/` 307 KB, `/monitor/` 327 KB di HTML, entrambe 200 | Già presente | Pesi HTML alti per reti lente: da misurare con `pc-prestazioni` (non misurato qui) |
| S02 | Disponibilità per fonte, ora dell'ultima acquisizione, dati non recenti: `pc-fetch-cache.js`, `direttoVecchio`, `snapVecchio`, scheda STATO FONTI (rule 04a) | Già presente | — |
| S03 | Modalità muro/videowall (`body.muro`), Mia Sala, configurazioni salvate | Già presente | — |
| S04 | Indicazione «sperimentale, dati indicativi» | Già presente | Verificata sull'HTML pubblicato |
| S05 | Modalità testuale per reti lente, riproduzione storica, export GeoJSON/KML | Proposta nuova | Da valutare con l'utente: costo di manutenzione alto |

### Cartografia e piano (§ 7)

| ID | Evidenza | Stato | Nota |
|---|---|---|---|
| G01 | `data/aree_emergenza.yaml`: 10 `AA`, 4 `AR`, 2 `AS` | Già presente (conteggi confermati) | Attualità rispetto al Piano comunale vigente: da confermare col Comune (`pc-pianificatore-emergenza`) |
| G02 | `/aree-attesa/` e `/cartografia/` 200; «area più vicina» con distanza in linea d'aria e avvertenza sul percorso (rule 04a) | Già presente | Il primo tentativo su `/aree-attesa/` è scaduto, il secondo ha risposto 200 in 0,7 s: transitorio, non un guasto |
| G03 | DAE e idranti | Confermato | Vedi C07 |
| G04 | Schede per area con foto degli accessi, accessibilità, data del sopralluogo; cartografia offline; versionamento del Piano | Proposta nuova | Dati da raccogliere sul campo e da autorizzare |

### Accessibilità (§ 9)

| ID | Evidenza | Stato | Nota |
|---|---|---|---|
| W01 | Gate `pa11y-ci.yml` bloccante (axe 4.14) sulle pagine campione; toolbar, TTS, CAA, versioni facili (rule 03) | Parzialmente presente | Copre le pagine Hugo campione, non le pagine autonome di `static/`; mancano test con tecnologie assistive e con persone con disabilità |
| W02 | Dichiarazione: obiettivi 2026-2027 presenti (`_index.md:104`), `dataUltimaRevisione: 2026-10-31` | Parzialmente presente | Da aggiornare con C01 |

### Open data (§ 10)

| ID | Evidenza | Stato | Nota |
|---|---|---|---|
| O01 | `/open-data/` 200; dataset in `static/open-data/`; grafici con granularità protettiva (rule 04a § «Pagina Open data») | Già presente | I numeri dell'audit (245 interventi al 28/11) sono uno snapshot e non sono stati riconfrontati |
| O02 | DCAT-AP_IT, OpenAPI, dizionario dati: nessuna occorrenza in `static/open-data/` né in `content/open-data/` | Proposta nuova | P3; utile per i cataloghi regionali e nazionali |

### SEO (§ 11)

| ID | Evidenza | Stato | Nota |
|---|---|---|---|
| E01 | `robots.txt` 200 con `sitemap.xml` e `news-sitemap.xml` (entrambe 200); `hreflang` reciproci verificati su home e `/english/` | Già presente | — |
| E02 | `/volontariato/` → 301 | Già risolto | Era il 404 dell'audit del 07/10 |
| E03 | Search Console, 404 reali, duplicati, indicizzazione video, validazione dati strutturati | Da verificare | Accesso del titolare |

### Prestazioni (§ 12)

| ID | Evidenza | Stato | Nota |
|---|---|---|---|
| P01 | Nessuna misura eseguita in questa sessione; ultimo rapporto in `riferimenti-interni/prestazioni/2026-10-07.md` | Da verificare | Misura con `pc-prestazioni` (Lighthouse mobile ripetuto, dati di campo se disponibili). Non si riportano punteggi non misurati |

### Repository e automazioni (§ 13, § 15)

| ID | Evidenza | Stato | Gravità | Nota |
|---|---|---|---|---|
| R01 | Dimensione | Confermato | P3 | Vedi C04 |
| R02 | `enableGitInfo = true` (`hugo.toml:18`); `deploy.yml:77,260` `fetch-depth: 0` | Già presente | — | Le date restano corrette in produzione; un clone superficiale per la build le altererebbe: non cambiarlo senza alternativa |
| R03 | Run falliti dal 30/11: Validate PR 8 (atteso sulle PR in correzione), Cartina meteo 4, Controllo fonti cruscotto 3, Verifica link 2, Normativa Watcher 1, «PR unite con controlli rossi» 1; `deploy.yml` verde negli ultimi 9 run | Da verificare | P3 | La issue «Salute del sistema» #1666 è aperta: la routine di riparazione deve dire se i guasti sono rientrati |
| R04 | PR aperte: #2139, #2122, #2007 (Dependabot, 5 aggiornamenti di Actions), #1967, #1964, #1779, #1749 | — | — | Nessuna tocca i file citati in questo rapporto |

### Sicurezza e privacy (§ 14)

| ID | Evidenza | Stato | Gravità | Soluzione |
|---|---|---|---|---|
| X01 | Intestazioni: HSTS `max-age=31536000; includeSubDomains`, `nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: geolocation=(self), microphone=(), camera=()`, CSP applicata | Già presente | — | — |
| X02 | CSP `script-src 'self' 'unsafe-inline' 'unsafe-eval'` | Confermato (già noto) | P3 | Irrigidimento graduale in Report-Only (`pc-sicurezza`), senza spegnere cruscotto e mini-app |
| X03 | Deploy cifrato: `carica-aruba.py:206-230` usa `FTP_TLS` con `AUTH TLS` anche sul canale dati | Già presente | — | — |
| X04 | README dice «FTP» (`README.md:9`, `:534`) | Confermato (documentazione) | P3 | Scrivere «FTPS» |
| X05 | 67/67 workflow con `permissions:`; 143 `uses:` su 145 fissati a commit; non fissati `actions/checkout@v7` e `actions/github-script@v9` in `controllo-podcast.yml:34,45` | Confermato | P3 | Fissarli allo SHA, insieme o dopo la PR Dependabot #2007 |
| X06 | Secret scanning, 2FA, backup e ripristino, credenziali Aruba | Da verificare | — | Impostazioni dell'account e del repository, visibili solo al titolare |
| X07 | GoatCounter dichiarato nella privacy (`content/privacy/_index.md:101-107`) e configurato (`hugo.toml:39`) | Già presente | — | — |

### Didattica, divulgazione, multilinguismo, volontariato (§ 8, 16, 17, 18)

Le valutazioni qualitative dell'audit (9,4-9,8) non sono misure e non si confermano né si smentiscono. Verificato che le funzioni citate esistono e rispondono: `/formazione/crea-la-mia-lezione/`, `/calcolatore-scorta/`, `/quiz-preparazione/`, `/dossier/`, `/rischi-prevenzione/idee-sbagliate/`, `/non-e-vero-che/`, `/open-kit/`, `/formazione/volontari/`, `/diventa-volontario/` (tutte 200). Le proposte (accademia, esportazione verso Moodle/SCORM, biblioteca di verifiche, revisione con esperti esterni, testimonianze dei volontari) sono `Proposta nuova` e non hanno priorità di sicurezza.

### Progetti innovativi (§ 19) — sovrapposizioni con l'esistente

| ID | Progetto | Già presente nel sito | Stato |
|---|---|---|---|
| I01 | Gemello digitale | Libro 3D, cartografia Leaflet | Proposta nuova (alta complessità, dati 3D da licenziare) |
| I02 | Indice personale di preparazione | `/quiz-preparazione/`, `/piano-familiare/`, `/calcolatore-scorta/` | Parzialmente presente: estendere, non duplicare |
| I03 | Simulatore delle emergenze | Giochi a scenari (`cosa-faccio-se`, `scelte-difficili`), `/formazionepc/` | Parzialmente presente |
| I04 | Fascicolo di quartiere | Aree di attesa, matrice del territorio | Proposta nuova (richiede dati del Piano per zona) |
| I05 | Protezione civile senza Internet | `/emergenza/` (15 KB), piano familiare salvabile offline | Parzialmente presente |
| I06 | Museo delle calamità | `/storia/`, `data/eventi_storici.yaml`, dossier | Parzialmente presente |
| I07 | Accademia | Percorsi didattici, Crea la mia lezione, formazione volontari | Parzialmente presente |
| I08 | Laboratorio comunicazioni | Vista RADIO, percorso radiocomunicazioni | Parzialmente presente |
| I09 | Macchina del tempo meteo | Laboratorio meteo (ERA5) | Parzialmente presente |
| I10 | Osservatorio partecipativo | — | Proposta nuova (rischio di uso come canale di soccorso: da progettare con cautela) |
| I11 | Laboratorio dei fenomeni | Esperimenti, illustrazioni animate, libro 3D | Parzialmente presente |
| I12 | Piano inclusivo personalizzato | Kit per situazioni vulnerabili, CAA | Parzialmente presente |
| I13 | Osservatorio delle bufale | `/rischi-prevenzione/idee-sbagliate/`, `/non-e-vero-che/` | Già presente |
| I14 | Bilancio della prevenzione | `/registro-prevenzione/`, open data interventi | Parzialmente presente |
| I15 | Open Kit | `/open-kit/` | Già presente |

## Piano di intervento proposto (per priorità di sicurezza del cittadino)

1. **C01 — dichiarazione e PDF** (P2): numeri della dichiarazione dal dataset, 18 PDF nostri da rigenerare, 19 classificazioni da rivedere. Pagina legale: PR pronta, unione di Alessandro.
2. **C07 e C02 — richieste agli enti** (P2): DAE e idranti (ASL Roma 6, ARES 118, VVF, gestore idrico), deposito della dichiarazione (Comune). Bozze delle richieste su indicazione di Alessandro: sono invii verso l'esterno.
3. **C08 — revisione delle istruzioni salvavita tradotte** (P2), con revisori madrelingua.
4. **A03-b, A07, A03-a** (P3): soglia di 6 ore anche senza JavaScript, validazione CAP sulle PR, documentazione dell'endpoint JSON.
5. **X04, X05** (P3): README «FTPS», due Actions fissate a commit.
6. **C04** (P3): analisi su clone completo, solo misura; nessuna bonifica senza autorizzazione e backup.
7. **Misure non eseguite**: prestazioni mobili, prove con tecnologie assistive, prova di usabilità della home (C05), Search Console.
8. **Progetti innovativi**: solo dopo i punti precedenti, partendo da quelli parzialmente presenti (I02, I05, I14).

## Limiti

Le verifiche descrivono lo stato del 7 dicembre 2026 alle 06:30 ora italiana, sul commit indicato. I giudizi numerici dell'audit originario restano qualitativi. Nessuna affermazione di conformità WCAG, sicurezza o prestazioni deriva da questo rapporto.

## Esiti delle correzioni (7 dicembre 2026)

Indicazioni di Alessandro dello stesso giorno. Nella risposta in chat i codici erano stati riassegnati e non coincidono con quelli di questo file: qui si usano quelli della matrice.

| Rilievo | Esito |
|---|---|
| C01 PDF | Corretto il 07/12/2026. I numeri della dichiarazione si calcolano a build da `data/audit-pdf.yaml` con lo shortcode `audit-pdf-stato` (prima erano scritti a mano). I PDF nostri senza tag erano 13, non 18: gli altri 5 erano già stati sistemati dopo la data dell'inventario usato per il rilievo. Rigenerati con tag, lingua, titolo e testo vero gli 8 poster multilingue (`genera-poster-emergenza.py`, ora stampati da Chromium con `tagged=True`) e la locandina «Diventa volontario» (`genera-locandina-pdf.py`, testo trascritto a mano sotto l'immagine); il Manuale passa a WeasyPrint con `pdf_tags=True` e lo rigenera la CI dopo il merge. Le 3 schede CAA risultano di terzi (piè di pagina: promosse dal Dipartimento con «Abili a Proteggere», realizzate dall'Istituto Leonarda Vaccari) e sono riclassificate. Corretto anche un difetto dell'audit, che non riconosceva i tag quando il dizionario `/MarkInfo` porta `/Type`. Restano due PDF nostri PARZIALE per titolo o lingua mancanti nei metadati (modulo di ammissione e presentazione del sito). |
| C02 Dichiarazione AgID | In attesa del Comune per decisione di Alessandro: **non va più chiesto** finché non lo comunica lui (avviso in `COORDINAMENTO.md`). Flag e campo in `hugo.toml` invariati. |
| C04 Repository | Misurato: 5.118.432 KB secondo l'API, 2,26 GiB di pacchetti. Cartelle più pesanti: `static/video` 847 MB, `social-bozze` 323 MB, `static/manuali` 201 MB, `static/podcast` 199 MB, `static/presentazioni` 184 MB, `static/images` 157 MB. File singolo più grande: il video del terremoto del 29/10/2026, 92 MB. Nessuna cancellazione e nessuna riscrittura della cronologia: decisione di Alessandro. |
| C07 / G03 DAE e idranti | Idranti: 3 punti inseriti dal Piano di Protezione Civile Comunale (pp. 24-25), con fonte. DAE: ricerca fatta, nessuna fonte pubblica ufficiale (l'anagrafe ARES 118 si consulta solo con SPID o CIE, nessun dataset aperto di Regione o Comune, OpenStreetMap escluso perché non ufficiale); il file resta vuoto con la ricerca documentata. Per pubblicarli serve il registro con autorizzazione da ARES 118 / ASL Roma 6. |
| A03-a | `/allerta-stato/` ora porta in modo permanente (301) a `/open-data/`, dove l'endpoint JSON è documentato. |
| A03-b | Home e pagina leggera di emergenza passano allo stato «da confermare» anche senza JavaScript quando l'ultimo controllo ha più di 6 ore. |
| A07 | Feed CAP: ordine degli elementi `circle` corretto e date con fuso esplicito; validazione contro lo schema OASIS CAP 1.2 (`scripts/schemi/CAP-v1.2.xsd`) bloccante sulle PR in `validate-pr.yml`. |
| X02 CSP | Aggiunta una `Content-Security-Policy-Report-Only` identica a quella in vigore ma senza `'unsafe-eval'` (con `'wasm-unsafe-eval'` per Pagefind e il visore 3D); `scripts/check-csp-prova.py` sulle PR la tiene allineata. Prova in Chromium su 10 pagine: nessuna violazione `eval`. Il passaggio all'enforcing resta una decisione successiva. |
| X04 | Actions di `controllo-podcast.yml` fissate a commit. |
| X05 | README e documentazione: FTPS invece di FTP. |
| Recapiti del Comune | Indirizzo PEC e pagine del Comune portate al dominio attuale in 4 pagine e in `data/dati_canonici.yaml`; il vecchio percorso dà 404. |
| R03 Salute | Issue #1666: i run rossi di `main` sono tornati verdi. Restano: un articolo del 02/12/2026 fuori dalla coda social e **la registrazione del dominio che scade il 30/12/2026, da rinnovare sul pannello Aruba**. |

Proposte nuove dell'audit (A06, O02, I*, S05, G04): non realizzate, in attesa di decisione.
