/* Scene di «Guarda come si usa» per gli oggetti di /stampa-3d/. Misure in mm nelle coordinate della vista: x a destra,
   y in alto, z verso chi guarda. Posizioni prese dalle sezioni dei modelli: fessure, barre e anelli sono quelli veri.
   mira = punto al centro dell'inquadratura; largo = quanti mm si vedono; da = da dove si guarda. */
const MURO = '#d9d2c4', FERRO = '#b9c0c8', SCURO = '#2f3640', LEGNO = '#c9a274', CUOIO = '#5b3b26';
const chiavi = (x, y, z, tappe) => ({ p: [x, y, z], tappe, pezzi: [
  { f: 'toro', d: [10, 1], asse: 'x', p: [0, -9, 0], colore: FERRO, lucido: 1 },
  { f: 'anello', d: [3, 9, 2], asse: 'z', p: [0, -27, 0], colore: FERRO, lucido: 1 },
  { f: 'scatola', d: [7, 34, 2], p: [0, -52, 0], colore: FERRO, lucido: 1 },
  { f: 'scatola', d: [5, 3, 2], p: [5, -60, 0], colore: FERRO, lucido: 1 },
  { f: 'scatola', d: [5, 3, 2], p: [5, -66, 0], colore: FERRO, lucido: 1 }] });
/* ---------- Oggetti di più pezzi: prima si montano, poi si usano ----------
   smonta = quota di apertura nel tempo (1 = pezzi separati, 0 = montato); pezzi = movimenti propri di un pezzo.
   piedi: l'asse z dell'oggetto diventa l'alto, come quando sta su un tavolo. */
const cade = (da, a, alto = 190) => [[0, 0, 0, alto], [da, 0, 0, alto], [a, 0, 0, 0]];
const piatto = (x, y, z, rb, h, rt, da) => ({ p: [x, y, z], tappe: cade(da, da + 0.12), pezzi: [
  { f: 'coppa', d: [rb, h, rt], asse: 'z', p: [0, 0, 0], colore: '#ffffff' },
  { f: 'cilindro', d: [rb * 0.86, 5], asse: 'z', p: [0, 0, 4.4], colore: '#e9b949' },
  { f: 'cilindro', d: [rb * 0.55, 6, rb * 0.42], asse: 'z', p: [0, 0, 9], colore: '#e9b949' },
  { f: 'cilindro', d: [rb * 0.3, 4, rb * 0.22], asse: 'z', p: [0, 0, 13.5], colore: '#c0392b' }] });
const bicchiere = (x, y, z, da) => ({ p: [x, y, z], tappe: cade(da, da + 0.12), pezzi: [
  { f: 'coppa', d: [24, 85, 36], asse: 'z', colore: '#ffffff' },
  { f: 'cilindro', d: [25, 58, 32], asse: 'z', p: [0, 0, 31], colore: '#7cc4ec' }] });
const bottiglia = (x, y, z, da) => ({ p: [x, y, z], tappe: cade(da, da + 0.12, 230), pezzi: [
  { f: 'cilindro', d: [32, 130], asse: 'z', p: [0, 0, 65], colore: '#bfe3f5' },
  { f: 'cilindro', d: [32.4, 42], asse: 'z', p: [0, 0, 76], colore: '#1d6fb8' },
  { f: 'cilindro', d: [32, 32, 13], asse: 'z', p: [0, 0, 146], colore: '#bfe3f5' },
  { f: 'cilindro', d: [13, 10], asse: 'z', p: [0, 0, 166], colore: '#bfe3f5' },
  { f: 'cilindro', d: [15, 14], asse: 'z', p: [0, 0, 176], colore: '#1d6fb8' }] });
const posate = (x, y, z, da) => ({ p: [x, y, z], tappe: cade(da, da + 0.12), pezzi: [
  { f: 'scatola', d: [9, 120, 2], p: [-9, -18, 0], colore: '#f4f6f8' },
  { f: 'scatola', d: [20, 34, 2], p: [-9, 58, 0], colore: '#f4f6f8' },
  { f: 'scatola', d: [11, 120, 2], p: [11, -18, 0], colore: '#f4f6f8' },
  { f: 'scatola', d: [15, 66, 2], p: [11, 74, 0], colore: '#f4f6f8' }] });
