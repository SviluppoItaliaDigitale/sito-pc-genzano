# Il giro dell'emergenza: dati e disegni

Pagina: `static/giochi/primaria/giro-dell-emergenza/`. Carte, regole (`regole` per il foglio, `regole_schermo` per la pagina), caselle e fonti stanno solo in `data.json`: da lì nascono i dati della pagina (`js/dati.js`) e i tre PDF (`stampa/`).

| File | Che cosa fa |
|---|---|
| `data.json` | 24 carte, regole, caselle, mosse, fonti e testi del kit |
| `ente.json` | nome, sito, colori, logo, carattere e pedine dell’ente |
| `spiral.py`, `art.py`, `pedine.py`, `tabellone.py` | tracciato, 14 scene, 4 mezzi, tabellone (SVG, `disegno.py`) |
| `risposte.py` | ordine delle risposte sulle carte stampate, uguale per carte, soluzioni e controlli |
| `printkit.py` | impaginazione di tabellone A3, kit A4 e dado A4 |
| `genera.py` | scrive dati e PDF; con `--check` controlla che coincidano |
| `copertina.py` | `img/copertina.jpg` e `img/scheda.jpg`, solo se cambia il tabellone |

Dopo una modifica a `data.json` o ai disegni:

```bash
python3 scripts/giro-emergenza/genera.py            # CHROMIUM_PATH se Chromium non è quello di Playwright
for f in kit-a4 tabellone-a3 dado-a4; do python3 scripts/audit-pdf-accessibilita.py --aggiorna /giochi/primaria/giro-dell-emergenza/stampa/giro-dell-emergenza-$f.pdf; done
```

L'anno della cornice viene da `scripts/anno_grafica.py`: è quello di oggi, oppure quello di `--data-uscita AAAA-MM-GG`. Il generatore si ferma se un testo esce dal foglio o dalla carta, o se la risposta giusta è la più lunga in più di 10 carte su 24 (si indovinerebbe dalla lunghezza). Sulle PR `validate-pr.yml` lancia `genera.py --check` e le quattro prove del gioco: `prove/prova-giro.cjs` (partite intere, guida, impaginazione), `prove/prova-doppio.cjs` (doppio clic, doppio tocco, tasti tenuti premuti), `prove/prova-risposte.cjs` (risposte in ordine casuale sullo schermo) e `prove/prova-rimbalzo.cjs` (arrivo esatto alla 36 e ritorno indietro).

**Come si vince** (dal 01/01/2027): solo con il numero esatto. I passi in più si fanno tornando indietro dalla 36 e vale la casella d'arrivo; lo stesso per le mosse delle carte, che non fanno pescare di nuovo. Sotto la casella 1 non si va. Nel gioco la strada la calcola una funzione sola, `percorso()` in `js/script.js`.

Sulle carte stampate la lettera della risposta giusta viene da `chiavi_stampa` in `data.json` (12 lettere per mazzo); sullo schermo le risposte si rimescolano da sole a ogni pescata. Il generatore e `--check` si fermano se una chiave non ha quattro A, quattro B e quattro C, ha tre lettere uguali di fila o segue un ciclo, e se la lettera della soluzione stampata non è quella della risposta giusta sulla carta.

PDF per un altro ente, con gli stessi testi: `genera.py --ente FILE.json --radice CARTELLA --uscita CARTELLA`. Il file della Misericordia di Ariccia è `scripts/gemello-pc/giro-ente.json` nel suo repository.

Configurazione pedine: ogni ente può dichiarare in ente.json quattro oggetti distinti con nome e svg (contenuto SVG interno, viewBox 0 0 96 60). I numeri colorati dei giocatori sono sovrapposti senza cambiare la livrea. Il kit comprende anche il dado da costruire di 30 mm (PDF A4 separato).

I mezzi di Genzano sono disegnati sulla base delle livree reali documentate in static/giochi/pronto-intervento/dati/mezzi.json: defender-m02, atego-ab01, doblo-m05, cabstar-pa01; i badge numerati distinguono i giocatori senza colori di carrozzeria inventati.
