# Audit completo del sito della Protezione Civile di Genzano di Roma

**Data dell'audit originario:** 7 dicembre 2026  
**Sito:** https://www.protezionecivilegenzano.it/  
**Organizzazione:** Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma  
**Repository:** https://github.com/SviluppoItaliaDigitale/sito-pc-genzano  
**Ramo principale:** `main`  
**Destinatario:** Claude Code — documento di analisi e proposta operativa  
**Stato:** audit qualitativo preliminare; verifiche strumentali ancora da completare.

## 0. Istruzioni per utilizzare questo documento con Claude Code

Questo file raccoglie l'audit del 7 dicembre 2026 in un formato Markdown leggibile e utilizzabile direttamente da un assistente di sviluppo. Non costituisce un'autorizzazione a pubblicare modifiche, cancellare risorse o riscrivere la cronologia Git.

1. Leggere `CLAUDE.md`, `AGENTS.md`, `COORDINAMENTO.md` e le regole pertinenti del repository prima di qualsiasi intervento.
2. Verificare lo stato corrente di `main`, delle PR aperte e del sito pubblico. Le osservazioni del 7 dicembre potrebbero essere già state risolte.
3. Per ogni proposta, cercare nell'intero repository funzionalità equivalenti già presenti: evitare duplicazioni e preferire il perfezionamento dell'esistente.
4. Distinguere difetti confermati, ipotesi, attività da verificare, miglioramenti e funzionalità nuove. Non considerare un suggerimento dell'audit come prova di un malfunzionamento.
5. Eseguire i controlli in sola lettura e produrre una matrice con evidenze, URL, file e righe, gravità, soluzione, test di accettazione e dipendenze.
6. Formulare un piano di intervento per priorità. Non modificare o pubblicare nulla sulla sola base di questo documento; attenersi alle autorizzazioni di Alessandro e alle procedure del repository.
7. Conservare tutti i contenuti, immagini, video, audio, PDF, allegati, URL pubblici e funzionalità. Non eliminare alcuna risorsa pubblicata senza autorizzazione esplicita.
8. Gli interventi in stato **Bozza** non si pubblicano mai; gestire gli annullati e i duplicati secondo le regole già definite.
9. Preferire soluzioni gratuite, compatibili con Hugo, Bootstrap Italia, GitHub Actions e Aruba, evitando dipendenze inutili e servizi a pagamento.
10. Non dichiarare conclusa una correzione senza test riproducibili; documentare verifiche non eseguibili e relative motivazioni. Non inventare dati, fonti, punteggi o risultati di test.

---

## 1. Valutazione generale

L'obiettivo non è semplicemente verificare che il sito funzioni, ma individuare ciò che può renderlo un riferimento nazionale e internazionale per protezione civile, prevenzione, divulgazione scientifica, didattica e servizi al cittadino.

Il sito ha superato la dimensione di un tradizionale portale di volontariato: offre servizi operativi, strumenti informativi, materiali didattici, monitoraggio territoriale e divulgazione.

Funzionalità individuate nell'audit originario:

- Monitoraggio meteorologico e allerte.
- Sala situazioni digitale e cruscotto in tempo reale.
- Cartografia del Piano comunale di emergenza.
- Assistente guidato per il cittadino e piano familiare di emergenza.
- Open data e feed interoperabili CAP.
- Percorsi scolastici, giochi per età, attività inclusive e materiali per disabilità cognitive.
- Dossier interattivi e racconti visivi.
- Contenuti multilingue, compreso l'esperanto.
- Trasparenza sul funzionamento delle automazioni.
- Comunicazioni locali, regionali e nazionali.
- Notifiche relative ad allerte ed emergenze.

**La sfida principale non è aggiungere indiscriminatamente nuove pagine, ma integrare, perfezionare e rendere facilmente utilizzabile il patrimonio esistente.**

## 2. Pagella qualitativa preliminare

I punteggi sono giudizi qualitativi dell'audit originario, non misurazioni Lighthouse, certificazioni o risultati di un confronto omogeneo con tutti i portali internazionali.

| Ambito | Valutazione /10 |
|---|---:|
| Complessiva preliminare | 9,0 |
| Didattica e formazione | 9,7 |
| Ricchezza dei contenuti | 9,7 |
| Innovazione | 9,6 |
| Divulgazione scientifica | 9,4 |
| Inclusione | 9,4 |
| Open data e trasparenza | 9,3 |
| Servizi al cittadino | 9,3 |
| Cartografia | 9,2 |
| Comunicazione istituzionale | 9,1 |
| Monitoraggio territoriale | 9,0 |
| Volontariato | 8,9 |
| Multilinguismo | 8,8 |
| Architettura informativa | 8,5 |
| Usabilità | 8,5 |
| Gestione tecnica | 8,5 |
| Accessibilità documentale | 7,5 |
| SEO tecnica, Core Web Vitals, sicurezza, conformità WCAG effettiva | Da misurare |

