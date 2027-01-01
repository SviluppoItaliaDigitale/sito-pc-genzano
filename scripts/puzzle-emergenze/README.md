# Puzzle delle emergenze: disegni e strumenti

Pagina: `static/giochi/primaria/puzzle-emergenze/`. Il gioco è diviso in due parti.

| Parte | Dove | Che cosa contiene |
|---|---|---|
| Base comune | `index.html`, `css/`, `js/motore.js`, `prove/` | regole, incastri, vassoio, tastiera, suoni, prove |
| Pacchetto dell'ente | `ente/` e `img/copertina.jpg` | otto scene, testi alternativi, consigli con la fonte, colori, cornice |

La base non nomina mai un ente. Il sito della Misericordia di Ariccia importa la base e usa il proprio pacchetto: il suo `importa.py` non legge mai `ente/` da qui.

| File | Che cosa fa |
|---|---|
| `kit.py` | persone, mani, case, alberi, mezzi: i pezzi con cui si compongono le scene |
| `scene_pc.py` | le otto scene della Protezione Civile e la scelta della copertina |
| `genera.py` | scrive scene SVG, miniature e copertina; `--controlla` dice se i file sono quelli dei disegni |
| `somiglianza.py` | divide ogni scena in 64 riquadri e si ferma se due sono quasi uguali |

Dopo una modifica ai disegni:

```bash
python3 scripts/puzzle-emergenze/genera.py                 # CHROMIUM_PATH se Chromium non è quello di Playwright
python3 scripts/puzzle-emergenze/somiglianza.py static/giochi/primaria/puzzle-emergenze/ente --dettagli
node static/giochi/primaria/puzzle-emergenze/prove/prova-puzzle.cjs http://127.0.0.1:8883/giochi/primaria/puzzle-emergenze/
```

La prova accetta un secondo argomento con i soli gruppi da eseguire: `partite`, `trascina`, `cambi`, `tastiera`, `tocco`, `ridotto`, `archivio`, `larghezze`, `gira`, `mescola`, `ricariche`, `axe`, `guasti`. Sulle pull request la esegue il job `puzzle-emergenze` di `validate-pr.yml`.

Un consiglio si cambia solo dopo aver riaperto la sua fonte; la data dell'ultima lettura è in testa a `ente/pacchetto.js`.
