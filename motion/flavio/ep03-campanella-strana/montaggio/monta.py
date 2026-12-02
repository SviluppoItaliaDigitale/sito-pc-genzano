#!/usr/bin/env python3
# monta.py: monta l'episodio 3 di «Flavio e lo zaino rosso» (9:16) da scene.json: clip ritagliate nella zona
# sopra la fascia, impaginazione del Gruppo (filigrana, piè di pagina, sottotitoli), voci, campanella e musica.
# Scritto da Claude per Alessandro Cuollo il 02/12/2026. Uso: python3 monta.py USCITA_DIR
import json, subprocess, sys, shutil
from pathlib import Path

QUI = Path(__file__).resolve().parent
SKILL = Path('/root/.claude/skills/synced/585b1c12-a0e0-4f78-85e7-c4783438fca8_05a614de-0b10-466f-b3c3-4a4c32b0775b/motion-pc-genzano')
OUT = Path(sys.argv[1]).resolve(); OUT.mkdir(parents=True, exist_ok=True)
C = json.loads((QUI / 'scene.json').read_text(encoding='utf-8'))
VOCE = (QUI / C['voce']).resolve(); CLIP = (QUI / C['clip']).resolve()
W, H, ZONA, FPS = 1080, 1920, 1290, 24

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: sys.exit('Errore: ' + ' '.join(map(str, cmd[:6])) + '\n' + r.stderr[-2000:])
    return r.stdout

# 1. pagina dell'impaginazione con i font incorporati
pagina = OUT / 'impaginazione.html'
run(['python3', str(SKILL / 'scripts/costruisci.py'), str(QUI / 'impaginazione.src.html'), '--uscita', str(pagina), '--ente', 'pc-genzano'])

# 2. una immagine trasparente per ogni sottotitolo (più quella senza), con i controlli dell'impaginazione
testi = [''] + sorted({s[2] for sc in C['scene'] for s in sc['sub']})
from playwright.sync_api import sync_playwright
strati, problemi = {}, []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=['--headless=new', '--no-sandbox']); pg = b.new_page(viewport={'width': W, 'height': H})
    pg.goto(pagina.as_uri()); pg.wait_for_function('window.__ready === true', timeout=30000)
    for i, t in enumerate(testi):
        esito = pg.evaluate('t => window.mostra(t)', t)
        for e in esito or []:
            problemi.append((t, e))
        f = OUT / f'strato-{i:02d}.png'
        pg.screenshot(path=str(f), omit_background=True); strati[t] = f
    b.close()
if problemi:
    for t, e in problemi: print('controllo impaginazione:', repr(t[:40]), e)

# 3. ogni scena: video ritagliato e durata esatta
pezzi = []
for sc in C['scene']:
    src = CLIP / (sc['clip'] + '.mp4')
    y = round(sc.get('alto', 0) * 1931)                       # la clip 1076x1924 scalata a 1080 di larghezza è alta circa 1931
    filtri = []
    if sc.get('taglio') or sc.get('fine_clip'):                 # taglio all'inizio e/o alla fine della clip (secondi)
        filtri.append(f"trim=start={sc.get('taglio', 0)}" + (f":end={sc['fine_clip']}" if sc.get('fine_clip') else '') + ",setpts=PTS-STARTPTS")
    if sc.get('lento'): filtri.append(f"setpts={sc['lento']}*PTS")
    if sc.get('ritaglio'):                              # [x, y, larghezza] in pixel della clip 1076x1924: primo piano o dettaglio
        rx, ry, rw = sc['ritaglio']; rh = round(rw * ZONA / 1080)
        filtri += [f'crop={rw}:{rh}:{rx}:{ry}', f'scale=1080:{ZONA}:flags=lanczos']
    else:
        filtri += ['scale=1080:-2', f'crop=1080:{ZONA}:0:{y}']
    if sc.get('specchio'): filtri.append('hflip')       # inquadratura specchiata per rispettare la pianta del luogo
    filtri.append(f'fps={FPS}')
    if sc.get('fermo_inizio'): filtri.append(f"tpad=start_mode=clone:start_duration={sc['fermo_inizio']}")
    if sc.get('fermo_fine'): filtri.append(f"tpad=stop_mode=clone:stop_duration={sc['fermo_fine']}")
    filtri.append(f"trim=duration={sc['durata']},setpts=PTS-STARTPTS")
    pz = OUT / f"scena-{sc['id']}.mp4"
    if sc.get('inquadrature'):
        # campo e controcampo dentro la stessa clip: ogni inquadratura è [inizio, fine, x, y, larghezza]
        # (x, y, larghezza in pixel della clip 1076x1924; larghezza 0 = campo largo con la finestra «alto»;
        # un sesto valore facoltativo rallenta quel pezzo),
        # scelta dove il personaggio muove davvero la bocca, così la voce è a tempo con il labiale
        parti = []
        for i, (a, b, ix, iy, iw, *resto) in enumerate(sc['inquadrature']):
            if iw:
                ih = round(iw * ZONA / 1080)
                inq = [f'crop={iw}:{ih}:{ix}:{iy}', f'scale=1080:{ZONA}:flags=lanczos']
            else:
                inq = ['scale=1080:-2', f'crop=1080:{ZONA}:0:{y}']
            pp = OUT / f"scena-{sc['id']}-{i}.mp4"
            run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(src), '-vf',
                 ','.join([f'trim=start={a}:end={b},setpts=PTS-STARTPTS'] + ([f'setpts={resto[0]}*PTS'] if resto else []) + inq + [f'fps={FPS}']), '-an',
                 '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', str(pp)])
            parti.append(pp)
        li = OUT / f"scena-{sc['id']}.txt"; li.write_text(''.join(f"file '{p}'\n" for p in parti))
        run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(li),
             '-vf', f"trim=duration={sc['durata']},setpts=PTS-STARTPTS", '-an',
             '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', str(pz)])
    else:
        run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(src), '-vf', ','.join(filtri), '-an',
             '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', str(pz)])
    if sc.get('avvicina_fermo'):                         # fermo finale con un avvicinamento lento, per non avere un fermo morto
        d0 = sc['durata'] - sc['fermo_fine']; z = sc['avvicina_fermo']
        tmp = OUT / f"scena-{sc['id']}-z.mp4"
        expr = f"if(lt(t,{d0}),1,1+({z}-1)*(t-{d0})/{sc['fermo_fine']})"
        run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(pz), '-vf',
             f"scale=w='trunc(1080*({expr})/2)*2':h='trunc({ZONA}*({expr})/2)*2':eval=frame,crop=1080:{ZONA}",
             '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', str(tmp)])
        tmp.replace(pz)
    pezzi.append(pz)

