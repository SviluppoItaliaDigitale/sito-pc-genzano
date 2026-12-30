#!/usr/bin/env python3
"""Prove di genera-open-data-interventi.py e aggiorna-open-data-delta.py.

Costruisce al volo export finti (nomi, targhe e fatti inventati) in una cartella
temporanea e lancia davvero i due script lì dentro: i dati del sito non si
toccano. Controlla che contino solo i rapporti approvati, che un'approvazione
tardiva entri una volta sola e che ogni caso dubbio fermi tutto senza scrivere.

Uso:  python3 scripts/test-open-data-interventi.py
"""
import datetime
import hashlib
import importlib
import json
import os
import random
import shutil
import subprocess
import sys
import tempfile

import openpyxl

QUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, QUI)
gen = importlib.import_module("genera-open-data-interventi")
GIORNI = "lunedì martedì mercoledì giovedì venerdì sabato domenica".split()
HDR = ["Numero", "Stato", "Data inizio", "Ora inizio", "Data fine", "Durata", "Km iniziali",
       "Km finali", "Motivo", "Tipologia evento", "Utenti", "Veicoli", "Richiedente"]
SI, ATTESA, BOZZA = "Approvato", "Attesa approvazione", "Bozza"
A, B, C, D = "Prova Alfa", "Prova Beta", "Prova Gamma", "Prova Delta"
PICKUP, CISTERNA = "M04 Evo [Pickup] (ZZ000ZZ)", "AB02 Actros [Autobotte] (ZZ111ZZ)"
esiti = []


def rapporto(n, giorno, stato=SI, chi=(A, B), ore="2 ore", km=("100", "110"), tipo="Antincendio",
             mezzi=PICKUP, ora="10:00"):
    d = datetime.date.fromisoformat(giorno)
    data = f"{GIORNI[d.weekday()]} {d.day} {gen.MESI_NOME[d.month]} {d.year}"
    return [n, stato, data, ora, data, ore, *km, "Motivo inventato", tipo, " | ".join(chi), mezzi,
            "Richiedente Inventato"]


def export(righe, membri=None, senza=None, ritocca=0):
    """Scrive un export finto. Il foglio dei membri conta TUTTI i rapporti, come
    nel gestionale; `ritocca` lo falsa di tot presenze."""
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Rapporti di intervento"
    tieni = [i for i, h in enumerate(HDR) if h != senza]
    for r in [HDR] + righe:
        ws.append([r[i] for i in tieni])
    conti = {A: 0, B: 0, C: 0, D: 0}
    for r in (righe if membri is None else membri):
        for p in r[10].split(" | "):
            if p:
                conti[p] += 1
    conti[A] += ritocca
    ws2 = wb.create_sheet("Interventi membri")
    ws2.append(["Membro", "Interventi"])
    for k, v in conti.items():
        ws2.append([k, v])
    wb.save("export.xlsx")


OGGI = ["2026-12-31"]           # il giorno finto in cui girano gli script


def lancia(script, *args):
    p = subprocess.run([sys.executable, os.path.join(QUI, script), "export.xlsx", *args],
                       capture_output=True, text=True,
                       env={**os.environ, "OPEN_DATA_OGGI": OGGI[0]})
    return p.returncode, p.stdout + p.stderr


def genera(*a):
    return lancia("genera-open-data-interventi.py", *a)


def delta(*a):
    return lancia("aggiorna-open-data-delta.py", *a)


def leggi(nome, anno=2026):
    with open(f"static/open-data/{nome}-{anno}.json", encoding="utf-8") as fp:
        return json.load(fp)


def grafici(anno=2026):
    with open(gen.dati_grafici(anno), encoding="utf-8") as fp:
        return json.load(fp)


def stato(anno=2026):
    """Tutti i valori pubblicati che contano, in un dizionario."""
    s, v = leggi("statistiche-interventi", anno), leggi("statistiche-volontari", anno)["dati"]
    with open(gen.REGISTRO, encoding="utf-8") as fp:
        reg = json.load(fp)["conteggiati"]
    return {"n": s["dati"]["Interventi registrati"], "ore": s["dati"]["Ore di intervento totali"],
            "km": s["dati"]["Chilometri percorsi totali"],
            "mezzi": s["dati"]["Automezzi impiegati (distinti)"],
            "attivi": v["Volontari con almeno un intervento"],
            "presenze": v["Presenze dei volontari agli interventi"],
            "tip": {x["tipologia"]: x["numero_interventi"] for x in leggi("interventi-per-tipologia", anno)["dati"]},
            "dal": s["periodo"]["dal"], "al": s["periodo"]["al"], "ultimo": s["periodo"]["ultimo_numero"], "reg": reg}


def impronta():
    h = hashlib.sha256()
    for base in ("data", "static"):
        for cart, _, ff in sorted(os.walk(base)):
            for f in sorted(ff):
                h.update(f.encode() + open(os.path.join(cart, f), "rb").read())
    return h.hexdigest()


def prova(nome, cond, dettaglio=""):
    esiti.append(bool(cond))
    print(("OK   " if cond else "ERRORE ") + nome + ("" if cond else f"\n{dettaglio}"))


def atteso(anno=2026, **k):
    s = stato(anno)
    diff = {c: (s[c], v) for c, v in k.items() if s[c] != v}
    if diff:
        print(f"  trovato/atteso: {diff}")
    return not diff


def rifiuta(nome, parole, funzione=genera, *a):
    """Lo script deve fermarsi, dire perché e non toccare nessun file."""
    prima = impronta()
    rc, out = funzione(*a)
    prova(nome, rc != 0 and parole in out and impronta() == prima, out)


