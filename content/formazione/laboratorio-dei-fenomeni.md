---
title: "Laboratorio dei fenomeni"
description: "Cinque modelli semplici da provare in classe o a casa: terremoto, allagamento, frana, incendio e vulcano. Cambi un valore e vedi che cosa succede, con i limiti di ogni modello."
layout: "single"
image: ""
date: 2026-12-07
dataUltimaRevisione: "2026-12-07"
tts: true
---

Nel **Laboratorio dei fenomeni** si cambia un valore e si guarda che cosa succede: la magnitudo di un terremoto, la quantità di asfalto sotto la pioggia, la pendenza di un versante, il vento su un bosco, i gas in un magma. Sono **modelli semplici**, costruiti con formule e regole che usano anche i tecnici, ridotte all'essenziale per farle capire. Servono a ragionare su un fenomeno, non a prevedere un evento reale.

<div class="alert alert-warning" role="note">
<p class="mb-0"><i class="bi bi-exclamation-triangle me-2" aria-hidden="true"></i><strong>Un modello non è una previsione.</strong> Nessuno di questi strumenti dice che cosa succederà davvero a Genzano o altrove. Per le allerte valgono solo i bollettini ufficiali, che trovi in <a href="/allerte-meteo/">Allerte meteo</a>. In caso di emergenza chiama il <strong>112</strong>.</p>
</div>

**Come si usa.** Ogni modello ha dei comandi: cursori, scelte e pulsanti, tutti usabili anche da tastiera. Il risultato è scritto a parole sotto i comandi. Senza JavaScript, al posto dei comandi trovi una tabella con alcuni valori già calcolati con le stesse formule. In classe la pagina si può proiettare con **Modalità Aula**; per gli esperimenti con le mani c'è la pagina [Esperimenti e attività](/formazione/esperimenti/).

## Terremoto: quanto conta un punto di magnitudo {#terremoto}

La **magnitudo** misura l'energia liberata da un terremoto nel punto in cui si genera. Per l'INGV, un punto in più di magnitudo vuol dire onde circa 10 volte più ampie sul sismogramma e circa **32 volte più energia**. Due punti in più, circa mille volte. Scegli due magnitudo e confrontale.

{{< laboratorio-fenomeni modello="terremoto" >}}

**Che cosa non dice.** La magnitudo non misura i danni. I danni si descrivono con l'**intensità** (scala MCS), che dipende da quanto si è lontani dall'epicentro, dalla profondità, dal terreno e soprattutto da come sono costruiti gli edifici. Un terremoto moderato vicino può fare più danni di uno forte lontano. Che cosa fare prima, durante e dopo una scossa: [Rischio sismico](/rischi-prevenzione/rischio-sismico/).

## Allagamento: dove va la pioggia {#allagamento}

Quando piove, una parte dell'acqua scorre sulla superficie e arriva ai tombini; il resto resta sul posto o entra nel terreno. La parte che scorre si misura con il **coefficiente di deflusso**. Le linee guida della Regione Lazio sull'invarianza idraulica usano 0,9 per le superfici impermeabili (asfalto, cemento, tetti) e 0,2 per quelle permeabili (prati, giardini, terreno). Il modello calcola un'ora di pioggia su un'area di **1.000 metri quadrati**: un millimetro di pioggia su un metro quadrato è un litro d'acqua.

{{< laboratorio-fenomeni modello="allagamento" >}}

**Che cosa non dice.** Il modello non sa se i tombini sono puliti, quanto è grande la fogna, quanto è in pendenza la strada o se il terreno è già zuppo per le piogge dei giorni prima: con il terreno saturo anche il prato lascia scorrere molta più acqua. Mostra però perché in una città con tanto asfalto un temporale forte può allagare strade e sottopassi in pochi minuti. Per vederlo con le mani: l'esperimento [Città di asfalto, città di prato](/formazione/esperimenti/#9-città-di-asfalto-città-di-prato-). Come comportarsi: [Rischio idrogeologico e idraulico](/rischi-prevenzione/rischio-idrogeologico/#cosa-fare-durante).

## Frana: la pendenza e l'acqua {#frana}

Uno strato di terreno sciolto su un versante resta fermo finché l'attrito fra i granelli lo trattiene. Il **fattore di sicurezza** confronta le forze che lo trattengono con quelle che lo spingono giù: sopra 1 regge, sotto 1 scivola. In questo modello il terreno non ha coesione e ha un angolo di attrito di 30 gradi, un valore scelto come esempio. Quando il terreno è pieno d'acqua che scorre lungo il pendio, il fattore di sicurezza si dimezza circa: la pendenza a cui lo strato comincia a scivolare scende da 30 a circa 16 gradi.

{{< laboratorio-fenomeni modello="frana" >}}

