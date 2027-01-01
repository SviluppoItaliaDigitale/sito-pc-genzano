_[Indice manuale](README.md)_

# Parte 34 — Catalogo dei giochi (`/catalogo-giochi/`)

Da maggio 2026 il sito ha la sezione `/catalogo-giochi/`, **catalogo informativo** dei 34 giochi educativi della sicurezza. Affianca — non sostituisce — l'**Arena PC Genzano** (`/giochi/`), la webapp interattiva con badge e progressi.

Questa parte del manuale spiega cosa contiene il catalogo, perché esiste in parallelo all'Arena, come è generato dal manifest del Coach come fonte unica di verità, e come aggiungere o modificare una scheda.

---

## 34.1 Cosa è il catalogo e perché esiste

Il **catalogo dei giochi** è la pagina istituzionale informativa di ogni gioco. Per ogni gioco contiene una **scheda Markdown** con frontmatter AGID, breadcrumb, descrizione didattica, indicazioni di accessibilità, riferimenti normativi per l'Educazione Civica e un bottone CTA che apre il gioco interattivo.

L'**Arena PC Genzano** (`/giochi/`) è invece il **launcher interattivo**: griglia colorata, sistema di badge, progressi salvati nel browser, skin selezionabili. È pensata per chi vuole giocare subito.

| Pagina | Pubblico tipico | Vincoli tecnici |
|---|---|---|
| `/giochi/` (Arena) | Bambini, ragazzi, famiglie che vogliono **giocare subito** | Webapp HTML+JS statica, richiede browser moderno |
| `/catalogo-giochi/` (catalogo) | **Docenti, genitori, motori di ricerca, screen reader user** che vogliono capire prima di giocare | Pagina Hugo istituzionale, WCAG 2.2 AA, AGID, indicizzabile |

Le due pagine si linkano a vicenda: l'Arena ha un bottone "Vai al catalogo informativo dei giochi" sotto la lead; il catalogo ha un richiamo all'Arena nel paragrafo di apertura.

**Perché esiste questa duplicazione:** l'audit ChatGPT del 28 maggio 2026 ha rilevato che i giochi erano accessibili solo come webapp JS in `static/giochi/`, senza una pagina informativa per docenti, genitori e motori di ricerca. La webapp è ottima per chi gioca, ma non basta per chi cerca di **capire** cosa offre il sito e con quale valore didattico. La scheda del catalogo riempie quel buco.

---

## 34.2 Struttura della pagina hub `/catalogo-giochi/`

Hub `content/catalogo-giochi/_index.md` con `layout: "list"`. Contiene:

1. **Intro** che spiega cosa è il catalogo e rimanda all'Arena
2. **Indice per fascia** con ancore di sezione:
   - `#infanzia` (10 giochi, 3-6 anni)
   - `#primaria` (14 giochi, 6-11 anni)
   - `#ragazzi` (10 giochi, 11-19 anni e oltre)
3. Per ogni fascia: durata media, lingua, lista di tutti i giochi con:
   - nome del gioco (link alla scheda)
   - prima riga della regola
   - doppio link "Apri la scheda" + "Gioca subito"
4. **Per i docenti** — riferimento al D.M. 183/2024 (Educazione Civica) + link interni a percorsi didattici e schede stampabili
5. **Accessibilità complessiva** — riassunto degli standard rispettati

---

## 34.3 Struttura uniforme di ogni scheda gioco

Ogni scheda `content/catalogo-giochi/<slug>.md` segue **dieci sezioni AGID** in ordine fisso:

| # | Sezione | Contenuto |
|---|---|---|
| 1 | Intro istituzionale | "**Nome** è un gioco educativo gratuito del **Gruppo Comunale Volontari** di PC Genzano…" — Gruppo come soggetto |
| 2 | A chi è rivolto | Fascia, età, durata, modalità, lingua |
| 3 | In una frase | Blockquote con la **regola** dal manifest del Coach |
| 4 | Come si gioca | Lista numerata dai bullet `come` del manifest |
| 5 | Apri il gioco interattivo | CTA shortcode `bottone-gioco` che linka a `/giochi/<fascia>/<slug>/` |
| 6 | Approfondisci sul sito | Linkografia interna dal campo `teoria` del manifest |
| 7 | Accessibilità | WCAG 2.2 AA, tastiera, TTS, pittogrammi ISO 7010 / ARASAAC, contrasto, focus, `prefers-reduced-motion` |
| 8 | Per i docenti | Riferimento D.M. 183/2024 (Educazione Civica, 33 ore annuali) + link interni |
| 9 | Licenza | CC BY-NC-SA 4.0, con clausola pittogrammi ARASAAC |
| 10 | Altri giochi della stessa fascia | Link al filtro `/catalogo-giochi/#<fascia>` |

**Tono:** descrittivo-funzionale, **non narrativo**. La scheda è un riferimento istituzionale, non un racconto. Il gate AGID standard `pc-article-reviewer` va invocato sulle modifiche **al testo libero** delle schede, non sulle parti generate dal manifest (regola, come, teoria — viene tutto direttamente dal Coach).

---

## 34.4 Frontmatter AGID

Esempio dalla scheda `acchiappa-pericolo.md`:

```yaml
---
title: "Gioco: Acchiappa il Pericolo"
description: "Scheda del gioco Acchiappa il Pericolo (3-6 anni): tocca SOLO le cose pericolose."
image: ""
image_alt: ""
date: 2026-05-28
draft: false
type: "catalogo-giochi"
layout: "single"
toc: false
tts: true
fascia: "infanzia"
fascia_eta: "3-6 anni"
fascia_label: "Infanzia"
durata: "circa 5 minuti"
gioco_url: "/giochi/infanzia/acchiappa-pericolo/"
gioco_slug: "acchiappa-pericolo"
tags: ["giochi", "infanzia", "educazione-civica", "scuola"]
sitemap:
  priority: 0.55
  changefreq: monthly
---
```

**Note critiche:**

- `image: ""` + `image_alt: ""` vuoti: la cover tipografica banner viene generata automaticamente da `scripts/auto-cover-mancanti.py` al prossimo deploy (rule 09 § 9, divieto banner col titolo intoccabile).
- `gioco_url` punta al gioco interattivo statico: il render-link hook gestisce correttamente il subpath GitHub Pages (rule 04a § render-link-hook).
- `type: "catalogo-giochi"` permette in futuro di personalizzare il template `_default/single.html` con uno specifico `catalogo-giochi/single.html` (oggi non serve, il default basta).
- `tags` array YAML inline: forma `["giochi", "<fascia>", "educazione-civica", "scuola"]`.

---

## 34.5 Fonte unica di verità: il manifest del Coach

🟢 **Le 34 schede non sono scritte a mano.** Sono generate da `static/giochi/assets/js/coach.js`, dove vive il manifest `CONTENUTI` con:

- `titolo` → nome umano del gioco (es. *"Consigli per Acchiappa il Pericolo"* → *"Acchiappa il Pericolo"*)
- `fascia` → `"infanzia"` | `"primaria"` | `"ragazzi"`
- `regola` → frase chiave (va in *"In una frase"* della scheda)
- `come` → lista bullet (va in *"Come si gioca"*)
- `teoria` → lista `{titolo, url}` (va in *"Approfondisci sul sito"*)

**Perché questa scelta:** il manifest era **già curato** dal Gruppo per il bottone "💡 Consigli per giocare" presente in ogni gioco. Riusarlo come fonte per le schede del catalogo significa: (a) niente informazioni inventate, (b) coerenza automatica fra Coach e scheda, (c) un solo posto da aggiornare se cambia la regola di un gioco.

**Procedura di rigenerazione completa:**