## 3. Criticità e verifiche prioritarie

| ID | Elemento | Priorità | Natura dell'evidenza |
|---|---|---|---|
| C01 | PDF non pienamente accessibili | Alta | Documentato nella dichiarazione del sito; ripetere l'audit |
| C02 | Dichiarazione AgID ufficiale in attesa dell'ente | Alta | Campo vuoto nella configurazione Hugo consultata |
| C03 | Validità temporale dei dati di allerta | Massima | Banner del 6 dicembre osservato il 7 dicembre; non dimostra un guasto |
| C04 | Dimensione del repository | Medio-alta | Metadati GitHub: 5.127.631 KB |
| C05 | Possibile sovraccarico della homepage | Media | Ipotesi di usabilità da testare |
| C06 | Aggiornamento matrice dei rischi | Media | Da verificare |
| C07 | Dataset DAE e idranti | Media | Verificare disponibilità e autorizzazione delle fonti ufficiali |
| C08 | Traduzioni automatiche | Media | Verificare soprattutto le istruzioni salvavita |

## 4. Homepage ed esperienza utente — 8,5/10

| Elemento | Valutazione | Intervento consigliato |
|---|---:|---|
| Identità istituzionale | 9 | Mantenere |
| Gerarchia delle informazioni | 8 | Differenziare urgenze e approfondimenti |
| Banner allerte | 9 | Rafforzare gestione dati scaduti |
| Accesso ai servizi | 9 | Verificare percorsi mobile |
| Notizie locali | 9 | Migliorare filtri temporali |
| Navigazione | 8,5 | Testare con utenti non abituali |
| Ricerca interna | Da testare | Sinonimi, refusi, rilevanza risultati |
| Facilità d'uso | 8,5 | Ridurre il carico cognitivo |

Proposta di architettura concettuale, da confrontare con l'esistente:

- In evidenza: situazione del territorio, allerte, bollettini e aggiornamenti ufficiali.
- Ho un'emergenza: indicazioni immediate e numeri di emergenza.
- Il mio territorio: rischi e aree di attesa.
- Proteggi la famiglia: piano e prevenzione.
- Scuole e formazione: lezioni e materiali.
- Diventa volontario: ingresso nel Gruppo.
- Monitoraggio: dati e cartografia.
- Ultime comunicazioni: notizie, attività, approfondimenti.

Non serve rifare interamente il sito: misurare la rapidità con cui utenti reali raggiungono le informazioni necessarie, specialmente da smartphone.

## 5. Allerte meteo e gestione delle emergenze — 9/10

Punti di forza: bollettini, spiegazione dei colori, contenuti video, autoprotezione e fonti ufficiali. È importante chiarire che assenza di allerta non significa assenza assoluta di rischio.

**Osservazione da verificare:** nella copia della homepage consultata il 7 dicembre 2026, il banner riportava ancora il 6 dicembre con verifica alle 19:48. Possibili spiegazioni: cache, orario del bollettino o ciclo delle automazioni. Non è prova di guasto.

| Intervento | Priorità |
|---|---|
| Verifica della validità temporale dei bollettini | Massima |
| Gestione esplicita dei dati scaduti | Massima |
| Coerenza tra oggi e domani | Massima |
| Distinzione allerta ufficiale/previsione meteo | Alta |
| Archivio storico delle allerte | Verificare e potenziare |
| Test notifiche push | Alta |
| Validazione automatica CAP | Alta |
| Simulazione indisponibilità fonte regionale | Alta |
| Test cambio data a mezzanotte, fuso Europe/Rome | Alta |
| Modalità di emergenza a bassissimo consumo dati | Alta |

Regola fondamentale: mancato recupero del bollettino non equivale ad assenza di allerta.

| Stato | Comportamento atteso |
|---|---|
| Dato aggiornato | Mostrare il livello ufficiale valido |
| Dato scaduto | Ultimo dato con data di validità e avvertenza esplicita |
| Fonte indisponibile | Stato sconosciuto, rimando alla fonte ufficiale |

Testare anche bollettini futuri, revoche, aggiornamenti, dati incompleti, fusi orari, guasti e cache. Non generare allerte ufficiali sulla base di previsioni autonome.

## 6. Cruscotto e sala situazioni — 9,3/10 per completezza funzionale

- https://www.protezionecivilegenzano.it/cruscotto/
- https://www.protezionecivilegenzano.it/monitor/

Strumenti individuati: sismica, vulcanismo, meteo, satelliti, incendi, fulminazioni, qualità dell'aria, mareografi, previsioni e funzionalità radio SDR sperimentali.

