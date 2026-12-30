#!/usr/bin/env python3
"""Aggiorna gli OPEN DATA degli interventi partendo da un export PARZIALE.

Complemento di genera-open-data-interventi.py, che ricalcola tutto da un
export CUMULATIVO (dall'adozione del gestionale). Quando l'export scaricato è
FILTRATO a un periodo (es. solo l'ultimo mese), quello script sovrascriverebbe
i totali pubblicati con un sottoinsieme, cancellando i mesi precedenti.

Questo script fa il contrario: prende i dataset GIÀ PUBBLICATI in
static/open-data/ e vi AGGIUNGE le sole righe nuove dell'export parziale
(il "delta"), con la stessa logica di aggregazione del generatore. Lo stesso
vale per data/open_data_interventi.json, i dati dei grafici interattivi della
pagina /open-data/ (per giorno e per mese), con le funzioni del generatore.

Uso:  python3 scripts/aggiorna-open-data-delta.py <export-parziale.xlsx> [--dry-run]
                                                   [--volontari-nuovi N]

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
    SOLO nelle righe nuove, lo script si ferma e chiede `--volontari-nuovi N`
    (quanti di loro sono davvero al primo intervento: lo sa solo chi conosce
    il Gruppo). Mai stimare: meglio fermarsi.
  - "Ore di intervento totali": il pubblicato è arrotondato al decimo; sommando
    il delta si eredita un'incertezza di ±0,1 h, che si azzera al primo export
    cumulativo. Documentato, non nascosto.

Guardie
  - se l'export copre già l'inizio del periodo pubblicato è CUMULATIVO: lo
    script rifiuta e rimanda a genera-open-data-interventi.py;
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
import json
import os
import sys
from collections import Counter

try:
    import openpyxl
except ImportError:
    sys.exit("Serve openpyxl:  pip install --break-system-packages openpyxl")

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
gen = importlib.import_module("genera-open-data-interventi")   # stessa logica
OUT = gen.OUT


def carica(nome):
    with open(os.path.join(OUT, nome + ".json"), encoding="utf-8") as fp:
        return json.load(fp)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("xlsx", help="export PARZIALE del gestionale (.xlsx)")
    ap.add_argument("--dry-run", action="store_true",
                    help="mostra il delta e i nuovi totali senza scrivere")
    ap.add_argument("--volontari-nuovi", type=int, default=None,
                    help="quanti volontari delle righe nuove sono davvero al "
                         "primo intervento (richiesto solo se lo script lo chiede)")
    a = ap.parse_args()
    if not os.path.exists(a.xlsx):
        sys.exit(f"File non trovato: {a.xlsx}")

    # ---------- pubblicato ----------
    stat = carica("statistiche-interventi")
    tip_pub = carica("interventi-per-tipologia")
    mez_pub = carica("automezzi-impiegati")
    vol_pub = carica("statistiche-volontari")
    periodo = stat["periodo"]
    dal_pub = datetime.date.fromisoformat(periodo["dal"])
    al_pub = datetime.date.fromisoformat(periodo["al"])
    ultimo_pub = periodo.get("ultimo_numero")
    print(f"Pubblicato: dal {dal_pub} al {al_pub}"
          + (f", ultimo intervento {ultimo_pub}" if ultimo_pub else "")
          + f" — {stat['dati']['Interventi registrati']} interventi")

    # ---------- export ----------
    wb = openpyxl.load_workbook(a.xlsx, read_only=True, data_only=True)
    print(f"Export: {os.path.basename(a.xlsx)}")
    data, escluse, col = gen.leggi_rapporti(wb)
    date_exp = [d for d in (gen.parse_data_it(col(r, "Data Inizio")) for r in data) if d]
    if not date_exp:
        sys.exit("Nessun rapporto approvato con data leggibile nell'export. Nessun file scritto.")
    print(f"  approvati dal {min(date_exp)} al {max(date_exp)}")

    if min(date_exp) <= dal_pub:
        sys.exit("L'export copre già l'inizio del periodo pubblicato: è CUMULATIVO.\n"
                 "Usa scripts/genera-open-data-interventi.py, che ricalcola tutto.")

    # ---------- righe nuove ----------
    contati = gen.registro_da_file()
    if contati is None or len(contati) != stat["dati"]["Interventi registrati"]:
        sys.exit(f"{gen.REGISTRO} manca o non conta gli stessi interventi dei dataset pubblicati: "
                 "serve un export cumulativo (genera-open-data-interventi.py). Nessun file scritto.")

    def chiave(r):
        return gen.chiave_numero(col(r, "Numero"))

    ritirati = contati & {chiave(r) for rr in escluse.values() for r in rr}
    if ritirati:
        sys.exit("Rapporti già conteggiati che ora non sono approvati: " + gen.elenco_numeri(ritirati)
                 + ". Il delta non può toglierli: serve un export cumulativo "
                 "(genera-open-data-interventi.py). Nessun file scritto.")
    nuove = [r for r in data if chiave(r) not in contati]
    vecchie = [r for r in data if chiave(r) in contati]
    print(f"Righe nuove (approvate e non ancora conteggiate): {len(nuove)}")
    if not nuove:
        print("Niente da aggiungere: dataset già aggiornato.")
        return
    for r in nuove:
        print(f"  - {col(r, 'Numero')}  {col(r, 'Data Inizio')}  "
              f"{col(r, 'Tipologia evento') or col(r, 'Motivo')}")

    # ---------- delta ----------
    d_min = sum(gen.minuti(col(r, "Durata")) for r in nuove)
    d_km = 0.0
    for r in nuove:
        ini = [float(t) for t in __import__("re").findall(
            r"\d+(?:[.,]\d+)?", str(col(r, "Km iniziali") or "").replace(",", "."))]
        fin = [float(t) for t in __import__("re").findall(
            r"\d+(?:[.,]\d+)?", str(col(r, "Km finali") or "").replace(",", "."))]
        for x, y in zip(ini, fin):
            if y >= x:
                d_km += y - x
    d_tip = Counter()
    d_veic = Counter()
    d_con_mezzo = 0
    for r in nuove:
        t = str(col(r, "Tipologia evento") or "").strip()
        if t in ("", "-", "None"):
            t = " ".join(str(col(r, "Motivo") or "").split())
        t = gen.TIPOLOGIE_NORMALIZZATE.get(t, t)
        d_tip[t or "Non classificato"] += 1
        mezzi = gen.automezzi(col(r, "Veicoli"))
        if mezzi:
            d_con_mezzo += 1
            for et in {e for e, _ in mezzi}:
                d_veic[et] += 1
    d_presenze = sum(len(gen.persone(col(r, "Utenti"))) for r in nuove)

    # automezzi distinti: etichette mai viste nel pubblicato
    etichette_pub = {x["automezzo"] for x in mez_pub["dati"]}
    veic_nuovi = sorted(set(d_veic) - etichette_pub)

    # volontari: chi compare SOLO nelle righe nuove?
    nomi_nuove = set().union(*[gen.persone(col(r, "Utenti")) for r in nuove])
    nomi_vecchie = set().union(*[gen.persone(col(r, "Utenti")) for r in vecchie]) if vecchie else set()
    mai_visti = sorted(nomi_nuove - nomi_vecchie)
    if mai_visti and a.volontari_nuovi is None:
        sys.exit(f"\n{len(mai_visti)} volontari compaiono SOLO nelle righe nuove e non "
                 f"altrove in questo export: non posso sapere se erano già conteggiati.\n"
                 f"Rilancia con --volontari-nuovi N (quanti sono davvero al primo "
                 f"intervento; 0 se erano già attivi prima del periodo dell'export).")
    vol_nuovi = a.volontari_nuovi or 0

    # ---------- nuovi totali ----------
    v = stat["dati"]
    ore = round(v["Ore di intervento totali"] + d_min / 60, 1)
    al_new = max(max(date_exp), al_pub)
    ultimo_new = max([gen.ultimo_numero(nuove, col)] + ([ultimo_pub] if ultimo_pub else []),
                     key=gen.chiave_numero)
    periodo_new = {"dal": periodo["dal"], "al": al_new.isoformat(),
                   "ultimo_numero": ultimo_new}
    label = (f"dal {dal_pub.day} {gen.MESI_NOME[dal_pub.month]} {dal_pub.year} "
             f"al {al_new.day} {gen.MESI_NOME[al_new.month]} {al_new.year}")

    stat_new = [
        ("Periodo (provvisorio)", label),
        ("Interventi registrati", v["Interventi registrati"] + len(nuove)),
        ("Interventi con automezzo", v["Interventi con automezzo"] + d_con_mezzo),
        ("Automezzi impiegati (distinti)", v["Automezzi impiegati (distinti)"] + len(veic_nuovi)),
        ("Ore di intervento totali", ore),
        ("Chilometri percorsi totali", v["Chilometri percorsi totali"] + int(d_km)),
    ]
    tip = {x["tipologia"]: x["numero_interventi"] for x in tip_pub["dati"]}
    for k, n in d_tip.items():
        tip[k] = tip.get(k, 0) + n
    mez = {x["automezzo"]: x["interventi"] for x in mez_pub["dati"]}
    for k, n in d_veic.items():
        mez[k] = mez.get(k, 0) + n
    vv = vol_pub["dati"]
    vol_new = [
        ("Volontari con almeno un intervento", vv["Volontari con almeno un intervento"] + vol_nuovi),
        ("Presenze dei volontari agli interventi", vv["Presenze dei volontari agli interventi"] + d_presenze),
    ]

    print("\nDelta e nuovi totali:")
    for (k, nuovo), vecchio in zip(stat_new[1:], list(v.values())[1:]):
        print(f"  {k:<32} {vecchio:>8} -> {nuovo}")
    for k, nuovo in vol_new:
        print(f"  {k:<32} {vv[k]:>8} -> {nuovo}")
    print(f"  tipologie: {dict(d_tip)}")
    print(f"  automezzi: {dict(d_veic)}" + (f"  (NUOVI: {veic_nuovi})" if veic_nuovi else ""))
    if mai_visti:
        print(f"  volontari visti solo nelle righe nuove: {len(mai_visti)} "
              f"-> conteggiati come nuovi: {vol_nuovi}")
    print("  nota: le ore ereditano ±0,1 h di arrotondamento dal totale pubblicato.")

    # Una data di inizio che non si legge ferma tutto, anche con --dry-run e
    # anche senza il file dei grafici: il generatore farebbe lo stesso, e un
    # intervento senza giorno non deve entrare nei dataset pubblicati.
    illeggibili = gen.senza_data(nuove, col)
    if illeggibili:
        sys.exit("Data di inizio non leggibile negli interventi " + ", ".join(illeggibili)
                 + ": correggi il registro e riesporta. Nessun file scritto.")

    # Grafici interattivi di /open-data/ (stessa somma, per giorno e per mese):
    # si costruiscono e si controllano PRIMA di scrivere qualunque file, anche
    # con --dry-run. Se il file dei grafici non torna con i dataset pubblicati,
    # ci si ferma e nessun file viene toccato.
    g = None
    if os.path.exists(gen.DATI_GRAFICI):
        try:
            agg = gen.grafici_da_file()
        except (OSError, ValueError, KeyError, TypeError, IndexError) as e:
            sys.exit(f"{gen.DATI_GRAFICI} non si legge ({e}): rigeneralo con un export cumulativo "
                     "(genera-open-data-interventi.py). Nessun file scritto.")
        prima = sum(x["n"] for x in agg["giorni"].values())
        if prima != v["Interventi registrati"]:
            sys.exit(f"{gen.DATI_GRAFICI} conta {prima} interventi, i dataset pubblicati "
                     f"{v['Interventi registrati']}: rigeneralo con un export cumulativo. Nessun file scritto.")
        for r in nuove:
            gen.aggiungi_grafico(agg, gen.record_grafico(r, col))
        g = gen.costruisci_grafici(agg, periodo_new)
        problemi = gen.controlla_grafici(g, v["Interventi registrati"] + len(nuove), tip, mez)
        if problemi:
            sys.exit("Grafici non coerenti con i dataset (" + "; ".join(problemi) + "). Nessun file scritto.")
        print("  grafici: coerenti con i nuovi totali.")

    if a.dry_run:
        print("\n--dry-run: nessun file scritto.")
        return

    gen.write_kv("statistiche-interventi", stat_new, periodo_new)
    gen.write_rows("interventi-per-tipologia", ["tipologia", "numero_interventi"],
                   sorted(([k, n] for k, n in tip.items()), key=lambda x: -x[1]), periodo_new)
    gen.write_rows("automezzi-impiegati", ["automezzo", "interventi"],
                   sorted(([k, n] for k, n in mez.items()), key=lambda x: -x[1]), periodo_new)
    gen.write_kv("statistiche-volontari", vol_new, periodo_new)
    if g:
        gen.scrivi_grafici(g)
    else:
        print(f"  {gen.DATI_GRAFICI} assente: i grafici si creano con un export cumulativo "
              "(genera-open-data-interventi.py).")
    gen.scrivi_registro(contati | {chiave(r) for r in nuove})
    print("\nDataset aggiornati per delta. Il file .xlsx NON va committato.")


if __name__ == "__main__":
    main()
