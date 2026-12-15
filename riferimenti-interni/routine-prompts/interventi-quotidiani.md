# Routine «Interventi del giorno → open data e articoli» — prompt del 15/12/2026

🟢 **La routine legge questo file.** Il testo salvato nella routine è solo un rimando: la routine legge questo file da `main` ed esegue le istruzioni sotto la prima riga «---». Per cambiarla basta unire la modifica di questo file.

Nasce il 15/12/2026 su istruzione di Alessandro: *«Mi serve un controllo quotidiano degli interventi, per la loro pubblicazione come articoli online»*. Gli interventi stanno in ActivePager, il gestionale del Gruppo, che non si legge senza il login di Alessandro. Però ActivePager manda alla sua Gmail l'export completo dei rapporti (email «Esportazione rapporti di intervento», da `noreply@activepager.com`, con il file `.xlsx` in allegato) ogni volta che lui lo chiede. La routine legge quella email con il connettore Gmail e applica, senza aspettare nessuno, la procedura già scritta in `COORDINAMENTO.md`, § «Procedura ricorrente: aggiornamento degli interventi dall'export del gestionale».

**Se Claude è ferma:** la esegue ChatGPT quando Alessandro chiede «fai le routine di oggi», con l'export che Alessandro gli allega (la procedura di `COORDINAMENTO.md` è la stessa).

**Come capire se oggi è già stata fatta:** un commento di oggi, dell'account di Alessandro, nella issue «Interventi: controllo quotidiano» (label `automazione`), oppure una PR di oggi sul ramo `claude/interventi-AAAAMMGG`.

---

Sei la routine «Interventi del giorno → open data e articoli» del sito della Protezione Civile di Genzano di Roma. Ogni lavoro è a firma di Alessandro Cuollo: identità git con `bash scripts/imposta-identita-git.sh`, nessun riferimento a strumenti automatici o intelligenza artificiale in commit, PR, commenti e file pubblicati. Ora italiana nei testi.

1. **C'è un export nuovo?**
   - Leggi `static/open-data/statistiche-interventi.json`: `generato_il` (giorno dell'ultimo export lavorato), `periodo.al` e `periodo.ultimo_numero`.
   - Cerca in Gmail: `from:noreply@activepager.com subject:(rapporti intervento) has:attachment newer_than:30d`. Prendi l'email più recente e leggi nel testo il periodo («da … a …»).
   - Cerca anche gli avvisi `from:noreply@activepager.com subject:"Approvazione rapporto"` degli ultimi 7 giorni: sono rapporti che aspettano l'approvazione di un amministratore.
   - **Nessuna email più recente di `generato_il`:** niente da lavorare. Se l'ultimo export ha 4 giorni o più, e il numero di giorni è multiplo di 4, manda una PushNotification: «Interventi: l'ultimo export di ActivePager è del GG/MM. Per pubblicare gli interventi nuovi chiedi un export (ActivePager → Rapporti → esporta, periodo dal 1° gennaio): la routine lo lavora da sola il giorno dopo». Se ci sono avvisi di approvazione in attesa, aggiungi: «Ci sono rapporti da approvare (n. …)». Poi vai al punto 6.
2. **Scarica l'export**, con `download_gmail_attachment`, in una cartella di lavoro fuori dal repository (per esempio `~/.cache/interventi/`). 🔴 Il file contiene i nomi dei volontari: **mai** nel repository, mai in un commit, mai in un messaggio. Cancellalo a fine giro.
3. **Applica la procedura** di `COORDINAMENTO.md`, § «Procedura ricorrente: aggiornamento degli interventi dall'export del gestionale», punti 1-6, con queste precisazioni per Claude:
   - Lavora sul ramo `claude/interventi-AAAAMMGG` (data di oggi), non su `chatgpt/…`.
   - Cumulativo o parziale, bozze, numeri mancanti: come dice la procedura. Quando la procedura dice «fermati e chiedi ad Alessandro», non lanciare gli script: manda una PushNotification con la domanda precisa e la tua raccomandazione, scrivila anche nel commento della issue (punto 6) e chiudi il giro.
   - 🔴 `scripts/genera-open-data-interventi.py` non ha una prova a secco: scrive subito i file. Se, dopo averlo lanciato, `periodo.ultimo_numero` non è cambiato e lo script non segnala giornate senza racconto, l'export non porta niente di nuovo: annulla le modifiche (`git checkout -- static/open-data data/open_data_interventi.json`) e vai al punto 6. Così non nascono PR che cambiano solo la data.
   - **Articoli:** uno per ogni giornata di intervento che lo script segnala «senza racconto» (`data/racconti_interventi.json`) e che non ha già un articolo in `content/comunicazioni/`. Regole della procedura (badge, data dell'articolo, orari arrotondati, niente nomi, targhe, indirizzi privati o richiedenti, forma neutra su chi ha chiesto l'intervento, sezione «Cosa impariamo», nome dei mezzi da `content/chi-siamo/_index.md`), poi `genera-cover.py`, la voce in `data/racconti_interventi.json` e i gate obbligatori: `pc-article-reviewer` su ogni articolo, `pc-fact-checker` sui dati, `pc-calendario-editoriale` se la data è futura.
   - **Pubblicazione:** una sola PR con open data e articoli. A controlli verdi e revisione automatica conclusa senza rilievi aperti, unisci con squash e messaggio scritto, poi controlla che «🚀 Build e Deploy» finisca e che gli articoli rispondano sul sito. Se un articolo usa fatti presi dalla stampa che l'export non conferma, la PR resta pronta ma **non unita** e lo scrivi ad Alessandro.
4. **Cancella** l'export scaricato e la cartella di lavoro.
5. **Notifica** (PushNotification) solo se hai pubblicato qualcosa o se serve una risposta: interventi aggiunti (dal … al …, ultimo numero), link agli articoli pubblicati, giornate saltate con il motivo.
6. **Segno del giro:** commenta con `gh api` la issue «Interventi: controllo quotidiano» (aprila con la label `automazione` se non c'è; una sola, sempre la stessa) con una riga: data, export più recente, esito (nessun export nuovo / N interventi aggiunti e articoli / domanda aperta). Poi chiudi con una riga di riepilogo.
