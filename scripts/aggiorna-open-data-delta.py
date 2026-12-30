#!/usr/bin/env python3
"""Aggiorna gli OPEN DATA degli interventi partendo da un export PARZIALE.

Complemento di genera-open-data-interventi.py, che ricalcola un anno da un
export che lo contiene tutto. Quando l'export scaricato è FILTRATO a un periodo
(es. solo l'ultimo mese), quello script si ferma: questo prende i dataset GIÀ
PUBBLICATI in static/open-data/ e vi AGGIUNGE le sole righe nuove (il "delta"),
con le stesse funzioni, compresi i dati dei grafici di /open-data/
(data/open_data_interventi_AAAA.json). Ogni riga va nell'anno della sua data di
inizio: un export a cavallo di Capodanno aggiorna due anni, ognuno per conto suo.

Uso:  python3 scripts/aggiorna-open-data-delta.py <export-parziale.xlsx> [--dry-run]
                                                   [--volontari-nuovi AAAA=N]

Come riconosce le righe nuove
  - contano solo i rapporti con Stato «Approvato» (leggi_rapporti del
    generatore: uno stato mai visto o la colonna mancante fermano tutto);
  - sono nuovi i rapporti approvati il cui numero non è in
    data/registro_interventi.json. Un rapporto approvato in ritardo entra quindi
    al primo export che lo contiene, anche se il suo numero è più basso di
    `periodo.ultimo_numero`; rilanciare lo stesso export non aggiunge nulla.

Indicatori NON additivi, trattati esplicitamente
  - "Automezzi impiegati (distinti)": il pubblicato non contiene le targhe;
    si conta come nuovo un automezzo la cui ETICHETTA (es. "M04 Evo (Pickup)")
    non compare nell'elenco automezzi-impiegati già pubblicato.
  - "Volontari con almeno un intervento": il pubblicato non contiene nomi. Un
    volontario delle righe nuove è considerato già conteggiato se compare anche
    in una riga PRECEDENTE dello stesso export parziale. Se qualcuno compare
    SOLO nelle righe nuove, lo script si ferma e chiede `--volontari-nuovi AAAA=N`
    (quanti di loro sono davvero al primo intervento di quell'anno: lo sa solo chi conosce
    il Gruppo). Mai stimare: meglio fermarsi. Se l'anno non ha ancora dati
    pubblicati la domanda non serve: sono tutti al primo intervento.
  - "Ore di intervento totali": il pubblicato è arrotondato al decimo; sommando
    il delta si eredita un'incertezza di ±0,1 h, che si azzera al primo export
    cumulativo. Documentato, non nascosto.

Guardie
  - se l'export contiene per intero gli anni che tocca, rifiuta e rimanda a
    genera-open-data-interventi.py, che ricalcola tutto;
  - dal 2027 (e per un 2026 passato con --proteggi) le voci piccole sono riunite
    e non ci si può sommare niente: di quegli anni serve un export intero, che
    qui si ricalcola accanto al delta dell'anno prima;
  - se il registro manca o non conta gli stessi interventi dei dataset, si ferma
    e chiede un export cumulativo;
  - se un rapporto già conteggiato non è più approvato si ferma: solo un export
    cumulativo può toglierlo. Lo stesso vale per le correzioni (ore, km, mezzi)
    ai rapporti già conteggiati, che il delta non vede;
  - se non ci sono righe nuove non scrive nulla;
  - il file .xlsx NON va mai committato (contiene nomi).
"""
import argparse
import datetime
import importlib
import os
import sys
from collections import Counter

try:
    import openpyxl
except ImportError:
    sys.exit("Serve openpyxl:  pip install --break-system-packages openpyxl")

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
gen = importlib.import_module("genera-open-data-interventi")   # stessa logica


def nuovi_dichiarati(valori):
    """['2026=1'] -> {2026: 1}"""
    out = {}
    for v in valori:
        anno, _, n = v.partition("=")
        if not (anno.isdigit() and n.isdigit()):
            sys.exit("--volontari-nuovi vuole l'anno e il numero, es. 2026=1")
        out[int(anno)] = int(n)
    return out


