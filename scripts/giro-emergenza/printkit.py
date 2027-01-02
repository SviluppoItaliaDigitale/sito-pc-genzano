"""Pagine da stampare: il tabellone A3 e il kit A4. Il testo viene tutto da data.json, il nome dell'ente da ente.json."""
import base64
import html
import io
import mimetypes
from pathlib import Path

from pedine import pedina, nomi_pedine
from risposte import sulla_carta
from tabellone import VISTA, tabellone

e = html.escape
NOMI = {'imprevisti': 'Imprevisti', 'probabilita': 'Probabilità'}


def _dati(percorso, lato=None):
    b, tipo = Path(percorso).read_bytes(), mimetypes.guess_type(str(percorso))[0] or 'font/ttf'
    if lato:      # il logo ad alta risoluzione pesa più di tutto il resto: per la stampa bastano 420 punti
        from PIL import Image
        im = Image.open(io.BytesIO(b)).convert('RGBA')
        im.thumbnail((lato, lato), Image.LANCZOS)
        f = io.BytesIO()
        im.save(f, 'PNG', optimize=True)
        b = f.getvalue()
    return f'data:{tipo};base64,' + base64.b64encode(b).decode()


CSS = """
@page { margin: 0 }
@page a3o { size: 420mm 297mm } @page a4o { size: 297mm 210mm } @page a4v { size: 210mm 297mm }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact }
html, body { margin: 0; padding: 0; background: #fff; color: #1b2a38; font: 400 11pt/1.35 'Carattere', sans-serif }
h1, h2, h3, p, ol, ul, dl, dd, dt { margin: 0; padding: 0 }
.foglio { position: relative; overflow: hidden; break-after: page; display: flex; flex-direction: column }
.foglio:last-child { break-after: auto }
.a3o { page: a3o; width: 420mm; height: 297mm; padding: 9mm 12mm 8mm }
.a4o { page: a4o; width: 297mm; height: 210mm; padding: 8mm 10mm 7mm }
.a4v { page: a4v; width: 210mm; height: 297mm; padding: 8mm 11mm 7mm }
.mt { position: absolute; overflow: hidden; white-space: nowrap; font: 700 3.2pt/1.5mm 'Carattere'; letter-spacing: .1pt; color: #8a97a5; height: 1.5mm }
.mt-a, .mt-b { left: 4mm; right: 4mm } .mt-a { top: 4mm } .mt-b { bottom: 3.5mm }
.mt-s, .mt-d { width: 1.5mm; height: auto; top: 6mm; bottom: 5.500mm; writing-mode: vertical-rl; line-height: 1.5mm } .mt-s { left: 4mm } .mt-d { right: 4mm }
.testa { display: flex; align-items: center; border-bottom: 1.1mm solid ACCENTO; padding-bottom: 2.2mm; margin-bottom: 3.5mm; flex: none }
.testa img { width: 17mm; height: 17mm; object-fit: contain; margin-right: 4mm }
.testa .nome { font-weight: 700; font-size: 10.500pt; color: COLORE }
.testa h1, .testa .tit { font-weight: 700; font-size: 21pt; line-height: 1.05; color: COLORE }
.testa .foglietto { margin-left: auto; text-align: right; font-size: 10pt; font-weight: 600; color: #3b4d5e }
.piede { margin-top: auto; padding-top: 2mm; flex: none; text-align: center }
.piede img { display: block; margin: 0 auto; height: 14mm }
.piede p { font-size: 7.500pt; color: #43525f; margin-top: .8mm }
h2 { font-weight: 700; font-size: 15pt; color: COLORE; margin-bottom: 1.500mm }
.a3o h2 { font-size: 17pt }
svg { font-family: 'Carattere' }
.gioco { flex: 1; min-height: 0; display: flex }
.gioco > svg { display: block; flex: none }
.fianco { flex: 1; padding-left: 7mm; font-size: 13.500pt }
.regole { list-style: none; counter-reset: r }
.regole li { counter-increment: r; position: relative; padding-left: 9mm; margin-bottom: 2.400mm }
.a4v .regole li { margin-bottom: 1.300mm } .a4v .regole + p { margin-top: 1.200mm }
.a4v .sicuro { margin-top: 2.500mm }
.regole li::before { content: counter(r); position: absolute; left: 0; top: .1em; width: 6.200mm; height: 6.200mm; border-radius: 50%; background: COLORE; color: #fff; font-weight: 700; font-size: 11pt; line-height: 6.200mm; text-align: center }
.sicuro { border: .7mm solid #b4333e; border-radius: 2.500mm; padding: 2.500mm 3.500mm; margin-top: 4mm }
.sicuro p { font-weight: 600 }
.nota { margin-top: 3mm }
.taglio { font-size: 9.500pt; color: #3b4d5e; margin-bottom: 2mm }
.carte { display: grid; grid-template-columns: 93.7mm 93.7mm; grid-auto-rows: 74mm; border: .25mm dashed #56636f; width: 187.9mm }
.carta { padding: 4mm 5mm 2.500mm; position: relative; display: flex; flex-direction: column; border-right: .25mm dashed #56636f; border-bottom: .25mm dashed #56636f }
.carta:nth-child(2n) { border-right: 0 } .carta:nth-last-child(-n+2) { border-bottom: 0 }
.carta .fascia { display: flex; align-items: center; color: #fff; font-weight: 700; font-size: 10.500pt; border-radius: 1.500mm; padding: 1mm 2.500mm }
.fascia span:last-child { margin-left: auto }
.imprevisti .fascia { background: #b5471d } .probabilita .fascia { background: #1d7462 }
.carta h3 { font-size: 15pt; line-height: 1.15; margin: 2.200mm 0 .8mm }
.imprevisti h3 { color: #9a3a15 } .probabilita h3 { color: #17604f }
.carta .domanda { font-size: 12.500pt; line-height: 1.25; font-weight: 600 }
.carta ol { list-style: none; margin-top: 1.800mm }
.carta li { display: flex; margin-bottom: 1.400mm; font-size: 12pt; line-height: 1.2 }
.carta li b { flex: 0 0 6mm }
.carta .fondo { margin-top: auto; font-size: 8pt; color: #43525f }
.chiavi { list-style: none }
.chiavi li { border-bottom: .2mm solid #c5ced6; padding: 1.500mm 0; line-height: 1.3; font-size: 11.500pt; display: flex }
.chiavi .sigla { flex: 0 0 13mm; font-weight: 700; font-size: 12pt; color: COLORE }
.chiavi .ok { font-weight: 700 }
.chiavi .f { color: #43525f; font-size: 9.500pt }
.pezzi { display: flex; flex-wrap: wrap; justify-content: space-between }
.tenda { width: 40mm; text-align: center; font-size: 9pt }
.tenda .st { border: .25mm solid #33424f; width: 34mm; margin: 0 auto 1mm }
.tenda .base { height: 8mm; font-size: 7.500pt; line-height: 8mm; color: #43525f }
.tenda .faccia { height: 21mm; display: flex; align-items: center; justify-content: center; border-top: .25mm dashed #33424f }
.tenda .base:last-child { border-top: .25mm dashed #33424f }
.tenda svg { width: 31mm; height: 19.400mm }
.gira { transform: rotate(180deg) }
.dadi { display: flex; margin-top: 2mm }
.dadi div { width: 28mm; height: 24mm; border: .25mm solid #33424f; margin-right: -.25mm; font-weight: 700; font-size: 24pt; line-height: 23mm; text-align: center; color: COLORE }
.fonti { list-style: none }
.fonti li { padding: 1.500mm 0; display: flex; border-bottom: .2mm solid #c5ced6; break-inside: avoid; line-height: 1.25 }
.fonti b { flex: 0 0 14mm; color: COLORE; font-size: 12pt }
.fonti a { display: block; color: #0a4a86; font-size: 9pt; overflow-wrap: anywhere; word-break: break-all; text-decoration: none }
.fonti strong { font-weight: 600 }
"""