# 4. video della zona in fila, poi tela 1080x1920 con la fascia e gli strati a tempo
lista = OUT / 'pezzi.txt'; lista.write_text(''.join(f"file '{p}'\n" for p in pezzi))
zona = OUT / 'zona.mp4'
run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(lista), '-c', 'copy', str(zona)])
totale = sum(sc['durata'] for sc in C['scene'])
tempi_sub, t0 = [], 0.0
for sc in C['scene']:
    for a, b_, t in sc['sub']: tempi_sub.append((t0 + a, t0 + b_, t))
    t0 += sc['durata']
ingressi = ['-i', str(zona), '-loop', '1', '-t', f'{totale}', '-i', str(strati[''])]
grafo = [f"color=c=0x0a1220:s={W}x{H}:r={FPS}:d={totale}[tela]", "[tela][0:v]overlay=0:0[v0]", "[v0][1:v]overlay=0:0[vb]"]
ultimo = 'vb'
for k, (a, b_, t) in enumerate(tempi_sub):
    ingressi += ['-loop', '1', '-t', f'{totale}', '-i', str(strati[t])]
    n = f'v{k+1}x'
    grafo.append(f"[{ultimo}][{k+2}:v]overlay=0:0:enable='between(t,{a - 0.08:.3f},{b_:.3f})'[{n}]"); ultimo = n
muto = OUT / 'muto.mp4'
run(['ffmpeg', '-y', '-loglevel', 'error', *ingressi, '-filter_complex', ';'.join(grafo), '-map', f'[{ultimo}]',
     '-t', f'{totale}', '-r', str(FPS), '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', str(muto)])

# 5. audio: voci e effetti a tempo, musica sotto, normalizzazione a -14 LUFS
ingressi, parti, t0 = [], [], 0.0
for sc in C['scene']:
    for voce in sc['audio']:
        f, a = voce[0], voce[1]; db = voce[2] if len(voce) > 2 else 0
        ingressi += ['-i', str(VOCE / f)]
        k = len(ingressi) // 2 - 1
        parti.append(f"[{k}:a]aresample=48000,volume={db}dB,adelay={int((t0 + a) * 1000)}:all=1[a{k}]")
    t0 += sc['durata']
n = len(parti)
grafo = parti + [''.join(f'[a{k}]' for k in range(n)) + f"amix=inputs={n}:normalize=0[voci]"]
m = C['musica']; musica = QUI / m['file']
if musica.exists():
    ingressi += ['-i', str(musica)]
    grafo += [f"[{n}:a]aresample=48000,volume={m['volume_db']}dB,atrim=0:{totale},afade=t=out:st={totale - m['dissolvenza_fine']}:d={m['dissolvenza_fine']}[mus]",
              "[voci][mus]amix=inputs=2:normalize=0[mix]"]
    fine = 'mix'
else:
    print('musica assente: solo voci ed effetti'); fine = 'voci'
grafo.append(f"[{fine}]apad,atrim=0:{totale},loudnorm=I=-14:TP=-1.5:LRA=11[out]")
audio = OUT / 'audio.wav'
run(['ffmpeg', '-y', '-loglevel', 'error', *ingressi, '-filter_complex', ';'.join(grafo), '-map', '[out]', '-ar', '48000', str(audio)])
# secondo passaggio: il loudnorm in un solo passaggio resta sotto il bersaglio; si misura e si corregge il guadagno
import re
def misura(f):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(f), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
guadagno = -13.4 - misura(audio)
if abs(guadagno) > 0.1:
    corretto = OUT / 'audio-14.wav'
    run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(audio), '-af', f'volume={guadagno:.2f}dB,alimiter=limit=0.84:level=disabled',
         '-ar', '48000', str(corretto)])
    corretto.replace(audio)
print(f'volume: {misura(audio):.1f} LUFS')

finale = OUT / 'flavio-ep03-campanella-strana-9x16.mp4'
run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(muto), '-i', str(audio), '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
     '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', '-shortest', str(finale)])
(OUT / 'sottotitoli.json').write_text(json.dumps([{'inizio': round(a, 2), 'fine': round(b_, 2), 'testo': t} for a, b_, t in tempi_sub],
                                                 ensure_ascii=False, indent=1), encoding='utf-8')
print('fatto:', finale, f'{totale:.2f} s', len(tempi_sub), 'sottotitoli')