def base_pubblicata(anno, contati):
    """Dataset e grafici già pubblicati di un anno, controllati fra loro e con il
    registro. Un anno senza rapporti conteggiati parte da zero (None)."""
    if not contati.get(anno):
        return None
    try:
        b = {n: gen.leggi_dataset(n, anno) for n in gen.DATASET}
        agg = gen.grafici_da_file(anno)
    except (OSError, ValueError, KeyError, TypeError, IndexError) as e:
        sys.exit(f"I dati pubblicati del {anno} non si leggono ({e}): serve un export di tutto l'anno "
                 "(genera-open-data-interventi.py). Nessun file scritto.")
    n = b["statistiche-interventi"]["dati"]["Interventi registrati"]
    grafici = sum(x["n"] for x in agg["giorni"].values())
    if not len(contati[anno]) == n == grafici:
        sys.exit(f"{anno}: il registro conta {len(contati[anno])} interventi, i dataset {n}, i grafici "
                 f"{grafici}. Serve un export di tutto l'anno (genera-open-data-interventi.py). "
                 "Nessun file scritto.")
    return b, agg


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("xlsx", help="export PARZIALE del gestionale (.xlsx)")
    ap.add_argument("--dry-run", action="store_true",
                    help="mostra il delta e i nuovi totali senza scrivere")
    ap.add_argument("--volontari-nuovi", action="append", default=[], metavar="AAAA=N",
                    help="quanti volontari delle righe nuove sono davvero al primo intervento "
                         "di quell'anno (solo se lo script lo chiede; ripetibile)")
    a = ap.parse_args()
    dichiarati = nuovi_dichiarati(a.volontari_nuovi)
    if not os.path.exists(a.xlsx):
        sys.exit(f"File non trovato: {a.xlsx}")

    wb = openpyxl.load_workbook(a.xlsx, read_only=True, data_only=True)
    print(f"Export: {os.path.basename(a.xlsx)}")
    data, escluse, col = gen.leggi_rapporti(wb)
    if not data:
        sys.exit("Nessun rapporto approvato nell'export. Nessun file scritto.")

    def chiave(r):
        return gen.chiave_numero(col(r, "Numero"))

    contati, annullati = gen.registro_da_file()
    if not contati:
        sys.exit(f"{gen.REGISTRO} manca: serve un export completo (genera-open-data-interventi.py). "
                 "Nessun file scritto.")
    non_approvati = {chiave(r) for rr in escluse.values() for r in rr}
    presenti = {chiave(r) for r in data} | non_approvati
    tutti = set().union(*contati.values())
    anni = gen.righe_per_anno(data, col)
    if tutti & non_approvati:
        sys.exit("Rapporti già conteggiati che ora non sono approvati: "
                 + gen.elenco_numeri(tutti & non_approvati)
                 + ". Il delta non può toglierli: serve un export completo "
                 "(genera-open-data-interventi.py). Nessun file scritto.")
    spostati = {chiave(r) for anno, rr in anni.items() for r in rr
                if chiave(r) in tutti - contati.get(anno, set())}
    if spostati:
        sys.exit("Rapporti già conteggiati in un altro anno: " + gen.elenco_numeri(spostati)
                 + ". Serve un export completo dei due anni (genera-open-data-interventi.py). "
                 "Nessun file scritto.")
    if not any(m for anno in anni for m in gen.mancanti(anno, presenti, contati, annullati)):
        sys.exit("L'export contiene per intero gli anni che tocca: è COMPLETO.\n"
                 "Usa scripts/genera-open-data-interventi.py, che ricalcola tutto. Nessun file scritto.")

    # Un numero mai visto e assente dall'export può essere un intervento approvato:
    # senza saperlo, i suoi giorni uscirebbero come giorni senza interventi. I
    # numeri sotto l'ultimo conteggiato sono già stati controllati.
    ignoti = set()
    for anno in anni:
        visto = max((n for a, n in contati.get(anno, ()) if a == anno), default=0)
        ignoti |= {k for k in gen.mancanti(anno, presenti, contati, annullati)[1] if k[1] > visto}
    if ignoti:
        sys.exit("Rapporti di cui non si conosce lo stato, assenti dall'export: " + gen.elenco_numeri(ignoti)
                 + ". Serve un export dal 1° gennaio di quell'anno (genera-open-data-interventi.py, con "
                 "--rapporto-annullato se il Gruppo conferma che sono annullati). Nessun file scritto.")

    # ---------- un anno alla volta: si calcola tutto, poi si scrive ----------
    pronti, registro = [], {k: set(v) for k, v in contati.items()}
    for anno, righe in anni.items():
        nuove = [r for r in righe if chiave(r) not in tutti]
        vecchie = [r for r in righe if chiave(r) in tutti]
        print(f"\n{anno}: righe nuove (approvate e non ancora conteggiate): {len(nuove)}")
        if not nuove:
            continue
        # Con le voci piccole riunite il pubblicato non basta per sommarci altro.
        if gen.protetto(anno):
            if any(gen.mancanti(anno, presenti, contati, annullati)):
                sys.exit(f"I dati del {anno} riuniscono le voci piccole e non si possono aggiornare per "
                         f"somma: serve un export che parta dal 1° gennaio {anno}. Nessun file scritto.")
            nuove = righe
        for r in nuove:
            print(f"  - {gen.numero(r, col)}  {col(r, 'Data Inizio')}  {gen.tipologia(r, col)}")
        d = gen.misura_righe(nuove, col)
        date = [gen.parse_data_it(col(r, "Data Inizio")) for r in nuove]
        d_attivi, d_presenze = gen.conta_volontari(nuove, col)
        ultimo = gen.ultimo_numero(nuove, col)
        base = None if gen.protetto(anno) else base_pubblicata(anno, contati)
        if base is None:
            m, attivi, presenze, agg = d, d_attivi, d_presenze, gen.grafici_vuoti()
        else:
            pub, agg = base
            stat = pub["statistiche-interventi"]
            v, vv = stat["dati"], pub["statistiche-volontari"]["dati"]
            # volontari: chi compare SOLO nelle righe nuove?
            nomi_vecchie = set().union(*[gen.persone(col(r, "Utenti")) for r in vecchie])
            mai_visti = len(set().union(*[gen.persone(col(r, "Utenti")) for r in nuove]) - nomi_vecchie)
            if mai_visti and anno not in dichiarati:
                sys.exit(f"\n{mai_visti} volontari compaiono SOLO nelle righe nuove del {anno} e non "
                         f"altrove in questo export: non posso sapere se erano già conteggiati.\n"
                         f"Rilancia con --volontari-nuovi {anno}=N (quanti sono davvero al primo "
                         "intervento dell'anno; 0 se erano già attivi). Nessun file scritto.")
            if dichiarati.get(anno, 0) > mai_visti:
                sys.exit(f"--volontari-nuovi {anno}={dichiarati[anno]}, ma quelli da chiarire sono "
                         f"{mai_visti}. Nessun file scritto.")
            tip = {x["tipologia"]: x["numero_interventi"] for x in pub["interventi-per-tipologia"]["dati"]}
            mez = {x["automezzo"]: x["interventi"] for x in pub["automezzi-impiegati"]["dati"]}
            m = {"n": v["Interventi registrati"] + d["n"],
                 "con_mezzo": v["Interventi con automezzo"] + d["con_mezzo"],
                 # nel pubblicato non ci sono targhe: è nuova un'etichetta mai vista
                 "distinti": v["Automezzi impiegati (distinti)"] + len(set(d["mez"]) - set(mez)),
                 "ore": round(v["Ore di intervento totali"] + d["min"] / 60, 1),
                 "km": v["Chilometri percorsi totali"] + d["km"],
                 "tip": Counter(tip) + d["tip"], "mez": Counter(mez) + d["mez"]}
            attivi = vv["Volontari con almeno un intervento"] + dichiarati.get(anno, 0)
            presenze = vv["Presenze dei volontari agli interventi"] + d_presenze
            date += [datetime.date.fromisoformat(stat["periodo"][k]) for k in ("dal", "al")]
            ultimo = max(ultimo, stat["periodo"]["ultimo_numero"], key=gen.chiave_numero)
            for k, prima in list(v.items())[1:] + list(vv.items()):
                print(f"  {k:<40} prima {prima}")
            print("  nota: le ore ereditano ±0,1 h di arrotondamento dal totale pubblicato.")
        for r in nuove:
            gen.aggiungi_grafico(agg, gen.record_grafico(r, col))
        x = gen.componi_anno(anno, gen.periodo_anno(anno, date, ultimo), m, attivi, presenze, agg)
        for k, dopo in x["interventi"] + x["volontari"]:
            print(f"  {k:<40} ora   {dopo}")
        pronti.append(x)
        registro.setdefault(anno, set()).update(chiave(r) for r in nuove)

    if not pronti:
        print("\nNiente da aggiungere: dataset già aggiornato.")
        return
    if a.dry_run:
        print("\n--dry-run: nessun file scritto.")
        return
    for x in pronti:
        gen.scrivi_anno(x)
    gen.scrivi_registro(registro, annullati)
    print("\nDataset aggiornati per delta. Il file .xlsx NON va committato.")


if __name__ == "__main__":
    main()
