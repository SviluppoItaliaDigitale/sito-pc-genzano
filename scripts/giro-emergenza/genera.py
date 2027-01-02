#!/usr/bin/env python3
"""Genera tutto «Il giro dell'emergenza» da data.json: i dati della pagina (js/dati.js) e i tre PDF da stampare.

  python3 scripts/giro-emergenza/genera.py                     rigenera dati e PDF
  python3 scripts/giro-emergenza/genera.py --solo-dati         solo js/dati.js (basta Python)
  python3 scripts/giro-emergenza/genera.py --check             non scrive: fallisce se pagina, PDF e data.json non coincidono
  … --data-uscita 2027-01-08                                   anno della cornice = quello della data di pubblicazione
  … --ente FILE.json --radice CARTELLA --uscita CARTELLA       gli stessi PDF con il nome e i colori di un altro ente

Servono, per i PDF: playwright con Chromium (CHROMIUM_PATH) e pikepdf; per --check: pdftotext (poppler-utils)."""
import argparse
import datetime
import itertools
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

QUI = Path(__file__).resolve().parent
RADICE = QUI.parents[1]
GIOCO = RADICE / 'static/giochi/primaria/giro-dell-emergenza'
sys.path[:0] = [str(QUI), str(QUI.parent)]
from anno_grafica import anno  # noqa: E402
from pedine import COLORI, pedina, nomi_pedine  # noqa: E402
from printkit import Stampa  # noqa: E402
from risposte import difetti, sulla_carta  # noqa: E402
from spiral import ALTEZZA, CENTRI, LARGHEZZA  # noqa: E402
from tabellone import tabellone  # noqa: E402


def carica():
    d = json.loads((QUI / 'data.json').read_text(encoding='utf-8'))
    err = []
    imp, pro = d['caselle']['imprevisti'], d['caselle']['probabilita']
    if len(CENTRI) != 36 or len(set(imp + pro)) != 24 or not all(2 <= n <= 35 for n in imp + pro):
        err.append('caselle: devono essere 36, con 12 Imprevisti e 12 Probabilità fra la 2 e la 35')
    for m in ('imprevisti', 'probabilita'):
        if len(d[m]) != 12:
            err.append(f'{m}: {len(d[m])} carte invece di 12')
        for i, c in enumerate(d[m], 1):
            if len(c['risposte']) != 3 or c['giusta'] not in (0, 1, 2) or c['fonte'] not in d['fonti'] or not c['spiegazione']:
                err.append(f'{m} {i}: servono tre risposte, quella giusta, la spiegazione e una fonte dell\'elenco')
        if len({c['titolo'] for c in d[m]}) != 12:
            err.append(f'{m}: due carte con lo stesso titolo')
        err += [f'{m}, chiave di stampa: {x}' for x in difetti(d['chiavi_stampa'][m])]
        mossa = d['mosse'][m]
        # La regola scritta deve dire i numeri che il gioco usa davvero.
        atteso = '+%d' % mossa['giusta']
        for elenco in ('regole', 'regole_schermo'):
            riga = [r for r in d[elenco] if d['simboli'][m][1] in r]
            if len(riga) != 1 or atteso not in riga[0] or (mossa['sbagliata'] and '−%d' % -mossa['sbagliata'] not in riga[0]):
                err.append(f'{elenco}: la riga su {m} non corrisponde alle mosse ({mossa})')
    # La risposta giusta non si deve riconoscere dalla lunghezza: fino all'1/1/2027 era la più lunga in 22 carte su 24.
    carte = [c for m in ('imprevisti', 'probabilita') for c in d[m]]
    lunghe = sum(len(c['risposte'][c['giusta']]) >= max(map(len, c['risposte'])) for c in carte)
    if lunghe > 10:
        err.append(f'la risposta giusta è la più lunga in {lunghe} carte su {len(carte)} (al massimo 10): allunga le sbagliate')
    # Sulla carta e sullo schermo cambia solo il gesto: passare il turno, vincere e rimescolare sono le stesse regole.
    if d['regole'][3] not in d['regole_schermo'] or d['regole_schermo'][-2:] != d['regole'][-2:]:
        err.append('regole e regole_schermo non dicono la stessa cosa')
    # Il mazzo ha una regola sola, scritta uguale nelle regole, sullo schermo e nelle istruzioni di chi legge le carte.
    if not d['regole'][-1].startswith('Mazzi mescolati') or not d['lettura'].endswith(d['regole'][-1]):
        err.append('mazzo: la frase nelle regole e quella in «lettura» sono diverse')
    if 'in fondo al mazzo' in json.dumps(d, ensure_ascii=False):
        err.append('mazzo: la carta usata si mette da parte, non in fondo al mazzo')
    usate = {c['fonte'] for m in ('imprevisti', 'probabilita') for c in d[m]}
    if usate != set(d['fonti']):
        err.append('fonti mai citate o mancanti: ' + ', '.join(sorted(usate ^ set(d['fonti']))))
    if err:
        sys.exit('data.json non è a posto:\n- ' + '\n- '.join(err))
    return d


