#!/usr/bin/env python3
"""Verifica i labirinti di «Labirinto di Evacuazione»: strada sempre possibile, budget sufficiente, una via
che non passa mai accanto alle fiamme (anche con il fumo in movimento), nessuna casella da cui
non si possa più uscire. Legge le mappe dal gioco; esce con 1 se qualcosa non va."""

import re
import sys
from collections import deque
from pathlib import Path

GIOCO = Path(__file__).resolve().parent.parent / 'static/giochi/primaria/labirinto-evacuazione/index.html'

WALL = '#'
TRAPS = set('AFBM')
ARROW_DIRS = {'U': 'up', 'D': 'down', 'L': 'left', 'R': 'right'}
DELTAS = [('up', -1, 0), ('down', 1, 0), ('left', 0, -1), ('right', 0, 1)]


def shortest_path(maze):
    rows = len(maze)
    cols = len(maze[0])
    start = end = None
    for r in range(rows):
        for c in range(cols):
            if maze[r][c] == 'S':
                start = (r, c)
            elif maze[r][c] == 'E':
                end = (r, c)
    if not start:
        return -1, 'manca S'
    if not end:
        return -1, 'manca E'

    queue = deque([(start, 0)])
    visited = {start}
    while queue:
        (r, c), d = queue.popleft()
        if (r, c) == end:
            return d, None
        here = maze[r][c]
        for dname, dr, dc in DELTAS:
            if here in ARROW_DIRS and ARROW_DIRS[here] != dname:
                continue
            nr, nc = r + dr, c + dc
            if not (0 <= nr < rows and 0 <= nc < cols):
                continue
            ch = maze[nr][nc]
            if ch == WALL or ch in TRAPS:
                continue
            if (nr, nc) in visited:
                continue
            visited.add((nr, nc))
            queue.append(((nr, nc), d + 1))
    return -1, 'nessun percorso'


def via_lontana_dal_fuoco(maze):
    """Lunghezza della via più breve che non passa mai accanto a una fiamma (None se non c'è).

    Vale anche quando il fumo si muove: nel gioco il fumo nasce solo nelle caselle accanto a una F
    (`propagaFumo`), e qui quelle caselle sono tutte trattate come già chiuse, che è il caso peggiore."""
    chiusa = [list(riga) for riga in maze]
    for r, riga in enumerate(maze):
        for c, ch in enumerate(riga):
            if ch != 'F':
                continue
            for _, dr, dc in DELTAS:
                vicina = maze[r + dr][c + dc]
                if vicina in 'SE':
                    return None
                if vicina != WALL:
                    chiusa[r + dr][c + dc] = 'M'
    d, err = shortest_path([''.join(riga) for riga in chiusa])
    return None if err else d


def senza_uscita(maze):
    """Caselle raggiungibili (frecce comprese) da cui non si arriva più al punto di raccolta."""
    start = next((r, c) for r, riga in enumerate(maze) for c, ch in enumerate(riga) if ch == 'S')
    viste, coda = {start}, deque([start])
    while coda:
        r, c = coda.popleft()
        for dname, dr, dc in DELTAS:
            if maze[r][c] in ARROW_DIRS and ARROW_DIRS[maze[r][c]] != dname:
                continue
            n = (r + dr, c + dc)
            if n in viste or maze[n[0]][n[1]] == WALL or maze[n[0]][n[1]] in TRAPS:
                continue
            viste.add(n)
            coda.append(n)
    ferme = []
    for r, c in viste:
        da_qui = [riga.replace('S', '.') for riga in maze]
        # la casella di partenza conserva la sua freccia: si prova da ogni vicino ammesso
        if maze[r][c] == 'E':
            continue
        if maze[r][c] in ARROW_DIRS:
            dr, dc = next((a, b) for n, a, b in DELTAS if n == ARROW_DIRS[maze[r][c]])
            r, c = r + dr, c + dc
            if maze[r][c] == 'E':
                continue
            if maze[r][c] in ARROW_DIRS:
                continue  # controllata a sua volta
        da_qui[r] = da_qui[r][:c] + 'S' + da_qui[r][c + 1:]
        if shortest_path(da_qui)[1]:
            ferme.append((r, c))
    return ferme


def leggi_scenari():
    """Le mappe vere, lette dal codice del gioco: mai una copia che può restare indietro."""
    testo = GIOCO.read_text(encoding='utf-8')
    blocco = testo[testo.index('var SCENARI = ['):testo.index('// Stato corrente')]
    trovati = re.findall(r"titolo: '((?:\\\\.|[^'])*)'.*?righe: \[(.*?)\],\s*max: (\d+)", blocco, re.S)
    return [(t, re.findall(r"'([^']+)'", righe), int(m)) for t, righe, m in trovati], blocco.count('titolo:')


def verifica(label, maze, max_budget):
    if len({len(r) for r in maze}) != 1:
        return 'righe di lunghezza diversa'
    if set(maze[0] + maze[-1] + ''.join(r[0] + r[-1] for r in maze)) != {WALL}:
        return 'bordi non chiusi'
    d, err = shortest_path(maze)
    if err:
        return err
    if d > max_budget:
        return f'servono {d} mosse ma il budget è {max_budget}'
    lontana = via_lontana_dal_fuoco(maze)
    if lontana is None:
        return 'ogni via passa accanto alle fiamme: ne serve una che non le sfiori mai'
    if lontana > max_budget:
        return f'la via lontana dalle fiamme chiede {lontana} mosse ma il budget è {max_budget}'
    if any('N' in r or 'H' in r for r in maze):
        for r, row in enumerate(maze):
            for c, ch in enumerate(row):
                if ch in 'NH':
                    if any(maze[r+dr][c+dc] in 'FM' for _,dr,dc in DELTAS):
                        return f'persona da assistere inizialmente vicina al pericolo {(r,c)}'
                    # Deve esserci una via da ogni persona fino al punto di raccolta.
                    prova = [linea.replace('S','.') for linea in maze]
                    prova[r] = prova[r][:c] + 'S' + prova[r][c+1:]
                    if shortest_path(prova)[1]:
                        return f'persona isolata {(r,c)}'
                if ch == 'X':
                    prova = list(maze)
                    prova[r] = row[:c] + 'B' + row[c+1:]
                    if shortest_path(prova)[1]:
                        return f'nessuna via alternativa se la scala {(r,c)} non è percorribile'
    ferme = senza_uscita(maze)
    if ferme:
        return f'caselle da cui non si esce più: {ferme}'
    print(f'  ok  {label}: {len(maze)}x{len(maze[0])}, strada più breve {d}, lontana dal fuoco {lontana}, budget {max_budget}')
    return None


if __name__ == '__main__':
    scenari, attesi = leggi_scenari()
    errori = [] if scenari and len(scenari) == attesi else [f'letti {len(scenari)} scenari su {attesi}']
    if f'<strong>{attesi} scenari</strong>' not in GIOCO.read_text(encoding='utf-8'):
        errori.append(f'il testo del gioco non dice «{attesi} scenari»')
    distanze_nuove=[]
    for label, maze, budget in scenari:
        if any('N' in r or 'H' in r for r in maze): distanze_nuove.append(shortest_path(maze)[0])
        e = verifica(label, maze, budget)
        if e:
            errori.append(f'{label}: {e}')
    if any(a>=b for a,b in zip(distanze_nuove,distanze_nuove[1:])):
        errori.append('i nuovi scenari non hanno distanza minima crescente')
    for e in errori:
        print(f'::error::Labirinto di evacuazione: {e}')
    sys.exit(1 if errori else 0)