BASE = [rapporto("1/2026", "2026-04-04"),
        rapporto("2/2026", "2026-05-10", chi=(A, C), mezzi=PICKUP + " " + CISTERNA,
                 km=("110 500", "120 505")),
        rapporto("3/2026", "2026-06-01", chi=(B,), tipo="Allagamento", mezzi="", km=("", ""))]


def prove():
    # export cumulativo misto: conta solo l'approvato, presenze comprese
    attesa4 = rapporto("4/2026", "2026-06-02", ATTESA, chi=(A, D), tipo="Ricerca persona", mezzi=CISTERNA)
    export(BASE + [attesa4, rapporto("5/2026", "2026-06-03", BOZZA, chi=(D,))])
    rc, out = genera()
    base = dict(n=3, ore=6.0, km=25, mezzi=2, attivi=3, presenze=5, tip={"Antincendio": 2, "Allagamento": 1},
                al="2026-06-01", ultimo="3/2026", reg={"2026": "1-3"})
    prova("misto: attesa e bozza fuori da tutti i conteggi", rc == 0 and atteso(**base), out)
    prova("l'esito dice quanti e quali rapporti ha escluso",
          "esclusi perché non approvati: 2" in out and "4/2026" in out and "5/2026" in out, out)
    export([r[:1] + ["  APPROVATO "] + r[2:] for r in BASE])
    prova("stato scritto con maiuscole e spazi diversi", genera()[0] == 0 and atteso(**base))
    g = grafici()
    prova("grafici sulle stesse righe", sum(x["n"] for x in g["giorni"]) == 3
          and g["serie"]["mesi"]["misure"][2]["valori"] == [4, 4, 2], str(g["serie"]["mesi"]))

    # privacy: niente nomi, targhe o richiedenti nei file e nell'esito
    testo = out + "".join(open(os.path.join(c, f), encoding="utf-8").read()
                          for b in ("data", "static") for c, _, ff in os.walk(b) for f in ff)
    prova("privacy: nessun nome, targa o richiedente",
          not [x for x in (A, B, C, D, "prova alfa", "ZZ000ZZ", "ZZ111ZZ", "Inventato") if x in testo], testo[:500])

    # casi che fermano tutto
    export(BASE, senza="Stato")
    rifiuta("colonna Stato mancante", "Colonne mancanti nell'export: Stato")
    rifiuta("colonna Stato mancante, delta", "Colonne mancanti nell'export: Stato", delta)
    export(BASE + [rapporto("4/2026", "2026-06-02", "Respinto")])
    rifiuta("stato mai visto", "«respinto» in 4/2026")
    export(BASE + [rapporto("4/2026", "2026-06-02", None)])
    rifiuta("stato vuoto", "«(vuoto)» in 4/2026")
    export(BASE, ritocca=1)
    rifiuta("foglio membri diverso senza righe escluse", "non torna")
    export(BASE + [attesa4], ritocca=1)
    rifiuta("foglio membri diverso, non spiegato dalle escluse", "non torna")
    export(BASE + [rapporto("3/2026", "2026-06-01", chi=(B,), ore="9 ore")])
    rifiuta("stesso numero con dati diversi", "dati diversi: 3/2026")
    export(BASE[1:])
    rifiuta("export filtrato o vecchio passato al generatore", "già conteggiati nel 2026 (1/2026)")
    export([rapporto("4/2026", "2026-06-02", ATTESA)])
    rifiuta("nessun rapporto approvato", "Nessun rapporto approvato")
    export(BASE + [rapporto("boh", "2026-06-02")])
    rifiuta("numero illeggibile", "non leggibile: boh")

    # foglio membri che conta già solo gli approvati; riga ripetuta identica
    export(BASE + [attesa4], membri=BASE)
    prova("foglio membri dei soli approvati", genera()[0] == 0 and atteso(**base))
    export(BASE + [BASE[2]], membri=BASE)
    rc, out = genera()
    prova("riga ripetuta identica contata una volta", rc == 0 and atteso(**base) and "ripetute" in out, out)

    # rapporto annullato: solo con conferma esplicita
    export([BASE[0], BASE[2]])
    rifiuta("rapporto sparito senza conferma", "2/2026")
    rc, out = genera("--rapporto-annullato", "2/2026")
    prova("rapporto annullato confermato", rc == 0 and atteso(n=2, reg={"2026": "1, 3"}), out)

    # stesso export due volte
    export(BASE + [attesa4])
    genera()
    prima = impronta()
    genera()
    prova("stesso export cumulativo due volte: file identici", impronta() == prima)

    # export parziale: 5 approvato, 4 ancora in attesa e quindi non perso
    cinque = rapporto("5/2026", "2026-06-05", chi=(A, C), ore="1 ora 30 minuti")
    export([BASE[1], attesa4, cinque])
    prima = impronta()
    rc, out = delta("--dry-run")
    prova("parziale: la prova a secco non scrive", rc == 0 and impronta() == prima, out)
    rc, out = delta()
    dopo5 = dict(n=4, ore=7.5, km=35, attivi=3, presenze=7, ultimo="5/2026", al="2026-06-05",
                 reg={"2026": "1-3, 5"})
    prova("parziale: aggiunge solo l'approvato", rc == 0 and atteso(**dopo5), out)
    prima = impronta()
    rc, out = delta()
    prova("parziale: stesso export due volte", rc == 0 and impronta() == prima and "Niente da aggiungere" in out, out)

    # approvazione tardiva: 4 < ultimo numero 5
    tardivo = [r if i != 1 else SI for i, r in enumerate(attesa4)]
    export([BASE[1], tardivo, cinque])
    rifiuta("tardiva: volontario mai visto, chiede", "--volontari-nuovi 2026=N", delta)
    rifiuta("tardiva: troppi volontari dichiarati", "quelli da chiarire sono 1", delta,
            "--volontari-nuovi", "2026=2")
    rc, out = delta("--volontari-nuovi", "2026=1")
    dopo4 = dict(n=5, ore=9.5, km=45, attivi=4, presenze=9, ultimo="5/2026", al="2026-06-05", reg={"2026": "1-5"})
    prova("tardiva: il delta la recupera", rc == 0 and atteso(**dopo4), out)
    prima = impronta()
    delta("--volontari-nuovi", "2026=1")
    prova("tardiva: una volta sola", impronta() == prima)
    export(BASE + [tardivo, cinque])
    prova("tardiva: il cumulativo dà gli stessi totali", genera()[0] == 0 and atteso(**dopo4))

    # approvazione ritirata
    ritirato = [r if i != 1 else ATTESA for i, r in enumerate(cinque)]
    export([BASE[1], tardivo, ritirato])
    rifiuta("approvazione ritirata: il delta si ferma", "ora non sono approvati: 5/2026", delta)

    # correzione di un rapporto già pubblicato
    export(BASE[:2] + [rapporto("3/2026", "2026-06-01", chi=(B, C), ore="3 ore", tipo="Taglio pianta",
                                mezzi="", km=("", "")), tardivo, cinque])
    rc, out = genera()
    prova("correzione: il cumulativo la recepisce", rc == 0 and atteso(
        n=5, ore=10.5, presenze=10, tip={"Antincendio": 3, "Taglio pianta": 1, "Ricerca persona": 1}), out)

    # delta senza registro coerente
    os.rename(gen.REGISTRO, "via")
    export([BASE[1], cinque])
    rifiuta("registro mancante: il delta chiede un cumulativo", "serve un export completo", delta)
    os.rename("via", gen.REGISTRO)

    export(BASE + [tardivo, cinque])
    rifiuta("export completo passato al delta", "è COMPLETO", delta)
    export(BASE + [tardivo, cinque, rapporto("8/2026", "2026-06-08")])
    rifiuta("buco nella numerazione: si chiede", "mancano 6/2026, 7/2026")
    rc, out = genera("--rapporto-annullato", "6/2026", "--rapporto-annullato", "7/2026")
    prova("buco confermato come annullato", rc == 0 and atteso(n=6, reg={"2026": "1-5, 8"}), out)
    export(BASE + [tardivo, cinque, rapporto("8/2026", "2026-06-08"), rapporto("9/2026", "2026-06-09")])
    prova("gli annullati confermati si ricordano", genera()[0] == 0 and atteso(n=7))


