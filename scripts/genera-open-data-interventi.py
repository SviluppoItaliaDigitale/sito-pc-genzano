#!/usr/bin/env python3
"""Genera dataset OPEN DATA AGGREGATI dagli export del gestionale interventi.

Legge l'export .xlsx del gestionale (fogli: Interventi o, da novembre 2026,
Rapporti di intervento; Interventi membri; Risposte alle selettive) e produce
SOLO statistiche aggregate e anonime in static/open-data/. NON pubblica MAI dati personali o sensibili: nessun nome,
nessun richiedente, nessuna descrizione, nessun luogo/indirizzo specifico.

Il file .xlsx NON va committato (contiene nomi dei volontari): resta sul PC.
Questo script ne estrae solo i numeri.

UN ANNO, UN GRUPPO DI FILE (dal 30/12/2026). Ogni intervento appartiene all'anno
della sua data di inizio, qualunque sia il numero del rapporto. Per ogni anno:
static/open-data/<dataset>-AAAA.csv e .json, più data/open_data_interventi_AAAA.json
con i dati dei grafici di /open-data/ (per giorno quanti interventi e quante ore,
per mese misure, tipologie, fasce orarie e automezzi: vedi la sezione GRAFICI).
Gli indirizzi senza anno (statistiche-interventi.csv ecc.) sono nati nel 2026 e
restano il 2026, identici ai file -2026: chi li usa già non si trova un altro
anno sotto lo stesso indirizzo. Un file si riscrive solo se cambiano i dati, non
per la sola data di generazione: un'approvazione tardiva del 2026 tocca solo il 2026.

Entrano nei dati SOLO i rapporti con Stato «Approvato» (dal 30/12/2026): quelli
in attesa, in bozza o senza uno stato conosciuto restano fuori da ogni conteggio,
presenze dei volontari comprese. Uno stato mai visto o la colonna mancante
fermano lo script prima di scrivere.

I numeri dei rapporti già conteggiati stanno in data/registro_interventi.json
(solo numeri, es. "1-190, 192-266"): servono a riconoscere un rapporto approvato
in ritardo e a rifiutare un export vecchio o filtrato.

Uso:  python3 scripts/genera-open-data-interventi.py [percorso.xlsx]
                                     [--rapporto-annullato N/AAAA ...]

Senza argomento prende automaticamente l'export PIÙ RECENTE fra ~/Scaricati, ~/Scrivania e l'archivio
~/Documenti/Archivio-desktop/Protezione Civile Genzano
(file `gcpc-genzano-di-roma_global_reports_*.xlsx`): il nome cambia a ogni
esportazione, quindi basta scaricare il nuovo file e rilanciare lo script.

L'export serve COMPLETO per gli anni che contiene: tutto il 2026, tutto il 2027
o tutti e due. Per ognuno di quegli anni lo script ricalcola e SOVRASCRIVE i
totali aggregati, correzioni comprese; gli anni che nell'export non ci sono
restano com'erano. Se di un anno manca un rapporto già conteggiato, o se nella
numerazione manca un rapporto, si ferma senza scrivere: l'export è filtrato (e
allora serve scripts/aggiorna-open-data-delta.py, che aggiunge le sole righe
nuove) oppure il rapporto è stato annullato (--rapporto-annullato).
"""
import argparse
import csv
import glob
import itertools
import json
import re
import sys
import os
import datetime
from collections import Counter
from zoneinfo import ZoneInfo

try:
    import openpyxl
except ImportError:
    sys.exit("Serve openpyxl:  pip install --break-system-packages openpyxl")

# Dove si cerca l'export (30/11/2026: il desktop è stato riordinato e gli export vecchi stanno nell'archivio).
NOME_EXPORT = "gcpc-genzano-di-roma_global_reports_*.xlsx"
CARTELLE_EXPORT = ("~/Scaricati", "~/Downloads", "~/Scrivania",
                   "~/Documenti/Archivio-desktop/Protezione Civile Genzano")
GLOB = [os.path.join(os.path.expanduser(c), NOME_EXPORT) for c in CARTELLE_EXPORT]
OUT = "static/open-data"

# Etichette con refuso nel menu del gestionale: si pubblica la forma corretta
# (il dato non cambia, cambia solo la grafia). Usata anche dal delta
# (aggiorna-open-data-delta.py). Da correggere anche alla fonte, nel
# vocabolario del gestionale, appena possibile.
TIPOLOGIE_NORMALIZZATE = {"Allagamaneto": "Allagamento"}


# Nomi del foglio interventi nelle versioni dell'export: fino a ottobre 2026
# «Interventi», da novembre 2026 «Rapporti di intervento» (con le intestazioni
# «Data inizio», «Ora inizio» in minuscolo). Gli script cercano entrambi.
FOGLI_INTERVENTI = ("Interventi", "Rapporti di intervento")
COLONNE = ("Numero", "Stato", "Data Inizio", "Data Fine", "Ora Inizio", "Durata",
           "Km iniziali", "Km finali", "Motivo", "Tipologia evento",
           "Utenti", "Veicoli")


def foglio_interventi(wb):
    """Il foglio degli interventi, qualunque nome abbia nell'export."""
    for nome in FOGLI_INTERVENTI:
        if nome in wb.sheetnames:
            return wb[nome]
    sys.exit("Foglio degli interventi non trovato nell'export (cercati: "
             + ", ".join(FOGLI_INTERVENTI) + "; presenti: "
             + ", ".join(wb.sheetnames) + "). Nessun file scritto.")