def net_dado():
    """Sviluppo cubico in mm: 1/6, 2/5, 3/4 opposti; sette linguette, una per ogni giunta."""
    celle = {(1, 0): 2, (0, 1): 3, (1, 1): 1, (2, 1): 4, (1, 2): 5, (1, 3): 6}
    tabs = {((1, 0), 'N'), ((1, 0), 'W'), ((1, 0), 'E'),
            ((0, 1), 'S'), ((0, 1), 'W'), ((2, 1), 'S'), ((2, 1), 'E')}
    punti = {1: [(0, 0)], 2: [(-1, -1), (1, 1)], 3: [(-1, -1), (0, 0), (1, 1)],
             4: [(-1, -1), (1, -1), (-1, 1), (1, 1)],
             5: [(-1, -1), (1, -1), (0, 0), (-1, 1), (1, 1)],
             6: [(-1, -1), (1, -1), (-1, 0), (1, 0), (-1, 1), (1, 1)]}
    pezzi = []
    def linea(a, b, piega=False):
        dash = ' stroke-dasharray="2 1.4"' if piega else ''
        return f'<path d="M{a[0]} {a[1]}L{b[0]} {b[1]}" stroke="#243445" stroke-width=".34" fill="none"{dash}/>'
    for (col, row), num in celle.items():
        x, y = 6 + 30 * col, 6 + 30 * row
        pezzi.append(f'<rect x="{x}" y="{y}" width="30" height="30" fill="#fff"/>')
        for dx, dy in punti[num]:
            pezzi.append(f'<circle cx="{x+15+7*dx}" cy="{y+15+7*dy}" r="2.35" fill="#203044"/>')
        lati = [('N', (0,-1), (x,y), (x+30,y)), ('E',(1,0),(x+30,y),(x+30,y+30)),
                ('S',(0,1),(x+30,y+30),(x,y+30)), ('W',(-1,0),(x,y+30),(x,y))]
        for lato, (nx,ny), a,b in lati:
            vicino = (col+nx,row+ny)
            if vicino in celle:
                if lato in ('N','W'):
                    pezzi.append(linea(a,b,True))
            elif ((col,row),lato) in tabs:
                ux,uy=(b[0]-a[0])/30,(b[1]-a[1])/30
                c=(a[0]+4*ux+5*nx,a[1]+4*uy+5*ny)
                d=(b[0]-4*ux+5*nx,b[1]-4*uy+5*ny)
                pezzi.append(f'<polygon points="{a[0]},{a[1]} {c[0]},{c[1]} {d[0]},{d[1]} {b[0]},{b[1]}" fill="#e1e9ed"/>')
                pezzi.extend([linea(a,c),linea(c,d),linea(d,b),linea(a,b,True)])
            else:
                pezzi.append(linea(a,b))
    # Disegna fondi prima delle linee, per non cancellare la piega comune.
    fondi = [p for p in pezzi if p.startswith('<rect')]
    resto = [p for p in pezzi if not p.startswith('<rect')]
    return '<svg role="img" aria-label="Sviluppo di un dado a sei facce con sette linguette" viewBox="0 0 102 132" width="102mm" height="132mm">' + ''.join(fondi+resto) + '</svg>'