| Funzionalità | Proposta |
|---|---|
| Fonti | Indicatore di disponibilità per fonte |
| Aggiornamenti | Data e ora dell'ultima acquisizione |
| Affidabilità | Distinguere dati ufficiali, indicativi e sperimentali |
| Cartografia | Salvataggio configurazioni preferite |
| Serie storiche | Confronto tra periodi |
| Monitoraggio | Modalità cittadino, tecnico, didattica |
| Sala situazioni | Configurazioni predefinite per rischio |
| Schermi grandi | Modalità videowall |
| Reti lente | Modalità testuale semplificata |
| Radio SDR | Verifica normativa e riservatezza |
| Riproduzione storica | Evoluzione degli eventi passati |
| Dati geografici | Export GeoJSON/KML, ove consentito |

La sala situazioni deve rimanere chiaramente identificata come strumento informativo e sperimentale, non come sostituto della sala operativa ufficiale.

## 7. Cartografia e Piano comunale di emergenza — 9,2/10

L'audit originario ha rilevato geolocalizzazione, tabelle alternative accessibili e distinzione delle aree: 10 di attesa, 4 di ricovero, 2 di ammassamento. Verificare i conteggi e l'attualità sul Piano comunale vigente.

| Proposta | Utilità |
|---|---|
| Scheda per ogni area | Molto alta |
| Fotografie aggiornate degli accessi | Alta |
| Accessibilità per mobilità ridotta | Molto alta |
| Data dell'ultimo sopralluogo | Molto alta |
| QR sulla segnaletica, previo accordo comunale | Alta |
| Cartografia scaricabile offline | Molto alta |
| Pericolosità ufficiale ISPRA | Alta |
| Sovrapposizione cartografie regionali | Alta |
| DAE verificati | Molto alta |
| Idranti verificati dalle autorità | Alta |
| Versionamento del Piano comunale | Alta |
| Schede per quartieri e frazioni | Molto alta |

Non presentare il percorso verso l'area più vicina come sicuramente percorribile in assenza di informazioni ufficiali sulla viabilità e sull'emergenza. Pubblicare dati sensibili o infrastrutturali soltanto se autorizzati e appropriati.

## 8. Didattica, scuole e formazione — 9,7/10

È una delle sezioni con maggiore potenziale di diffusione nazionale. L'offerta comprende percorsi, programmazioni, verifiche, esercitazioni, laboratori, video e attività differenziate.

| Settore | Valutazione | Miglioramento |
|---|---:|---|
| Infanzia | 9,7 | Verifiche pedagogiche |
| Primaria | 9,8 | Percorsi progressivi |
| Secondaria | 9,5 | Interdisciplinarità |
| Materiali docenti | 9,7 | Catalogazione per competenze |
| Schede stampabili | 9,7 | Uniformità grafica e accessibilità |
| Giochi educativi | 9,5 | Valutazione apprendimento |
| Esperimenti | 9,5 | Schede di sicurezza |
| Racconti e fiabe | 9,6 | Narrazione audio professionale |
| Video | Da testare | Controllo scientifico e audiovisivo |
| Educazione civica | 9,6 | Collegamento ai programmi scolastici |
| Formazione inclusiva | 9,7 | Test con educatori specializzati |

Proposte da verificare rispetto a quanto già presente:

- Accademia digitale: percorsi strutturati dal livello introduttivo all'avanzato.
- Esportazione delle lezioni verso Moodle e piattaforme scolastiche, formati aperti e SCORM ove opportuno.
- Progressi e competenze salvati localmente senza raccolta di dati personali dei minori.
- Biblioteca di verifiche per età, argomento e difficoltà.
- Laboratori scientifici virtuali con variazione dei parametri e osservazione degli effetti.
- Manuali per formatori: tempi, materiali, errori frequenti, obiettivi pedagogici.
- Revisione scientifica e pedagogica con insegnanti, geologi, meteorologi ed esperti di comunicazione del rischio.
- Misurazione dell'efficacia anche a distanza di settimane.

Obiettivo: rendere il sistema educativo riutilizzabile dalle scuole che non possono ricevere fisicamente i volontari.

## 9. Accessibilità, inclusione e disabilità — 9,4/10 per l'offerta inclusiva

Conformità tecnica da verificare; l'offerta inclusiva non dimostra conformità WCAG completa. Sono state individuate lettura vocale, preferenze di visualizzazione, pittogrammi ISO 7010 e ARASAAC, versioni semplificate, glossario contestuale e contenuti LIS.

### PDF

La dichiarazione di accessibilità consultata nell'audit originario riportava una verifica del 17 ottobre 2026 su 66 documenti:

| Indicatore | Conteggio | Percentuale |
|---|---:|---:|
| PDF privi di tag strutturali | 52/66 | 78,8% |
| PDF senza testo estraibile | 24/66 | 36,4% |

Le categorie possono sovrapporsi. Erano stati osservati conteggi differenti tra la dichiarazione generale e la pagina specifica di audit PDF, verosimilmente per date di verifica differenti. Alimentare entrambe da un unico dataset con data, perimetro e metodo.