def indice_colonne(hdr):
    """Intestazione -> posizione, con i nomi canonici di COLONNE a prescindere
    da maiuscole e spazi. Si ferma se manca una colonna che gli script usano:
    un export cambiato non deve produrre dati sbagliati in silenzio."""
    canon = {c.lower(): c for c in COLONNE}
    idx = {}
    for i, h in enumerate(hdr):
        if h:
            h = str(h).strip()
            idx.setdefault(canon.get(h.lower(), h), i)
    mancanti = [c for c in COLONNE if c not in idx]
    if mancanti:
        sys.exit("Colonne mancanti nell'export: " + ", ".join(mancanti)
                 + ". Nessun file scritto.")
    return idx


# Stati del rapporto nel gestionale. Si pubblica solo «Approvato»; gli altri
# stati conosciuti si escludono. Uno stato non elencato ferma gli script: si
# aggiunge qui solo dopo aver capito che cosa significa.
STATO_APPROVATO = "approvato"
STATI_ESCLUSI = ("attesa approvazione", "in attesa di approvazione", "bozza")


def norm_stato(x):
    return " ".join(str(x or "").split()).lower()


def leggi_rapporti(wb):
    """Righe del foglio interventi divise per stato, date già corrette.

    Ritorna (approvate, escluse, col): `escluse` è un dizionario stato -> righe,
    `col(r, nome)` legge una colonna. Si ferma senza scrivere se uno stato o un
    numero non si riconosce, o se lo stesso numero compare con dati diversi."""
    rows = list(foglio_interventi(wb).iter_rows(values_only=True))
    if not rows:
        sys.exit("Il foglio degli interventi è vuoto. Nessun file scritto.")
    idx = indice_colonne(rows[0])

    def col(r, name):
        i = idx.get(name)
        return r[i] if i is not None and i < len(r) else None

    righe = [r for r in rows[1:] if col(r, "Numero") not in (None, "")]
    illeggibili = [str(col(r, "Numero")) for r in righe if not chiave_numero(col(r, "Numero"))]
    if illeggibili:
        sys.exit("Numero di rapporto non leggibile: " + ", ".join(illeggibili)
                 + ". Nessun file scritto.")
    sconosciuti = {}
    for r in righe:
        stato = norm_stato(col(r, "Stato"))
        if stato != STATO_APPROVATO and stato not in STATI_ESCLUSI:
            sconosciuti.setdefault(stato or "(vuoto)", []).append(numero(r, col))
    if sconosciuti:
        sys.exit("Stato del rapporto mai visto: "
                 + "; ".join(f"«{s}» in {', '.join(n)}" for s, n in sconosciuti.items())
                 + ". Verifica nel gestionale che cosa significa. Nessun file scritto.")

    # stesso numero due volte: riga identica = si conta una volta sola; dati
    # diversi = non si può scegliere, ci si ferma.
    uniche, diversi, ripetuti = {}, [], []
    for r in applica_correzioni(righe, idx):
        n = numero(r, col)
        if n not in uniche:
            uniche[n] = r
        else:
            (ripetuti if tuple(uniche[n]) == tuple(r) else diversi).append(n)
    if diversi:
        sys.exit("Stesso numero di rapporto con dati diversi: " + ", ".join(diversi)
                 + ". Correggi il registro e riesporta. Nessun file scritto.")
    if ripetuti:
        print("  righe ripetute identiche, contate una volta sola: " + ", ".join(ripetuti))

    approvate, escluse = [], {}
    for r in uniche.values():
        stato = norm_stato(col(r, "Stato"))
        if stato == STATO_APPROVATO:
            approvate.append(r)
        else:
            escluse.setdefault(stato, []).append(r)
    print(f"  rapporti approvati: {len(approvate)}; esclusi perché non approvati: "
          f"{sum(map(len, escluse.values()))}")
    for stato, rr in escluse.items():
        print(f"    {stato}: " + ", ".join(numero(r, col) for r in rr))
    futuri = [numero(r, col) for r in approvate
              if (parse_data_it(col(r, "Data Inizio")) or oggi()) > oggi()]
    if futuri:
        sys.exit("Data di inizio nel futuro nei rapporti approvati " + ", ".join(futuri)
                 + ": correggi il registro e riesporta. Nessun file scritto.")
    illeggibili = senza_data(approvate, col)
    if illeggibili:
        sys.exit("Data di inizio non leggibile negli interventi " + ", ".join(illeggibili)
                 + ": correggi il registro e riesporta. Nessun file scritto.")
    # L'anno di un intervento è quello della data di inizio, non del numero.
    for r in approvate:
        d = parse_data_it(col(r, "Data Inizio"))
        if d and d.year != chiave_numero(col(r, "Numero"))[0]:
            print(f"  ATTENZIONE: il rapporto {numero(r, col)} inizia il {d.isoformat()}: "
                  f"vale per il {d.year} (data di inizio). Controlla numero e data nel gestionale.")
    return approvate, escluse, col


def persone(cella):
    """Volontari distinti di una cella Utenti. SOLO in memoria, per contare."""
    return {" ".join(n.split()).lower() for n in str(cella or "").split("|") if n.strip()}


def conta_volontari(righe, col):
    """(volontari con almeno un intervento, presenze) di un gruppo di righe."""
    gruppi = [persone(col(r, "Utenti")) for r in righe]
    return len(set().union(*gruppi)), sum(map(len, gruppi))


