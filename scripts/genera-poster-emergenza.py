#!/usr/bin/env python3
"""Genera i poster A2 "In emergenza chiama il 112" multilingua (8 lingue del sito).

Legge le traduzioni da scripts/poster_emergenza_i18n.json (lista di dict con:
code, endonimo, title, subtitle, actionsHeading, actions[6], footerTagline).
Produce, per ogni lingua, un PNG A2 (420x594mm @150dpi) + un PDF stampabile in
static/poster-emergenza-multilingua/.

Composizione loghi (vincolo cogente, vedi rule 02): ESATTAMENTE 4 loghi.
- Header: firma PC Genzano.
- Footer (blocco affiliazioni): Quality Label ESC + codice E10435833, FE.PI.VOL., SNPC Volontariato.

Font: Titillium Web (design system .italia), copre latin-ext (esperanto + rumeno).
Privacy-first: il QR punta alla pagina /emergenza/ del sito (nessun terzo).

PDF accessibile (dal 07/12/2026): il PDF non è più l'immagine del PNG. Lo
stesso disegno è scritto come pagina HTML con testo vero (titolo, elenco
delle azioni, loghi con testo alternativo), con le stesse coordinate e gli
stessi a capo del PNG, e Chromium la stampa in A2 con i tag di struttura,
la lingua del poster e il titolo nei metadati (Playwright per Python).
Senza Playwright: python3 scripts/genera-poster-emergenza.py --solo-png.
"""
import base64, html, json, os, sys, textwrap
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTDIR = os.path.join(ROOT, "static/vendor/bootstrap-italia/fonts/Titillium_Web")
OUTDIR = os.path.join(ROOT, "static/poster-emergenza-multilingua")
I18N = os.path.join(ROOT, "scripts/poster_emergenza_i18n.json")

# A2 @ 150 dpi
W, H = 2480, 3508
M = 170                      # margine
BLUE = (0, 51, 102)
RED = (193, 18, 31)
DARK = (26, 26, 26)
GREY = (90, 100, 112)
WHITE = (255, 255, 255)
CODE_ESC = "E10435833"
SITE_URL = "www.protezionecivilegenzano.it/emergenza"

FILE_FONT = {"r": ("titillium-web-v10-latin-ext_latin-regular.ttf", 400),
             "6": ("titillium-web-v10-latin-ext_latin-600.ttf", 600),
             "7": ("titillium-web-v10-latin-ext_latin-700.ttf", 700)}


def font(weight, size):
    fn, peso = FILE_FONT[weight]
    f = ImageFont.truetype(os.path.join(FONTDIR, fn), size)
    f.peso = peso  # serve alla versione HTML del poster
    return f

def load_logo(path, target_h):
    im = Image.open(os.path.join(ROOT, path)).convert("RGBA")
    r = target_h / im.height
    return im.resize((round(im.width * r), target_h), Image.LANCZOS)

def text_w(d, s, f):
    return d.textbbox((0, 0), s, font=f)[2]

