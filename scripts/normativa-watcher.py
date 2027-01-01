#!/usr/bin/env python3
"""
normativa-watcher.py — rassegna delle novità normative e degli atti di
interesse per la Protezione Civile (v2, 18/09/2026).

Due famiglie di fonti:

FONTI PRIMARIE (lette direttamente, ogni giorno) — "--fonti primarie"
- Albo pretorio del Comune di Genzano di Roma (portale jcitygov
  genzanodiroma.trasparenza-valutazione-merito.it): ordinanze, delibere,
  determinazioni, avvisi in pubblicazione.
- Gazzetta Ufficiale, Serie Generale (gazzettaufficiale.it): sommario di
  ogni numero uscito nella finestra.
- Normattiva (normattiva.it): elenco degli atti normativi dell'anno per
  data di emanazione (versione multivigente).
- BURL — Bollettino Ufficiale della Regione Lazio (sicer.regione.lazio.it):
  ricerca per parola nell'oggetto nella finestra di edizione.
- Consiglio regionale del Lazio, archivio notizie (consiglio.regione.lazio.it,
  dal 05/10/2026): notizie di Aula e Commissioni — proposte di legge,
  audizioni, approvazioni. Fino a quel giorno il lavoro delle Commissioni
  arrivava solo dalla rassegna stampa del lunedì: l'audizione del 1° ottobre
  sulla PL 281 (parte civile della Regione anche per i volontari di PC) è
  stata vista quattro giorni dopo.
- Comune di Genzano di Roma, sito istituzionale (dal 05/11/2026): avvisi,
  comunicati e notizie, che non sempre passano dall'albo.
- Gazzetta Ufficiale, 1a Serie speciale «Corte costituzionale» (dal
  05/11/2026): sentenze e ordinanze della Corte con l'oggetto per esteso.
- Regione Lazio, Città metropolitana di Roma Capitale e Prefettura di Roma:
  notizie dei rispettivi siti (dal 05/11/2026).

FONTE ISTITUZIONALE EUROPEA (letta con le primarie, ogni giorno)
- EU Space, «Image of the day» (eu-space.europa.eu/explore-euspace/images,
  dal 13/10/2026): le immagini satellitari Copernicus pubblicate ogni giorno
  dalla Commissione europea (alluvioni, incendi, eruzioni, siccità,
  temporali). Si tengono gli eventi di rischio nel Lazio o in Italia
  (diretta) e, come indirette, le immagini del Lazio senza un evento, i temi
  climatici e gli eventi su scala europea o mediterranea; paesaggi ed eventi
  di altri Paesi si scartano. "--fonti eu-space" legge solo questa fonte.

FONTI SECONDARIE (rassegna stampa, di norma settimanale) — "--fonti news"
- Google News RSS con query tematiche e site:
- Feed RSS istituzionali (TGR Lazio)
- Testate locali e agenzie lette dai loro feed (dal 05/11/2026): Castelli
  Notizie, Il Mamilio, Il Caffè, Controluce, RomaToday,
  Il Messaggero (Roma), ANSA Lazio e Il Giornale dei Castelli Romani (dalla home);
  riviste giuridiche Giurisprudenza Penale e Diritto.it per le sentenze
- Ricerche di Google News sulle sentenze in materia di protezione civile
  (Cassazione, tribunali, TAR, Consiglio di Stato, Corte dei conti)
- DPC: notizie e comunicati stampa dal file JSON pubblico del sito del
  Dipartimento (archivio completo con le date, nessuna chiave e nessun
  credito; dal 21/10/2026, prima la home e l'Area stampa via Firecrawl)

Ogni voce è classificata per RILEVANZA con un punteggio a parole chiave:
- "diretta"   → riguarda la protezione civile, il volontariato di PC, le
                emergenze, o il Comune di Genzano su temi di sicurezza;
- "indiretta" → temi contigui (terzo settore, eventi pubblici locali,
                meteo, ambiente, sanità d'emergenza, radiocomunicazioni);
- le voci senza alcuna corrispondenza vengono scartate per le fonti
  primarie (rumore) e per le news.

Uso:
    python3 scripts/normativa-watcher.py [--days 2] [--fonti primarie|news|tutte|eu-space]
        [--out novita.json] [--issue-body corpo.md] [--dedup-issues]
        [--escludi-url file.txt]

--dedup-issues  → con `gh` disponibile, scarta gli URL già comparsi nelle
                  issue con label `normativa-watcher` (stateless: nessun
                  file di stato da committare).
--escludi-url   → file con un URL per riga da scartare (per le sessioni
                  senza `gh`).

Dipendenze: solo stdlib per le fonti primarie; `feedparser` per le news.
Ogni fonte è fail-safe: se cade, viene registrata in `errori` (fonti
primarie ed EU Space) o in `errori_news` (Google News, feed, DPC) e le
altre proseguono; il workflow apre una issue `fonte-rotta` per ciascun
gruppo e chiude il run in rosso. Fino al 17/10/2026 gli errori della
rassegna stampa restavano solo nel log. Esce 0 (anche con zero hit), 1 solo
su errore d'uso.
"""
import argparse
import html as htmllib
import json
import os
import pathlib
import re
import shutil
import ssl
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import date, datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from zoneinfo import ZoneInfo

ROMA = ZoneInfo("Europe/Rome")


def oggi_roma() -> date:
    """Data di oggi in ora italiana (il runner è in UTC; audit 25/09/2026, F31)."""
    return datetime.now(ROMA).date()
from urllib.parse import quote_plus

UA = "PCGenzanoBot/1.0 (+https://www.protezionecivilegenzano.it/)"
TIMEOUT = 40

# ---------------------------------------------------------------------------
# Classificazione di rilevanza
# ---------------------------------------------------------------------------

# Sintassi delle parole chiave: confronto a parole intere (non scattano dentro
# altre parole: "rsa" non trova "bersaglieri"); un asterisco finale ammette
# qualunque desinenza ("calamit*" → calamità/calamitoso).

# Parole/frasi che rendono un atto DIRETTAMENTE interessante per il Gruppo.
KW_DIRETTE = [
    'protezione civile', 'protezionecivile', 'centro operativo comunale', 'c.o.c.', 'coc',
    'dipartimento della protezione civile', 'capo dipartimento', 'ordinanza del capo',
    'volontariato di protezione civile', 'organizzazioni di volontariato', 'colonna mobile',
    'stato di emergenza', 'stato di mobilitazione', 'calamit*', 'emergenz*',
    'allert*', 'centro funzionale', 'bollettino di criticit*',
    'incendi boschivi', 'incendio boschivo', 'antincendio boschivo', 'aib', 'campagna aib',
    'rischio idrogeologico', 'dissesto idrogeologico', 'rischio idraulico', 'rischio sismico',
    'alluvion*', 'esondazion*', 'frana', 'frane', 'franoso', 'franosa', 'franament*', 'sisma', 'sismic*', 'terremot*', 'maremot*', 'vulcan*',
    'piano di emergenza', 'piano comunale di emergenza', 'pianificazione di emergenza',
    'evacuazion*', 'aree di attesa', 'aree di ammassamento', 'aree di accoglienza',
    'it-alert', 'numero unico', 'nue 112', 'n.u.e.',
    'esercitazion*', 'vigili del fuoco', 'soccorso pubblico',
    'genzano di roma', 'genzano', 'castelli romani',
    'd.lgs. 1/2018', 'decreto legislativo 2 gennaio 2018', 'codice della protezione civile',
    'l.r. 2/2014', 'legge regionale 26 febbraio 2014',
    'ordinanza contingibile', 'ordinanza sindacale',
    'idrant*', 'autobott*', 'radiocomunicazion*', 'radioamator*',
    'servizio nazionale della protezione civile',
]

# Parole/frasi che rendono un atto INDIRETTAMENTE interessante.
KW_INDIRETTE = [
    'terzo settore', 'runts', 'odv', 'ets', 'volontari*', 'servizio civile',
    'sicurezza urbana', 'pubblica sicurezza', 'ordine pubblico', 'manifestazion*', 'evento pubblico',
    'sagr*', 'festa del pane', 'festa patronale', 'infiorat*', 'procession*', 'fiera', 'fiere', 'mercatin*',
    'concerto', 'concerti', 'spettacolo pirotecnico', 'fuochi', 'corteo', 'cortei', 'carneval*',
    'meteo*', 'maltempo', 'neve', 'gelo', 'ghiaccio', 'vento forte', 'ondata di calore', 'caldo',
    'siccit*', 'crisi idrica', 'idric*', 'diga', 'dighe', 'invaso', 'invasi', 'bacino', 'bacini',
    'ambient*', 'incendi*', 'rogh*', 'rifiuti', 'amianto',
    'sanit*', '118', 'ares', 'ambulanz*', 'defibrillator*', 'dae', 'primo soccorso', 'pandemi*', 'epidemi*',
    'scuol*', 'scolastic*', 'sicurezza stradale', 'viabilit*', 'chiusur*', 'strad*', 'transito',
    'blackout', 'energia elettrica', 'interruzion*', 'gas',
    'difesa civile', 'prefettur*', 'prefett*', 'sindac*', 'polizia locale',
    'lago di nemi', 'lago albano', 'nemi', 'ariccia', 'albano', 'lanuvio', 'velletri', 'marino',
    'parco dei castelli', 'bosch*', 'forestal*',
    'accessibilit*', 'disabilit*', 'fragil*', 'anzian*', 'rsa',
    'sicurezza sul lavoro', 'd.lgs. 81', 'antincendio',
    'cambiamenti climatici', 'clima', 'adattamento',
    'radio', 'frequenz*', 'telecomunicazion*',
    'ordinanz*', 'giornata', 'commemorazion*',
]

# Nelle fonti nazionali/regionali (GU, Normattiva, BURL) i termini troppo
# generici producono rumore: valgono solo per l'albo pretorio, dove
# l'ambito è già il territorio di Genzano.
KW_INDIRETTE_SOLO_ALBO = {
    'chiusur*', 'strad*', 'transito', 'viabilit*', 'radio', 'gas', 'clima', 'scuol*', 'scolastic*',
    'giornata', 'commemorazion*', 'sindac*', 'concerto', 'concerti', 'fiera', 'fiere', 'mercatin*',
    'corteo', 'cortei', 'carneval*', 'interruzion*', 'energia elettrica', 'rifiuti', 'bosch*', 'accessibilit*',
    'disabilit*', 'fragil*', 'anzian*', 'rsa', 'ambient*', 'sanit*', '118', 'ares', 'ambulanz*',
    'caldo', 'incendi*', 'rogh*', 'idric*', 'ordinanz*', 'diga', 'dighe', 'invaso', 'invasi', 'bacino', 'bacini', 'ets', 'odv',
    'prefett*', 'prefettur*', 'sagr*', 'procession*', 'fuochi', 'neve', 'gelo', 'ghiaccio',
}

# Rumore ricorrente: atti che citano parole-chiave in senso estraneo alla PC.
KW_RUMORE = [
    'liquidazione coatta', 'concorso pubblico', 'diario delle prove', 'graduatori*',
    "autorizzazione all'immissione in commercio", 'medicinal*', 'farmac*',
    'tasso di interesse', 'buoni del tesoro', 'cambi di riferimento', 'titoli di stato',
    'nomina del commissario liquidatore', 'scioglimento del consiglio comunale',
    'ruolo tari', 'imu', 'tributi', 'canone', 'affidamento diretto', 'impegno di spesa',
    'liquidazione fattura', 'liquidazione delle competenze', 'contributo economico',
    'mensa', 'refezione', 'asilo nido', 'cimiter*', 'lampade votive', 'loculi',
    'concessione edilizia', 'permesso di costruire', 'condono', 'sanatoria edilizia',
    'toponomastica', 'numerazione civica', 'patrocinio',
]

# Norme della SCUOLA che i materiali didattici del sito citano o applicano
# (Indicazioni nazionali, educazione civica, valutazione, inclusione,
# sicurezza a scuola). Non producono un articolo: diventano la categoria
# «scuola», da recepire in schede, kit e pagine per i docenti. Valgono solo
# per le fonti nazionali e regionali, mai per l'albo pretorio. Nate
# l'08/10/2026: il D.M. 221/2025 sulle nuove Indicazioni nazionali era
# uscito in Gazzetta a gennaio e nessun controllo lo aveva segnalato.
KW_SCUOLA = [
    "ministero dell'istruzione e del merito", 'indicazioni nazionali', 'curricolo',
    'educazione civica', 'valutazione periodica e finale', 'valutazione degli apprendimenti',
    'inclusione scolastica', 'alunni con disabilit*', 'piano educativo individualizzato',
    'disturbi specifici di apprendimento', 'bisogni educativi speciali',
    'competenze trasversali e per l\'orientamento', 'formazione scuola-lavoro',
    'sicurezza nelle scuole', 'sicurezza degli edifici scolastici', 'edilizia scolastica',
    'istituzioni scolastiche', 'scuola dell\'infanzia', 'primo ciclo di istruzione',
    'secondo ciclo di istruzione', 'licei', 'istituti tecnici', 'istituti professionali',
]

_RE_CACHE = {}


