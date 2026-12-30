---
paths:
  - "themes/**"
  - "layouts/**"
  - "static/**"
  - "assets/**"
  - "hugo.toml"
---

# Hugo — Template, CSS, Menu, UX

Questo file raccoglie le regole su **template** principali, **menu di navigazione**, **toolbar di accessibilità**, **tipografia**, **stampa**, **404** e sistema **bozze social**. Per la struttura del progetto e le regole Hugo fondamentali vedi `04-hugo-architecture.md`. Per shortcode, render hook e partial vedi `04a-hugo-shortcode-partial.md`. Per cartelle statiche e deploy vedi `04c-hugo-static-cartelle.md`.

## Menu di navigazione principale (mega-menu accorpato)

Il menu è definito in `hugo.toml` sotto `[[menus.main]]` e renderizzato in `themes/flavour-pcgenzano/layouts/partials/navbar.html`. Struttura a **Voci di primo livello**, di cui 5 dropdown (riorganizzazione v3 maggio 2026):

| Voce | Tipo | Contenuto |
|---|---|---|
| Home | diretta | `/` |
| Per il Cittadino ▾ | dropdown | Cosa Fare Adesso, Allerte Meteo, Rischi e Prevenzione, Cartografia, Numeri Utili, Piano Familiare, **Kit pronti per situazioni vulnerabili** (7 voci, riordino v3.4 maggio 2026: Storia → Risorse. Il Quiz "Quanto sei preparato?", prima qui, poi spostato a "Per le scuole", è stato infine **rimosso dal menu il 22/05/2026** perché fuori contesto: è un'autovalutazione del cittadino, ancorata come strumento dentro `/piano-familiare/`. Resta raggiungibile da URL, mappa-sito, ricerca) |
| Per le scuole ▾ | dropdown | Formazione e scuole, Percorsi didattici pronti, **Crea la mia lezione** (`/formazione/crea-la-mia-lezione/`, aggiunta 06/10/2026 al posto di «Catalogo dei giochi», che resta raggiungibile dall'hub `/giochi/`, da `/formazione/` e dalla mappa del sito), Schede didattiche stampabili, Per i docenti — Ed. Civica, Storie e Racconti, Giochi della Sicurezza, **Esperimenti e attività** (`/formazione/esperimenti/`, aggiunta 29/05/2026: 21 esperimenti scientifici/giochi per scuola e casa, copre tutto il catalogo dei rischi), **Laboratorio meteo** (`/laboratorio-meteo/`, aggiunta 31/05/2026: costruttore di grafici climatici interattivo — dati ERA5/Open-Meteo live + esempi pre-cotti sui Castelli), **Il libro che si esplora** (`/formazione/libro-che-si-esplora/`, aggiunta 31/10/2026 dopo «Giochi della Sicurezza»: libro 3D con quindici capitoli di autoprotezione). 🔴 Con questa voce il dropdown ha **10 voci**, una oltre il limite della v3.5: è una scelta esplicita dell'utente del 31/10/2026 («Aggiungo come decima voce»), non un errore da correggere; la prossima voce nuova va discussa togliendone una |
| Accessibilità e Supporti ▾ | dropdown | Abili a Proteggere, Facile da Leggere, **Tabelle di comunicazione (CAA)** (`/tabelle-comunicazione/`, aggiunta 28/06/2026: board ARASAAC stampabili per chi in emergenza non parla — shortcode `caa-tabella`/`caa-voce`), **Contenuti in LIS** |
| Volontariato ▾ | dropdown | Diventa Volontario, **Formazione dei volontari** (`/formazione/volontari/`, aggiunta 20/11/2026: simulatore d'esame del quiz `/quizpc/`, allenamento, scenari `/formazionepc/` e presentazioni del corso base per gli istruttori), Chi Siamo, La campagna social, Per gli enti e le scuole, Il nostro patrono, Addestramento e buone pratiche |
| Risorse ▾ | dropdown | FAQ, Glossario, Area Download, Normativa, Strumenti in Tempo Reale, **Audio e podcast**, **Conoscere la Protezione Civile** (`/conoscere/`, `weight=0` — collocata qui e non come voce di primo livello perché l'etichetta lunga sforava la navbar, regressione 29/05/2026), **Manuale di Protezione Civile** (`/manuale/`, `weight=0`, opera a impianto accademico — reader online + PDF) |
| Comunicazioni | diretta | `/comunicazioni/` |
| Contatti | diretta | `/contatti/` |

Razionale: voci flat erano troppe per mobile e per l'utente in emergenza. L'accorpamento mantiene tutte le pagine raggiungibili in ≤ 2 click ma riduce il rumore visivo.

**Storia del riordino — v3 (maggio 2026):** l'audit di usabilità della v2 (aprile 2026) rilevò 4 problemi:
1. **"Educazione e Inclusione" sovraccarico** (10 voci): mescolava didattica scuole + accessibilità + Glossario. Splittato in **"Per le scuole"** (6 voci) e **"Accessibilità e Supporti"** (2 voci).
2. **"Kit Emergenza Schede"** (kit-calamita per cittadini vulnerabili) era in Educazione: spostato in **"Per il Cittadino"** e rinominato *"Kit pronti per situazioni vulnerabili"*.
3. **"Glossario"** è strumento di consultazione, non area didattica: spostato in **"Risorse"** (con FAQ, normativa, area download).
4. **"Schede Stampabili"** era ambiguo: rinominato **"Schede didattiche stampabili"** per chiarezza vs Kit Calamità.

**Aggiunta v3.1 (8 maggio 2026):** voce **"Standard ISO"** sotto Risorse, dopo Glossario e prima di Mappa del Sito. Punta all'hub `/standard-iso/` con 30 schede degli standard internazionali rilevanti per la PC (ISO/TC 292 emergency management, famiglia ISO 31000 risk management, ISO 14090 adattamento climatico, ISO 7010 segnaletica, città e infrastrutture). Il dropdown Risorse passa da 6 a 7 voci.

**Aggiunte v3.2 (roadmap, maggio 2026):** le iniziative della roadmap hanno aggiunto voci ai dropdown: **Per il Cittadino** → "Quanto sei preparato? (quiz)" (idea #7); **Accessibilità e Supporti** → "Contenuti in LIS" (idea #10); **Risorse** → "Trasparenza", "Storia del territorio" (#8), "Open Data" (reinserita), "Podcast" (#22), "Articoli da ascoltare" (#22, ex `/podcast/`), "Stato del Sito" (#25). Il dropdown Risorse era cresciuto a 13 voci, oltre il limite Miller 7±2 → riorganizzato in v3.3 (vedi sotto). Ogni voce di menu va sempre aggiunta **sia in `hugo.toml` sia in `static/app-shared/site-chrome.js`** (vedi § "Sincronizzazione obbligatoria").

**Riorganizzazione v3.3 (15 maggio 2026) — accorpamento Risorse 13→6 voci** ("accorpamento per hub" per rientrare in Miller 7±2):
- **Podcast** + **Articoli da ascoltare** → fusi nell'hub **"Audio e podcast"** (`content/audio-e-podcast/_index.md`). Le pagine madre `/podcast/` e `/articoli-da-ascoltare/` restano accessibili al loro URL.
- **Open Data** e **Stato del Sito** → sezioni dentro `/trasparenza/` ("Dataset aperti" + "Stato tecnico del sito"). Pagine madre accessibili al loro URL.
- **Trasparenza** + **Stato del Sito** → nel footer accanto a Note Legali / Privacy / Accessibilità.
- **Mappa del Sito** → rimossa dal dropdown (già nel footer).
- **Storia del territorio** → in **"Per il Cittadino"** (contenuto narrativo, non strumento).
- **Standard ISO** → sezione `## Standard tecnici internazionali (ISO)` dentro `/normativa/`: le schede `/standard-iso/` non riproducono il testo della norma (copyright ISO/UNI, rimandano a iso.org/uni.com), quindi non è "consultazione quotidiana" come FAQ/Glossario; in `/normativa/` completa la tassonomia delle fonti (nazionale → regionale → comunale → internazionale).

Risultato: Risorse a **6 voci** pulite (FAQ, Glossario, Area Download, Normativa, Strumenti in Tempo Reale, Audio e podcast), 5 dropdown di primo livello (invariati), footer a 8 voci nella sezione "Link Utili". Margine Miller: 1 voce di spazio libero per future aggiunte.

**Riorganizzazione v3.5 (15 luglio 2026) — rientro nel 7±2 + fonte unica:** l'audit esterno del 15/07 ha rilevato dropdown risaliti a 11 voci. Interventi: **Per il Cittadino 11→9** ("Lo stato del territorio" → linkata da /cruscotto/ § "La lettura ragionata dei dati"; "Kit per le organizzazioni" → linkata dall'hub /formazione/kit-calamita/); **Risorse 11→9** ("Materiali pronti" → "Vedi anche" di /area-download/; "Storia del territorio" → "Approfondimenti" di /conoscere/). Pesi rinumerati senza pareggi in tutti i dropdown (l'ordine è deterministico e identico nei due chrome). Da questa data il menu di `site-chrome.js` è GENERATO da hugo.toml (vedi § "Fonte unica del menu").

Il numero totale di voci di primo livello è 8 (Home + 5 dropdown + Comunicazioni + Contatti). Limite Miller superato di 1 voce, accettato perché compensato dalla coerenza interna dei dropdown.

**Storia del riordino — v2 (aprile 2026, mantenuta in v3):** dopo audit precedente, le pagine accessibili (Abili a Proteggere, Facile da Leggere) erano raggiungibili solo in 3+ click. Le pagine di servizio (FAQ, Strumenti, Area Download, Normativa) erano solo in homepage o footer.

**Convenzioni TOML per i dropdown:**
- Il "padre" ha solo `name`, `identifier` e `weight` (nessun `url`).
- I "figli" hanno `parent = "<identifier-del-padre>"` e `weight` per l'ordine.

```toml
[[menus.main]]
  name = "Per il Cittadino"
  identifier = "per-il-cittadino"
  weight = 2

[[menus.main]]
  name = "Cosa Fare Adesso"
  url = "/cosa-fare-adesso/"
  parent = "per-il-cittadino"
  weight = 1
```

**Render nel template:** la `partials/navbar.html` itera su `.Site.Menus.main`. Per ogni voce con `.HasChildren` produce il pattern Bootstrap Italia `nav-item dropdown` con `dropdown-toggle` + `dropdown-menu` contenente `link-list`. Il dropdown è marcato `.active` se uno qualsiasi dei figli è la pagina corrente (controllo via `IsMenuCurrent` / `HasMenuCurrent`).

**Aggiungere/spostare una voce:**
1. Modifica `[[menus.main]]` in `hugo.toml`.
2. Decidi se è di primo livello (rara: solo se è un'azione fondamentale) o sotto un dropdown esistente.
3. Niente modifiche al template Hugo: rendering automatico per le pagine generate da Hugo.
4. **Aggiorna anche `static/app-shared/site-chrome.js`** (vedi sezione successiva): il menu è hardcoded lì per le pagine statiche fuori da Hugo (giochi, schede stampabili, abili-a-proteggere, ecc.).
5. 🔴 **Aggiungi la voce anche all'assistente virtuale** (`themes/flavour-pcgenzano/layouts/assistente/list.html`: un'opzione nella macro-area giusta più una risposta con il collegamento). Vale anche per le voci del piè di pagina. **La mappa del sito non si tocca**: dal 07/12/2026 la compone lo shortcode `mappa-sito` dal menu e dalle pagine pubblicate (rule 04a § «Shortcode `mappa-sito`»). `scripts/check-navigazione.py --public public` lo verifica in `validate-pr.yml` e blocca la PR: ogni voce del menu e del piè di pagina deve stare nell'assistente e nella mappa costruita, l'albero dell'assistente deve essere integro (nessun «next» verso risposte inesistenti, nessuna risposta irraggiungibile) e ogni collegamento dei due deve portare a una pagina o a un'ancora della build. Nasce il 06/10/2026: all'assistente mancavano 19 voci e due collegamenti portavano a pagine inesistenti, alla mappa ne mancavano 7.
6. Verifica con `hugo --quiet --minify` che la build resti pulita.

Non aggiungere voci di primo livello senza valutarne l'impatto sul mobile: il limite di sicurezza è 6-7 voci visibili contemporaneamente.

### Niente conteggi inventario sul sito (decisione editoriale, maggio 2026)

Il sito **non riporta numeri di inventario** dei materiali (schede stampabili, giochi, storie, attività accessibili, kit, pittogrammi, fac-simile, case study, percorsi, moduli, ecc.). Le descrizioni sono **qualitative**: "schede stampabili per tutte le fasce", "giochi educativi divisi per fascia di età", ecc.

**Why:** i conteggi inventario erano una fonte continua di drift fra dichiarato e reale: ogni aggiunta/rimozione di materiale richiedeva di aggiornare 8-10 posti (`assistente/list.html`, `games-cta.html`, `static/giochi/index.html`, `static/formazione/schede-stampabili/index.html`, `content/faq/_index.md`, `mappa-sito/_index.md`, `formazione/_index.md`, `MANUALE-SITO.md`). Lo script `verifica-conteggi.sh` + hook `PostToolUse` + `audit-sito.yml § 42` inseguivano il drift, ma il rimedio era complesso quanto il problema. Maggio 2026 elimina la causa: niente numeri, niente drift.

**Cosa NON va toccato:**

- Numeri **citazionali** di documenti esterni: "Codice PC 50 articoli", "manuale FIC 88 pagine", "vademecum 240 pagine", "scala EMS-98 5 livelli", "Stop Disasters! 5 scenari".
- Strutture **normative**: "le 4 attività della PC (previsione, prevenzione, soccorso, superamento)" — D.Lgs. 1/2018; "33 ore di Educazione Civica" — D.M. 183/2024; "4 livelli di allerta meteo" — Centro Funzionale Regionale.
- Numeri **retrospettivi** in articoli di bilancio: "15 articoli pubblicati a ottobre", "oltre 100 articoli quest'anno" — sono report su periodi chiusi, non claim sull'inventario corrente.
- **Date, telefoni, formati file, articoli di legge, dimensioni di documenti**.

**Cosa è stato disattivato:**

- `scripts/verifica-conteggi.sh` — preservato come no-op (`exit 0`) per non rompere chiamate residue.
- Hook `PostToolUse` in `.claude/settings.json` — rimosso.
- Sezione `audit-sito.yml § 42` — rimossa con commento esplicativo.

### Fonte unica del menu: `hugo.toml` genera anche `site-chrome.js` (dal 15/07/2026)

Il menu Hugo (`hugo.toml [[menus.main]]` + `themes/flavour-pcgenzano/layouts/partials/navbar.html`) renderizza la navigazione **solo per le pagine generate da Hugo**. Le pagine HTML statiche fuori da Hugo (giochi, schede stampabili, abili-a-proteggere, quizpc, formazionepc, ecc.) iniettano il chrome da `static/app-shared/site-chrome.js`.

🟢 **Dal 15/07/2026 il menu di `site-chrome.js` NON si modifica più a mano**: il blocco tra i marker `/* MENU-AUTOGEN:START */ … /* MENU-AUTOGEN:END */` è **generato** da `scripts/genera-chrome-menu.py` a partire da `hugo.toml [[menus.main]]` (fonte unica — audit esterno 15/07/2026).

**Flusso per modificare il menu:**
1. Edita `hugo.toml [[menus.main]]` (unico posto). Mantieni i pesi **senza pareggi** (l'ordine a parità di weight degrada al confronto alfabetico e i due chrome potrebbero divergere).
2. `python3 scripts/genera-chrome-menu.py` → rigenera il blocco in `site-chrome.js`.
3. Committa entrambi i file.

**Guardie anti-drift:** `validate-pr.yml` job `menu-sync` esegue `genera-chrome-menu.py --check` e **fallisce la PR** se `site-chrome.js` non corrisponde a `hugo.toml`; `audit-sito.yml` § 41 resta come cintura settimanale. Il resto del chrome (footer "Link Utili", SOS, toolbar a11y, BottomNav) resta a duplicazione manuale consapevole: se ne modifichi i partial, replica in `site-chrome.js`.

**Storia**: fino a luglio 2026 il menu era hardcoded due volte e ad aprile 2026 rimase disallineato per giorni (drift scoperto dall'utente da screenshot). Il generatore elimina la doppia manutenzione.

### `site-chrome.js` inietta anche SOS 112 + toolbar accessibilità (dal 22/05/2026)

Oltre a header/navbar/footer, `site-chrome.js` inietta sulle pagine statiche anche il **pulsante SOS 112** (con modal di conferma) e la **toolbar Strumenti di accessibilità** (FAB), così le mini-app statiche (giochi, quizpc, formazionepc, abili-a-proteggere, schede stampabili) hanno gli stessi strumenti di sicurezza/accessibilità del resto del sito. Prima ne erano prive — drift rilevato in un audit del 22/05/2026 (un report esterno lo aveva mal-diagnosticato come "manca header/footer", che invece c'erano già perché iniettati da `site-chrome.js`).

Implementazione: costanti `SOS_HTML` + `A11Y_HTML` + funzioni `wireSos()` / `injectA11yAndSos()`. Quest'ultima è **idempotente** (salta se la pagina ha già `#sos-button` o `#a11yToolbarOpen`), inietta i markup, carica `/css/a11y-toolbar.css` e `/js/a11y-toolbar.js` (che applica le preferenze salvate su `<html>` e fa il wireup del dialog appena iniettato). Gli stili SOS sono già in `custom.css` (caricato dalle pagine statiche). Possibile lieve FOUC sui contrasti perché manca l'early-script di `baseof.html` — accettato.

**Vincolo di coerenza:** il markup di `SOS_HTML`, `A11Y_HTML` e `BOTTOMNAV_HTML` (dal 10/07/2026) in `site-chrome.js` va tenuto allineato ai partial `sos-112.html`, `accessibility-toolbar.html` e `bottom-nav.html`. Se modifichi i partial (nuovo controllo a11y, nuovo bottone nel modal SOS), replica in `site-chrome.js`. Stesso pattern del menu (duplicazione consapevole chrome Hugo ↔ statico).

## Indice di pagina con scrollspy (site-wide, dal 31/05/2026)

Tutte le pagine con **almeno 3 heading** mostrano l'indice **"In questa pagina"** (navscroll Bootstrap Italia semplificato), generato automaticamente. Dettagli del partial e del gate in `04a-hugo-shortcode-partial.md` § "Partial `indice-pagina`". Sintesi lato template:

- **Desktop**: colonna **sticky** a sinistra che evidenzia la sezione corrente mentre si scorre (scrollspy, `static/js/indice-pagina.js` → `.active` + `aria-current`). Innestato come 2 colonne in `_default/single.html` e `_default/list.html` (gate `len .Fragments.Identifiers >= 3`).
- **Mobile**: accordion collassabile in cima.
- **Costruito da `.TableOfContents`** (H2/H3). Wrapper `id="indice"` mantenuto per il back-to-top contestuale.
- **Opt-out**: `indice: false` o `toc: false`. **Escluse** le pagine-strumento (cruscotto, laboratorio-meteo, cerca, emergenza, lanterna, mappa-sito, attribuzioni-pittogrammi; + comunicazioni su list).
- CSS sezione **INDICE DI PAGINA v1.0**; ancore con `scroll-margin-top` per non finire sotto la navbar.

🔴 **Storia**: sostituisce il vecchio TOC opt-in `toc: true` in `<details>` (rimosso da single.html e list.html). Ora l'indice è **automatico** in base al numero di heading, non più attivato a mano. Non reintrodurre il blocco `{{ if .Params.toc }}<details>…{{ end }}`.

**Back-to-top contestuale:** il bottone `#backToTop` in `baseof.html` rileva `#indice` con `getElementById`; se presente, lo scroll punta lì e l'`aria-label` diventa "Torna all'indice della pagina".

## Pagine legali/istituzionali con data di revisione

Le pagine `privacy`, `note-legali`, `accessibilita`, `social-media-policy` usano il campo frontmatter `dataUltimaRevisione: "AAAA-MM-GG"`.

Il template `_default/single.html` mostra questa data in un box evidente (`alert alert-light`) in cima al contenuto, subito dopo il titolo, con il testo "Pagina rivista il …".

Il partial `partials/page-tools.html` verifica la presenza del campo: se è impostato, omette la `.Lastmod` automatica per evitare due date sulla stessa pagina. Questo garantisce che ci sia un'unica fonte di verità per la data di revisione delle pagine legali, sotto il controllo editoriale esplicito del redattore (non automatica da git).

Non usare date di revisione hard-coded nel corpo (tipo "Ultimo aggiornamento: Marzo 2026"): la data è unica e vive nel frontmatter.

## Regole stampa

Il file `themes/flavour-pcgenzano/static/css/custom.css` contiene un blocco `@media print` globale che nasconde tutto il chrome del sito (header, navbar, footer, banner, cookie, utility bar, page tools, breadcrumb) e stampa solo il contenuto della pagina su formato A4 con margini standard. Esiste anche un blocco specifico per il piano familiare stampabile (`body.piano-printing`). Non duplicare queste regole; se servono modifiche, lavora sui blocchi esistenti.

## Tipografia del corpo articolo (`.article-body` v7.2)

Il template `themes/flavour-pcgenzano/layouts/_default/single.html` avvolge il contenuto in `<article class="article-body">`. Il blocco CSS **v7.2** in `themes/flavour-pcgenzano/static/css/custom.css` applica a questo wrapper una tipografia istituzionale curata scoped — non influisce su homepage, liste, card o widget.

Cosa applica:
- Base `font-size: 1.05rem`, `line-height: 1.75`, colore testo `#1a1a1a`.
- **Lede** (primo paragrafo): `1.15rem`, colore `#003366`, peso 500.
- **Capolettera RIMOSSO (giugno 2026)**: il drop cap `::first-letter` floattava il primo glifo a `3rem` blu `#003366`. Su iniziali strette (I, J, L) o con virgolette/apostrofi iniziali l'asta blu si confondeva con la barra `border-left` degli H2 (stesso colore) e creava un vuoto che sembrava una lettera mancante. `::first-letter` non è condizionabile alla lettera in CSS → rimosso del tutto. L'attacco visivo resta affidato al **lede**. Non reintrodurre il blocco `::first-letter`.
- **`<h2>`**: barra blu `3px` a sinistra, `margin-top: 2.5rem`, colore `#003366`.
- **`<h3>` / `<h4>`**: colore `#003366`, peso 600, spaziatura ridotta.
- **`<ul>` / `<ol>`**: `::marker` blu, spaziatura voci `0.4rem`.
- **`<blockquote>`**: bordo sinistro blu `4px`, sfondo `#f4f7fb`, corsivo.
- **`<figure>`** (shortcode `foto`): max-width `640px`, ombra morbida, cornice sottile; `<figcaption>` in corsivo blu centrato.
- **`<a>` non `.btn`**: underline `1px` → `2px` al hover/focus.
- **`<table>`**: header blu `#003366`, zebra leggera `#f8f9fb`.
- **`<hr>`**: sfumatura orizzontale blu (decorativa).
- **`<code>`** inline: sfondo `#f4f7fb`, colore blu.

Override integrati:
- `@media (max-width: 768px)`: riduce spaziature H2 e dimensione lede.
- `@media (prefers-reduced-motion: reduce)`: disattiva transizioni sui link.
- `@media print`: azzera ombre, gradienti e sfondi; mantiene gerarchia in bianco e nero.

Regole operative:
- La tipografia si applica automaticamente a qualsiasi articolo in `content/comunicazioni/` e a ogni pagina che usa `_default/single.html`.
- Non introdurre stili inline nel Markdown (`<span style="color:...">`): il tema li sovrascriverebbe.
- Non usare `<h1>` nel corpo: il titolo pagina è già `<h1>`, il corpo parte da `<h2>`.
- Il primo paragrafo deve avere senso compiuto (min. 2 frasi) per sfruttare il lede.
- Se serve modificare la tipografia, lavora sul blocco v7.2 esistente in `custom.css` — non duplicare.
- Dettagli e tabella completa in `MANUALE-SITO.md` Parte 3.15.

## Strumenti di Accessibilità (toolbar utente)

In ogni pagina, in basso a sinistra, un **FAB rotondo blu** (`bi-universal-access`) apre un **dialog modale** con preferenze di lettura: dimensione testo, allineamento, carattere ad alta leggibilità, spaziatura ampia, contrasto (default/alto/invertito), scala di grigi, nascondi immagini decorative, pausa animazioni, evidenzia link, cursore grande, **nascondi pulsanti flottanti** (Assistente + SOS 112; il FAB a11y stesso resta sempre visibile per riabilitarli).

**File coinvolti** (tutti nel tema, modificabili liberamente):

- `themes/flavour-pcgenzano/layouts/partials/accessibility-toolbar.html` — markup del FAB + dialog (~150 righe).
- `themes/flavour-pcgenzano/static/css/a11y-toolbar.css` — stili del FAB + dialog + le classi `html.a11y-*` che applicano le preferenze al sito.
- `themes/flavour-pcgenzano/static/js/a11y-toolbar.js` — logica (apri/chiudi, focus trap, Esc, persistenza localStorage, sync UI ↔ stato).
- `themes/flavour-pcgenzano/layouts/_default/baseof.html` — include il partial e linka CSS+JS. Contiene anche un **inline early script** nel `<head>` che applica le preferenze salvate **prima del rendering**, evitando il flash visivo (FOUC) quando l'utente ha contrasto invertito o testo grande.

**Persistenza:** chiave `pcgenzano-a11y-prefs` in `localStorage`. Il bottone "Reimposta tutto" del dialog ripulisce stato e storage.

**Cosa va NON fatto:**

- Non sostituirlo con widget commerciali tipo AccessiBe / UserWay / Equally AI: il W3C-WAI e le associazioni delle persone con disabilità sconsigliano questi "overlay" che mascherano problemi di accessibilità invece di risolverli.
- Non rimuovere l'inline early script in `<head>`: senza quello, ogni ricarica produce un flash di testo non scalato o sfondo non invertito.
- Non spostare il FAB in basso a destra: c'è già il `back-to-top` (e su mobile anche il SOS-112), si crea sovrapposizione.
- Non aggiungere preferenze complesse "alla overlay" (modalità autismo, modalità ADHD, ecc.): sono pseudo-scientifiche. Se vuoi estendere, aggiungi solo controlli di **preferenza di lettura** misurabili (font, contrasto, spaziatura, animazioni).

**Cosa si può estendere senza problemi:**

- Aggiungere nuovi livelli di dimensione testo (oggi 100/110/125/150%).
- Aggiungere nuove palette di contrasto.
- Aggiungere link nel dialog verso risorse interne (es. Glossario, FAQ).
- Aggiungere toggle che nascondono elementi UI a richiesta dell'utente (pattern `html.a11y-hide-*`): es. *"Nascondi pulsanti flottanti"* sezione "Pulsanti flottanti" del dialog → toggle `hideAssistantFab` + `hideSosFab` → classi `html.a11y-hide-assistant-fab` / `html.a11y-hide-sos-fab` → regole `display: none` scoped in `custom.css`. Vincolo: il **FAB a11y stesso non si nasconde mai** (è il controllo per riabilitare gli altri).

**Pagina pubblica correlata:** `content/accessibilita/_index.md` descrive il toolbar al cittadino e dà istruzioni complementari sugli strumenti di sistema (zoom OS, screen reader NVDA/VoiceOver/TalkBack, contrasto OS, riconoscimento vocale). Mantenere allineate le due descrizioni se modifichi le funzioni del toolbar.

## Assistente FAB (bottone "Aiuto" su tutte le pagine)

Su ogni pagina del sito, in basso a sinistra **sopra il toolbar di accessibilità**, è presente un bottone "💬 Aiuto" blu istituzionale che porta all'**Assistente virtuale** (`/assistente/`). Convenzione FAB del sito:

- **bottom-left**: a11y toolbar (in basso) + assistente FAB (sopra, ~5.5rem)
- **bottom-right**: back-to-top (sempre) + sos-112 (mobile)

**File coinvolti:**

- `themes/flavour-pcgenzano/layouts/partials/assistente-fab.html` — markup `<a>` con auto-skip su 3 sezioni
- `themes/flavour-pcgenzano/static/css/custom.css` sezione **ASSISTENTE FAB v2.1** — stili (pill su desktop, cerchio coordinato col FAB a11y su mobile, hover lift, stampa nascosto, rispetto `prefers-reduced-motion` + classe `html.a11y-pause-anim`)
- `themes/flavour-pcgenzano/layouts/_default/baseof.html` — include `{{ partial "assistente-fab.html" . }}` dopo `accessibility-toolbar.html`

**Skip automatico** su 3 sezioni dove sarebbe ridondante o distrarrebbe:
- `/assistente/` — loop visivo (sei già lì)
- `/emergenza/` — pagina lite ultraleggera (44KB), non aggiungere FAB
- `/cerca/` — già un motore di ricerca interno

Logica skip in `assistente-fab.html`: `{{ $skipSections := slice "assistente" "emergenza" "cerca" }}{{ $skip := in $skipSections .Section }}`. Per aggiungere una sezione da escludere, allungare la slice.

**Design v2.1 (maggio 2026):**
- **Desktop (>575.98px):** pill blu con label "Assistente virtuale" visibile + icona `bi-chat-dots-fill`.
- **Mobile (≤575.98px):** cerchio 50px dark blue con bordo bianco 3px, in coppia visiva sopra il FAB accessibilità (stessa forma, stesso bordo, stesso focus arancione `#ff6600`, stessa colonna sinistra). Label nascosto via sr-only style ma accessibile a screen reader (aria-label sul `<a>` + classe `.assistente-fab-label`).
- L'utente può **nascondere temporaneamente** il FAB Assistente dal pannello *"Strumenti di accessibilità"* → sezione *"Pulsanti flottanti"* → toggle *"Nascondi pulsante Assistente virtuale"*. Persistito in `localStorage` con classe `html.a11y-hide-assistant-fab`. Stessa convenzione per SOS-112 (`html.a11y-hide-sos-fab`).

**Why è ovunque:** un Assistente virtuale è utile a chi entra dal motore di ricerca su una singola pagina e non sa orientarsi nel sito. Tenerlo solo nel menu lo rende invisibile all'80% degli utenti che non aprono i dropdown. Il FAB lo rende ubiquo come il SOS-112.

**Cosa NON fare:**
- Non spostarlo bottom-right: collide con `back-to-top` + `sos-112` mobile.
- Non sostituirlo con un chatbot LLM: l'Assistente è un albero decisionale deterministico (regola `06-protezione-civile-scientifica.md` e `04a-hugo-shortcode-partial.md` § "Assistente guidato"), nessuna API runtime, nessun rischio di risposte sbagliate in emergenza.
- Non rimuovere lo skip su `/assistente/` (loop), `/emergenza/` (peso pagina lite), `/cerca/` (già motore di ricerca).

## Bozze social automatiche (Gemini API + Pillow)

Genera bozze post social (X, Facebook, Instagram, Telegram) + immagini per il **feed** (post/carosello 1080×1350, 4:5) e le **storie** (1080×1920, 9:16) dagli articoli. Testi via **tier gratuito Gemini 2.5 Flash** (costo zero); immagini via Pillow (nessun costo né limite di quota).

**Componenti operativi:**
- `scripts/genera-social.py` — motore Python: legge le rules `.claude/rules/02|03|06.md` e `comunicazione-social.md` (dal 21/10/2026, senza la sezione sulla Misericordia di Ariccia: `SEZIONI_ESCLUSE`) e le inietta nel system prompt di Gemini, ottiene 4 testi via JSON strutturato, salva i `.txt` in `social-bozze/AAAA/MM/<slug>/`.
- `scripts/genera-immagini-social.py` — Pillow: genera le immagini, il file dei loro testi alternativi (`testi-alternativi.json`, dal 21/10/2026) e il `README.md` della cartella. Font ufficiale **Titillium Web** (design system `.italia`, già nel repo `static/vendor/bootstrap-italia/`), colori istituzionali (#003366 + accento giallo #ffbe2e).
- `scripts/genera-social.sh` — wrapper bash sequenziale.
- `.github/workflows/genera-social-bozze.yml` — automazione CI a ogni push articolo **e al termine di ogni deploy** (la chiama `deploy.yml` dopo il caricamento su Aruba), perché anche gli articoli calendarizzati abbiano il materiale quando vanno online (22/09/2026).
- `scripts/social_comune.py` + `scripts/social-pronti.py` — regole comuni (articolo online in ora italiana, materiale completo, candidato alla pubblicazione automatica) e i comandi `mancanti` / `sveglia` / `attendi` / `controlla`.

**5 tipi di slide** (tutti 4:5 tranne la storia 9:16):
- **Title card** — titolo + badge colorato per categoria + accento. Apre sempre il carosello (o è il post singolo).
- **Citazione** — una frase forte dell'articolo, dal frontmatter `social_citazione`.
- **Punti chiave "In sintesi"** — elenco 2-5 punti, dal frontmatter `social_punti`.
- **Foto** — immagine inline `{{< foto >}}` mostrata **intera, mai tagliata** (fit-contain) su sfondo sfocato di se stessa, card con angoli arrotondati + ombra.
- **Storia** (9:16) — foto reale in evidenza (o titolo) + descrizione + CTA "Leggi sul sito".

**Cornice di microtesto (01/10/2026):** cover tipografiche (`genera-cover.py`) e immagini social (`genera-immagini-social.py`) portano lungo i quattro bordi la provenienza del Gruppo in caratteri di 8 px a bassa opacità (`scripts/microtesto_cornice.py`, stessa idea della cartina meteo): invisibile da lontano, leggibile ingrandendo, mai sopra le foto. Vale per le immagini generate da quella data; le esistenti non si rigenerano. **Dal 22/10/2026 anche sulle grafiche fatte in altro modo** (locandine, programmi di grafica esterni), come per gli altri enti (regola `grafica.md`, § «Nome dell'ente e cornice di microtesto»): `python3 scripts/microtesto_cornice.py GRAFICA.png` scrive `GRAFICA-cornice.png` accanto all'originale (per un JPEG, `-cornice.jpg` in qualità 88), con il carattere di 8 px su 1080 px di larghezza e in proporzione sulle altre, il segno «cornice di microtesto» nel file e nessun metadato dell'originale salvo il profilo colore. Non sovrascrive nulla, non rifà la cornice su una grafica che la porta già (anche quella di un altro ente) e si ferma sui bordi trasparenti. Le cover e le immagini social del sito hanno già la cornice ma non quel segno: lo script non va usato su di loro. La firma del Gruppo (la fascia blu con il logo, o il nome per esteso) deve esserci già: lo script la ricorda e non la aggiunge. Le prove (`--prova`) girano su ogni PR in `validate-pr.yml`. **Anno (30/12/2026, richiesta di Alessandro: «Accertati che l'anno 2026 cambi in 2027»):** è quello della data di pubblicazione, ora di Roma (`scripts/anno_grafica.py`), anche se la grafica si prepara l'anno prima; `genera-cover.py` e `genera-immagini-social.py` lo prendono da `date:`, la riga di comando da `--data-uscita` o dalla data nel nome del file. Se un articolo passa a un altro anno la copertina si rifà con `genera-cover.py --force`: sulle PR `scripts/check-anno-cornice.py` legge l'anno dentro i pixel e si ferma se è sbagliato (`--tutte` per controllarle tutte). Una pagina statica con l'anno del microtesto scritto nell'HTML va nell'elenco `PAGINE` di `scripts/aggiorna_anno_microtesto.py`, che a ogni deploy lo aggiorna nella copia costruita. Mai un cambio globale 2026→2027: fonti, date, revisioni delle schede, archivio e grafiche già pubblicate restano come sono.

🟢 **Prima slide con un'immagine dietro il titolo (24/12/2026, regola `comunicazione-social.md` § «Formati», dal 1° gennaio 2027).** Nel frontmatter `social_sfondo: "/images/<slug>-sfondo.webp"` (orizzontale, circa 1080×780, senza scritte) con `social_sfondo_alt` (obbligatorio): la prima slide mostra l'immagine fra la barra del Gruppo e un pannello blu con il titolo, la storia la mette in evidenza. L'immagine descrive quell'articolo ed è nostra o con licenza verificata. Se il file manca la generazione si ferma; `check-grafiche-social.py` lo segnala sulla PR. La copertina sul sito resta quella tipografica.

Ordine carosello: **title card → citazione → punti → foto** (max 10 slide). Se l'articolo ha `social_video` nel frontmatter, al posto del carosello esce quel video (Reel su Instagram, video su Facebook; rule 10 § "Pubblicazione automatica social"). Citazione e punti compaiono **solo se** i campi `social_citazione`/`social_punti` sono compilati nel frontmatter. Per CLAUDE.md § "Automatismo totale", Claude li compila **dal testo dell'articolo** quando lo scrive (mai inventati); il gate `pc-article-reviewer` ne verifica presenza e fedeltà. Le versioni "facile" (A2) sono escluse dalla generazione social.

🔴 **Il testo delle grafiche non si taglia mai (dal 13/10/2026).** Fino a quel giorno il generatore troncava ogni blocco a un numero fisso di righe (tre per punto della sintesi, cinque-otto per titoli e citazione, 240 caratteri con i puntini per la descrizione della storia), in silenzio: il post sul soccorso alpino è uscito su Instagram e Facebook con tre punti su quattro tagliati a metà frase, e il controllo dei post già usciti, fatto guardando le immagini pubblicate, ne ha trovati altri otto dal 20/09/2026 (lasciati come sono, per decisione dell'utente). Ora, nella sezione «Testo sempre intero» di `genera-immagini-social.py`:
- ogni blocco sceglie il **corpo più grande a cui entra intero** (titolo 74→52 px, citazione 60→44, sintesi 46→38, storia 58→46 e 30→26); la sintesi, se serve, **si divide su più slide** («IN SINTESI · 1/2»), sempre a punti interi; nella storia, se il testo non entra, si toglie prima la foto in evidenza e poi la descrizione, mai una frase a metà;
- prima di disegnare, ogni riga è confrontata con il suo riquadro e il testo impaginato con l'originale, parola per parola; i caratteri che Titillium Web non ha (→ ≥ ≤ ≈ ‰ №, le emoji) **fermano** la generazione (uscirebbero come spazi vuoti), i pedici numerici diventano cifre (CO₂ → CO2);
- se il testo non entra nemmeno così, **`TestoIncompleto`**: per quell'articolo nessuna immagine nuova viene scritta (si disegna in una cartella provvisoria e si sostituisce solo a fine riuscita) e **quelle che c'erano si tolgono**, lo script esce con 1 e il giro di `genera-social-bozze.yml` finisce in rosso dopo aver committato il resto. 🔴 Le immagini vecchie non si lasciano mai al loro posto (rilievo di revisione del 13/10/2026): non corrispondono al testo di adesso (versione precedente, o tagliate dal generatore di prima) e il repository social pubblica qualunque articolo abbia il feed e una didascalia, anche col giro orario, senza bisogno della sveglia. Senza immagini l'articolo resta senza post finché il testo non entra, e il controllo di salute giornaliero lo segnala fra gli articoli senza materiale;
- `scripts/check-grafiche-social.py` fa lo stesso calcolo senza disegnare ed è **bloccante su ogni PR** che tocca un articolo (`validate-pr.yml`; se cambia un generatore ricontrolla tutti gli articoli). Se scatta: accorciare `social_punti`, `social_citazione`, il titolo o la `description`, o riscrivere a parole il carattere che manca.
- Vietato rimettere limiti di righe con lo slicing (`[:3]`) o tagli di caratteri con i puntini.

♿ **Testi alternativi delle immagini (dal 21/10/2026).** Insieme alle immagini il generatore scrive `testi-alternativi.json` (`{"versione": 1, "feed": {"feed-carosello-1.jpg": "…", …}, "storia": "…"}`; per un post con una sola immagine la chiave è `feed-post.jpg`), che il repository social invia a Instagram (`alt_text`) e a Facebook (`alt_text_custom`), così chi usa un lettore di schermo sa che cosa dice la grafica (rule 03 § «Accessibilità dei post sui social media»). Sezione «Testi alternativi» del generatore:
- i testi nascono **solo da ciò che la grafica disegna**: prima slide = grafica del Gruppo con etichetta e titolo interi; citazione = «Citazione dall'articolo: …» intera; sintesi = tutti i punti in ordine, con «1 di 2» se la sintesi è divisa; foto = `alt` dello shortcode `{{< foto >}}` più l'attribuzione della didascalia («Foto: …», «Immagine: …», «Fonte: …»); affiliazioni = le righe scritte sotto i loghi, codice E10435833 compreso; storia = titolo e descrizione come compaiono, la foto in evidenza se c'è, l'invito finale;
- al massimo **1000 caratteri** (limite di Instagram): se servisse, si tolgono frasi intere dalla fine, mai una parola a metà; mai «immagine di»/«foto di» in apertura, niente emoji, punto finale (`controlla_testi_alternativi`);
- il file è **facoltativo**: se non si riesce a comporlo le immagini escono lo stesso, e `social_comune.py`/`social-pronti.py` non lo contano per dire se il materiale è completo. Si toglie insieme alle immagini (`togli_immagini`), perché descrive solo quelle;
- per il materiale fatto prima, `genera-immagini-social.py --solo-testi-alternativi --all` lo aggiunge agli articoli ancora nella finestra di pubblicazione (72 ore) **senza toccare le immagini**: le ridisegna in una cartella provvisoria e scrive il file solo se coincidono con quelle presenti (altrimenti l'articolo è cambiato dopo le immagini e lo dice). `genera-social-bozze.yml` lo esegue a ogni giro che prepara materiale; le prove sono in `scripts/test-testi-alternativi.py`, eseguite su ogni PR da `validate-pr.yml`.

**Cartelle e nomi file (a prova di errore — la destinazione è nel nome):**
- `social-bozze/AAAA/MM/<slug>/` — fuori da Hugo (non deployata), solo nel repo. Contiene tutto il materiale social di un articolo:
  - 4 file `.txt` (X/Facebook/Instagram/Telegram) — testi indipendenti per canale (puoi pubblicare anche su un solo social).
  - `feed-post.jpg` (post con una sola immagine) **oppure** `feed-carosello-1.jpg … feed-carosello-N.jpg` (carosello) → **FEED** (Instagram + Facebook).
  - `storia.jpg` → **STORIE** (Instagram + Facebook).
  - `testi-alternativi.json` — testo alternativo di ogni immagine (dal 21/10/2026; facoltativo, vedi sopra).
  - `README.md` — mappa "dove va ogni file" (scritto da `genera-immagini-social.py`).
- Per **X** e **Telegram** vanno bene le immagini del feed (Telegram le mostra intere, X le espande al tap): nessuna misura dedicata.
- (Storico) Fino al 2 maggio 2026 le immagini erano in `static/images-social/` (URL Aruba), poi in `social-bozze/`. Fino al 23 maggio 2026 i nomi erano `instagram-post*.jpg`/`instagram-story.jpg`, formato 1080×1080 font Liberation Sans: migrati a `feed-*`/`storia`, 4:5 (1080×1350), font Titillium Web.

**Setup chiave:**
- Locale: `export GEMINI_API_KEY="..."` in `~/.bashrc` (chiave gratuita da `aistudio.google.com/apikey`).
- CI: GitHub Secret `GEMINI_API_KEY`.

Le foto utente vanno **sempre** inline nel corpo come `{{< foto >}}` (mai nel banner): lo script le rileva e le mette in carosello automaticamente. Se l'articolo non ha foto inline, il carosello = title card (+ citazione/punti se presenti).

**Regole della scrittura sociale**: caricate dinamicamente dalle rules `02-content-design-pa.md` (linguaggio AGID, hashtag stabili, struttura post crisi), `03-accessibility.md` (a11y social: alt text, max 2 emoji, no Unicode decorativi), `06-protezione-civile-scientifica.md` (codici colore, struttura 6 punti per allerte), `comunicazione-social.md` (dal 21/10/2026: i consigli dei webinar nazionali su tono, testi e didascalie, parole su disabilità e fragilità, persone nelle foto; la sezione sulla Misericordia di Ariccia resta fuori). Le regole del prompt e le rules del repository prevalgono, come dice la regola stessa.

🟢 **Articoli solo per il sito: `social: false` (dal 05/11/2026).** Con `social: false` nel frontmatter l'articolo resta sul sito e basta: `genera-social.py` e `genera-immagini-social.py` non producono testi né immagini, `social-pronti.py` non lo mette fra i mancanti né fra i retrodatati del controllo di salute, e `social_comune.candidato_auto` lo esclude. Senza materiale in `social-bozze/` il repository privato non ha nulla da pubblicare. Nasce per gli articoli d'archivio del 2026, scritti il 05/11/2026 e datati al giorno dell'evento (istruzione di Alessandro: «Senza pubblicazione sui social»). Telegram non c'entra: avvisa solo per i badge `Allerta` ed `Emergenza`.

🔴 **Controllore dei testi (dal 15/11/2026).** Prima di salvare, `genera-social.py` riporta i link del sito all'indirizzo canonico (`correggi_link`), verifica che ogni numero dei post compaia nell'articolo e fa rileggere i quattro testi a un revisore (seconda chiamata a Gemini, temperatura zero, articolo intero). Testi con problemi: una riscrittura con gli errori indicati, poi i testi di riserva. Dettagli in rule 11 § «Pubblicazione automatica social».

**Cosa NON fa** (intenzionalmente):
- Non pubblica nulla: si ferma alle bozze. Dal 20/09/2026 Instagram e Facebook sono serviti dal repo privato `social-pc-genzano`, che prende il materiale da `social-bozze/` e lo pubblica insieme all'articolo, appena la pagina risponde sul sito (rule 10 § "Pubblicazione automatica social"). X resta copia/incolla manuale; Telegram ha il suo avviso automatico solo per gli articoli urgenti (`notifica-telegram-articolo.yml`).
- Non aggiunge informazioni che non sono nell'articolo nemmeno nei **testi di riserva**: quando Gemini non risponde (`genera-social.py --riserva`) i testi si compongono da titolo, descrizione e `social_punti` del frontmatter, che hanno già passato il gate editoriale.
- Non aggiunge informazioni che non sono nell'articolo (testo delle slide preso dall'articolo, mai inventato).
- Non sostituisce la rilettura umana.

**Documentazione operativa completa** in `scripts/README-social.md`. **Workflow mobile-first** in `MANUALE-MOBILE.md` (root).

## Coach + TTS sui giochi statici (`giochi/assets/`)

I giochi statici della sezione Giochi della Sicurezza vivono in `static/giochi/{infanzia,primaria,ragazzi}/` (giochi totali) e usano un sistema condiviso di onboarding e teoria di rinforzo.

**Asset condivisi** in `static/giochi/assets/`:
- `css/giochi.css` — palette, card hub, badge, focus visibile, guardrail responsive globale.
- `css/coach.css` — bottone trigger inline, dialog modale, hint contestuale, bottone TTS. Tre varianti per fascia (rosso/verde/blu).
- `js/coach.js` — modulo IIFE: manifest dei giochi, dialog accessibile (`role=dialog`, focus trap, ESC), hint contestuale, TTS via Web Speech API. Auto-init via `data-coach-game="<id>"` sul `<body>` di ogni gioco.
- `js/progressione.js`, `js/attestato.js`, `js/audio-sintetico.js`, `js/comune.js`, `js/attestato-inclusivo.js` — utilities di gameplay condivise.

**Per ogni nuovo gioco** servono 3 righe HTML:
1. `<link rel="stylesheet" href="/giochi/assets/css/coach.css">` in `<head>` (dopo `giochi.css`).
2. `<body data-coach-game="<id-univoco>">` (l'attributo aggiunto al tag esistente).
3. `<script src="/giochi/assets/js/coach.js" defer></script>` prima di `</body>`.

E **una voce nel manifest `CONTENUTI`** dentro `coach.js` con titolo, regola, come si gioca, link teoria. Specifiche di accessibilità e contenuto in `03-accessibility.md` § "Coach dei giochi".

## TTS sulle storie e fiabe (`storie-e-racconti/assets/tts-storia.js`)

Le fiabe in `static/formazione/storie-e-racconti/*/` hanno un bottone "🔊 Ascolta" via Web Speech API. Modulo standalone in `static/formazione/storie-e-racconti/assets/tts-storia.js`, auto-init via `DOMContentLoaded`, inietta il bottone nella `.storia-toolbar` di ogni storia. Legge `.storia-titolo-principale` + `.storia-corpo` spezzando in chunk di ~200 caratteri per fiabe lunghe.

**Per nuove storie:** includere il `<script src="/formazione/storie-e-racconti/assets/tts-storia.js" defer></script>` prima di `</body>`. Il bottone si aggiunge automaticamente. Stile in `assets/storia-libro.css` sezione "Bottone TTS".

## Pagina 404 istituzionale

`themes/flavour-pcgenzano/layouts/404.html` è una **pagina di atterraggio del recupero**, non un vicolo cieco. Contiene:
- Form ricerca interna integrato (action su `/cerca/`)
- card di link rapidi alle pagine più consultate (Numeri Utili, Allerte Meteo, Cosa fare, Assistente, Diventa Volontario, Comunicazioni, Cartografia, Mappa Sito)
- Alert «in caso di emergenza chiama il 112»
- Script JS di redirect URL legacy (Joomla `*.html`) che si attiva solo se nessuna regola `.htaccess` server-side ha già intercettato l'URL

**Importante**: NON c'è un override `layouts/404.html` nella root del progetto (è stato rimosso aprile 2026). Vince quello del tema. Se in futuro qualcuno crea `layouts/404.html`, scavalca il template del tema e l'utente non vede più questa pagina.

## Banner homepage — striscia stagionale "caldo" + campagna volontariato (giugno 2026)

Due partial inseriti in `layouts/index.html`, entrambi con copertura `@media print` (nascosti) e accessibilità AGID. Sono **componenti homepage condizionali**: prima di aggiungerne altri, valutare l'affollamento.

- **`partials/banner-caldo.html`** — striscia stagionale "Consigli sul caldo". Chiamata alla riga ~159 di `index.html`, **prima** del bivio emergenza → compare sia in modalità ordinaria sia in emergenza. **Condizione stagionale decisa a build-time da Hugo** (non JS): `{{ $m := int (now.Format "1") }}{{ if and (ge $m 6) (le $m 9) }}` → renderizzata **solo da giugno a settembre** (il sito si rigenera ogni giorno, quindi l'on/off è automatico; fuori stagione l'HTML non è proprio emesso). Mostra icona `bi-thermometer-sun` + invito + bottone "Consigli sul caldo →" verso `/rischi-prevenzione/ondate-di-calore/`. Markup `.caldo-strip` (`role="region"` + `aria-label`); CSS sezione **STRISCIA CONSIGLI CALDO v1.0** in `custom.css` (ambra `#ffe9b8` su testo `#5a3e00`, bordo `#fd7e14`, focus `#ffbe2e`; nessuna animazione). Per disattivarla: rimuovere la chiamata al partial; per cambiare finestra: i limiti `(ge $m 6)`/`(le $m 9)`.
- **`partials/banner-volontariato.html`** — banner campagna Regione Lazio *«Non c'è Protezione Civile senza di te»* (reclutamento volontari). Chiamata alla riga ~242, **dentro il ramo `{{ else }}`** → **solo modalità ordinaria** (mai in emergenza). **Permanente** (nessun gate su data/stagione). Card BI a due colonne: immagine `static/images/2026-campagna-lazio-banner-orizzontale.webp` (mostrata intera, `alt=""`+`aria-hidden` perché decorativa, il testo è nella card) + colonna testo con eyebrow "Campagna della Regione Lazio", titolo, e `.stretched-link` "Diventa volontario" verso `/diventa-volontario/`. Lo **spot video** `static/video/campagna-lazio-non-ce-pc-senza-di-te-15s.mp4` non è nel banner ma nell'articolo `content/comunicazioni/2026-06-24-campagna-regione-lazio-diventa-volontario.md` (classe `figure.video-campagna`). CSS sezione **BANNER VOLONTARIATO HOMEPAGE v1.0** (hover/focus lift disattivato da `prefers-reduced-motion` + `html.a11y-pause-anim`). Vedi memory [[project_campagna_lazio_non_ce_pc_senza_di_te]].

## Homepage enhancements v1.0 (aprile 2026)

Quattro micro-miglioramenti grafici sulla **sola homepage** (scoped via `body.home-page`), tutti AGID-compliant, con copertura `prefers-reduced-motion` + `@media print` + toolbar a11y "pausa animazioni" + mobile (nessuna esclusione touch).

1. **Live dot pulse** (`.live-dot` + `@keyframes livePulse`) — cerchio blu `#003366` accanto al titolo della sezione notizie operative in homepage ("Il Gruppo e il territorio", ex "Notizie in Evidenza" fino al 30/08/2026), box-shadow espansiva 2.5s (pattern `sosPulse` in chiave informativa). Markup `<span class="live-dot" aria-hidden="true"></span>` in `partials/latest-news.html`.

2. **Reveal-on-scroll** (`.reveal-on-scroll.is-revealed` + `js/homepage-reveal.js`) — IntersectionObserver stdlib su `.quick-action-card`, `.card-servizio`, `.card-notizia-hero`, `section .card.border-danger`, `.stat-hero-item`, `.card-numero-utile`. Card con `opacity 0→1 + translateY(15px→0)` al viewport (threshold 0.15, rootMargin -50px). Auto-disable se reduced-motion o IntersectionObserver assente. `defer` solo per `.IsHome`.

3. **Hero pattern + gradiente animato** (`@keyframes heroGradientShift` + `body.home-page .hero-section::after`) — linee oblique sottili (`opacity: 0.045`) via `repeating-linear-gradient` sul gradiente blu; shift cromatico in 35s loop con `background-size: 180%`. Quasi impercettibile, dà profondità.

4. **Hover lift card + freccia CTA** — `translateY(-3px)` + ombra blu al `:hover`/`:focus-within`; la `bi-arrow-right` delle CTA scivola 4px a destra. Su mobile al `:focus-within` (touch).

CSS scoped sezione **HOMEPAGE ENHANCEMENTS v1.0** in `custom.css` (~150 righe). Body class `home-page` aggiunta condizionalmente in `baseof.html`: `<body{{ if .IsHome }} class="home-page"{{ end }}>` — necessaria per scope CSS, evita leak su altre pagine.

**Per disattivare tutto** (homepage piatta come pre-v1.0): rimuovi la condizione `.IsHome` dal body class in `baseof.html` — niente regole CSS si applicheranno (sono tutte scoped).

**Per estendere a un'altra pagina** (es. archivio comunicazioni): cambia la condizione in `baseof.html` o aggiungi una nuova body class, poi modifica i selettori CSS coerentemente.

Specifiche operative complete in `MANUALE-SITO.md` Parte 15.

## Strumenti articolo — box gemelli sopra/sotto (maggio 2026)

Da maggio 2026 **tutte le pagine** del sito (articoli, sezioni con `_index.md`, homepage) mostrano i **box blu istituzionali** che raggruppano gli strumenti, con stile visivo unificato ma posizioni distinte per coerenza WCAG. Estensione del 16/05/2026 dopo richiesta utente di portare i 2 box "su tutte le pagine".

**Dove appaiono i 2 box:**

| Template | Box "Leggi" (sopra) | Box "Condividi e scarica" (sotto) |
|---|---|---|
| `_default/single.html` (articoli `/comunicazioni/`, e pagine con `layout: "single"` come `/contatti/`, `/glossario/`, `/privacy/`) | Sì, salvo blacklist + WordCount >30 | Sempre (via `page-tools.html`) |
| `_default/list.html` (pagine sezione con `_index.md`: `/numeri-utili/`, `/chi-siamo/`, ecc.) | Sì, salvo blacklist + WordCount >30 | Sì, salvo blacklist + WordCount >30 |
| `layouts/index.html` (homepage) | **NO** (è un launcher di card e widget, non un articolo: TTS leggerebbe nav/icone) | Sì (sempre, in fondo) |
| Template specifici (`rischi-prevenzione/single.html`, `articoli-da-ascoltare/list.html`, `pittogrammi/single.html`) | Non ancora uniformati — eredita comportamento attuale del template, che usa `page-tools.html` per il box azione |

**Blacklist TTS (per il box "Leggi"):**
- Match su `.Section` + `.Kind == "section"` (NON su `.RelPermalink` come prima).
- Sezioni: `privacy`, `note-legali`, `accessibilita`, `social-media-policy`, `mappa-sito`, `attribuzioni-pittogrammi`, `cerca`, `glossario`, più `comunicazioni` (solo su list.html, è l'archivio di card).
- Fix 16/05/2026: il match su `.RelPermalink` vs `/privacy/` falliva su GitHub Pages (subpath `/sito-pc-genzano/privacy/`); `.Section` è invariante rispetto al baseURL.
- Articoli (`.Kind == "page"`) mai blacklist: `.Section == "comunicazioni"` blocca solo la list page, non il singolo articolo.

**Box sopra il corpo** — `.strumenti-articolo.strumenti-lettura`:
- Header: *"ℹ️ Leggi questo articolo in altri modi"*
- Contenuto: reading-time pill (`~N min`) + `leggi-ad-alta-voce` (TTS + segmented Lento/Normale/Veloce) + `scarica-braille` + `scarica-trascrizione-pdf` + **«Modalità Aula»** (dal 06/10/2026, partial `modalita-aula.html` + `js/modalita-aula.js`: la pagina diventa una sequenza di schermate a tutto schermo con testo grande, una per sezione h2, da proiettare in classe; il pulsante compare solo con almeno due h2; i riquadri interattivi, cioè con pulsanti, iframe o moduli, restano nella pagina; finestra modale accessibile con frecce, Esc e fuoco al titolo; dal 16/10/2026 i pulsanti flottanti si nascondono finché l'aula è aperta, e il pulsante «Proietta» (Presentation API, solo Chrome/Edge, altrove non compare) apre la stessa pagina con `#aula-schermo` su un altro schermo e le manda la schermata già composta, così il dispositivo del docente fa da telecomando; incluso anche in `rischi-prevenzione/single.html` accanto al tempo di lettura)
- Condizione: `$ttsEnabled (gt .WordCount 30)` (stessa condizione del TTS legacy)
- Logica WCAG: gli strumenti di **consumo accessibile** (TTS, braille, PDF) devono essere disponibili PRIMA del corpo, perché chi è cieco/dislessico/L2 deve trovarli subito.

**Box sotto il corpo** — `.strumenti-articolo.strumenti-azione`:
- Header: *"ℹ️ Condividi e scarica"*
- Contenuto: data ultimo aggiornamento + Stampa + QR (auto-nascosto se file manca) + **«Salva tra i miei contenuti»** (dal 06/10/2026: salva la pagina solo nel browser, `js/miei-contenuti.js`, chiave `pcgenzano-miei-contenuti`, elenco su `/i-miei-contenuti/`; pulsante nascosto finché lo script non verifica che il browser possa salvare, mai su home e sulla pagina dell'elenco; link nel piè di pagina in `hugo.toml` **e** `site-chrome.js`; informativa privacy § «Dati che restano solo nel tuo browser») + share buttons (WhatsApp/Telegram/FB/X/LinkedIn/Email/Copia/Altre app via Web Share API)
- Renderizzato da `partials/page-tools.html` (riusato anche su pagine non-articolo: rischio, piano, pittogrammi, articoli-da-ascoltare)
- Logica WCAG: gli strumenti di **azione post-lettura** (stampa, QR, condivisione) si usano DOPO aver letto l'articolo, non prima.

CSS scoped sezione **STRUMENTI ARTICOLO v1.0** in `custom.css`. Box con sfondo `#e7f0fa`, bordo sinistro 4px `#003366`, border-radius 6px. I partial atomici interni (`tts-wrapper`, `braille-download`, `trascrizione-pdf-download`) hanno margine/padding/sfondo azzerati dentro al wrapper. Gli hint testuali ridondanti (`.braille-download-hint`, `.trascrizione-pdf-hint`) sono nascosti dentro il wrapper (l'utente ha chiesto 1-2 righe pulite, non hint sotto ogni bottone). Mobile: gap ridotto. Stampa: entrambi i box nascosti via `@media print`.

**Storia del layout** (16/05/2026): segnalato dall'utente che *"il bottone QR sta in fondo mentre gli altri in alto"*. Tre opzioni valutate (A unico box sopra, B due box gemelli, C tutto sopra + share sotto): scelta (B) per la logica WCAG (accessibilità prima del contenuto). Stessa data, estensione dei 2 box **a tutte le pagine**: `_default/list.html` (lettura + azione su pagine sezione) e `layouts/index.html` (solo azione, è un launcher). Fix collaterale: blacklist TTS da `.RelPermalink` a `.Section` (GitHub Pages subpath); bottone QR da `btn-outline-secondary` a `btn-outline-primary`.

**Naming dei file QR** (allineato fra `qr-articolo.html` partial e `scripts/genera-qr-articoli.py`):
- Kind `home` → `static/qr/home.png` (homepage)
- Kind `section` → `static/qr/<section>.png` (es. `contatti.png` per `/contatti/`)
- Kind `page` → `static/qr/<basename>.png` (es. `2026-05-15-foo.png` per articolo)
- Sezioni multilingua (`english/`, `francais/`, `deutsch/`, `espanol/`, `portugues/`, `romana/`, `esperanto/`) **escluse** dalla generazione QR: i loro `_index.md` userebbero gli stessi nomi sezione delle versioni italiane creando conflitti (`/english/cosa-fare-adesso/` vs `/cosa-fare-adesso/`). Le traduzioni sono pagine secondarie, il QR per loro ha valore marginale.

**Per estendere/modificare**: il box sopra è renderizzato direttamente in `_default/single.html` (riga ~92). Il box sotto è in `partials/page-tools.html`. Aggiungere un nuovo strumento di lettura accessibile = nuovo partial atomico chiamato dentro `.strumenti-articolo-body` del box sopra. Aggiungere un nuovo strumento di condivisione = riga aggiuntiva nel box sotto. Non duplicare i bottoni nei due box: l'utente li trova solo dove servono.