def dati_js(d, ente=None):
    fuori = {k: d[k] for k in ('regole_schermo', 'solitario', 'sicurezza', 'caselle', 'mosse', 'simboli', 'mezzi', 'fonti', 'imprevisti', 'probabilita')}
    fuori['mezzi'] = nomi_pedine(d, ente)
    fuori.update(larghezza=LARGHEZZA, altezza=ALTEZZA, centri=CENTRI, colori=COLORI, pedine=[pedina(i, ente=ente) for i in range(4)], tabellone=tabellone(d))
    return ('/* Generato da scripts/giro-emergenza/genera.py: si modifica scripts/giro-emergenza/data.json, non questo file. */\n'
            'window.GIRO = ' + json.dumps(fuori, ensure_ascii=False, separators=(',', ':')) + ';\n')


def scrivi_pdf(d, ente, radice, uscita, data):
    import pikepdf
    from playwright.sync_api import sync_playwright
    s = Stampa(d, ente, radice, anno(data))
    uscita.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
        b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
        for nome, titolo, pagina, fogli in s.pdf():
            f = Path(tmp) / 'pagina.html'
            f.write_text(pagina, encoding='utf-8')
            pg = b.new_page()
            pg.goto(f.as_uri())
            pg.emulate_media(media='print')
            pg.evaluate('document.fonts.ready')
            # Con un carattere più largo una carta piena può uscire di una riga: solo quella scende fino a 11 punti e stringe gli spazi.
            strette = pg.evaluate("""() => [...document.querySelectorAll('.carta')].filter(x => {
                let f = 12;
                while (x.scrollHeight > x.clientHeight + 1 && f > 11) {
                    f -= .25;
                    x.querySelectorAll('li').forEach(e => e.style.fontSize = f + 'pt');
                    x.querySelectorAll('.domanda').forEach(e => e.style.fontSize = (f + .5) + 'pt');
                }
                if (x.scrollHeight > x.clientHeight + 1) {
                    x.querySelectorAll('li').forEach(e => { e.style.marginBottom = '.8mm'; e.style.lineHeight = 1.15; });
                    x.querySelectorAll('h3').forEach(e => { e.style.fontSize = '13.5pt'; e.style.marginTop = '1.4mm'; });
                }
                return f < 12;
            }).map(x => x.querySelector('h3')?.textContent)""")
            if strette:
                print('carte con il testo più piccolo:', ', '.join(map(str, strette)))
            # Niente deve uscire dal suo foglio, dalla carta o dal cartoncino.
            fuori = pg.evaluate("""() => [...document.querySelectorAll('.foglio,.carta,.gioco,.fianco')].filter(x =>
                x.scrollHeight > x.clientHeight + 1 || x.scrollWidth > x.clientWidth + 1)
                .map(x => x.className + ': ' + x.textContent.replace(/.*· © \\d+ · /, '').slice(0, 90) + ' ' + x.scrollHeight + '/' + x.clientHeight)""")
            if fuori:
                sys.exit(f'{nome}: contenuto che esce dal foglio o dalla carta:\n- ' + '\n- '.join(fuori))
            pg.pdf(path=str(Path(tmp) / nome), print_background=True, prefer_css_page_size=True, tagged=True)
            pg.close()
            with pikepdf.open(Path(tmp) / nome) as doc:
                if len(doc.pages) != fogli:
                    sys.exit(f'{nome}: {len(doc.pages)} fogli invece di {fogli}')
                if '/Metadata' in doc.Root:
                    del doc.Root.Metadata
                for k in list(doc.docinfo.keys()):
                    del doc.docinfo[k]
                doc.docinfo['/Title'] = titolo
                doc.docinfo['/Author'] = ente['nome']
                doc.docinfo['/CreationDate'] = datetime.datetime.now(datetime.timezone.utc).strftime('D:%Y%m%d%H%M%SZ')
                doc.save(uscita / nome, linearize=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)
            print(f'[ok] {uscita / nome} ({fogli} fogli)')
        b.close()


