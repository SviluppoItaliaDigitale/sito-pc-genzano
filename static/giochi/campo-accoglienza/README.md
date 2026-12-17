# Campo di accoglienza dopo il terremoto

Modalità del motore comune dei simulatori (`../motore-castelli/`, lo stesso del sito della Misericordia di Ariccia). Pagina autonoma in `static/`, senza script o stili nella pagina e senza dipendenze esterne. Riusa gli stili e i mezzi di `../pronto-intervento/` (un dato, una copia).

## Che cosa contiene
- `index.html`, `campo.css`, `js/campo.js`: pagina, stili e logica. Prima della partenza si scelgono area, mezzo del Gruppo e dispositivi di protezione; si guida dalla sede all'area; sul posto si dispone il campo su una griglia e poi si affrontano le scelte con le persone accolte e con il tempo (dizionario `PASSI`, una sola risposta giusta per ciascuna).
- `js/generatore.js`: genera la partita dal seme: quattro aree tra Genzano, Albano e Cecchina (prese da OpenStreetMap, mai presentate come aree del Piano comunale), pregi e difetti, numero di persone, giornata (sereno, pioggia, vento, neve) con il suo evento, richieste delle persone e passi dell'allestimento. C'è sempre almeno un'area adatta. Non usa il DOM: si prova da Node.
- `js/costruttore.js`: regole della disposizione (`controlla`) e risolutore (`risolvi`) che dimostra che una disposizione giusta esiste.
- `dati/testi.json`, `dati/regole.json`: testi e penalità dei 46 errori. Ognuno ha esito, momento, che cosa fare di diverso, perché, fonte e frase da ricordare.
- `prove/prova-semi.mjs`: `node prove/prova-semi.mjs [semi=200]`. Per ogni seme e ogni area il risolutore trova una disposizione giusta; ogni errore ha testo completo e penalità, nessun testo resta inutilizzato; ogni passo ha una sola risposta giusta e al massimo tre scelte; misura la varietà.
- `prove/prova-accessibilita.cjs`: con Playwright e `static/` servito in locale sulla porta 8882. Scelte iniziali e posa delle parti da tastiera, Tab che resta nel dialogo, focus, tasti fermi con un pannello aperto, una sola regione di annuncio.

## Che cosa è dichiarato
- Le aree sono ispirate al territorio e non coincidono con quelle del Piano comunale di protezione civile.
- Distanze in caselle, numeri di servizi e tempi sono regole di gioco, non regole ufficiali. Le fonti dei passi sono nella relazione degli esperti del progetto (17/12/2026) e nel campo «fonte» di ogni errore; ciò che viene da un modello regionale o non ha una fonte nazionale è scritto come «regola di gioco».
- Il punto sanitario è sempre del servizio sanitario (ASL e 118), mai dei volontari; nelle scene di malore si chiama il 112.
- L'area la apre il Sindaco con il Centro operativo comunale (D.Lgs. 1/2018, art. 12): il Gruppo la allestisce su richiesta del Comune.

## Come si prova in locale
`python3 -m http.server 8882 --bind 127.0.0.1` dalla cartella `static`, poi `http://127.0.0.1:8882/giochi/campo-accoglienza/index.html` (con `?senzawebgl` per la vista 2D).
