#!/usr/bin/env python3
"""Inventario dei giochi: ogni gioco pubblicato deve trovarsi nell'area /giochi/ (ricerca, filtri, schede), e ogni scheda deve portare a una pagina vera.

Confronta le pagine che ci sono davvero (static/giochi, static/abili-a-proteggere, quiz e piattaforma formativa) con l'elenco unico
static/giochi/arena/giochi.js, e controlla che non divergano da lui: CATALOGO dei badge (progressione.js), indici per età, indice di
Abili a proteggere, schede in evidenza dell'Arena, catalogo informativo (content/catalogo-giochi/).

Uso: python3 scripts/inventario-giochi.py            conteggi e controllo (esce con 1 se qualcosa manca): gira in validate-pr.yml
     python3 scripts/inventario-giochi.py --elenco   anche una riga per gioco
     python3 scripts/inventario-giochi.py --prova    prova del controllo: toglie una voce alla volta e verifica che se ne accorga
"""
import html
import json
import re
import sys
from collections import Counter
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
STATIC = REPO / "static"
FASCE = ("infanzia", "primaria", "ragazzi")
# Cartelle di static/giochi che non sono giochi: file comuni, elenco e ricerca, motore dei simulatori
SERVIZIO = {"assets", "arena", "motore-castelli"}
ALTRE = ("quizpc", "formazionepc")  # quiz e scenari fuori da static/giochi


def piana(t: str) -> str:
    return " ".join(html.unescape(re.sub(r"<[^>]+>", " ", t)).replace("’", "'").split())


def leggi_elenco() -> dict:
    t = (STATIC / "giochi/arena/giochi.js").read_text(encoding="utf-8")
    return json.loads(t[t.index("= {") + 2:t.rindex("}") + 1])


def pagine() -> set:
    """Indirizzi dei giochi presenti sul disco, relativi a static/. Le pagine di solo rinvio non contano."""
    cartelle = [d for d in (STATIC / "giochi").iterdir() if d.is_dir() and d.name not in SERVIZIO and d.name not in FASCE]
    for f in FASCE:
        cartelle += [d for d in (STATIC / "giochi" / f).iterdir() if d.is_dir() and d.name != "assets"]
    cartelle += [d for d in (STATIC / "abili-a-proteggere").iterdir() if d.is_dir() and d.name != "img"]
    cartelle += [STATIC / a for a in ALTRE]
    return {d.relative_to(STATIC).as_posix() for d in cartelle
            if (d / "index.html").exists() and 'http-equiv="refresh"' not in (d / "index.html").read_text(encoding="utf-8")}


def percorso(url: str) -> str:
    """Da «infanzia/x/» o «../abili-a-proteggere/x/» (relativi a /giochi/) al percorso del sito senza barre."""
    return url[3:].strip("/") if url.startswith("../") else "giochi/" + url.strip("/")