| Intervento | Priorità |
|---|---|
| Rigenerare PDF prodotti dal Gruppo | Alta |
| Verificare PDF/UA | Alta |
| Ordine di lettura | Alta |
| Test TalkBack, VoiceOver, NVDA | Alta |
| Navigazione completa da tastiera | Alta |
| Ingrandimento al 400% e reflow | Alta |
| Contrasti | Alta |
| Accessibilità giochi | Alta |
| Focus e finestre modali | Alta |
| Audiodescrizione, dove necessaria | Media |
| Trascrizioni audio | Media |
| Test con persone con disabilità | Alta |

Per i documenti esterni non modificabili, valutare alternative accessibili e coinvolgimento dell'ente titolare; conservare gli originali. Verificare licenze dei pittogrammi.

### Dichiarazione AgID

Nel file `hugo.toml` consultato il 7 dicembre risultava:

```toml
dichiarazioneAccessibilita = ""
dichiarazioneAccessibilita_attesa_ente = true
```

Il commento indica che il deposito è in capo al Comune, soggetto titolare secondo la documentazione di progetto. Verificare con l'ente responsabilità, scadenze e procedura ufficiale. Non modificare il flag o inventare un URL senza un deposito reale.

Un punteggio Lighthouse di 100 non certifica conformità WCAG: servono verifiche manuali, documentali e con tecnologie assistive. Verificare i riferimenti AgID e lo standard applicabile.

## 10. Open data e statistiche — 9,3/10

Dati riportati nell'audit originario, periodo 4 aprile – 28 novembre 2026 (snapshot storico, non dati correnti):

| Indicatore | Valore |
|---|---:|
| Interventi registrati | 245 |
| Ore di intervento | 701,6 |
| Chilometri percorsi | 11.599 |
| Presenze volontari | 993 |

| Mese | Interventi |
|---|---:|
| Aprile (parziale) | 12 |
| Maggio | 9 |
| Giugno | 19 |
| Luglio | 34 |
| Agosto | 52 |
| Settembre | 46 |
| Ottobre | 48 |
| Novembre (parziale) | 25 |
| Totale | 245 |

| Implementazione | Beneficio |
|---|---|
| API pubblica documentata | Riutilizzo da altri enti |
| OpenAPI | Integrazione applicazioni |
| DCAT-AP_IT | Interoperabilità cataloghi pubblici |
| Versionamento dataset | Riproducibilità |
| Dizionario dati | Comprensione campi |
| Controllo anomalie | Qualità statistica |
| Relazione annuale automatica | Trasparenza |
| Confronto annualità complete | Analisi storica |
| Indicatori prevenzione | Misurazione attività preventive |
| Indicatori formativi | Impatto sociale |
| Archivio bollettini | Ricerca e studio |

Mantenere le classificazioni originali del gestionale, aggiungendo eventualmente una tassonomia statistica normalizzata per categorie simili (es. incendi). Escludere rigorosamente le bozze; verificare annullati, duplicati, conteggi, anonimizzazione e protezione dei dati personali.

## 11. SEO e posizionamento

Nell'audit originario risultano indicizzazione generale, collegamento dal sito comunale, configurazione dei canonical di produzione, metadati social, sitemap e robots.txt. La presenza nel codice non dimostra la correttezza dell'HTML pubblicato.

| Controllo | Stato preliminare |
|---|---|
| Indicizzazione generale | Riscontrata |
| Canonical | Configurazione presente |
| Open Graph | Previsto dall'architettura |
| Twitter Card | Prevista dall'architettura |
| Robots.txt | Presente nel repository |
| Sitemap ordinaria e news sitemap | Configurate |
| JSON-LD | Previsto dall'architettura |
| Hreflang | Dichiarato, da verificare |
| Google Search Console | Da consultare direttamente |
| Errori 404 | Da misurare |
| Redirect sito precedente | Da verificare |
| Contenuti duplicati | Da verificare |
| Indicizzazione video | Da verificare |

Dati strutturati da controllare o consolidare secondo pertinenza: `Article`, `NewsArticle`, `VideoObject`, `Dataset`, `BreadcrumbList`, `Organization`, `LearningResource`. Verificare supporto e requisiti effettivi dei motori di ricerca; non promettere rich result non garantiti.

Controllare pagine orfane, titoli duplicati, descrizioni assenti, link interrotti, canonical/sitemap della preview GitHub Pages, hreflang, redirect legacy, indicizzazione dei materiali didattici. La maggiore opportunità SEO è la reperibilità delle singole risorse.

## 12. Prestazioni e velocità — da misurare

Non sono stati eseguiti direttamente Lighthouse, PageSpeed Insights o test su dispositivi reali nell'audit originario.