const vassoio = ({ piatti, z, profondo, chiuso, largo, mx }) => ({
  piedi: 1, mira: [mx, 82, 10], largo, da: [-0.25, 0.72, 0.9], durata: 9500,
  smonta: [[0, 1], [0.06, 1], [0.4, 0]],
  cose: [
    { f: 'scatola', d: [1400, 1000, 10], p: [mx, 82, (chiuso ? -10.8 : -48.2) - 5], colore: '#d8c3a0' },
    ...piatti.map((x, i) => (profondo ? piatto(x, chiuso ? 80 : 84, z, 72.5, 27, 110, 0.44 + i * 0.08) : piatto(x, chiuso ? 80 : 84, z, 82.5, 20, 112.5, 0.44 + i * 0.08))),
    chiuso ? bottiglia(0, 74, -8, 0.6) : bottiglia(0, 76, -45, 0.6),
    chiuso ? bicchiere(0, 155, -8, 0.68) : bicchiere(0, 162, -28, 0.68),
    posate(chiuso ? -107 : -90, chiuso ? 60 : 68, chiuso ? -4.5 : 1.4, 0.76),
  ],
  frasi: [[0, 'I pezzi si accostano e si fermano con le viti; la targhetta va sopra.'], [0.42, `${piatti.length > 1 ? 'I piatti entrano' : 'Il piatto entra'} nella sua sede e non scivola.`], [0.6, 'Bottiglietta e bicchiere stanno nei loro posti, le posate sotto la clip.'], [0.9, 'Pronto da portare con due mani.']],
});
const riga = (x, y, l) => ({ f: 'scatola', d: [l, 1.6, 0.4], p: [x + l / 2, y, 0.7], colore: '#8a97a6' });
const portablocco = (l, h) => ({
  mira: [0, -165, 0], largo: h * 2.15, da: [0.35, -0.55, 1], durata: 8500,
  smonta: [[0, 1], [0.06, 1], [0.42, 0]],
  cose: [
    { p: [0, -38 - h / 2, 0.7], tappe: [[0, 0, -h - 60, 40], [0.44, 0, -h - 60, 40], [0.56, 0, -h * 0.55, 6], [0.68, 0, 0, 0]], pezzi: [
      { f: 'scatola', d: [l, h, 1], colore: '#ffffff' },
      { f: 'scatola', d: [l * 0.55, 6, 0.4], p: [-l * 0.14, h / 2 - 42, 0.7], colore: '#003366' },
      ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => riga(-l / 2 + 18, h / 2 - 62 - i * 15, l - 36 - (i % 3) * 22))] },
    { p: [0, -17.5, 11], tappe: [[0, 60, 40, 120], [0.7, 60, 40, 120], [0.86, 0, 0, 0]], pezzi: [
      { f: 'cilindro', d: [4, 120], asse: 'x', colore: '#1d6fb8' },
      { f: 'cilindro', d: [4.1, 26], asse: 'x', p: [48, 0, 0], colore: '#f07d00' },
      { f: 'cilindro', d: [4, 12, 0.8], asse: 'x', r: [0, 180, 0], p: [-66, 0, 0], colore: '#e5e7eb' }] },
  ],
  frasi: [[0, 'Le due metà si uniscono con la piastra; poi molla e targhetta.'], [0.44, 'Il foglio scorre sotto la molla fino al fermo.'], [0.7, 'La penna sta nel suo incavo.']],
});
const penna = (x, y, colore, gx, gy, da) => ({ p: [x, y, 73], r: [gx, gy, 0], tappe: cade(da, da + 0.13), pezzi: [
  { f: 'cilindro', d: [4, 140], asse: 'z', colore },
  { f: 'cilindro', d: [4, 13, 0.8], asse: 'z', p: [0, 0, 76.5], colore: '#e9cfa6' }] });
