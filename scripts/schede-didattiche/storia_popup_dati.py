#!/usr/bin/env python3
"""«Flavio e lo zaino rosso» — la storia del libro pop-up, capitolo per capitolo.

Flavio è il protagonista di tutte le storie del sito (scelta editoriale del
06/10/2026); i suoi amici sono Silvia, Maria, Elio, Pasquale e Lina. Qui
compaiono Flavio, l'amica Silvia (a scuola, al campo, nella passeggiata ai
Castelli) e Anna, la volontaria col nome sul taschino, già presente nelle
fiabe di /formazione/storie-e-racconti/. In casa Flavio è con la sua
famiglia: mamma, papà, nonna e nonno.

Nessuno sbaglia sempre: a volte Flavio è tentato e si ferma da solo, a volte
lo ferma un adulto, una volta è Silvia a sporgersi troppo. Nel capitolo del
112 il decisivo è lui.

Le regole in fondo a ogni capitolo NON sono scritte qui: vengono prese, parola
per parola, da `libro_popup_dati.py`, dove sono già state verificate contro le
pagine del sito e le fonti istituzionali. `regole` indica la tavola e gli
indici delle frasi da mostrare. Se una regola cambia là, cambia anche qui.

Registro: lettura ad alta voce, dai 4 anni. Frasi corte, un ritornello che
insegna a fermarsi prima di agire — «Respiro. Guardo. So cosa fare.» — mai
un «non avere paura»: la paura non si vieta, si attraversa.
"""

TITOLO = "Flavio e lo zaino rosso"
SOTTOTITOLO = "Un anno di piccole emergenze, dodici pop-up da alzare"
RITORNELLO = "Respiro. Guardo. So cosa fare."

