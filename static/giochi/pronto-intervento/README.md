# Pronto intervento: simulatore con i mezzi del Gruppo

Modalità «Pronto intervento» del motore comune dei simulatori (`../motore-castelli/`, lo stesso del sito della Misericordia di Ariccia). Pagina autonoma in `static/`, senza script o stili nella pagina e senza dipendenze esterne.

## Che cosa contiene
- `index.html`, `pronto.css`, `js/pronto.js`: pagina, stili e logica della modalità (attivazione della sala radio, autoparco, controlli prima della partenza, passi sul posto, risposta «Mezzo non idoneo»).
- `js/generatore.js`: genera un turno dal seme: giornata, tre interventi a catena, messaggi radio. Il primo intervento è quello della scheda; i due successivi tengono conto del mezzo scelto (7 volte su 10 adatti, altrimenti si risponde «Mezzo non idoneo»). Non usa il DOM: si prova da Node.
- Tipi di intervento (17, in `TIPI`): incendio nel bosco, rifornimento d'acqua ai mezzi antincendio, ramo pericolante, scantinato allagato, sacchi di sabbia, salita innevata, accesso da spalare; dal 17/12/2026 anche frana, caditoie e strada che si allaga, ondata di calore, persona anziana non rientrata, festa in paese, evacuazione preventiva, camion con merci pericolose, acqua non potabile, via danneggiata dopo una scossa, area di attesa. Giornate (7, in `GIORNATE`): estate, vento, pioggia, neve, terremoto, festa, ordinaria. Il blackout è escluso finché non si sa se il Gruppo ha un generatore o una torre faro.
- `dati/mezzi.json`: gli 8 mezzi del Gruppo con livree ricopiate dalle foto, accessi alle strade e ruoli (`aib`, `acqua_l`, `lama`, `cestello`, `sacchi`, `traino`, `posti`). L'idoneità a un intervento si decide dai ruoli, mai dal nome.
- `dati/regole.json`, `dati/testi.json`: regole e testi propri, fusi sopra quelli comuni. Ogni errore ha esito, che cosa fare di diverso, perché, fonte e frase da ricordare.
- `dati/regole.json`, sezione `cruscotto`, e `dati/comandi.json` (dal 02/01/2027): cruscotto facoltativo con volante, tachimetro, navigatore, radio e comandi di bordo, spiegato nel README del motore; tasto `T` o pulsante «Cruscotto». Plance stilizzate per tipo di mezzo (fuoristrada, camion, auto), senza marchi: non sono copie degli interni veri. Prova: `node ../motore-castelli/prove/prova-cruscotto.mjs`.
- `prove/prova-semi.mjs`: `node prove/prova-semi.mjs [semi=1000] [partite=10]`. Controlla che ogni turno sia fattibile (per ogni intervento almeno un mezzo idoneo che ci arriva), la varietà, i testi di tutti gli errori, e gioca turni interi con un pilota automatico (mezzo e passi giusti: deve vincere; sbagliati: niente medaglia).
- `prove/prova-accessibilita.cjs`: con Playwright e `static/` servito in locale sulla porta 8882. Spazio sui pulsanti, Tab ed Esc nei dialoghi, focus, tasti fermi con un pannello aperto, una sola regione di annuncio.

## Che cosa è provvisorio o dichiarato
- Misure, masse e prestazioni dei mezzi sono stime di gioco; la livrea del VM90 è provvisoria (nessuna foto trovata). Nessuna targa, nessun marchio di aziende; il sito non ha il file originale del logo del Servizio nazionale, quindi sui mezzi ci sono solo le scritte.
- Indirizzi e località sono di fantasia; i comuni sono quelli veri del mondo di gioco.
- Le fonti dei passi sono nelle relazioni degli esperti del progetto (17/12/2026). Ciò che non ha una fonte letta è scritto nel gioco come «regola di gioco dichiarata» o «procedura scelta per il gioco, da confermare con il Gruppo».
- Sirena e lampeggiante: per regola di gioco la sala li consente solo durante l'intervento antincendio.

## Come si prova in locale
`python3 -m http.server 8882 --bind 127.0.0.1` dalla cartella `static`, poi `http://127.0.0.1:8882/giochi/pronto-intervento/index.html` (con `?senzawebgl` per la vista 2D).