| Indicatore | Obiettivo progettuale |
|---|---:|
| Lighthouse Performance | ≥ 95 |
| Lighthouse Accessibility | 100, senza sostituire i test manuali |
| Lighthouse Best Practices | ≥ 95 |
| Lighthouse SEO | 100 |
| LCP | ≤ 2,5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0,1 |
| Disponibilità sito | ≥ 99,9% |
| Pagina emergenza essenziale | < 100 KB, obiettivo da validare |

Per i Core Web Vitals distinguere dati di laboratorio e dati reali al 75° percentile, ove disponibili. INP richiede misurazione di interazioni e non si ricava direttamente da un semplice punteggio Lighthouse.

| Area | Intervento |
|---|---|
| Immagini | WebP/AVIF, dimensioni responsive |
| Video | Caricamento differito, poster leggeri |
| Audio | Evitare preload non necessario |
| JavaScript | Suddivisione per funzionalità |
| CSS | Eliminazione controllata del codice inutilizzato |
| Font | Sottoinsiemi locali e caricamento ottimizzato |
| Mappe | Caricamento progressivo |
| Cache | Versionamento automatico delle risorse |
| Widget | Attivazione su richiesta quando possibile |
| HTML | Riduzione elementi superflui |
| Service worker | Test invalidazione cache |
| Mobile | Dispositivi economici e reti lente |

Preservare qualità grafica, video, didattica e funzionalità.

## 13. Audit tecnico del repository

Metadati GitHub e documentazione consultati il 7 dicembre:

| Parametro | Valore |
|---|---|
| Repository | `SviluppoItaliaDigitale/sito-pc-genzano` |
| Ramo principale | `main` |
| Dimensione dichiarata GitHub | 5.127.631 KB (circa 5 GB) |
| Generatore | Hugo |
| Framework | Bootstrap Italia 2.x |
| Hosting produzione | Aruba |
| Pubblicazione | GitHub Actions, deploy Aruba descritto come FTP nel README |
| Anteprima | GitHub Pages, copia alleggerita |

La dimensione dichiarata da GitHub non coincide necessariamente con quella del sito pubblicato o del solo contenuto dell'ultimo commit. Analizzare cronologia, oggetti Git e media prima di scegliere una strategia.

| Intervento | Priorità |
|---|---|
| Analisi oggetti Git più pesanti | Alta |
| Duplicati mediante hash | Alta |
| Cronologia file multimediali | Alta |
| Ridurre cloni completi nelle automazioni, dove compatibile | Alta |
| Ottimizzazione tempi build Hugo | Alta |
| Cache GitHub Actions | Media |
| Separazione logica sorgenti/risorse pesanti | Alta |
| Backup integrale prima di bonifica | Massima |
| Integrità link pubblici | Massima |
| Corrispondenza GitHub-Aruba | Massima |

**Non cancellare alcuna immagine, video, audio, PDF o allegato pubblicato.** Nessuna riscrittura distruttiva della cronologia senza esplicita autorizzazione, backup e verifiche preventive. Attenzione a `enableGitInfo`: cloni superficiali possono alterare i metadati temporali Hugo.

## 14. Sicurezza informatica e privacy

Il generatore statico riduce alcune superfici di attacco dei CMS dinamici, ma restano rischi per automazioni, dipendenze, credenziali e fornitori esterni.

| Verifica | Priorità |
|---|---|
| HTTPS e TLS | Alta |
| HSTS | Alta |
| Content Security Policy | Alta |
| Clickjacking | Alta |
| Referrer Policy | Media |
| Permissions Policy | Alta |
| Credenziali Aruba | Massima |
| FTP/FTPS e cifratura effettiva deploy | Massima |
| Secret scanning | Massima |
| Dipendenze vulnerabili | Alta |
| Permessi minimi workflow | Alta |
| Actions fissate a commit verificati | Alta |
| Autenticazione a due fattori | Massima |
| Backup e ripristino | Massima |
| Modifiche non autorizzate | Alta |
| Protezione dati minori | Massima |
| Anonimizzazione interventi | Massima |
| Statistiche visita e servizi terzi | Media |

La configurazione consultata contiene GoatCounter per le statistiche. Verificare il comportamento effettivo di analytics, cartografia, traduttori e altri servizi terzi, e l'allineamento con la privacy policy. Non esporre credenziali o dati personali nei report. Nessun penetration test o scansione invasiva è stato effettuato nell'audit originario.

## 15. Continuità operativa e automazioni — 8,5/10

Il sito dispone di una pagina sullo stato del sistema e documenta controlli automatici di pubblicazione, allerte, audit, post-deploy e allineamento pagine.