const MONTABILI = {
  vassoio: vassoio({ piatti: [-233], z: -5, largo: 640, mx: -153 }),
  'vassoio-aperto-piatto-fondo': vassoio({ piatti: [-233], z: -5.4, profondo: 1, largo: 640, mx: -153 }),
  'vassoio-aperto-doppio': vassoio({ piatti: [-473, -233], z: -5, largo: 900, mx: -273 }),
  'vassoio-sagomato': vassoio({ piatti: [-245], z: -8, chiuso: 1, largo: 640, mx: -150 }),
  'vassoio-chiuso-piatto-fondo': vassoio({ piatti: [-245], z: -8, profondo: 1, chiuso: 1, largo: 640, mx: -150 }),
  'vassoio-chiuso-doppio': vassoio({ piatti: [-485, -245], z: -8, chiuso: 1, largo: 900, mx: -270 }),
  'portablocco-a4': portablocco(210, 297),
  'portablocco-b5': portablocco(176, 250),
  portapenne: {
    piedi: 1, mira: [0, 30, 60], largo: 330, da: [0.45, 0.55, 1], durata: 7500, smonta: [[0, 1], [0.08, 1], [0.36, 0]],
    cose: [
      { f: 'scatola', d: [520, 420, 8], p: [0, 30, -10.2], colore: LEGNO },
      penna(-34, 38, '#1d6fb8', -6, -5, 0.4), penna(-20, 58, '#c0392b', 7, 3, 0.48), penna(-4, 40, '#2e7d4f', -5, 6, 0.56),
      { p: [35, 48, 60], r: [0, 4, 0], tappe: cade(0.66, 0.8), pezzi: [
        { f: 'scatola', d: [9, 2, 110], p: [-2.5, 1.1, -4], colore: FERRO, lucido: 1 },
        { f: 'scatola', d: [9, 2, 110], p: [2.5, -1.1, -4], colore: FERRO, lucido: 1 },
        { f: 'toro', d: [12, 3.4], p: [-13, 0, 62], colore: '#f07d00' }, { f: 'toro', d: [12, 3.4], p: [13, 0, 62], colore: '#f07d00' }] },
    ],
    frasi: [[0, 'La targhetta scorre nella guida da destra.'], [0.4, 'A sinistra le penne…'], [0.66, '…a destra forbici e pennarelli.']],
  },
  'porta-foglietti': {
    piedi: 1, mira: [0, 42, 8], largo: 300, da: [0.4, 0.75, 1], durata: 7000, smonta: [[0, 1], [0.08, 1], [0.38, 0]],
    cose: [
      { f: 'scatola', d: [500, 420, 8], p: [0, 40, -10.2], colore: LEGNO },
      ...['#f7d94c', '#7ec8e3', '#f7a35c'].map((colore, i) => ({ f: 'scatola', d: [75.5, 75.5, 5], p: [-16.2, 54.4, i * 5.1 + 0.2], colore, tappe: cade(0.42 + i * 0.09, 0.53 + i * 0.09) })),
      { p: [40.7, 54, 0], tappe: cade(0.72, 0.86), pezzi: [0, 1, 2, 3, 4].map(i => ({ f: 'toro', d: [5.5, 0.8], asse: 'z', p: [(i % 2) * 10 - 5, i * 12 - 24, i % 3], colore: FERRO, lucido: 1 })) },
    ],
    frasi: [[0, 'La targhetta scorre nella guida da destra.'], [0.42, 'I foglietti vanno nella sede quadrata…'], [0.72, '…le graffette nel vano accanto.']],
  },
  gruccia: {
    mira: [0, -150, 5], largo: 880, da: [0.35, 0.12, 1], durata: 8000, smonta: [[0, 1], [0.08, 1], [0.4, 0]],
    cose: [
      { f: 'cilindro', d: [13.5, 330], asse: 'z', p: [0, 78, 5], colore: FERRO, lucido: 1, tappe: [[0, 0, 0, 420], [0.36, 0, 0, 420], [0.52, 0, 0, 0]] },
      { p: [0, 0, 5.4], tappe: [[0, 0, 0, 330], [0.54, 0, 0, 330], [0.8, 0, 0, 0]], pezzi: [
        { f: 'sagoma', d: [[[-37, 2], [37, 2], [210, -42], [262, -330], [214, -342], [180, -170], [176, -400], [-176, -400], [-180, -170], [-214, -342], [-262, -330], [-210, -42]], 24], colore: '#0b3d7a' },
        { f: 'scatola', d: [356, 20, 28.6], p: [0, -250, 0], colore: '#e8e14a' },
        { f: 'scatola', d: [354, 20, 28.6], p: [0, -330, 0], colore: '#e8e14a' },
        { f: 'scatola', d: [2, 376, 28.4], p: [0, -208, 0], colore: '#06264d' }] },
    ],
    frasi: [[0, 'Il braccio destro si appoggia sul davanti e si ferma con quattro viti.'], [0.4, 'Il gancio va sul tubo dell\'armadio.'], [0.55, 'Ed ecco la divisa al suo posto: giacca e pantaloni, fino a circa 3 kg.']],
  },
  'scatola-guanti': {
    piedi: 1, mira: [22, 0, -10], largo: 360, da: [0.4, 0.75, 1], durata: 8000, smonta: [[0, 0], [0.08, 0], [0.34, 1], [0.7, 1], [0.94, 0]],
    cose: [
      { f: 'scatola', d: [620, 420, 8], p: [22, 0, -36.2], colore: '#c9d3dd' },
      ...[-15, 15].map((y, i) => ({ p: [-5, y, -15.5], tappe: cade(0.38 + i * 0.13, 0.51 + i * 0.13, 150), pezzi: [
        { f: 'cilindro', d: [13, 74], asse: 'x', colore: '#3f7fd1' }, { f: 'anello', d: [9, 13.8, 9], asse: 'x', p: [36, 0, 0], colore: '#2f66ad' }, { f: 'toro', d: [11, 1.6], asse: 'x', p: [41, 0, 0], colore: '#6ba3e6' }] })),
    ],
    frasi: [[0, 'Il coperchio scorre nelle scanalature e si apre.'], [0.38, 'Dentro ci stanno i guanti arrotolati, puliti e asciutti.'], [0.7, 'Si richiude spingendo il coperchio fino in fondo.']],
  },
  'capsula-vite': {
    mira: [48, 0, 0], largo: 230, da: [0.35, 0.4, 1], durata: 8500,
    pezzi: [[[0, 0], [0.08, 0], [0.24, 14, 0, 0], [0.34, 40, 46, 0], [0.68, 40, 46, 0], [0.78, 14, 0, 0], [0.96, 0, 0, 0]]],
    cose: [
      { tappe: [[0, 120, 0, 0], [0.34, 120, 0, 0], [0.62, 0, 0, 0]], pezzi: [[0, 0], [4.4, 1], [-4.3, 1.5], [1.6, 4.6], [-1.5, -4.5], [4, -4]].flatMap(([y, z]) => [
        { f: 'cilindro', d: [1.1, 44], asse: 'x', p: [27, y, z], colore: '#e9cfa6' }, { f: 'cilindro', d: [1.8, 5], asse: 'x', p: [50, y, z], colore: '#c0392b' }]) },
    ],
    frasi: [[0, 'Due giri e il tappo si svita.'], [0.36, 'Dentro ci stanno i fiammiferi o un biglietto con i tuoi dati.'], [0.7, 'Si riavvita fino alla spalla. Il cordino passa nell\'aletta.']],
  },
  segnaposto: {
    mira: [15, -25, 0], largo: 470, da: [0.3, 0.3, 1], durata: 6500, smonta: [[0, 1], [0.08, 1], [0.45, 0]],
    // il tavolo ha l'inclinazione del piede: la targa sta indietro di 15 gradi
    cose: [{ p: [0, -28.28, -0.98], r: [-75, 0, 0], pezzi: [
      { f: 'scatola', d: [620, 420, 8], p: [0, -40, -4.3], colore: '#f3f0ea' },
      { p: [-10, -140, 0], tappe: cade(0.48, 0.62), pezzi: [{ f: 'coppa', d: [55, 16, 82], asse: 'z', colore: '#ffffff' }] },
      { p: [105, -60, 0], tappe: cade(0.6, 0.74), pezzi: [{ f: 'coppa', d: [22, 80, 32], asse: 'z', colore: '#cfe6f3' }] }] }],
    frasi: [[0, 'La targa si infila nella fessura del piede.'], [0.48, 'Sta in piedi da sola, un poco inclinata: a tavola ognuno trova il suo posto.']],
  },
};
export const SCENE = {
  ...MONTABILI,
  'gancio-cintura': {
    mira: [10, -28, 5], largo: 270, da: [0.45, 0.3, 1], oggetto: [[0, 0, 75, 0], [0.12, 0, 75, 0], [0.5, 0, 0, 0]],
    cose: [
      { f: 'scatola', d: [260, 110, 10], p: [0, -70, -6], colore: '#33415c' },
      { f: 'scatola', d: [260, 38, 4], p: [0, -10, 6], colore: CUOIO },
      chiavi(46, 0, 12, [[0, 0, -10, 140], [0.55, 0, -10, 140], [0.85, 0, 0, 0]]),
    ],
    frasi: [[0, 'Infila la clip dall\'alto, sopra la cintura.'], [0.5, 'Il dentino in fondo la tiene ferma.'], [0.8, 'Le chiavi vanno nell\'occhiello.']],
  },
  'gancio-anta': {
    mira: [0, -65, 35], largo: 370, da: [0.75, 0.35, 1], oggetto: [[0, 0, 70, 0], [0.12, 0, 70, 0], [0.5, 0, 0, 0]],
    cose: [
      { f: 'scatola', d: [220, 220, 19], p: [0, -95.4, 15], colore: '#8c98a6' },
      { p: [0, 0, 0], tappe: [[0, 0, 40, 170], [0.52, 0, 40, 170], [0.75, 0, 40, 0], [0.92, 0, 0, 0]], pezzi: [
        { f: 'scatola', d: [66, 4, 7], p: [0, -33, 43], colore: '#c2410c' },
        { f: 'scatola', d: [4, 72, 7], p: [-43, -68, 43], r: [0, 0, 0], colore: '#c2410c' },
        { f: 'scatola', d: [4, 72, 7], p: [43, -68, 43], colore: '#c2410c' },
        { f: 'scatola', d: [90, 4, 7], p: [0, -33, 43], colore: '#c2410c' },
        { f: 'scatola', d: [110, 80, 34], p: [0, -140, 50], colore: '#c2410c' },
        { f: 'scatola', d: [80, 34, 6], p: [0, -150, 69], colore: '#9a3412' }] },
    ],
    frasi: [[0, 'Appoggia il gancio sopra l\'anta, senza viti né colla.'], [0.55, 'Appendi la borsa o la divisa al gancio davanti.']],
  },
  'porta-radio': {
    mira: [0, -25, 20], largo: 380, da: [0.8, 0.25, 1],
    cose: [
      { f: 'scatola', d: [300, 300, 8], p: [0, -40, -4.5], colore: MURO },
      { tappe: [[0, 0, 95, 0], [0.15, 0, 95, 0], [0.65, 0, 0, 0]], pezzi: [
        { f: 'scatola', d: [20, 50, 3], p: [0, -45, 9.5], colore: FERRO, lucido: 1 },
        { f: 'scatola', d: [20, 3, 14], p: [0, -21.5, 15], colore: FERRO, lucido: 1 },
        { f: 'scatola', d: [54, 100, 30], p: [0, -73, 36], colore: SCURO },
        { f: 'scatola', d: [40, 34, 1.5], p: [0, -95, 51.4], colore: '#1c2127' },
        { f: 'scatola', d: [36, 16, 1.5], p: [0, -48, 51.4], colore: '#9fc4b0' },
        { f: 'cilindro', d: [6, 14], p: [-14, -16, 36], colore: '#1c2127' },
        { f: 'cilindro', d: [5, 90, 3.5], p: [16, 22, 36], colore: '#1c2127' }] },
    ],
    frasi: [[0, 'La clip della radio scende dietro la barra, come sulla cintura.'], [0.65, 'La radio resta appesa, pronta da prendere.']],
  },
  'supporto-torcia': {
    mira: [10, -40, 25], largo: 300, da: [0.55, 0.45, 1],
    cose: [
      { f: 'scatola', d: [330, 220, 8], p: [10, -40, -4.5], colore: MURO },
      { tappe: [[0, 0, 0, 110], [0.15, 0, 0, 110], [0.7, 0, 0, 0]], pezzi: [
        { f: 'cilindro', d: [19.8, 190], asse: 'x', p: [-15, -45.5, 28], colore: SCURO },
        { f: 'cilindro', d: [19.8, 26, 28], asse: 'x', p: [93, -45.5, 28], colore: SCURO },
        { f: 'cilindro', d: [28, 22], asse: 'x', p: [117, -45.5, 28], colore: SCURO },
        { f: 'cilindro', d: [25, 1.5], asse: 'x', p: [128.6, -45.5, 28], colore: '#fff3c4' }] },
    ],
    frasi: [[0, 'Spingi la torcia nell\'anello.'], [0.6, 'L\'anello si apre appena e la trattiene. Per prenderla, tirala in avanti.']],
  },
  'clip-parasole': {
    mira: [5, -35, 14], largo: 270, da: [0.5, 0.3, 1], oggetto: [[0, 0, 70, 0], [0.12, 0, 70, 0], [0.5, 0, 0, 0]],
    cose: [
      { f: 'scatola', d: [300, 120, 20], p: [0, -46.5, 14.2], colore: '#c9c5bb' },
      { tappe: [[0, 0, 0, 120], [0.55, 0, 0, 120], [0.85, 0, 0, 0]], pezzi: [
        { f: 'toro', d: [10, 1], asse: 'x', p: [46, -9, 27], colore: FERRO, lucido: 1 },
        { f: 'scatola', d: [30, 46, 10], p: [46, -42, 32], colore: SCURO },
        { f: 'cilindro', d: [6, 2], asse: 'z', p: [46, -34, 37.5], colore: '#d9364c' },
        { f: 'cilindro', d: [6, 2], asse: 'z', p: [46, -50, 37.5], colore: '#e5e7eb' }] },
    ],
    frasi: [[0, 'Infila la clip sul bordo dell\'aletta parasole.'], [0.55, 'All\'occhiello va il telecomando del cancello o le chiavi.']],
  },
  appendiabiti: {
    mira: [0, -60, 20], largo: 380, da: [0.75, 0.3, 1],
    cose: [
      { f: 'scatola', d: [320, 360, 8], p: [0, -70, -4.5], colore: MURO },
      { tappe: [[0, 0, 40, 170], [0.15, 0, 40, 170], [0.55, 0, 40, 0], [0.85, 0, 0, 0]], pezzi: [
        { f: 'scatola', d: [90, 4, 7], p: [0, -33, 19], colore: '#c2410c' },
        { f: 'scatola', d: [4, 72, 7], p: [-43, -68, 19], colore: '#c2410c' }, { f: 'scatola', d: [4, 72, 7], p: [43, -68, 19], colore: '#c2410c' },
        { f: 'scatola', d: [110, 80, 34], p: [0, -140, 19], colore: '#c2410c' }, { f: 'scatola', d: [80, 34, 6], p: [0, -150, 38], colore: '#9a3412' }] },
    ],
    frasi: [[0, 'La piastra si fissa al muro o all\'armadietto.'], [0.4, 'La borsa o la giacca si appende al gancio largo e non scivola.']],
  },
  // Gesto della scheda: punta sopra il tappo, moneta sotto il bordo con il manico più in basso di circa 30 gradi, poi si alza
  apribottiglia: {
    piedi: 1, mira: [70, 24, -40], largo: 400, da: [0.25, 0.3, 1], verso: -1, durata: 8000, perno: [20, 24.5, -5],
    oggetto: [[0, 60, 0, 40, 0, 28.2, 0], [0.08, 60, 0, 40, 0, 28.2, 0], [0.42, 0, 0, 0, 0, 28.2, 0], [0.54, 0, 0, 0, 0, 28.2, 0], [0.7, 0, 0, 3, 0, -8, 0], [0.9, 28, 0, 30, 0, -8, 0]],
    cose: [
      { p: [25.8, 24.5, 0], pezzi: [
        { f: 'cilindro', d: [12.8, 14], asse: 'z', p: [0, 0, -12.5], colore: '#2e6b45' },
        { f: 'cilindro', d: [15, 60, 13], asse: 'z', p: [0, 0, -45], colore: '#2e6b45' },
        { f: 'cilindro', d: [30, 34, 15], asse: 'z', p: [0, 0, -92], colore: '#2e6b45' },
        { f: 'cilindro', d: [30, 130], asse: 'z', p: [0, 0, -174], colore: '#2e6b45' },
        { f: 'cilindro', d: [30.4, 60], asse: 'z', p: [0, 0, -165], colore: '#f3f0ea' }] },
      { p: [25.8, 24.5, -5], tappe: [[0], [0.54], [0.7, -4, 0, 9, 0, -22, 0], [0.9, -70, 0, 70, 0, -230, 0]], pezzi: [
        { f: 'cilindro', d: [16, 6, 13.5], asse: 'z', p: [0, 0, -3], colore: '#d9a441', lucido: 1 }] },
    ],
    frasi: [[0, 'Manico più in basso del tappo e punta appoggiata sopra il tappo.'], [0.42, 'La moneta entra sotto il bordo del tappo.'], [0.55, 'Alza il manico: il tappo si solleva. Fai la prima prova piano.']],
  },
  'cuneo-fermaporta': {
    mira: [-5, 45, 13], largo: 330, da: [0.25, 0.35, 1], oggetto: [[0, 95, 0, 0], [0.15, 95, 0, 0], [0.7, 0, 0, 0]],
    cose: [
      { f: 'scatola', d: [360, 6, 200], p: [20, -3.2, 0], colore: '#b7a184' },
      { f: 'scatola', d: [40, 150, 150], p: [-53, 87.3, 13], colore: LEGNO },
      { f: 'cilindro', d: [5, 34], asse: 'x', p: [-20, 95, -35], colore: FERRO, lucido: 1 },
    ],
    frasi: [[0, 'Appoggia il cuneo a terra e spingilo sotto la porta, dalla punta.'], [0.7, 'La porta resta ferma. Prova la tenuta sul tuo pavimento prima di contarci.']],
  },
  'chiave-carrello': {
    mira: [62, 0, 0], largo: 330, da: [0.3, 0.8, 1], oggetto: [[0, -45, 0, 0], [0.15, -45, 0, 0], [0.6, 28, 0, 0]],
    cose: [
      { p: [92, 0, 2.5], pezzi: [
        { f: 'scatola', d: [50, 40, 12], p: [0, 0, 9.5], colore: '#d9364c' },
        { f: 'scatola', d: [50, 40, 12], p: [0, 0, -9.5], colore: '#d9364c' },
        { f: 'scatola', d: [50, 6, 7], p: [0, 17, 0], colore: '#d9364c' },
        { f: 'scatola', d: [50, 6, 7], p: [0, -17, 0], colore: '#d9364c' },
        { f: 'scatola', d: [30, 1, 16], p: [0, 20, 0], colore: '#f5f5f5' }] },
      { p: [117, 0, 2.5], tappe: [[0], [0.65], [0.9, 40, 0, 0]], pezzi: [
        { f: 'scatola', d: [22, 14, 3], p: [8, 0, 0], colore: FERRO, lucido: 1 },
        { f: 'toro', d: [6, 1.4], asse: 'z', p: [24, 0, 0], colore: FERRO, lucido: 1 },
        { f: 'toro', d: [6, 1.4], p: [33, 0, 0], colore: FERRO, lucido: 1 },
        { f: 'toro', d: [6, 1.4], asse: 'z', p: [42, 0, 0], colore: FERRO, lucido: 1 }] },
    ],
    frasi: [[0, 'La punta tonda entra al posto della moneta.'], [0.6, 'La catena si sgancia e il carrello è libero.']],
  },
};
