#!/usr/bin/env python3
"""
Open Kit PC Genzano: pacchetti ZIP dei componenti riusabili del sito.

Ogni componente (lettura ad alta voce, pannello di accessibilità, glossario,
tabelle CAA, pagina rischio, feed CAP, «I miei contenuti», Modalità Aula,
«Crea la mia lezione», controllo dei fogli di stampa, rilievo 3D con le aree
di emergenza, Laboratorio delle comunicazioni) diventa uno ZIP in
static/open-kit/ con i file VERI del sito, le sole sezioni di CSS che servono,
un LEGGIMI con istruzioni, licenza e attribuzioni, un README.txt in inglese
(dal 07/12/2026) e il testo della EUPL 1.2.

Perché si genera al deploy (deploy.yml, prima della build) e non si committa:
un kit copiato a mano invecchia dal giorno dopo. Così ogni pacchetto è sempre
la versione in linea del componente. Gli ZIP sono riproducibili (data fissa
delle voci), quindi non cambiano finché non cambiano i file.

Licenze: codice dei componenti EUPL 1.2 (scelta dell'autore, 06/10/2026);
testi ed esempi di contenuto CC BY-NC-SA 4.0 come il resto del sito. I pittogrammi
ARASAAC (CC BY-NC-SA 4.0) e le librerie di terzi NON sono nei pacchetti: il
LEGGIMI dice dove prenderli.

Uso:
  python3 scripts/genera-open-kit.py            # scrive static/open-kit/*.zip e data/open_kit.json
L'indice data/open_kit.json (componenti e descrizioni, senza dimensioni) è
committato e la pagina /open-kit/ lo legge; la dimensione di ogni ZIP la legge
la pagina dal file, che esiste solo nella build del deploy.
  python3 scripts/genera-open-kit.py --elenco   # mostra i componenti e i file
Solo libreria standard.
"""
from __future__ import annotations

import json
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
T = "themes/flavour-pcgenzano"
CSS = ROOT / T / "static/css/custom.css"
OUT = ROOT / "static/open-kit"
LICENZA = ROOT / "scripts/open-kit/EUPL-1.2.txt"
DATA_FISSA = (2026, 10, 6, 0, 0, 0)
AUTORE = "Alessandro Cuollo — Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma"
SITO = "https://www.protezionecivilegenzano.it"