| Automazione | Obiettivo |
|---|---|
| Controllo allerte e dati meteo | Indipendente dalle AI |
| Disponibilità sito | Indipendente dalle AI |
| Validazione contenuti | Deterministica quando possibile |
| Verifica link | Automatizzata |
| Accessibilità | Automatizzata e manuale |
| Backup | Periodico e verificato |
| Rollback | Documentato e testato |
| Routine | Segnalare mancate esecuzioni |
| Feed | Rilevare dati scaduti |
| Dipendenze | Aggiornamento controllato |
| Notizie | Supervisione redazionale |
| Recupero dopo interruzioni | Automatico ove possibile |

Le AI dovrebbero supportare attività editoriali, sviluppo, analisi e creatività, non essere l'unico elemento indispensabile per servizi critici. Verificare lo stato corrente dei workflow e gli esiti recenti senza presumere fallimenti.

## 16. Comunicazione, notizie e divulgazione scientifica — 9,4/10

L'offerta comprende approfondimenti scientifici, normativi, storici e dossier interattivi. Temi individuati: radon, vulcanismo, ricostruzione, Tevere, tutela dei beni culturali, 112.

| Ambito | Proposta |
|---|---|
| Affidabilità scientifica | Revisori competenti per argomento |
| Normativa | Controllo periodico delle modifiche |
| Fonti | Link agli atti originali |
| Storia | Bibliografie strutturate |
| Correzioni | Registro pubblico rettifiche |
| Notizie | Distinguere data evento/pubblicazione |
| Immagini | Identificare le illustrazioni ricostruttive |
| Contenuti generati artificialmente | Verifica redazionale e trasparenza ove necessaria |
| Podcast | Indicizzazione trascrizioni |
| Video | Capitoli, sottotitoli, fonti scientifiche |
| Newsletter | Edizioni tematiche e periodiche |
| Sala stampa | Kit multimediali per redazioni |

Misurare la qualità attraverso affidabilità, originalità, utilità, aggiornamento e impatto, non soltanto il numero di articoli.

## 17. Multilinguismo — 8,8/10

L'audit originario ha individuato sette versioni linguistiche di sintesi oltre all'italiano, incluso l'esperanto, e un sistema di traduzione automatica del sito completo. Verificare configurazione attuale e contenuti effettivamente tradotti.

| Lingua | Raccomandazione |
|---|---|
| Italiano | Lingua principale |
| Inglese | Ampliare tutti i contenuti essenziali |
| Francese, tedesco, spagnolo, portoghese, rumeno | Consolidare |
| Esperanto | Mantenere e valorizzare |
| Arabo | Valutare versione essenziale revisionata |
| Ucraino e cinese | Valutare secondo esigenze locali |
| LIS | Estendere progressivamente |

Basare nuove lingue sulle esigenze demografiche territoriali. Le informazioni essenziali di emergenza non devono affidarsi esclusivamente a traduzione automatica: necessaria revisione competente.

## 18. Volontariato e reclutamento — 8,9/10

Il sito offre informazioni sull'iscrizione, requisiti, campagne e formazione. Proposte:

| Funzionalità | Utilità |
|---|---|
| Percorso interattivo «Scopri il volontariato» | Alta |
| Presentazione specializzazioni | Alta |
| Test orientativo non selettivo | Media |
| Testimonianze volontari | Alta |
| Giornata tipo | Alta |
| Calendario giornate aperte | Alta |
| FAQ turni | Alta |
| Compatibilità con il lavoro | Alta |
| Mezzi e attrezzature | Alta |
| Percorso formazione iniziale | Alta |
| Diritti, doveri e tutele | Alta |
| Storia missioni | Media |
| Benessere psicologico volontari | Alta |

---

## 19. Quindici progetti innovativi per puntare all'eccellenza internazionale

Sono proposte nuove o estensioni: controllare preventivamente le funzionalità già esistenti, i costi, le licenze, i vincoli scientifici e di sicurezza. Non costituiscono richieste di implementazione immediata.