def controlla_membri(wb, approvate, escluse, col):
    """Volontari attivi e presenze dalle sole righe approvate.

    Il foglio «Interventi membri» conta anche i rapporti non approvati, quindi
    non si pubblica: serve da controprova. Deve coincidere con il ricalcolo
    sulle righe approvate, da sole o con quelle di uno o più stati esclusi;
    altrimenti la definizione del dato è cambiata e ci si ferma."""
    if "Interventi membri" not in wb.sheetnames:
        sys.exit("Foglio «Interventi membri» non trovato nell'export. Nessun file scritto.")
    righe = [r for r in list(wb["Interventi membri"].iter_rows(values_only=True))[1:] if r and r[0]]
    valori = [fnum(r[1]) if len(r) > 1 else 0 for r in righe]
    foglio = (sum(1 for v in valori if v > 0), int(sum(valori)))
    for n in range(len(escluse) + 1):
        for stati in itertools.combinations(escluse, n):
            insieme = approvate + [r for s in stati for r in escluse[s]]
            if conta_volontari(insieme, col) == foglio:
                if stati:
                    print("  il foglio «Interventi membri» conta anche: " + ", ".join(stati)
                          + " (qui esclusi)")
                return conta_volontari(approvate, col)
    att, pres = conta_volontari(approvate, col)
    sys.exit(f"Il foglio «Interventi membri» ({foglio[0]} volontari attivi, {foglio[1]} presenze) non "
             f"torna con i rapporti approvati ({att} e {pres}) e i rapporti esclusi non spiegano la "
             "differenza: controlla l'export. Nessun file scritto.")


# ---------- REGISTRO dei rapporti già conteggiati ----------
# Solo numeri di rapporto, a intervalli, sotto l'anno in cui sono conteggiati
# (quello della data di inizio): nessuna data, tipologia o persona. Un numero di
# un altro anno si scrive per intero ("267/2026" sotto il 2027). Il delta
# riconosce così anche un rapporto approvato in ritardo con un numero più basso
# dell'ultimo pubblicato. "annullati": numeri che il Gruppo ha confermato annullati.
REGISTRO = "data/registro_interventi.json"


def registro_da_file():
    """(conteggiati, annullati): anno -> insieme di chiavi (anno, numero), e insieme.
    Se il file manca: ({}, insieme vuoto)."""
    if not os.path.exists(REGISTRO):
        return {}, set()
    try:
        with open(REGISTRO, encoding="utf-8") as fp:
            reg = json.load(fp)
        contati = {}
        for anno, testo in reg["conteggiati"].items():
            chiavi = contati.setdefault(int(anno), set())
            for pezzo in filter(None, (p.strip() for p in testo.split(","))):
                if "/" in pezzo:
                    chiavi.add(chiave_numero(pezzo))
                    continue
                a, _, b = pezzo.partition("-")
                chiavi.update((int(anno), n) for n in range(int(a), int(b or a) + 1))
        return contati, {chiave_numero(n) for n in reg.get("annullati", [])}
    except (OSError, ValueError, KeyError, AttributeError) as e:
        sys.exit(f"{REGISTRO} non si legge ({e}). Nessun file scritto.")


def scrivi_registro(contati, annullati):
    testi = {}
    for anno in sorted(a for a in contati if contati[a]):
        intervalli = []
        for n in sorted(n for a, n in contati[anno] if a == anno):
            if intervalli and n == intervalli[-1][1] + 1:
                intervalli[-1][1] = n
            else:
                intervalli.append([n, n])
        altri = sorted(k for k in contati[anno] if k[0] != anno)
        testi[str(anno)] = ", ".join([str(a) if a == b else f"{a}-{b}" for a, b in intervalli]
                                     + [f"{n}/{a}" for a, n in altri])
    with open(REGISTRO, "w", encoding="utf-8") as fp:
        json.dump({"nota": "Numeri dei rapporti approvati già conteggiati negli open data, per anno "
                           "della data di inizio. Lo scrivono gli script degli open data interventi: "
                           "non modificare a mano.",
                   "conteggiati": testi,
                   "annullati": [f"{n}/{a}" for a, n in sorted(annullati)]},
                  fp, ensure_ascii=False, indent=2)
        fp.write("\n")
    print(f"  scritto {REGISTRO} (solo numeri dei rapporti)")


def righe_per_anno(righe, col):
    out = {}
    for r in righe:
        out.setdefault(parse_data_it(col(r, "Data Inizio")).year, []).append(r)
    return dict(sorted(out.items()))


def mancanti(anno, presenti, contati, annullati):
    """Che cosa manca nell'export per essere completo su un anno:
    (rapporti già conteggiati in quell'anno, buchi nella numerazione)."""
    tutti = set().union(*contati.values()) if contati else set()
    spariti = contati.get(anno, set()) - presenti - annullati
    numeri = [n for a, n in presenti if a == anno]
    buchi = ({(anno, n) for n in range(1, max(numeri, default=0) + 1)}
             - presenti - tutti - annullati)
    return spariti, buchi


def elenco_numeri(chiavi):
    return ", ".join(f"{n}/{a}" for a, n in sorted(chiavi))


def trova_export():
    """Ritorna l'export più recente che corrisponde al pattern, o None."""
    cand = [f for g in GLOB for f in glob.glob(g)]
    return max(cand, key=os.path.getmtime) if cand else None

