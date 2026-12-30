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
PICKUP, CISTERNA = "X01 Finto [Pickup] (ZZ000ZZ)", "X02 Finta [Autobotte] (ZZ111ZZ)"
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
    rifiuta("tardiva: volontario mai visto, chiede", "--volontari-nuovi", delta)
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
    nuovo = dict(n=2, ore=4.0, km=20, mezzi=2, attivi=2, presenze=3, dal="2027-01-01", al="2027-01-01",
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
    export([sera, uno, tre, rapporto("7/2026", "2026-12-31"), rapporto("4/2027", "2027-01-07", chi=(A, C))])
    rifiuta("a cavallo: il generatore si ferma", "già conteggiati nel 2026")
    rifiuta("a cavallo: volontario da chiarire nel 2027", "--volontari-nuovi 2027=N", delta)
    rifiuta("a cavallo: troppi volontari dichiarati", "quelli da chiarire sono 1", delta,
            "--volontari-nuovi", "2027=2")
    rc, out = delta("--volontari-nuovi", "2027=1")
    prova("a cavallo: il delta aggiorna due anni", rc == 0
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

    # primo import del 2027 con un export filtrato: niente domande, l'anno era vuoto
    for f in gen.file_anno(2027):
        os.remove(f)
    gen.scrivi_registro({2026: gen.registro_da_file()[0][2026] - {(2027, 2)}, 2027: set()}, set())
    export([rapporto("3/2027", "2027-01-05", chi=(A, B, C))])
    rc, out = delta()
    prova("primo import 2027 parziale", rc == 0 and atteso(2027, n=1, attivi=3, presenze=3,
          dal="2027-01-01", al="2027-01-05"), out)


def dati_del_sito():
    """I dati pubblicati oggi: per ogni anno registro, dataset e grafici contano gli stessi interventi."""
    contati, _ = gen.registro_da_file()
    for anno, chiavi in contati.items():
        n = leggi("statistiche-interventi", anno)["dati"]["Interventi registrati"]
        g = sum(x["n"] for x in grafici(anno)["giorni"])
        prova(f"dati del sito {anno}: registro, dataset e grafici concordano ({n})", len(chiavi) == n == g,
              f"registro {len(chiavi)}, dataset {n}, grafici {g}")
    uguali = True
    for nome in gen.DATASET:
        for est in ("csv", "json"):
            with open(f"static/open-data/{nome}.{est}", "rb") as a, \
                    open(f"static/open-data/{nome}-2026.{est}", "rb") as b:
                uguali = uguali and a.read() == b.read()
    prova("dati del sito: indirizzi senza anno uguali al 2026", uguali)


if __name__ == "__main__":
    os.chdir(os.path.dirname(QUI))
    dati_del_sito()
    for gruppo in (prove, prove_anni):
        with tempfile.TemporaryDirectory() as t:
            os.chdir(t)
            os.makedirs("data")
            gruppo()
            os.chdir("/")
    print(f"\n{sum(esiti)} prove superate su {len(esiti)}")
    sys.exit(0 if all(esiti) else 1)
