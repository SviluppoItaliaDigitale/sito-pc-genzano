/* Scene di «Guarda come si usa» per gli oggetti di /stampa-3d/. Misure in mm nelle coordinate della vista: x a destra,
   y in alto, z verso chi guarda. Posizioni prese dalle sezioni dei modelli: fessure, barre e anelli sono quelli veri.
   mira = punto al centro dell'inquadratura; largo = quanti mm si vedono; da = da dove si guarda. */
const MURO = '#d9d2c4', FERRO = '#b9c0c8', SCURO = '#2f3640', LEGNO = '#a87b4f', CUOIO = '#5b3b26';
const chiavi = (x, y, z, tappe) => ({ p: [x, y, z], tappe, pezzi: [
  { f: 'toro', d: [10, 1], asse: 'x', p: [0, -9, 0], colore: FERRO, lucido: 1 },
  { f: 'anello', d: [3, 9, 2], asse: 'z', p: [0, -27, 0], colore: FERRO, lucido: 1 },
  { f: 'scatola', d: [7, 34, 2], p: [0, -52, 0], colore: FERRO, lucido: 1 },
  { f: 'scatola', d: [5, 3, 2], p: [5, -60, 0], colore: FERRO, lucido: 1 },
  { f: 'scatola', d: [5, 3, 2], p: [5, -66, 0], colore: FERRO, lucido: 1 }] });
export const SCENE = {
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