COMPONENTI = [
    {
        "id": "lettura-ad-alta-voce",
        "titolo": "Leggi ad alta voce",
        "desc": "Pulsante che legge la pagina con la voce del browser (Web Speech API), con tre velocità. Niente file audio, niente servizi esterni.",
        "file": [f"{T}/layouts/partials/leggi-ad-alta-voce.html"],
        "css": ["TTS — Pulsante \"Leggi ad alta voce\"", "TTS FALLBACK"],
        "uso": "Includi il partial dove vuoi il pulsante, passando il selettore del testo da leggere: "
               "{{ partial \"leggi-ad-alta-voce.html\" (dict \"selector\" \".article-body\") }}. "
               "Su un sito non Hugo copia il markup e lo script del partial in una pagina HTML.",
    },
    {
        "id": "pannello-accessibilita",
        "titolo": "Pannello «Strumenti di accessibilità»",
        "desc": "Pulsante fisso che apre le preferenze di lettura: dimensione del testo, carattere per dislessia, cinque contrasti, spaziatura, pausa animazioni. Le scelte restano nel browser.",
        "file": [f"{T}/layouts/partials/accessibility-toolbar.html", f"{T}/static/css/a11y-toolbar.css",
                 f"{T}/static/js/a11y-toolbar.js"],
        "css": [],
        "uso": "Includi il partial in fondo al <body>, il CSS nel <head> e lo script con defer. Per evitare il lampo "
               "di pagina non adattata, copia anche lo script breve nel <head> descritto nei commenti di "
               "a11y-toolbar.js. Il carattere per dislessia (OpenDyslexic, SIL OFL 1.1) va scaricato a parte.",
    },
    {
        "id": "glossario-inline",
        "titolo": "Glossario nel testo",
        "desc": "La prima volta che in una pagina compare una sigla (COC, NUE, IT-alert…) diventa un pulsante che apre la definizione, accessibile da tastiera.",
        "file": [f"{T}/layouts/partials/glossario-inline.html", "static/js/glossario-inline.js", "data/glossario.yaml"],
        "css": ["GLOSSARIO INLINE"],
        "uso": "Il partial legge data/glossario.yaml e passa le voci allo script. Le definizioni del file sono "
               "nostre (CC BY-NC-SA 4.0): puoi usarle per scopi non commerciali citando la fonte, o sostituirle con le tue.",
    },
    {
        "id": "tabelle-caa",
        "titolo": "Tabelle di comunicazione (CAA)",
        "desc": "Griglie di pittogrammi e parole da indicare per chi in emergenza non riesce a parlare, stampabili su A4.",
        "file": [f"{T}/layouts/shortcodes/caa-tabella.html", f"{T}/layouts/shortcodes/caa-voce.html"],
        "css": ["TABELLE DI COMUNICAZIONE CAA"],
        "uso": "{{< caa-tabella titolo=\"Ho bisogno di\" >}}{{< caa-voce src=\"/pittogrammi/arasaac/acqua.png\" "
               "parola=\"Acqua\" >}}{{< /caa-tabella >}}. I pittogrammi ARASAAC non sono inclusi: si scaricano "
               "da arasaac.org e hanno licenza CC BY-NC-SA 4.0 (uso non commerciale, attribuzione a Sergio Palao "
               "e al Governo di Aragona, stessa licenza per le opere derivate).",
    },
    {
        "id": "pagina-rischio",
        "titolo": "Modello di pagina rischio",
        "desc": "Struttura fissa delle pagine dei rischi (prima, durante, dopo, cosa non fare, chi chiamare) con i due riquadri finali.",
        "file": [f"{T}/layouts/shortcodes/cosa-non-fare.html", f"{T}/layouts/shortcodes/chi-chiamare.html"],
        "css": ["COSA NON FARE", "CHI CHIAMARE BOX"],
        "extra": {"modello-pagina-rischio.md": (
            "---\ntitle: \"Rischio …: cosa fare\"\ndescription: \"…\"\n---\n\n"
            "## Perché è rilevante sul nostro territorio\n\n…\n\n"
            "## Cosa fare PRIMA\n\n- …\n\n## Cosa fare DURANTE\n\n- …\n\n## Cosa fare DOPO\n\n- …\n\n"
            "{{< cosa-non-fare titolo=\"Cosa NON fare\" >}}\n- …\n{{< /cosa-non-fare >}}\n\n{{< chi-chiamare >}}\n")},
        "uso": "Copia il modello in content/ e scrivi i comportamenti prendendoli dalle indicazioni del "
               "Dipartimento della Protezione Civile. Il riquadro «Chi chiamare» contiene i numeri del Lazio "
               "(112 e 803 555): sostituisci la sala operativa con quella della tua regione.",
    },
    {
        "id": "feed-cap",
        "titolo": "Feed CAP 1.2 dell'allerta",
        "desc": "Il livello di allerta pubblicato come feed Common Alerting Protocol (standard OASIS), leggibile da app e aggregatori.",
        "file": [f"{T}/layouts/index.cap.xml", "data/allerta.json"],
        "css": [],
        "extra": {"hugo-config.toml": (
            "[outputFormats.CAP]\n  mediaType = \"application/xml\"\n  baseName = \"allerta-cap\"\n"
            "  isPlainText = true\n  notAlternative = true\n  rel = \"alternate\"\n\n"
            "[outputs]\n  home = [\"HTML\", \"RSS\", \"CAP\"]\n")},
        "uso": "Aggiungi le righe di hugo-config.toml alla tua configurazione e il template nel tema. "
               "data/allerta.json è un esempio della struttura: il livello deve venire dal bollettino ufficiale "
               "del Centro Funzionale della tua regione, mai inserito a stima.",
    },
    {
        "id": "i-miei-contenuti",
        "titolo": "I miei contenuti",
        "desc": "Il cittadino salva le pagine che gli servono e le ritrova in un elenco. Tutto resta nel suo browser: nessun account, nessun dato inviato.",
        "file": [f"{T}/static/js/miei-contenuti.js", "content/i-miei-contenuti/_index.md"],
        "css": ["I MIEI CONTENUTI"],
        "uso": "Lo script cerca un pulsante .btn-salva-pagina (con data-titolo) e l'elenco #miei-contenuti-elenco "
               "della pagina dedicata: il markup del pulsante è in partials/page-tools.html del nostro tema. "
               "Ricorda di citare il salvataggio nel browser nella tua informativa privacy.",
    },
    {
        "id": "modalita-aula",
        "titolo": "Modalità Aula",
        "desc": "La pagina diventa una sequenza di schermate a tutto schermo, testo grande e niente menu, da proiettare in classe.",
        "file": [f"{T}/layouts/partials/modalita-aula.html", f"{T}/static/js/modalita-aula.js"],
        "css": ["MODALITÀ AULA"],
        "uso": "{{ partial \"modalita-aula.html\" (dict \"page\" . \"selector\" \".article-body\") }}. Le schermate "
               "nascono dagli h2 del contenuto; i riquadri interattivi restano nella pagina.",
    },
    {
        "id": "crea-la-mia-lezione",
        "titolo": "Crea la mia lezione",
        "desc": "Il docente sceglie classe, minuti e argomento e il sito compone una lezione in fasi con i materiali già pubblicati.",
        "file": ["scripts/genera-materiali-lezione.py", f"{T}/layouts/shortcodes/crea-lezione.html",
                 f"{T}/static/js/crea-lezione.js"],
        "css": ["CREA LA MIA LEZIONE"],
        "uso": "Il generatore legge l'indice delle schede, delle storie, dei giochi e degli esperimenti del nostro "
               "sito: va adattato alla struttura dei tuoi materiali (funzioni schede(), storie(), giochi(), "
               "esperimenti()). Il resto funziona così com'è.",
    },
    {
        "id": "controllo-fogli-stampa",
        "titolo": "Controllo dei fogli di stampa e delle pagine",
        "desc": "Stampa davvero le pagine con Chromium, con più serie di caratteri, e blocca fogli bianchi, fogli quasi vuoti ed errori JavaScript; controlla titolo, h1 e testo alternativo di tutte le pagine.",
        "file": ["scripts/check-fogli-stampa.py", "scripts/check-qualita-pagine.py",
                 ".github/workflows/controllo-fogli-stampa.yml",
                 "scripts/fogli-stampa/caratteri/LEGGIMI.md",
                 "scripts/fogli-stampa/caratteri/liberation.conf",
                 "scripts/fogli-stampa/caratteri/windows-mac.conf",
                 "scripts/fogli-stampa/caratteri/adventor.conf",
                 "scripts/fogli-stampa/caratteri/dejavu.conf"],
        "css": [],
        "uso": "Dopo la build: python3 scripts/check-qualita-pagine.py public e python3 scripts/check-fogli-stampa.py "
               "--public public (servono playwright con Chromium, pymupdf e i pacchetti di caratteri elencati in "
               "scripts/fogli-stampa/caratteri/LEGGIMI.md). Le cartelle delle pagine stampabili sono nella "
               "funzione stampabili(), le pile di caratteri dei fogli di stile in PILE e ATTESI: adattale alle tue. "
               "Le pagine che ne raccolgono altre (i nostri pacchetti «Stampa tutto», in PACCHETTI) si stampano "
               "una sezione per volta; se non ne hai, il controllo le salta.",
        "en_titolo": "Print sheet and page quality check",
        "en_desc": "Really prints the pages with Chromium, with several font sets, and blocks blank or almost empty sheets and JavaScript errors; checks title, h1 and alternative text on every page.",
        "non_inclusi": "Il carattere Gelasio (SIL Open Font License 1.1), che la serie windows-mac usa al posto "
                       "di Georgia: si scarica da https://github.com/google/fonts, cartella ofl/gelasio, e va in "
                       "scripts/fogli-stampa/caratteri/gelasio/ (versione, fonte e impronte sha256 in "
                       "scripts/fogli-stampa/caratteri/LEGGIMI.md, che è nel pacchetto).",
    },
    {
        "id": "rilievo-3d-aree-emergenza",
        "titolo": "Rilievo 3D con le aree di emergenza",
        "en_titolo": "3D terrain with emergency areas",
        "desc": "Il territorio del Comune in tre dimensioni, dal modello Copernicus GLO-30, con le aree di attesa, ammassamento e ricovero del Piano; si gira con il dito o con i pulsanti, e c'è sempre la versione testuale con la tabella delle aree.",
        "en_desc": "The municipal territory in 3D from the Copernicus GLO-30 elevation model, with the assembly, staging and shelter areas of the emergency plan; it can be turned by touch or with buttons, and a text version with the table of areas is always available.",
        "file": ["scripts/genera-genzano-3d.py", f"{T}/layouts/shortcodes/genzano-3d.html",
                 f"{T}/static/js/genzano-3d.js", f"{T}/static/css/genzano-3d.css",
                 "content/cartografia/genzano-in-3d.md"],
        "css": [],
        "uso": "Prepara data/aree_emergenza.yaml con le aree del tuo Piano comunale (id, tipo AA/AS/AR, nome, "
               "indirizzo, lat, lon: struttura in genzano-3d.html), cambia in genera-genzano-3d.py il riquadro "
               "attorno al tuo Comune (OVEST, SUD, EST, NORD e il numero di celle NX, NY) e la tessera Copernicus "
               "nella costante URL: ogni tessera copre un grado di latitudine e uno di longitudine e il nome porta "
               "l'angolo in basso a sinistra (N41_00_E012_00 vale da 41° a 42° N e da 12° a 13° E; un riquadro a "
               "cavallo di due tessere va letto da entrambe). Il generatore riconosce il Lago di Nemi dalla "
               "costante LAGO e si ferma se non lo trova: se nel tuo riquadro c'è un lago, metti lì un suo punto; "
               "se non c'è, togli il controllo e scrivi una maschera del lago tutta a zero. Poi pip install rasterio pyyaml e python3 scripts/genera-genzano-3d.py: "
               "scrive la griglia delle quote e le quote delle aree. Nella pagina: {{< genzano-3d >}}. La nota di "
               "licenza Copernicus la scrive lo shortcode e va lasciata. Le aree vengono solo dal Piano ufficiale.",
        "non_inclusi": "three.js r160 (licenza MIT): three.module.min.js e OrbitControls.js dal pacchetto npm "
                       "three@0.160.0, da mettere in static/vendor/three/ (nell'OrbitControls l'import «from 'three'» "
                       "diventa «from './three.module.min.js'»). I dati Copernicus GLO-30 si leggono dall'archivio "
                       "pubblico con lo script, non sono nel pacchetto.",
    },
    {
        "id": "laboratorio-comunicazioni",
        "titolo": "Laboratorio delle comunicazioni di emergenza",
        "en_titolo": "Emergency communications lab",
        "desc": "Tre modelli didattici da usare in classe: fin dove arriva la radio secondo l'altezza delle antenne, una rete radio con le stazioni che si spengono, l'alfabeto fonetico internazionale. Senza JavaScript restano le tabelle già calcolate.",
        "en_desc": "Three teaching models for the classroom: how far a radio reaches depending on antenna height, a radio network with stations going off air, the international phonetic alphabet. Without JavaScript, precomputed tables remain.",
        "file": [f"{T}/layouts/shortcodes/laboratorio-radio.html", f"{T}/static/js/laboratorio-radio.js",
                 f"{T}/static/css/laboratorio-radio.css", f"{T}/static/css/laboratorio-fenomeni.css",
                 "content/formazione/laboratorio-delle-comunicazioni.md"],
        "css": [],
        "uso": "{{< laboratorio-radio modello=\"orizzonte\" >}}, poi modello=\"rete\" e modello=\"alfabeto\". "
               "Formule e fonti (ITU-R P.834 e P.617) sono nel commento dello shortcode e nella pagina d'esempio. "
               "La rete è uno schema di fantasia: non pubblicare mai le frequenze o lo schema reale della tua rete.",
    },
]