```bash
# 1. estrai il manifest da coach.js → JSON
node /tmp/dump-coach-manifest.js > /tmp/coach-manifest.json

# 2. genera le 34 schede + hub
python3 /tmp/genera-schede-giochi.py
```

I due script (`dump-coach-manifest.js` e `genera-schede-giochi.py`) **non sono nel repo** perché eseguibili da Claude Code on-demand quando serve rigenerare. Sono documentati qui sotto in 34.7 e 34.8 per riferimento.

---

## 34.6 Aggiungere un nuovo gioco al sito (workflow completo)

Quando aggiungi un nuovo gioco interattivo al sito, segui questi passi:

1. **Crea la webapp del gioco** in `static/giochi/<fascia>/<slug>/index.html` (con assets correlati). Convenzione standard del repo: `<body data-coach-game="<slug>">` + `<link rel="stylesheet" href="/giochi/assets/css/coach.css">` + `<script src="/giochi/assets/js/coach.js" defer></script>`.
2. **Aggiungi una voce al manifest `CONTENUTI`** in `static/giochi/assets/js/coach.js`:
   ```js
   '<slug>': {
     fascia: 'infanzia' | 'primaria' | 'ragazzi',
     titolo: 'Consigli per <Nome umano>',
     regola: 'Frase chiave del gioco.',
     come: [
       'Bullet 1.',
       'Bullet 2.',
       'Bullet 3.'
     ],
     teoria: [
       { titolo: 'Pagina del sito pertinente', url: '/percorso/' }
     ]
   },
   ```