def _pattern(kw):
    if kw not in _RE_CACHE:
        prefisso = kw.endswith('*')
        base = re.escape(kw.rstrip('*'))
        _RE_CACHE[kw] = re.compile(r'(?<![\w])' + base + (r'' if prefisso else r'(?![\w])'), re.I)
    return _RE_CACHE[kw]


def normalizza(s):
    s = htmllib.unescape(s or '')
    return re.sub(r'\s+', ' ', s).strip().lower()


def _trova(lista, testo, escludi=frozenset()):
    return [k for k in lista if k not in escludi and _pattern(k).search(testo)]


def classifica(testo, fonte_albo=False):
    """Ritorna (rilevanza, motivi) con rilevanza in {'diretta','indiretta','scuola',None}.

    Fonti nazionali/regionali: "Genzano"/"Castelli Romani" da soli valgono come
    rilevanza indiretta (serve anche un tema PC per la diretta). Albo pretorio:
    il territorio è implicito e non conta; conta il tema (PC, sicurezza,
    eventi pubblici) e ogni ordinanza è almeno indiretta.
    """
    t = normalizza(testo)
    territorio = {'genzano di roma', 'genzano', 'castelli romani'}
    dirette = _trova(KW_DIRETTE, t, escludi=territorio if fonte_albo else frozenset())
    indirette = _trova(KW_INDIRETTE, t, escludi=frozenset() if fonte_albo else KW_INDIRETTE_SOLO_ALBO)
    rumore = _trova(KW_RUMORE, t)
    solo_territorio = bool(dirette) and set(dirette) <= territorio
    if dirette and not solo_territorio:
        if rumore and len(dirette) == 1 and not fonte_albo:
            return 'indiretta', sorted(set(dirette + rumore))
        return 'diretta', sorted(set(dirette))
    if solo_territorio:
        return 'indiretta', sorted(set(dirette + indirette))
    if indirette and (fonte_albo or not rumore):
        return 'indiretta', sorted(set(indirette))
    if not fonte_albo:
        scuola = _trova(KW_SCUOLA, t)
        if scuola and not rumore:
            return 'scuola', sorted(set(scuola))
    return None, []


# ---------------------------------------------------------------------------
# Utilità HTTP (stdlib)
# ---------------------------------------------------------------------------

class Cliente:
    """Piccolo client HTTP con cookie jar (serve a SICER e al portale jcitygov)."""

    def __init__(self):
        import http.cookiejar
        self.jar = http.cookiejar.CookieJar()
        # Il sito del Consiglio regionale del Lazio non invia il certificato
        # intermedio (GlobalSign RSA OV SSL CA 2018): senza, la verifica fallisce
        # con «unable to get local issuer certificate» (guasto dell'11/11/2026).
        # L'intermedio ufficiale (AIA di GlobalSign, valido fino al 2028) sta in
        # scripts/certificati/ e si aggiunge ai certificati di sistema: la
        # verifica resta completa, nessun controllo viene disattivato.
        ctx = ssl.create_default_context()
        pem = pathlib.Path(__file__).parent / 'certificati' / 'globalsign-rsa-ov-ssl-ca-2018.pem'
        if pem.exists():
            ctx.load_verify_locations(cafile=str(pem))
        self.opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar),
                                                  urllib.request.HTTPSHandler(context=ctx))

    def get(self, url, referer=None):
        req = urllib.request.Request(url, headers={'User-Agent': UA, **({'Referer': referer} if referer else {})})
        # Un 429 (troppe richieste dallo stesso indirizzo, tipico dei runner
        # condivisi) si riprova con attese crescenti, rispettando Retry-After
        # fino a 90 secondi; ogni altro errore risale subito.
        # Una connessione interrotta (la Gazzetta Ufficiale lo fa spesso: il
        # 05/11/2026 una richiesta su tre) si riprova due volte prima di
        # dichiarare la fonte in errore.
        interruzioni = [5, 15]
        for attesa in (15, 45, None):
            try:
                while True:
                    try:
                        with self.opener.open(req, timeout=TIMEOUT) as r:
                            return decodifica(r.read(), r.headers.get_content_charset())
                    except (ConnectionResetError, urllib.error.URLError) as e:
                        if isinstance(e, urllib.error.HTTPError) or not interruzioni:
                            raise
                        pausa_rete = interruzioni.pop(0)
                        print(f'  [info] connessione interrotta da {urllib.parse.urlparse(url).netloc}: '
                              f'riprovo fra {pausa_rete} s ({e})', file=sys.stderr)
                        time.sleep(pausa_rete)
            except urllib.error.HTTPError as e:
                if e.code != 429 or attesa is None:
                    raise
                try:
                    pausa = min(int(e.headers.get('Retry-After', attesa)), 90)
                except (TypeError, ValueError):
                    pausa = attesa
                print(f'  [info] 429 da {urllib.parse.urlparse(url).netloc}: riprovo fra {pausa} s', file=sys.stderr)
                time.sleep(max(pausa, attesa))

    def post(self, url, data, referer=None):
        body = urllib.parse.urlencode(data).encode('utf-8')
        req = urllib.request.Request(url, data=body, method='POST', headers={
            'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded',
            **({'Referer': referer} if referer else {})})
        with self.opener.open(req, timeout=TIMEOUT) as r:
            return decodifica(r.read(), r.headers.get_content_charset())


# Territorio del Gruppo per la sezione «Notizie del territorio» della issue
# (07/11/2026). Il 06/11/2026 la notizia di Castelli Notizie sui 345 mila euro
# per gli alberi di Genzano era fra le voci trovate, ma la routine ha guardato
# solo una parte della rassegna e ha chiuso il giro senza nominarla. Le voci
# del territorio stanno ora in cima alla issue, tutte e in chiaro, e
# scripts/check-rassegna-coperta.py blocca la chiusura se il commento non le
# nomina una per una.
TERRITORIO_LOCALE = [
    'genzano', 'castelli romani', 'ariccia', 'albano', 'lanuvio', 'nemi', 'velletri',
    'marino', 'castel gandolfo', 'frascati', 'grottaferrata', 'rocca di papa',
    'rocca priora', 'monte porzio catone', 'monte compatri', 'colonna', 'lariano',
    'cecchina', 'pavona', 'landi', 'lago albano', 'lago di nemi',
]


def e_locale(voce_rassegna):
    """True se titolo o sommario parlano di Genzano o dei Castelli Romani."""
    if voce_rassegna.get('fonte_tipo') == 'primaria' and voce_rassegna.get('fonte', '').startswith(('Albo pretorio', 'Comune di Genzano')):
        return True
    testo = normalizza((voce_rassegna.get('titolo') or '') + ' ' + (voce_rassegna.get('sommario') or ''))
    # Il nome di una testata nel titolo («… - Il Giornale dei Castelli Romani») non è un luogo.
    testo = re.sub(r'(il )?giornale dei castelli romani|castelli notizie', ' ', testo)
    return bool(_trova(TERRITORIO_LOCALE, testo))


def decodifica(raw, charset=None):
    for enc in ([charset] if charset else []) + ['utf-8', 'latin-1']:
        try:
            return raw.decode(enc)
        except (UnicodeDecodeError, LookupError, TypeError):
            continue
    return raw.decode('utf-8', errors='replace')


def solo_testo(frammento):
    t = re.sub(r'<(script|style).*?</\1>', '', frammento, flags=re.S)
    t = re.sub(r'<br\s*/?>', ' ', t)
    t = re.sub(r'<[^>]+>', ' ', t)
    return re.sub(r'\s+', ' ', htmllib.unescape(t)).strip()


def campi_nascosti(pagina):
    return {m.group(1): m.group(2) for m in re.finditer(
        r'<input[^>]*name="([^"]+)"[^>]*value="([^"]*)"', pagina, flags=re.I)}


def parse_data_it(s):
    m = re.search(r'(\d{1,2})[/-](\d{1,2})[/-](\d{4})', s or '')
    if not m:
        return None
    try:
        return date(int(m.group(3)), int(m.group(2)), int(m.group(1)))
    except ValueError:
        return None


def parse_data_iso(s):
    m = re.search(r'(\d{4})-(\d{2})-(\d{2})', s or '')
    if not m:
        return None
    try:
        return date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
    except ValueError:
        return None


def voce(fonte, fonte_tipo, titolo, link, data_pub, tipo_atto='', numero='', ente='', sommario='', fonte_albo=False):
    rilevanza, motivi = classifica(f'{tipo_atto} {titolo} {"" if fonte_albo else ente} {sommario}', fonte_albo=fonte_albo)
    return {
        'fonte': fonte,
        'fonte_tipo': fonte_tipo,      # primaria | news
        'titolo': titolo,
        'link': link,
        'published': data_pub.isoformat() if isinstance(data_pub, date) else data_pub,
        'tipo_atto': tipo_atto,
        'numero': numero,
        'ente': ente,
        'sommario': (sommario or '')[:300],
        'rilevanza': rilevanza,
        'motivi': motivi,
    }


# ---------------------------------------------------------------------------
# FONTE PRIMARIA 1 — Albo pretorio del Comune di Genzano di Roma
# ---------------------------------------------------------------------------

ALBO_BASE = 'https://genzanodiroma.trasparenza-valutazione-merito.it'
ALBO_LISTA = ALBO_BASE + '/web/trasparenza/papca-ap/-/papca/igrid/5986'      # atti in pubblicazione
ALBO_PAGINAZIONE = (ALBO_BASE + '/web/trasparenza/papca-ap?p_p_id=jcitygovalbopubblicazioni_WAR_jcitygovalbiportlet'
                    '&p_p_lifecycle=1&p_p_state=pop_up&p_p_mode=view'
                    '&_jcitygovalbopubblicazioni_WAR_jcitygovalbiportlet_action=eseguiPaginazione')


def fetch_albo_genzano(cutoff, errori):
    out = []
    cli = Cliente()
    try:
        pagina = cli.get(ALBO_LISTA)
        # Chiediamo 50 righe per pagina: con 2 giorni di finestra basta e avanza.
        try:
            pagina2 = cli.post(ALBO_PAGINAZIONE, {'hidden_page_size': '50', 'hidden_page_to': '1'}, referer=ALBO_LISTA)
            if 'master-detail-list-line' in pagina2:
                pagina = pagina2
        except Exception as e:  # noqa: BLE001
            print(f'  [warn] albo: paginazione a 50 non riuscita, uso 20 righe ({e})', file=sys.stderr)
        righe = re.findall(r'<tr class="master-detail-list-line[^"]*"[^>]*data-id="(\d+)">(.*?)</tr>', pagina, flags=re.S)
        if not righe:
            raise RuntimeError('nessuna riga trovata: struttura della pagina cambiata?')
        for id_atto, riga in righe:
            celle = re.findall(r'<td[^>]*class="([^"]+)"[^>]*>(.*?)</td>', riga, flags=re.S)
            c = {k.split()[0]: solo_testo(v) for k, v in celle}
            registro = c.get('annonumeroregistrazione', '')
            numero = c.get('annonumero', '')
            tipo = c.get('categoria', '').replace(' / ', ' / ')
            oggetto = c.get('oggetto', '')
            periodo = c.get('periodo-pubblicazione', '')
            inizio = parse_data_it(periodo)
            if inizio and inizio < cutoff:
                continue
            link = f'{ALBO_BASE}/web/trasparenza/papca-ap/-/papca/display/{id_atto}'
            v = voce('Albo pretorio — Comune di Genzano di Roma', 'primaria', oggetto, link, inizio,
                     tipo_atto=tipo, numero=f'{numero} (reg. {registro})', ente='Comune di Genzano di Roma',
                     fonte_albo=True)
            if v['rilevanza']:
                out.append(v)
    except Exception as e:  # noqa: BLE001
        errori.append(f'Albo pretorio Genzano: {e}')
        print(f'  [error] albo pretorio: {e}', file=sys.stderr)
    return out


# ---------------------------------------------------------------------------
# FONTE PRIMARIA 2 — Gazzetta Ufficiale, Serie Generale
# ---------------------------------------------------------------------------

GU_BASE = 'https://www.gazzettaufficiale.it'
GU_30GIORNI = GU_BASE + '/30giorni/serie_generale'


GU_SERIE = {
    'serie_generale': 'Serie Generale',
    # Dal 05/11/2026: sentenze e ordinanze della Corte costituzionale, con
    # l'oggetto scritto per esteso («Protezione civile - Norme della
    # Regione…»). Il sito della Corte chiede un CAPTCHA già alla seconda
    # richiesta; la Gazzetta è la pubblicazione ufficiale delle decisioni.
    'corte_costituzionale': '1a Serie speciale — Corte costituzionale',
}


def fetch_gazzetta_ufficiale(cutoff, errori, serie='serie_generale'):
    out = []
    cli = Cliente()
    try:
        elenco = cli.get(f'{GU_BASE}/30giorni/{serie}')
        numeri = sorted(set(re.findall(r'dataPubblicazioneGazzetta=(\d{4})(\d{2})(\d{2})&numeroGazzetta=(\d+)', elenco)))
        if not numeri:
            raise RuntimeError('elenco ultimi 30 giorni vuoto: struttura cambiata?')
        for aaaa, mm, gg, n in numeri:
            d = date(int(aaaa), int(mm), int(gg))
            if d < cutoff:
                continue
            url = f'{GU_BASE}/gazzetta/{serie}/caricaDettaglio?dataPubblicazioneGazzetta={aaaa}-{mm}-{gg}&numeroGazzetta={n}'
            try:
                sommario = cli.get(url)
            except Exception as e:  # noqa: BLE001
                errori.append(f'GU {GU_SERIE[serie]} n. {n} del {gg}/{mm}/{aaaa}: {e}')
                continue
            out.extend(_parse_sommario_gu(sommario, d, n, serie))
    except Exception as e:  # noqa: BLE001
        errori.append(f'Gazzetta Ufficiale ({GU_SERIE[serie]}): {e}')
        print(f'  [error] gazzetta ufficiale: {e}', file=sys.stderr)
    return out


