"""Ordine delle risposte sulle carte stampate (lettere in «chiavi_stampa» di data.json): lo usano carte, soluzioni e controlli."""


def sulla_carta(dati, mazzo, i):
    """Le tre risposte della carta i (da 0) nell'ordine di stampa e il posto di quella giusta: 0 è la A, 1 la B, 2 la C."""
    c, posto = dati[mazzo][i], 'ABC'.index(dati['chiavi_stampa'][mazzo][i])
    fila = [r for k, r in enumerate(c['risposte']) if k != c['giusta']]
    fila.insert(posto, c['risposte'][c['giusta']])
    return fila, posto


def difetti(chiave):
    """Perché una chiave di 12 lettere si indovinerebbe; elenco vuoto se va bene."""
    if len(chiave) != 12 or any(chiave.count(x) != 4 for x in 'ABC'):
        return ['servono quattro A, quattro B e quattro C']
    err = [f'«{x * 3}» di fila' for x in 'ABC' if x * 3 in chiave]
    for p in (2, 3, 4):
        err += [f'«{chiave[i:i + p]}» ripetuto subito dopo' for i in range(13 - 2 * p) if chiave[i:i + p] == chiave[i + p:i + 2 * p]]
        if 2 * sum(a == b for a, b in zip(chiave, chiave[p:])) > 12 - p:
            err.append(f'quasi un ciclo di {p} lettere')
    return err