# Titoli e descrizioni in inglese, per il README.txt dei pacchetti e la sezione
# «In English» della pagina (Open Kit internazionale, 07/12/2026). Le istruzioni
# dettagliate restano in italiano nel LEGGIMI.txt.
EN = {
    "lettura-ad-alta-voce": ("Read aloud",
        "A button that reads the page with the browser's own voice (Web Speech API), at three speeds. No audio files, no external services."),
    "pannello-accessibilita": ("Accessibility tools panel",
        "A fixed button that opens reading preferences: text size, dyslexia-friendly font, five contrast modes, spacing, pause animations. Choices stay in the browser."),
    "glossario-inline": ("Inline glossary",
        "The first time an acronym appears on a page it becomes a button that opens its definition, keyboard accessible."),
    "tabelle-caa": ("Communication boards (AAC)",
        "Grids of pictograms and words to point at, for people who cannot speak during an emergency; printable on A4."),
    "pagina-rischio": ("Risk page template",
        "Fixed structure for risk pages (before, during, after, what not to do, who to call) with the two closing boxes."),
    "feed-cap": ("CAP 1.2 alert feed",
        "The alert level published as a Common Alerting Protocol feed (OASIS standard), readable by apps and aggregators."),
    "i-miei-contenuti": ("My saved pages",
        "Citizens save the pages they need and find them in a list. Everything stays in their browser: no account, no data sent."),
    "modalita-aula": ("Classroom mode",
        "The page becomes a sequence of full-screen slides with large text and no menus, to project in class."),
    "crea-la-mia-lezione": ("Build my lesson",
        "Teachers choose class, minutes and topic, and the site assembles a lesson in phases with materials already published."),
}


