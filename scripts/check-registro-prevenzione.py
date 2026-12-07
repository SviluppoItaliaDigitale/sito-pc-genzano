#!/usr/bin/env python3
"""Controlla che ogni allerta chiusa abbia la sua voce nel registro della prevenzione.

Nasce il 07/12/2026. Il registro (/registro-prevenzione/, dati in
data/registro_prevenzione.yaml) si era fermato al 10 settembre 2026 mentre da
allora si erano chiuse dieci allerte, tre arancioni: la regola 06 («a chiusura
di ogni allerta si aggiunge una voce») era scritta, ma nessun controllo la
verificava.

Come funziona: legge dalla storia git le versioni di data/allerta.json, trova
ogni periodo in cui `livello` non era verde e il commit che lo riporta a verde
(la chiusura), poi cerca nel registro una voce con `data_evento` compresa fra il
giorno prima dell'apertura e il giorno della chiusura. Le chiusure degli ultimi
TOLLERANZA giorni non si segnalano ancora: c'è il tempo di scrivere la voce.
Un ritorno a verde seguito da una nuova allerta entro RIUNIONE ore (un'ora di
verde fra due bollettini, le riletture notturne) conta come un'allerta sola.

Uso:
  python3 scripts/check-registro-prevenzione.py              # ultimi 90 giorni
  python3 scripts/check-registro-prevenzione.py --giorni 30
Solo stdlib e git. Exit code = numero di allerte chiuse senza voce; 100 se la
storia git non copre il periodo (checkout poco profondo): un controllo che non
legge la sua fonte non chiude in verde (regola guasti.md, punto 1).
"""
import argparse
import datetime
import json
import re
import subprocess
import sys

ALLERTA = "data/allerta.json"
REGISTRO = "data/registro_prevenzione.yaml"
TOLLERANZA = 3  # giorni concessi per scrivere la voce dopo la chiusura
RIUNIONE = 12   # ore: una riapertura entro questo tempo continua la stessa allerta


def giorno_italiano(iso):
    """Data italiana (CET/CEST) di un timestamp ISO del commit."""
    t = datetime.datetime.fromisoformat(iso.replace("Z", "+00:00"))
    utc = t.astimezone(datetime.timezone.utc)
    # ora legale: dall'ultima domenica di marzo all'ultima di ottobre, alle 01:00 UTC
    def ultima_domenica(anno, mese):
        d = datetime.datetime(anno, mese + 1, 1, 1, tzinfo=datetime.timezone.utc) - datetime.timedelta(days=1)
        return d - datetime.timedelta(days=(d.weekday() + 1) % 7)
    legale = ultima_domenica(utc.year, 3) <= utc < ultima_domenica(utc.year, 10)
    return (utc + datetime.timedelta(hours=2 if legale else 1)).date()


def ore_fra(a, b):
    ta = datetime.datetime.fromisoformat(a.replace("Z", "+00:00"))
    tb = datetime.datetime.fromisoformat(b.replace("Z", "+00:00"))
    return (tb - ta).total_seconds() / 3600


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, text=True, check=True).stdout


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--giorni", type=int, default=90)
    a = ap.parse_args()
    oggi = datetime.date.today()
    inizio = oggi - datetime.timedelta(days=a.giorni)

    righe = git("log", "--reverse", "--format=%H %cI", f"--since={inizio.isoformat()}", "--", ALLERTA).split("\n")
    commit = [r.split(" ", 1) for r in righe if r.strip()]
    if not commit:
        print(f"::error::Nessun commit di {ALLERTA} dal {inizio}: la storia git non copre il periodo.")
        return 100
    # Se la storia è troncata (checkout poco profondo) il primo commit letto è molto dopo l'inizio.
    if git("rev-parse", "--is-shallow-repository").strip() == "true":
        primo = giorno_italiano(commit[0][1])
        if (primo - inizio).days > 7:
            print(f"::error::Storia git poco profonda: il primo commit di {ALLERTA} letto è del {primo}, "
                  f"ma il controllo parte dal {inizio}. Serve fetch-depth: 0.")
            return 100

    # Con un checkout parziale (filter: blob:none) un solo `git log -p` scarica in
    # blocco le versioni del file, invece di una richiesta per ogni `git show`.
    subprocess.run(["git", "log", "-p", "--format=%H", f"--since={inizio.isoformat()}", "--", ALLERTA],
                   capture_output=True, text=True)

    # Periodi di allerta: apertura (primo commit non verde) e chiusura (primo commit verde dopo).
    periodi, aperto = [], None
    for sha, quando in commit:
        try:
            livello = json.loads(git("show", f"{sha}:{ALLERTA}")).get("livello", "verde")
        except (subprocess.CalledProcessError, json.JSONDecodeError):
            continue
        livello = (livello or "verde").strip().lower()
        if livello != "verde" and aperto is None:
            # Riapertura entro RIUNIONE ore dalla chiusura (es. verde per un'ora fra
            # due bollettini, o rilettura notturna): è la stessa allerta.
            if periodi and ore_fra(periodi[-1][1][1], quando) <= RIUNIONE:
                aperto = periodi.pop()[0]
            else:
                aperto = (sha, quando, livello)
        elif livello == "verde" and aperto is not None:
            periodi.append((aperto, (sha, quando)))
            aperto = None

    voci = sorted(datetime.date.fromisoformat(d) for d in
                  re.findall(r'^\s*-\s*data_evento:\s*"?(\d{4}-\d{2}-\d{2})', open(REGISTRO, encoding="utf-8").read(), re.M))

    mancanti, coperti = [], 0
    for (sa, qa, liv), (sc, qc) in periodi:
        da, a_ = giorno_italiano(qa), giorno_italiano(qc)
        if (oggi - a_).days <= TOLLERANZA:
            print(f"… allerta {liv} dal {da} chiusa il {a_}: entro i {TOLLERANZA} giorni per scrivere la voce")
            continue
        if any(da - datetime.timedelta(days=1) <= v <= a_ for v in voci):
            coperti += 1
            continue
        mancanti.append(f"- allerta {liv} dal {da} al {a_} — apertura {sa[:9]}, chiusura {sc[:9]}")

    if aperto:
        print(f"… allerta {aperto[2]} in corso dal {giorno_italiano(aperto[1])} ({aperto[0][:9]})")
    print(f"Periodo controllato: dal {inizio} a oggi. Allerte chiuse con la voce nel registro: {coperti}.")
    if mancanti:
        print(f"Allerte chiuse senza voce nel registro ({len(mancanti)}):")
        print("\n".join(mancanti))
    else:
        print("✅ Ogni allerta chiusa ha la sua voce nel registro della prevenzione.")
    return min(len(mancanti), 99)


if __name__ == "__main__":
    sys.exit(main())