| ID | Progetto | Descrizione | Impatto | Complessità |
|---|---|---|---|---|
| I01 | Gemello digitale di Genzano | Modello 3D del territorio con dati geografici, rischi, morfologia, edifici e aree di emergenza; dati aperti verificati. | Molto alto | Alta |
| I02 | Indice personale di preparazione | Questionario e programma personalizzato per famiglie, senza raccolta dati personali. | Molto alto | Bassa |
| I03 | Simulatore delle emergenze | Scenari didattici a scelta multipla con conseguenze e spiegazioni verificate. | Molto alto | Media |
| I04 | Fascicolo di protezione civile del quartiere | Schede territoriali con rischi, aree di attesa, servizi verificati e prevenzione. | Molto alto | Media |
| I05 | Protezione Civile senza Internet | Pacchetto offline di informazioni salvavita, cartografia essenziale, numeri e piano familiare; distinguere dati statici e dinamici scaduti. | Molto alto | Media |
| I06 | Museo digitale delle calamità | Archivio storico interattivo di eventi, emergenze e lezioni apprese, specialmente dei Castelli Romani. | Alto | Media |
| I07 | Accademia internazionale | Organizzare risorse in corsi riutilizzabili, progressione competenze e attestati di partecipazione non abilitanti. | Molto alto | Media |
| I08 | Laboratorio comunicazioni di emergenza | Esperienze virtuali su propagazione, telecomunicazioni, reti e ruolo dei radioamatori. | Alto | Media |
| I09 | Macchina del tempo meteorologica | Riproduzione di eventi storici con radar, pluviometria, satelliti e cronologia interventi. | Alto | Alta |
| I10 | Osservatorio partecipativo territoriale | Citizen science con osservazioni validate di cittadini e scuole; non canale alternativo di soccorso. | Alto | Alta |
| I11 | Laboratorio virtuale dei fenomeni naturali | Modelli didattici interattivi su terremoti, frane, vulcani, incendi e alluvioni, esplicitando limiti. | Molto alto | Media |
| I12 | Piano di emergenza inclusivo personalizzato | Estensione kit per caregiver, fragilità ed esigenze familiari; elaborazione sul dispositivo. | Molto alto | Media |
| I13 | Osservatorio delle bufale sulle calamità | Archivio verificato delle false credenze su terremoti, incendi, allerte e previsioni. | Alto | Bassa |
| I14 | Bilancio della prevenzione | Indicatori misurabili dell'attività preventiva, formativa e sociale; distinguere attività da impatti dimostrati. | Molto alto | Media |
| I15 | Open Kit internazionale | Ampliare gli strumenti, componenti software, procedure e modelli riutilizzabili da altri gruppi e comuni. | Molto alto | Media |

## 20. Benchmark internazionale

Riferimenti metodologici, non graduatoria verificata:

| Organizzazione | URL | Aspetto di riferimento |
|---|---|---|
| Dipartimento Protezione Civile | https://www.protezionecivile.gov.it/ | Comunicazione istituzionale |
| Io non rischio | https://iononrischio.protezionecivile.it/ | Prevenzione |
| FEMA Ready.gov | https://www.ready.gov/ | Preparazione famiglie |
| Japan Meteorological Agency | https://www.jma.go.jp/ | Comunicazione fenomeni naturali |
| Get Ready Nuova Zelanda | https://getready.govt.nz/ | Preparazione comunità |
| USGS | https://www.usgs.gov/ | Divulgazione scientifica |
| Copernicus EMS | https://emergency.copernicus.eu/ | Cartografia emergenze |
| UNDRR | https://www.undrr.org/ | Riduzione rischio disastri |
| IFRC | https://www.ifrc.org/ | Resilienza comunità |
| Meteoalarm | https://www.meteoalarm.org/ | Comunicazione allerte |

Non è stato svolto un audit comparativo completo di questi portali. Per affermare una superiorità internazionale servono metriche omogenee, comparatori pertinenti e verifiche indipendenti.

## 21. Piano operativo per raggiungere l'obiettivo di eccellenza

### Fase 1 — Criticità e sicurezza

- [ ] Verificare ciclo allerte e gestione dati scaduti.
- [ ] Allineare audit PDF e dichiarazione di accessibilità.
- [ ] Coordinarsi con il Comune per dichiarazione AgID.
- [ ] Verificare sicurezza, credenziali e modalità deploy.
- [ ] Analizzare dimensione repository.
- [ ] Testare ripristino e continuità operativa.

### Fase 2 — Qualità tecnica

- [ ] Lighthouse su tutte le tipologie di pagina, mobile e desktop.
- [ ] Test automatici e manuali WCAG.
- [ ] Canonical, sitemap e indicizzazione.
- [ ] Collegamenti interni ed esterni.
- [ ] Smartphone, tablet, connessioni lente.
- [ ] Funzionalità offline e corretta gestione dati scaduti.

### Fase 3 — Perfezionamento contenuti

- [ ] Revisione scientifica e pedagogica.
- [ ] Normalizzare classificazioni Open Data senza perdere originali.
- [ ] Ampliare traduzioni essenziali revisionate.
- [ ] Verificare sincronizzazione e qualità dei video.
- [ ] Migliorare ricerca e navigazione.
- [ ] Consolidare percorsi didattici.

### Fase 4 — Innovazione (previa verifica assenza duplicazioni)

- [ ] Fascicolo territoriale di quartiere.
- [ ] Indice personale di preparazione.
- [ ] Ampliare simulatori didattici.
- [ ] Sviluppare laboratori virtuali.
- [ ] Ampliare Open Kit.
- [ ] Progettare gemello digitale territoriale.

## 22. Strumenti gratuiti e open source da valutare