CAPITOLI = [
    {
        "id": "cap1", "titolo": "Lo zaino rosso", "stagione": "settembre",
        "icona": ("alf-z-zaino.png", "Icona: zaino"),
        "testo": [
            "Un mattino, a scuola, arrivò Anna. Aveva la divisa ad alta visibilità dei "
            "volontari della Protezione Civile e, sul taschino, il suo nome.",
            "«Noi ci prepariamo prima», disse ai bambini. «Così, quando succede qualcosa, "
            "sappiamo già cosa fare.»",
            "Poi aprì uno zaino rosso: una bottiglia d'acqua, una torcia, una radio, una "
            "coperta, un foglio con i numeri importanti.",
            "«Si tiene vicino alla porta», disse Anna. «E si controlla ogni sei mesi, "
            "perché l'acqua scade e le pile si scaricano.»",
            "Flavio e la sua amica Silvia si guardarono. Le cose da fare, loro le "
            "volevano sapere tutte.",
        ],
        "regole": [("tav1", [0]), ("tav12", [2])],
        "scena": "zaino",
    },
    {
        "id": "cap2", "titolo": "La terra trema", "stagione": "ottobre",
        "icona": ("alf-t-terremoto.png", "Icona: bambino accovacciato sotto un tavolo"),
        "testo": [
            "Una sera Flavio costruiva una torre sul tappeto. All'improvviso la torre "
            "tremò. Poi tremarono i bicchieri, la lampada, la casa intera.",
            "Flavio scattò verso la porta. «No!», disse la mamma. «Le cose cadono proprio "
            "lì davanti. Sotto il tavolo!»",
            "Respirò. Guardò. Sapeva cosa fare.",
            "Andò sotto il tavolo grande della cucina e si coprì la testa con le "
            "braccia, mentre la mamma lo teneva vicino.",
            "Quando tutto fu fermo, uscirono con calma dalle scale, senza ascensore, fino "
            "allo spazio aperto davanti a casa.",
        ],
        "regole": [("tav2", [0, 1, 3])],
        "scena": "tavolo",
    },
    {
        "id": "cap3", "titolo": "La campanella strana", "stagione": "novembre",
        "icona": ("pop-sirena.png", "Icona: sirena di allarme"),
        "testo": [
            "A scuola, un giorno, suonò una campanella diversa: lunga, che non finiva mai. "
            "Era la prova di evacuazione.",
            "Flavio, che quel mese era chiudi-fila, controllò che nessuno restasse "
            "indietro. Silvia lasciò lo zaino sotto il banco: lo zaino resta, tu vai.",
            "Camminarono senza correre e senza parlare, per sentire la maestra.",
            "Al punto di raccolta, nel cortile, la maestra chiamò i nomi uno per uno. "
            "«Silvia?» «Presente!» «Flavio?» «Presente!»",
            "Nessuno tornò indietro a prendere niente.",
        ],
        "regole": [("tav11", [0, 2, 3, 4])],
        "scena": "scuola",
    },
    {
        "id": "cap4", "titolo": "Il cielo brontola", "stagione": "giugno",
        "icona": ("dis-temporale.png", "Icona: nuvola con fulmine"),
        "testo": [
            "Al campo, il cielo diventò grigio e cominciò a brontolare. Flavio era sotto "
            "un grande albero, solo in mezzo al prato, a ripararsi dalle prime gocce.",
            "«Via da lì!», chiamò il papà.",
            "Con i fulmini, un albero da solo non è un riparo, e nemmeno una tettoia "
            "leggera. Il posto sicuro è dentro: una casa, oppure la macchina con i "
            "finestrini chiusi.",
            "Flavio corse alla macchina, dove la sua amica Silvia era già seduta, e "
            "tirò su il finestrino.",
            "Fuori il temporale fece tutto il suo spettacolo, e loro lo guardarono da "
            "dentro.",
        ],
        "regole": [("tav4", [0, 1, 2])],
        "scena": "temporale",
    },
    {
        "id": "cap5", "titolo": "Il vento porta via le cose", "stagione": "novembre",
        "icona": ("oca-albero.png", "Icona: un albero"),
        "testo": [
            "Un pomeriggio il vento si alzò fortissimo. Sul balcone un vaso cadde. Un "
            "cartellone volò via dalla strada come un aquilone.",
            "«Andiamo a far volare il nostro!», disse Flavio. «Non oggi», disse la nonna. "
            "«Il pericolo non è il vento: è quello che il vento fa volare.»",
            "Restarono in casa, lontani dalle finestre, con porte e finestre chiuse.",
            "Il giorno dopo, a vento finito, Flavio vide in strada un filo elettrico caduto a terra. Non lo toccò: lo "
            "disse alla nonna, e la nonna chiamò il 112.",
        ],
        "regole": [("tav5", [0, 3, 4])],
        "scena": "vento",
    },
    {
        "id": "cap6", "titolo": "Troppa acqua", "stagione": "dicembre",
        "icona": ("oca-pioggia.png", "Icona: nuvola con pioggia"),
        "testo": [
            "Piovve per due giorni. Il fosso dietro casa diventò un fiume marrone. "
            "L'acqua entrò nel garage e salì sulle scale della cantina.",
            "«Il mio libro è in garage!», disse Flavio. «Si sale, non si scende», disse "
            "il papà. «Il libro lo prendiamo dopo.»",
            "Salirono al piano di sopra con la nonna, senza scendere a prendere niente.",
            "Dalla finestra Flavio vide la strada allagata. Non si attraversa, né a piedi "
            "né in macchina: non si vede quanto è profonda.",
            "Aspettarono in alto, finché l'acqua non se ne andò.",
        ],
        "regole": [("tav3", [0, 1, 2])],
        "scena": "alluvione",
    },
    {
        "id": "cap7", "titolo": "Fumo sulla collina", "stagione": "agosto",
        "icona": ("alf-i-incendio.png", "Icona: fiamme"),
        "testo": [
            "In agosto, dalla collina dietro il paese, salì una colonna di fumo. Un "
            "incendio nel bosco.",
            "Il papà chiamò subito il 112.",
            "«Da che parte va il fumo?», chiese il papà. «Verso il lago. Noi andiamo "
            "dall'altra parte», disse Flavio, che il nonno gliel'aveva insegnato.",
            "Nel bosco non ci si avvicina e non si prova a spegnere: si va via, dalla parte "
            "opposta al fumo, senza fermarsi nelle strade dove passa.",
            "Arrivati a casa chiusero porte, finestre e persiane, e aspettarono i vigili "
            "del fuoco.",
        ],
        "regole": [("tav6", [0, 1, 2])],
        "scena": "incendio",
    },
    {
        "id": "cap8", "titolo": "Fumo in cucina", "stagione": "gennaio",
        "icona": ("pop-strisciare.png", "Icona: bambino che avanza basso, vicino al pavimento"),
        "testo": [
            "Una domenica una padella dimenticata riempì il corridoio di fumo grigio. Il "
            "papà spense il fornello, ma il fumo era tanto e stava in alto, vicino al "
            "soffitto.",
            "«Giù, a carponi!»",
            "Flavio si mise a quattro zampe, accanto al papà. La strada verso l'uscita "
            "era libera. Arrivò alla porta di casa e toccò la maniglia: era fredda, si poteva aprire.",
            "Uscirono per le scale, senza ascensore, fino in strada. Da fuori il papà "
            "chiamò il 112.",
            "Una volta fuori non si rientra: si aspetta che qualcuno dica che si può.",
        ],
        "regole": [("tav7", [0, 2, 4])],
        "scena": "fumo",
    },
    {
        "id": "cap9", "titolo": "La buca nel prato", "stagione": "aprile",
        "icona": ("alf-a-allerta.png", "Icona: triangolo di pericolo"),
        "testo": [
            "Una passeggiata ai Castelli, in primavera. In mezzo al prato c'era una buca "
            "profonda, con le pareti di terra. Silvia si sporse a guardare.",
            "«Ferma», disse Anna, che era con loro. «Ai Castelli Romani, sotto terra, c'è "
            "un gas che ogni tanto esce dal suolo. Non ha odore ed è pesante: si ferma nei "
            "posti bassi e chiusi, e chi entra non se ne accorge.»",
            "Nelle buche, nei pozzi e nelle cantine che non si conoscono non si entra.",
            "«E se qualcuno è dentro e non risponde?», chiese Flavio. «Non si entra a "
            "prenderlo. Si chiama un adulto e il 112, e si aspettano i vigili del fuoco.»",
        ],
        "regole": [("tav10", [0, 1, 2])],
        "scena": "buca",
    },
    {
        "id": "cap10", "titolo": "Via la luce", "stagione": "febbraio",
        "icona": ("oca-torcia.png", "Icona: torcia elettrica"),
        "testo": [
            "Una sera d'inverno la luce se ne andò. Tutto buio.",
            "La nonna prese la torcia dallo zaino rosso — non le candele, che possono dare "
            "fuoco alle cose.",
            "Lasciarono accesa una sola lampada, per accorgersi quando la corrente "
            "tornava. Il frigorifero restò chiuso: il cibo si conserva per ore.",
            "Flavio voleva scendere a vedere se il palazzo era tutto al buio. «Con le "
            "scale», disse la nonna, «non con l'ascensore.»",
            "La luce tornò dopo un'ora, e la lampada si accese da sola.",
        ],
        "regole": [("tav9", [0, 1, 2])],
        "scena": "blackout",
    },
    {
        "id": "cap11", "titolo": "Il giorno più caldo", "stagione": "luglio",
        "icona": ("dis-sole.png", "Icona: sole"),
        "testo": [
            "Il giorno più caldo dell'anno, alle due del pomeriggio, la nonna si sedette "
            "di colpo. Aveva il viso rosso e parlava piano.",
            "Flavio respirò. Guardò. Sapeva cosa fare.",
            "Prese il telefono e fece il 112. «Sono Flavio. Sono a Genzano.» Disse la "
            "via, il numero di casa e il nome del negozio all'angolo. «Mia nonna sta "
            "male: è rossa e parla piano. Siamo in due.»",
            "Rispose a tutte le domande e non chiuse finché non glielo dissero. La voce "
            "al telefono gli disse di rinfrescare la nonna subito, senza aspettare "
            "l'ambulanza.",
            "Flavio tirò giù la tapparella, bagnò due asciugamani con acqua fresca, li "
            "mise sulle braccia e sulle gambe della nonna e le fece aria con un giornale. "
            "Niente bicchiere: se una persona non è ben sveglia, bere è pericoloso.",
        ],
        "regole": [("tav13", [0, 2, 3])],
        "scena": "telefono",
    },
    {
        "id": "cap12", "titolo": "Il diploma", "stagione": "settembre, un anno dopo",
        "icona": ("alf-p-protezione-civile.png", "Icona: volontari di protezione civile con il furgone"),
        "testo": [
            "L'ambulanza arrivò poco dopo. La nonna tornò a casa la sera stessa, con "
            "una gran voglia di gelato.",
            "Il giorno dopo Anna venne a trovarlo. «Hai detto dove eri, che cosa era "
            "successo, chi stava male, e non hai chiuso», disse a Flavio. «Poi hai "
            "fatto ombra, hai rinfrescato la nonna con gli asciugamani bagnati e con "
            "l'aria, come ti dicevano al telefono. Al resto hanno pensato i soccorritori.»",
            "Gli diede un foglio con il bordo blu: il diploma di piccola protezione "
            "civile.",
            "Flavio lo attaccò sopra il letto, accanto allo zaino rosso.",
            "Prima respiro. Poi guardo. Poi so cosa fare. E in emergenza si chiama il 112.",
        ],
        "regole": [("tav13", [4]), ("tav1", [0])],
        "scena": "diploma",
    },
]
