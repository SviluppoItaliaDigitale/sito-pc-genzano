# Il giro dell'emergenza: dati e disegni

Pagina: `static/giochi/primaria/giro-dell-emergenza/`. Carte, regole (`regole` per il foglio, `regole_schermo` per la pagina), caselle e fonti stanno solo in `data.json`: da lì nascono i dati della pagina (`js/dati.js`) e i due PDF (`stampa/`).

| File | Che cosa fa |
|---|---|
| `data.json` | 24 carte, regole, caselle, mosse, fonti e testi del kit |
| `ente.json` | nome, sito, colori, logo e carattere dei PDF |
| `spiral.py`, `art.py`, `pedine.py`, `tabellone.py` | tracciato, 14 scene, 4 mezzi, tabellone (SVG, `disegno.py`) |
| `printkit.py` | impaginazione di tabellone A3 e kit A4 |
| `genera.py` | scrive dati e PDF; con `--check` controlla che coincidano |
| `copertina.py` | `img/copertina.jpg` e `img/scheda.jpg`, solo se cambia il tabellone |

Dopo una modifica a `data.json` o ai disegni:

```bash
python3 scripts/giro-emergenza/genera.py            # CHROMIUM_PATH se Chromium non è quello di Playwright
for f in kit-a4 tabellone-a3; do python3 scripts/audit-pdf-accessibilita.py --aggiorna /giochi/primaria/giro-dell-emergenza/stampa/giro-dell-emergenza-$f.pdf; done
```

L'anno della cornice viene da `scripts/anno_grafica.py`: è quello di oggi, oppure quello di `--data-uscita AAAA-MM-GG`. Il generatore si ferma se un testo esce dal foglio o dalla carta. Sulle PR `validate-pr.yml` lancia `genera.py --check` e le due prove del gioco: `prove/prova-giro.cjs` (partite intere, guida, impaginazione) e `prove/prova-doppio.cjs` (doppio clic, doppio tocco, tasti tenuti premuti).

PDF per un altro ente, con gli stessi testi: `genera.py --ente FILE.json --radice CARTELLA --uscita CARTELLA`.
