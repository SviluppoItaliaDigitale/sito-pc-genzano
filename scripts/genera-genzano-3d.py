#!/usr/bin/env python3
"""Rilievo di Genzano di Roma per la pagina «Genzano in 3D» (/cartografia/genzano-in-3d/).

Legge dal modello digitale della superficie Copernicus GLO-30 (archivio pubblico
su AWS, file COG, nessuna chiave) la sola finestra attorno a Genzano, la riduce a
una griglia leggera e scrive:

  static/dati-3d/genzano-rilievo.json  griglia delle quote (metri interi, da nord
                                       a sud e da ovest a est), maschera del Lago
                                       di Nemi, riquadro e note di licenza;
  data/genzano_3d.json                 quota di ogni area di emergenza di
                                       data/aree_emergenza.yaml, letta alla
                                       risoluzione piena, più minima e massima
                                       della finestra (per la versione testuale).

Licenza dei dati (Copernicus WorldDEM-30, art. 6): dati adattati, quindi va
riportata la nota «produced using Copernicus WorldDEM-30 …» e la frase sulla
responsabilità; le scrive lo shortcode genzano-3d nella pagina.

Uso:
  pip install rasterio pyyaml
  python3 scripts/genera-genzano-3d.py          # scarica e scrive
  python3 scripts/genera-genzano-3d.py --check  # senza rete: i file ci sono e
                                                # le aree coincidono con il YAML
"""
import argparse
import json
import math
import os
import sys

import yaml

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AREE = os.path.join(RADICE, 'data', 'aree_emergenza.yaml')
OUT_GRIGLIA = os.path.join(RADICE, 'static', 'dati-3d', 'genzano-rilievo.json')
OUT_DATI = os.path.join(RADICE, 'data', 'genzano_3d.json')
URL = ('/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/'
       'Copernicus_DSM_COG_10_N41_00_E012_00_DEM/'
       'Copernicus_DSM_COG_10_N41_00_E012_00_DEM.tif')
# Finestra: centro storico, zona industriale, Landi e Colli di Cicerone, Lago di Nemi.
OVEST, SUD, EST, NORD = 12.64, 41.635, 12.76, 41.735
NX, NY = 144, 161          # celle quadrate di circa 69 m
LAGO = (41.7135, 12.7055)  # punto sul Lago di Nemi (quota piatta nel modello)
NOTA = ('produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus '
        'Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European '
        'Union and ESA; all rights reserved')
RESPONSABILITA = ('The organisations in charge of the Copernicus programme by law or '
                  'by delegation do not incur any liability for any use of the '
                  'Copernicus WorldDEM-30')


def leggi_aree():
    with open(AREE, encoding='utf-8') as f:
        return yaml.safe_load(f)['aree']


