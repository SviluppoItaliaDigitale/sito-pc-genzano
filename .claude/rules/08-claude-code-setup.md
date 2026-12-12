---
paths:
  - ".claude/**"
  - ".mcp.json"
  - "scripts/foto-*"
---

# Claude Code — Setup ambiente di sviluppo

Questo file documenta come configurare l'ambiente di Claude Code per lavorare sul sito senza essere bloccato dalla sandbox di sicurezza, in particolare per il download di foto da fonti libere e per la lettura di siti istituzionali con SPA JS o anti-bot.

## Firecrawl — solo per i siti che gli altri strumenti non leggono (dal 21/10/2026; dal 04/11/2026 prima c'è il lettore locale `browser-locale`)

🔴 **Firecrawl è a credito, e i crediti finiscono.** Il piano gratuito dà **1.000 crediti al mese**, che si rinnovano intorno al 19 e non si accumulano. Costi dal listino di Firecrawl: 1 credito per pagina (`scrape`, `crawl`, `map`), **1 credito per ogni pagina di un PDF**, 2 crediti ogni 10 risultati di `search`, 4 crediti in più a pagina con l'estrazione in JSON. Il credito si è esaurito il 1° ottobre 2026, la rassegna ha ricevuto errori 402 il 16 e il 19 ottobre e, il giorno dopo il rinnovo del 20 ottobre, metà dei crediti del mese era già usata. Decisione di Alessandro del 21/10/2026: «Si facciamo così in modo tale da risparmiare!».

**Ordine degli strumenti, sempre:**

