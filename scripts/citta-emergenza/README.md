# La città dell'emergenza: sorgenti

Pagina pubblica: `/giochi/citta-dell-emergenza/` · scheda: `/catalogo-giochi/citta-dell-emergenza/`.

- `dati.js`: i 31 luoghi della città (`Z`), i casi particolari (`CASI`), le missioni del gioco (`MIS`), i gruppi (`GRU`).
- `dati-mare.js`: i sei luoghi di «Mare e costa» (dal 02/01/2027), con casi, missioni, compiti e fonti. In tutto i luoghi sono 37.
- `mare.js`: la costa di fantasia a est della città (spiaggia, lungomare, porto, collina sicura), il mare con onde, mareggiata e maremoto, le barche e le sei scene. Il livello dell'acqua è uno solo, `livelloMare(x,z)`: lo usano il disegno, le barche e la prova. Negli altri file restano solo gli agganci: terreno oltre x 96 (`suoloCosta`, `quotaCosta`), vista larga (`largaMare`), suoni.
- `fonti.js`: le fonti di ogni luogo. Una frase nuova senza riscontro in una fonte non si scrive.
- `scena.js`: modello 3D, schede, visita guidata, gioco. `pagina.html`: struttura e stile.
- `suoni.js`: effetti dei luoghi e musica di sottofondo, generati dal browser senza file audio. Volumi misurati il 28/12/2026: voce -16 LUFS, effetti fra -27 e -41, musica -31 (circa 10 dB in meno mentre parla la voce). Il segnale vero di IT-alert non si riproduce.
- `costruisci.mjs`: costruisce `static/giochi/citta-dell-emergenza/index.html` e `citta.js`, che **non si modificano a mano**.

```bash
npm install --no-save three@0.181.2 esbuild
node scripts/citta-emergenza/costruisci.mjs
```

Sicurezza (30/12/2026): dopo «Ferma la perdita» le persone restano al chiuso finché le autorità non comunicano il cessato allarme; il fumo non si attraversa; placche del DAE solo sul torace nudo, nessuno tocca durante analisi e scarica; nella valanga si controlla subito il respiro. Lo verifica `prova-citta.cjs`.

Nelle scene del mare il soccorso in acqua lo fanno Guardia Costiera, Vigili del fuoco e bagnino; Protezione Civile comunale e Misericordia lavorano solo a terra, e nessun volontario regola il traffico. La costa è inventata e la scheda lo dice.

Le voci dei sei luoghi del mare sono da registrare (02/01/2027): finché il file manca, «Ascolta» resta muto e la scheda si legge.

La voce di ogni luogo è in `static/giochi/citta-dell-emergenza/voci/` e legge il campo `v`: se cambia il testo, si registra di nuovo il file (voce Serena, gratuita; «112» si scrive «uno uno due»). Prova: `static/giochi/citta-dell-emergenza/prove/prova-citta.cjs`.

Mezzi (30/12/2026): ogni strada, piazzola e rampa disegnata finisce nel registro `SUPERF` di `scena.js`; i mezzi si fermano e passano solo lì. `static/giochi/citta-dell-emergenza/prove/prova-mezzi.cjs` (misure in `mezzi.js`) percorre i 37 luoghi a passi di 0,05 secondi e si ferma se un mezzo esce di strada, tocca un oggetto o un altro mezzo, entra in acqua, compare, sparisce, si gira di scatto o non arriva. Dal 31/12/2026 guarda anche aiuole, persone e barelle (chi compare o sparisce in vista, passa dentro un'altra persona o sta sotto il suolo) e conclude e richiama ogni luogo a metà, dopo 1, 2 e 4 secondi. I casi rimandati sono in `RIMANDATI`, `ATTORI` e `FILE` di `mezzi.js`, per scena. Nei luoghi del mare `barche()` controlla che ogni barca stia in acqua e a galla, non tocchi moli, banchina, scogli o altre barche, non salti, e che nessuno a bordo passi dentro la cabina. Si può provare un solo luogo: `prova-mezzi.cjs http://127.0.0.1:8882 frana`. Dopo ogni spostamento di mezzi, case, alberi o persone va rilanciata.

Il gioco arriva anche sul sito della Misericordia di Ariccia, con la sua veste: lo importa `scripts/gemello-pc/importa.py` di quel repository. L'attributo `data-base` di `<html>` dice a quale sito portano i collegamenti delle schede.
