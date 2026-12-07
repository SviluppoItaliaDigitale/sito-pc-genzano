---
title: "Laboratorio delle comunicazioni di emergenza"
description: "Tre modelli da provare in classe o a casa: fin dove arriva una radio, che cosa succede a una rete quando una stazione si spegne, come si compita un nome via radio."
layout: "single"
image: ""
date: 2026-12-07
dataUltimaRevisione: "2026-12-07"
tts: true
---

Quando i telefoni non funzionano, i soccorritori si parlano via radio. Nel **Laboratorio delle comunicazioni di emergenza** provi tre idee che stanno alla base di ogni collegamento: perché le antenne si mettono in alto, perché una rete deve avere più strade, e perché un nome si compita con parole al posto delle lettere. Sono **modelli semplici**: servono a capire, non a progettare un impianto radio.

<div class="alert alert-warning" role="note">
<p class="mb-0"><i class="bi bi-exclamation-triangle me-2" aria-hidden="true"></i><strong>In emergenza si chiama il 112.</strong> Le radio dei volontari servono ai soccorritori per coordinarsi fra loro: il cittadino non le usa per chiedere aiuto. Per trasmettere sulle bande dei radioamatori servono la patente di operatore, che si ottiene con un esame, e un nominativo. Ne parla l'area tematica <a href="/formazione/radiocomunicazioni-emergenza/">Radiocomunicazioni di emergenza</a>.</p>
</div>

**Come si usa.** Ogni modello ha cursori, caselle o un campo di testo, tutti usabili anche da tastiera e col solo tocco. Il risultato è scritto a parole sotto i comandi. Senza JavaScript trovi una tabella con i valori già calcolati con le stesse formule. In classe la pagina si proietta con **Modalità Aula**.

## Orizzonte radio: perché le antenne stanno in alto {#orizzonte}

Le radio che usano i soccorritori sul territorio viaggiano quasi in linea retta, come la luce. La Terra però è curva: oltre una certa distanza le due antenne non si «vedono» più. Più un'antenna è alta, più lontano arriva il suo orizzonte. Le raccomandazioni dell'Unione internazionale delle telecomunicazioni (ITU) danno un modo semplice per calcolarlo: in condizioni normali dell'aria, l'orizzonte radio di un'antenna alta *h* metri è a circa **4,12 × √h chilometri**. Fra due antenne si sommano i due orizzonti. Scegli le due altezze e guarda la distanza.

{{< laboratorio-radio modello="orizzonte" >}}

**Che cosa non dice.** Il modello immagina un terreno liscio come il mare, senza colline, case né alberi. Nella realtà il segnale si ferma molto prima dietro un rilievo, e conta anche la potenza della radio, la frequenza e il tipo di antenna. Mostra però perché i **ponti radio** si mettono sulle alture: un'antenna in cima a una collina vede lontano e collega due squadre che da sole non si sentirebbero.

## Rete: che cosa succede se una stazione si spegne {#rete}

Una rete radio è fatta di stazioni e di collegamenti. Una squadra lontana parla con la sala operativa attraverso altre stazioni, che fanno da tramite. Nello **schema di esempio** qui sotto, inventato per l'esercizio, prova a spegnere una o più stazioni: il modello dice chi riesce ancora a parlare con la sala operativa e chi resta isolato.

{{< laboratorio-radio modello="rete" >}}

**Che cosa non dice.** Lo schema non è la rete di nessun ente: serve a ragionare. Mostra però una regola che vale sempre: se tutti passano da un solo punto, quando quel punto si spegne molti restano soli. Per questo nei piani di emergenza si prevedono più strade per lo stesso messaggio: un secondo ponte radio, una stazione che fa da staffetta, e se serve una persona che porta il messaggio a mano.

## Alfabeto fonetico: come si compita un nome via radio {#alfabeto}

Via radio la voce arriva spesso disturbata, e lettere come B, D, P e T si confondono facilmente. Per questo i nomi, le vie e le sigle si compitano con un **alfabeto fonetico**: a ogni lettera corrisponde una parola. L'alfabeto internazionale qui sotto è quello che il regolamento europeo sulle regole dell'aria riporta nella tabella S14-2; attenzione alla grafia di **Juliett**, con due t, e di **Whiskey**. Scrivi una parola e guarda come si dice.

{{< laboratorio-radio modello="alfabeto" >}}

**Che cosa non dice.** Il modello compita solo le lettere: le cifre le segna, ma non dice come pronunciarle, perché ogni rete ha le sue regole. Le procedure dei messaggi di un ente si imparano nei suoi corsi. Per le regole dei messaggi in emergenza vedi [Gestione dei messaggi](/formazione/radiocomunicazioni-emergenza/gestione-messaggi/) e i [moduli e codici radio](/formazione/manuale-campo/moduli-radio/) del Manuale da campo.

## Per approfondire {#approfondire}

- [Radio che salvano](/dossier/radio-che-salvano/), il dossier sulle radio nelle emergenze.
- [Radiocomunicazioni di emergenza](/formazione/radiocomunicazioni-emergenza/), l'area tematica per i volontari.
- Il [Laboratorio dei fenomeni](/formazione/laboratorio-dei-fenomeni/), per capire con un modello terremoti, alluvioni, frane, incendi ed eruzioni.

## Fonti {#fonti}

- Unione internazionale delle telecomunicazioni, Raccomandazione [ITU-R P.834-2](https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.834-2-199708-S!!PDF-E.pdf) (PDF, in inglese): fattore 4/3 del raggio terrestre per la propagazione in atmosfera normale.
- Unione internazionale delle telecomunicazioni, Raccomandazione [ITU-R P.617-4](https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.617-4-201712-S!!PDF-E.pdf) (PDF, in inglese): orizzonte radio e raggio terrestre di 6.370 chilometri.
- Regolamento (UE) n. 923/2012, [SERA.14020, tabella S14-2](https://regulatorylibrary.caa.co.uk/923-2012/Content/Regs/03260_SERA14020_Word_spelling_in_radiotelephony.htm) (in inglese): alfabeto fonetico per la radiotelefonia.