def prove_anni():
    """31 dicembre 2026 - gennaio 2027: due anni, due gruppi di file."""
    vecchi = [f"static/open-data/{n}.{e}" for n in gen.DATASET for e in ("csv", "json")]

    def legge(f):
        with open(f, "rb") as fp:
            return fp.read()

    def del2026():
        return [legge(f) for f in vecchi] + [legge(gen.dati_grafici(2026))]

    OGGI[0] = "2026-12-31"
    quattro = rapporto("4/2026", "2026-12-30", ATTESA, chi=(A, C))
    sera = rapporto("5/2026", "2026-12-31", ora="22:00", ore="5 ore")     # finisce il 1° gennaio
    export(BASE + [quattro, sera])
    rc, out = genera()
    prova("31/12: solo il 2026", rc == 0 and atteso(n=4, al="2026-12-31", reg={"2026": "1-3, 5"})
          and not os.path.exists(gen.dati_grafici(2027)), out)
    prova("indirizzi senza anno identici ai file del 2026",
          all(legge(f) == legge(f.replace(".", "-2026.")) for f in vecchi))
    export(BASE + [quattro, sera, rapporto("6/2026", "2027-01-01")])
    rifiuta("31/12: data nel futuro", "nel futuro nei rapporti approvati 6/2026")

    # 1° gennaio, export dell'anno nuovo: il 2026 non si muove
    OGGI[0] = "2027-01-01"
    fermo = del2026()
    sei = rapporto("6/2026", "2027-01-01", chi=(A,), ora="00:30")          # numero 2026, data 2027
    uno = rapporto("1/2027", "2027-01-01", chi=(A, B), mezzi=CISTERNA)
    export([sei, uno])
    rc, out = genera()
    # con due interventi in tutto: solo conteggio e ore, come nel calendario
    nuovo = dict(n=2, ore=4.0, km=None, mezzi=None, attivi=None, presenze=None, tip={"Altre tipologie": 2}, dal="2027-01-01", al="2027-01-01",
                 ultimo="1/2027", reg={"2026": "1-3, 5", "2027": "1, 6/2026"})
    prova("1/1: export del solo 2027 apre il 2027", rc == 0 and atteso(2027, **nuovo), out)
    prova("1/1: il 2026 resta identico al byte", del2026() == fermo)
    prova("1/1: numero e data incoerenti segnalati", "6/2026 inizia il 2027-01-01" in out
          and "1/2027 inizia" not in out, out)
    g = grafici(2027)
    prova("1/1: grafici del 2027 dal 1° gennaio", len(g["giorni"]) == 1 and g["giorni"][0]["n"] == 2
          and g["serie"]["mesi"]["etichette"] == ["Gennaio (fino al 1°)"], str(g["serie"]["mesi"]))
    prova("1/1: niente file 2027 a un indirizzo senza anno", leggi("statistiche-interventi")["periodo"]["al"]
          == json.loads(legge("static/open-data/statistiche-interventi.json"))["periodo"]["al"] == "2026-12-31")

    # export misto completo, con approvazione tardiva del 2026 e un 2/2027 datato 31/12
    OGGI[0] = "2027-01-03"
    fermo27 = legge(gen.dati_grafici(2027)), legge("static/open-data/statistiche-interventi-2027.json")
    quattro_ok = [r if i != 1 else SI for i, r in enumerate(quattro)]
    export(BASE + [quattro_ok, sera, sei, uno])
    rc, out = genera()
    prova("misto: la tardiva aggiorna solo il 2026", rc == 0 and atteso(n=5, reg={
        "2026": "1-5", "2027": "1, 6/2026"}) and "approvati in ritardo, aggiunti ora: 4/2026" in out
          and fermo27 == (legge(gen.dati_grafici(2027)), legge("static/open-data/statistiche-interventi-2027.json")), out)
    prima = impronta()
    OGGI[0] = "2027-01-04"
    genera()
    prova("misto: rilanciato un altro giorno non cambia nessun file", impronta() == prima)
    due = rapporto("2/2027", "2026-12-31")                                   # numero 2027, data 2026
    tre = rapporto("3/2027", "2027-01-03", chi=(D,))
    export(BASE + [quattro_ok, sera, sei, uno, due, tre])
    rc, out = genera()
    prova("misto: ogni rapporto nell'anno della sua data", rc == 0
          and atteso(n=6, reg={"2026": "1-5, 2/2027", "2027": "1, 3, 6/2026"})
          and atteso(2027, n=3, attivi=3, presenze=4)
          and {x["d"]: x["n"] for x in grafici()["giorni"]}["2026-12-31"] == 2, out)

    # export filtrato a cavallo d'anno: il delta aggiorna i due anni, ognuno per sé
    OGGI[0] = "2027-01-08"
    sette, quattro27 = rapporto("7/2026", "2026-12-31"), rapporto("4/2027", "2027-01-07", chi=(A, C))
    export([sera, uno, tre, sette, quattro27])
    rifiuta("a cavallo: il generatore si ferma", "già conteggiati nel 2026")
    rifiuta("a cavallo: al 2027 non si somma, serve intero", "parta dal 1° gennaio 2027", delta)
    export([sera, sei, uno, tre, sette, quattro27])
    rc, out = delta()
    prova("a cavallo: il delta somma al 2026 e ricalcola il 2027", rc == 0
          and atteso(n=7, attivi=3) and atteso(2027, n=4, attivi=4, presenze=6, al="2027-01-07"), out)

    # un rapporto già contato cambia anno: serve un export completo
    export([rapporto("5/2026", "2027-01-01"), sei, uno, tre, rapporto("4/2027", "2027-01-07", chi=(A, C)), due])
    rifiuta("spostato d'anno: il delta si ferma", "in un altro anno: 5/2026", delta)
    export([rapporto("5/2026", "2027-01-01"), sei, uno, tre, rapporto("4/2027", "2027-01-07", chi=(A, C)),
            rapporto("2/2027", "2027-01-02")])
    rifiuta("spostato d'anno: il generatore vuole tutto il 2026", "che contenga tutto il 2026")

    # l'ultimo rapporto approvato del 2027 viene annullato, o torna in attesa
    def solo_uno():
        for f in gen.file_anno(2027):
            if os.path.exists(f):
                os.remove(f)
        gen.scrivi_registro({2026: gen.registro_da_file()[0][2026] - {(2027, 1)}}, set())
        export([uno])
        assert genera()[0] == 0 and atteso(2027, n=1)

    def vuoto27():
        with open(gen.REGISTRO, encoding="utf-8") as fp:
            return "2027" not in json.load(fp)["conteggiati"] and not any(map(os.path.exists, gen.file_anno(2027)))

    tutto26 = [*BASE, quattro_ok, sera, rapporto("7/2026", "2026-12-31"), due]
    tutto26.insert(5, rapporto("6/2026", "2026-12-31"))
    solo_uno()
    export([*tutto26, uno])
    prova("spostato di nuovo nel 2026 con un export completo", genera()[0] == 0 and atteso(n=8), "")
    fermo = del2026()
    export([[r if i != 1 else ATTESA for i, r in enumerate(uno)]])
    rc, out = genera()
    prova("ultimo rapporto del 2027 di nuovo in attesa: anno vuoto", rc == 0 and vuoto27() and del2026() == fermo, out)
    solo_uno()
    export(tutto26)
    rc, out = genera("--rapporto-annullato", "1/2027")
    prova("ultimo rapporto del 2027 annullato: anno vuoto", rc == 0 and vuoto27() and del2026() == fermo, out)
    solo_uno()
    export([uno, tre])
    genera()
    export(tutto26)
    rifiuta("annullato uno solo dei rapporti del 2027: serve tutto l'anno", "che contenga tutto il 2027", genera,
            "--rapporto-annullato", "1/2027")
    genera_ok = [[r if i != 1 else ATTESA for i, r in enumerate(x)] for x in tutto26]
    export(genera_ok)
    rifiuta("il 2026 non si svuota mai", "resterebbe senza interventi")

    # primo import del 2027 con un export filtrato: 1/2027 e 2/2027 sono ignoti
    for f in gen.file_anno(2027):
        os.remove(f)
    gen.scrivi_registro({2026: gen.registro_da_file()[0][2026] - {(2027, 2)}, 2027: set()}, set())
    tre5 = rapporto("3/2027", "2027-01-05", chi=(A, B, C))
    export([tre5])
    rifiuta("primo import 2027 parziale: serve intero", "non si conosce lo stato, assenti dall'export: 1/2027, 2/2027", delta)
    rifiuta("primo import 2027 parziale: si ferma anche il generatore", "mancano 1/2027, 2/2027")
    export([rapporto("1/2027", "2027-01-02", ATTESA), rapporto("2/2027", "2027-01-03", BOZZA), tre5])
    rc, out = genera()
    prova("primo import 2027 con gli stati noti", rc == 0 and leggi("statistiche-interventi", 2027)["dati"][
        "Interventi registrati"] == 1 and len(grafici(2027)["giorni"]) == 5, out)
    export([rapporto("9/2026", "2026-12-31")])
    rifiuta("2026: numero saltato dopo l'ultimo conteggiato", "assenti dall'export: 8/2026", delta)