def fetch_gu_corte_costituzionale(cutoff, errori):
    # Solo rilevanza diretta: le parole chiave indirette pescano decisioni
    # estranee (diffamazione militare per «manifestazione», reati stradali).
    return [v for v in fetch_gazzetta_ufficiale(cutoff, errori, serie='corte_costituzionale')
            if v['rilevanza'] == 'diretta']


def _parse_sommario_gu(pagina, d, numero_gu, serie='serie_generale'):
    """Scorre il sommario in ordine: rubrica/emettitore aggiornano il contesto,
    ogni coppia di link (estremi + oggetto) è un atto."""
    out = []
    rubrica = ente = ''
    visti = set()
    token = re.compile(
        r'<span class="rubrica">(.*?)</span>|<span class="emettitore">(.*?)</span>|'
        r'<a href="(/atto/' + serie + r'/caricaDettaglioAtto/originario\?[^"]+)">\s*<span class="data">(.*?)</span>\s*</a>\s*'
        r'<a href="[^"]+">(.*?)(?:<span class="riferimento">|</a>)', flags=re.S)
    for m in token.finditer(pagina):
        if m.group(1) is not None:
            rubrica = solo_testo(m.group(1))
            ente = ''
        elif m.group(2) is not None:
            ente = solo_testo(m.group(2))
        else:
            href, estremi, oggetto = m.group(3), solo_testo(m.group(4)), solo_testo(m.group(5))
            codice = re.search(r'codiceRedazionale=([^&]+)', href)
            chiave = codice.group(1) if codice else href
            if chiave in visti:
                continue
            visti.add(chiave)
            link = GU_BASE + htmllib.unescape(href)
            titolo = f'{estremi} — {oggetto}' if estremi else oggetto
            v = voce(f'Gazzetta Ufficiale — {GU_SERIE[serie]} n. {numero_gu}', 'primaria', titolo, link, d,
                     tipo_atto=estremi.split(' ')[0] if estremi else '', numero=estremi,
                     ente=f'{rubrica} · {ente}'.strip(' ·'))
            if v['rilevanza']:
                out.append(v)
    return out


# ---------------------------------------------------------------------------
# FONTE PRIMARIA 3 — Normattiva (elenco atti per data di emanazione)
# ---------------------------------------------------------------------------

NORMATTIVA_BASE = 'https://www.normattiva.it'


def fetch_normattiva(cutoff, errori):
    out = []
    cli = Cliente()
    try:
        anno = oggi_roma().year
        # Dal 10/12/2026: dal runner di GitHub la pagina arrivava senza atti a intermittenza
        # (09/12, 08/12, 07/12) mentre da altre reti la struttura è invariata (19-20 atti).
        # Si riprova fino a 3 volte con pause crescenti e, se la pagina resta vuota, l'errore
        # riporta dimensione e titolo della risposta, per distinguere una pagina di blocco
        # da un cambio di struttura.
        # Dal 01/01/2027: a inizio anno la pagina dell'anno corrente è vuota per davvero (nessun
        # atto emanato nel nuovo anno) mentre gli atti emanati a dicembre e pubblicati in GU a
        # gennaio stanno nell'elenco dell'anno prima. Si leggono quindi l'anno corrente e, finché
        # la finestra di ricerca (cutoff) ricade nell'anno prima, anche quello; l'errore scatta
        # solo se nessuno dei due anni ha atti.
        anni = [anno] + ([anno - 1] if cutoff.year < anno else [])
        pagine_anni = {}
        blocchi, pagina = [], ''
        for a_ in anni:
            bl_a, pg_a = [], ''
            for tentativo in range(3):
                pg_a = cli.get(f'{NORMATTIVA_BASE}/ricerca/elencoPerData/anno/{a_}')
                bl_a = re.findall(r'<div id="collapseDiv_\d+" class="collapse-div boxAtto[^"]*"[^>]*>(.*?)(?=<div id="collapseDiv_|<!-- fine lista|</section>)', pg_a, flags=re.S)
                if bl_a:
                    break
                time.sleep(20 * (tentativo + 1))
            # A inizio anno il vuoto dell'anno corrente si accetta solo dopo i 3 tentativi e
            # solo se la risposta è la pagina dei risultati di Normattiva (titolo riconosciuto):
            # una risposta di blocco o intermittente resta un errore (regola «nessun guasto ignorato»).
            if not bl_a and a_ == anno and len(anni) > 1:
                if 'Risultato ricerca' not in pg_a:
                    raise RuntimeError(f'pagina {a_} non riconosciuta dopo 3 tentativi (risposta di {len(pg_a)} caratteri)')
            pagina = pg_a
            blocchi += bl_a
        if not blocchi:
            titolo_p = re.search(r'<title[^>]*>(.*?)</title>', pagina, flags=re.S | re.I)
            raise RuntimeError('nessun atto nella pagina dopo 3 tentativi: struttura cambiata? '
                               f'(risposta di {len(pagina)} caratteri, titolo «{(titolo_p.group(1).strip() if titolo_p else "assente")[:80]}»)')
        for b in blocchi:
            href = re.search(r'href="(/atto/caricaDettaglioAtto\?[^"]+)"', b)
            testo = solo_testo(b)
            m_gu = re.search(r'\(GU n\.\s*(\d+) del (\d{2}-\d{2}-\d{4})\)', testo)
            d = parse_data_it(m_gu.group(2).replace('-', '/')) if m_gu else None
            if d and d < cutoff:
                continue
            if not d:
                # senza data di GU non possiamo finestrare: saltiamo (atti in attesa)
                continue
            titolo = re.sub(r'\s*\(GU n\..*$', '', testo).strip()
            link = NORMATTIVA_BASE + htmllib.unescape(href.group(1)).strip() if href else f'{NORMATTIVA_BASE}/ricerca/elencoPerData/anno/{anno}'
            link = re.sub(r'\s+', '', link)
            estremi = re.match(r'([A-ZÀ-Ü\-\. ]+ \d{1,2} [A-Za-z]+ \d{4}, n\. \d+)', titolo)
            v = voce('Normattiva — atti per data di emanazione', 'primaria', titolo, link, d,
                     tipo_atto=titolo.split(' ')[0], numero=estremi.group(1) if estremi else '',
                     ente=f'GU n. {m_gu.group(1)}' if m_gu else '')
            if v['rilevanza']:
                out.append(v)
    except Exception as e:  # noqa: BLE001
        errori.append(f'Normattiva: {e}')
        print(f'  [error] normattiva: {e}', file=sys.stderr)
    return out


# ---------------------------------------------------------------------------
# FONTE PRIMARIA 4 — BURL, Bollettino Ufficiale della Regione Lazio (SICER)
# ---------------------------------------------------------------------------

BURL_FRONTEND = 'https://sicer.regione.lazio.it/PublicBur/burlazio/FrontEnd'
BURL_RICERCA = BURL_FRONTEND + '/RicercaAtto'
BURL_PAROLE = [
    'protezione civile', 'emergenza', 'calamit', 'allerta', 'incendi', 'volontariato',
    'idrogeologic', 'sismic', 'Genzano', 'Castelli Romani', 'esercitazione', 'meteo',
]


def fetch_burl(cutoff, errori):
    out = []
    cli = Cliente()
    visti = set()
    try:
        form = cli.get(BURL_RICERCA)
        nascosti = campi_nascosti(form)
        if 'BL_ID' not in nascosti:
            raise RuntimeError('form di ricerca senza campi nascosti: struttura cambiata?')
        da = cutoff.strftime('%d/%m/%Y')
        a = oggi_roma().strftime('%d/%m/%Y')
        for parola in BURL_PAROLE:
            dati = dict(nascosti)
            dati.update({'BL_ACTION': 'CERCA', 'BL_PAR_OGGETTO_ATTO_0': parola,
                         'BL_PAR_DATA_DA_EDIZ_0': da, 'BL_PAR_DATA_A_EDIZ_0': a,
                         'BL_PAR_NUMERO_ATTO_0': '', 'BL_PAR_DATA_ATTO_0': '', 'BL_PAR_NUMERO_EDIZ_0': ''})
            try:
                ris = cli.post(BURL_FRONTEND, dati, referer=BURL_RICERCA)
            except Exception as e:  # noqa: BLE001
                errori.append(f'BURL ricerca "{parola}": {e}')
                continue
            for riga in re.findall(r'<tr[^>]*>(.*?)</tr>', ris, flags=re.S):
                celle = [solo_testo(c) for c in re.findall(r'<td[^>]*>(.*?)</td>', riga, flags=re.S)]
                if len(celle) < 9:
                    continue
                oggetto, num_atto, _num0, data_atto, _amg, tipo, num_ed, tipo_ed, data_ed = celle[:9]
                pdf = re.search(r"onGenericStreamRead\('([^']+)'\)", riga)
                chiave = pdf.group(1) if pdf else f'{num_atto}|{data_atto}'
                if chiave in visti:
                    continue
                visti.add(chiave)
                d = parse_data_it(data_ed)
                if d and d < cutoff:
                    continue
                link = f'{BURL_RICERCA}#atto={urllib.parse.quote(num_atto)}&ediz={num_ed}&data={d.isoformat() if d else ""}'
                if pdf:
                    link = f'https://www.regione.lazio.it/bur?vw=ultimibur#{pdf.group(1)}'
                v = voce(f'BURL Lazio n. {num_ed} ({tipo_ed}) del {data_ed}', 'primaria', oggetto, link, d,
                         tipo_atto=tipo, numero=f'{num_atto} del {data_atto}', ente='Regione Lazio',
                         sommario=f'file {pdf.group(1)} — ricerca atto puntuale su sicer.regione.lazio.it' if pdf else '')
                if v['rilevanza']:
                    out.append(v)
    except Exception as e:  # noqa: BLE001
        errori.append(f'BURL Lazio: {e}')
        print(f'  [error] burl: {e}', file=sys.stderr)
    return out


# ---------------------------------------------------------------------------
# FONTE PRIMARIA 5 — Consiglio regionale del Lazio, archivio notizie
# ---------------------------------------------------------------------------

CRL_BASE = 'https://www.consiglio.regione.lazio.it/consiglio-regionale/'
CRL_ELENCO = CRL_BASE + '?vw=newselenco'
CRL_MAX_DETTAGLI = 25   # quante notizie nella finestra si aprono per leggere il testo


def fetch_consiglio_lazio(cutoff, errori):
    """Notizie del Consiglio regionale (Aula + Commissioni) nella finestra.

    L'elenco (`?vw=newselenco`) è una lista `<li>GG/MM/AAAA - <a href='?vw=newsDettaglio&id=…'>`.
    Il titolo da solo spesso non nomina la protezione civile («Tutela di
    sanitari, trasportatori e volontari…»): per ogni notizia nella finestra
    si apre la pagina di dettaglio e si classifica anche il testo.
    """
    out = []
    cli = Cliente()
    try:
        pagina = cli.get(CRL_ELENCO)
        righe = re.findall(r"<li>\s*(\d{2}/\d{2}/\d{4})\s*-\s*<a href='([^']+)'[^>]*>(.*?)</a>", pagina, flags=re.S)
        if not righe:
            raise RuntimeError('nessuna notizia trovata: struttura della pagina cambiata?')
        aperte = 0
        non_letti = []
        for data_txt, href, titolo_html in righe:
            d = parse_data_it(data_txt)
            if not d or d < cutoff:
                continue
            titolo = solo_testo(titolo_html)
            link = CRL_BASE + htmllib.unescape(href).lstrip('/')
            sommario = ''
            if aperte < CRL_MAX_DETTAGLI:
                aperte += 1
                try:
                    dett = cli.get(link, referer=CRL_ELENCO)
                    corpo = solo_testo(dett)
                    fine = corpo.find('A cura dell')
                    if fine > 0:
                        corpo = corpo[:fine]
                    i = corpo.rfind(titolo)   # l'ultima occorrenza: prima ci sono menu e briciole
                    sommario = corpo[i + len(titolo):i + len(titolo) + 4000] if i >= 0 else corpo[:4000]
                except Exception as e:  # noqa: BLE001
                    print(f'  [warn] consiglio regionale: dettaglio non letto ({e})', file=sys.stderr)
                    non_letti.append(f'{link} ({e})')
            v = voce('Consiglio regionale del Lazio — notizie', 'primaria', titolo, link, d,
                     tipo_atto='Notizia Aula/Commissioni', ente='Consiglio regionale del Lazio', sommario=sommario)
            if v['rilevanza']:
                out.append(v)
        if non_letti:
            # Una notizia classificata dal solo titolo può sfuggire (il titolo
            # spesso non nomina la protezione civile): è un guasto, non un dettaglio.
            errori.append(f'Consiglio regionale del Lazio: {len(non_letti)} notizie non lette, classificate dal solo '
                          f'titolo: ' + '; '.join(non_letti[:3]))
    except Exception as e:  # noqa: BLE001
        errori.append(f'Consiglio regionale del Lazio: {e}')
        print(f'  [error] consiglio regionale: {e}', file=sys.stderr)
    return out