def sezione_css(titolo: str) -> str:
    """Una sezione di custom.css: dal commento-banner che contiene il titolo al successivo."""
    righe = CSS.read_text(encoding="utf-8").splitlines()
    banner = re.compile(r"^/\* ?(=|─|═|\*)")
    for i, r in enumerate(righe):
        if titolo in r:
            inizio = i
            while inizio > 0 and not banner.match(righe[inizio]):
                inizio -= 1
            fine = i + 1
            while fine < len(righe) and not banner.match(righe[fine]):
                fine += 1
            return "\n".join(righe[inizio:fine]).rstrip() + "\n"
    raise SystemExit(f"Sezione CSS non trovata in custom.css: {titolo!r}")


def leggimi(c: dict, nomi: list[str]) -> str:
    return (
        f"{c['titolo']} — Open Kit PC Genzano\n{'=' * (len(c['titolo']) + 26)}\n\n"
        f"{c['desc']}\n\n"
        f"Come si usa\n-----------\n{c['uso']}\n\n"
        f"File del pacchetto\n------------------\n" + "".join(f"- {n}\n" for n in nomi) +
        f"\nI percorsi riproducono quelli del nostro sito (Hugo, tema Bootstrap Italia).\n"
        f"Il componente in funzione: {SITO}/ — pagina dell'Open Kit: {SITO}/open-kit/\n\n"
        f"Licenza\n-------\n"
        f"Codice: EUPL 1.2 (European Union Public Licence), testo in LICENZA-EUPL-1.2.txt.\n"
        f"Il testo ufficiale in italiano è nella Decisione di esecuzione (UE) 2017/863:\n"
        f"https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32017D0863\n"
        f"Testi ed esempi di contenuto: CC BY-NC-SA 4.0 (uso non commerciale, attribuzione, stessa licenza).\n"
        f"Autore: {AUTORE}.\n"
        f"Riusando il componente, cita: «Open Kit PC Genzano — {SITO}/open-kit/».\n\n"
        f"Non inclusi\n-----------\n"
        f"Bootstrap Italia (BSD-3-Clause), Bootstrap Icons (MIT), i pittogrammi ARASAAC (CC BY-NC-SA 4.0)\n"
        f"e le altre librerie di terzi si scaricano dalle loro fonti, con le loro licenze.\n"
        + (f"{c['non_inclusi']}\n" if c.get("non_inclusi") else "")
    )


