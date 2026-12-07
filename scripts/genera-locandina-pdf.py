#!/usr/bin/env python3
"""Genera il PDF accessibile della locandina «Diventa volontario».

La locandina esiste solo come immagine (scripts/locandine/
locandina-diventa-volontario.png, estratta senza perdita dal PDF del 2026).
Fino al 07/12/2026 il PDF era quell'immagine con un livello di testo
riconosciuto in automatico e sbagliato («GI Voglia dialutare i prossimo»).

Qui la stessa immagine si stampa sopra un testo vero, trascritto a mano e
strutturato (titolo, elenco dei requisiti, recapiti), nella stessa posizione
delle scritte: a vista non cambia nulla, mentre screen reader, ricerca e
copia leggono il testo giusto. Chromium stampa con i tag di struttura,
la lingua italiana e il titolo nei metadati.

Uso: python3 scripts/genera-locandina-pdf.py
     (CHROMIUM_PATH=/percorso/chrome se Playwright non ha il suo Chromium)
Se cambia la locandina, cambiano insieme l'immagine e i testi qui sotto.
"""
import base64, html, os, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "scripts/locandine/locandina-diventa-volontario.png")
OUT = os.path.join(ROOT, "static/manuali/locandine/locandina-diventa-volontario.pdf")
W, H = 742, 927  # pixel dell'immagine; la pagina resta di 356,16 × 444,96 pt
TITOLO = "Diventa volontario — Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma"
ALT = ("Logo del Gruppo e tre foto: un volontario alla guida di un carrello elevatore "
       "carica materiale su un camion; un gruppo di volontari in divisa davanti a un mezzo "
       "della protezione civile; un mezzo davanti a un grande incendio notturno, "
       "riflesso nell'acqua.")

# (tag, x, y, dimensione del carattere in px, testo): nell'ordine di lettura,
# coordinate delle scritte sull'immagine.
TESTI = [
    ("p", 418, 30, 26, "Aiutaci ad aiutare!"),
    ("h1", 420, 225, 48, "Diventa volontario"),
    ("h2", 73, 660, 20, "Requisiti per accedere"),
    ("li", 105, 694, 12, "Voglia di aiutare il prossimo"),
    ("li", 105, 724, 12, "Entusiasmo e voglia di mettersi in gioco"),
    ("li", 105, 754, 12, "Minimo 16 anni compiuti"),
    ("li", 105, 776, 12, "Voglia di imparare e mettere a disposizione la propria professionalità"),
    ("p", 433, 658, 16, "Ti aspettiamo nella nostra sede"),
    ("p", 568, 702, 16, "Via Sicilia 13/15, Genzano di Roma"),
    ("p", 500, 788, 15, "Contattaci al 06-9362600"),
    ("p", 397, 846, 14, "Per maggiori informazioni: segreteria@protezionecivilegenzano.it"),
    ("p", 106, 828, 24, "Iscriviti ora!"),
    ("p", 573, 893, 11, "Seguici sui canali social"),
]


def pagina():
    dati = base64.b64encode(open(IMG, "rb").read()).decode()
    righe, elenco = [], []
    for tag, x, y, size, t in TESTI:
        # Ogni scritta resta dentro la locandina: un testo che sporge farebbe
        # rimpicciolire la pagina a Chromium.
        el = (f'<{"span" if tag == "li" else tag} style="left:{x}px;top:{y}px;font-size:{size}px;'
              f'width:{W - x - 4}px">'
              f'{html.escape(t)}</{"span" if tag == "li" else tag}>')
        if tag == "li":
            elenco.append(f"<li>{el}</li>")
            continue
        if elenco:
            righe.append("<ul>" + "".join(elenco) + "</ul>")
            elenco = []
        righe.append(el)
    if elenco:
        righe.append("<ul>" + "".join(elenco) + "</ul>")
    return f"""<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><title>{html.escape(TITOLO)}</title>
<style>
@page {{ size: 356.16pt 444.96pt; margin: 0; }}
html, body {{ margin: 0; padding: 0; }}
body {{ width: {W}px; height: {H}px; position: relative; overflow: hidden;
        zoom: calc(356.16 * 96 / 72 / {W}); font-family: sans-serif; }}
html {{ overflow: hidden; }}
main * {{ position: absolute; margin: 0; padding: 0; overflow: hidden;
          font-weight: normal; line-height: 1; z-index: 0; }}
ul, li {{ list-style: none; position: static; }}
/* L'immagine copre il testo: si vede la locandina, si legge il testo vero. */
img {{ position: absolute; left: 0; top: 0; width: {W}px; height: {H}px; z-index: 1; }}
</style></head>
<body><main>{"".join(righe)}</main>
<img src="data:image/png;base64,{dati}" alt="{html.escape(ALT)}"></body></html>
"""


def main():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
        f = os.path.join(tmp, "locandina.html")
        open(f, "w", encoding="utf-8").write(pagina())
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None)
        pg = browser.new_page()
        pg.goto("file://" + f)
        pg.pdf(path=OUT, width="4.9467in", height="6.18in", print_background=True,
               tagged=True, prefer_css_page_size=True)
        browser.close()
    print(f"[ok] {os.path.relpath(OUT, ROOT)}")


if __name__ == "__main__":
    main()