MESI = {"gennaio": 1, "febbraio": 2, "marzo": 3, "aprile": 4, "maggio": 5,
        "giugno": 6, "luglio": 7, "agosto": 8, "settembre": 9, "ottobre": 10,
        "novembre": 11, "dicembre": 12}
MESI_NOME = {v: k for k, v in MESI.items()}

PRIMO_ANNO = 2026            # il gestionale parte il 4 aprile 2026
DATASET = ("statistiche-interventi", "interventi-per-tipologia",
           "automezzi-impiegati", "statistiche-volontari")


def oggi():
    """La data di oggi a Roma, ovunque giri lo script. OPEN_DATA_OGGI serve alle prove."""
    finto = os.environ.get("OPEN_DATA_OGGI")
    return (datetime.date.fromisoformat(finto) if finto
            else datetime.datetime.now(ZoneInfo("Europe/Rome")).date())


def nota(anno):
    inizio = ("Dati PROVVISORI: censiti solo dall'adozione del nuovo gestionale, "
              "non coprono l'intero anno (mancano i mesi precedenti)."
              if anno == PRIMO_ANNO else
              f"Dati PROVVISORI del {anno}: si aggiornano a ogni export del gestionale.")
    return inizio + " Aggregati e anonimi, senza dati personali."


def data_estesa(d):
    return f"{'1°' if d.day == 1 else d.day} {MESI_NOME[d.month]} {d.year}"


def periodo_anno(anno, date, ultimo):
    """Il 2026 parte dal primo rapporto del gestionale, gli altri anni dal 1° gennaio."""
    dal = min(date) if anno == PRIMO_ANNO else datetime.date(anno, 1, 1)
    # ultimo numero di intervento incluso: informazione per chi legge i dati;
    # le righe nuove si riconoscono dal registro, non da qui.
    return {"dal": dal.isoformat(), "al": max(date).isoformat(), "ultimo_numero": ultimo}


def etichetta_periodo(periodo):
    dal, al = (datetime.date.fromisoformat(periodo[k]) for k in ("dal", "al"))
    return f"dal {data_estesa(dal)} al {data_estesa(al)}"


# un automezzo nel campo Veicoli: "M04 Evo [Pickup] (TARGA)". Più mezzi sono
# concatenati nella stessa cella. La targa serve SOLO a deduplicare e NON si
# pubblica mai (la policy privacy del sito esclude le targhe). Etichetta = sigla
# + nome + tipo, es. "M04 Evo (Pickup)".
RE_VEICOLO = re.compile(r'(.+?)\s*\[([^\]]+)\]\s*\(([A-Z0-9]+)\)')


def automezzi(cella):
    """Da una cella Veicoli ritorna lista di (etichetta_senza_targa, targa)."""
    out = []
    for nome, tipo, targa in RE_VEICOLO.findall(str(cella or "")):
        nome = nome.strip()
        if nome:
            out.append((f"{nome} ({tipo.strip()})", targa))
    return out


# Date sbagliate nel gestionale che il Gruppo non può correggere alla fonte.
# Valgono per ogni export, cumulativo o parziale (le applica anche
# aggiorna-open-data-delta.py). Numero intervento -> data vera, con il motivo.
CORREZIONI_DATE = {
    # Memorial Giordano Funari, piazza Frasconi: sabato 24 ottobre 2026
    # (confermato da Alessandro il 25 e il 28/10/2026); il rapporto è datato 25.
    "217/2026": "sabato 24 ottobre 2026",
}


def applica_correzioni(righe, idx):
    """Sostituisce Data Inizio e Data Fine dei rapporti in CORREZIONI_DATE."""
    i_num, campi = idx.get("Numero"), [idx[c] for c in ("Data Inizio", "Data Fine") if c in idx]
    out = []
    for r in righe:
        nuova = CORREZIONI_DATE.get(str(r[i_num]).strip()) if i_num is not None else None
        if nuova:
            r = list(r)
            for i in campi:
                if i < len(r):
                    r[i] = nuova
            r = tuple(r)
        out.append(r)
    return out


def parse_data_it(s):
    if not s:
        return None
    s = str(s).lower()
    m = re.search(r'(\d{1,2})\s+([a-zà]+)\s+(\d{4})', s)
    if not m:
        return None
    g, mese, a = int(m.group(1)), MESI.get(m.group(2)), int(m.group(3))
    if not mese:
        return None
    try:
        return datetime.date(a, mese, g)
    except ValueError:
        return None


def minuti(s):
    if s is None:
        return 0
    tot = 0
    for n, u in re.findall(r'(\d+)\s*(or[ae]|min\w*)', str(s).lower()):
        tot += int(n) * (60 if u.startswith("or") else 1)
    return tot


def num(x):
    try:
        return float(x)
    except (TypeError, ValueError):
        return None


def fnum(x):
    v = num(x)
    return v if v is not None else 0


def chiave_numero(n):
    """'130/2026' -> (2026, 130) per confronti; None se non parsabile."""
    m = re.match(r"\s*(\d+)\s*/\s*(\d{4})", str(n or ""))
    return (int(m.group(2)), int(m.group(1))) if m else None


def numero(r, col):
    """Numero del rapporto in forma canonica: '130/2026'."""
    a, n = chiave_numero(col(r, "Numero"))
    return f"{n}/{a}"


def ultimo_numero(righe, col):
    """Numero di intervento più alto presente nelle righe (es. '130/2026')."""
    nums = [(chiave_numero(col(r, "Numero")), col(r, "Numero")) for r in righe]
    nums = [x for x in nums if x[0]]
    return max(nums)[1].strip() if nums else None