**Che cosa non dice.** Un versante vero ha terreni a strati, radici, argilla che tiene insieme i granelli, rocce, scavi e muri: il modello non ne tiene conto e non serve a giudicare un pendio reale. Quella fra 1 e 1,15 è indicata «al limite» perché in quella fascia i tecnici considerano probabili piccoli scivolamenti. Una crepa nuova nel terreno, alberi o pali che si inclinano, muri che si gonfiano sono segnali da comunicare subito al Comune o, se c'è pericolo, al 112. Per vederlo con le mani: l'esperimento [Lo strato che scivola](/formazione/esperimenti/#8-lo-strato-che-scivola-).

## Incendio: vento, secco e pendenza {#incendio}

Il bosco è una griglia di celle. Una cella che brucia può accendere quelle vicine con una certa probabilità: più alta se la vegetazione è secca, verso la direzione in cui soffia il vento e verso la salita, perché le fiamme scaldano e seccano la vegetazione che hanno davanti. Con il vento forte le **faville** possono saltare in avanti e accendere nuovi focolai, anche oltre una fascia tagliafuoco. Ogni partita è diversa, come è diverso ogni incendio: prova più volte con le stesse scelte. Per farlo con le mani, sul banco: l'esperimento [Il bosco di tessere](/formazione/esperimenti/#16-il-bosco-di-tessere-).

{{< laboratorio-fenomeni modello="incendio" >}}

Le regole del modello, per chi lo usa senza la griglia: il fuoco parte da una cella a sinistra; ogni cella brucia per un passo e poi resta bruciata; la probabilità di accendere una cella vicina è circa una su cinque con vegetazione verde e una su due con vegetazione secca, più alta sottovento e in salita, più bassa controvento e in discesa; la fascia tagliafuoco non ha nulla da bruciare.

**Che cosa non dice.** È un gioco di probabilità, non una previsione: un incendio vero dipende anche da umidità dell'aria, tipo di piante, ora del giorno e cambi di vento improvvisi. Davanti a un incendio vero: chiama il **112**, non avvicinarti alle fiamme e allontanati nella direzione opposta a quella del fumo e del fuoco. Tutti i comportamenti: [Rischio incendio](/rischi-prevenzione/rischio-incendio/#cosa-fare-durante).

## Vulcano: magma, gas ed eruzioni {#vulcano}

Il modo in cui un vulcano erutta dipende soprattutto da due cose: quanto è **vischioso** il magma e quanti **gas** contiene. Un magma fluido lascia uscire il gas e scorre in colate; un magma vischioso lo trattiene, la pressione cresce e l'eruzione può diventare esplosiva. Scegli le due caratteristiche e leggi la tendenza.

{{< laboratorio-fenomeni modello="vulcano" >}}

**Che cosa non dice.** Sono tendenze generali, non regole fisse: lo stesso vulcano può cambiare stile durante un'eruzione, e contano anche l'acqua che il magma incontra e la forma del condotto. Per vederlo con le mani: l'esperimento [Vulcano lento o vulcano esplosivo?](/formazione/esperimenti/#1-vulcano-lento-o-vulcano-esplosivo-).

<div class="alert alert-info" role="note">
<p class="mb-0"><strong>E i Colli Albani?</strong> Genzano sorge sul Vulcano Laziale, i Colli Albani. È un vulcano <strong>quiescente</strong>, non spento: l'ultima eruzione risale a circa 36.000 anni fa e l'INGV lo sorveglia in modo continuo. Oggi il fenomeno che conta nella vita di tutti i giorni è il gas che sale dal sottosuolo, soprattutto l'anidride carbonica, che si può accumulare in cantine e locali chiusi. Che cosa fare: <a href="/rischi-prevenzione/rischio-vulcanico/">Rischio vulcanico</a>.</p>
</div>

## Fonti {#fonti}

- INGV, Sezione di Pisa, «[Quanto è forte un terremoto?](https://ww2.pi.ingv.it/wp-content/pdf/RollUp/Terremoti_QuantoForteUnTerremoto.pdf)» (PDF, 1 pagina): rapporto fra magnitudo, ampiezza delle onde ed energia.
- Regione Lazio, DGR n. 117 del 24 marzo 2020, «[Linee guida sull'invarianza idraulica nelle trasformazioni territoriali](https://regione.lazio.it/sites/default/files/documentazione/AMB_DGR_117_24_03_2020_allegato_A.pdf)», Allegato A (PDF): coefficienti di deflusso 0,9 e 0,2.
- Washington State Department of Transportation, *Geotechnical Design Manual* M 46-03, «[Chapter 7 — Slope Stability Analysis](https://wsdot.wa.gov/publications/manuals/fulltext/M46-03/Chapter7.pdf)» (PDF, in inglese): pendio indefinito asciutto e con filtrazione, equazioni 7-1 e 7-2.
- National Wildfire Coordinating Group, «[Slope effect on rate of spread](https://www.nwcg.gov/course/ffm/fire-behavior/firefighter-math-87-slope-effect-on-ros)» (in inglese): effetto della pendenza sulla velocità del fuoco.
- U.S. National Park Service, «[Volcanic eruptions](https://www.nps.gov/subjects/volcanoes/volcanic-eruptions.htm)» (in inglese): viscosità, gas e stile delle eruzioni.
- INGV, «[Colli Albani](https://www.ingv.it/colli-albani)»: stato del vulcano e sorveglianza.
- Le pagine del sito sui rischi citate in ogni sezione.

Per le radio dell'emergenza c'è il [Laboratorio delle comunicazioni di emergenza](/formazione/laboratorio-delle-comunicazioni/): orizzonte radio, reti e alfabeto fonetico.
