#!/usr/bin/env python3
"""Controlla le pose di data/stampa_3d_smonta.yaml: i pezzi rimontati devono occupare lo stesso posto del
modello montato (ingombro entro 0,1 mm, volume entro lo 0,5%), così la vista «Smonta» non mostra un montaggio sbagliato."""
import struct, sys
from pathlib import Path
import yaml
RADICE = Path(__file__).resolve().parent.parent
def triangoli(p):
    b = p.read_bytes(); n = struct.unpack("<I", b[80:84])[0]
    return [struct.unpack("<9f", b[96 + i * 50:132 + i * 50]) for i in range(n)]
def misure(tt):
    vol = 0; lo = [1e9] * 3; hi = [-1e9] * 3
    for t in tt:
        a, b, c = t[:3], t[3:6], t[6:]
        vol += (a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6
        for v in (a, b, c):
            for k in range(3): lo[k] = min(lo[k], v[k]); hi[k] = max(hi[k], v[k])
    return lo + hi, vol
def main():
    ogg = {o["id"]: o for o in yaml.safe_load((RADICE / "data/stampa_3d.yaml").read_text())["oggetti"]}
    pose = yaml.safe_load((RADICE / "data/stampa_3d_smonta.yaml").read_text())
    errori, confronti = [], 0
    for i, o in ogg.items():
        if o.get("secondo_pezzo") and i not in pose: errori.append(f"{i}: ha più pezzi ma manca in data/stampa_3d_smonta.yaml")
    for i, s in pose.items():
        if i not in ogg: errori.append(f"{i}: non è un oggetto di data/stampa_3d.yaml"); continue
        cart = RADICE / "static/stampa-3d" / i; tutti = []
        for p in s["pezzi"]:
            f = cart / p["file"]
            if not f.exists(): errori.append(f"{i}: manca {p['file']}"); continue
            m = p["posa"]
            det = m[0]*(m[5]*m[10]-m[6]*m[9]) - m[1]*(m[4]*m[10]-m[6]*m[8]) + m[2]*(m[4]*m[9]-m[5]*m[8])
            if abs(det - 1) > 1e-3: errori.append(f"{i}: la posa di {p['file']} specchia o deforma il pezzo")
            for t in triangoli(f):
                tutti.append(tuple(m[r*4]*t[k] + m[r*4+1]*t[k+1] + m[r*4+2]*t[k+2] + m[r*4+3] for k in (0, 3, 6) for r in range(3)))
        ins = (ogg[i]["anteprima"].get("insieme") or {}).get("file", "")
        if ins.endswith("montato.stl") and tutti:
            confronti += 1
            (a, va), (b, vb) = misure(tutti), misure(triangoli(cart / ins))
            if max(abs(x - y) for x, y in zip(a, b)) > 0.1 or abs(va / vb - 1) > 0.005:
                errori.append(f"{i}: i pezzi rimontati non coincidono con {ins}")
    print("\n".join("❌ " + e for e in errori) or f"✅ {len(pose)} oggetti che si smontano, {confronti} uguali al loro modello montato.")
    return 1 if errori else 0
sys.exit(main())
