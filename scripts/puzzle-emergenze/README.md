# Puzzle delle emergenze: disegni e strumenti

Pagina: `static/giochi/primaria/puzzle-emergenze/`. Il gioco è diviso in due parti.

| Parte | Dove | Che cosa contiene |
|---|---|---|
| Base comune | `index.html`, `css/`, `js/motore.js`, `prove/` | regole, incastri, vassoio, tastiera, suoni, prove |
| Pacchetto dell'ente | `ente/` e `img/copertina.jpg` | 24 scene, testi alternativi, consigli con la fonte, temi, colori, cornice |

La base non nomina mai un ente. Il sito della Misericordia di Ariccia importa la base e usa il proprio pacchetto: il suo `importa.py` non legge mai `ente/` da qui.

| File | Che cosa fa |
|---|---|
| `kit.py` | persone, mani, case, alberi, mezzi: i pezzi con cui si compongono le scene |
| `scene_pc.py` | le prime otto scene della Protezione Civile, l'elenco di tutte e 24 e la scelta della copertina |
| `scene_pc_rischi.py` | frana, neve, vento, calore, blackout, maremoto, vulcano, gas dal suolo |
| `scene_pc_lavoro.py` | scuola, area di attesa, Centro Operativo Comunale, strada chiusa, acqua, radio, drone, fiume |
| `scene_pc_pezzi.py` | divisa, oggetti, cartelli e persone che tornano in più scene |
| `genera.py` | scrive scene SVG, miniature e copertina; `--controlla` dice se i file sono quelli dei disegni |
| `somiglianza.py` | divide ogni scena in 64 riquadri e si ferma se due sono quasi uguali |

## Temi

Il filtro per tema è facoltativo. Nel pacchetto dell'ente `gruppi` elenca i temi nell'ordine dei pulsanti (`{ id: 'meteo', titolo: 'Meteo' }`) e ogni scena dice il suo con `gruppo: 'meteo'`. Con almeno due temi pieni compaiono «Tutte» e un pulsante per tema; senza `gruppi` la pagina mostra il solo elenco. «Un'altra immagine» resta nel tema scelto.

Anche `fonte2` è facoltativa: serve quando un consiglio si appoggia a due documenti.

## Comandi

Dopo una modifica ai disegni:

```bash
python3 scripts/puzzle-emergenze/genera.py                 # CHROMIUM_PATH se Chromium non è quello di Playwright
python3 scripts/puzzle-emergenze/somiglianza.py static/giochi/primaria/puzzle-emergenze/ente --dettagli
node static/giochi/primaria/puzzle-emergenze/prove/prova-puzzle.cjs http://127.0.0.1:8883/giochi/primaria/puzzle-emergenze/
```

La prova accetta un secondo argomento con i soli gruppi da eseguire: `partite`, `trascina`, `cambi`, `tastiera`, `tocco`, `ridotto`, `archivio`, `larghezze`, `gira`, `mescola`, `ricariche`, `axe`, `guasti`, `temi`. Con tante scene le partite si dividono: `SCENE=1-6 node … partite` gioca solo le scene dalla prima alla sesta. Sulle pull request la esegue il job `puzzle-emergenze` di `validate-pr.yml`.

Un consiglio si cambia solo dopo aver riaperto la sua fonte; la data dell'ultima lettura è in testa a `ente/pacchetto.js`.

## Puzzle da stampare

La pagina `static/giochi/primaria/puzzle-emergenze/stampa.html?id=alluvione&livello=tutti`
usa le scene SVG del pacchetto dell'ente, senza esportare di nuovo i disegni
o duplicare PDF nel repository. L'utente sceglie un'immagine e i pezzi (4, 9,
16, 36 o 64, oppure tutti): ottiene il modello intero e una tavola A4
orizzontale per livello (220 × 165 mm), con linee dritte a doppio contrasto.
Il pulsante richiama la stampa nativa del browser: da lì si stampa oppure si
salva come PDF. Nessuna modifica alle partite online.

Per collaudare ogni scenario, ogni livello, la pagina A4 e il collegamento
dal gioco, servire il tema e static come per le altre prove, quindi eseguire
`node static/giochi/primaria/puzzle-emergenze/prove/prova-stampa.cjs URL_GIOCO`
(con Playwright e pdfinfo/Poppler). La prova confronta anche le difficoltà
del gioco con quelle di stampa, così eventuali nuovi livelli non passano inosservati.
