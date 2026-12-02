# Toglie segni di gesso comparsi su una lavagna in una zona fissa di una clip.
# Maschera: pixel molto più chiari della lavagna intorno (mediana locale), poco saturi, di tinta giallo-verde,
# lontani dal rosso (occhiali). Riempimento con la lavagna intorno (inpaint).
import cv2, numpy as np, sys
src, dst, x0, y0, x1, y1 = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:7])
cap = cv2.VideoCapture(src); fps = cap.get(cv2.CAP_PROP_FPS)
w = int(cap.get(3)); h = int(cap.get(4))
out = cv2.VideoWriter(dst, cv2.VideoWriter_fourcc(*'mp4v'), fps, (w, h))
n = tot = 0
while True:
    ok, f = cap.read()
    if not ok: break
    roi = f[y0:y1, x0:x1].copy()
    hsv = cv2.cvtColor(roi, cv2.COLOR_BGR2HSV)
    H, S, V = hsv[..., 0].astype(int), hsv[..., 1].astype(int), hsv[..., 2].astype(int)
    fondo = cv2.medianBlur(hsv[..., 2], 31).astype(int)
    m = (V - fondo > 14) & (S < 100) & (H >= 18) & (H <= 48)
    rosso = (((H < 10) | (H > 165)) & (S > 90)).astype(np.uint8)
    rosso = cv2.dilate(rosso, np.ones((15, 15), np.uint8))
    scuro = (V < 90).astype(np.uint8)                       # capelli: niente vicino a loro
    scuro = cv2.dilate(scuro, np.ones((9, 9), np.uint8))
    m = (m & (rosso == 0) & (scuro == 0)).astype(np.uint8) * 255
    m = cv2.dilate(m, np.ones((7, 7), np.uint8), 1)
    tot += int(m.sum() / 255)
    if m.any(): f[y0:y1, x0:x1] = cv2.inpaint(roi, m, 6, cv2.INPAINT_TELEA)
    out.write(f); n += 1
out.release(); print(n, 'fotogrammi, pixel ripuliti', tot)