class Stampa:
    def __init__(self, dati, ente, radice, anno):
        self.d, self.ente, self.anno = dati, ente, anno
        r = Path(radice)
        self.logo = _dati(r / ente['logo'], 420)
        self.aff = _dati(r / ente['affiliazioni']) if ente.get('affiliazioni') else ''
        self.css = ''.join(f"@font-face{{font-family:'Carattere';font-weight:{p};src:url({_dati(r / f)})}}" for p, f in ente['font'].items())
        self.css += CSS.replace('ACCENTO', ente['accento']).replace('COLORE', ente['colore'])

    def foglio(self, formato, foglietto, corpo, primo=False):
        m = e(self.ente['microtesto'].format(anno=self.anno))
        riga = m * (9 if formato == 'a3o' else 7)
        bordi = ''.join(f'<div class="mt mt-{k}" aria-hidden="true">{riga}</div>' for k in 'absd')
        tag = 'h1' if primo else 'p'
        aff = f'<img src="{self.aff}" alt="{e(self.ente["affiliazioni_alt"]) if primo else ""}">' if self.aff else ''
        return (f'<section class="foglio {formato}">{bordi}<header class="testa"><img src="{self.logo}" alt="{e(self.ente["logo_alt"]) if primo else ""}">'
                f'<div><p class="nome">{e(self.ente["nome"])}</p><{tag} class="tit">{e(self.d["titolo"])}</{tag}></div>'
                f'<p class="foglietto">{foglietto}</p></header>{corpo}'
                f'<footer class="piede">{aff}<p>{e(self.ente["licenza"])} · {e(self.ente["sito"])} · © {self.anno}</p></footer></section>')

    def disegno_tabellone(self, larghezza):
        d = self.d
        tipi = {n: k for k in ('imprevisti', 'probabilita') for n in d['caselle'][k]}
        alt = (f'Tabellone a spirale con 36 caselle rotonde. Imprevisti nelle caselle {", ".join(map(str, d["caselle"]["imprevisti"]))}; '
               f'Probabilità nelle caselle {", ".join(map(str, d["caselle"]["probabilita"]))}; partenza dalla 1, punto sicuro alla 36.')
        assert len(tipi) == 24
        return f'<svg role="img" aria-label="{e(alt)}" viewBox="{VISTA}" style="width:{larghezza}mm;height:{larghezza * 666 / 933:.2f}mm">{tabellone(d, "s")}</svg>'

    def regole(self):
        return '<ol class="regole">' + ''.join(f'<li>{e(r)}</li>' for r in self.d['regole']) + '</ol>'

    def sicuro(self):
        return '<div class="sicuro">' + ''.join(f'<p>{e(s)}</p>' for s in self.d['sicurezza']) + '</div>'

    def tabellone_a3(self):
        corpo = (f'<div class="gioco">{self.disegno_tabellone(318)}<div class="fianco"><h2>{e(self.d["tabellone"])}</h2>'
                 f'{self.regole()}{self.sicuro()}</div></div>')
        return self.foglio('a3o', 'Tabellone A3', corpo, True)

    def carte(self, mazzo, parte):
        p = mazzo[0].upper()
        blocchi = []
        for i, c in list(enumerate(self.d[mazzo], 1))[parte * 6:parte * 6 + 6]:
            risposte = ''.join(f'<li><b>{"ABC"[k]}.</b> <span>{e(r)}</span></li>' for k, r in enumerate(sulla_carta(self.d, mazzo, i - 1)[0]))
            blocchi.append(f'<div class="carta"><p class="fascia"><span>{self.d["simboli"][mazzo][0]} {NOMI[mazzo]}</span><span>{p}{i:02d}</span></p>'
                           f'<h3>{e(c["titolo"])}</h3><p class="domanda">{e(c["domanda"])}</p><ol>{risposte}</ol>'
                           '<p class="fondo">La soluzione è nella pagina per chi conduce.</p></div>')
        corpo = (f'<h2>Carte {NOMI[mazzo]}, da {p}{parte * 6 + 1:02d} a {p}{parte * 6 + 6:02d}</h2><p class="taglio">Taglia lungo le linee tratteggiate.</p>'
                 f'<div class="carte {mazzo}">{"".join(blocchi)}</div>')
        return self.foglio('a4v', 'Kit A4 · carte', corpo)

    def chiavi(self, mazzo):
        p, m = mazzo[0].upper(), self.d['mosse'][mazzo]
        if mazzo == 'imprevisti':
            mossa = f'Risposta giusta: avanti di {m["giusta"]}. Risposta sbagliata: indietro di {-m["sbagliata"]}.'
        else:
            mossa = f'Risposta giusta: avanti di {m["giusta"]}. Risposta sbagliata: resti dove sei.'
        voci = ''.join(f'<li><span class="sigla">{p}{i:02d}</span><div><span class="ok">{e(c["titolo"])}: {"ABC"[sulla_carta(self.d, mazzo, i - 1)[1]]}. {e(c["risposte"][c["giusta"]])}</span><br>'
                       f'{e(c["spiegazione"])} <span class="f">Fonte {c["fonte"]}</span></div></li>' for i, c in enumerate(self.d[mazzo], 1))
        return self.foglio('a4v', 'Kit A4 · per chi conduce', f'<h2>Soluzioni {NOMI[mazzo]}</h2><p class="taglio">{mossa}</p><ol class="chiavi">{voci}</ol>')

    def istruzioni(self):
        d = self.d
        pezzi = ''
        for i, nome in enumerate(nomi_pedine(d, self.ente)):
            v = f'<svg role="presentation" viewBox="0 0 96 60">{pedina(i, ente=self.ente)}</svg>'
            pezzi += (f'<div class="tenda"><div class="st"><div class="base">incolla</div><div class="faccia"><div class="gira">{v}</div></div>'
                      f'<div class="faccia">{v}</div><div class="base">base</div></div><b>{i + 1}. {e(nome)}</b></div>')
        dadi = ''.join(f'<div>{k}</div>' for k in range(1, 7))
        corpo = ('<h2>Preparazione</h2>' + ''.join(f'<p>{e(x)}</p>' for x in d['preparazione'])
                 + '<h2 style="margin-top:2mm">Come si gioca</h2>' + self.regole() + f'<p>{e(d["lettura"])}</p><p>{e(d["solitario"])}</p>' + self.sicuro()
                 + f'<h2 style="margin-top:2mm">Pedine e biglietti al posto del dado</h2><p class="taglio">{e(d["ritaglio"])}</p>'
                 f'<div class="pezzi">{pezzi}</div><div class="dadi">{dadi}</div>')
        return self.foglio('a4v', 'Kit A4 · regole e pedine', corpo)

    def costruisci_dado(self, primo=False):
        corpo = ('<h2>Costruisci il tuo dado</h2>'
                 '<p>Un dado a sei facce, lato 30 mm. Stampa questa pagina al 100% (dimensioni effettive), su cartoncino leggero. '
                 'Puoi ristamparla per ottenere più dadi.</p>'
                 '<div style="display:flex;align-items:flex-start;margin-top:5mm;gap:7mm">'
                 + net_dado() +
                 '<div style="flex:1;font-size:12pt"><h2>Taglia e piega</h2>'
                 '<ol class="regole"><li>Ritaglia il contorno a linea continua; non tagliare le linee tratteggiate.</li>'
                 '<li>Piega all’interno lungo le tratteggiate, comprese le linguette grigie.</li>'
                 '<li>Incolla le sette linguette all’interno e chiudi il cubo; lascia asciugare.</li>'
                 '<li>Controlla: le facce opposte sommano sempre 7 (1 e 6, 2 e 5, 3 e 4).</li></ol>'
                 '<p>Per i bambini, usa le forbici con l’aiuto di un adulto.</p></div></div>'
                 '<div style="margin-top:5mm"><svg role="img" aria-label="Riferimento di misura di 30 millimetri" width="40mm" height="9mm" viewBox="0 0 40 9">'
                 '<path d="M5 2V6H35V2" fill="none" stroke="#243445" stroke-width=".35"/>'
                 '<text x="20" y="8.5" text-anchor="middle" font-size="3">30 mm</text></svg><p class="taglio">Controlla con un righello: la distanza fra le tacche deve essere di 30 mm.</p></div>')
        return self.foglio('a4v', 'Kit A4 · dado da costruire', corpo, primo)

    def fonti(self):
        voci = ''
        for k, f in self.d['fonti'].items():
            pag = f', pagina {f["pagina"]}' if f.get('pagina') else ''
            voci += f'<li><b>{k}</b><div><strong>{e(f["nome"])}{pag}</strong><a href="{e(f["url"])}">{e(f["url"])}</a></div></li>'
        return self.foglio('a4v', 'Kit A4 · per chi conduce', '<h2>Fonti delle carte</h2><p class="taglio">La sigla dopo ogni soluzione rimanda a questo elenco.</p>'
                           f'<ul class="fonti">{voci}</ul>')

    def documento(self, titolo, fogli):
        return (f'<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><title>{e(titolo)}</title><style>{self.css}</style></head>'
                f'<body>{"".join(fogli)}</body></html>')

    def pdf(self):
        """Nome del file, titolo e pagina HTML dei due documenti."""
        t = self.d['titolo'] + ' – {} – ' + self.ente['nome_breve']
        kit = [self.foglio('a4o', 'Kit A4 · tabellone', f'<div class="gioco" style="justify-content:center">{self.disegno_tabellone(206)}</div>', True), self.istruzioni()]
        for m in ('imprevisti', 'probabilita'):
            kit += [self.carte(m, 0), self.carte(m, 1)]
        kit += [self.chiavi('imprevisti'), self.chiavi('probabilita'), self.fonti(), self.costruisci_dado()]
        return [('giro-dell-emergenza-tabellone-a3.pdf', t.format('tabellone A3'), self.documento(t.format('tabellone A3'), [self.tabellone_a3()]), 1),
                ('giro-dell-emergenza-kit-a4.pdf', t.format('kit A4'), self.documento(t.format('kit A4'), kit), len(kit)),
                ('giro-dell-emergenza-dado-a4.pdf', t.format('dado A4'), self.documento(t.format('dado A4'), [self.costruisci_dado(True)]), 1)]