SEGRETI = ("Persona Fittizia Mario Rossi", "via Esempio 99", "Verdi Anna", "3331234567")


def pubblicato():
    testo = ""
    for base in ("data", "static"):
        for cart, _, ff in os.walk(base):
            for f in ff:
                with open(os.path.join(cart, f), encoding="utf-8") as fp:
                    testo += fp.read()
    return testo


def prove_testo_libero():
    """Il testo libero del gestionale non arriva mai nei file né a schermo."""
    def cattivi(anno, giorno):
        out = []
        for n, tipo, motivo, mezzi in (
                (4, "", "Persona Fittizia Mario Rossi, via Esempio 99", PICKUP),
                (5, "Verdi Anna 3331234567", "Antincendio", PICKUP),
                (6, "-", "Perlustrazione", "Verdi Anna [Pickup] (ZZ222ZZ)")):
            r = rapporto(f"{n}/{anno}", giorno, tipo=tipo, mezzi=mezzi)
            r[8] = motivo
            out.append(r)
        return out

    def pulito(out):
        return not [x for x in SEGRETI if x.lower() in (pubblicato() + out).lower()]

    OGGI[0] = "2026-12-31"
    export(BASE)
    genera()
    sporchi = cattivi(2026, "2026-12-30")
    for nome, righe, funzione, opz in (("delta", [BASE[2], *sporchi], delta, ("--volontari-nuovi", "2026=0")),
                                       ("generatore", BASE + sporchi, genera, ())):
        export(righe)
        rc, out = funzione(*opz)
        t = {x["tipologia"]: x["numero_interventi"] for x in leggi("interventi-per-tipologia")["dati"]}
        m = {x["automezzo"] for x in leggi("automezzi-impiegati")["dati"]}
        prova(f"{nome}: testo libero mai pubblicato né mostrato", rc == 0 and pulito(out), out)
        prova(f"{nome}: fuori elenco contato e segnalato per numero", t.get("Non classificato") == 2
              and t.get("Perlustrazione") == 1 and "Altro mezzo" in m
              and "nei rapporti 4/2026, 5/2026" in out and "nei rapporti 6/2026" in out, f"{t} {m} {out}")
    OGGI[0] = "2027-01-09"
    export([rapporto(f"{i}/2027", f"2027-01-0{i}") for i in (1, 2, 3)] + cattivi(2027, "2027-01-08"))
    rc, out = genera()
    prova("2027: testo libero mai pubblicato né mostrato", rc == 0 and pulito(out)
          and leggi("statistiche-interventi", 2027)["dati"]["Interventi registrati"] == 6, out)