1. `WebSearch` per trovare una pagina, `WebFetch` per leggerla: sono inclusi nel piano di Claude e non consumano crediti Firecrawl.
2. **PDF**: si scaricano con `curl` e si leggono in locale con `pdftotext` o `pdfplumber` (MinerU per gli scansionati, § sotto), mai con Firecrawl: un PDF di 30 pagine costa 30 crediti.
3. **Fonti con un canale dati gratuito.** Il sito del Dipartimento è fatto con Gatsby e ogni sua pagina ha il file JSON con i dati da cui nasce, testo compreso, allo stesso indirizzo con `/page-data/` davanti e `page-data.json` in fondo: `https://www.protezionecivile.gov.it/page-data/it/<percorso>/page-data.json` (per l'archivio di notizie e comunicati `…/page-data/it/attualit-/page-data.json`, verificato il 21/10/2026). INGV: API FDSN (`webservices.ingv.it`), come il cruscotto. Dove ci sono, i feed RSS.
4. **Lettore locale, skill `browser-locale`** (dal 04/11/2026, gratis e senza limiti, sul PC e nelle sessioni cloud): `python3 .claude/skills/browser-locale/leggi.py URL` apre la pagina in un vero browser e restituisce il testo in Markdown; legge anche i PDF dietro pagine d'attesa. Provato il 04/11/2026: EUR-Lex (pagina e PDF), DG ECHO, UNDRR, Crusca, Europeana, Library of Congress, Senato, Giustizia amministrativa, ENEA, INGV terremoti, Geoportale MASE, Parco dei Castelli Romani, Treccani, albo pretorio di Genzano, BURL, Consiglio regionale, Gazzetta Ufficiale, Normattiva e DPC si leggono. Uscita 3 = il sito blocca i programmi automatici: la skill non aggira CAPTCHA né blocchi, e si passa al passo 5.
5. **Bloccati per il lettore locale** (prova del 04/11/2026): Quirinale e OCHA (403), Corte costituzionale (CAPTCHA), Cassazione SentenzeWeb (certificato del sito incompleto). Sul PC si aprono tutti e quattro nel Chrome di Alessandro (strumenti `claude-in-chrome`); in alternativa le fonti equivalenti (atti del Quirinale e della Corte in Gazzetta Ufficiale e su Normattiva, OCHA su ReliefWeb). Solo se nessuna di queste strade è possibile, **Firecrawl `scrape`**, una pagina alla volta.

**Mai** `firecrawl_search`, `crawl`, `map` o l'estrazione in JSON per il lavoro ordinario e nelle routine: costano più crediti e `WebSearch` fa lo stesso lavoro. **Mai** aggiungere una carta di pagamento all'account Firecrawl e mai accettare l'offerta dei «1.500 crediti gratis»: chiede la carta e autorizza il passaggio automatico al piano a pagamento (19 dollari al mese). Se i crediti finiscono, si aspetta il rinnovo e intanto si lavora con i passi 1-4.

Configurazione: server MCP stdio installato il 19 maggio 2026 (`firecrawl-mcp` via `npx`, chiave nella variabile di sistema `FIRECRAWL_API_KEY`; nel repository c'è solo il riferimento in `.mcp.json`, nessuna chiave). Nelle sessioni cloud c'è anche il connettore Firecrawl di claude.ai: vale lo stesso ordine.

**Quando non serve Firecrawl:**

- Siti **già leggibili via WebFetch** (Normattiva, GU, Camera, Regione Lazio, Wikipedia).
- **Download diretto di file** (PDF, foto): `curl` con l'allowlist sandbox.
- Siti con **DNS failure/ECONNREFUSED**: il sito è davvero offline, nessun proxy lo risuscita.

**Quadro siti istituzionali al 19 maggio 2026 (test batch 13 URL):**

| Sito | Pre-Firecrawl | Post-Firecrawl |
|---|---|---|
| DPC `www.protezionecivile.gov.it` | SPA "Loading..." | ✅ 11.458 char markdown; dal 21/10/2026 si legge gratis dal `page-data.json` di ogni pagina (§ sopra) |
| EUR-Lex `eur-lex.europa.eu` | Contenuto vuoto | ✅ 6.085 char |
| DG ECHO `civil-protection-humanitarian-aid.ec.europa.eu` | Solo language selector | ✅ Leggibile (poche righe per home, ma pagine interne OK) |
| UNDRR `www.undrr.org` | 403 anti-bot | ✅ 13.204 char |
| OCHA `www.unocha.org` | 403 anti-bot | ✅ 25.285 char |
| Crusca `accademiadellacrusca.it` | 403 anti-bot | ✅ 12.386 char |
| Europeana `www.europeana.eu` | 403 anti-bot | ✅ 22.147 char |
| Library of Congress `www.loc.gov` | 403 anti-bot | ✅ 18.056 char |
| Senato `www.senato.it` | 403 anti-bot | ✅ 17.303 char |
| Quirinale `www.quirinale.it` | 403 anti-bot | ✅ 7.712 char |
| Giustizia Amministrativa `www.giustizia-amministrativa.it` | SSL CA error | ✅ 33.583 char (era problema CA store sandbox) |
| ENEA `www.enea.it` | SSL error | ✅ 36.086 char |
| INGV terremoti `terremoti.ingv.it` | SSL error | ✅ 34.419 char con lista terremoti realtime; i dati si leggono gratis dalle API FDSN (`webservices.ingv.it`) |

**Siti che restano inaccessibili anche con Firecrawl:**

| Sito | Motivo | Note |
|---|---|---|
| **Geoportale Nazionale MASE** (`gn.mase.gov.it`) | WAF aggressivo (Access Denied 207 byte) | Sicurezza lato server, non risolvibile lato client |
| **Cassazione SentenzeWeb** (`italgiure.giustizia.it`) | Timeout 30s (HTTP 408) | Sito raggiungibile ma lento; aumentare `timeout: 60000` nel JSON request o retry |
| ~~Comune Genzano~~ (`www.comune.genzanodiroma.rm.it`) | ~~DNS resolution failed~~ | 🟢 **Dal 07/12/2026 risponde** (verificato con `curl`): il Piano di Protezione Civile Comunale in PDF è su questo dominio, e il vecchio indirizzo `comune.genzanodiroma.roma.it/sites/comune.genzanodiroma.roma.it/files/…` dà 404 |
| **USR Lazio** (`www.lazio.istruzione.it`) | ECONNREFUSED | Server offline; cercare endpoint alternativo |
| ~~protezionecivile.regione.lazio.it~~ | ~~ECONNREFUSED~~ | 🔴 **AGGIORNAMENTO 14/10/2026**: il vecchio dominio rimanda alla **home** del portale `www.regione.lazio.it/protezione-civile` per **qualunque** percorso (bollettini, Centro Funzionale, normativa, PDF): un link profondo porta il cittadino alla home e non alla pagina citata. I link del sito puntano alle pagine del portale `www.regione.lazio.it/protezione-civile/…` (sweep del 14/10/2026: bollettini e allertamenti, `centro-funzionale-regionale/bollettini-rischi-incendi`, `centro-funzionale-regionale`, `normativa`, tabella delle zone DGR 865/2019 in `sites/default/files/box-allegati-protezione-civile/2026/`). Sul vecchio host resta solo l'area riservata delle organizzazioni (`/organizzazioni/frontend/web/`), che si lascia com'è. Una pagina nuova si verifica con `curl -L` prima di linkarla (la home non è mai un sostituto valido di una pagina specifica) |

**Comando Firecrawl via MCP**: `mcp__firecrawl__firecrawl_scrape` sul PC (server `firecrawl`), `mcp__Firecrawl__firecrawl_scrape` con il connettore delle sessioni cloud; una pagina per chiamata, con `onlyMainContent: true`.

**Comando Firecrawl via curl** (qualsiasi sessione con la chiave nell'ambiente):

```bash
curl -s -X POST https://api.firecrawl.dev/v1/scrape \
  -H "Authorization: Bearer $FIRECRAWL_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url": "<URL>", "formats": ["markdown"], "onlyMainContent": true, "timeout": 30000}'
```

**Rassegna normativa (dal 21/10/2026):** `scripts/normativa-watcher.py` legge notizie e comunicati stampa del Dipartimento dal file JSON pubblico della pagina «Attualità», con le date e senza crediti; prima leggeva la home e l'Area stampa con Firecrawl, a credito e senza date. Il workflow `normativa-watcher.yml` non usa più il segreto `FIRECRAWL_API_KEY`.

## Playwright MCP — browser automation per smoke test post-deploy

🟢 **Installato 19 maggio 2026** come MCP server stdio scope user. Niente API key.

⚠️ **Riconfigurato 21 maggio 2026 — usa il Google Chrome di sistema (non il browser-bundle).** Su **Ubuntu 26.04** il browser-bundle di Playwright NON è installabile: `npx playwright install chromium` fallisce con `ERROR: Playwright does not support chromium on ubuntu26.04-x64` (vale anche per playwright 1.60). Per questo il vecchio server `@executeautomation/playwright-mcp-server` andava in `✗ Failed to connect`. Fix applicato (persistente in `~/.claude.json`, scope user):

```bash
claude mcp remove playwright -s user
claude mcp add playwright -s user -- npx -y @playwright/mcp@latest --browser chrome --no-sandbox
claude mcp list   # deve mostrare: playwright ... ✓ Connected
```

Ora usa il **Google Chrome di sistema** (`/usr/bin/google-chrome-stable`, Chrome 141; headless verificato su Normattiva). Browser disponibili sulla macchina: `google-chrome-stable` (deb) e `chromium` (snap). **I tool `mcp__playwright__*` (e `mcp__firecrawl__*`) compaiono nella sessione solo dopo un riavvio di Claude Code** (gli MCP si agganciano all'avvio). Insieme a Firecrawl (JS-render + anti-bot + SSL) coprono la lettura *verbatim* dei siti istituzionali, incluse le pagine dinamiche con click (es. scheda "Aggiornamenti all'atto" di Normattiva) — utile per la verifica normativa anti-allucinazione.

**Quando usare Playwright al posto di WebFetch/Firecrawl:**

- **Smoke test live post-deploy**: clic veri sui bottoni, scroll fino a certi elementi, verifica che JS lato client esegua, screenshot di pagine specifiche.
- **Test interattivi del FAB accessibilità**: aprire il dialog, cambiare contrasto, verificare che il sito si ridipinga.
- **Verifica funzionamento moduli JS** (assistente, Pagefind, glossario inline) con browser reale.
- **Reproduce bug visual-only** che `pc-deploy-validator` (HTTP-only) e Lighthouse non catturano.

**Quando NON usare Playwright:**

- Per leggere contenuto testuale di una pagina (usa WebFetch, molto più veloce; se WebFetch è bloccato, la skill `browser-locale`; Firecrawl solo per ultimo, § in cima).
- Per audit accessibility (usa Lighthouse + axe-core, sono specifici).

**Integrazione con agent esistenti:**
- `pc-deploy-validator` (Bash-only oggi) può aggiungere uno step opzionale di smoke test interattivo prima dell'OK al merge.
- `browser-qa` skill globale ECC trova qui il backend operativo concreto.

**Nelle sessioni cloud (dal 07/10/2026)** il server MCP non c'è: si usa la libreria Python di Playwright con il Chromium preinstallato (`executable_path='/opt/pw-browsers/chromium'`). Il browser deve uscire dal proxy dell'ambiente (`proxy={'server': os.environ['HTTPS_PROXY']}`) e fidarsi della sua autorità di certificazione: se compare `ERR_CERT_AUTHORITY_INVALID`, si importano i certificati di `/root/.ccr/ca-bundle.crt` nel registro NSS dell'utente (`certutil -A -d sql:$HOME/.pki/nssdb -t "C,," -n <nome> -i <certificato>`, pacchetto `libnss3-tools`; un certificato per volta se il bundle ne contiene più d'uno). 🔴 Mai `ignore_https_errors`: disattiverebbe la verifica TLS. Con questo assetto il 07/10/2026 si è letto il sito del Ministero della Salute, protetto da un servizio anti-bot, e si sono misurate le pagine del sito pubblicato. Lo usano `pc-visitatore-reale`, `pc-collaudo-funzionale`, `pc-prestazioni` e `pc-verifica-visiva`.

---

## MinerU — estrazione di PDF ostici (OCR + tabelle) in Markdown

🟢 **Installato 23/05/2026** come tool **locale** (richiesta utente). Converte PDF difficili — **scansioni (OCR), tabelle dense, atti istituzionali a più colonne** — in Markdown/JSON puliti da cui redigere articoli. Gratuito, open source (AGPL-3.0). Gira **solo in locale sul PC** (PyTorch ~5,7 GB), **non** su sessione cloud né in CI.

- **Dove:** venv dedicato `~/.mineru-venv` (MinerU 3.1.15). Python 3.12 via `uv` (il sistema ha solo Python 3.14, troppo nuovo per PyTorch). Modelli OCR/layout (~1,1 GB) in `~/.cache/huggingface`.
- **Comando (backend `pipeline`, CPU, offline dopo il primo download):**
  ```bash
  MINERU_DEVICE_MODE=cpu HF_HUB_OFFLINE=1 ~/.mineru-venv/bin/mineru -p file.pdf -o cartella_output -b pipeline
  ```
  Output in `cartella_output/<nome>/auto/<nome>.md` (+ JSON struttura, PDF con layout). ~1-2 min per 4 pagine su CPU.
- **Rete:** serve **solo la prima volta** per scaricare i modelli (già fatto, con sandbox off perché HuggingFace non è nell'allowlist locale). Dopo, con `HF_HUB_OFFLINE=1`, gira **senza rete** anche in sandbox normale.
- **Quando usarlo (non come tuttofare):** solo per i PDF che gli strumenti leggeri non leggono. Per i PDF già testuali (Normattiva, GU, la maggior parte) bastano `pdftotext` o `pdfplumber`, in locale. **NON** metterlo nei workflow CI (i parser bollettini usano `poppler`, leggeri e sufficienti). È un tool **attivato in sessione da Claude**, non un'automazione schedulata.
- **Dopo l'estrazione**: redigere l'articolo in stile AGID come al solito (gate `pc-article-reviewer`). Micro-refusi OCR (è→e, il→i1) si correggono in rilettura. Collaudato sull'ordinanza Infiorata (PDF scansionato): estrazione fedele di testata, dispositivo e regole di viabilità via per via.

---

## Sandbox CLOUD vs sandbox LOCALE — non sono la stessa cosa

🟢 **AGGIORNAMENTO 16/08/2026 — le sessioni cloud con agent proxy SCARICANO da Wikimedia.** Verifica sul campo (articolo "Oltre la manichetta" + dossier "L'acqua non basta", pubblicati con 6 foto Commons scaricate interamente da una sessione cloud): l'ambiente **Claude Code Remote gestito** (container con variabile `HTTPS_PROXY` e CA bundle in `/root/.ccr/`) instrada l'HTTPS in uscita attraverso un **agent proxy** e NON applica la vecchia whitelist `host_not_allowed` documentata sotto. Da questo ambiente funzionano sia l'**API di ricerca di Commons** (`commons.wikimedia.org/w/api.php`) sia il **download dei file** (`Special:FilePath` e `upload.wikimedia.org`). Tre accorgimenti obbligatori:

1. **User-Agent identificativo** su ogni `curl` (es. `-A "PCGenzanoBot/1.0 (https://www.protezionecivilegenzano.it/)"`): senza UA Wikimedia risponde 429.
2. **Rate limit severo**: aspettarsi comunque molti **429** anche con UA. Retry con backoff lungo (20-25 s tra i tentativi, 10-15 s tra un file e l'altro): con 3-5 tentativi per file i download passano.
3. **Thumbnail solo a larghezze standard** su `upload.wikimedia.org` (es. `1920px-`): larghezze arbitrarie possono dare 400. In alternativa usare `Special:FilePath/<File>?width=1800`.

Restano validi tutti i gate editoriali: Read multimodale di ogni foto prima di alt/caption, licenza libera verificata via `extmetadata` (LicenseShortName + Artist), fascia blu con `applica-fascia-foto.sh` (Pillow installabile al volo con `pip install pillow`; i font Liberation sono già nel container). **Testata solo Wikimedia/Commons**: NASA/USGS/NOAA/stock non sono state riprovate da questo ambiente — verificarle alla prima occasione prima di darle per scontate. La tabella e i limiti qui sotto restano validi per le **vecchie sessioni cloud senza agent proxy** (se ancora incontrate) e come contesto storico.

⚠️ **Distinzione critica scoperta il 9 maggio 2026** (test diretto sui domini di rete dalla sessione cloud dell'epoca, senza agent proxy):

Tutto quanto descritto sopra (file `.claude/settings.local.json` + tabella delle 7 fonti foto) **vale solo per la sandbox LOCALE** — quella di Claude Code CLI eseguito sul PC dell'utente. Le sessioni di Claude Code **CLOUD** (mobile, web, agent GitHub-integrato) hanno una whitelist di rete **completamente diversa**, gestita lato Anthropic, **non modificabile dall'utente**, indipendente dal `.claude/settings.local.json` (che è in `.gitignore` e quindi non viene letto in cloud).

### Whitelist effettiva sandbox CLOUD (testata 2026-05-09)

| Dominio | Stato cloud | Note |
|---|---|---|
| `github.com` | ✅ 200 | clone, push (ma il push avviene via GitHub MCP server interno, non curl) |
| `raw.githubusercontent.com` | ✅ 301 | lettura file singoli da repo pubblici |
| `pypi.org`, `files.pythonhosted.org` | ✅ 200 | `pip install` funziona |
| `registry.npmjs.org` | ✅ 200 | `npm install` funziona |
| `archive.ubuntu.com` | ✅ 200 | `apt update` funziona (ma serve sudo) |
| `api.github.com` | ❌ 403 | bloccato — usare i tool MCP `mcp__github__*` |
| **TUTTE le 14 sorgenti foto** (Wikimedia, NASA, USGS, NOAA, Pexels, Pixabay, Unsplash) | ❌ 403 `host_not_allowed` | **superato per Wikimedia** negli ambienti CCR con agent proxy (vedi aggiornamento 16/08/2026 in testa alla sezione); le altre fonti restano da ritestare |
| `deb.debian.org` | ❌ 403 | bloccato |

### Conseguenza operativa

Nelle **vecchie sessioni cloud senza agent proxy** le foto inline `{{< foto >}}` da fonti esterne (Wikimedia/NASA/USGS/NOAA/stock) non potevano essere scaricate e la procedura `pc-image-fixer` (WebFetch + curl + applica-fascia) funzionava solo dal Claude Code CLI sul PC dell'utente. **Negli ambienti Claude Code Remote con agent proxy il flusso funziona anche in cloud, almeno per Wikimedia** (aggiornamento 16/08/2026 in testa alla sezione): prima di rinunciare alle foto da una sessione cloud, testare il download con UA + backoff.

Quattro flussi praticabili:

0. **Cloud CCR con agent proxy (dal 16/08/2026)**: ricerca via API Commons → download con UA + backoff → `pip install pillow` → `applica-fascia-foto.sh` → Read multimodale → shortcode `{{< foto >}}`. Collaudato end-to-end.

1. **Locale (PC)**: l'utente apre Claude Code CLI sul PC → l'agent `pc-image-fixer` fa tutto. Sandbox sbloccata via `.claude/settings.local.json`.
2. **Cloud + utente che fornisce la foto**: l'utente carica/incolla un file immagine già scaricato → la sessione cloud lo legge dal filesystem temporaneo, applica fascia blu (Pillow è installabile via pip che è whitelistato), inserisce shortcode. Niente download esterno richiesto.
3. **Workflow CI**: il workflow `scarica-foto-automatica.yml` su GitHub Actions ha **rete libera** (runner Ubuntu standard) e può scaricare da qualsiasi fonte. Lo step 2 (`auto-cover-mancanti.py`) genera comunque la cover tipografica banner per ogni articolo con `image: ""`. Lo step 1 (download foto inline) era basato sui marker `# TODO-foto-*` che sono **banditi** dal 3 maggio 2026 (CLAUDE.md punto 9): non c'è quindi un meccanismo CI per le foto inline.

### 🔴 Uno strumento che manca si installa, non si dichiara mancante (17/10/2026)

Istruzione dell'utente: *«tu sai fare tutto e devi farlo senza giustificazioni»*. Nessun controllo del repository si salta e nessun lavoro si consegna con «qui non si installa». Se manca uno strumento (Hugo, dizionario hunspell, Playwright, PyMuPDF, poppler, LibreOffice, node, qualsiasi pacchetto), lo si procura **prima** di andare avanti, in quest'ordine, passando al successivo solo se il precedente fallisce davvero:

1. `apt-get update` e poi `apt-get install -y <pacchetto>` (senza `update` l'installazione fallisce: è l'errore del 17/10/2026);
2. `pip install --break-system-packages <pacchetto>` o `npm install`;
3. download del binario o dei dati dalla fonte ufficiale (release GitHub del progetto, repository ufficiale) in una cartella temporanea, con la versione usata dai workflow (per Hugo: `hugo-version` di `deploy.yml`);
4. Chromium già presente in `/opt/pw-browsers/chromium` per tutto ciò che usa un browser (`CHROMIUM_PATH`, `executable_path`), mai `playwright install`.

Solo se tutte e quattro le strade falliscono si scrive che cosa è stato provato, con l'errore esatto di ciascuna, e si esegue il controllo in un altro modo (la CI della PR) **prima** di unire, mai dopo. Uno script del repository che dipende da qualcosa di esterno, se può, se lo procura da solo (modello: `scripts/check-refusi.py`).

### Cosa funziona dalla sandbox cloud

- Lettura/scrittura file del repo (Read, Edit, Write, Bash su file locali).
- Build Hugo (se Hugo è preinstallato) o test sintassi.
- Tool MCP per GitHub (`mcp__github__create_pull_request`, `merge_pull_request`, ecc.).
- `pip install <pacchetto>` e `npm install <pacchetto>` per dipendenze toolchain.
- Pillow installabile al volo per applicare la fascia blu **se la foto sorgente è già nel filesystem**.
- **Correttore ortografico** (`scripts/check-refusi.py`, dal 17/10/2026): se manca il dizionario italiano lo procura da solo (installa `hunspell-it` con `apt-get update` + `apt-get install`, altrimenti scarica il dizionario di LibreOffice in `~/.cache/hunspell`) e installa `spylls` se manca. Nelle sessioni aperte dal cellulare gli agganci di avvio del repository non partono, quindi lo script non può contare su di loro. Per gli altri pacchetti di sistema: `apt-get update` prima di `apt-get install`, altrimenti l'installazione fallisce.

### Cosa NON funziona dalla sandbox cloud

- `curl` o `WebFetch` verso Wikimedia/NASA/USGS/NOAA/Pexels/Pixabay/Unsplash → `403 host_not_allowed`.
- `git push` di file `.claude/settings.local.json` per sbloccare la rete: il file resterà comunque ignorato dalla sandbox cloud (la whitelist è di sistema, non di repo).
- Modificare la whitelist di rete della sessione cloud: non è esposta al codice utente.

### Cosa NON fare

- **Non promettere all'utente cloud-side che si possono scaricare foto da fonti esterne prima di aver testato il download nella sessione corrente**: negli ambienti CCR con agent proxy Wikimedia funziona (16/08/2026), nelle vecchie sandbox cloud no (9 maggio 2026, articolo Giornata dell'Europa). Un test da 5 secondi (`curl` con UA su un file di Commons) evita promesse a vuoto in entrambe le direzioni.
- **Non aggiungere domini di sorgenti foto a `.claude/settings.local.json` come "fix per il cloud"**: il file non viene letto in cloud, resta utile solo in locale.

---

## Sandbox LOCALE — sblocco per fonti foto (configurazione descritta sopra)

Quanto segue vale solo per **Claude Code CLI eseguito sul PC dell'utente**. Per la sandbox cloud vedi sezione precedente.

Claude Code esegue in una sandbox di sicurezza che, di default, blocca:

- chiamate di rete verso domini non in allowlist;
- scrittura file fuori dalla working directory;
- comandi considerati rischiosi (`rm -rf`, `dd`, ecc.).

Per il nostro flusso editoriale serve **rete libera verso le fonti foto** (Wikipedia, Wikimedia Commons, NASA Image Library, USGS) e basta. Tutto il resto resta sandboxato.

## File `.claude/settings.local.json`

In `.gitignore` (preferenza locale, non di repo). Schema completo:

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "permissions": {
    "allow": [
      "WebFetch(domain:*.wikipedia.org)",
      "WebFetch(domain:commons.wikimedia.org)",
      "WebFetch(domain:upload.wikimedia.org)",
      "WebFetch(domain:*.nasa.gov)",
      "WebFetch(domain:earthquake.usgs.gov)",
      "WebFetch(domain:*.usgs.gov)",
      "WebFetch(domain:*.noaa.gov)",
      "WebFetch(domain:weather.gov)",
      "WebFetch(domain:api.pexels.com)",
      "WebFetch(domain:images.pexels.com)",
      "WebFetch(domain:pixabay.com)",
      "WebFetch(domain:cdn.pixabay.com)",
      "WebFetch(domain:api.unsplash.com)",
      "WebFetch(domain:images.unsplash.com)",
      "Bash(curl:*.wikipedia.org/*)",
      "Bash(curl:commons.wikimedia.org/*)",
      "Bash(curl:upload.wikimedia.org/*)",
      "Bash(curl:images-api.nasa.gov/*)",
      "Bash(curl:images-assets.nasa.gov/*)",
      "Bash(curl:earthquake.usgs.gov/*)",
      "Bash(curl:*.noaa.gov/*)",
      "Bash(curl:weather.gov/*)",
      "Bash(curl:api.pexels.com/*)",
      "Bash(curl:images.pexels.com/*)",
      "Bash(curl:pixabay.com/*)",
      "Bash(curl:cdn.pixabay.com/*)",
      "Bash(curl:api.unsplash.com/*)",
      "Bash(curl:images.unsplash.com/*)"
    ]
  },
  "sandbox": {
    "network": {
      "allowedDomains": [
        "*.wikipedia.org",
        "commons.wikimedia.org",
        "upload.wikimedia.org",
        "*.wikimedia.org",
        "images-api.nasa.gov",
        "images-assets.nasa.gov",
        "*.nasa.gov",
        "earthquake.usgs.gov",
        "*.usgs.gov",
        "*.noaa.gov",
        "weather.gov",
        "api.pexels.com",
        "images.pexels.com",
        "pixabay.com",
        "cdn.pixabay.com",
        "api.unsplash.com",
        "images.unsplash.com"
      ]
    }
  }
}
```

**Domini delle 7 fonti foto:**

| Fonte | Domini necessari | API key |
|---|---|---|
| Wikipedia/Wikimedia | `*.wikipedia.org`, `commons.wikimedia.org`, `upload.wikimedia.org` | no |
| NASA | `images-api.nasa.gov`, `images-assets.nasa.gov`, `*.nasa.gov` | no |
| USGS | `earthquake.usgs.gov`, `*.usgs.gov` | no |
| NOAA | `*.noaa.gov`, `weather.gov` | no |
| Pexels | `api.pexels.com`, `images.pexels.com` | sì (gratuita) |
| Pixabay | `pixabay.com`, `cdn.pixabay.com` | sì (gratuita) |
| Unsplash | `api.unsplash.com`, `images.unsplash.com` | sì (gratuita) |

**Servono entrambe le sezioni.** `permissions.allow` autorizza il tool, `sandbox.network.allowedDomains` autorizza la connessione di rete sottostante.

## Fonti istituzionali normative (aggiunta 8 maggio 2026)

Oltre alle fonti foto, l'allowlist include i siti istituzionali italiani ed europei per il **reperimento di normativa, atti, sentenze, ordinanze**, testati e funzionanti via WebFetch. Servono per supportare la stesura di articoli su novità normative e giurisprudenziali della Protezione Civile.

| Categoria | Sito | Domini | Note |
|---|---|---|---|
| Normativa nazionale (testo consolidato) | **Normattiva** | `www.normattiva.it` | Ottimo — ricerca per data/atto/parola |
| Normativa nazionale (Gazzetta Ufficiale) | **GU** | `www.gazzettaufficiale.it` | Ottimo — sommari per data, atti per ELI |
| Atti parlamentari | **Camera dei Deputati** | `www.camera.it` | Ottimo — banca dati ddl, leggi, decreti |
| Atti governativi | **Governo** | `www.governo.it` | Ottimo — comunicati CdM, provvedimenti |
| Normativa regionale Lazio | **Regione Lazio** | `www.regione.lazio.it`, `*.regione.lazio.it` | Ottimo — atti, BURL (settimanali) |
| Normativa regionale Lazio | **Consiglio regionale Lazio** | `www.consiglio.regione.lazio.it` | Ottimo — leggi regionali, atti del Consiglio |
| Giurisprudenza costituzionale | **Corte Costituzionale** | `www.cortecostituzionale.it` | Ottimo — sentenze, archivio storico |
| Giurisprudenza contabile | **Corte dei Conti** | `www.corteconti.it` | Ottimo — sentenze contabili, controllo |
| Giurisprudenza UE | **CURIA** (CGUE) | `curia.europa.eu` | Ottimo — sentenze CGUE + Tribunale UE |
| Giurisprudenza diritti umani | **HUDOC** (CEDU) | `hudoc.echr.coe.int` | Accessibile (JS-heavy, risposta più generica) |
| Diritto UE (sommario) | **EUR-Lex** | `eur-lex.europa.eu` | In allowlist ma SPA JS — solo URL specifiche |
| Normativa PC nazionale | **DPC** | `www.protezionecivile.gov.it` | In allowlist ma SPA JS — non funziona ora |

## Fonti scientifico-tecniche, salute, locali, ministeri (aggiunta 8 maggio 2026, secondo giro test)

Estensione della whitelist con 25 ulteriori siti istituzionali testati e funzionanti, organizzati per area di lavoro tipica della redazione PC.

### Scientifico (rischi naturali, clima, ambiente)

| Sito | Dominio | Uso tipico |
|---|---|---|
| **ISPRA** | `www.isprambiente.gov.it` | Cartografia rischio idrogeologico/sismico, dati ambientali nazionali |
| **CNR-IRPI** | `www.irpi.cnr.it` | Frane, alluvioni, dissesti — rilevante per Castelli |
| **CMCC** | `www.cmcc.it` | Centro euro-Mediterraneo cambiamenti climatici, scenari Lazio |
| **ARPA Lazio** | `www.arpalazio.it` | Qualità aria, allerte ambientali Lazio |
| **ARSIAL** | `www.arsial.it` | Agenzia regionale agricoltura Lazio (fonti agricole + ambientali) |

### Meteo, osservazione Terra, emergenze satellitari

| Sito | Dominio | Uso tipico |
|---|---|---|
| **Copernicus EMS** | `emergency.copernicus.eu` | Mappe satellitari emergenze UE in tempo reale (incendi, alluvioni, siccità) |
| **ECMWF** | `www.ecmwf.int` | Centro europeo previsioni meteo (modelli ensemble) |
| **WMO** | `wmo.int` | Organizzazione Meteorologica Mondiale (severe weather) |

### Salute pubblica e gruppi vulnerabili

| Sito | Dominio | Uso tipico |
|---|---|---|
| **Istituto Superiore di Sanità** | `www.iss.it` | Sorveglianza sanitaria, Piano caldo, autorevole su salute pubblica |
| **ECDC** | `www.ecdc.europa.eu` | Centro europeo controllo malattie, allerte epidemiche |

### Media istituzionali UE (uso editoriale per articoli)

| Sito | Dominio | Uso tipico |
|---|---|---|
| **Commissione Europea — Audiovisual** | `audiovisual.ec.europa.eu` | Foto e video ufficiali della Commissione UE per uso editoriale (Schuman Day, ERCC, rescEU, Canadair, vertici, sedi istituzionali). Termini di riuso "Commission reuse policy" — citare sempre © European Union + anno + autore. Whitelist aggiunta 2026-05-09 dopo articolo Giornata dell'Europa. **Nota**: spesso le stesse foto sono già su Wikimedia Commons con licenze esplicite (CC/PD), preferirle quando disponibili (es. foto VOA in PD o foto EU rilasciate CC BY 4.0). |

### Forze operative del Sistema PC

| Sito | Dominio | Uso tipico |
|---|---|---|
| **Vigili del Fuoco** | `www.vigilfuoco.it`, `opendata.vigilfuoco.it` | VVF nazionale, statistiche interventi, comunicati; portale Open Data (dataset aperti su interventi di soccorso) |
| **ANPAS** | `www.anpas.org` | Pubbliche assistenze, partner DPC su "Io non rischio" |
| **Carabinieri** | `www.carabinieri.it` | Arma dei Carabinieri (Carabinieri Forestali, ordine pubblico in emergenza) |

### Enti territoriali area Genzano

| Sito | Dominio | Uso tipico |
|---|---|---|
| **Città Metropolitana Roma** | `www.cittametropolitanaroma.it` | Atti CM Roma (PC area metropolitana) |
| **ASL Roma 6** | `www.aslroma6.it` | ASL competente Genzano (118, ondate calore, sanità locale) |

### Ministeri

| Sito | Dominio | Uso tipico |
|---|---|---|
| **Min. Istruzione e Merito (MIM)** | `www.mim.gov.it` | Ed. civica, D.M. 183/2024, sicurezza scolastica |
| **Min. Cultura** | `www.cultura.gov.it` | Tutela patrimonio in emergenza |
| **Min. Infrastrutture e Trasporti** | `www.mit.gov.it` | Infrastrutture critiche, dighe, sicurezza trasporti |

### Statistiche, open data, cartografia

| Sito | Dominio | Uso tipico |
|---|---|---|
| **ISTAT** | `www.istat.it` | Demografia, popolazione vulnerabile per Comune |
| **dati.gov.it** | `www.dati.gov.it` | Portale nazionale open data PA |
| **dati.lazio.it** | `dati.lazio.it` | Open data Regione Lazio (406 dataset) |
| **OpenCoesione** | `opencoesione.gov.it` | Monitoraggio fondi pubblici (PNRR, fondi europei PC) |
| **Geoportale Lazio** | `geoportale.regione.lazio.it` | Cartografia regionale (256 layer, WMS/WFS/WCS) |
| **OpenStreetMap** | `www.openstreetmap.org` | Mappa libera, base per mappe del sito |

### Educazione e ricerca didattica

| Sito | Dominio | Uso tipico |
|---|---|---|
| **INDIRE** | `www.indire.it` | Ricerca educativa, materiali didattici PC per scuole |

**Nessuna API key richiesta** per nessuna di queste fonti.

### Siti testati che NON funzionavano via WebFetch (status aggiornato 19 maggio 2026)

🟢 **Aggiornamento maggio 2026**: dopo l'installazione di Firecrawl MCP, **13 dei 18 siti** precedentemente bloccati sono ora leggibili tramite il canale Firecrawl (vedi sezione "Firecrawl MCP" in cima al file). Vincolo: ogni pagina costa un credito, e dal 21/10/2026 Firecrawl si usa solo dopo WebFetch e i canali gratuiti (§ in cima al file). Lista completa:

| Sito | Causa originale (WebFetch) | Status ora |
|---|---|---|
| **DPC** (`www.protezionecivile.gov.it`) | Solo "Loading..." (SPA JS) | 🟢 dal 21/10/2026 gratis dal `page-data.json` di ogni pagina; Firecrawl OK (11.458 char) |
| **EUR-Lex** (`eur-lex.europa.eu`) | Contenuto vuoto (SPA JS) | 🟢 Firecrawl OK (6.085 char) |
| **DG ECHO** (`civil-protection-humanitarian-aid.ec.europa.eu`) | Solo language selector (SPA JS) | 🟢 Firecrawl OK (pagine interne) |
| **UNDRR** (`www.undrr.org`) | HTTP 403 Forbidden anti-bot | 🟢 Firecrawl OK (13.204 char) |
| **OCHA** (`www.unocha.org`) | HTTP 403 Forbidden anti-bot | 🟢 Firecrawl OK (25.285 char) |
| **Crusca** (`accademiadellacrusca.it`) | HTTP 403 Forbidden anti-bot | 🟢 Firecrawl OK (12.386 char) |
| **Europeana** (`www.europeana.eu`) | HTTP 403 Forbidden anti-bot | 🟢 Firecrawl OK (22.147 char) |
| **Library of Congress** (`www.loc.gov`) | HTTP 403 Forbidden anti-bot | 🟢 Firecrawl OK (18.056 char) |
| **Senato** (`www.senato.it`) | HTTP 403 Forbidden anti-bot | 🟢 Firecrawl OK (17.303 char) |
| **Quirinale** (`www.quirinale.it`) | HTTP 403 Forbidden anti-bot | 🟢 Firecrawl OK (7.712 char) |
| **Giustizia Amministrativa** (`www.giustizia-amministrativa.it`) | SSL CA error (CA giustizia non in sandbox) | 🟢 Firecrawl OK (33.583 char) — era problema CA store sandbox locale, non server |
| **ENEA** (`www.enea.it`) | SSL CA error | 🟢 Firecrawl OK (36.086 char) |
| **terremoti.ingv.it** | SSL CA error | 🟢 Firecrawl OK (34.419 char, lista terremoti realtime) |
| **Cassazione SentenzeWeb** (`www.italgiure.giustizia.it`) | SSL CA error | 🟡 Firecrawl raggiunge ma va in timeout 30s (HTTP 408). Possibile con `timeout: 60000` + retry |
| **Geoportale Nazionale MASE** (`gn.mase.gov.it`) | HTTP 403 Forbidden anti-bot | ❌ Firecrawl bloccato da WAF aggressivo (Access Denied 207 byte). Server-side hard-block |
| **Parco Castelli Romani** (`www.parcocastelliromani.it`) | SSL CA error | ❓ Non testato post-Firecrawl, probabilmente OK come gli altri SSL CA |
| **Comune Genzano** (`www.comune.genzanodiroma.rm.it`) | ECONNREFUSED | 🟢 Dal 07/12/2026 risponde di nuovo (verificato con `curl`); i file del sito comunale si linkano su questo dominio |
| **USR Lazio** (`www.lazio.istruzione.it`) | ECONNREFUSED | ❌ Server offline; cercare endpoint alternativo |
| ~~protezionecivile.regione.lazio.it~~ | ~~ECONNREFUSED~~ | 🔴 Dal 14/10/2026 rimanda alla home di `www.regione.lazio.it/protezione-civile` per ogni percorso: si linkano le pagine del nuovo portale (vedi nota nella tabella sopra) |

**Pattern interpretativi:**
- **SPA JS** (DPC, EUR-Lex, DG ECHO): risolto da Firecrawl che renderizza Chromium headless lato server.
- **403 anti-bot**: risolto da pool di proxy + browser fingerprint reali di Firecrawl.
- **SSL CA error**: era problema della sandbox locale Claude Code (CA store incompleto), non del server. Firecrawl ha CA store completo.
- **DNS failure / ECONNREFUSED**: il server è davvero down o ha cambiato URL — nessun canale lo risuscita.
- **WAF aggressivo** (MASE Geoportale): firewall server-side che blocca anche Firecrawl. Hard-block, niente da fare lato client.

### Cosa funziona bene via WebFetch

- Aprire un **atto specifico** se si ha l'URL diretta (Normattiva URN, GU ELI, sentenza per anno+numero).
- Aprire il **sommario di una GU per data nota** (`https://www.gazzettaufficiale.it/gazzetta/serie_generale/caricaDettaglio?dataPubblicazioneGazzetta=AAAA-MM-GG&numeroGazzetta=NNN`).
- Aprire un **numero specifico di BURL Lazio** (già usato per il regolamento SAFOR-PROCIV, BURL 36 e 37 di maggio 2026).
- Aprire la **homepage tematica** del Consiglio regionale Lazio o della Corte Costituzionale per scorrere le ultime delibere/sentenze.

### Cosa NON funziona via WebFetch

- **Riempire form di ricerca** dinamici (Normattiva, GU, BURL hanno motori di ricerca client-side che WebFetch non sa azionare). Il workaround è aprire URL specifiche o scorrere sommari per data.
- **Renderizzare SPA JavaScript** (DPC, EUR-Lex). Il workaround è cercare endpoint REST/API o pagine HTML statiche alternative.
- **Senato** (`www.senato.it`) e **Quirinale** (`www.quirinale.it`): rispondono **HTTP 403 Forbidden** (anti-bot lato server, non risolvibile dall'allowlist client).
- **Giustizia Amministrativa** (`www.giustizia-amministrativa.it`) e **Cassazione SentenzeWeb** (`www.italgiure.giustizia.it`): **errore certificato SSL** (CA della giustizia italiana non riconosciuta). Non risolvibile da allowlist; servirebbe `curl --insecure` o un browser reale.

### Workflow tipico per "ultime N normative PC"

1. **Identificare la finestra temporale** (es. ultime 5 GU, ultimo BURL Lazio, ultimo trimestre di sentenze CC).
2. **Aprire i sommari** in parallelo (URL stabili — una WebFetch per numero).
3. **Filtrare gli atti PC** dai sommari (titolo + ente emanante).
4. **Restituire la lista** con titolo, fonte, data, link diretto.
5. Se servono i **testi completi**, aprire le URL specifiche dei singoli atti.

⚠️ **Affidabilità**: WebFetch passa il contenuto a un modello fast che lo riassume. Per atti dove **ogni parola conta** (numeri di articolo, date, importi, soglie), conviene **verificare il testo originale** sul link riportato. La trascrizione è un punto di partenza, non la fonte di verità finale.

## Procedura iniziale (una sola volta per repo)

1. Verifica se il file esiste: `cat .claude/settings.local.json 2>/dev/null`.
2. Se non esiste, crealo con il contenuto sopra.
3. Se esiste con altri contenuti, aggiungi i due blocchi mantenendo il resto.
4. **Riavvia Claude Code**: la sandbox legge il file all'avvio della sessione, non dinamicamente. Senza riavvio le modifiche non hanno effetto.

Una volta riavviato, dura per tutte le sessioni successive in questo repo.

## Quando lo sblocco serve

- Vuoi vedere l'immagine **prima del push** per verificare la fascia blu istituzionale.
- Vuoi inserire **più immagini nel corpo** di un articolo (il workflow `scarica-foto-automatica.yml` gestisce solo la copertina via marker).
- Stai facendo una **passata di revisione** di articoli precedenti per arricchirli.

## Quando NON serve

Il workflow `.github/workflows/scarica-foto-automatica.yml` step 2 (`auto-cover-mancanti.py`) gira sempre al push e genera la cover tipografica banner per articoli con `image: ""`. Niente sandbox locale richiesta per la cover banner.

Il marker `# TODO-foto-*` (ex meccanismo step 1 del workflow) è **bandito dal 3 maggio 2026** (CLAUDE.md punto 9): per inserire foto inline nel corpo articolo da fonti ufficiali si usa l'agent `pc-image-fixer` (procedura WebFetch + curl + applica-fascia + shortcode `{{< foto >}}`). Da Claude Code locale serve l'allowlist domini in `.claude/settings.local.json` per WebFetch + curl.

## Aggiungere un nuovo dominio

Quando si introduce uno script `foto-da-NUOVA.sh` (es. Copernicus, NOAA, EUMETSAT — vedi regola `05-github-aruba-deploy.md` "Aggiungere una nuova fonte"):

1. Aggiungi i domini in **entrambi** i blocchi (`permissions.allow` e `sandbox.network.allowedDomains`).
2. Aggiorna la tabella in `MANUALE-SITO.md` Parte 14.3 con il nuovo dominio.
3. Aggiorna `ALLOWED_SCRIPTS` del workflow `scarica-foto-automatica.yml` con il nuovo script.
4. Riavvia Claude Code.

## Cosa NON mettere

- **Token, credenziali, API key**: il file è in `.gitignore` ma per disciplina non ci mettiamo segreti. Vanno in variabili d'ambiente OS o GitHub secrets.
- **Domini privati** (intranet, gestionali del Comune): la sandbox è uno strato di difesa, non si apre "tanto perché".
- **`*` come allowlist generica**: meglio aggiungere domini specifici man mano che servono.

## Troubleshooting

**"Host not in allowlist" da `curl`**: hai modificato il file ma non hai riavviato Claude Code. La sandbox legge il file solo all'avvio.

**`WebFetch` chiede ancora il permesso ogni volta**: hai messo il dominio solo in `sandbox.network.allowedDomains`, manca in `permissions.allow`. Aggiungilo in entrambi.

**Il file non viene letto**: verifica il path. Deve essere `.claude/settings.local.json` nella **root del repo**, non in sottocartelle. Verifica anche che il JSON sia valido: `python3 -m json.tool .claude/settings.local.json`.

## Riferimenti

- `MANUALE-SITO.md` Parte 14 — versione lunga della stessa documentazione, in italiano operativo.
- `CLAUDE.md` regola 14 — sintesi.
- `scripts/foto-da-wikipedia.sh`, `foto-da-nasa.sh`, `foto-da-usgs.sh`, `foto-da-noaa.sh`, `foto-da-pexels.sh`, `foto-da-pixabay.sh`, `foto-da-unsplash.sh` — gli script che usano questi domini (7 fonti totali).
- `.github/workflows/scarica-foto-automatica.yml` — il workflow CI che fa lo stesso lavoro su GitHub Actions (rete libera, niente sandbox).