def controlla(dati: dict) -> list:
    errori, giochi = [], dati["giochi"]
    eta, tipi, temi = ({v[0] for v in dati[k]} for k in ("eta", "tipi", "temi"))
    sul_disco, in_area = pagine(), {percorso(g["url"]) for g in giochi}
    for p in sorted(sul_disco - in_area):
        errori.append(f"/{p}/ è pubblicato ma non si trova da /giochi/: aggiungi la sua riga in static/giochi/arena/giochi.js")
    for chiave in ("id", "url"):
        errori += [f"{chiave} doppio nell'elenco: {k}" for k, n in Counter(g[chiave] for g in giochi).items() if n > 1]
    for g in giochi:
        p, chi = percorso(g["url"]), g["id"]
        if p not in sul_disco and not any((REPO / "content" / p / n).exists() for n in ("_index.md", "index.md")):
            errori.append(f"{chi}: /{p}/ non esiste")
        # Ogni scheda ha la sua illustrazione, mai il simbolo bianco su fondo blu (Alessandro, 01/01/2027)
        if not g.get("img") or not (STATIC / "giochi" / g["img"]).resolve().exists():
            errori.append(f"{chi}: manca l'illustrazione della scheda ({g.get('img') or 'campo img vuoto'})")
        mancano = [k for k in ("nome", "fascia", "eta", "anni", "filtri", "tipo", "temi", "testo", "parole", "icona") if not g.get(k) and k != "parole"]
        if mancano:
            errori.append(f"{chi}: campi vuoti: {', '.join(mancano)}")
            continue
        if g["tipo"] not in tipi or not set(g["temi"]) <= temi or not set(g["filtri"]) <= eta or len(g["anni"]) != 2:
            errori.append(f"{chi}: tipo, temi, filtri o anni non previsti in testa a giochi.js")
        if len(g["testo"]) > 115:
            errori.append(f"{chi}: descrizione di {len(g['testo'])} caratteri, al massimo 115 (una riga)")

    # Badge: stesso nome e stessa fascia in progressione.js, che i singoli giochi caricano per l'attestato
    prog = (STATIC / "giochi/assets/js/progressione.js").read_text(encoding="utf-8")
    catalogo = {i: (piana(n), f) for i, n, f in re.findall(r"^\s+'([a-z0-9-]+)':\s*\{ nome: '([^']+)',\s*fascia: '([a-z]+)'", prog, flags=re.M)}
    badge = {g["badge"]: (piana(g["nome"]), g["fascia"]) for g in giochi if g.get("badge")}
    for i in sorted(set(catalogo) | set(badge)):
        if catalogo.get(i) != badge.get(i):
            errori.append(f"badge {i}: progressione.js dice {catalogo.get(i)}, giochi.js {badge.get(i)}")

    # Indici per età, indice di Abili a proteggere, schede in evidenza dell'Arena
    for cartella in [f"giochi/{f}" for f in FASCE] + ["abili-a-proteggere"]:
        t = (STATIC / cartella / "index.html").read_text(encoding="utf-8")
        legati = {f"{cartella}/{s}" for s in re.findall(r'href="([a-z0-9-]+)/(?:index\.html)?"', t)}
        for p in sorted(x for x in sul_disco if x.startswith(cartella + "/") and x not in legati):
            errori.append(f"/{p}/ manca nell'indice /{cartella}/")
    arena = (STATIC / "giochi/index.html").read_text(encoding="utf-8")
    fissi = {u: (piana(n), piana(e)) for u, n, e in re.findall(
        r'<a href="([a-z0-9-]+/)index\.html" class="arena-card .*?arena-card-nome">(.*?)</span>.*?arena-card-fascia">(.*?)</span>', arena, flags=re.S)}
    for g in giochi:
        if g["fascia"] == "tutti" and fissi.get(g["url"]) != (piana(g["nome"]), piana(g["eta"])):
            errori.append(f"{g['id']}: la scheda in evidenza di /giochi/ dice {fissi.get(g['url'])}, l'elenco {(g['nome'], g['eta'])}")

    errori += [f"{g['id']}: la scheda in evidenza di /giochi/ non mostra la sua illustrazione" for g in giochi
               if g["fascia"] == "tutti" and f'src="{g["img"] if g.get("img") else "?"}"' not in arena]

    # Catalogo informativo: una scheda per ogni gioco di /giochi/, citata anche nella pagina del catalogo
    schede = {}
    for f in (REPO / "content/catalogo-giochi").glob("*.md"):
        m = re.search(r'^gioco_url:\s*"/(.+?)/"', f.read_text(encoding="utf-8"), flags=re.M)
        if m:
            schede[m.group(1)] = f.stem
    hub = (REPO / "content/catalogo-giochi/_index.md").read_text(encoding="utf-8")
    for p in sorted(x for x in sul_disco if x.startswith("giochi/")):
        if p not in schede:
            errori.append(f"/{p}/ non ha la scheda in content/catalogo-giochi/")
        elif f"/catalogo-giochi/{schede[p]}/" not in hub:
            errori.append(f"/{p}/: la sua scheda non è citata in content/catalogo-giochi/_index.md")
    errori += [f"content/catalogo-giochi/{s}.md porta a /{p}/, che non esiste" for p, s in schede.items() if p not in sul_disco]
    return errori


def prova(dati: dict) -> int:
    """Il controllo deve accorgersi di ogni gioco tolto, di un indirizzo sbagliato, di un nome diverso e di un argomento inventato."""
    falliti = 0
    for i, g in enumerate(dati["giochi"]):
        if percorso(g["url"]) in pagine() and not controlla({**dati, "giochi": dati["giochi"][:i] + dati["giochi"][i + 1:]}):
            print(f"NO  {g['id']} tolto dall'elenco e nessuno se ne accorge")
            falliti += 1
    for campo, valore in (("url", "infanzia/non-esiste/"), ("nome", "Altro nome"), ("temi", ["inventato"]), ("img", "infanzia/x.jpg"), ("img", "")):
        copia = json.loads(json.dumps(dati))
        copia["giochi"][0][campo] = valore
        if not controlla(copia):
            print(f"NO  {campo} sbagliato e nessuno se ne accorge")
            falliti += 1
    print("✅ prova del controllo riuscita" if not falliti else f"❌ {falliti} casi non visti")
    return 1 if falliti else 0


def main() -> int:
    dati = leggi_elenco()
    if "--prova" in sys.argv:
        return prova(dati)
    sul_disco, giochi = pagine(), dati["giochi"]
    gruppi = Counter("Abili a proteggere" if p.startswith("abili") else "quiz e scenari" if p in ALTRE else
                     "giochi " + (p.split("/")[1] if p.split("/")[1] in FASCE else "per tutti") for p in sul_disco)
    print("Pagine di gioco sul disco: " + ", ".join(f"{k} {n}" for k, n in sorted(gruppi.items())) + f"; in tutto {len(sul_disco)}")
    print(f"Voci cercabili in /giochi/: {len(giochi)} (con le pagine del sito: {len(giochi) - len(sul_disco & {percorso(g['url']) for g in giochi})})")
    if "--elenco" in sys.argv:
        for g in giochi:
            print(f"  {g['nome']} | {g['eta']} | {g['tipo']} | {', '.join(g['temi'])} | /{percorso(g['url'])}/")
    errori = controlla(dati)
    for e in errori:
        print(f"::error::{e}")
    print("✅ nessun gioco fuori dall'area di ricerca, nessuna scheda verso il nulla" if not errori else f"❌ {len(errori)} problemi")
    return 1 if errori else 0


if __name__ == "__main__":
    raise SystemExit(main())