def en_testi(c: dict) -> tuple[str, str]:
    if "en_titolo" in c:
        return c["en_titolo"], c["en_desc"]
    if c["id"] not in EN:
        raise SystemExit(f"Manca il titolo inglese del componente {c['id']} (EN o en_titolo/en_desc)")
    return EN[c["id"]]


def readme_en(c: dict, nomi: list[str]) -> str:
    titolo, desc = en_testi(c)
    return (
        f"{titolo} — Open Kit PC Genzano\n{'=' * (len(titolo) + 26)}\n\n"
        f"{desc}\n\n"
        f"Installation steps are in LEGGIMI.txt (Italian). The files keep the paths of our site\n"
        f"(Hugo with the Bootstrap Italia theme); comments in the code are in Italian.\n\n"
        f"Files\n-----\n" + "".join(f"- {n}\n" for n in nomi) +
        f"\nBefore publishing, replace emergency numbers, alert levels and safety instructions\n"
        f"with those of your own civil protection authorities: the component contains data\n"
        f"for Lazio (Italy) and Genzano di Roma.\n\n"
        f"Licence\n-------\n"
        f"Code: EUPL 1.2 (European Union Public Licence), text in LICENZA-EUPL-1.2.txt; the EUPL\n"
        f"is valid in all official EU languages:\n"
        f"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32017D0863\n"
        f"Texts and content examples: CC BY-NC-SA 4.0 (non-commercial, attribution, share alike).\n"
        f"Author: Alessandro Cuollo — Municipal Civil Protection Volunteer Group of Genzano di Roma.\n"
        f"When reusing, credit: \"Open Kit PC Genzano — {SITO}/open-kit/\".\n\n"
        f"Third-party libraries (Bootstrap Italia, Bootstrap Icons, ARASAAC pictograms, three.js\n"
        f"where used) are not included: download them from their sources, under their licences.\n"
    )