def scrivi_dataset(anno, nome, intestazione, righe, dati, periodo):
    """Scrive CSV e JSON di un anno (e, per il 2026, anche agli indirizzi senza
    anno). Se cambierebbe solo la data di generazione non tocca niente."""
    base = f"{nome}-{anno}"
    nuovo = {
        "dataset": nome,
        "anno": anno,
        "fonte": "Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma",
        "licenza": "CC BY 4.0",
        "periodo": periodo,
        "nota": nota(anno),
        "generato_il": oggi().isoformat(),
        "dati": dati,
    }
    nomi = [base] + ([nome] if anno == PRIMO_ANNO else [])

    def vecchio(n):
        try:
            with open(os.path.join(OUT, n + ".json"), encoding="utf-8") as fp:
                return {**json.load(fp), "generato_il": None}
        except (OSError, ValueError):
            return None

    if all(vecchio(n) == {**nuovo, "generato_il": None} for n in nomi):
        return
    for n in nomi:
        with open(os.path.join(OUT, n + ".csv"), "w", newline="", encoding="utf-8") as fp:
            w = csv.writer(fp)
            w.writerow(intestazione)
            w.writerows(righe)
        with open(os.path.join(OUT, n + ".json"), "w", encoding="utf-8") as fp:
            json.dump(nuovo, fp, ensure_ascii=False, indent=2)
        print(f"  scritto {OUT}/{n}.csv + .json")


def leggi_dataset(nome, anno):
    with open(os.path.join(OUT, f"{nome}-{anno}.json"), encoding="utf-8") as fp:
        return json.load(fp)


def scrivi_anno(x):
    """Scrive tutti i file di un anno: `x` viene da componi_anno()."""
    anno, periodo = x["anno"], x["periodo"]
    for nome, voci in (("statistiche-interventi", x["interventi"]), ("statistiche-volontari", x["volontari"])):
        scrivi_dataset(anno, nome, ["indicatore", "valore"], voci, dict(voci), periodo)
    for nome, testata, conti in (("interventi-per-tipologia", ["tipologia", "numero_interventi"], x["tip"]),
                                 ("automezzi-impiegati", ["automezzo", "interventi"], x["mez"])):
        righe = sorted(([k, v] for k, v in conti.items()), key=lambda r: -r[1])
        scrivi_dataset(anno, nome, testata, righe, [dict(zip(testata, r)) for r in righe], periodo)
    scrivi_grafici(anno, x["grafici"])


def file_anno(anno):
    """Tutti i file pubblicati di un anno."""
    return [os.path.join(OUT, f"{n}-{anno}.{e}") for n in DATASET for e in ("csv", "json")] + [dati_grafici(anno)]


def componi_anno(anno, periodo, m, attivi, presenze, agg):
    """Mette insieme dataset e grafici di un anno e li controlla. Non scrive nulla."""
    g = costruisci_grafici(agg, periodo, anno)
    problemi = controlla_grafici(g, m["n"], m["tip"], m["mez"], m["ore"])
    if problemi:
        sys.exit(f"Grafici del {anno} non coerenti con i dataset (" + "; ".join(problemi)
                 + "). Nessun file scritto.")
    return {"anno": anno, "periodo": periodo, "tip": m["tip"], "mez": m["mez"], "grafici": g,
            "interventi": [
                ("Periodo (provvisorio)", etichetta_periodo(periodo)),
                ("Interventi registrati", m["n"]),
                ("Interventi con automezzo", m["con_mezzo"]),
                ("Automezzi impiegati (distinti)", m["distinti"]),
                ("Ore di intervento totali", m["ore"]),
                ("Chilometri percorsi totali", m["km"])],
            "volontari": [
                ("Volontari con almeno un intervento", attivi),
                ("Presenze dei volontari agli interventi", presenze)]}


# Un intervento con PIÙ mezzi ha più letture del contachilometri nella stessa
# cella, separate da spazi (es. "227412  13161"): si estraggono tutti i numeri e
# si accoppiano per posizione, iniziali[i] -> finali[i].
def km_letture(x):
    return [float(t) for t in re.findall(r"\d+(?:[.,]\d+)?", str(x or "").replace(",", "."))]


def misura_righe(righe, col):
    """Totali di un gruppo di righe approvate. Tipologia: "Tipologia evento" del
    menu dove c'è, altrimenti il "Motivo". Le targhe servono solo a contare i
    mezzi distinti e non escono da qui."""
    m = {"n": len(righe), "min": 0, "km": 0.0, "con_mezzo": 0, "tip": Counter(), "mez": Counter()}
    targhe = set()
    for r in righe:
        m["min"] += minuti(col(r, "Durata"))
        m["km"] += sum(b - a for a, b in zip(km_letture(col(r, "Km iniziali")),
                                             km_letture(col(r, "Km finali"))) if b >= a)
        m["tip"][tipologia(r, col)] += 1
        mezzi = automezzi(col(r, "Veicoli"))
        m["con_mezzo"] += bool(mezzi)
        targhe.update(t for _, t in mezzi)
        m["mez"].update({e for e, _ in mezzi})     # un mezzo conta 1 volta per intervento
    m.update(ore=round(m["min"] / 60, 1), km=int(m["km"]), distinti=len(targhe))
    return m


