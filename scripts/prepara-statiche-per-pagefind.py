#!/usr/bin/env python3
"""
Rende indicizzabili da Pagefind le pagine HTML statiche del sito.

Il tema marca il contenuto delle pagine Hugo con `data-pagefind-body` sul
<main> (baseof.html). Per Pagefind quel marcatore è esclusivo: se anche una
sola pagina lo porta, vengono indicizzate SOLO le pagine che lo hanno. Le
pagine statiche che vivono in static/ come file HTML autonomi — le schede
stampabili, i giochi, i kit calamità, le storie, quizpc, formazionepc,
abili-a-proteggere — non lo hanno mai avuto e quindi non sono mai comparse
nella ricerca del sito (Ctrl+K e /cerca/), pur essendo online e linkate.

Questo script gira DOPO `hugo --minify` e PRIMA di `npx pagefind`, una volta
per ciascuna delle due build (Aruba + GitHub Pages), e lavora solo su
public/: i sorgenti in static/ non si toccano, così una scheda nuova è
indicizzata senza che nessuno debba ricordarsi di marcarla.

Cosa fa su ogni file:
  1. aggiunge `data-pagefind-body` al <body>, se non c'è già un marcatore;
  2. aggiunge `data-pagefind-ignore` agli elementi di servizio non
     stampabili (.no-print, .scheda-toolbar, .storia-toolbar), di qualunque
     tag — contenitori ma anche i singoli pulsanti «Stampa» e i link
     «Indice» — perché non finiscano fra i risultati e negli estratti.

Uso:
    python3 scripts/prepara-statiche-per-pagefind.py [--dry-run]

Idempotente: rieseguirlo non cambia nulla.
"""
import json
import re
import sys
from pathlib import Path

PUBLIC_DIR = Path('public')

# Stessa whitelist di aggiungi-pagine-statiche-al-cerca.py: le famiglie di
# pagine HTML autonome che Hugo non genera ma che il sito pubblica.
SCAN_DIRS = [
    'giochi',
    'formazionepc',
    'quizpc',
    'abili-a-proteggere',
    'formazione/schede-stampabili',
    'formazione/storie-e-racconti',
    'scuole',  # moduli per le scuole, dal 21/10/2026
]
KIT_CALAMITA_GLOB = 'formazione/kit-calamita-*'

EXCLUDE_FILES = {'404.html', 'sitemap.html'}

# Etichetta del tipo di risultato (Simulazione didattica, Gioco, Scheda per la
# scuola…) e peso delle pagine operative: stesse regole delle pagine Hugo, in
# data/ricerca.json (audit esterno 31/10/2026, A12).
REGOLE = json.loads(Path('data/ricerca.json').read_text(encoding='utf-8')) \
    if Path('data/ricerca.json').exists() else {'operative': [], 'tipi': []}


def attributi_ricerca(f: Path) -> str:
    url = '/' + f.relative_to(PUBLIC_DIR).as_posix()
    if url.endswith('/index.html'):
        url = url[: -len('index.html')]
    peso = any(url.startswith(r['percorso']) for r in REGOLE.get('operative', []))
    tipo = 'Informazioni operative' if peso else next(
        (r['tipo'] for r in REGOLE.get('tipi', []) if url.startswith(r['percorso'])), '')
    attr = ''
    if peso:
        attr += f' data-pagefind-weight="{REGOLE.get("peso_operative", 5)}"'
    if tipo:
        attr += f' data-pagefind-meta="tipo:{tipo}"'
    return attr

BODY_RE = re.compile(r'<body(?![^>]*\bdata-pagefind-body\b)([^>]*)>', re.IGNORECASE)
NOINDEX_RE = re.compile(r'<meta\s+name=["\']robots["\']\s+content=["\'][^"\']*noindex,\s*nofollow', re.IGNORECASE)
HA_MARCATORE_RE = re.compile(r'\bdata-pagefind-body\b', re.IGNORECASE)

# Elementi di servizio da escludere dagli estratti della ricerca.
# Non solo i contenitori: nelle schede e nei kit i comandi sono spesso
# <button class="btn-stampa no-print"> e <a class="btn-indice no-print">
# come elementi a sé, e senza il marcatore finirebbero fra i risultati
# (una ricerca di «Stampa A4» o «Indice» pescherebbe quelli).
CLASSI_DA_IGNORARE = ('no-print', 'scheda-toolbar', 'storia-toolbar')
APERTURA_RE = re.compile(r'<([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*)>')


def file_da_trattare():
    visti = set()
    cartelle = list(SCAN_DIRS)
    for kit in sorted(PUBLIC_DIR.glob(KIT_CALAMITA_GLOB)):
        if kit.is_dir():
            cartelle.append(kit.relative_to(PUBLIC_DIR).as_posix())
    for rel in cartelle:
        base = PUBLIC_DIR / rel
        if not base.is_dir():
            continue
        for f in sorted(base.rglob('*.html')):
            if f.name in EXCLUDE_FILES or f in visti:
                continue
            visti.add(f)
            yield f


def ignora_barre(testo: str) -> tuple[str, int]:
    """Marca con data-pagefind-ignore gli elementi di servizio, di qualunque
    tag: contenitori, ma anche i singoli pulsanti e link di comando."""
    contatore = 0

    def sostituisci(m):
        nonlocal contatore
        tag, attributi = m.group(1), m.group(2)
        if attributi.endswith('/'):   # elemento auto-chiuso: niente da marcare
            return m.group(0)
        if 'data-pagefind-ignore' in attributi.lower():
            return m.group(0)
        classe = re.search(r'class=["\']([^"\']*)["\']', attributi, re.IGNORECASE)
        if not classe:
            return m.group(0)
        valori = classe.group(1).split()
        if not any(c in valori for c in CLASSI_DA_IGNORARE):
            return m.group(0)
        contatore += 1
        return f'<{tag}{attributi} data-pagefind-ignore>'

    return APERTURA_RE.sub(sostituisci, testo), contatore


def main() -> int:
    prova = '--dry-run' in sys.argv
    if not PUBLIC_DIR.is_dir():
        print('public/ non esiste: esegui prima `hugo --minify`.', file=sys.stderr)
        return 1

    marcati = gia_a_posto = barre = 0
    for f in file_da_trattare():
        testo = f.read_text(encoding='utf-8', errors='replace')
        originale = testo
        if re.search(r'http-equiv=["\']refresh["\']', testo, re.IGNORECASE):
            # Pagina che rimanda a un indirizzo nuovo: nella ricerca comparirebbe
            # come «Pagina spostata». Senza marcatore Pagefind la salta.
            continue
        if NOINDEX_RE.search(testo):
            continue  # pagina di prova (es. motore-castelli/prova.html): non è un contenuto
        if HA_MARCATORE_RE.search(testo):
            gia_a_posto += 1
        else:
            extra = attributi_ricerca(f).replace('\\', '\\\\')
            testo, n = BODY_RE.subn(r'<body\1 data-pagefind-body' + extra + '>', testo, count=1)
            if n:
                marcati += 1
            else:
                # Nessun <body>: è un frammento, non una pagina. Si salta.
                continue
        testo, n_barre = ignora_barre(testo)
        barre += n_barre
        if testo != originale and not prova:
            f.write_text(testo, encoding='utf-8')

    print(f'Pagine statiche marcate per la ricerca: {marcati}'
          f' (già a posto: {gia_a_posto}); barre di servizio escluse: {barre}')
    if prova:
        print('(prova a vuoto: nessun file scritto)')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
