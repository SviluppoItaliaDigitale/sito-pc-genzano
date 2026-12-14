---
title: "Audit accessibilità dei PDF pubblicati"
description: "Stato di accessibilità (PDF/UA, ISO 14289-1) di tutti i documenti PDF pubblicati sul sito. Aggiornato periodicamente."
layout: "single"
toc: false
tts: true
dataUltimaRevisione: "2026-12-14"
---

Pubblichiamo lo **stato di accessibilità di ogni PDF presente sul sito** in modo trasparente, come previsto dalla nostra [Dichiarazione di accessibilità](/accessibilita/) e dall'art. 3 della Legge Stanca (L. 4/2004).

La scadenza che ci siamo dati per l'audit completo è il **31 dicembre 2026**.

## Come leggere la tabella

- ✅ **Accessibile** — il documento supera tutti i controlli automatici: testo selezionabile, tag strutturali, titolo nei metadati e lingua dichiarata uguale a quella del testo. I controlli automatici non bastano a dire che sia conforme PDF/UA: struttura, ordine di lettura e descrizioni delle figure vanno provati con un lettore di schermo.
- 🟡 **Parziale** — il documento ha testo selezionabile, ma gli mancano i tag strutturali, il titolo nei metadati o la lingua giusta. Lo screen reader lo legge, ma senza riconoscere intestazioni, liste e tabelle, o con la pronuncia di un'altra lingua.
- 🔴 **Non accessibile** — il documento è una scansione senza livello testuale (OCR mancante). Va rifatto.
- ⚪ **Terzo ente** — il documento è prodotto da un ente esterno (Dipartimento Protezione Civile, Regione Lazio, ministeri, Comune). L'accessibilità è responsabilità dell'ente emittente, come previsto dalla normativa.

## Cosa stiamo facendo

Per i documenti **del Gruppo** in stato 🔴 o 🟡, abbiamo un piano in quattro fasi:

1. **Inventario completo** (Fase 1, completata) — questa pagina è l'output: tabella aggiornata di tutti i PDF del sito con verdict di accessibilità.
2. **OCR automatico** dei PDF rasterizzati (in corso, Fase 2).
3. **Versioni HTML equivalenti** sul sito per i documenti più consultati: l'HTML è sempre più accessibile del PDF.
4. **Nuovi PDF prodotti con i tag di struttura** dal sistema di generazione automatico. Il deck sulla struttura del sito (`scripts/genera-presentazione.py`) ha i tag e, dal 14 dicembre 2026, anche il titolo nei metadati e la lingua italiana, che il generatore imposta a ogni nuova versione.

### Caso specifico — le 5 presentazioni tematiche

Le 5 presentazioni dei rischi (sismico, idrogeologico, incendio, allerta meteo, kit emergenza) sono esportate da uno strumento che **rasterizza il testo come immagine**: il PDF non contiene quindi testo selezionabile né leggibile da uno screen reader. È un limite tecnico dell'esportazione, non una scelta editoriale.

Per ognuna di queste presentazioni, **l'equivalente accessibile** è sempre disponibile come **pagina HTML del sito**:

| Presentazione PDF | Pagina HTML equivalente |
|---|---|
| Rischio sismico | [/rischi-prevenzione/rischio-sismico/](/rischi-prevenzione/rischio-sismico/) |
| Rischio idrogeologico | [/rischi-prevenzione/rischio-idrogeologico/](/rischi-prevenzione/rischio-idrogeologico/) |
| Rischio incendi | [/rischi-prevenzione/rischio-incendio/](/rischi-prevenzione/rischio-incendio/) |
| Allerta meteo | [/allerte-meteo/](/allerte-meteo/) |
| Kit emergenza | [/rischi-prevenzione/kit-emergenza/](/rischi-prevenzione/kit-emergenza/) |

Le pagine HTML sono progettate secondo le WCAG 2.2 AA: testo selezionabile, intestazioni semantiche, tabelle con scope, alt text, lingua dichiarata, lettura ad alta voce integrata.

Per i documenti **di terzi enti** in stato 🟡 o 🔴, il Gruppo applica il principio del **testo equivalente**: se trovi un PDF che il tuo screen reader non legge bene, scrivi a **[segreteria@protezionecivilegenzano.it](mailto:segreteria@protezionecivilegenzano.it)** e ti forniremo una versione alternativa o un testo equivalente.

## Tabella completa

{{< audit-pdf-table >}}

## Riferimenti normativi

- **Legge 9 gennaio 2004 n. 4** ("Legge Stanca") — Disposizioni per favorire e semplificare l'accesso degli utenti, in particolare delle persone con disabilità, agli strumenti informatici.
- **D.Lgs. 10 agosto 2018 n. 106** — Adeguamento alla direttiva UE 2016/2102 sull'accessibilità dei siti web e applicazioni mobili degli enti pubblici.
- **ISO 14289-1:2014** (PDF/UA-1) — Standard internazionale di accessibilità per documenti PDF.
- **WCAG 2.2 livello AA** — Standard W3C per l'accessibilità dei contenuti web, applicabile anche ai documenti.

## Aggiornamento dell'audit

L'audit è generato automaticamente dallo script `audit-pdf-accessibilita.py` che analizza ogni PDF pubblicato e ne valuta:

- la presenza di un livello testuale (testo selezionabile);
- la presenza di tag strutturali (intestazioni, paragrafi, immagini con alt text);
- la dichiarazione di lingua nel catalog del PDF;
- la presenza di un titolo nei metadati.

Lo script viene rilanciato periodicamente per tenere aggiornato lo stato. Data dell'ultima esecuzione e numero di documenti analizzati sono mostrati in cima alla tabella.