# ---------- GRAFICI INTERATTIVI di /open-data/ (15/10/2026) ----------
# Lo shortcode grafico-interattivo della pagina degli open data legge
# data/open_data_interventi_AAAA.json. Solo aggregati, al livello che la pagina
# dichiara: per GIORNO soltanto quanti interventi e quante ore; tipologie,
# fasce orarie di partenza e automezzi solo per MESE. Un giorno con un solo
# intervento, accanto alla sua tipologia, racconterebbe quel singolo evento, e
# alcune tipologie riguardano persone (es. "Ricerca persona"): per questo le
# tipologie non scendono sotto il mese. Nessun elenco dei singoli interventi.
# Lo scrivono questo script (export cumulativo) e aggiorna-open-data-delta.py
# (export parziale, per somma), con le stesse funzioni.
# Gli articoli che raccontano le giornate stanno in data/racconti_interventi.json,
# curato a mano (giorno -> pagine): il file dei grafici vi rimanda per nome,
# così aggiungere un racconto non richiede di rigenerare i dati.
def dati_grafici(anno):
    return f"data/open_data_interventi_{anno}.json"


RACCONTI = "racconti_interventi"          # data/racconti_interventi.json
FASCE = ["Prima delle 12", "12–14", "14–16", "16–18", "18–20", "Dopo le 20"]


def fascia_oraria(ora):
    m = re.match(r"\s*(\d{1,2})[:.](\d{2})", str(ora or ""))
    if not m:
        return None
    t = int(m.group(1)) * 60 + int(m.group(2))
    for limite, nome in zip((12, 14, 16, 18, 20), FASCE):
        if t < limite * 60:
            return nome
    return FASCE[-1]


def tipologia(r, col):
    """Tipologia pubblicata: menu del gestionale, altrimenti il Motivo."""
    t = str(col(r, "Tipologia evento") or "").strip()
    if t in ("", "-", "None"):
        t = " ".join(str(col(r, "Motivo") or "").split())
    t = TIPOLOGIE_NORMALIZZATE.get(t, t)
    return t or "Non classificato"


def record_grafico(r, col):
    """Riassunto anonimo di un intervento, usato SOLO per sommare: non si scrive."""
    mezzi = []
    for etichetta, _targa in automezzi(col(r, "Veicoli")):
        if etichetta not in mezzi:
            mezzi.append(etichetta)
    return {"d": parse_data_it(col(r, "Data Inizio")), "fascia": fascia_oraria(col(r, "Ora Inizio")),
            "min": minuti(col(r, "Durata")), "persone": len(persone(col(r, "Utenti"))), "mezzi": mezzi,
            "tipo": tipologia(r, col)}


def grafici_vuoti():
    return {"giorni": {}, "mesi": {}, "per_mese": {"tipologie": {}, "orari": {}, "mezzi": {}}}


def grafici_da_file(anno):
    """Aggregati del file già pubblicato, per sommarci un export parziale.
    Ore (al decimo) e ore di servizio (all'unità) sono arrotondate nel file:
    sommando il delta si eredita quell'incertezza, che si azzera al primo
    export cumulativo (come per i totali di statistiche-interventi)."""
    with open(dati_grafici(anno), encoding="utf-8") as fp:
        g = json.load(fp)
    agg = grafici_vuoti()
    for x in g["giorni"]:
        if x["n"]:
            agg["giorni"][x["d"]] = {"n": x["n"], "ore": x["ore"]}
    s = g["serie"]
    misure = s["mesi"]["misure"]
    for i, k in enumerate(s["mesi"]["chiavi"]):
        agg["mesi"][k] = {"n": misure[0]["valori"][i], "ore": misure[1]["valori"][i], "serv": misure[2]["valori"][i]}
    for nome in ("tipologie", "orari", "mezzi"):
        for k, valori in s[nome]["per_mese"].items():
            agg["per_mese"][nome][k] = {e: v for e, v in zip(s[nome]["etichette"], valori) if v}
    return agg


def aggiungi_grafico(agg, rec):
    iso = rec["d"].isoformat()
    mese = iso[:7]
    g = agg["giorni"].setdefault(iso, {"n": 0, "ore": 0.0})
    g["n"] += 1
    g["ore"] += rec["min"] / 60
    m = agg["mesi"].setdefault(mese, {"n": 0, "ore": 0.0, "serv": 0.0})
    m["n"] += 1
    m["ore"] += rec["min"] / 60
    m["serv"] += rec["min"] * rec["persone"] / 60
    pm = agg["per_mese"]
    voci = {"tipologie": [rec["tipo"]], "orari": [rec["fascia"]] if rec["fascia"] else [], "mezzi": rec["mezzi"]}
    for nome, etichette in voci.items():
        cont = pm[nome].setdefault(mese, {})
        for e in etichette:
            cont[e] = cont.get(e, 0) + 1


def racconti_mancanti(giorni):
    """Giornate con interventi senza un racconto in data/racconti_interventi.json.
    Serve a chi aggiorna i dati: dopo gli articoli sulle giornate nuove si
    aggiunge lì la riga giorno -> pagina (il grafico la mostra al build)."""
    try:
        with open(os.path.join("data", RACCONTI + ".json"), encoding="utf-8") as fp:
            racc = json.load(fp)
    except (OSError, ValueError):
        racc = {}
    attivi = [x["d"] for x in giorni if x["n"]]
    senza = [d for d in attivi if d not in racc]
    print(f"  racconti: {len(attivi) - len(senza)} giornate su {len(attivi)} hanno un articolo "
          f"in data/{RACCONTI}.json")
    if senza:
        print("  giornate senza racconto (aggiungerlo se un articolo le racconta): " + ", ".join(senza))


