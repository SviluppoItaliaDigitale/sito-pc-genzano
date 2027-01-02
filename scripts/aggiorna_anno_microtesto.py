#!/usr/bin/env python3
"""Anno del microtesto nelle pagine statiche che lo hanno scritto a mano: lo porta a quello corrente, ora di Roma.

Richiesta di Alessandro del 30/12/2026: «Accertati che l'anno 2026 cambi in 2027», «Fai uno script automatico che
cambia». Gira a ogni pubblicazione sulla copia costruita (public/), prima dell'indice di ricerca e del manifesto delle
impronte (.github/actions/prepara-build): i sorgenti in git restano come sono e il 1° gennaio cambia da solo.

Tocca solo i file di PAGINE e, dentro, solo il modello indicato. Mai un «2026» fuori da lì: fonti, date, revisioni delle
schede, archivi. Un file o un modello che non si trova più è un errore (uscita 1), non un silenzio.

  python3 scripts/aggiorna_anno_microtesto.py --radice public                    # aggiorna
  python3 scripts/aggiorna_anno_microtesto.py --radice public --controlla        # non scrive; uscita 1 se un anno è vecchio
  python3 scripts/aggiorna_anno_microtesto.py --radice COPIA --data 2027-01-01   # con un'altra data
  python3 scripts/aggiorna_anno_microtesto.py --sorgenti   # cerca nei file in git pagine nuove con l'anno scritto a mano
  python3 scripts/aggiorna_anno_microtesto.py --prova      # casi limite su una copia temporanea

Le immagini hanno l'anno dentro i pixel: lo mette il generatore dalla data dell'articolo (scripts/microtesto_cornice.py)
e lo controlla scripts/check-anno-cornice.py."""
import argparse
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from anno_grafica import anno  # noqa: E402

REPO = Path(__file__).resolve().parent.parent

# Pagina (percorso nel sito) → modello: gruppo 1, anno, gruppo 2.
MICROTESTO = re.compile(r"(Protezione Civile Genzano di Roma · protezionecivilegenzano\.it · )(20\d\d)( · )")
PAGINE = {
    "giochi/campo-accoglienza/index.html": MICROTESTO,
    "giochi/pronto-intervento/index.html": MICROTESTO,
    "giochi/citta-dell-emergenza/index.html": MICROTESTO,
    "giochi/primaria/oasi-calma/index.html": re.compile(r"(© )(20\d\d)( · Protezione Civile Genzano di Roma)"),
}

# Un anno accanto al nome, al sito del Gruppo o al ©: così si riconosce una pagina nuova da mettere in PAGINE.
SOSPETTO = r"(protezionecivilegenzano\.it|Genzano di Roma) *(·|&middot;) *20[0-9][0-9] *(·|&middot;)|(©|&copy;) *20[0-9][0-9]"

# Anni scritti a mano o fissi che NON si cambiano, con il motivo.
ECCEZIONI = {
    "static/images/meteo-lazio.svg": "rifatta più volte al giorno da genera-meteo-lazio.py, con l'anno di Roma",
    "static/images/meteo-lazio-animata.svg": "rifatta più volte al giorno da genera-meteo-animazione.py, con l'anno di Roma",
}
# Restano fuori anche, perché dicono quando un documento è stato fatto e non l'anno in corso: «rev. 2026» e
# «Rev. 03 · Ottobre 2026» delle schede stampabili (revisione); l'anno delle presentazioni LIM (campo `aggiornato`);
# la data fissa dei file negli ZIP; le immagini, i PDF e i video già pubblicati nel 2026.


def aggiorna(radice: Path, atteso: int, controlla: bool = False) -> tuple[int, list[str]]:
    """Ritorna (anni cambiati o da cambiare, problemi)."""
    cambi, problemi = 0, []
    for nome, modello in PAGINE.items():
        f = radice / nome
        if not f.is_file():
            problemi.append(f"{nome}: il file non c'è")
            continue
        testo = f.read_bytes().decode("utf-8")   # byte: i fine riga restano com'erano
        anni = [m[2] for m in modello.finditer(testo)]
        if not anni:
            problemi.append(f"{nome}: il microtesto con l'anno non si trova più")
            continue
        vecchi = sum(a != str(atteso) for a in anni)
        if not vecchi:
            continue
        cambi += vecchi
        print(f"{'da aggiornare' if controlla else 'aggiornato'}: {nome}, {vecchi} volte → {atteso}")
        if not controlla:
            f.write_bytes(modello.sub(rf"\g<1>{atteso}\g<3>", testo).encode("utf-8"))
    return cambi, problemi