def tabelle(voci, mesi, altre):
    """Tutte le tabelle voce per mese possibili per chi legge solo il pubblicato
    (anno e mesi insieme): la prova indipendente di gen.ricavabili()."""
    mm = [m for m in mesi if mesi[m].get(altre)]
    righe = [(v, voci[v] - (0 if v == altre else sum(c.get(v, 0) for c in mesi.values()))) for v in voci]

    def riga(v, resto, liberi, posti):
        if not liberi:
            if not resto:
                yield {}
            return
        m = liberi[0]
        for n in range(min(resto, posti[m]) + 1 if v == altre or v not in mesi[m] else 1):
            for coda in riga(v, resto - n, liberi[1:], posti):
                yield {m: n, **coda}

    def tutte(k, posti):
        if k == len(righe):
            if not any(posti.values()):
                yield {}
            return
        v, resto = righe[k]
        for r in riga(v, resto, mm, posti):
            for coda in tutte(k + 1, {m: posti[m] - r[m] for m in mm}):
                yield {v: r, **coda}

    return tutte(0, {m: mesi[m][altre] for m in mm})


def scoperte(voci, mesi, altre):
    """Celle che in ogni tabella possibile valgono 1 o 2."""
    fuori = None
    for t in tabelle(voci, mesi, altre):
        ora = {(m, v) for v, r in t.items() for m, n in r.items() if 0 < n < 3}
        fuori = ora if fuori is None else fuori & ora
        if not fuori:
            break
    return fuori


def pubblicate(s):
    """(voci, mesi) di una serie dei grafici, come li vede un lettore."""
    return (dict(zip(s["etichette"], s["misure"][0]["valori"])),
            {m: {v: n for v, n in zip(s["etichette"], c) if n is not None} for m, c in s["per_mese"].items()})