def main() -> int:
    if "--elenco" in sys.argv:
        for c in COMPONENTI:
            print(c["id"], "→", ", ".join(c["file"]), "| css:", ", ".join(c["css"]) or "—")
        return 0
    OUT.mkdir(parents=True, exist_ok=True)
    indice = []
    licenza = LICENZA.read_text(encoding="utf-8")
    for c in COMPONENTI:
        voci: dict[str, str | bytes] = {}
        for f in c["file"]:
            p = ROOT / f
            if not p.exists():
                print(f"File mancante per {c['id']}: {f}", file=sys.stderr)
                return 1
            voci[f] = p.read_bytes()
        if c["css"]:
            voci[f"{c['id']}.css"] = "".join(sezione_css(t) + "\n" for t in c["css"])
        for nome, testo in c.get("extra", {}).items():
            voci[nome] = testo
        voci["LICENZA-EUPL-1.2.txt"] = licenza
        nomi = sorted(set(voci) | {"LEGGIMI.txt", "README.txt"})
        voci["LEGGIMI.txt"] = leggimi(c, nomi)
        voci["README.txt"] = readme_en(c, nomi)
        zip_path = OUT / f"{c['id']}.zip"
        with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
            for nome in sorted(voci):
                info = zipfile.ZipInfo(f"{c['id']}/{nome}", DATA_FISSA)
                info.compress_type = zipfile.ZIP_DEFLATED
                dato = voci[nome]
                z.writestr(info, dato if isinstance(dato, bytes) else dato.encode("utf-8"))
        en_titolo, en_desc = en_testi(c)
        indice.append({"id": c["id"], "titolo": c["titolo"], "desc": c["desc"],
                       "en_titolo": en_titolo, "en_desc": en_desc,
                       "zip": f"/open-kit/{c['id']}.zip", "file": len(voci)})
    (ROOT / "data/open_kit.json").write_text(json.dumps(indice, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"Open Kit: {len(indice)} pacchetti in static/open-kit/ "
          f"({sum((OUT / (i['id'] + '.zip')).stat().st_size for i in indice) // 1024} KB in tutto)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