def genera():
    os.environ.setdefault('GDAL_DISABLE_READDIR_ON_OPEN', 'EMPTY_DIR')
    if os.path.exists('/root/.ccr/ca-bundle.crt'):
        os.environ.setdefault('CURL_CA_BUNDLE', '/root/.ccr/ca-bundle.crt')
    import numpy as np
    import rasterio
    from rasterio.enums import Resampling
    from rasterio.windows import from_bounds

    with rasterio.open(URL) as src:
        fin = from_bounds(OVEST, SUD, EST, NORD, src.transform)
        piena = src.read(1, window=fin)
        ridotta = src.read(1, window=fin, out_shape=(NY, NX),
                           resampling=Resampling.average)
        quote = {}
        for a in leggi_aree():
            r, c = src.index(a['lon'], a['lat'])
            v = float(src.read(1, window=((r, r + 1), (c, c + 1)))[0, 0])
            quote[a['id']] = int(round(v))
        r, c = src.index(LAGO[1], LAGO[0])
        lago = float(src.read(1, window=((r, r + 1), (c, c + 1)))[0, 0])

    if not np.isfinite(ridotta).all() or ridotta.min() < 0:
        sys.exit('Valori non validi nella griglia: niente scritto.')
    # Lago: celle alla quota piatta del lago entro 1,8 km dal punto noto.
    maschera = []
    for j in range(NY):
        lat = NORD - (j + 0.5) * (NORD - SUD) / NY
        for i in range(NX):
            lon = OVEST + (i + 0.5) * (EST - OVEST) / NX
            d = math.hypot((lat - LAGO[0]) * 111.2,
                           (lon - LAGO[1]) * 111.2 * math.cos(math.radians(lat)))
            maschera.append(1 if d < 1.8 and abs(ridotta[j, i] - lago) < 1.0 else 0)
    if sum(maschera) < 50:
        sys.exit('Lago di Nemi non riconosciuto nella griglia: niente scritto.')

    griglia = {
        'descrizione': 'Rilievo di Genzano di Roma e dintorni per la pagina Genzano in 3D',
        'fonte': 'Copernicus DEM GLO-30 (modello digitale della superficie), '
                 'archivio pubblico su AWS Open Data',
        'nota_licenza': NOTA,
        'responsabilita': RESPONSABILITA,
        'riquadro': {'ovest': OVEST, 'sud': SUD, 'est': EST, 'nord': NORD},
        'nx': NX, 'ny': NY,
        'ordine': 'righe da nord a sud, colonne da ovest a est, metri sul livello del mare',
        'quote': [int(round(float(v))) for v in ridotta.ravel()],
        'lago': maschera,
    }
    os.makedirs(os.path.dirname(OUT_GRIGLIA), exist_ok=True)
    with open(OUT_GRIGLIA, 'w', encoding='utf-8') as f:
        json.dump(griglia, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n')
    dati = {
        'fonte': griglia['fonte'],
        'risoluzione_m': 30,
        'cella_griglia_m': [round((EST - OVEST) / NX * 111320 * math.cos(math.radians(41.685))),
                            round((NORD - SUD) / NY * 111320)],
        'quota_minima': int(round(float(piena.min()))),
        'quota_massima': int(round(float(piena.max()))),
        'quota_lago_nemi': int(round(lago)),
        'quote_aree': quote,
    }
    with open(OUT_DATI, 'w', encoding='utf-8') as f:
        json.dump(dati, f, ensure_ascii=False, indent=2)
        f.write('\n')
    print(f'Scritti {OUT_GRIGLIA} ({NX}×{NY}) e {OUT_DATI}: '
          f'{dati["quota_minima"]}-{dati["quota_massima"]} m, lago {dati["quota_lago_nemi"]} m.')


def controlla():
    errori = []
    try:
        g = json.load(open(OUT_GRIGLIA, encoding='utf-8'))
        d = json.load(open(OUT_DATI, encoding='utf-8'))
    except (OSError, ValueError) as e:
        sys.exit(f'File mancante o illeggibile: {e}')
    if len(g['quote']) != g['nx'] * g['ny'] or len(g['lago']) != len(g['quote']):
        errori.append('griglia di dimensioni sbagliate')
    if g.get('nota_licenza') != NOTA or g.get('responsabilita') != RESPONSABILITA:
        errori.append('note di licenza mancanti o cambiate')
    ids = {a['id'] for a in leggi_aree()}
    if ids != set(d['quote_aree']):
        errori.append(f'aree diverse da data/aree_emergenza.yaml: rilancia lo script ({sorted(ids ^ set(d["quote_aree"]))})')
    for a in leggi_aree():
        if not (OVEST < a['lon'] < EST and SUD < a['lat'] < NORD):
            errori.append(f'{a["id"]} fuori dal riquadro del modello')
    if errori:
        sys.exit('\n'.join(errori))
    print(f'Genzano in 3D: griglia {g["nx"]}×{g["ny"]} e {len(ids)} aree coerenti.')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    p.add_argument('--check', action='store_true')
    controlla() if p.parse_args().check else genera()