# ---------------------------------------------------------------------------
# FONTI ISTITUZIONALI DEL TERRITORIO (dal 05/11/2026)
# ---------------------------------------------------------------------------
# Richiesta dell'utente del 05/11/2026: «volevo ampliare di tanto le fonti».
# Prima di questa data le notizie del Comune di Genzano (diverse dagli atti
# dell'albo), della Regione, della Città metropolitana, della Prefettura e
# arrivavano solo se una testata le riprendeva su Google News. Tutte
# verificate il 05/11/2026 con richieste vere. Gli albi dei Comuni vicini
# NON si leggono, per decisione dell'utente dello stesso giorno: «Ma perché
# metti gli altri albi pretori?? Non ci competono!!».

MESI_IT = {m: i for i, m in enumerate(
    ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto',
     'settembre', 'ottobre', 'novembre', 'dicembre'], start=1)}


def parse_data_estesa(s):
    """«5 Novembre 2026» → date."""
    m = re.search(r'(\d{1,2})\s+([A-Za-zàé]+)\s+(\d{4})', s or '')
    if not m or m.group(2).lower() not in MESI_IT:
        return None
    try:
        return date(int(m.group(3)), MESI_IT[m.group(2).lower()], int(m.group(1)))
    except ValueError:
        return None


COMUNE_BASE = 'https://www.comune.genzanodiroma.roma.it'
COMUNE_SEZIONI = [('avvisi', 'Avviso'), ('comunicati', 'Comunicato'), ('notizie', 'Notizia')]


def fetch_comune_genzano(cutoff, errori):
    """Avvisi, comunicati e notizie del sito del Comune (modello Comuni di Designers Italia).

    Ogni sezione è un elenco di card `it-card` con titolo, sommario e
    `<time datetime="AAAA-MM-GG">`. Il territorio è implicito, come per l'albo.
    """
    out = []
    cli = Cliente()
    for sezione, tipo in COMUNE_SEZIONI:
        url = f'{COMUNE_BASE}/tipi-di-notizia/{sezione}'
        try:
            pagina = cli.get(url)
            card = re.findall(r'<article class="it-card.*?</article>', pagina, flags=re.S)
            if not card:
                raise RuntimeError('nessuna card trovata: struttura della pagina cambiata?')
            for c in card:
                t = re.search(r'it-card-title[^>]*>\s*<a href="([^"]+)"[^>]*>(.*?)</a>', c, flags=re.S)
                d = parse_data_iso((re.search(r'datetime="([^"]+)"', c) or [None, ''])[1])
                if not t or not d or d < cutoff:
                    continue
                sommario = solo_testo((re.search(r'it-card-text[^>]*>(.*?)</p>', c, flags=re.S) or [None, ''])[1])
                v = voce('Comune di Genzano di Roma — avvisi e notizie', 'primaria', solo_testo(t.group(2)),
                         urllib.parse.urljoin(COMUNE_BASE, htmllib.unescape(t.group(1))), d, tipo_atto=tipo,
                         ente='Comune di Genzano di Roma', sommario=sommario, fonte_albo=True)
                if v['rilevanza']:
                    out.append(v)
        except Exception as e:  # noqa: BLE001
            errori.append(f'Comune di Genzano ({sezione}): {e} ({url})')
            print(f'  [error] comune di genzano {sezione}: {e}', file=sys.stderr)
    return out


REGIONE_BASE = 'https://www.regione.lazio.it'
REGIONE_PAGINE = 3   # dieci notizie per pagina: la Regione ne pubblica 5-10 al giorno


def fetch_regione_lazio(cutoff, errori):
    """Notizie della Regione Lazio (tutti i temi), elenco `GG/MM/AAAA - titolo`.

    Il tema sta nell'indirizzo (`/notizie/protezione-civile/…`): si aggiunge
    al testo da classificare, perché spesso il titolo non lo dice.
    """
    out = []
    cli = Cliente()
    try:
        trovate = 0
        for n in range(1, REGIONE_PAGINE + 1):
            url = REGIONE_BASE + '/notizie' + (f'?pagina={n}' if n > 1 else '')
            pagina = cli.get(url)
            righe = re.findall(r'<a title="[^"]*"[^>]*href="(/notizie/[^"]+)">.*?list-item-title">\s*'
                               r'(\d{2}/\d{2}/\d{4})\s*-(.*?)</span>', pagina, flags=re.S)
            if not righe and n == 1:
                raise RuntimeError('nessuna notizia trovata: struttura della pagina cambiata?')
            vecchie = 0
            for href, data_txt, titolo_html in righe:
                trovate += 1
                d = parse_data_it(data_txt)
                if not d or d < cutoff:
                    vecchie += 1
                    continue
                tema = href.split('/')[2].replace('-', ' ') if href.count('/') >= 3 else ''
                v = voce('Regione Lazio — notizie', 'primaria', solo_testo(titolo_html), REGIONE_BASE + href, d,
                         tipo_atto='Notizia', ente='Regione Lazio', sommario=tema)
                if v['rilevanza']:
                    out.append(v)
            if vecchie == len(righe):
                break
    except Exception as e:  # noqa: BLE001
        errori.append(f'Regione Lazio (notizie): {e}')
        print(f'  [error] regione lazio: {e}', file=sys.stderr)
    return out


CM_NOTIZIE = 'https://www.cittametropolitanaroma.it/tipi-di-notizia/notizie'
PREFETTURA_NOTIZIE = 'https://prefettura.interno.gov.it/it/prefetture/roma/notizie'


def fetch_citta_metropolitana(cutoff, errori):
    out = []
    try:
        pagina = Cliente().get(CM_NOTIZIE)
        schede = re.findall(r'<article\b[^>]*>(.*?)</article>', pagina, flags=re.S)
        date_lette = False
        for scheda in schede:
            titolo = re.search(r'<h3\b[^>]*>\s*<a\b[^>]*\bhref="(/novita/[^"]+)"[^>]*>(.*?)</a>',
                               scheda, flags=re.S)
            data = re.search(r'<time\b[^>]*\bdatetime="([^"]+)"', scheda)
            if not titolo or not data:
                continue
            d = parse_data_iso(data[1])
            if not d:
                continue
            date_lette = True
            if d < cutoff:
                continue
            sommario = re.search(r'<p class="it-card-text"[^>]*>(.*?)</p>', scheda, flags=re.S)
            link = urllib.parse.urljoin(CM_NOTIZIE, titolo[1])
            v = voce('Città metropolitana di Roma Capitale — notizie', 'primaria', solo_testo(titolo[2]), link, d,
                     tipo_atto='Notizia', ente='Città metropolitana di Roma Capitale',
                     sommario=solo_testo(sommario[1]) if sommario else '')
            if v['rilevanza']:
                out.append(v)
        if not date_lette:
            raise RuntimeError('nessuna notizia datata trovata: struttura della pagina cambiata?')
    except Exception as e:  # noqa: BLE001
        errori.append(f'Città metropolitana di Roma: {e} ({CM_NOTIZIE})')
        print(f'  [error] città metropolitana: {e}', file=sys.stderr)
    return out


def fetch_prefettura_roma(cutoff, errori):
    out = []
    try:
        pagina = Cliente().get(PREFETTURA_NOTIZIE)
        righe = re.findall(r'<h3>\s*<a href="(/it/prefetture/roma/notizie/[^"]+)"[^>]*>(.*?)</a>\s*</h3>(.*?)'
                           r'field--name-field-date.*?datetime="([^"]+)"', pagina, flags=re.S)
        if not righe:
            raise RuntimeError('nessuna notizia trovata: struttura della pagina cambiata?')
        for href, titolo, resto, data_iso in righe:
            d = parse_data_iso(data_iso)
            if not d or d < cutoff:
                continue
            sommario = solo_testo((re.search(r'testo-introduttivo[^>]*>(.*?)</div>', resto, flags=re.S) or [None, ''])[1])
            v = voce('Prefettura di Roma — notizie', 'primaria', solo_testo(titolo),
                     'https://prefettura.interno.gov.it' + href, d, tipo_atto='Notizia',
                     ente='Prefettura di Roma', sommario=sommario)
            if v['rilevanza']:
                out.append(v)
    except Exception as e:  # noqa: BLE001
        errori.append(f'Prefettura di Roma: {e} ({PREFETTURA_NOTIZIE})')
        print(f'  [error] prefettura di roma: {e}', file=sys.stderr)
    return out


# ---------------------------------------------------------------------------
# FONTE ISTITUZIONALE EUROPEA — EU Space, «Image of the day» (Copernicus)
# ---------------------------------------------------------------------------
# Aggiunta il 13/10/2026 su richiesta dell'utente: «metti questo sito tra
# quelli da visionare periodicamente per la pubblicazione di articoli che ci
# riguardano». Il portale della Commissione europea pubblica ogni giorno
# un'immagine satellitare Copernicus. Si legge il feed RSS che il portale
# offre per i risultati della ricerca (filtrato per tipo e anno: una
# richiesta), poi la pagina di ogni immagine nella finestra, che porta luogo,
# credito, categorie e testo completo.
#
# Il portale limita le richieste per indirizzo (risposta 429): il 13/10/2026,
# dall'uscita delle sessioni cloud, il feed ha risposto 429 a intermittenza e
# le pagine delle immagini dopo otto richieste in dieci secondi. Per questo:
# una richiesta del feed per giro, una pagina ogni quattro secondi, al
# massimo otto pagine, e al primo 429 le altre immagini si classificano dal
# titolo e dal riassunto del feed; le pagine non lette (429, errore, struttura
# cambiata) vanno fra gli errori, così il workflow le segnala e la routine le
# legge a mano. Se il feed non risponde, le cinque
# immagini più recenti si leggono dall'elenco «Latest images of the day» che
# chiude ogni pagina di immagine, partendo da una pagina che non cambia: con
# la finestra di due giorni bastano, e se non la coprono lo si dichiara fra
# gli errori. I testi sono in inglese: la classificazione ha parole proprie.

EUSPACE_BASE = 'https://eu-space.europa.eu'
EUSPACE_ELENCO = EUSPACE_BASE + '/explore-euspace/images'
EUSPACE_RSS = EUSPACE_BASE + '/explore-euspace/rss?type=defis_eusp_image_day&year={anno}'
EUSPACE_INGRESSO = EUSPACE_BASE + '/components/earth-observation-copernicus/image-of-the-day/floods-lazio-region-italy'
EUSPACE_MAX_DETTAGLI = 8    # pagine di immagini aperte per giro (in un giorno ne esce una)
EUSPACE_PAUSA = 4           # secondi prima di ogni pagina

# Territorio vicino: conta in qualunque punto della pagina.
EU_VICINO = [
    'lazio', 'latium', 'rome', 'roma', 'castelli romani', 'alban hills', 'colli albani',
    'lake albano', 'lago albano', 'lake nemi', 'lago di nemi', 'genzano', 'ariccia', 'albano laziale',
    'velletri', 'lanuvio', 'frascati', 'tiber', 'tevere', 'aniene', 'tivoli', 'fiumicino', 'ostia',
    'anzio', 'nettuno', 'civitavecchia', 'bracciano', 'viterbo', 'rieti', 'frosinone', 'latina',
    'pontine', 'agro pontino', 'circeo', 'sabaudia', 'terracina', 'gaeta',
]
# Italia: piena nel titolo o nel campo «Location», ridotta se compare solo nel testo.
EU_ITALIA = [
    'italy', 'italian', 'italia', 'tyrrhenian', 'sicily', 'sicilia', 'sardinia', 'sardegna',
    'campania', 'calabria', 'apulia', 'puglia', 'basilicata', 'abruzzo', 'molise', 'marche',
    'umbria', 'tuscany', 'toscana', 'emilia-romagna', 'emilia romagna', 'emilia', 'liguria',
    'piedmont', 'piemonte', 'lombardy', 'lombardia', 'veneto', 'friuli', 'trentino', 'south tyrol',
    'aosta', 'etna', 'vesuvius', 'vesuvio', 'stromboli', 'campi flegrei', 'phlegraean',
    'aeolian islands', 'naples', 'napoli', 'po valley', 'po river', 'river po', 'apennine*',
    'dolomites', 'venice', 'venezia', 'milan', 'milano', 'turin', 'torino', 'florence', 'firenze',
    'genoa', 'genova', 'bologna', 'palermo', 'catania', 'bari', 'cagliari', 'lake garda',
    'lake como', 'lake maggiore', 'gargano',
]
# Scala europea o mediterranea: solo nel titolo o nel campo «Location»,
# perché quasi ogni testo cita «the European Union's Copernicus programme».
EU_EUROPA = ['europe', 'european', 'mediterranean', 'adriatic', 'ionian']
# Eventi di rischio.
EU_RISCHI = [
    'flood*', 'inundat*', 'overflow*', 'heavy rain*', 'extreme rain*', 'intense rain*', 'torrential',
    'downpour*', 'storm*', 'thunderstorm*', 'windstorm*', 'strong wind*', 'hail', 'hailstorm*',
    'tornado*', 'waterspout*', 'medicane*', 'cyclone*', 'hurricane*', 'typhoon*',
    'wildfire*', 'forest fire*', 'fire', 'fires', 'burnt', 'burned', 'burn scar*', 'smoke',
    'drought*', 'water scarcity', 'water shortage*', 'low water', 'dry riverbed*',
    'heatwave*', 'heat wave*', 'extreme heat', 'heat stress',
    'cold wave*', 'cold spell*', 'heavy snow*', 'snowstorm*', 'blizzard*', 'avalanche*',
    'earthquake*', 'seismic*', 'quake*', 'aftershock*', 'tsunami*',
    'erupt*', 'lava', 'volcanic ash', 'ash plume*', 'ash cloud*', 'volcanic activity', 'volcanic unrest',
    'bradyseism*', 'ground uplift', 'ground deformation', 'subsidence',
    'landslide*', 'mudslide*', 'mudflow*', 'debris flow*', 'rockfall*', 'sinkhole*',
    'storm surge*', 'coastal flood*', 'coastal erosion', 'saharan dust', 'dust storm*', 'dust plume*',
    'air quality', 'air pollution', 'oil spill*',
    'emergency', 'emergencies', 'disaster*', 'civil protection', 'protezione civile', 'red alert*',
    'orange alert*', 'evacuat*', 'damage*', 'casualt*', 'fatalit*', 'victim*',
    'rapid mapping', 'emergency management service', 'cems', 'resceu', 'civil protection mechanism', 'ercc',
]
# Temi climatici: senza un evento valgono al massimo come rilevanza indiretta.
EU_CLIMA = [
    'climate change', 'global warming', 'warmest', 'hottest', 'record temperature*',
    'temperature anomal*', 'glacier*', 'ice loss', 'snow cover', 'sea level', 'sea surface temperature*',
]
# Categorie del portale (campo dei tag della pagina), in minuscolo.
EU_CATEGORIE_RISCHIO = {
    'air pollution', 'cold waves', 'coastal erosion', 'drought', 'dust & haze', 'earthquakes', 'fires',
    'floods', 'heat waves', 'hurricanes', 'severe storms', 'tornadoes', 'typhoons', 'volcanoes',
}
EU_CATEGORIE_CLIMA = {'climate change', 'glaciers'}