def controlla_grafici(g, n_tot, tip, mez, ore=None):
    """Confronta i grafici costruiti con i totali dei dataset e restituisce i
    problemi trovati (lista vuota se tornano). Si chiama PRIMA di scrivere
    qualunque file: se qualcosa non torna, nessun dataset viene toccato."""
    s = g["serie"]
    problemi = []
    giorni = sum(x["n"] for x in g["giorni"])
    if giorni != n_tot:
        problemi.append(f"interventi nel calendario {giorni}, nel dataset {n_tot}")
    mesi = sum(s["mesi"]["misure"][0]["valori"])
    if mesi != n_tot:
        problemi.append(f"interventi nei mesi {mesi}, nel dataset {n_tot}")
    if dict(zip(s["tipologie"]["etichette"], s["tipologie"]["misure"][0]["valori"])) != dict(tip):
        problemi.append("tipologie diverse dal dataset")
    if dict(zip(s["mezzi"]["etichette"], s["mezzi"]["misure"][0]["valori"])) != dict(mez):
        problemi.append("automezzi diversi dal dataset")
    if ore is not None:
        ore_mesi = round(sum(s["mesi"]["misure"][1]["valori"]), 1)
        if abs(ore_mesi - ore) >= 0.5:
            problemi.append(f"ore nei mesi {ore_mesi}, nel dataset {ore}")
    return problemi


def senza_data(righe, col):
    """Numeri degli interventi con la data di inizio non leggibile."""
    return [str(col(r, "Numero")) for r in righe if not parse_data_it(col(r, "Data Inizio"))]


def scrivi_grafici(anno, out):
    """Scrive il file dei grafici già costruito e controllato."""
    with open(dati_grafici(anno), "w", encoding="utf-8") as fp:
        json.dump(out, fp, ensure_ascii=False, indent=1)
        fp.write("\n")
    print(f"  scritto {dati_grafici(anno)} (grafici di /open-data/, solo aggregati)")
    racconti_mancanti(out["giorni"])