def wrap(d, s, f, maxw):
    words = s.split()
    lines, cur = [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if text_w(d, t, f) <= maxw:
            cur = t
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines

def rgb(c):
    return "rgb(%d,%d,%d)" % c


def testo(_, x, y, s, f, colore):
    """Riga di testo nelle stesse coordinate di ImageDraw.text (ancora in alto
    a sinistra sulla linea dell'ascendente: interlinea = ascendente + discendente)."""
    asc, desc = f.getmetrics()
    return (f'<span style="left:{x}px;top:{y}px;font-size:{f.size}px;line-height:{asc + desc}px;'
            f'font-weight:{f.peso};color:{rgb(colore)}">{html.escape(s)}</span>')


def immagine(path, x, y, w, h, alt):
    dati = base64.b64encode(open(os.path.join(ROOT, path), "rb").read()).decode()
    return (f'<img src="data:image/png;base64,{dati}" alt="{html.escape(alt)}" '
            f'style="left:{x}px;top:{y}px;width:{w}px;height:{h}px">')


def forma(x0, y0, x1, y1, colore, raggio=0):
    return (f'<div aria-hidden="true" style="left:{x0}px;top:{y0}px;width:{x1 - x0}px;height:{y1 - y0}px;'
            f'background:{rgb(colore)};border-radius:{raggio}px"></div>')


def make_poster(L):
    """Disegna il PNG e restituisce, insieme, l'HTML dello stesso poster."""
    img = Image.new("RGB", (W, H), WHITE)
    d = ImageDraw.Draw(img)
    testa, corpo, piede = [], [], []

    # ---- Header: firma PC Genzano + endonimo lingua ----
    logo = load_logo("static/images/logo-pc-genzano.png", 200)
    img.paste(logo, (M, M), logo)
    testa.append(immagine("static/images/logo-pc-genzano.png", M, M, logo.width, logo.height,
                          "Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma"))
    fe = font("7", 84)
    endo = L["endonimo"]
    d.text((W - M - text_w(d, endo, fe), M + 60), endo, font=fe, fill=BLUE)
    testa.append(testo(None, W - M - text_w(d, endo, fe), M + 60, endo, fe, BLUE))
    d.line((M, M + 250, W - M, M + 250), fill=(214, 224, 236), width=4)
    testa.append(forma(M, M + 248, W - M, M + 252, (214, 224, 236)))

    y = M + 330

    # ---- Blocco 112 (riquadro rosso) ----
    # Il riquadro cresce con le righe del sottotitolo (inglese e tedesco ne
    # hanno due), e il sottotitolo sta sotto il «112» senza toccarlo
    # (fino al 07/12/2026 lo sfiorava, e la seconda riga usciva dal riquadro).
    f_sub = font("r", 64)
    righe_sub = wrap(d, L["subtitle"], f_sub, W - 2 * M - 120)
    box_h = 920 + 78 * (len(righe_sub) - 1)
    d.rounded_rectangle((M, y, W - M, y + box_h), radius=48, fill=RED)
    corpo.append(forma(M, y, W - M, y + box_h, RED, 48))
    f_small = font("6", 86)
    tit = L["title"].replace("112", "").strip()
    d.text((W // 2 - text_w(d, tit, f_small) // 2, y + 70), tit, font=f_small, fill=WHITE)
    f_112 = font("7", 560)
    d.text((W // 2 - text_w(d, "112", f_112) // 2, y + 110), "112", font=f_112, fill=WHITE)
    # Nel PDF il titolo si legge nell'ordine vero: in tedesco il numero sta in
    # mezzo («Im Notfall die 112 anrufen»), quindi la riga si divide in due pezzi.
    x0 = W // 2 - text_w(d, tit, f_small) // 2
    prima, _, dopo = L["title"].partition("112")
    prima, dopo = prima.strip(), dopo.strip()
    h1 = testo(None, x0, y + 70, prima, f_small, WHITE) if prima else ""
    h1 += testo(None, W // 2 - text_w(d, "112", f_112) // 2, y + 110, "112", f_112, WHITE)
    if dopo:
        x_dopo = x0 + text_w(d, tit, f_small) - text_w(d, dopo, f_small)
        h1 += testo(None, x_dopo, y + 70, dopo, f_small, WHITE)
    corpo.append('<h1>' + h1 + '</h1>')
    righe = []
    for i, ln in enumerate(righe_sub):
        d.text((W // 2 - text_w(d, ln, f_sub) // 2, y + 775 + i * 78), ln, font=f_sub, fill=WHITE)
        righe.append(testo(None, W // 2 - text_w(d, ln, f_sub) // 2, y + 775 + i * 78, ln, f_sub, WHITE))
    corpo.append('<p>' + ' '.join(righe) + '</p>')
    y += box_h + 110

    # ---- Cosa fare ----
    f_h = font("7", 110)
    d.text((M, y), L["actionsHeading"], font=f_h, fill=BLUE)
    corpo.append('<h2>' + testo(None, M, y, L["actionsHeading"], f_h, BLUE) + '</h2>')
    y += 170
    f_a = font("r", 66)
    f_n = font("7", 60)
    voci = []
    for i, act in enumerate(L["actions"][:6], start=1):
        cx = M + 46
        d.ellipse((M, y, M + 92, y + 92), fill=BLUE)
        d.text((cx - text_w(d, str(i), f_n) // 2, y + 12), str(i), font=f_n, fill=WHITE)
        voce = [forma(M, y, M + 92, y + 92, BLUE, 46),
                '<span aria-hidden="true">' + testo(None, cx - text_w(d, str(i), f_n) // 2, y + 12, str(i), f_n, WHITE) + '</span>']
        lines = wrap(d, act, f_a, W - 2 * M - 150)
        for j, ln in enumerate(lines):
            d.text((M + 140, y + 6 + j * 80), ln, font=f_a, fill=DARK)
            voce.append(testo(None, M + 140, y + 6 + j * 80, ln, f_a, DARK))
        voci.append('<li>' + ' '.join(voce) + '</li>')
        y += max(110, len(lines) * 80 + 30)
    corpo.append('<ol>' + ''.join(voci) + '</ol>')

    # ---- QR + URL ----
    qr_y = H - 720
    try:
        qr = Image.open(os.path.join(ROOT, "static/qr/emergenza.png")).convert("RGBA").resize((360, 360), Image.NEAREST)
        img.paste(qr, (M, qr_y), qr)
        corpo.append(immagine("static/qr/emergenza.png", M, qr_y, 360, 360,
                              "Codice QR della pagina di emergenza del sito"))
    except Exception:
        pass
    f_url = font("6", 56)
    d.text((M + 410, qr_y + 70), L.get("footerTagline", ""), font=f_url, fill=BLUE)
    d.text((M + 410, qr_y + 150), SITE_URL, font=f_url, fill=DARK)
    corpo.append('<p>' + testo(None, M + 410, qr_y + 70, L.get("footerTagline", ""), f_url, BLUE)
                 + ' ' + testo(None, M + 410, qr_y + 150, SITE_URL, f_url, DARK) + '</p>')

    # ---- Footer: blocco affiliazioni (3 loghi + codice ESC) ----
    fy = H - 250
    d.line((M, fy - 30, W - M, fy - 30), fill=(214, 224, 236), width=4)
    piede.append(forma(M, fy - 32, W - M, fy - 28, (214, 224, 236)))
    esc = load_logo("static/images/quality-label-esc.png", 150)
    fep = load_logo("static/images/logo-fepivol.png", 150)
    snpc = load_logo("static/images/logo-snpc-volontariato.png", 150)
    x = M
    img.paste(esc, (x, fy), esc)
    piede.append(immagine("static/images/quality-label-esc.png", x, fy, esc.width, esc.height,
                          "Quality Label del Corpo europeo di solidarietà"))
    x += esc.width + 20
    f_code = font("7", 44)
    d.text((x, fy + 55), CODE_ESC, font=f_code, fill=BLUE)
    piede.append(testo(None, x, fy + 55, CODE_ESC, f_code, BLUE))
    x += text_w(d, CODE_ESC, f_code) + 90
    img.paste(fep, (x, fy), fep)
    piede.append(immagine("static/images/logo-fepivol.png", x, fy, fep.width, fep.height,
                          "FE.PI.VOL. — Federazione Provinciale del Volontariato di Protezione Civile"))
    x += fep.width + 90
    img.paste(snpc, (x, fy), snpc)
    piede.append(immagine("static/images/logo-snpc-volontariato.png", x, fy, snpc.width, snpc.height,
                          "Volontariato del Servizio Nazionale della Protezione Civile"))

    os.makedirs(OUTDIR, exist_ok=True)
    png = os.path.join(OUTDIR, f"poster-emergenza-{L['code']}.png")
    img.save(png, "PNG")
    pagina = PAGINA.format(lang=L["code"], titolo=html.escape(f'{L["title"]} — {L["endonimo"]}'),
                           font=FONTDIR, testa="".join(testa), corpo="".join(corpo), piede="".join(piede))
    return png, pagina


# Il disegno è a 150 dpi (2480 × 3508 px = A2): 1 px del disegno = 25,4/150 mm.
PAGINA = """<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8"><title>{titolo}</title>
<style>
@font-face {{ font-family: T; font-weight: 400; src: url("file://{font}/titillium-web-v10-latin-ext_latin-regular.ttf"); }}
@font-face {{ font-family: T; font-weight: 600; src: url("file://{font}/titillium-web-v10-latin-ext_latin-600.ttf"); }}
@font-face {{ font-family: T; font-weight: 700; src: url("file://{font}/titillium-web-v10-latin-ext_latin-700.ttf"); }}
@page {{ size: 420mm 594mm; margin: 0; }}
html, body {{ margin: 0; padding: 0; }}
body {{ width: 2480px; height: 3508px; position: relative; zoom: calc(96 / 150);
        font-family: T; background: #fff; overflow: hidden; }}
span, img, div {{ position: absolute; white-space: pre; display: block; }}
h1, h2, p, ol, li {{ margin: 0; padding: 0; font: inherit; list-style: none; }}
</style></head>
<body><header>{testa}</header><main>{corpo}</main><footer>{piede}</footer></body></html>
"""


def stampa_pdf(pagine):
    """Stampa le pagine HTML in PDF con i tag di struttura (Chromium)."""
    from playwright.sync_api import sync_playwright
    import tempfile
    with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
        # CHROMIUM_PATH: Chromium già installato, se Playwright non ha il suo
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None)
        pg = browser.new_page()
        for code, pagina in pagine:
            f = os.path.join(tmp, f"{code}.html")
            open(f, "w", encoding="utf-8").write(pagina)
            pg.goto("file://" + f)
            pg.evaluate("document.fonts.ready")
            out = os.path.join(OUTDIR, f"poster-emergenza-{code}.pdf")
            pg.pdf(path=out, width="420mm", height="594mm", print_background=True,
                   tagged=True, prefer_css_page_size=True)
            print(f"[ok] {code} -> {os.path.relpath(out, ROOT)}")
        browser.close()


def main():
    if not os.path.exists(I18N):
        print(f"ERRORE: manca {I18N}", file=sys.stderr); sys.exit(1)
    data = json.load(open(I18N, encoding="utf-8"))
    pagine = []
    for L in data:
        png, pagina = make_poster(L)
        pagine.append((L["code"], pagina))
        print(f"[ok] {L['code']} -> {os.path.relpath(png, ROOT)}")
    if "--solo-png" not in sys.argv:
        stampa_pdf(pagine)
    print(f"Generati {len(data)} poster in static/poster-emergenza-multilingua/")

if __name__ == "__main__":
    main()
