# Bibbia della serie «Flavio e lo zaino rosso»

Regola di Alessandro (02/12/2026): **i personaggi devono essere omogenei in
tutte le scene e in tutti gli episodi.** Metodo: skill `continuita-scene`.
Questa bibbia vale per tutta la serie; ogni episodio ha la sua
`epNN-…/bibbia-episodio.md` con stagione, luce e stato delle cose scena per scena.

## Come si tiene la coerenza

1. **Ritratti di riferimento approvati** in `personaggi/` (Flavio, Silvia, la
   maestra; gli altri si aggiungono prima del loro primo episodio). In
   ElevenLabs sono i nodi «Flavio – riferimento approvato», «Silvia –
   riferimento approvato» e il ritratto della maestra (generazioni
   `6PG74ZHVuwWjQ6izSVhf`, `xXxC4DoNJN3jgY1CisT2`, `bNHr84nn3W22VA83lNDn`).
   Ogni fotogramma di partenza si genera **collegando i ritratti** dei
   personaggi in scena, mai solo dal testo.
2. **Blocchi fissi** (sotto, in inglese): si incollano **identici** in ogni
   prompt di immagine e di video. Non si riscrivono con altre parole.
3. **Si anima solo da un fotogramma di partenza controllato**: niente video
   generati dal solo testo.
4. **Pianta di ogni luogo prima delle inquadrature**: per ogni ambiente la bibbia
   dell'episodio disegna a parole dove stanno pareti, lavagna, finestre, porta e
   persone, e quali punti di vista sono ammessi; ogni fotogramma si controlla anche su
   questo (chi guarda dove, che cosa si vede alle spalle, da che lato entra la luce).
5. **La prima inquadratura di ogni luogo** (aula, corridoio, cortile, casa)
   diventa il riferimento delle altre scene nello stesso luogo.
6. **Clip di 8 secondi al massimo** (oltre, il modello tende a cambiare i volti).
7. **Controllo di un agente che non ha generato le scene** (incarico della
   skill `continuita-scene`, § 3): sui fotogrammi di partenza prima di animare,
   poi su inizio, metà e fine di ogni clip prima del montaggio. Si rifà ogni
   scena dove cambiano viso, occhiali, capelli, abiti, colori o proporzioni.
8. **Foglio di confronto** a ogni episodio: ritratto di riferimento accanto a
   un fotogramma per scena, conservato nella cartella dell'episodio.

## Lezioni dal pilota (02/12/2026)

- I compagni di classe tendono a diventare **sosia** di Flavio o di Silvia
  (stessi capelli, occhiali o colori). In ogni scena con la classe si scrive:
  «exactly one Flavio and one Silvia; no other child wears glasses, a teal-green
  top or a mustard-yellow cardigan».
- Gli **oggetti** cambiano colore fra le scene (registro marrone invece che blu
  notte): si collega come riferimento la scena dove l'oggetto è giusto.
- Le **modifiche mirate** (`creative_edit_image`) partono in 16:9: prima di
  lanciarle si imposta `aspect_ratio` 9:16 sul nodo. Per un dettaglio di colore
  costano poco (127-609 crediti) e lasciano il resto della scena identico.
- **Lavagne e oggetti con disegni**: il modello aggiunge da solo segni di gesso che
  sembrano lettere (scena 4, tre generazioni su tre) o trasforma un disegno (il sole
  diventato una lampadina nella scena 1). Nel prompt: «the chalk drawings stay exactly
  the same, nothing new is drawn»; se il segno compare lo stesso, prima si prova a
  tagliare la clip prima che compaia, poi la pulizia mirata con
  `strumenti/pulisci_lavagna.py` (solo i pixel di gesso, lontano dai personaggi), che
  toglie e non aggiunge.
- **Espressioni**: «speaks calmly» non basta, la maestra rideva a bocca aperta; serve
  «eyes open, neutral composed expression, mouth never opens wide» e il negativo
  «laughing, big smile, closed eyes».
- **Etichette e colori dei compagni nascono già nel fotogramma di partenza**: si
  correggono lì con una modifica mirata (registro liscio, nessun altro bambino in giallo
  senape o verde acqua) prima di animare, non dopo.
