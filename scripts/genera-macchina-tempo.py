#!/usr/bin/env python3
"""Valori meteo della Macchina del tempo (/laboratorio-meteo/macchina-del-tempo/).

Legge gli episodi di data/macchina_tempo.yaml (dal, al) e scrive in
data/macchina_tempo_meteo.json, giorno per giorno, pioggia, raffica massima,
vento medio massimo e temperature della cella di Genzano, dall'archivio
Open-Meteo con models=era5_seamless (ERA5-Land per le temperature, ERA5 per
pioggia e vento: serie omogenea, rule 06 § «Clima e dati climatici»). Le
coordinate sono quelle di scripts/genera-clima-castelli.py.

Uso: python3 scripts/genera-macchina-tempo.py           (scarica e scrive)
     python3 scripts/genera-macchina-tempo.py --check   (senza rete: controlla
     che ogni giorno di ogni episodio abbia i suoi valori)
Si lancia a mano quando si aggiunge un episodio. Non tocca la parte scritta a
mano (data/macchina_tempo.yaml).
"""
import json
import sys
import time
import urllib.parse
import urllib.request
from datetime import date, timedelta
from pathlib import Path

import yaml

RADICE = Path(__file__).resolve().parent.parent
EPISODI = RADICE / "data" / "macchina_tempo.yaml"
USCITA = RADICE / "data" / "macchina_tempo_meteo.json"
LAT, LON = 41.7085, 12.6916
MODELLO = "era5_seamless"
VARIABILI = ["precipitation_sum", "wind_gusts_10m_max", "wind_speed_10m_max",
             "temperature_2m_max", "temperature_2m_min"]
NOMI = {"precipitation_sum": "pioggia", "wind_gusts_10m_max": "raffica",
        "wind_speed_10m_max": "vento", "temperature_2m_max": "tmax",
        "temperature_2m_min": "tmin"}
FONTE = ("Copernicus Climate Change Service, rianalisi ERA5-Land ed ERA5, "
         "via Open-Meteo (modello era5_seamless, CC BY 4.0).")


def giorni(dal, al):
    d = date.fromisoformat(str(dal))
    fine = date.fromisoformat(str(al))
    while d <= fine:
        yield d.isoformat()
        d += timedelta(days=1)


def scarica(dal, al):
    q = urllib.parse.urlencode({
        "latitude": LAT, "longitude": LON, "start_date": dal, "end_date": al,
        "daily": ",".join(VARIABILI), "models": MODELLO, "timezone": "Europe/Rome",
    })
    url = "https://archive-api.open-meteo.com/v1/archive?" + q
    for tentativo in range(4):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                d = json.load(r)
            if "daily" in d:
                return d["daily"]
            raise RuntimeError(d.get("reason", "risposta senza dati"))
        except Exception as e:  # noqa: BLE001
            if tentativo == 3:
                raise SystemExit(f"Open-Meteo non risponde per {dal}-{al}: {e}")
            time.sleep(10 * (tentativo + 1))


def main():
    episodi = yaml.safe_load(EPISODI.read_text(encoding="utf-8"))["episodi"]
    if "--check" in sys.argv:
        dati = json.loads(USCITA.read_text(encoding="utf-8"))
        errori = []
        for e in episodi:
            for g in giorni(e["dal"], e["al"]):
                v = dati["episodi"].get(e["id"], {}).get(g)
                if not v or any(v.get(n) is None for n in NOMI.values()):
                    errori.append(f"{e['id']} {g}: valori mancanti")
        if errori:
            print("\n".join(errori))
            print("Rilancia: python3 scripts/genera-macchina-tempo.py")
            return 1
        print(f"macchina_tempo_meteo.json completo per {len(episodi)} episodi.")
        return 0
    uscita = {"fonte": FONTE, "modello": MODELLO, "lat": LAT, "lon": LON,
              "scaricato": date.today().isoformat(), "episodi": {}}
    for e in episodi:
        d = scarica(str(e["dal"]), str(e["al"]))
        per_giorno = {}
        for i, g in enumerate(d["time"]):
            per_giorno[g] = {NOMI[v]: d[v][i] for v in VARIABILI}
        attesi = list(giorni(e["dal"], e["al"]))
        if list(per_giorno) != attesi:
            raise SystemExit(f"{e['id']}: giorni ricevuti diversi da quelli chiesti")
        uscita["episodi"][e["id"]] = per_giorno
        time.sleep(2)
    USCITA.write_text(json.dumps(uscita, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"Scritto {USCITA.relative_to(RADICE)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