def _pulito(t):
    # A capo, trattini e spazi cambiano con l'impaginazione: si confrontano solo lettere e cifre.
    return re.sub(r'[\W_]+', '', t, flags=re.U).lower()


def lettere_stampate(t, mazzo, i, c):
    """Dal testo del PDF, senza passare da sulla_carta: dove sta la risposta giusta sulla carta e che lettera dà la soluzione."""
    sigla, giusta = _pulito(f'{mazzo[0]}{i:02d}' + c['titolo']), c['risposte'][c['giusta']]
    sulla = [f[0] for f in itertools.permutations('ABC') if sigla + _pulito(c['domanda'] + ''.join(
        x + r for x, r in sorted(zip(f, [giusta] + [r for r in c['risposte'] if r != giusta])))) in t]
    sol = re.findall(re.escape(sigla) + '([abc])' + re.escape(_pulito(giusta + c['spiegazione'])), t)
    return ''.join(sulla), ''.join(sol).upper()


def controlla(d, uscita, ente=None):
    err = []
    js = GIOCO / 'js/dati.js'
    if not js.exists() or js.read_text(encoding='utf-8') != dati_js(d, ente):
        err.append('js/dati.js non corrisponde a data.json')
    testi = {}
    for nome in ('giro-dell-emergenza-tabellone-a3.pdf', 'giro-dell-emergenza-kit-a4.pdf'):
        f = uscita / nome
        if not f.exists():
            err.append(f'manca {nome}')
            continue
        # -raw segue l'ordine del documento: le due colonne di carte non si mescolano.
        testi[nome] = [p for p in subprocess.run(['pdftotext', '-raw', str(f), '-'], capture_output=True, text=True, check=True).stdout.split('\f') if p.strip()]
    for nome, pagine in testi.items():
        t = _pulito(' '.join(pagine))
        for r in d['regole'] + d['sicurezza']:
            if _pulito(r) not in t:
                err.append(f'{nome}: manca la regola «{r}»')
        numeri = [int(x) for x in re.findall(r'\b\d{1,2}\b', pagine[0].split(d['simboli']['arrivo'][1])[0])]
        if [n for n in numeri if n <= 36][-36:] != list(range(1, 37)):
            err.append(f'{nome}: sul tabellone non ci sono le 36 caselle in ordine')
    dado = uscita / "giro-dell-emergenza-dado-a4.pdf"
    if not dado.exists():
        err.append("manca il modello dado A4")
    else:
        testo_dado = _pulito(subprocess.run(["pdftotext", "-raw", str(dado), "-"], capture_output=True, text=True, check=True).stdout)
        for frase in ("costruisci il tuo dado", "30 mm", "sette linguette", "le facce opposte sommano sempre 7"):
            if _pulito(frase) not in testo_dado:
                err.append(f"modello dado: manca «{frase}»")
    kit = testi.get('giro-dell-emergenza-kit-a4.pdf')
    if kit:
        t = _pulito(' '.join(kit))
        for r in (d['lettura'], d['solitario'], *d['preparazione']):
            if _pulito(r) not in t:
                err.append(f'kit: manca «{r}»')
        for m in ('imprevisti', 'probabilita'):
            letta = ''
            for i, c in enumerate(d[m], 1):
                fila, posto = sulla_carta(d, m, i - 1)
                carta = _pulito(f'{m[0]}{i:02d}' + c['titolo'] + c['domanda'] + ''.join('ABC'[k] + r for k, r in enumerate(fila)))
                chiave = _pulito(f'{m[0]}{i:02d}' + c['titolo'] + 'ABC'[posto] + c['risposte'][c['giusta']] + c['spiegazione'] + 'fonte' + c['fonte'])
                if carta not in t:
                    err.append(f'kit: la carta {m[0].upper()}{i:02d} «{c["titolo"]}» è diversa da data.json')
                if chiave not in t:
                    err.append(f'kit: la soluzione {m[0].upper()}{i:02d} «{c["titolo"]}» è diversa da data.json')
                sulla, sol = lettere_stampate(t, m, i, c)
                if len(sulla) != 1 or sulla != sol:
                    err.append(f'kit: {m[0].upper()}{i:02d} «{c["titolo"]}»: sulla carta la risposta giusta è la {sulla or "?"}, la soluzione dice {sol or "?"}')
                letta += sol
            err += [f'kit: soluzioni {m} prevedibili ({letta}): {x}' for x in difetti(letta)]
            print(f'     soluzioni stampate, {m}: {letta}')
        for k, f in d['fonti'].items():
            if _pulito(k + f['nome']) not in t or _pulito(f['url']) not in t:
                err.append(f'kit: la fonte {k} è diversa da data.json')
        trovate = len(set(re.findall(r'^.*\b([IP]\d\d)$', '\n'.join(kit[2:6]), flags=re.M)))
        if trovate != 24:
            err.append(f'kit: {trovate} carte invece di 24')
    if err:
        sys.exit('Il giro dell\'emergenza: pagina, PDF e dati non coincidono (rilancia genera.py):\n- ' + '\n- '.join(err))
    print('[ok] 36 caselle, 24 carte, regole e fonti uguali in data.json, pagina e PDF')


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('--check', action='store_true')
    a.add_argument('--solo-dati', action='store_true')
    a.add_argument('--data-uscita')
    a.add_argument('--ente', type=Path, default=QUI / 'ente.json')
    a.add_argument('--radice', type=Path, default=RADICE)
    a.add_argument('--uscita', type=Path, default=GIOCO / 'stampa')
    o = a.parse_args()
    d = carica()
    ente = json.loads(o.ente.read_text(encoding="utf-8"))
    # Il JS locale è quello PC: i gemelli usano la propria configurazione per i PDF.
    ente_locale = json.loads((QUI / "ente.json").read_text(encoding="utf-8"))
    if o.check:
        return controlla(d, o.uscita, ente_locale)
    if o.uscita == GIOCO / 'stampa':
        (GIOCO / 'js').mkdir(parents=True, exist_ok=True)
        (GIOCO / 'js/dati.js').write_text(dati_js(d, ente_locale), encoding='utf-8')
        print('[ok] js/dati.js')
    if not o.solo_dati:
        scrivi_pdf(d, ente, o.radice, o.uscita, o.data_uscita)
        controlla(d, o.uscita, ente_locale)


if __name__ == '__main__':
    main()