| Strumento | Finalità |
|---|---|
| Lighthouse CI | Prestazioni e controlli automatici |
| axe-core | Accessibilità |
| Pa11y | Audit accessibilità |
| Playwright | Test funzionali |
| Lychee | Link interrotti |
| OWASP ZAP | Verifiche di sicurezza autorizzate |
| GitHub CodeQL | Analisi codice compatibile |
| Dependabot | Dipendenze |
| Gitleaks | Individuazione credenziali esposte |
| git-sizer | Analisi repository |
| veraPDF | Validazione documentale, profili supportati |
| NVDA | Lettore di schermo |
| QGIS | Cartografia |
| MapLibre | Mappe interattive |
| CesiumJS | Cartografia 3D, valutare licenze dei dati e servizi |
| Google Search Console | Indicizzazione |
| Schema Markup Validator | Dati strutturati |

Verificare licenze, disponibilità attuale, costi indiretti, compatibilità e funzionalità già implementate prima di introdurre nuovi strumenti.

## 23. Conclusioni e limiti

Le cinque priorità strategiche sono:

1. Affidabilità delle informazioni di emergenza.
2. Accessibilità reale e verificata.
3. Qualità scientifica e pedagogica.
4. Integrazione intelligente delle funzionalità esistenti.
5. Innovazione originale, replicabile da altre organizzazioni.

Il valore distintivo del progetto è la combinazione tra didattica, cultura della prevenzione, divulgazione scientifica, inclusione, cartografia e monitoraggio territoriale. L'obiettivo è rendere il sito uno strumento con cui imparare, prepararsi, esercitarsi e comprendere il territorio.

**Limiti:** l'audit originario ha consultato il sito pubblico, sezioni interne e alcuni file GitHub; non ha eseguito build completa, scansione di ogni URL, test JavaScript in browser reale, penetration test o misurazioni indipendenti delle prestazioni. Alcune osservazioni provengono da copie indicizzate in date differenti. I punteggi sono qualitativi e preliminari, non certificazioni. Non sono state apportate modifiche al sito o aperte PR. La presente conversione in Markdown non ripete le verifiche live.

**Priorità:** consolidare l'infrastruttura esistente, risolvere le criticità documentate, poi sviluppare progetti innovativi.

---

## 24. Fonti e punti di partenza per la verifica

Riferimenti diretti conservati dall'audit originario; i riferimenti interni della chat non sono esportabili come normali link, pertanto le osservazioni sulle pagine pubbliche vanno riconfermate direttamente sul sito.

- Sito pubblico: https://www.protezionecivilegenzano.it/
- Cruscotto: https://www.protezionecivilegenzano.it/cruscotto/
- Sala situazioni: https://www.protezionecivilegenzano.it/monitor/
- Dichiarazione interna: https://www.protezionecivilegenzano.it/accessibilita/
- Repository: https://github.com/SviluppoItaliaDigitale/sito-pc-genzano
- README: https://github.com/SviluppoItaliaDigitale/sito-pc-genzano/blob/main/README.md
- Configurazione Hugo: https://github.com/SviluppoItaliaDigitale/sito-pc-genzano/blob/main/hugo.toml
- Robots: https://github.com/SviluppoItaliaDigitale/sito-pc-genzano/blob/main/static/robots.txt
- Coordinamento: https://github.com/SviluppoItaliaDigitale/sito-pc-genzano/blob/main/COORDINAMENTO.md
- Preview: https://sviluppoitaliadigitale.github.io/sito-pc-genzano/
- Sitemap: https://www.protezionecivilegenzano.it/sitemap.xml
- News sitemap: https://www.protezionecivilegenzano.it/news-sitemap.xml
- Riferimenti tecnici da consultare: https://www.agid.gov.it/ ; https://www.w3.org/TR/WCAG22/ ; https://web.dev/articles/vitals ; https://designers.italia.it/

## 25. Formato richiesto per il rapporto di verifica di Claude Code

Restituire una tabella (o file Markdown) per tutti gli elementi dell'audit, con questi campi:

| ID | Sezione | Evidenza riproducibile (URL/file:riga/test) | Stato | Gravità | Soluzione | Test di accettazione | Dipendenze |
|---|---|---|---|---|---|---|---|
| Esempio C03 | Allerte | Da raccogliere | Da verificare | Da definire | Da proporre | Test cambio data, scadenza, fonte assente | Fonte regionale, workflow |

Stati ammessi: `Confermato`, `Già risolto`, `Già presente`, `Parzialmente presente`, `Da verificare`, `Non applicabile`, `Proposta nuova`. Nessuna conclusione priva di evidenza.

Per i controlli strumentali indicare data, commit, ambiente, comandi effettivamente eseguiti, URL campionati, risultati, eventuali limiti e artefatti di test. Per ogni proposta innovativa indicare sovrapposizioni con l'esistente, utilità, fattibilità, manutenzione, costi e rischi. Valutare le priorità in base alla sicurezza del cittadino, non soltanto ai punteggi.

**Fine del documento.**