def classifica_eu_space(titolo, luogo, testo, categorie):
    """Rilevanza di un'immagine EU Space: ('diretta'|'indiretta'|None, motivi).

    `testo` è il riassunto della pagina (il primo paragrafo), `categorie`
    sono i tag del portale (Fires, Floods, Volcanoes…).

    diretta   → un evento di rischio nel territorio vicino (Lazio, Roma, Castelli
                Romani, anche nel solo riassunto) o in Italia (nel titolo o
                nel luogo);
    indiretta → il territorio vicino senza evento; l'Italia (titolo o luogo)
                con un tema climatico; l'Italia citata nel solo testo con un
                evento o un tema climatico; la scala europea o mediterranea
                (titolo o luogo) con un evento o un tema climatico;
    None      → il resto: paesaggi italiani senza rischio, eventi di altri
                Paesi, paesaggi lontani.
    """
    forte = normalizza(f'{titolo} {luogo}')
    tutto = normalizza(f'{titolo} {luogo} {testo}')
    cat = {normalizza(c) for c in categorie}
    rischi = _trova(EU_RISCHI, tutto) + sorted(cat & EU_CATEGORIE_RISCHIO)
    clima = _trova(EU_CLIMA, tutto) + sorted(cat & EU_CATEGORIE_CLIMA)
    vicino = _trova(EU_VICINO, tutto)
    italia_forte = _trova(EU_ITALIA, forte)
    italia_testo = _trova(EU_ITALIA, tutto)
    europa = _trova(EU_EUROPA, forte)

    def motivi(*liste):
        return sorted({x for lista in liste for x in lista})

    if vicino and rischi:
        return 'diretta', motivi(vicino, rischi)
    if italia_forte and rischi:
        return 'diretta', motivi(italia_forte, rischi)
    if vicino:
        return 'indiretta', motivi(vicino, clima)
    if italia_forte and clima:
        return 'indiretta', motivi(italia_forte, clima)
    if italia_testo and (rischi or clima):
        return 'indiretta', motivi(italia_testo, rischi, clima)
    if europa and (rischi or clima):
        return 'indiretta', motivi(europa, rischi, clima)
    return None, []


def _eu_space_feed(cli, anni):
    """Voci (titolo, link, data, descrizione) dal feed RSS delle immagini del giorno."""
    voci = []
    for anno in anni:
        testo = cli.get(EUSPACE_RSS.format(anno=anno), referer=EUSPACE_ELENCO)
        radice = ET.fromstring(testo.encode('utf-8'))
        for it in radice.iter('item'):
            d = None
            try:
                d = parsedate_to_datetime((it.findtext('pubDate') or '').strip()).astimezone(ROMA).date()
            except (TypeError, ValueError):
                pass
            link = (it.findtext('link') or '').strip()
            # Dal 29/10/2026 il feed porta anche eventi e notizie del portale: solo
            # le pagine «image-of-the-day» hanno il riquadro dei dettagli.
            if '/image-of-the-day/' not in link:
                continue
            voci.append(((it.findtext('title') or '').strip(), link, d,
                         solo_testo(it.findtext('description') or '')))
    if not voci:
        raise RuntimeError('feed RSS senza voci: struttura cambiata?')
    return voci


def _eu_space_ultime(cli):
    """Ripiego: le cinque immagini più recenti elencate in fondo a ogni pagina di immagine."""
    pagina = cli.get(EUSPACE_INGRESSO, referer=EUSPACE_ELENCO)
    i = pagina.find('Latest images of the day')
    if i < 0:
        raise RuntimeError('elenco «Latest images of the day» assente: struttura della pagina cambiata?')
    voci, visti = [], set()
    for m in re.finditer(r'<div class="card__title">\s*<a href="([^"]+)"[^>]*>(.*?)</a>.*?<time datetime="(\d{4}-\d{2}-\d{2})',
                         pagina[i:], flags=re.S):
        link = urllib.parse.urljoin(EUSPACE_BASE, htmllib.unescape(m.group(1)).strip())
        if link in visti:
            continue
        visti.add(link)
        voci.append((solo_testo(m.group(2)), link, parse_data_iso(m.group(3)), ''))
    if not voci:
        raise RuntimeError('nessuna immagine nell\'elenco «Latest images of the day»: struttura cambiata?')
    return voci


def _eu_space_dettaglio(cli, link):
    """Luogo, credito, categorie, file originale e testo completo di un'immagine."""
    pagina = cli.get(link, referer=EUSPACE_ELENCO)

    def campo(etichetta):
        m = re.search(r'<dt[^>]*>\s*' + etichetta + r'\s*</dt>\s*<dd[^>]*>(.*?)</dd>', pagina, flags=re.S)
        return solo_testo(m.group(1)) if m else ''

    i = pagina.find('aria-label="Image details"')
    j = pagina.find('</aside>', i) if i >= 0 else -1
    riquadro = pagina[i:j] if 0 <= i < j else ''
    data = re.search(r'<time datetime="(\d{4}-\d{2}-\d{2})', riquadro)
    if not data:
        # Senza riquadro dei dettagli (o senza la sua data) la pagina non è più
        # quella che il parser conosce: meglio un errore dichiarato che luogo,
        # credito e categorie vuoti in silenzio.
        raise RuntimeError('riquadro «Image details» senza data: struttura della pagina cambiata?')
    categorie = []
    for c in re.findall(r'<div class="eusp-tag">(.*?)</div>', riquadro, flags=re.S):
        c = solo_testo(c)
        if c and c not in categorie and c not in ('Earth Observation', 'Copernicus'):
            categorie.append(c)
    file = re.search(r'<a href="([^"]+)"\s+download=', riquadro)
    corpo = re.search(r'<div class="[^"]*\bmw-text\b[^"]*">', pagina)
    testo = ''
    if corpo:
        fine = [x for x in (pagina.find('<div class="paragraph', corpo.end()),
                            pagina.find('Latest images of the day', corpo.end())) if x > 0]
        testo = solo_testo(pagina[corpo.end():min(fine) if fine else corpo.end() + 8000])
    return {
        'luogo': campo('Location'),
        'credito': campo('Credit'),
        'categorie': categorie,
        'immagine': urllib.parse.urljoin(EUSPACE_BASE, htmllib.unescape(file.group(1))) if file else '',
        'testo': testo,
        'data': parse_data_iso(data.group(1)),
    }


def fetch_eu_space(cutoff, errori):
    out = []
    cli = Cliente()
    try:
        try:
            voci = _eu_space_feed(cli, range(cutoff.year, oggi_roma().year + 1))
        except Exception as e:  # noqa: BLE001
            print(f'  [warn] EU Space: feed RSS non letto ({e}); uso le ultime immagini elencate nelle pagine del portale',
                  file=sys.stderr)
            voci = _eu_space_ultime(cli)
            date_viste = [d for _, _, d, _ in voci if d]
            if date_viste and min(date_viste) > cutoff:
                errori.append(f'EU Space: feed RSS non letto ({e}) e l\'elenco delle ultime immagini parte dal '
                              f'{min(date_viste).strftime("%d/%m/%Y")}: controllare a mano {EUSPACE_ELENCO}')
        aperte = 0
        limite = False
        non_lette = []   # pagine nella finestra classificate senza luogo, credito e categorie
        oltre_limite = 0  # pagine lasciate chiuse per il tetto di EUSPACE_MAX_DETTAGLI (scelta, non guasto)
        visti = set()
        for titolo, link, d, descrizione in voci:
            if not link or link in visti or (d and d < cutoff):
                continue
            visti.add(link)
            dett = {}
            if aperte < EUSPACE_MAX_DETTAGLI and not limite:
                aperte += 1
                time.sleep(EUSPACE_PAUSA)
                try:
                    dett = _eu_space_dettaglio(cli, link)
                except urllib.error.HTTPError as e:
                    limite = e.code == 429
                    non_lette.append(f'{link} ({e})')
                    print(f'  [warn] EU Space: pagina non letta ({link}): {e}'
                          + ('; le altre immagini si classificano dal titolo e dal riassunto' if limite else ''), file=sys.stderr)
                except Exception as e:  # noqa: BLE001
                    non_lette.append(f'{link} ({e})')
                    print(f'  [warn] EU Space: pagina non letta ({link}): {e}', file=sys.stderr)
            elif limite:
                non_lette.append(f'{link} (non aperta dopo il 429)')
            else:
                oltre_limite += 1
            d = d or dett.get('data')
            if not d or d < cutoff:
                continue
            # Si classifica sul riassunto (il primo paragrafo), non sul testo
            # intero: più avanti le pagine citano spesso eventi storici
            # («the eruption of AD 79») o enti con sede a Roma, e un paesaggio
            # della Campania diventerebbe un'eruzione in corso.
            rilevanza, motivi = classifica_eu_space(titolo, dett.get('luogo', ''),
                                                    descrizione or dett.get('testo', '')[:600], dett.get('categorie', []))
            if not rilevanza:
                continue
            v = voce('EU Space — Image of the day (Copernicus)', 'immagini', titolo, link, d,
                     tipo_atto='Immagine satellitare', ente='Commissione europea — EU Space',
                     sommario=descrizione or dett.get('testo', ''))
            # «dettagli» dice se la pagina è stata letta: senza, luogo e credito
            # vuoti non vogliono dire «non indicati dal portale», e la issue lo
            # scrive voce per voce (il credito decide l'attribuzione CC BY 4.0).
            v.update({'rilevanza': rilevanza, 'motivi': motivi, 'luogo': dett.get('luogo', ''),
                      'credito': dett.get('credito', ''), 'categorie': dett.get('categorie', []),
                      'immagine': dett.get('immagine', ''), 'dettagli': bool(dett)})
            out.append(v)
        if non_lette:
            # Fra gli errori, non solo nel log: il workflow apre la segnalazione
            # delle fonti e la routine legge a mano le pagine elencate.
            errori.append(f'EU Space: {len(non_lette)} pagine di immagini non lette, classificate dal solo titolo e '
                          f'riassunto (da leggere a mano): ' + '; '.join(non_lette))
        if oltre_limite:
            # Il tetto è una scelta di cortesia verso il portale, non un guasto:
            # niente segnalazione delle fonti, ma le voci restano marcate.
            print(f'  [info] EU Space: {oltre_limite} immagini oltre le {EUSPACE_MAX_DETTAGLI} pagine aperte per giro, '
                  'classificate dal titolo e dal riassunto (segnate «pagina non letta» nella issue)', file=sys.stderr)
    except Exception as e:  # noqa: BLE001
        errori.append(f'EU Space (immagini del giorno): {e}')
        print(f'  [error] eu space: {e}', file=sys.stderr)
    return out


# ---------------------------------------------------------------------------
# FONTI SECONDARIE — Google News, RSS istituzionali, notizie e comunicati del DPC
# ---------------------------------------------------------------------------

GOOGLE_NEWS_BASE = "https://news.google.com/rss/search?q={q}&hl=it&gl=IT&ceid=IT:it"

