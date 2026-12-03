# Audit interno del sito — 3 dicembre 2026 — snapshot `d4d0c4c`

Esito: **17 rilievi** (P1: 7 · P2: 6 · P3: 4) · corretti in questo run (Categoria A): **11** · in PR non unita: **0** · da validare o decidere dall'ente: **6** (issue #1203, #1666, #2131, #2136, #2137, #2138).

Audit mensile (routine `trig_01RMQwDs5Ku2mRfkwkDZnKmx`), perimetro **completo**, eseguito alle 05:07 italiane del 03/12/2026 sulla base di `main` (ultimo audit: 03/11/2026; 50 commit da allora).

## Rilievi

### F01 · Santa Lucia 1990 (esce il 13/12): cifre e cause senza fonte  P1
Tipo: difetto confermato — **corretto**
Prova: `content/comunicazioni/2026-12-13-santa-lucia-1990-terremoto-sicilia-orientale.md`, righe 33-45. «Il 3 maggio 1991 il Presidente del Consiglio riferì 14.834 senzatetto» (il PDF citato è la seduta dell'11/06/1991: «più di 14 mila»); cifre 13.390 e 4.720, 300 vigili del fuoco con 40 mezzi, tendopoli per 500, «ritardo di tre ore sulle linee telefoniche», «30 e 20 miliardi» non presenti nelle fonti citate; «feriti circa 300» (CFTI: circa 200 a Carlentini).
Impatto: cifre su un terremoto con vittime e una causa («ritardo») presentata come fatto, anche nel campo social.
Correzione: riallineato a CFTI5Med e al testo del D.L. 142/1991 (150 miliardi, integrati di 100 e 50); passaggi non verificabili tolti o riformulati, anche in `social_citazione`.
Verifica di chiusura: `check-dati-canonici.py` OK; grep delle cifre vecchie vuoto.
Fonti: storing.ingv.it/cfti/cfti5 (pagina del terremoto e PDF), Normattiva D.L. 3/5/1991 n. 142.
Controllo aggiunto: il gate dei fatti sugli articoli in uscita nei 14 giorni successivi resta nel copione mensile (Fase 2, `pc-fact-checker`).

### F02 · Frequenza delle donazioni di sangue sbagliata o ambigua  P1
Tipo: difetto confermato — **corretto**
Prova: `2026-12-14-donazione-sangue-bilancio-annuale.md` righe 55-57 («plasma ogni 30 giorni, max 13 all'anno»; «piastrine ogni 30 giorni») e `2026-06-14-giornata-donatori-sangue-resilienza.md` riga 71.
Impatto: indicazione sanitaria su quanto spesso si può donare.
Correzione: DM 2 novembre 2015, allegato IV: sangue intero intervallo minimo 90 giorni, al massimo 4 l'anno (uomini e donne non in età fertile) e 2 (donne in età fertile); plasma minimo 14 giorni (30 dopo sangue intero); piastrine minimo 14 giorni, al massimo 6 l'anno. Link alla Gazzetta Ufficiale.
Verifica di chiusura: il testo dell'allegato è stato letto da una copia ospitata su money.it e riscontrato su altre pubblicazioni (Emilia-Romagna, linee guida CRI), **non** sul PDF della Gazzetta (la pagina ELI non espone l'allegato). **Da riconfermare** sul PDF della GU o con l'AVIS comunale (nessuna decisione sanitaria è stata presa oltre al riallineamento alla norma).
Fonti: GU n. 300 del 28/12/2015, SO n. 69.

### F03 · «Il volontariato è componente del Servizio nazionale»; articoli del D.Lgs. 1/2018 sbagliati  P1
Tipo: difetto confermato — **corretto in parte**
Prova: `2026-12-05-giornata-internazionale-del-volontariato.md` riga 32; `content/normativa/evoluzione-procedure-emergenza.md` righe 63, 80, 98 («art. 8: diritto all'informazione», «art. 3: volontariato componente»).
Impatto: errore su norma e ruolo istituzionale del volontariato, in una pagina normativa.
Correzione: art. 4 D.Lgs. 1/2018 (componenti: Stato, Regioni, Province autonome, enti locali); volontariato organizzato = struttura operativa, art. 13 c. 1 lett. e, art. 32, Capo V; art. 8 sostituito con art. 31 c. 2 e art. 2 c. 4 lett. f.
Verifica di chiusura: testi vigenti letti su Normattiva il 03/12/2026. Restano **9 pagine** con la stessa formula: issue #2137 (revisione e correzione uniforme).
Fonti: Normattiva D.Lgs. 1/2018 artt. 2, 4, 13, 31, 32.

### F04 · Casco in bicicletta «obbligatorio per i minori»: residuo del 03/11  P1
Tipo: difetto confermato — **corretto**
Prova: `2026-06-03-giornata-bicicletta-sicurezza-emergenza.md` riga 26 («obbligatorio per minori di 12 anni dal 2025»); contraddiceva la versione facile.
Correzione: art. 182 CdS non prevede il casco: «non obbligatorio per legge, raccomandato». Le 4 correzioni del 03/11 sono confermate vigenti su Normattiva.
Verifica di chiusura: `grep -rn "casco.*obbligator" content` ora dà solo la frase corretta sul motociclo.

### F05 · Numero «1520» attribuito alle segnalazioni di SMS sospetti  P1
Tipo: difetto confermato — **corretto**
Prova: `2026-12-16-pacchi-natalizi-logistica-corriere.md` riga 95 e versione facile riga 51: nessuna fonte che attribuisca il numero a quell'ente.
Correzione: rimando alla Polizia Postale (commissariatodips.it, sito letto il 03/12/2026).

### F06 · Dominio protezionecivilegenzano.it in scadenza il 30/12/2026  P1
Tipo: da validare — responsabile: Alessandro (accesso Aruba). Issue #1666 (ultimo aggiornamento 02/12): nessun commento attesta il rinnovo; se scade si spengono sito, feed CAP/RSS, QR stampati.
Criterio di chiusura: rinnovo confermato nella issue, meglio pluriennale con rinnovo automatico, entro metà dicembre.

### F07 · Dichiarazione di accessibilità non depositata (scadenza 23/09 superata di 71 giorni)  P1
Tipo: da validare — responsabile: Comune di Genzano. Issue #1203 aperta, `hugo.toml` ha `dichiarazioneAccessibilita = ""` e `_attesa_ente = true`. La pagina `/accessibilita/` lo dichiara onestamente.
Criterio di chiusura: deposito su form.agid.gov.it, URL in `hugo.toml`, `_attesa_ente` tolto.

### F08 · Altri dati sbagliati negli articoli di dicembre  P2
Tipo: difetto confermato — **corretto**
Prova e correzioni: anziani soli «oltre 4 milioni» → ISTAT 2023 circa 2,7 milioni di famiglie unipersonali di 75+ (anche versione facile); «113 sostituito dal 112» riformulato; «caldaie a condensazione obbligatorie dal 2015» e «contabilizzazione dal 2017» precisati (D.Lgs. 102/2014 art. 9); scuole del Lazio in attività fino al 22/12 (calendario Regione Lazio); tramonto a Genzano 16:40 (non 17:00); festività dell'Immacolata con rimando alla L. 260/1949.
Verifica di chiusura: `check-dati-canonici.py` OK (82 dati).
Non verificati, lasciati: magnitudo Mw 5,6 di Santa Lucia 1990 (CPTI15 non apribile), 9 file minori (facili identiche).

### F09 · Indirizzi ovvi in 404 (visitatore reale)  P2
Tipo: difetto confermato — **corretto in questo run**
Prova: sul sito pubblicato `/112/`, `/terremoto/`, `/incendi/`, `/alluvione/`, `/kit/`, `/rischi/`, `/dati-aperti/`, `/comunicati/` rispondono 404.
Correzione: `RedirectMatch 301` in `themes/flavour-pcgenzano/static/.htaccess` verso `/emergenza/`, pagine rischio, `/open-data/`, `/sala-stampa/comunicati/`; indirizzi aggiunti a `scripts/smoke-test-live.sh` § 4-bis. Non aggiunti `/risorse/`, `/cittadino/`, `/lingue/` (destinazione ambigua).
Verifica di chiusura: `curl -sI` degli otto indirizzi dopo il deploy (esito nel riassunto).

### F10 · Foglio quasi vuoto in stampa: storia «Giardino delle parole sicure»  P2
Tipo: difetto confermato — **corretto**
Prova: `check-fogli-stampa.py --public <build>`: foglio 5 al 5% con la serie DejaVu (Linux senza Arial e Times).
Correzione: `zoom: 91%` (da 93%) in `static/formazione/storie-e-racconti/giardino-parole-sicure/index.html`.
Verifica di chiusura: stesso controllo sulla pagina, esito verde con tutte le serie; altre 482 pagine senza problemi.

### F11 · Informativa privacy e dichiarazione di accessibilità da riallineare  P2
Tipo: da validare — responsabile: Comune/RPD. GoatCounter «non raccoglie dati personali» ma riceve l'IP; elenco servizi di terzi incompleto rispetto alla CSP; ponti PHP e notifiche non descritti; cookie_consent dichiarato di 12 mesi ma in localStorage; «66 PDF» contro 154 dell'inventario. Issue #2136.

### F12 · Sito pubblicato: redirect HTTP senza barra, ricerca, impaginazione a 375 px  P2
Tipo: raccomandazione motivata. Issue #2138 (redirect `/scuole` → `http://…`, «112» e «scuola» non trovano la pagina giusta, vuoto di 120 px e pulsanti flottanti sovrapposti a 375 px).

### F13 · Controllo fonti del cruscotto rosso a ripetizione (#2131)  P2
Tipo: difetto confermato (fonte esterna). CelesTrak risponde «Connection reset by peer» da questo ambiente (anche il 03/11); run rossi il 27/11, 29/11, 02/12. La issue in-place esiste e si chiude da sola al rientro; dopo un mese serve decidere se sostituire o togliere la fonte. Responsabile: Alessandro.

### F14 · Ricerca dell'assistente senza stato di errore  P3
Tipo: difetto confermato — **corretto**
Prova: `themes/flavour-pcgenzano/layouts/assistente/list.html:1909-1918`: se `index.json` fallisce, `loading` resta vero e il box mostra per sempre «Caricamento…».
Correzione: `r.ok`, `loading = false` e messaggio nel box risultati.

### F15 · Assolutezze senza scenario nei giochi; sonda LIM  P3
Tipo: raccomandazione. «Non si usa mai l'ascensore», «30 cm portano via la maggior parte delle auto» (percentuale senza fonte); `check-lim.py` segnala 6 comandi del chrome del sito su `/quiz-preparazione/` (probabile falso positivo). In #2138.

### F16 · 27 workflow senza `concurrency`  P3
Tipo: raccomandazione. Quasi tutti controlli di sola lettura; da guardare per primi `pubblica-programmata.yml` e `genera-qr-articoli.yml`, che committano.

### F17 · Refusi: 28 falsi positivi nel dizionario  P3
Tipo: difetto confermato — **corretto**: titoli di fonti in inglese, onomatopee delle storie, «eel» (sigla ARERA), «linkato», «interporto». Aggiunti a `scripts/dizionario-pc.txt`; `check-refusi.py` ora 0 sospetti.

## Controlli superati
Build Hugo 0.154.5 pulita (con e senza le modifiche); integrità asset; ancore (2.054 pagine, 6.000 ancore); parità schede (4 kit, 382 schede); dati schede; JSON-LD; menu; navigazione; dati canonici (82 voci); incongruenze; ruoli ARIA; inventario PDF; qualità pagine; fascicolo esperimenti (36/36); canonical statiche; catalogo lezioni; carte CARG; pacchetti rigenerati senza differenze; verifica deploy Aruba; grammatica (0 errori); data di uscita; 67 workflow (YAML, timeout, permessi, pin SHA); ultimo `deploy.yml` verde (05:18 italiane); stato allerta (verde, controllo di 4,8 h fa); sintassi JS (ES2018) e Python; Leaflet una volta per pagina.

## Perimetro, metodo e limiti
Specialisti convocati (7, entro il tetto): `pc-fact-checker` (articoli in uscita 04-17/12), `pc-didattica-reviewer` (805 file cambiati; 583 pagine controllate con la sonda LIM), `pc-revisore-codice` (167 file di tema e script), `pc-normative-verifier` (casco, norme degli articoli di dicembre, `content/normativa/`), `pc-conformita-legale`, `pc-revisore-automazioni`, `pc-visitatore-reale` (circa 45 indirizzi, 25 ricerche, profili a 375 e 1280 px).
Non convocati: `pc-auditor-indipendente`, `pc-accessibility-auditor`, `pc-revisore-scientifico`, `pc-desk-giornalistico`, `pc-sicurezza`, `pc-revisore-traduzioni`, `pc-dati-e-feed`, `pc-esercitazione-emergenza`, `pc-verifica-visiva`, `pc-usabilita`, `pc-documentazione`, `pc-collaudo-funzionale`, `pc-prestazioni`, `pc-pianificatore-emergenza`, `pc-cartografo-gis`, `pc-medico-emergenza`, `pc-psicologo-emergenza`, `pc-radiocomunicazioni`, `pc-volontariato-terzo-settore`, `pc-inclusione-fragilita`, `pc-comunicazione-crisi`, `pc-art-director`, `pc-produzione-multimediale`, `pc-testi-nel-codice`, `pc-normative-verifier` sul resto, `pc-content-freshness`, `pc-seo-checker`, `pc-site-auditor`: fuori tetto di 6-8 agenti, rinviati; area senza modifiche rilevanti dal 03/11 o Fase 1 pulita. Da convocare per primi al prossimo audit: `pc-auditor-indipendente`, `pc-sicurezza`, `pc-dati-e-feed`, `pc-collaudo-funzionale`, `pc-medico-emergenza` (frequenza di donazione, F02).
Gate degli articoli modificati (`pc-article-reviewer`, `pc-photo-caption-verifier`): eseguiti a mano come controlli deterministici (dati canonici, data di uscita, refusi, grammatica, parità); la rilettura AGID completa dei file modificati non è stata fatta in questa sessione.
**Non eseguiti** (limite dell'ambiente, dichiarato): Lighthouse mobile e axe nel browser (nessun run di oggi letto), esercitazione completa della catena di allerta, collaudo interattivo completo (pannello accessibilità, menu, stampa lezione), `check-404-istituzionali.py` (rapporto lychee non disponibile), `check-fogli-stampa.py` sulle 483 pagine fatto una sola volta dopo l'installazione di font e PyMuPDF. Lo smoke test live ha dato due timeout intermittenti (`/area-download/`, `/per-gli-enti/`) e un falso «H1 mancante» su `/abili-a-proteggere/`, riprodotti a 200 con curl: il server ha stalli di circa 11 s su circa 1 richiesta su 10.
File cambiati dall'ultimo audit per area: stampa 3D (generati), schede stampabili e storie (didattica), `themes/layouts` e `scripts` (codice), dossier (immagini), comunicazioni (fatti).

## Prossimo audit
Entro il 3 gennaio 2027 (routine mensile). Chiudere: #1666 (dominio, scade 30/12), #1203, #2131, #2136, #2137, #2138. Rileggere F02 sul PDF della Gazzetta Ufficiale.
