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


def lancia(script, *args):
    p = subprocess.run([sys.executable, os.path.join(QUI, script), "export.xlsx", *args],
                       capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def genera(*a):
    return lancia("genera-open-data-interventi.py", *a)


def delta(*a):
    return lancia("aggiorna-open-data-delta.py", *a)


def leggi(nome):
    with open(f"static/open-data/{nome}.json", encoding="utf-8") as fp:
        return json.load(fp)


def stato():
    """Tutti i valori pubblicati che contano, in un dizionario."""
    s, v = leggi("statistiche-interventi"), leggi("statistiche-volontari")["dati"]
    with open(gen.REGISTRO, encoding="utf-8") as fp:
        reg = json.load(fp)["conteggiati"]
    return {"n": s["dati"]["Interventi registrati"], "ore": s["dati"]["Ore di intervento totali"],
            "km": s["dati"]["Chilometri percorsi totali"],
            "mezzi": s["dati"]["Automezzi impiegati (distinti)"],
            "attivi": v["Volontari con almeno un intervento"],
            "presenze": v["Presenze dei volontari agli interventi"],
            "tip": {x["tipologia"]: x["numero_interventi"] for x in leggi("interventi-per-tipologia")["dati"]},
            "al": s["periodo"]["al"], "ultimo": s["periodo"]["ultimo_numero"], "reg": reg}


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


def atteso(**k):
    s = stato()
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
    g = json.load(open(gen.DATI_GRAFICI, encoding="utf-8"))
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
    rifiuta("export filtrato o vecchio passato al generatore", "già conteggiati (1/2026)")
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
    rc, out = delta("--volontari-nuovi", "1")
    dopo4 = dict(n=5, ore=9.5, km=45, attivi=4, presenze=9, ultimo="5/2026", al="2026-06-05", reg={"2026": "1-5"})
    prova("tardiva: il delta la recupera", rc == 0 and atteso(**dopo4), out)
    prima = impronta()
    delta("--volontari-nuovi", "1")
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
    rifiuta("registro mancante: il delta chiede un cumulativo", "serve un export cumulativo", delta)
    os.rename("via", gen.REGISTRO)

    # cambio d'anno
    tutti = BASE + [tardivo, cinque,
                    rapporto("6/2026", "2026-12-31", ora="22:00", ore="5 ore"),
                    rapporto("7/2026", "2027-01-01"),       # numero 2026, data 2027
                    rapporto("1/2027", "2027-01-01"),
                    rapporto("2/2027", "2026-12-31")]       # numero 2027, data 2026
    export(tutti)
    rc, out = genera()
    g = json.load(open(gen.DATI_GRAFICI, encoding="utf-8"))
    per_giorno = {x["d"]: x["n"] for x in g["giorni"]}
    prova("anno: vale la data di inizio, anche a cavallo della mezzanotte",
          rc == 0 and per_giorno["2026-12-31"] == 2 and per_giorno["2027-01-01"] == 2, out)
    prova("anno: numero e data incoerenti segnalati",
          "7/2026 inizia il 2027-01-01" in out and "2/2027 inizia il 2026-12-31" in out
          and "1/2027 inizia" not in out, out)
    prova("anno: dopo 7/2026 viene 1/2027", atteso(ultimo="2/2027", reg={"2026": "1-7", "2027": "1-2"}))
    tre = rapporto("3/2027", "2027-01-02")
    export([tutti[-2], tre])
    rc, out = delta()
    prova("anno: export parziale del solo 2027", rc == 0 and atteso(n=10, ultimo="3/2027", al="2027-01-02"), out)


def dati_del_sito():
    """I dati pubblicati oggi: registro, dataset e grafici contano gli stessi interventi."""
    n = leggi("statistiche-interventi")["dati"]["Interventi registrati"]
    g = json.load(open(gen.DATI_GRAFICI, encoding="utf-8"))
    prova(f"dati del sito: registro, dataset e grafici concordano ({n})",
          len(gen.registro_da_file()) == n == sum(x["n"] for x in g["giorni"]))


if __name__ == "__main__":
    os.chdir(os.path.dirname(QUI))
    dati_del_sito()
    with tempfile.TemporaryDirectory() as t:
        os.chdir(t)
        os.makedirs("data")
        prove()
        os.chdir("/")
    print(f"\n{sum(esiti)} prove superate su {len(esiti)}")
    sys.exit(0 if all(esiti) else 1)