DPC_BASE = 'https://www.protezionecivile.gov.it'
# File JSON pubblico della pagina «Attualità» del sito del Dipartimento
# (Gatsby): archivio completo di notizie e comunicati stampa, senza chiave.
DPC_ATTUALITA = DPC_BASE + '/page-data/it/attualit-/page-data.json'
DPC_MAX_ETA_GIORNI = 30   # oltre, il file è fermo: il Dipartimento pubblica ogni settimana

QUERIES_GOOGLE_NEWS = [
    'protezione civile Lazio',
    'allerta meteo Lazio',
    'DPC ordinanza dipartimento protezione civile',
    'BURL Lazio protezione civile',
    'Regione Lazio decreto protezione civile',
    'Genzano di Roma protezione civile',
    'Castelli Romani allerta',
    'incendio boschivo Lazio',
    'rischio idrogeologico Castelli Romani',
    'IT-alert protezione civile',
    'volontariato protezione civile Lazio',
    'esercitazione protezione civile Lazio',
    # Il Messaggero, che cita spesso il Gruppo (dal 05/11/2026): il feed di
    # Roma è fra le testate; questa ricerca prende anche le altre sezioni.
    'site:ilmessaggero.it Genzano OR "protezione civile Genzano"',
    # Sentenze in materia di protezione civile (dal 05/11/2026, richiesta
    # dell'utente). La Corte costituzionale si legge dalla Gazzetta Ufficiale,
    # 1a Serie speciale; Cassazione, tribunali, TAR, Consiglio di Stato e
    # Corte dei conti non hanno un elenco leggibile da fuori (ItalgiureWeb non
    # risponde in modo affidabile, gli altri siti si costruiscono con
    # JavaScript): arrivano da queste ricerche, e la routine apre poi la
    # sentenza sulla fonte ufficiale prima di scrivere.
    'Cassazione sentenza "protezione civile"',
    'Cassazione sentenza alluvione OR frana OR terremoto responsabilità',
    'Cassazione sentenza incendio boschivo',
    'Cassazione sentenza allerta meteo sindaco',
    'Consiglio di Stato sentenza "protezione civile"',
    'TAR sentenza "protezione civile" OR "ordinanza contingibile"',
    'Corte dei conti "protezione civile"',
    'Corte costituzionale sentenza "protezione civile"',
    'tribunale sentenza "protezione civile" volontari',
    'sentenza responsabilità terremoto OR alluvione OR valanga processo',
    'site:normattiva.it protezione civile',
    'site:gazzettaufficiale.it protezione civile',
    'site:regione.lazio.it protezione civile',
    'site:consiglio.regione.lazio.it protezione civile',
    'site:protezionecivile.gov.it',
    'site:vigilfuoco.it Lazio OR Castelli OR Genzano',
    'site:arpalazio.it',
    'site:arsial.it incendio OR allerta',
    'site:irpi.cnr.it',
    'site:cmcc.it adattamento OR clima OR Italia',
    'site:isprambiente.gov.it rischio OR allerta',
    'site:iss.it ondata OR emergenza OR pandemia',
    'site:camera.it protezione civile',
    'site:corteconti.it protezione civile',
    'site:cortecostituzionale.it protezione civile',
    'site:governo.it protezione civile OR consiglio dei ministri PC',
    'site:mit.gov.it sicurezza OR rischio',
    'site:cultura.gov.it patrimonio emergenza',
    'site:interno.gov.it prefettura OR emergenza',
    'site:istat.it popolazione vulnerabile OR rischio',
    'site:carabinieri.it forestali OR incendio',
    'site:anpas.org',
    'site:cri.it Lazio OR Castelli',
    'site:salute.gov.it caldo OR ondata OR emergenza',
    'site:opencoesione.gov.it protezione civile',
]

FEEDS_ISTITUZIONALI = [
    {"nome": "TGR Lazio (RAI)", "url": "https://www.rainews.it/tgr/lazio/rss/tutti"},
]


