# Capodanno: chiusura 2026 degli interventi

Preparato il 30 dicembre 2026. **Non è online e non va in `content/` né in coda social** finché i passi qui sotto non sono fatti. Ogni numero del testo, della copertina e del post è un segnaposto **da rileggere dai JSON il giorno di uscita**: i valori di oggi non sono scritti apposta.

Il titolo dice **2026** (l'anno raccontato). La cornice delle grafiche dice **2027** (l'anno di uscita).

## Che cosa cambia da solo

Dalla prima pubblicazione dopo la mezzanotte del 1° gennaio, senza toccare niente, `/open-data/` mostra il 2027 («Nessun rapporto approvato finora») e il cruscotto con anno, mese, contatori e viste. Non serve un'unione per questo, ma serve che parta un deploy.

## Passi del 1° gennaio, in ordine

Sono due cose separate: **la sezione 2027 si attiva a mezzanotte in ogni caso**, anche senza rapporti e senza aspettare il bilancio. **Bilancio, articolo e post aspettano la copertura completa del 2026.**

1. **Copertura completa del 31 dicembre.** Vale solo un export cumulativo **estratto dopo la mezzanotte** (conta l'ora di estrazione, non quella di arrivo della mail), oppure una prova scritta che copre tutta la giornata del 31 e tutti gli approvati. Un export arrivato la sera del 31 aggiorna i dati ma **non chiude l'anno**. Se la copertura non è dimostrata si chiede l'export ad Alessandro e intanto articolo e post non escono: nessun numero si presenta come definitivo. I rapporti ancora in attesa restano esclusi. L'ultimo export lavorato risulta dalla issue #2369 e dai JSON; il file nuovo si conserva, fuori dal repository, finché non risulta lavorato lì.
2. **Controllo degli approvati.** `python3 scripts/genera-open-data-interventi.py <file>.xlsx` conta solo gli «Approvato» e scrive i numeri di quelli in attesa. Se ce ne sono del 2026, si chiede ad Alessandro se aspettare: nel gestionale non si approva né si modifica niente. Se lo script si ferma, ci si ferma.
3. **Chiusura.** Unire i dati aggiornati, aspettare il deploy, controllare `/open-data/`: 2026 fino all'ultima data dell'export, 2027 vuoto o con i primi rapporti.
4. **Se dopo mezzanotte non è partito nessun deploy:** avviarlo a mano (`gh workflow run deploy.yml --ref main`).
5. **Segnaposto.** Lanciare dalla radice del repository il comando di § «I numeri da rileggere» e sostituire ogni segnaposto. Poi `grep -n "DA CONFERMARE" content/comunicazioni/2027-01-01-interventi-2026-in-numeri.md` non deve trovare niente.
6. **Articolo.** Copiare il testo di § «Articolo» in `content/comunicazioni/2027-01-01-interventi-2026-in-numeri.md`, con l'ora vera di uscita in `date:` (mai nel futuro). Rileggere le frasi che dipendono dai numeri: il mese più pesante, l'ordine delle tipologie, i confronti.
7. **Copertina.** `python3 scripts/genera-cover.py <articolo>`, guardarla, controllare che la cornice dica 2027. Per i social, dal 1° gennaio 2027 la prima immagine ha una foto dietro il titolo: una foto del Gruppo già pubblicata nel 2026, senza targhe né persone assistite.
8. **Controlli.** `pc-article-reviewer`, `pc-fact-checker`, `check-refusi.py`, `check-data-uscita.py`, `check-canale-articoli.py`, `check-grafiche-social.py`.
9. **Pubblicazione.** Una PR sola, unione, deploy.
10. **Verifica online.** Articolo, grafico dentro l'articolo, `/open-data/#interventi-2026`, un CSV e un JSON del 2026 aperti davvero. I numeri dell'articolo devono essere quelli della pagina.
11. **Un solo post.** Esce da solo dopo il deploy, uno su Facebook e uno su Instagram, dallo stesso articolo. Non se ne crea un altro a mano. Il testo automatico nasce dal frontmatter: per usare quello di § «Post» si mette nella stessa PR il materiale social dell'articolo (`social-bozze/2027/…`, stessa forma di quello di un articolo recente), già completo di immagini, così il giro automatico non lo rigenera. Controllare che sia online e che il testo sia quello di § «Post».
12. **Dopo.** Un rapporto del 2026 approvato in ritardo aggiorna solo i dati del 2026: niente secondo articolo e niente secondo post. Tolta la bozza, si può togliere anche `partials/interventi-anno.html`, che dal 2027 non serve più.

## I numeri da rileggere

```bash
python3 - <<'FINE'
import json
L = lambda n: json.load(open(n, encoding="utf-8"))
i = L("static/open-data/statistiche-interventi-2026.json"); v = L("static/open-data/statistiche-volontari-2026.json")
g = L("data/open_data_interventi_2026.json"); s = g["serie"]
m = s["mesi"]; n, ore, serv = (x["valori"] for x in m["misure"]); k = n.index(max(n))
print("AL", i["periodo"]["al"], "| INTERVENTI", i["dati"]["Interventi registrati"],
      "| GIORNATE", sum(x["n"] > 0 for x in g["giorni"]), "| GIORNI", len(g["giorni"]))
print("ORE", i["dati"]["Ore di intervento totali"], "| ORE SERVIZIO", sum(serv), "| KM", i["dati"]["Chilometri percorsi totali"])
print("VOLONTARI", v["dati"]["Volontari con almeno un intervento"], "| PRESENZE", v["dati"]["Presenze dei volontari agli interventi"])
print("MESE", m["etichette"][k], "| INTERVENTI MESE", n[k], "| ORE MESE", ore[k], "| ORE SERVIZIO MESE", serv[k])
t = s["tipologie"]; print("TIPOLOGIE", list(zip(t["etichette"], t["misure"][0]["valori"]))[:6])
FINE
```

Ore e chilometri si arrotondano nel testo («circa»); gli altri numeri si scrivono esatti. «Antincendio», «Incendio sterpaglie» e «Incendio boschivo interfaccia» sono voci diverse del registro: se si sommano, il testo lo dice.

## Articolo

```markdown
---
title: "Il 2026 del Gruppo in numeri: [DA CONFERMARE ALLA CHIUSURA: INTERVENTI] interventi"
date: 2027-01-01T[DA CONFERMARE ALLA CHIUSURA: ORA DI USCITA]:00+01:00
description: "Dal 4 aprile al [DA CONFERMARE ALLA CHIUSURA: AL] il Gruppo è uscito [DA CONFERMARE ALLA CHIUSURA: INTERVENTI] volte. I dati si possono esplorare e scaricare."
badge: "Attività"
canale: "territorio"
priorita: "normale"
autore: "Gruppo Comunale Volontari PC Genzano"
image: ""
image_alt: ""
scadenza: ""
area: "Genzano di Roma"
allegati: []
draft: false
tts: true
social_punti:
  - "Dal 4 aprile al [DA CONFERMARE ALLA CHIUSURA: AL]: [DA CONFERMARE ALLA CHIUSURA: INTERVENTI] interventi in [DA CONFERMARE ALLA CHIUSURA: GIORNATE] giornate."
  - "Il mese più pesante: [DA CONFERMARE ALLA CHIUSURA: MESE], con [DA CONFERMARE ALLA CHIUSURA: INTERVENTI MESE] interventi."
  - "[DA CONFERMARE ALLA CHIUSURA: VOLONTARI] volontari, circa [DA CONFERMARE ALLA CHIUSURA: ORE SERVIZIO] ore di servizio."
  - "Per un'emergenza chiama il 112."
---

Dal 4 aprile al [DA CONFERMARE ALLA CHIUSURA: AL] il Gruppo Comunale è uscito **[DA CONFERMARE ALLA CHIUSURA: INTERVENTI] volte**, in **[DA CONFERMARE ALLA CHIUSURA: GIORNATE] giornate** diverse. I numeri vengono dal registro interventi e contano solo i rapporti approvati.

Il conteggio parte dal 4 aprile, con il nuovo gestionale del Gruppo. I primi tre mesi del 2026 non ci sono: questo non è il totale dell'anno.

## Mese per mese

Il mese più pesante è stato **[DA CONFERMARE ALLA CHIUSURA: MESE]**: [DA CONFERMARE ALLA CHIUSURA: INTERVENTI MESE] interventi e circa [DA CONFERMARE ALLA CHIUSURA: ORE MESE] ore di lavoro.

{{< grafico-interattivo dati="open_data_interventi_2026" grafico="mesi" titolo="Interventi mese per mese nel 2026" nota="Le ore di servizio sommano il tempo di ogni volontario presente." >}}

## Che cosa abbiamo fatto

Le voci più frequenti del registro sono:

- **antincendio**: [DA CONFERMARE ALLA CHIUSURA: ANTINCENDIO] interventi;
- **alberi e rami su suolo pubblico**: [DA CONFERMARE ALLA CHIUSURA: ALBERI E RAMI] interventi;
- **eventi locali**: [DA CONFERMARE ALLA CHIUSURA: EVENTO LOCALE] interventi;
- **oggetti sulla sede stradale**: [DA CONFERMARE ALLA CHIUSURA: OGGETTI SU SEDE STRADALE] interventi;
- **allagamenti**: [DA CONFERMARE ALLA CHIUSURA: ALLAGAMENTO] interventi.

La stagione degli incendi ha il suo racconto nel [bilancio della campagna antincendio](/comunicazioni/2026-10-16-chiusura-campagna-aib-2026-bilancio/).

## Il tempo dei volontari

Hanno partecipato ad almeno un intervento **[DA CONFERMARE ALLA CHIUSURA: VOLONTARI] volontari**. Gli interventi sono durati in tutto circa [DA CONFERMARE ALLA CHIUSURA: ORE] ore. Sommando il tempo di ogni persona presente si arriva a circa **[DA CONFERMARE ALLA CHIUSURA: ORE SERVIZIO] ore di servizio**. I mezzi hanno percorso circa [DA CONFERMARE ALLA CHIUSURA: KM] chilometri.

Grazie a chi ha risposto alla chiamata, di giorno e di notte, accanto al lavoro e alla famiglia.

## I dati sono aperti

Nella [pagina Open data](/open-data/#interventi-2026) puoi scegliere un mese, rivedere l'attività giorno per giorno e passare dalle tipologie ai mezzi. Ogni grafico ha una tabella e si scarica in CSV e JSON. I dati sono raggruppati e non contengono nomi, indirizzi né targhe.

Dal 1° gennaio c'è anche il 2027, che si riempie con i primi rapporti approvati. Se un rapporto del 2026 viene approvato in ritardo, cambiano solo i dati del 2026.

## Vuoi darci una mano?

Per entrare nel Gruppo leggi [come diventare volontario](/diventa-volontario/). Per un'emergenza chiama il **112**.

## Per approfondire

- [Interventi del 2026 negli open data](/open-data/#interventi-2026)
- [Campagna antincendio 2026: il bilancio](/comunicazioni/2026-10-16-chiusura-campagna-aib-2026-bilancio/)
- [Agosto 2026 in numeri](/comunicazioni/2026-09-01-bilancio-agosto-2026-numeri/)
```

Decisioni: badge Attività; versione facile no (è un bilancio); area Genzano di Roma; nessuna scadenza; nessuna sezione LIS.

## Post

Uno solo, uguale su Facebook e Instagram. Su Instagram il link non si apre: al posto dell'ultima riga «Trovi tutto sul sito, alla pagina Open data».

> Dal 4 aprile al [DA CONFERMARE ALLA CHIUSURA: AL] siamo usciti [DA CONFERMARE ALLA CHIUSURA: INTERVENTI] volte, in [DA CONFERMARE ALLA CHIUSURA: GIORNATE] giornate diverse.
>
> Il mese più pesante è stato [DA CONFERMARE ALLA CHIUSURA: MESE], con [DA CONFERMARE ALLA CHIUSURA: INTERVENTI MESE] interventi. In tutto, circa [DA CONFERMARE ALLA CHIUSURA: ORE SERVIZIO] ore di servizio di [DA CONFERMARE ALLA CHIUSURA: VOLONTARI] volontari. Grazie a ognuno di loro.
>
> Sul sito puoi esplorare i dati mese per mese e scaricarli. Il conteggio parte dal 4 aprile, con il nuovo registro.
>
> Per un'emergenza chiama il 112.
>
> #ProtezioneCivile #GenzanoDiRoma #Volontariato
>
> https://www.protezionecivilegenzano.it/comunicazioni/2027-01-01-interventi-2026-in-numeri/

**Testo alternativo della grafica:** «Il 2026 del Gruppo in numeri: [DA CONFERMARE ALLA CHIUSURA: INTERVENTI] interventi dal 4 aprile al [DA CONFERMARE ALLA CHIUSURA: AL]. Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma.»