def prove_privacy():
    """Le voci piccole: funzione, file del 2027, applicazione al 2026 pubblicato."""
    # Residui dell'anno e dei mesi a posto presi da soli, ma insieme dicono che a
    # gennaio gli allagamenti sono 2: a gennaio mancano 5, dei quali 3 sono incendi.
    voci = {"Incendio": 9, "Allagamento": 6, "Altre": 0}
    mesi = {"01": {"Altre": 5}, "02": {"Incendio": 6, "Altre": 4}}
    prova("anno e mesi letti insieme: la voce nascosta si trova",
          ("01", "Allagamento") in gen.ricavabili(voci, mesi, "Altre")
          and ("01", "Allagamento") in scoperte(voci, mesi, "Altre"), str(gen.ricavabili(voci, mesi, "Altre")))
    vera = {"01": {"Incendio": 3, "Allagamento": 2}, "02": {"Incendio": 6, "Allagamento": 4}}
    v, m = gen.proteggi(vera, "Altre")
    prova("la stessa tabella, protetta, non la dice più", not scoperte(v, m, "Altre"), str((v, m)))

    caso = random.Random(2027)
    diversi, scoperti, trovati = [], [], 0
    for _ in range(400):
        pm = {f"{k:02d}": {t: n for t in "ABC" if (n := caso.choice([0, 0, 1, 2, 3, 4, 5]))} for k in range(1, 4)}
        # un pubblicato qualunque (nasconde celle a caso) per confrontare i due metodi
        tot = {t: sum(c.get(t, 0) for c in pm.values()) for t in "ABC"}
        if all(n >= 3 for n in tot.values()):
            vis = {k: {t: n for t, n in c.items() if n >= 3 and caso.random() < .6} for k, c in pm.items()}
            for k, c in vis.items():
                if manca := sum(pm[k].values()) - sum(c.values()):
                    c["Altre"] = manca
            a, b = scoperte({**tot, "Altre": 0}, vis, "Altre"), gen.ricavabili({**tot, "Altre": 0}, vis, "Altre")
            trovati += bool(a)
            if bool(a) and not b:
                diversi.append((tot, vis, a, b))
            semplici = [x for x in b if isinstance(x, tuple) and x[1] not in ("Altre", "resto dell'anno")]
            if semplici and len(semplici) == len(b) and set(semplici) != a:
                diversi.append((tot, vis, a, b))
        v, m = gen.proteggi(pm, "Altre")
        if [t for t in v if t != "Altre"] and scoperte(v, m, "Altre"):
            scoperti.append((pm, v, m))
    prova(f"ricavabili() dà ragione alla prova per esaurimento ({trovati} casi scoperti)", trovati > 20 and not diversi,
          str(diversi[:2]))
    prova("400 anni piccoli protetti: niente di ricavabile, provate tutte le tabelle", not scoperti, str(scoperti[:2]))

    male, conti, interi = [], 0, 0
    tipi = ["Antincendio", "Allagamento", "Taglio pianta", "Evento Locale", "Ricerca persona", "Perlustrazione"]
    for _ in range(600):
        pm = {f"2027-{m:02d}": {t: n for t in tipi if (n := caso.choice([0, 0, 0, 1, 1, 2, 3, 4, 9]))}
              for m in range(1, caso.randint(1, 12) + 1)}
        voci, mesi = gen.proteggi(pm, "Altre")
        totale = sum(sum(c.values()) for c in pm.values())
        conti += sum(voci.values()) == totale and all(sum(mesi[m].values()) == sum(pm[m].values()) for m in pm)
        male += gen.ricavabili(voci, mesi, "Altre") + [v for v in voci if "persona" in v]
        interi += len(voci) > 1
    prova("600 anni a caso: nessuna voce sotto 3, neppure per differenza", not male, str(male[:5]))
    prova("600 anni a caso: i totali restano quelli veri", conti == 600, str(conti))
    prova("600 anni a caso: la soglia non svuota i dati", interi > 480, str(interi))

    # file del 2027 con voci rare: un'uscita per una persona, un mezzo usato una volta
    OGGI[0] = "2027-02-28"
    righe = [rapporto(f"{i}/2027", f"2027-01-{i:02d}") for i in range(1, 6)]
    righe += [rapporto(f"{i}/2027", f"2027-02-{i - 5:02d}", tipo="Allagamento", mezzi=CISTERNA, ora="21:00") for i in range(6, 10)]
    righe += [rapporto("10/2027", "2027-01-20", tipo="Ricerca persona", mezzi="X09 Raro [Barca] (ZZ999ZZ)", ora="13:00"),
              rapporto("11/2027", "2027-02-20", tipo="Ricerca persona", mezzi=""),
              rapporto("12/2027", "2027-02-21", tipo="Ricerca persona", mezzi=""),
              rapporto("13/2027", "2027-02-22", tipo="Fatto unico", mezzi="")]
    export(righe)
    rc, out = genera()
    testi = "".join(open(os.path.join(c, f), encoding="utf-8").read()
                    for b in ("data", "static") for c, _, ff in os.walk(b) for f in ff)
    prova("2027: le voci rare non compaiono in nessun file", rc == 0
          and not [x for x in ("Ricerca", "Fatto unico", "X09", "Raro") if x in testi], out)
    tip = {x["tipologia"]: x["numero_interventi"] for x in leggi("interventi-per-tipologia", 2027)["dati"]}
    g = grafici(2027)
    st = g["serie"]["tipologie"]
    prova("2027: dataset e grafici dicono la stessa cosa", sum(tip.values()) == 13 == sum(x["n"] for x in g["giorni"])
          and tip == dict(zip(st["etichette"], st["misure"][0]["valori"])) and list(tip)[-1] == "Altre tipologie", str(tip))
    prova("2027: ogni mese somma ai suoi interventi", [sum(n or 0 for n in c) for c in st["per_mese"].values()]
          == g["serie"]["mesi"]["misure"][0]["valori"], str(st))
    for nome, s in g["serie"].items():
        if nome == "mesi":
            continue
        r = gen.ricavabili(*pubblicate(s), gen.ALTRE[nome])
        prova(f"2027: niente di ricavabile da {nome}", not r, str(r))
    prova("2027: il giorno ha solo data, conteggio e ore", all(set(x) == {"d", "n", "ore"} for x in g["giorni"]))
    export([rapporto("1/2028", "2028-01-02"), rapporto("2/2028", "2028-02-02"), rapporto("3/2028", "2028-02-03")])
    OGGI[0] = "2028-02-28"
    genera()
    prova("mese con uno o due interventi: ore di servizio non pubblicate",
          grafici(2028)["serie"]["mesi"]["misure"][2]["valori"] == [None, None]
          and leggi("statistiche-volontari", 2028)["dati"]["Presenze dei volontari agli interventi"] == 6)