MESI_BREVI = {m: i for i, m in enumerate(
    ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'], start=1)}


def data_feed_italiana(s):
    """«gio, 05 nov 2026 16:26:38 +0100» → tupla UTC come quelle di feedparser.

    Il Messaggero scrive le date dei feed in italiano e feedparser non le
    legge: senza data una notizia vecchia passerebbe per nuova.
    """
    m = re.search(r'(\d{1,2})\s+([a-z]{3})[a-z]*\.?\s+(\d{4})\s+(\d{2}):(\d{2}):?(\d{2})?\s*([+-]\d{4})?', (s or '').lower())
    if not m or m.group(2) not in MESI_BREVI:
        return None
    tz = m.group(7) or '+0000'
    off = timedelta(hours=int(tz[1:3]), minutes=int(tz[3:])) * (1 if tz[0] == '+' else -1)
    d = datetime(int(m.group(3)), MESI_BREVI[m.group(2)], int(m.group(1)), int(m.group(4)), int(m.group(5)),
                 int(m.group(6) or 0), tzinfo=timezone(off))
    return d.astimezone(timezone.utc).timetuple()


def parse_feed(url, fonte, days, errori, filtro=None):
    """Legge un feed RSS/Atom. Con `filtro` (testate e riviste) la scelta delle
    voci la fa quella funzione, non il classificatore generale: le parole
    chiave generali scartano notizie che il filtro delle testate tiene
    («nubifragio, allagamenti e smottamenti»)."""
    try:
        import feedparser
    except ImportError:
        print("  [warn] feedparser non installato: fonti news saltate (pip install feedparser)", file=sys.stderr)
        errori.append(f'{fonte}: feedparser non installato')
        return []
    cutoff = datetime.now(timezone.utc) - timedelta(days=days)
    out = []
    try:
        feed = feedparser.parse(url, agent=UA)
        _CACHE_FEED[url] = feed
        status = feed.get('status')
        if status and status >= 400:
            print(f"  [error] {fonte}: HTTP {status} ({url})", file=sys.stderr)
            errori.append(f'{fonte}: HTTP {status} ({url})')
            return out
        if not feed.entries and (feed.bozo or not feed.get('version')):
            # Anche una pagina HTML servita al posto del feed (redirect a una
            # pagina di errore) è una fonte rotta, non «zero notizie».
            motivo = feed.get('bozo_exception') or 'la risposta non è un feed RSS/Atom'
            print(f"  [warn] feed non parsabile: {fonte} ({url}): {motivo}", file=sys.stderr)
            errori.append(f'{fonte}: {motivo} ({url})')
            return out
        for entry in feed.entries[:50]:
            titolo = entry.get('title', '').strip()
            link = entry.get('link', '').strip()
            sommario = re.sub(r'<[^>]+>', ' ', entry.get('summary', '')).strip()
            pp = entry.get('published_parsed') or entry.get('updated_parsed') or \
                data_feed_italiana(entry.get('published') or entry.get('updated'))
            if pp:
                published = datetime(*pp[:6], tzinfo=timezone.utc)
                if published < cutoff:
                    continue
                published_iso = published.isoformat()
            else:
                published_iso = None
            v = voce(fonte, 'news', titolo, link, published_iso, sommario=sommario)
            if filtro:
                v = filtro(v)
            if v and v['rilevanza']:
                out.append(v)
    except Exception as e:  # noqa: BLE001
        print(f"  [error] {fonte}: {e}", file=sys.stderr)
        errori.append(f'{fonte}: {e}')
    return out


def fetch_dpc(cutoff, errori):
    """Notizie e comunicati stampa del Dipartimento della Protezione Civile.

    Il sito del Dipartimento è costruito con Gatsby, che pubblica per ogni
    pagina un file JSON con i dati da cui la pagina nasce. Quello della pagina
    «Attualità» contiene l'archivio completo di notizie e comunicati stampa,
    con data, titolo, sommario e indirizzo: si legge con una richiesta sola,
    senza chiave e senza crediti (dal 21/10/2026; prima la home e l'Area
    stampa si leggevano con Firecrawl, a credito, e senza date). Una risposta
    che si legge ma è vuota, o ferma da settimane, è una fonte rotta: schema
    o indirizzo cambiati.
    """
    fonte = 'DPC — notizie e comunicati stampa'
    out = []
    try:
        dati = json.loads(Cliente().get(DPC_ATTUALITA))['result']['data']
        nodi = []
        for chiave in ('allNodeNotizia', 'allNodeComunicatoStampa'):
            nodi += [e.get('node') or {} for e in (dati.get(chiave) or {}).get('edges') or []]
        date_nodi = [d for d in (parse_data_iso(n.get('field_data')) for n in nodi) if d]
        if not date_nodi:
            print(f"  [error] {fonte}: nessuna notizia datata nel file", file=sys.stderr)
            errori.append(f'{fonte}: nessuna notizia datata nel file (schema cambiato?) ({DPC_ATTUALITA})')
            return out
        ultima = max(date_nodi)
        if (oggi_roma() - ultima).days > DPC_MAX_ETA_GIORNI:
            print(f"  [error] {fonte}: file fermo al {ultima.isoformat()}", file=sys.stderr)
            errori.append(f'{fonte}: il file non si aggiorna, ultima voce del {ultima.strftime("%d/%m/%Y")} '
                          f'(indirizzo o schema cambiati?) ({DPC_ATTUALITA})')
            return out
        for n in nodi:
            d = parse_data_iso(n.get('field_data'))
            slug = ((n.get('fields') or {}).get('slug') or '').strip()
            if not d or d < cutoff or not slug.startswith('/'):
                continue
            titolo = ' '.join((n.get('field_titolo_esteso') or n.get('title') or '').split())
            sommario = solo_testo((n.get('field_abstract') or {}).get('processed') or '')
            v = voce(fonte, 'news', titolo, DPC_BASE + '/it' + slug, n.get('field_data').strip(), sommario=sommario)
            if v['rilevanza']:
                out.append(v)
    except Exception as e:  # noqa: BLE001
        print(f"  [error] {fonte}: {e}", file=sys.stderr)
        errori.append(f'{fonte}: {e} ({DPC_ATTUALITA})')
    return out


# ---------------------------------------------------------------------------
# TESTATE LOCALI E AGENZIE (dal 05/11/2026)
# ---------------------------------------------------------------------------
# Lette direttamente dai loro feed, invece di aspettare che Google News le
# indicizzi. Stesse testate del controllo delle copie (scripts/controllo-copie.py)
# per i Castelli e Roma, più Il Messaggero (Roma, cita spesso il Gruppo),
# ANSA Lazio e Il Giornale dei Castelli Romani,
# che non ha feed (il suo /feed/ rimanda alla home) e dal 09/11/2026 ha chiuso
# anche l'API di WordPress: si legge dalla home (leggi_home_giornale). I feed WordPress danno dieci notizie per pagina: una testata dei
# Castelli ne pubblica fino a una trentina al giorno, quindi si sfogliano le
# pagine finché si esce dalla finestra (al massimo TESTATE_MAX_PAGINE).
# Le notizie di stampa sull'attività del Gruppo restano in PR non unita
# (rule 10, punto 5-bis della routine): qui si raccolgono soltanto.

TESTATE_LOCALI = [
    {'nome': 'Castelli Notizie', 'feed': 'https://www.castellinotizie.it/feed/', 'wp': True},
    {'nome': 'Il Mamilio', 'feed': 'https://www.ilmamilio.it/wp/feed/', 'wp': True},
    {'nome': 'Il Caffè', 'feed': 'https://www.ilcaffe.tv/feed/', 'wp': True},
    {'nome': 'Controluce', 'feed': 'https://www.controluce.it/feed/', 'wp': True},
    # Terzo Binario tolto il 22/11/2026: dominio non risolvibile dal 16/11
    # (name server in delegazione difettosa), nessun nuovo indirizzo.
    {'nome': 'RomaToday', 'feed': 'https://www.romatoday.it/rss', 'wp': False},
    {'nome': 'Il Messaggero (Roma)', 'feed': 'https://www.ilmessaggero.it/rss/roma.xml', 'wp': False},
    {'nome': 'ANSA Lazio', 'feed': 'https://www.ansa.it/lazio/notizie/lazio_rss.xml', 'wp': False},
    # Riviste giuridiche che pubblicano le sentenze (Cassazione, tribunali,
    # Corte costituzionale): passano solo quelle con un tema di protezione civile.
    {'nome': 'Giurisprudenza Penale (sentenze)', 'feed': 'https://www.giurisprudenzapenale.com/feed/', 'wp': True},
    {'nome': 'Diritto.it (sentenze)', 'feed': 'https://www.diritto.it/feed/', 'wp': True},
]
TESTATE_MAX_PAGINE = 4
# Le testate scrivono di tutto: le parole chiave generali pescherebbero
# «emergenza portiere», allarmi bomba negli aeroporti, lutti e mozioni del
# consiglio comunale (prova del 05/11/2026: 79 voci, quasi tutte rumore).
# Per loro vale questo elenco più stretto di temi di protezione civile;
# la rilevanza è diretta se la notizia nomina anche Genzano, i Castelli o la
# protezione civile, altrimenti indiretta.
KW_TESTATE = re.compile(
    r"protezione civile|protezionecivile|centro operativo comunale|\bc\.?o\.?c\.?\b|allerta meteo|"
    r"allerta (?:gialla|arancione|rossa)|codice (?:giallo|arancione|rosso)|maltempo|nubifragi|bomba d.acqua|"
    r"alluvion|esondaz|allagament|\bfran[ae]\b|smottament|voragin|dissesto|rischio idrogeologico|terremot|"
    r"scossa di magnitudo|\bsism|incendi|\brog(?:o|hi)\b|vigili del fuoco|canadair|evacua|ondata di calore|"
    r"nevicat|grandinat|tromba d.aria|vento forte|raffiche|alber[oi] cadut|blackout|dispers[oa]\b|"
    r"it-alert|numero unico|\b112\b|esercitazion|volontari (?:di|della) protezione", re.I)
KW_TESTATE_VICINE = re.compile(r"genzano|castelli romani|protezione civile|protezionecivile", re.I)


def filtra_testata(v):
    """None se la notizia non tocca un tema di protezione civile."""
    testo = f"{v['titolo']} {v.get('sommario', '')}"
    temi = sorted({m.group(0).lower() for m in KW_TESTATE.finditer(testo)})
    if not temi:
        return None
    v['rilevanza'] = 'diretta' if KW_TESTATE_VICINE.search(testo) else 'indiretta'
    v['motivi'] = temi
    return v


# Dal 09/11/2026 il giornale ha spento l'API WordPress (HTTP 401 ai programmi)
# e non ha un feed RSS: gli articoli si leggono dalla home, che è aperta.
# Ogni articolo ha titolo e link in «entry-title td-module-title» seguiti
# dalla data in <time datetime="…">; il titolo intero è nell'attributo title
# del link (nel testo visibile alcuni moduli lo accorciano con «...»).
GIORNALE_CASTELLI_HOME = 'https://www.giornaleinfocastelliromani.it/'
_GIORNALE_ARTICOLO = re.compile(
    r'class="entry-title td-module-title"><a href="([^"]+)"[^>]*?title="([^"]*)"[^>]*>[^<]*</a>'
    r'(?:(?!entry-title).){0,1500}?<time[^>]+datetime="([^"]+)"', re.S)


def leggi_home_giornale(pagina, days, adesso=None):
    """Articoli (titolo, link, data ISO) della home del giornale nella finestra di giorni.

    Una home senza nessun articolo riconoscibile è un cambio di struttura del
    sito, non «nessuna notizia»: solleva un errore, che il controllo dichiara."""
    adesso = adesso or datetime.now(timezone.utc)
    trovati = _GIORNALE_ARTICOLO.findall(pagina)
    if not trovati:
        raise RuntimeError('home letta, ma nessun articolo riconosciuto: struttura del sito cambiata')
    visti, out = set(), []
    for link, titolo, quando in trovati:
        if link in visti:
            continue
        visti.add(link)
        try:
            dt = datetime.fromisoformat(quando)
        except ValueError:
            continue
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        if adesso - dt > timedelta(days=days):
            continue
        out.append((solo_testo(titolo), link, dt.astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S')))
    return out


def fetch_testate_locali(days, errori):
    out = []
    for t in TESTATE_LOCALI:
        for n in range(1, (TESTATE_MAX_PAGINE if t['wp'] else 1) + 1):
            url = t['feed'] + (f'?paged={n}' if n > 1 else '')
            err = []
            voci = parse_feed(url, t['nome'], days, err, filtro=filtra_testata)
            if err:
                # Solo la pagina successiva che non esiste (404: il feed è più
                # corto) segna la fine; ogni altro errore, anche dalla seconda
                # pagina in poi, è una raccolta incompleta e si dichiara.
                if n == 1 or not all('HTTP 404' in x for x in err):
                    errori.extend(err)
                break
            out.extend(voci)
            # Se la pagina conteneva notizie fuori finestra, le successive lo sono tutte.
            if not _pagina_feed_tutta_in_finestra(url, days):
                break
    try:
        for titolo, link, quando in leggi_home_giornale(Cliente().get(GIORNALE_CASTELLI_HOME), days):
            v = filtra_testata(voce('Il Giornale dei Castelli Romani', 'news', titolo, link, quando))
            if v:
                out.append(v)
    except Exception as e:  # noqa: BLE001
        errori.append(f'Il Giornale dei Castelli Romani: {e}')
        print(f'  [error] Il Giornale dei Castelli Romani: {e}', file=sys.stderr)
    return out


_CACHE_FEED = {}


def _pagina_feed_tutta_in_finestra(url, days):
    """True se tutte le notizie della pagina del feed stanno nella finestra."""
    import feedparser
    feed = _CACHE_FEED.get(url) or feedparser.parse(url, agent=UA)
    cutoff = datetime.now(timezone.utc) - timedelta(days=days)
    date_voci = [e.get('published_parsed') or e.get('updated_parsed') or
                 data_feed_italiana(e.get('published') or e.get('updated')) for e in feed.entries]
    return bool(date_voci) and all(d and datetime(*d[:6], tzinfo=timezone.utc) >= cutoff for d in date_voci)


# ---------------------------------------------------------------------------
# Dedup contro le issue già aperte (stateless) e file di esclusione
# ---------------------------------------------------------------------------

def url_gia_segnalati_da_issue():
    """URL già comparsi nelle issue `normativa-watcher` (aperte o chiuse, ultime 100).
    Richiede `gh` autenticato; altrimenti insieme vuoto."""
    if not shutil.which('gh'):
        print('  [warn] gh non disponibile: dedup contro le issue saltato', file=sys.stderr)
        return set()
    try:
        r = subprocess.run(['gh', 'issue', 'list', '--label', 'normativa-watcher', '--state', 'all',
                            '--limit', '100', '--json', 'body'], capture_output=True, text=True, timeout=60)
        if r.returncode != 0:
            print(f'  [warn] gh issue list fallito: {r.stderr.strip()[:200]}', file=sys.stderr)
            return set()
        urls = set()
        for it in json.loads(r.stdout or '[]'):
            urls.update(re.findall(r'\((https?://[^\s\)]+)\)', it.get('body') or ''))
        return urls
    except Exception as e:  # noqa: BLE001
        print(f'  [warn] dedup issue: {e}', file=sys.stderr)
        return set()


# ---------------------------------------------------------------------------
# Corpo della issue (Markdown)
# ---------------------------------------------------------------------------

ETICHETTA_RILEVANZA = {'diretta': '🔴 diretta', 'indiretta': '🟡 indiretta', 'scuola': '📘 scuola'}

ISTRUZIONI_EU_SPACE = (
    "Immagini del programma Copernicus pubblicate dalla Commissione europea. **Diretta** (un evento di rischio nel Lazio o in "
    "Italia: alluvione, incendio, eruzione, terremoto, frana, temporale, siccità, ondata di calore): si scrive un articolo "
    "(badge `Informazione`, `Aggiornamento` se l'evento è concluso) o, se il sito ha già un articolo sullo stesso evento, si "
    "aggiunge l'immagine a quello. **Indiretta** (Lazio senza un evento, temi climatici, eventi su scala europea o "
    "mediterranea): solo se arricchisce un articolo o una pagina che tratta già il tema, altrimenti si scarta con una riga "
    "di motivo. **Testo**: i fatti della pagina si verificano sulle fonti italiane (DPC, INGV, Centro Funzionale, "
    "ISPRA) e si riscrivono in italiano con parole nostre, mai tradotti alla lettera; la pagina EU Space va fra le fonti di "
    "«Per approfondire». **Immagine**: contenuto dell'Unione europea con licenza CC BY 4.0 (avviso legale dell'UE), salvo "
    "diversa indicazione nel campo «credito»; si scarica il file originale, si applica la fascia "
    "(`bash scripts/applica-fascia-foto.sh`), si guarda l'immagine prima di scrivere `alt` e didascalia, si inserisce nel corpo "
    "con `{{< foto >}}` (mai nel banner) e la didascalia riporta il credito, la licenza e «immagine modificata con l'aggiunta "
    "della fascia».\n"
)


def corpo_issue(output):
    hits = output['novita']
    primarie = [h for h in hits if h['fonte_tipo'] == 'primaria']
    immagini = [h for h in hits if h['fonte_tipo'] == 'immagini']
    news = [h for h in hits if h['fonte_tipo'] == 'news']
    oggi = datetime.now(ROMA).strftime('%d/%m/%Y')
    righe = []
    if primarie or immagini:
        righe.append(f"# Rassegna normativa e albo pretorio — {oggi}\n")
    else:
        righe.append(f"# Novità normative e cronaca PC — settimana al {oggi}\n")
    def quanti(n, uno, molti):
        return f"**{n} {uno if n == 1 else molti}**"

    righe.append(f"Finestra: ultimi **{output['finestra_giorni']} giorni**. Fonti lette: {', '.join(output['fonti_lette'])}. "
                 f"Trovati {quanti(len(primarie), 'atto', 'atti')} dalle fonti primarie, "
                 f"{quanti(len(immagini), 'immagine satellitare', 'immagini satellitari')} di EU Space "
                 f"e {quanti(len(news), 'notizia', 'notizie')} dalla rassegna stampa"
                 f"{' (' + str(output['scartati_gia_segnalati']) + ' già segnalati in issue precedenti, scartati)' if output.get('scartati_gia_segnalati') else ''}.\n")
    if output.get('errori') or output.get('errori_news'):
        righe.append("> ⚠️ Fonti non raggiunte in questo giro (da ricontrollare a mano; c'è una issue `fonte-rotta`): "
                     + '; '.join(output.get('errori', []) + output.get('errori_news', [])) + "\n")

    locali = [h for h in hits if h.get('locale') and h['rilevanza'] in ('diretta', 'indiretta')]
    if locali:
        righe.append(f"\n## 📍 Notizie e atti del territorio: Genzano e Castelli Romani ({len(locali)})\n")
        righe.append("**Ognuna va aperta, letta e nominata nel commento di chiusura con il suo link**, scrivendo se diventa un articolo "
                     "(o aggiorna un articolo esistente, con il link) oppure perché si scarta. Prima di chiudere la issue: "
                     "`python3 scripts/check-rassegna-coperta.py --novita /tmp/novita.json --commento <file del commento>`. "
                     "Un atto citato dalla stampa ma non ancora all'albo non si scarta: resta in una issue «In attesa» finché esce.\n")
        for it in locali:
            data = (it.get('published') or '')[:10]
            t = it['titolo'].replace('|', '\\|').replace('\n', ' ')
            righe.append(f"- **{data}** — {it['fonte']} · rilevanza {it['rilevanza']}\n  [{t}]({it['link']})")

    def blocco(items, titolo):
        if not items:
            return
        righe.append(f"\n## {titolo} ({len(items)})\n")
        for r in ('diretta', 'indiretta', 'scuola'):
            sub = [i for i in items if i['rilevanza'] == r]
            if not sub:
                continue
            righe.append(f"\n### Rilevanza {ETICHETTA_RILEVANZA[r]} ({len(sub)})\n")
            if r == 'scuola':
                righe.append("Norme della scuola: **non si scrive un articolo**. Si legge l'atto e si aggiornano schede, kit, "
                             "storie, pagine per i docenti e `/formazione/quadro-normativo-scuola/` che citano la norma cambiata "
                             "(`pc-didattica-reviewer`, `pc-normative-verifier`, `check-dati-canonici.py`). È manutenzione: fino a live.\n")
            for it in sub:
                data = (it.get('published') or '')[:10]
                t = it['titolo'].replace('|', '\\|').replace('\n', ' ')
                estremi = ' · '.join(x for x in [it.get('tipo_atto'), it.get('numero'), it.get('ente')] if x)
                righe.append(f"- **{data}** — {it['fonte']}{' · ' + estremi if estremi else ''}\n  [{t}]({it['link']})\n  <sub>parole chiave: {', '.join(it['motivi'])}</sub>")

    blocco(primarie, "Atti e notizie dalle fonti primarie (albo pretorio · Gazzetta Ufficiale e Corte costituzionale · Normattiva · BURL · Consiglio regionale · Comune · Regione · Città metropolitana · Prefettura)")
    if immagini:
        righe.append(f"\n## Immagini satellitari dell'Unione europea — EU Space, «Image of the day» ({len(immagini)})\n")
        righe.append(ISTRUZIONI_EU_SPACE)
        for r in ('diretta', 'indiretta'):
            sub = [i for i in immagini if i['rilevanza'] == r]
            if not sub:
                continue
            righe.append(f"\n### Rilevanza {ETICHETTA_RILEVANZA[r]} ({len(sub)})\n")
            for it in sub:
                data = (it.get('published') or '')[:10]
                t = it['titolo'].replace('|', '\\|').replace('\n', ' ')
                chiavi = ', '.join(it['motivi'])
                if not it.get('dettagli', True):
                    righe.append(f"- **{data}** — pagina non letta\n  [{t}]({it['link']})\n"
                                 f"  <sub>⚠️ luogo, credito e file originale si leggono sulla pagina prima di usare "
                                 f"l'immagine · parole chiave: {chiavi}</sub>")
                    continue
                dove = ' · '.join(x for x in [it.get('luogo'), ', '.join(it.get('categorie') or [])] if x)
                file = f" · [file originale]({it['immagine']})" if it.get('immagine') else ''
                righe.append(f"- **{data}** — {dove or 'luogo non indicato'}\n  [{t}]({it['link']})\n"
                             f"  <sub>credito: {it.get('credito') or 'non indicato'}{file} · parole chiave: {chiavi}</sub>")
    if news:
        righe.append(f"\n## Rassegna stampa e feed ({len(news)})\n")
        righe.append("Le voci sotto vengono da Google News e feed: **verificare sempre la fonte originale** (possono essere riprese non istituzionali).\n")
        from collections import defaultdict
        per_fonte = defaultdict(list)
        for n in news:
            per_fonte[n['fonte']].append(n)
        for fonte, items in sorted(per_fonte.items()):
            righe.append(f"\n<details open><summary><b>{fonte}</b> ({len(items)})</summary>\n")
            for it in items[:15]:
                data = (it.get('published') or '')[:10]
                t = it['titolo'].replace('|', '\\|')
                righe.append(f"- **{data}** — [{t}]({it['link']})")
            if len(items) > 15:
                righe.append(f"- *… e altri {len(items) - 15} risultati*")
            righe.append("\n</details>")

    righe.append("\n---\n")
    righe.append("📌 **Cosa fare (regola del 18/09/2026 — istruzione dell'utente):** per ogni atto con rilevanza **diretta** o **indiretta** "
                 "che riguarda il Gruppo, la protezione civile a Genzano e nei Castelli Romani, il volontariato di PC o la sicurezza dei cittadini, "
                 "**si scrive un articolo**. Sequenza: aprire la fonte primaria e leggere l'atto integrale (mai dal solo titolo); "
                 "verificare estremi e vigenza (`pc-normative-verifier`, `pc-fact-checker`); redigere l'articolo con tutti i gate "
                 "(`pc-article-reviewer`, cover, versione facile se norma densa); aggiornare le pagine che citano la norma (`/normativa/`, manuale — opera viva); "
                 "se l'evento ha già un articolo, integrare quello invece di duplicare; "
                 "**pubblicazione fino a live** (PR + merge + verifica deploy, come da Routine quotidiana «Rassegna normativa e albo pretorio», rule 10) e commento qui con il link all'articolo. "
                 "Atti che non riguardano il Gruppo (rumore delle parole chiave): dichiararlo in un commento e chiudere. "
                 "Per le immagini di EU Space valgono le indicazioni della loro sezione.")
    righe.append("\n_Issue generata da `.github/workflows/normativa-watcher.yml` (`scripts/normativa-watcher.py`)._")
    return '\n'.join(righe) + '\n'


# ---------------------------------------------------------------------------
# main
# ---------------------------------------------------------------------------

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--days', type=int, default=2, help='Finestra temporale in giorni (default 2)')
    ap.add_argument('--fonti', choices=['primarie', 'news', 'tutte', 'eu-space'], default='tutte',
                    help='primarie = albo/GU (anche Corte costituzionale)/Normattiva/BURL/Consiglio regionale/enti del territorio + immagini EU Space; '
                         'news = Google News/RSS/notizie del DPC/testate locali; tutte (default); eu-space = solo le immagini EU Space')
    ap.add_argument('--out', default='-', help='File output JSON (default stdout)')
    ap.add_argument('--issue-body', default=None, help='Scrive il corpo Markdown della issue in questo file')
    ap.add_argument('--dedup-issues', action='store_true', help='Scarta gli URL già comparsi nelle issue normativa-watcher (richiede gh)')
    ap.add_argument('--escludi-url', default=None, help='File con URL da scartare, uno per riga')
    ap.add_argument('--solo-rilevanti', action='store_true', default=True, help=argparse.SUPPRESS)
    ap.add_argument('--self-test', action='store_true', help='Verifica la classificazione senza leggere fonti esterne')
    args = ap.parse_args()

    if args.self_test:
        casi = [
            ('Delega al Governo per il riordino delle funzioni e dell’ordinamento della polizia locale',
             False, 'indiretta'),
            ('Liquidazione fattura per forniture alla polizia locale', False, None),
            ('Ordinanza per la festa del paese', True, 'indiretta'),
        ]
        for testo, albo, attesa in casi:
            ottenuta, motivi = classifica(testo, fonte_albo=albo)
            if ottenuta != attesa:
                raise SystemExit(f'Classificazione errata: {testo!r}: {ottenuta!r}, attesa {attesa!r}; {motivi}')
        # Testate locali (05/11/2026): il rumore della prima prova resta fuori.
        testate = [
            ('AS Roma, emergenza portiere: chi gioca contro il Sassuolo?', None),
            ('Fiumicino, allarme bomba su voli da Helsinki e Dublino', None),
            ('Genzano, bocciata la mozione sul plesso Marchesi', None),
            ('Genzano, alberi caduti per il maltempo in via Appia', 'diretta'),
            ('Alluvione a Latina, quanto ci vorrà per rimuovere i rifiuti?', 'indiretta'),
            ('Nubifragio a Roma: allagamenti e smottamenti', 'indiretta'),
            ('A Cerveteri corso gratuito del Gruppo Comunale di Protezione Civile', 'diretta'),
        ]
        for titolo, attesa in testate:
            v = filtra_testata({'titolo': titolo, 'sommario': '', 'rilevanza': None, 'motivi': []})
            if (v and v['rilevanza']) != attesa:
                raise SystemExit(f'Filtro testate errato: {titolo!r}: {v and v["rilevanza"]!r}, attesa {attesa!r}')
        if not e_locale({'fonte_tipo': 'news', 'fonte': 'Castelli Notizie',
                         'titolo': 'Genzano, alberi a rischio dopo il maltempo: stanziati 345mila euro', 'sommario': ''}):
            raise SystemExit('Voce del territorio non riconosciuta: notizia su Genzano')
        if e_locale({'fonte_tipo': 'news', 'fonte': 'Google News', 'titolo': 'Maltempo, allerta arancione in Puglia - Il Giornale dei Castelli Romani', 'sommario': ''}):
            raise SystemExit('Il nome della testata scambiato per un luogo')
        if e_locale({'fonte_tipo': 'news', 'fonte': 'Fanpage', 'titolo': 'Allerta meteo a Roma e nel Lazio', 'sommario': ''}):
            raise SystemExit('Voce non locale scambiata per locale')
        if parse_data_estesa('5 Novembre 2026') != date(2026, 11, 5):
            raise SystemExit('Data estesa non letta: «5 Novembre 2026»')
        if tuple(data_feed_italiana('gio, 05 nov 2026 16:26:38 +0100')[:5]) != (2026, 11, 5, 15, 26):
            raise SystemExit('Data italiana del feed non letta: «gio, 05 nov 2026 16:26:38 +0100»')
        print(f'OK: {len(casi) + len(testate) + 5} verifiche di classificazione, nessuna richiesta esterna.')
        return 0

    cutoff = oggi_roma() - timedelta(days=args.days)
    errori = []
    errori_news = []
    hits = []
    fonti_lette = []
    seen_links = set()

    def aggiungi(results, nome):
        n = 0
        for r in results:
            if r['link'] in seen_links:
                continue
            seen_links.add(r['link'])
            hits.append(r)
            n += 1
        print(f"  [{n:3d}] {nome}", file=sys.stderr)

    print(f"[info] Rassegna ultimi {args.days} giorni (dal {cutoff.isoformat()}) — fonti: {args.fonti}", file=sys.stderr)

    if args.fonti in ('primarie', 'tutte'):
        for nome, fn in [('Albo pretorio Genzano di Roma', fetch_albo_genzano),
                         ('Gazzetta Ufficiale (Serie Generale)', fetch_gazzetta_ufficiale),
                         ('Gazzetta Ufficiale (1a Serie speciale — Corte costituzionale)', fetch_gu_corte_costituzionale),
                         ('Normattiva', fetch_normattiva),
                         ('BURL Lazio', fetch_burl),
                         ('Consiglio regionale del Lazio (notizie)', fetch_consiglio_lazio),
                         ('Comune di Genzano di Roma (avvisi, comunicati, notizie)', fetch_comune_genzano),
                         ('Regione Lazio (notizie)', fetch_regione_lazio),
                         ('Città metropolitana di Roma Capitale (notizie)', fetch_citta_metropolitana),
                         ('Prefettura di Roma (notizie)', fetch_prefettura_roma)]:
            fonti_lette.append(nome)
            aggiungi(fn(cutoff, errori), nome)

    if args.fonti in ('primarie', 'tutte', 'eu-space'):
        nome = 'EU Space — immagini del giorno (Copernicus)'
        fonti_lette.append(nome)
        aggiungi(fetch_eu_space(cutoff, errori), nome)

    if args.fonti in ('news', 'tutte'):
        fonti_lette.append(f'Google News ({len(QUERIES_GOOGLE_NEWS)} query)')
        errori_gn = []
        da_riprovare = []
        for i, query in enumerate(QUERIES_GOOGLE_NEWS):
            # Google News risponde 429 se le query arrivano a raffica dallo
            # stesso indirizzo (17/11/2026: 18 su 48): una pausa fra l'una e l'altra.
            if i:
                time.sleep(3)
            url = GOOGLE_NEWS_BASE.format(q=quote_plus(query))
            err_q = []
            aggiungi(parse_feed(url, f"Google News: {query}", args.days, err_q), query)
            if err_q:
                da_riprovare.append((query, url))
        # Seconda passata (15/12/2026): il 429 colpisce a turno una query diversa
        # e ogni giro apriva la segnalazione per un guasto che passava da solo.
        # Le query fallite si riprovano una volta dopo una pausa; solo quelle che
        # falliscono ancora sono un guasto vero.
        if da_riprovare:
            time.sleep(45)
            for query, url in da_riprovare:
                aggiungi(parse_feed(url, f"Google News: {query}", args.days, errori_gn), query)
                time.sleep(8)
        if errori_gn:
            # Una riga sola: 37 query che cadono insieme sono un guasto unico.
            errori_news.append(f'Google News: {len(errori_gn)} query su {len(QUERIES_GOOGLE_NEWS)} non lette — '
                               + '; '.join(errori_gn[:3]) + (' …' if len(errori_gn) > 3 else ''))
        for f in FEEDS_ISTITUZIONALI:
            fonti_lette.append(f['nome'])
            aggiungi(parse_feed(f['url'], f['nome'], args.days, errori_news), f['nome'])
        nome = 'DPC — notizie e comunicati stampa'
        fonti_lette.append(nome)
        aggiungi(fetch_dpc(cutoff, errori_news), nome)
        nome = f'Testate locali e agenzie ({len(TESTATE_LOCALI) + 1} fonti)'
        fonti_lette.append(nome)
        aggiungi(fetch_testate_locali(args.days, errori_news), nome)

    # Dedup contro issue precedenti / file di esclusione
    esclusi = set()
    if args.dedup_issues:
        esclusi |= url_gia_segnalati_da_issue()
    if args.escludi_url and os.path.exists(args.escludi_url):
        with open(args.escludi_url, encoding='utf-8') as fh:
            esclusi |= {l.strip() for l in fh if l.strip()}
    # La categoria «scuola» vale per gli atti delle fonti primarie: dalla
    # rassegna stampa porterebbe solo cronaca scolastica.
    hits = [h for h in hits if not (h['rilevanza'] == 'scuola' and h['fonte_tipo'] != 'primaria')]
    prima = len(hits)
    if esclusi:
        hits = [h for h in hits if h['link'] not in esclusi]
    scartati = prima - len(hits)

    for h in hits:
        h['locale'] = e_locale(h)

    ordine = {'diretta': 0, 'indiretta': 1, 'scuola': 2}
    ordine_tipo = {'primaria': 0, 'immagini': 1, 'news': 2}
    hits.sort(key=lambda x: x.get('published') or '', reverse=True)
    hits.sort(key=lambda x: (ordine_tipo.get(x['fonte_tipo'], 2), ordine.get(x['rilevanza'], 2)))

    primarie = [h for h in hits if h['fonte_tipo'] == 'primaria']
    immagini = [h for h in hits if h['fonte_tipo'] == 'immagini']
    output = {
        "generato_il": datetime.now(timezone.utc).isoformat(),
        "finestra_giorni": args.days,
        "fonti": args.fonti,
        "fonti_lette": fonti_lette,
        "errori": errori,
        "errori_news": errori_news,
        "scartati_gia_segnalati": scartati,
        "totale": len(hits),
        "totale_primarie": len(primarie),
        "totale_immagini": len(immagini),
        "totale_dirette": len([h for h in hits if h['rilevanza'] == 'diretta']),
        "totale_locali": len([h for h in hits if h.get('locale')]),
        "novita": hits,
    }
    print(f"[info] Totale: {len(hits)} voci ({len(primarie)} da fonti primarie, {len(immagini)} immagini EU Space, "
          f"{output['totale_dirette']} a rilevanza diretta); {scartati} già segnalate; {len(errori)} fonti primarie e {len(errori_news)} della rassegna stampa in errore", file=sys.stderr)

    if args.out == '-':
        print(json.dumps(output, ensure_ascii=False, indent=2))
    else:
        with open(args.out, 'w', encoding='utf-8') as fh:
            json.dump(output, fh, ensure_ascii=False, indent=2)
        print(f"[info] Output scritto in {args.out}", file=sys.stderr)
    if args.issue_body:
        with open(args.issue_body, 'w', encoding='utf-8') as fh:
            fh.write(corpo_issue(output))
        print(f"[info] Corpo issue scritto in {args.issue_body}", file=sys.stderr)


if __name__ == '__main__':
    main()
