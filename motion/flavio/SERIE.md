# «Flavio e lo zaino rosso» — serie animata

Serie di video animati in 3D con Flavio, il bambino del libro pop-up
`static/formazione/schede-stampabili/flavio-libro-popup/` (generatore
`scripts/schede-didattiche/genera-storia-popup.py`). Decisioni di Alessandro
del 02/12/2026: Flavio del libro (non quello di «Le sette sirene del paese»),
voce narrante Luca con battute brevi dei personaggi, stile 3D da cinema,
episodio pilota = capitolo 3 «La campanella strana».

Immagini, video, voci, musica ed effetti si fanno nel flusso ElevenLabs
«Flavio e lo zaino rosso – serie animata» (`qnCiwpUgy4BkCnbmwj6E`).

## Il canone (non si cambia da un episodio all'altro)

- **Flavio**, circa 7 anni, elementari. Calmo e attento. Il suo ritornello:
  «Prima respiro. Poi guardo. Poi so cosa fare.» Chiusura fissa: «E in
  emergenza si chiama il 112.»
- **Silvia**, la sua amica e compagna di classe.
- **La mamma, il papà, la nonna Lina, il nonno.**
- **Anna**, volontaria della Protezione Civile, con la divisa ad alta
  visibilità e il nome sul taschino.
- **La maestra.**
- **Lo zaino rosso** di emergenza: acqua, torcia, radio, coperta, foglio con
  i numeri importanti; sta vicino alla porta e si controlla ogni sei mesi.

Aspetto dei personaggi (scelte di Alessandro del 02/12/2026): Flavio con
capelli castani corti a spazzola e occhiali; per il resto viso, età e abiti
della variante A (maglia verde acqua a maniche lunghe, jeans, scarpe bianche
con lacci arancioni). Silvia come nella variante A (codini ricci neri, occhiali
tondi rossi, cardigan giallo senape, gonna di jeans, calze scure, scarpe rosse).
La scheda definitiva, con le mani verificate, va in `personaggi/`.

Riferimento approvato di Flavio: `personaggi/flavio.png` (mani controllate il
02/12/2026: cinque dita per mano, pollici dal lato giusto).

Voci (ElevenLabs, approvate da Alessandro il 02/12/2026): narratore **Luca – Warm Italian Narrator**
(`1s5ETcPtsJ9W2cUUQrDb`); Flavio «Peter – 4 characters» (`vBBkmUl7lc8Vg5dwYUma`);
Silvia «Carlotta» (`Z9LM7NBnQ8aOZKIXkd5S`); la maestra «Argilla» (`RwNrIYvbXiLDTmx3WOmY`).
Le stesse voci in tutti gli episodi.

Formati: ogni episodio in verticale 9:16 (social e articoli) e in orizzontale
16:9 (LIM e YouTube).

## Episodi

I testi dei capitoli 1-12 sono il copione di partenza: sono già allineati alle
pagine dei rischi del sito (revisione 2 del 06/10/2026). Gli episodi nuovi,
soprattutto «da solo» e «con gli amici», si scrivono qui e passano dal
fact-checker e da `pc-didattica-reviewer` prima di animarli.

| N. | Titolo | Con chi | Stato |
|---|---|---|---|
| 1 | Lo zaino rosso | a scuola, con Anna | video finito, articolo programmato per il 02/01/2027 alle 16 |
| 2 | La terra trema | a casa, con la mamma | video finito, articolo programmato per il 03/01/2027 alle 16 |
| 3 | La campanella strana | a scuola, con Silvia e la maestra | **pubblicato il 02/12/2026** (pilota) |
| 4 | Il cielo brontola | al campo, con papà e mamma | video finito, articolo programmato per il 04/01/2027 alle 16 |
| 5 | Il vento porta via le cose | a casa, con la nonna | video finito, articolo programmato per il 05/01/2027 alle 16 |
| 6 | Troppa acqua | a casa, con papà, mamma e la nonna | video finito, articolo programmato per il 06/01/2027 alle 16 |
| 7 | Fumo sulla collina | in passeggiata, con papà | video finito, da guardare e comprimere; articolo in `bozze/`, posto del 07/01/2027 libero |
| 8 | Fumo in cucina | a casa, con papà e mamma | video finito, articolo programmato per il 08/01/2027 alle 16 |
| 9 | La buca nel prato | in gita, con papà, mamma e Anna | video finito, articolo programmato per il 09/01/2027 alle 16 |
| 10 | Via la luce | a casa, con la nonna, papà e mamma | video finito, articolo programmato per il 10/01/2027 alle 16 |
| 11 | Il giorno più caldo | da solo, con la nonna che sta male | **da rifare** le scene 0:25-0:29 (la nonna sorride) e 0:30-0:45 (panno solo sul polso), poi `medico-emergenza`; articolo in `bozze/`, posto dell'11/01/2027 libero |
| 12 | Il diploma | con Anna e la famiglia | video finito, articolo programmato per il 12/01/2027 alle 16 |

Voce, 29/12/2026. Nei nove episodi programmati (1, 2, 4, 5, 6, 8, 9, 10 e 12)
il 112 è stato rimontato in «l'uno, uno, due», con la stessa voce e senza nuove
registrazioni; la revisione è approvata in `motion/voce/flavio-*/verifica-voce.md`
con le impronte dei file. I video su Drive sono quelli di prima, non corretti.
Manca ancora l'ascolto di Alessandro. L'episodio 11 dice ancora «centododici» (circa
0:15 e 0:51) e non è revisionato; il 7 non è stato controllato.

Dal 28/12/2026 la mamma si chiama Silvia e il papà Alessandro (indicazione di
Alessandro); Silvia l'amica di classe resta un altro personaggio.

## Regole di produzione

- Niente manovre sanitarie animate: Flavio chiama il 112, dà acqua, fa ombra.
- Ogni episodio ha la sua `scheda-verita.md`; i fotogrammi si controllano uno
  ogni 0,5 secondi; mani con cinque dita; revisione con la skill `revisore-video`.
- Le voci si controllano sul DiPI (`controllo-pronuncia`) e Alessandro le
  ascolta prima del montaggio.
- Nel video e nei testi pubblicati nessun nome di strumento (`firma-dei-lavori.md`).