def prove_stato_soglia():
    """La soglia del 2026 sta nel registro: un file rotto non la toglie, un errore
    prima della scrittura non lascia niente a metà, i mezzi hanno la loro soglia."""
    OGGI[0] = "2026-12-31"
    tanti = [rapporto(f"{i}/2026", f"2026-04-{i + 3:02d}", mezzi=PICKUP if i < 3 else "") for i in range(1, 8)]
    export(tanti)
    genera()
    v = leggi("statistiche-interventi", 2026)["dati"]
    prova("2026 senza soglia: resta tutto pubblicato", v["Interventi con automezzo"] == 2 and "soglia" not in grafici()
          and "con_soglia" not in open(gen.REGISTRO, encoding="utf-8").read())
    prima = stato()
    for f in [f"static/open-data/{n}{a}.json" for n in gen.DATASET for a in ("", "-2026")]:   # export del 28
        with open(f, encoding="utf-8") as fp:
            d = json.load(fp)
        with open(f, "w", encoding="utf-8") as fp:
            json.dump({**d, "generato_il": "2026-12-28"}, fp, ensure_ascii=False, indent=2)

    def proteggi(prologo="pass"):
        codice = ("import importlib, sys; sys.path.insert(0, sys.argv.pop(1)); "
                  f"g = importlib.import_module('genera-open-data-interventi'); {prologo}; g.main()")
        p = subprocess.run([sys.executable, "-c", codice, QUI, "--proteggi", "2026"], capture_output=True, text=True)
        return p.returncode, p.stdout + p.stderr

    rc, out = proteggi("g.controlla_protezione = lambda *a: ['errore di prova']")
    prova("--proteggi con un controllo che non passa: nessun file toccato", rc and stato() == prima
          and "soglia" not in grafici() and "con_soglia" not in open(gen.REGISTRO, encoding="utf-8").read(), out)
    rc, out = proteggi()
    v = leggi("statistiche-interventi", 2026)["dati"]
    prova("--proteggi: soglia nei grafici e nel registro", rc == 0 and "soglia" in grafici()
          and json.load(open(gen.REGISTRO, encoding="utf-8"))["con_soglia"] == [2026], out)
    prova("--proteggi: resta la data dell'ultimo export", {leggi(n)["generato_il"] for n in gen.DATASET} == {"2026-12-28"})
    prova("due interventi con automezzo su sette: mezzi e km non pubblicati",
          [v[k] for k in gen.SUI_MEZZI] == [None] * 3 and v["Interventi registrati"] == 7
          and not leggi("automezzi-impiegati", 2026)["dati"]
          and leggi("statistiche-volontari", 2026)["dati"]["Presenze dei volontari agli interventi"] == 14, str(v))
    testo = open("static/open-data/statistiche-interventi-2026.csv", encoding="utf-8").read()
    prova("il CSV dice perché", testo.count("meno di 3 interventi con automezzo") == 3, testo)
    with open(gen.dati_grafici(2026), "w", encoding="utf-8") as fp:
        fp.write("{rotto")
    rc, out = genera()
    prova("grafici illeggibili: il 2026 resta con la soglia", rc == 0 and "soglia" in grafici(), out)
    with open(gen.REGISTRO, encoding="utf-8") as fp:
        reg = fp.read()
    with open(gen.REGISTRO, "w", encoding="utf-8") as fp:
        fp.write("{rotto")
    rifiuta("registro illeggibile: si ferma", "non si legge")
    os.remove(gen.REGISTRO)
    with open(gen.dati_grafici(2026), "w", encoding="utf-8") as fp:
        fp.write("{rotto")
    rifiuta("registro assente e grafici illeggibili: si ferma", "non si legge")
    with open(gen.REGISTRO, "w", encoding="utf-8") as fp:
        fp.write(reg)


def prove_soglia_2026():
    """--proteggi 2026 su una copia dei dati veri: cambiano solo le voci piccole."""
    base = os.path.dirname(QUI)
    os.makedirs("static/open-data")
    for f in [gen.dati_grafici(2026), gen.REGISTRO] + [f"static/open-data/{n}{a}.{e}" for n in gen.DATASET
                                                      for a in ("", "-2026") for e in ("csv", "json")]:
        shutil.copy(os.path.join(base, f), f)
    prima, g0 = stato(), grafici()
    if "soglia" in g0:
        return
    p = subprocess.run([sys.executable, os.path.join(QUI, "genera-open-data-interventi.py"), "--proteggi", "2026"],
                       capture_output=True, text=True)
    dopo, g = stato(), grafici()
    prova("soglia al 2026: totali e calendario identici", p.returncode == 0 and g["giorni"] == g0["giorni"]
          and g["serie"]["mesi"] == g0["serie"]["mesi"]
          and {k: v for k, v in prima.items() if k != "tip"} == {k: v for k, v in dopo.items() if k != "tip"}
          and sum(dopo["tip"].values()) == sum(prima["tip"].values()), p.stdout + p.stderr)
    for nome in gen.ALTRE:
        s = g["serie"][nome]
        r = gen.ricavabili(*pubblicate(s), gen.ALTRE[nome])
        prova(f"soglia al 2026: niente di ricavabile da {nome}", not r, str(r))