def sorgenti() -> list[str]:
    r = subprocess.run(["git", "grep", "-lIE", SOSPETTO, "--", "static", "content", "themes", "*.html", "*.css", "*.js",
                        "*.svg", ":(exclude,glob)**/vendor/**", ":!*.json", ":!*.txt",
                        ":!*.csv"], cwd=REPO, capture_output=True, text=True)
    if r.returncode > 1:
        return [f"git grep non riuscito: {r.stderr.strip()}"]
    noti = {f"static/{p}" for p in PAGINE} | set(ECCEZIONI)
    return [f"{f}: anno scritto a mano; va messo in PAGINE o, se è storico, in ECCEZIONI con il motivo"
            for f in r.stdout.split("\n") if f and f not in noti]


def prova() -> int:
    male = []
    with tempfile.TemporaryDirectory() as t:
        radice = Path(t)
        for nome in PAGINE:
            (radice / nome).parent.mkdir(parents=True)
            (radice / nome).write_bytes((REPO / "static" / nome).read_bytes())

        def passo(data, attesi_cambi, titolo):
            cambi, problemi = aggiorna(radice, anno(data))
            dopo, _ = aggiorna(radice, anno(data), controlla=True)
            ok = not problemi and dopo == 0 and (cambi > 0) == attesi_cambi
            print("OK " if ok else "NO ", titolo, f"({cambi} anni cambiati)")
            if not ok:
                male.append(titolo)

        aggiorna(radice, 2026)
        base = {n: (radice / n).read_bytes() for n in PAGINE}
        passo("2026-12-31T23:59:59+01:00", False, "31/12/2026 23:59: resta 2026")
        passo("2027-01-01T00:00:00+01:00", True, "01/01/2027 00:00: diventa 2027")
        passo("2027-01-01T00:00:00+01:00", False, "secondo giro: nessun cambio")
        for n in PAGINE:   # cambia solo l'anno del microtesto
            if PAGINE[n].sub(r"\g<1>2026\g<3>", (radice / n).read_bytes().decode()).encode() != base[n]:
                male.append(f"{n}: è cambiato altro oltre all'anno")
        passo("2027-12-31T23:00:00Z", True, "01/01/2028 00:00 a Roma (23:00 UTC): diventa 2028")
        passo("2028-01-01", False, "secondo giro del 2028: nessun cambio")
        uno = next(iter(PAGINE))
        (radice / uno).write_text("pagina senza microtesto")
        if not aggiorna(radice, 2028)[1]:
            male.append("un microtesto sparito doveva essere un problema")
    for m in male:
        print("PROVA FALLITA:", m)
    return 1 if male else 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--radice", type=Path, help="cartella del sito costruito (public)")
    ap.add_argument("--data", help="data di pubblicazione; senza, adesso a Roma")
    ap.add_argument("--controlla", action="store_true", help="non scrive; uscita 1 se un anno non è quello atteso")
    ap.add_argument("--sorgenti", action="store_true", help="cerca pagine in git con l'anno a mano fuori dall'elenco")
    ap.add_argument("--prova", action="store_true")
    a = ap.parse_args()
    if a.prova:
        return prova()
    if not a.radice and not a.sorgenti:
        ap.error("indica --radice, --sorgenti o --prova")
    problemi, cambi = [], 0
    if a.sorgenti:
        problemi += sorgenti()
    if a.radice:
        cambi, altri = aggiorna(a.radice, anno(a.data), a.controlla)
        problemi += altri
        print(f"Anno del microtesto {anno(a.data)}: {len(PAGINE)} pagine, "
              f"{cambi} anni {'da cambiare' if a.controlla else 'cambiati'}")
    for p in problemi:
        print(f"PROBLEMA: {p}")
    return 1 if problemi or (a.controlla and cambi) else 0


if __name__ == "__main__":
    sys.exit(main())