- **Crediti**: una clip Kling 3.0 Pro 1080p senza audio costa circa 680 crediti al
  secondo; il pilota (10 clip più 7 rifacimenti) ha consumato quasi tutto il mese.
  Per i prossimi episodi: clip più corte e rallentate al montaggio dove la scena è
  quasi ferma, e un controllo dei crediti prima di ogni rifacimento.
- **Impaginazione**: i video del Gruppo hanno la fascia dei sottotitoli da y=1290;
  le clip si ritagliano in una finestra 1080x1290 scelta scena per scena
  (`montaggio/scene.json`), con le teste fuori dalla filigrana in alto a destra.
- **Voci a tempo con il labiale** (Alessandro, 02/12/2026: «La voce non è sincronizzata
  con il video»): prima di posare una battuta si guarda la clip a 4 fotogrammi al secondo e
  si segna quando ogni personaggio muove la bocca; la voce parte lì. Se il modello fa
  parlare i personaggi in un ordine diverso dal copione si rimonta a campo e controcampo
  (`inquadrature` in `montaggio/scene.json`); una battuta senza labiale nella clip si
  toglie, non si posa su una bocca chiusa. Nei prompt dei dialoghi: chi parla, in che
  ordine e per quanti secondi.
- Massimo tre giri di rigenerazione per scena (skill `continuita-scene`); oltre,
  si corregge il solo dettaglio con una modifica mirata o si chiede ad Alessandro.

## Personaggi

| Personaggio | Sempre così | Non deve mai |
|---|---|---|
| Flavio, circa 7 anni | capelli castano scuro corti a spazzola, occhiali rettangolari a montatura sottile blu notte, occhi castani, lentiggini leggere sul naso; maglia verde acqua a maniche lunghe, jeans blu scuro, scarpe bianche con lacci arancioni | perdere o cambiare gli occhiali; capelli lunghi o mossi; sembrare più grande di 8 anni |
| Silvia, circa 7 anni, un po' più bassa di Flavio | capelli neri ricci in due codini bassi e voluminosi, occhiali tondi a montatura rossa, occhi scuri, pelle scura; cardigan giallo senape su maglietta bianca, gonna di jeans, calze scure, scarpe rosse | perdere gli occhiali o cambiarne forma e colore; codini alti |
| La maestra, circa 45 anni | capelli castano scuro mossi alle spalle con qualche filo grigio, occhi nocciola, espressione calma e gentile; cardigan azzurro polvere su camicetta color panna, gonna lunga grigio scuro, scarpe basse marroni; fede all'anulare sinistro | alzare la voce, correre, avere scritte sui vestiti |

Ogni mano ha cinque dita in ogni fotogramma (`qualita.md`, punto 10).

## Blocchi fissi per i prompt (identici ogni volta)

STILE:
`Style: high-quality stylised 3D animated family film, warm and gentle, soft subsurface skin, slightly enlarged heads and eyes, believable proportions, soft natural light. Stable faces, glasses and clothes in every frame; every hand has exactly five fingers; no text, letters, logos or signs with writing.`

FLAVIO:
`Flavio: a 7-year-old Italian boy with short dark chestnut-brown crew-cut hair, thin rectangular navy-blue glasses, warm brown eyes, light freckles on the nose; teal-green long-sleeved t-shirt, dark blue jeans, white sneakers with orange laces.`

SILVIA:
`Silvia: a 7-year-old girl, slightly shorter than Flavio, with curly black hair in two low puffy pigtails, round red-framed glasses, dark eyes, dark skin; mustard-yellow cardigan over a white t-shirt, denim skirt, dark tights, red sneakers.`

MAESTRA:
`The teacher: a calm, kind Italian woman of about 45 with shoulder-length wavy dark-brown hair with a few grey strands, hazel eyes, light olive skin; dusty-blue knitted cardigan over a cream blouse, long dark-grey skirt, low brown shoes, a thin wedding ring on her left ring finger.`

## Divieti in ogni scena

Niente scritte leggibili, marchi, loghi o persone reali; niente ascensori in
uso durante un'evacuazione; nessun bambino che corre o resta solo; il terzo
basso del quadro resta calmo per i sottotitoli.