def dati_del_sito():
    """I dati pubblicati oggi: per ogni anno registro, dataset e grafici contano gli stessi interventi."""
    contati, _ = gen.registro_da_file()
    for anno, chiavi in contati.items():
        n = leggi("statistiche-interventi", anno)["dati"]["Interventi registrati"]
        g = sum(x["n"] for x in grafici(anno)["giorni"])
        prova(f"dati del sito {anno}: registro, dataset e grafici concordano ({n})", len(chiavi) == n == g,
              f"registro {len(chiavi)}, dataset {n}, grafici {g}")
        voci = {x["tipologia"] for x in leggi("interventi-per-tipologia", anno)["dati"]} | set(
            grafici(anno)["serie"]["tipologie"]["etichette"])
        mezzi = {x["automezzo"] for x in leggi("automezzi-impiegati", anno)["dati"]} | set(
            grafici(anno)["serie"]["mezzi"]["etichette"])
        fuori = (voci - {*gen.TIPOLOGIE_AMMESSE, gen.NON_CLASSIFICATO, gen.ALTRE["tipologie"]}) | (mezzi - {*gen.MEZZI_AMMESSI, gen.ALTRO_MEZZO, gen.ALTRE["mezzi"]})
        prova(f"dati del sito {anno}: solo etichette dell'elenco controllato", not fuori, str(fuori))
        if gen.protetto(anno):
            serie = grafici(anno)["serie"]
            for nome, altre in gen.ALTRE.items():
                r = gen.ricavabili(*pubblicate(serie[nome]), altre)
                prova(f"dati del sito {anno}: niente voci piccole ricavabili da {nome}", not r, str(r))
            t = sum(x["numero_interventi"] for x in leggi("interventi-per-tipologia", anno)["dati"])
            prova(f"dati del sito {anno}: le tipologie sommano agli interventi", t == n, str(t))
    uguali = True
    for nome in gen.DATASET:
        for est in ("csv", "json"):
            with open(f"static/open-data/{nome}.{est}", "rb") as a, \
                    open(f"static/open-data/{nome}-2026.{est}", "rb") as b:
                uguali = uguali and a.read() == b.read()
    prova("dati del sito: indirizzi senza anno uguali al 2026", uguali)
    modelli = {}
    for f in ("cruscotto-anno", "grafico-interattivo"):
        with open(f"themes/flavour-pcgenzano/layouts/partials/{f}.html", encoding="utf-8") as fp:
            modelli[f] = fp.read()
    prova("cruscotto: un contatore a zero resta zero (con «with» sparirebbe)",
          "{{ if ne (index . 2) nil }} data-valore=" in modelli["cruscotto-anno"])
    prova("cruscotto: una casella nascosta non dice quanto vale (può essere anche più di 2)",
          "0 o meno di" not in modelli["grafico-interattivo"])


def prove_capodanno():
    """scripts/pubblica-capodanno.sh con un gh finto che annota le chiamate."""
    os.makedirs("bin")
    with open("bin/gh", "w", encoding="utf-8") as fp:
        fp.write('#!/bin/sh\necho "$@" >> chiamate\n[ "$1" = api ] && echo "$FATTI"\nexit 0\n')
    os.chmod("bin/gh", 0o755)

    def alle(ora, fatti="0"):
        if os.path.exists("chiamate"):
            os.remove("chiamate")
        subprocess.run(["bash", os.path.join(QUI, "pubblica-capodanno.sh")], capture_output=True, check=True,
                       env={**os.environ, "PATH": os.path.abspath("bin") + ":" + os.environ["PATH"],
                            "ADESSO": ora, "FATTI": fatti, "TZ": "UTC", "PROVA": ""})
        if not os.path.exists("chiamate"):
            return ""
        with open("chiamate", encoding="utf-8") as fp:
            return fp.read()

    prova("Capodanno: niente prima di mezzanotte né dopo le 6",
          not any(map(alle, ("2026-12-31 23:59", "2027-01-01 06:00", "2027-01-02 00:01"))))
    a = alle("2027-01-01 00:00")
    prova("Capodanno: a mezzanotte di Roma parte la pubblicazione",
          "2026-12-31T23:00:00Z" in a and "workflow run deploy.yml" in a, a)
    prova("Capodanno: una sola pubblicazione", "workflow run" not in alle("2027-01-01 00:05", "1"))
    prova("Capodanno: elenco illeggibile, parte lo stesso", "workflow run" in alle("2027-01-01 00:05", ""))


if __name__ == "__main__":
    os.chdir(os.path.dirname(QUI))
    dati_del_sito()
    for gruppo in (prove, prove_anni, prove_testo_libero, prove_capodanno, prove_privacy, prove_stato_soglia,
                   prove_soglia_2026):
        with tempfile.TemporaryDirectory() as t:
            os.chdir(t)
            os.makedirs("data")
            gruppo()
            os.chdir("/")
    print(f"\n{sum(esiti)} prove superate su {len(esiti)}")
    sys.exit(0 if all(esiti) else 1)
