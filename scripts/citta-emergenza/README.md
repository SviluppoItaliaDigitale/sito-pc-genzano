# La città dell'emergenza: sorgenti

Pagina pubblica: `/giochi/citta-dell-emergenza/` · scheda: `/catalogo-giochi/citta-dell-emergenza/`.

- `dati.js`: i 24 luoghi (`Z`), i casi particolari (`CASI`), le missioni del gioco (`MIS`), i gruppi (`GRU`).
- `fonti.js`: le fonti di ogni luogo. Una frase nuova senza riscontro in una fonte non si scrive.
- `scena.js`: modello 3D, schede, visita guidata, gioco. `pagina.html`: struttura e stile.
- `costruisci.mjs`: costruisce `static/giochi/citta-dell-emergenza/index.html` e `citta.js`, che **non si modificano a mano**.

```bash
npm install --no-save three@0.181.2 esbuild
node scripts/citta-emergenza/costruisci.mjs
```

La voce di ogni luogo è in `static/giochi/citta-dell-emergenza/voci/` e legge il campo `v`: se cambia il testo, si registra di nuovo il file (voce Serena, gratuita; «112» si scrive «uno uno due»). Prova: `static/giochi/citta-dell-emergenza/prove/prova-citta.cjs`.