3. **Aggiungi il gioco all'area di ricerca**: una riga in `static/giochi/arena/giochi.js`, l'elenco unico (vedi 34.15), più la scheda nell'indice della fascia (`static/giochi/<fascia>/index.html`). Se dà un badge, anche la voce in `CATALOGO` di `assets/js/progressione.js`, con lo stesso nome e la stessa fascia. `python3 scripts/inventario-giochi.py` dice che cosa manca e ferma la PR.
4. **Rigenera la scheda del catalogo** con i due script di 34.5: a quel punto compare una nuova `content/catalogo-giochi/<slug>.md` e l'hub viene aggiornato automaticamente con il nuovo gioco nella sezione di fascia corretta.
5. **Verifica con `pc-article-reviewer`** (sulla nuova scheda + sull'hub aggiornato).
5-bis. **Prova da LIM** (regola `.claude/rules/lim-scuole.md`, dall'01/11/2026): JavaScript entro ECMAScript 2018 (`node scripts/check-sintassi-js.cjs`), `python3 scripts/check-lim.py --pagine /giochi/<fascia>/<slug>/` dopo la build, una partita intera col solo tocco; ogni trascinamento ha un'alternativa a tocco singolo marcata `alternativa-al-trascinamento`; comandi di almeno 44 px; la pagina carica `/css/custom.css` e usa i marcatori delle schermate (`#intro`, `#game`, `#end`), così riceve «Schermo intero» e «Torna al menu». Il riquadro «Pronto per la LIM» compare da solo nei giochi sotto `/giochi/` (lo aggiunge `site-chrome.js`): un gioco fuori da quella cartella va aggiunto a `data/lim.yaml` e a `aggiungiProntoLim`.
6. **Commit + push + PR + merge.** Al deploy, il workflow `scarica-foto-automatica.yml` step 2 genererà la cover tipografica banner automaticamente.

⚠️ **Non bypassare il passo 2 (manifest)**: se aggiungi il gioco senza voce nel Coach, il bottone "💡 Consigli per giocare" non avrà contenuto e il sistema Layer 3 (hint contestuale sugli errori) non funzionerà.

---

## 34.7 Lo script `dump-coach-manifest.js`

Estrae l'oggetto `CONTENUTI` da `coach.js` eseguendolo in un sandbox `vm` di Node.js, e lo stampa come JSON su stdout. Niente modifiche al file originale. Richiede Node ≥ 14.

```javascript
const fs = require('fs');
const vm = require('vm');

const src = fs.readFileSync('/home/user/sito-pc-genzano/static/giochi/assets/js/coach.js', 'utf8');
const match = src.match(/var\s+CONTENUTI\s*=\s*(\{[\s\S]*?\n\s*\};)/);
if (!match) { console.error('Manifest non trovato'); process.exit(1); }

const sandbox = { CONTENUTI: null };
vm.createContext(sandbox);
vm.runInContext('CONTENUTI = ' + match[1].replace(/;$/, ''), sandbox);
console.log(JSON.stringify(sandbox.CONTENUTI, null, 2));
```

**Perché Node e non Python:** il manifest usa apostrofi italiani nelle stringhe (`"Tina la Tartaruga"` con `'`), template letterali, e sintassi JS pulita. Parsare con regex Python è fragile; eseguire come JS in un sandbox è sicuro e robusto.

---

## 34.8 Lo script `genera-schede-giochi.py`

Legge il JSON prodotto da 34.7 e genera le 34 schede + l'hub. La logica è:

1. **Pulisce il titolo:** rimuove i prefissi `Consigli per ` e `Consigli con `, capitalizza la prima lettera se serve.
2. **Compone la description AGID** (≤ 160 char) con il nome del gioco + fascia + prima frase della regola.
3. **Scrive il frontmatter** con tutti i campi di 34.4.
4. **Costruisce il corpo Markdown** in 10 sezioni fisse, usando i campi `regola`, `come` e `teoria` del manifest.
5. **Genera l'hub** raggruppando i giochi per fascia, con ancore `#infanzia`, `#primaria`, `#ragazzi`.

**Mappatura fascia → metadata:**

| Fascia | Età | Durata stimata | Scuola | Lingua |
|---|---|---|---|---|
| infanzia | 3-6 anni | circa 5 minuti | scuola dell'infanzia | italiano semplice |
| primaria | 6-11 anni | circa 10 minuti | scuola primaria | italiano standard |
| ragazzi | 11-19 anni e oltre | circa 15 minuti | scuola secondaria di primo e secondo grado | italiano standard |

La mappatura è dentro il dict `FASCIA_META` dello script: per cambiare durate o etichette basta editarlo e rilanciare.

---

## 34.9 Shortcode `bottone-gioco`

Il CTA "Apri il gioco" è uno shortcode dedicato in `themes/flavour-pcgenzano/layouts/shortcodes/bottone-gioco.html`:

```go-html-template
{{- $url := .Get "url" | strings.TrimPrefix "/" | relURL -}}
{{- $testo := .Get "testo" -}}
<p class="bottone-gioco-wrap">
  <a class="btn btn-primary btn-lg" href="{{ $url }}" role="button"
     aria-label="{{ $testo }} (si apre nella stessa scheda)">
    <i class="bi bi-play-circle-fill me-2" aria-hidden="true"></i>{{ $testo }}
  </a>
</p>
```

**Uso nelle schede:**

```markdown
{{< bottone-gioco url="/giochi/infanzia/acchiappa-pericolo/" testo="Apri «Acchiappa il Pericolo»" >}}
```

**Perché non Markdown puro con attribute syntax:** Goldmark in Hugo non supporta `{.btn .btn-primary}` sui link inline (rule 04a). HTML grezzo con `href="/giochi/..."` invece **rompe il subpath GitHub Pages** (`/sito-pc-genzano/giochi/...`). Lo shortcode applica `relURL` con `strings.TrimPrefix "/"` per ottenere il path corretto su entrambi gli ambienti deploy (Aruba root + GH Pages subpath).

---

## 34.10 Cross-link bidirezionali

La nuova sezione è linkata da 4 pagine principali del sito:

| Da | Tipo di link | Posizione |
|---|---|---|
| `static/giochi/index.html` (Arena) | Collegamento «catalogo informativo» | Sotto il titolo «Tutti i giochi» |
| `content/catalogo-giochi/_index.md` | Campo «Che gioco cerchi?» (shortcode `cerca-giochi`) che porta a `/giochi/?cerca=…` | Prima dell'indice per fascia |
| Homepage (`games-cta.html`) | Lo stesso campo, più le schede per fascia e «Tutti i giochi» | Sezione «Giochi della Sicurezza» |
| `content/formazione/_index.md` | Bottone "Catalogo informativo" affianco al bottone Arena | Card "Voglio imparare giocando" |
| `content/formazione/_index.md` | Voce lista | Sezione "Storie, giochi e attività" |
| `content/scuole/_index.md` | Voce lista | Card "Sono uno studente o studentessa" |
| `content/mappa-sito/_index.md` | Nuova card `ms-edu` con icona `bi-card-checklist` | Affianco alla card "Giochi della Sicurezza" |

A questi si aggiunge la voce di menu (vedi 34.11).

---

## 34.11 Voce di menu (sincronizzazione obbligata)

🔴 **Rule 04b § "Menu di navigazione — Sincronizzazione obbligatoria `hugo.toml` ↔ `site-chrome.js`":**

In `hugo.toml`:

```toml
[[menus.main]]
  name = "Catalogo dei giochi"
  url = "/catalogo-giochi/"
  parent = "per-le-scuole"
  weight = 7
```

In `static/app-shared/site-chrome.js`, riga aggiunta speculare nel dropdown `navDropdown-per-le-scuole` (dopo la voce "Giochi della Sicurezza"):

```javascript
'<li role="none"><a class="list-item" href="' + SITE_URL + '/catalogo-giochi/" role="menuitem">' +
  '<span>Catalogo dei giochi</span></a></li>' +
```

Il workflow `audit-sito.yml` § 41 ("Coerenza menu Hugo ↔ site-chrome.js") verifica ogni lunedì la simmetria fra i due punti.

---

## 34.12 Cosa NON contiene il catalogo (vincoli editoriali)

Per coerenza con la rule editoriale del sito:

- **No screenshot del gioco** nel banner della scheda: il banner resta la cover tipografica istituzionale col solo titolo (rule 09 § 9, divieto banner col titolo intoccabile). Aggiungere uno screenshot inline come `{{< foto >}}` è possibile in futuro, ma va trattato come "foto utente": va nel corpo, non nel banner.
- **No conteggi inventario** ("33 giochi totali", "10 per fascia infanzia"): le pagine hub e indici descrivono i contenuti **qualitativamente**, non con numeri di catalogo. Eccezioni puntuali nella prosa quando il conteggio è citazionale o serve davvero alla comprensione (es. *"divisi in tre fasce"*), ma niente *"10 giochi disponibili"* come metrica dichiarata.
- **No tono pubblicitario o promozionale** sui giochi: la scheda è descrittiva-funzionale, non un *"Vieni a giocare al gioco più bello!"*. Coerente con rule 02 § "Regole editoriali" + rule 01 § "Divieti".
- **No info inventata sul valore educativo**: il riferimento al D.M. 183/2024 (Ed. Civica, 33 ore annuali) è dichiarato in modo neutro come opportunità di uso, non come endorsement MIM.

---

## 34.13 Manutenzione e follow-up

**Quando rigenerare il deck di presentazione:** la nuova sezione `/catalogo-giochi/` è ora citata nel deck `static/manuali/presentazione-struttura-sito.pdf` come slide "Catalogo informativo dei giochi" (subito dopo la slide "Giochi della sicurezza"). Se in futuro modifichi le sezioni del sito o i dati mostrati nelle slide, rigenera il deck con `python3 scripts/genera-presentazione.py` (richiede venv `python-pptx pillow fonttools brotli` + LibreOffice per la conversione PDF).

**Quando aggiornare il catalogo:**

| Trigger | Cosa fare |
|---|---|
| Aggiungi un nuovo gioco | Workflow di 34.6 (manifest Coach + rigenera schede) |
| Cambia la regola di un gioco esistente | Modifica `regola` nel manifest Coach, rigenera la scheda di quel gioco |
| Cambia un link teoria | Modifica `teoria` nel manifest Coach, rigenera la scheda |
| Cambia la fascia d'età standard (durata, lingua) | Modifica `FASCIA_META` in `genera-schede-giochi.py` e rigenera tutto |
| D.M. ed. civica viene aggiornato | Cerca e sostituisci `D.M. 183/2024` su tutti i 34 file + hub |

**Verifiche automatiche:**

- `audit-sito.yml` § 41 verifica menu sincronizzato fra `hugo.toml` e `site-chrome.js`
- `audit-sito.yml` § 43 ("Stale FTP files detection") può essere esteso in futuro per coprire `/catalogo-giochi/` se la sezione diventa target di staleness ricorrenti — al momento (28/05/2026) le 22 URL del campione bastano

---

## 34.14 Sintesi operativa per Claude

Quando un futuro intervento tocca i giochi del sito, ricorda:

1. **Coach è la fonte unica di verità**, sia per il bottone consigli sia per il catalogo.
2. **Aggiungere un gioco** = 6 passi (34.6), non meno.
3. **Le 34 schede non si editano a mano**: editare il manifest e rigenerare.
4. **`/giochi/` = Arena interattiva**, `/catalogo-giochi/` = catalogo informativo. Sono complementari, non sostitutive.
5. **`image: ""` resta vuoto** nel frontmatter: la cover tipografica banner è generata automaticamente (mai foto utente nel banner).
6. **Bottone CTA = shortcode `bottone-gioco`**, non Markdown attribute syntax (incompatibile con Goldmark del sito).
7. **D.M. 183/2024** (non 91/2024) è il riferimento corretto per l'Educazione Civica.
8. **Ogni gioco funziona sulla LIM**: solo tocco, proiettore, browser vecchi (regola `lim-scuole.md`, passo 5-bis).
9. **Ogni gioco si trova da `/giochi/`**: elenco unico `static/giochi/arena/giochi.js` (34.15), controllato da `scripts/inventario-giochi.py`.

---

_[Indice manuale](README.md)_

## 34.15 Ricerca dei giochi in `/giochi/` (01/01/2027)

Richiesta di Alessandro: «Verifica che tutti i giochi siano sotto una stessa area di ricerca», «Deve essere molto intuitiva la loro ricerca». In cima all'Arena c'è il campo «Che gioco cerchi?», con filtri per età, tipo e argomento. Trova i giochi di `/giochi/`, le attività di `/abili-a-proteggere/`, i quiz, la Piattaforma formativa e l'Accademia.

- **Elenco unico**: `static/giochi/arena/giochi.js`, una riga JSON per gioco (nome, fascia, età, filtri, tipo, argomenti, descrizione di una riga, altre parole di chi cerca, immagine, badge). Il primo argomento è il principale. L'immagine è obbligatoria (Alessandro, 01/01/2027: «crea nuove illustrazioni in base al tema», mai il simbolo su fondo blu): 640 × 360 in `img/scheda.jpg` del gioco, soggetto al centro perché sul telefono la scheda la taglia in verticale. Quelle dei simulatori e delle voci per adulti le disegna `scripts/arena-copertine/`. In testa al file ci sono le voci dei filtri con le parole di tutti i giorni (terremoto: scossa, sisma…): una parola che manca si aggiunge lì se vale per tutto l'argomento, oppure in `parole` del singolo gioco.
- **Ricerca**: `static/giochi/arena/ricerca.js`. Non conta accenti, maiuscole, singolare e plurale; prova la parola più simile se una è scritta male, e lo dice; capisce «5 anni». Pagina e filtri: `assets/js/arena.js`, `assets/css/arena.css`.
- **Link già filtrati**: `/giochi/?cerca=terremoto`, `/giochi/?eta=primaria&tema=fuoco`, `/giochi/?tipo=parole`. Utili in un articolo o in una lezione. I valori sono quelli di `giochi.js`.
- **Attività semplici**: vanno bene a ogni età; con un filtro per età l'Arena le segnala con un pulsante, senza mescolarle.
- **Controlli**: `python3 scripts/inventario-giochi.py` (bloccante sulle PR: gioco fuori dall'elenco, scheda verso una pagina che non c'è, nome diverso fra elenco e badge, gioco assente dal suo indice o dal catalogo; `--elenco` stampa tutto, `--prova` prova il controllo). `static/giochi/arena/prove/prova-ricerca.cjs`: con `--solo-parole` gira sulle PR, senza prova la pagina nel browser da 320 a 3840 px (istruzioni in testa al file).
- **Ricerca generale del sito**: i giochi sono nell'indice di Pagefind e la parola «gioco» (o puzzle, memory, quiz…) mostra la scorciatoia a `/giochi/` (`data/ricerca.json`).

---

## Genzano si prepara — il gioco di simulazione per tutti (01/11/2026)

Gioco a scenari sulla mappa vera di Genzano (`static/giochi/genzano-si-prepara/`), per tutte le età e ogni dispositivo. Ogni scenario ha tre momenti: **prima** (quattro azioni di preparazione da scegliere fra dieci), **durante e dopo** (eventi con tre scelte, punteggio 3/1/0 e il perché), **resoconto** («i disastri che non sono successi», con le conseguenze legate alla preparazione scelta).

- **Mappa**: `mappa-genzano.svg` e `luoghi.json` li genera `scripts/genera-mappa-gioco-genzano.py` dai dati OpenStreetMap (ODbL, attribuzione sotto la mappa) e da `data/aree_emergenza.yaml`. `--check` è bloccante in `validate-pr.yml`: se cambiano le aree di attesa, si rigenera `luoghi.json`.
- **Scenari** (dal 01/11/2026 quattro): un file per scenario, `scenario-temporale.js`, `scenario-terremoto.js`, `scenario-incendio.js`, `scenario-caldo.js`, caricati da `index.html`. Il motore li elenca da solo, in ordine di `ordine`; ogni scenario dichiara icona, allerta (colore `arancione`, `rosso`, `giallo`, `info`, oppure nessuna), casa (`casa` è la chiave del luogo in `luoghi.json`: l'incendio usa `margine`), transizione al «dopo» e righe «Per la vita vera» con collegamenti `[testo](/indirizzo/)`. Un evento può andare all'area di attesa più vicina con `luogo: 'area-vicina'`; le scelte già fatte sono in `p.esiti`; `fase` può essere `prima`, `durante` o `dopo`; il cielo della mappa ha gli stati `pioggia`, `buio`, `notte`, `scossa` (un solo sussulto, mai con il movimento ridotto), `fumo` e `caldo`. Collegamento diretto a uno scenario: `#terremoto`, `#incendio`, `#caldo`, `#temporale`. I testi ripetono le pagine canoniche dei rischi elencate in testa al file: se una di quelle pagine cambia un'indicazione, si aggiorna anche lo scenario. Luoghi veri, eventi e famiglia inventati (Flavio, la nonna Lina, il signor Pasquale), dichiarati come simulazione.
- **Fascia «tutti»**: in `progressione.js` e in `arena/giochi.js` il gioco ha `fascia: 'tutti'`; l'Arena lo mostra con ogni filtro per età e lo apre da `/giochi/genzano-si-prepara/`, non da una cartella di fascia.
- **Accessibilità**: scelte come pulsanti, esito scritto oltre al colore, focus sul titolo a ogni passo, lettura ad alta voce, nessun tempo limite; pioggia, alone e movimenti della mappa si fermano con `prefers-reduced-motion` e «Pausa animazioni» anche a pagina aperta. 
- **LIM** (01/11/2026): pulsante «Schermo intero» dentro il gioco (si esce senza tastiera), bersagli di almeno 56 px con dita e penne (`pointer: coarse`), testo che cresce con la larghezza dello schermo fino ai pannelli 4K, carta che copre sempre il riquadro, codice in ES5 per i browser vecchi dei pannelli Android. Provato a solo tocco su proiettore 1024×768, LIM 1280×800 e 1366×768, pannelli 1920×1080, 4K al 100% e al 200%, pannello Android con scala 150%: partita completa, nessuno scorrimento orizzontale, axe senza violazioni, schermo intero che entra ed esce.

## La città dell'emergenza: il modello 3D con 24 luoghi (28/12/2026)

Città in miniatura inventata (`static/giochi/citta-dell-emergenza/`), con 24 luoghi che si aprono, versione testuale completa, voce, visita guidata e gioco da soli o a squadre.

- **Sorgenti** in `scripts/citta-emergenza/` (`dati.js` testi e missioni, `fonti.js` fonti per luogo, `scena.js`, `pagina.html`). `index.html` e `citta.js` li genera `costruisci.mjs`: non si modificano a mano.
- **Testi**: ogni luogo ha le sue fonti, visibili in fondo alla scheda. Se cambia un'indicazione in una pagina del sito, si cerca anche in `dati.js` e, se il testo è nella voce, si registra di nuovo il file in `voci/`.
- **LIM**: codice in ECMAScript 2018 con three.js dentro, pulsanti per girare e avvicinarsi al posto del trascinamento, modo «LIM» con scritte grandi, schermo intero. Senza 3D o senza JavaScript la pagina mostra le indicazioni scritte.
- **Suoni**: effetti e musica generati dal browser (`suoni.js`), attivi dopo il primo tocco, con un pannello per spegnerli; si abbassano mentre parla la voce.
- **Gemello**: il gioco è anche sul sito della Misericordia di Ariccia e si aggiorna da qui.
- **Prova**: `prove/prova-citta.cjs`, bloccante sulle PR (job `mezzi-simulatori`).

## Puzzle delle emergenze: scene da ricomporre, per tema (01/01/2027)

Puzzle a incastro per la primaria (`static/giochi/primaria/puzzle-emergenze/`), con cinque livelli da 4 a 64 pezzi e 24 scene in quattro temi (filtro letto da `gruppi` e `gruppo` del pacchetto; senza gruppi il filtro non compare). È un gioco diverso da «Puzzle Scenari», che resta.

- **Due parti**: la base (pagina, stile, motore, prove) è comune; il pacchetto `ente/` contiene scene, testi, fonti, colori e cornice. Il sito della Misericordia di Ariccia importa la base e ha le sue scene: i pacchetti non si scambiano.
- **Scene**: le scrive `scripts/puzzle-emergenze/genera.py`; non si modificano a mano gli SVG. Guida in `scripts/puzzle-emergenze/README.md`.
- **Consigli**: uno per scena, con la fonte ufficiale visibile a fine partita. Se cambia un'indicazione in una pagina del sito, si cerca anche in `ente/pacchetto.js`.
- **Gioco**: trascinamento con mouse, dito o penna; oppure tocco sul pezzo e poi sul posto; oppure tastiera. Nessun punteggio, tempo facoltativo, suoni spenti all'inizio. Ogni partita nuova ha un ordine nuovo, diverso dall'ultimo della stessa immagine e dello stesso livello: il browser ne conserva solo l'impronta.
- **Prova**: `prove/prova-puzzle.cjs`, bloccante sulle PR (job `puzzle-emergenze`), insieme al controllo che ogni tessera sia riconoscibile.