def costruisci_grafici(agg, periodo, anno):
    """Dati dei grafici in memoria (nessun file scritto)."""
    dal = datetime.date.fromisoformat(periodo["dal"])
    al = datetime.date.fromisoformat(periodo["al"])
    giorni, d = [], dal
    while d <= al:
        x = agg["giorni"].get(d.isoformat(), {"n": 0, "ore": 0.0})
        giorni.append({"d": d.isoformat(), "n": x["n"], "ore": round(x["ore"], 1)})
        d += datetime.timedelta(days=1)
    chiavi, m = [], datetime.date(dal.year, dal.month, 1)
    while m <= al:
        chiavi.append(m.strftime("%Y-%m"))
        m = datetime.date(m.year + (m.month == 12), m.month % 12 + 1, 1)
    etichette = []
    for k in chiavi:
        a, mm = map(int, k.split("-"))
        nome = MESI_NOME[mm].capitalize()
        fine_mese = (datetime.date(a + (mm == 12), mm % 12 + 1, 1) - datetime.timedelta(days=1)).day
        dal_qui = k == chiavi[0] and dal.day > 1
        al_qui = k == chiavi[-1] and al.day < fine_mese
        if dal_qui and al_qui:
            nome += f" (dal {dal.day} al {al.day})"
        elif dal_qui:
            nome += f" (dal {dal.day})"
        elif al_qui:
            nome += f" (fino al {'1°' if al.day == 1 else al.day})"
        etichette.append(nome)
    vuoto = {"n": 0, "ore": 0.0, "serv": 0.0}

    def misura(nome, unita, unita1, valori):
        return {"nome": nome, "unita": unita, "unita1": unita1, "valori": valori}

    def serie_per_mese(nome, ordine=None):
        pm = agg["per_mese"][nome]
        tot = {}
        for k in chiavi:
            for e, n in pm.get(k, {}).items():
                tot[e] = tot.get(e, 0) + n
        voci = ordine or sorted(tot, key=lambda e: (-tot[e], e))
        return {"etichette": voci,
                "misure": [misura("Interventi", "interventi", "intervento", [tot.get(e, 0) for e in voci])],
                "per_mese": {k: [pm.get(k, {}).get(e, 0) for e in voci] for k in chiavi}}

    out = {
        "titolo": "Interventi del Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma",
        "fonte": "Registro interventi del Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma, dati aggregati e anonimi",
        "aggiornato": periodo["al"],
        "testi": {"tutto": "tutto il periodo" if anno == PRIMO_ANNO else f"tutto il {anno}", "rivivi": "Rivivi l'attività del Gruppo giorno per giorno"},
        "giorni": giorni,
        "serie": {
            "mesi": {"etichette": etichette, "chiavi": chiavi, "misure": [
                misura("Interventi", "interventi", "intervento", [agg["mesi"].get(k, vuoto)["n"] for k in chiavi]),
                misura("Ore di intervento", "ore", "ora", [round(agg["mesi"].get(k, vuoto)["ore"], 1) for k in chiavi]),
                misura("Ore di servizio dei volontari", "ore", "ora", [round(agg["mesi"].get(k, vuoto)["serv"]) for k in chiavi]),
            ]},
            "tipologie": serie_per_mese("tipologie"),
            "orari": serie_per_mese("orari", FASCE),
            "mezzi": serie_per_mese("mezzi"),
        },
        # rimando al file curato a mano: lo shortcode lo legge al build
        "racconti": RACCONTI,
    }
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("xlsx", nargs="?", help="export CUMULATIVO del gestionale (.xlsx)")
    ap.add_argument("--rapporto-annullato", action="append", default=[], metavar="N/AAAA",
                    help="rapporto già conteggiato e poi annullato nel gestionale, che quindi "
                         "manca dall'export (solo se confermato dal Gruppo; ripetibile)")
    a = ap.parse_args()
    annullati = {chiave_numero(n) for n in a.rapporto_annullato}
    if None in annullati:
        sys.exit("--rapporto-annullato vuole numeri come 191/2026.")
    src = a.xlsx or trova_export()
    if not src or not os.path.exists(src):
        sys.exit("Export non trovato. Passa il percorso del .xlsx come argomento, "
                 "oppure mettilo in ~/Scaricati col nome gcpc-...global_reports_*.xlsx")
    print(f"Export: {os.path.basename(src)}")
    os.makedirs(OUT, exist_ok=True)
    wb = openpyxl.load_workbook(src, read_only=True, data_only=True)

    data, escluse, col = leggi_rapporti(wb)
    controlla_membri(wb, data, escluse, col)

    def chiavi(righe):
        return {chiave_numero(col(r, "Numero")) for r in righe}

    contati, gia_annullati = registro_da_file()
    approvati = chiavi(data)
    non_approvati = chiavi(r for rr in escluse.values() for r in rr)
    presenti = approvati | non_approvati
    annullati = (annullati | gia_annullati) - presenti
    anni = righe_per_anno(data, col)

    # Ogni anno presente nell'export deve esserci tutto.
    for anno in anni:
        spariti, buchi = mancanti(anno, presenti, contati, annullati)
        if spariti:
            sys.exit(f"Nell'export mancano {len(spariti)} rapporti già conteggiati nel {anno} ("
                     + elenco_numeri(sorted(spariti)[:10]) + (", …" if len(spariti) > 10 else "")
                     + "): è un export vecchio o filtrato. Se è parziale usa aggiorna-open-data-delta.py; "
                     "se un rapporto è stato annullato, conferma con --rapporto-annullato. Nessun file scritto.")
        if buchi:
            sys.exit(f"Nella numerazione del {anno} mancano " + elenco_numeri(sorted(buchi)[:10])
                     + (", …" if len(buchi) > 10 else "") + ": se l'export è filtrato usa "
                     "aggiorna-open-data-delta.py; se sono stati annullati (chiedilo al Gruppo), "
                     "conferma con --rapporto-annullato. Nessun file scritto.")
    altri = {a: k for a, k in contati.items() if a not in anni}
    # Anni senza più rapporti approvati: quelli contati sono tutti ritirati, annullati
    # o spostati in un altro anno. I loro file si tolgono e la pagina torna a dire
    # che non ci sono rapporti approvati.
    svuotati = [a for a, k in altri.items() if k and k <= presenti | annullati]
    if PRIMO_ANNO in svuotati:
        sys.exit(f"Così il {PRIMO_ANNO} resterebbe senza interventi: controlla l'export. Nessun file scritto.")
    if not data and not svuotati:
        sys.exit("Nessun rapporto approvato nell'export. Nessun file scritto.")
    for anno in svuotati:
        del altri[anno]
        print(f"  {anno}: nessun rapporto approvato rimasto, i suoi dati si tolgono")
    for anno, k in altri.items():
        # un rapporto già contato in un anno che l'export non contiene per intero
        if k & (presenti | annullati):
            sys.exit(f"Rapporti conteggiati nel {anno} che ora hanno un'altra data, sono annullati o non sono approvati: "
                     + elenco_numeri(k & (presenti | annullati)) + f". Serve un export che contenga tutto il {anno}. "
                     "Nessun file scritto.")
        print(f"  {anno}: non è nell'export, i suoi dati restano com'erano")
    prima = set().union(*contati.values()) if contati else set()
    if prima & non_approvati:
        print("  ATTENZIONE: già conteggiati ma ora non approvati, quindi tolti: "
              + elenco_numeri(prima & non_approvati))
    tardivi = {k for k in approvati - prima if prima and k < max(prima)}
    if tardivi:
        print("  approvati in ritardo, aggiunti ora: " + elenco_numeri(tardivi))

    # Si calcola e si controlla tutto PRIMA di scrivere qualunque file.
    pronti = []
    for anno, righe in anni.items():
        agg = grafici_vuoti()
        for r in righe:
            aggiungi_grafico(agg, record_grafico(r, col))
        periodo = periodo_anno(anno, [parse_data_it(col(r, "Data Inizio")) for r in righe],
                               ultimo_numero(righe, col))
        pronti.append(componi_anno(anno, periodo, misura_righe(righe, col),
                                   *conta_volontari(righe, col), agg))
    for x in pronti:
        scrivi_anno(x)
    for f in [f for anno in svuotati for f in file_anno(anno) if os.path.exists(f)]:
        os.remove(f)
    scrivi_registro({**altri, **{a: chiavi(rr) for a, rr in anni.items()}}, annullati)

    print("\nRiepilogo (anonimo):")
    for x in pronti:
        print(f"  {x['anno']}: " + ", ".join(f"{k.lower()} {v}" for k, v in x["interventi"] + x["volontari"]))
    print("\nNessun dato personale scritto. Il file .xlsx NON va committato.")


if __name__ == "__main__":
    main()
