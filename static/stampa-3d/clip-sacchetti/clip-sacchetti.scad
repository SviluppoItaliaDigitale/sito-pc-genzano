// Clip chiudi-sacchetti con il nominativo. Modello per OpenSCAD (https://openscad.org/), gratuito.
// Scrivi il tuo nominativo in riga1, premi F6 per l'anteprima e F7 per salvare il file STL.
// Lo stesso modello fa anche altri oggetti: si sceglie con il parametro «tipo».
// Clip chiudi-sacchetti con il nominativo (volontari della Protezione Civile di Genzano di Roma).
// Due bracci uniti da una cerniera con il perno, stampata già montata: si piega il bordo del sacchetto, lo si mette fra i bracci e si
// chiude finché il dente scatta. Il braccio largo porta bandiera, nominativo ed ente. Tocca solo l'esterno del
// sacchetto, non il cibo. Si stampa aperta e in piano, in una volta sola, senza supporti.
// Cerniera ridisegnata il 25/12/2026 con i valori di funzionamento misurati su una clip già stampata da altri, «Print-in-Place
// Bag Clip 2» di neoyarus (printables.com/model/229538): gioco di 0,3 mm fra le parti che girano, 0,5 mm sul primo strato,
// bracci larghi almeno 8 mm. Il disegno è nostro. La cerniera di prima era un arco di plastica da 1,2 mm che si piegava.
// Licenza: CC BY-NC-SA 4.0 — Gruppo Comunale Volontari di Protezione Civile di Genzano di Roma.

/* [Oggetto] */
tipo = "sacchetti"; // [sacchetti]
// tutto = pezzo unico; base e testo = pezzi separati per stampa a due colori
parte = "tutto"; // [tutto, base, testo]

/* [Testi] */
riga1 = "ALFA 1";
riga2 = "PROTEZIONE CIVILE";
riga3 = "GENZANO DI ROMA";
font = "Liberation Sans:style=Bold";
// carattere stretto per le righe piccole: a 4 mm il tratto più sottile resta sopra 0,6 mm
font2 = "Liberation Sans Narrow:style=Bold";

/* [Bandiera italiana] */
bandiera = true;

/* [Spessori] */
// altezza delle scritte sopra la faccia (mm)
rilievo = 1.0;

$fn = 48;

// Misure: [lunghezza utile, larghezza del braccio con le scritte, raggio angoli, spessore (50 strati da 0,2 mm),
//          carattere riga1, y riga1, carattere righe piccole, y riga2, y riga3]
// La clip chiude sacchetti larghi fino a 12 cm. Regole dei servizi di stampa FDM (Craftcloud): pareti da 1 mm in
// su, tratti delle lettere da 0,6 mm in su. Liberation Sans Bold a 6,5 mm e Narrow Bold a 4 mm passano il controllo.
MISURE = [
    ["sacchetti", [125, 13, 1, 10, 6.5, -7.25, 4.0, -4.6, -10.2]]
];
M = MISURE[search([tipo], MISURE)[0]][1];
L = M[0]; LB = M[1]; R = M[2]; B = M[3];
S1 = M[4]; Y1 = M[5]; S2 = M[6]; Y2 = M[7]; Y3 = M[8];

LA = 8;            // larghezza del braccio che preme
LUCE = 0.3;        // spazio fra i bracci chiusi
DENTE = 1.5;       // rilievo lungo il braccio che preme: entra in un incavo dell'altro e fa fare una piega al sacchetto
APERTA = 15;       // gradi di apertura con cui si stampa
GAMBO = 1.6; SCATTO = 1.7;   // linguetta di chiusura e dente che aggancia sotto il braccio largo
// Cerniera: il perno e l'anello di mezzo sono del braccio largo, i due anelli sopra e sotto sono dell'altro. Fra perno e
// anello di mezzo ci sono due coni a 45 gradi: si stampano senza supporti e tengono insieme i bracci anche in verticale.
CO = [1.5, 0.15];  // asse
CR = 4.2;          // raggio degli anelli
CP = 1.7;          // raggio del perno
CZ = 1.2;          // altezza a cui comincia il cono
GIOCO = 0.3;       // fra le parti che girano, misurato di traverso; sul primo strato 0,5
CENTRO = [-62.5, 6.5];       // il pezzo è spostato così le scritte stanno intorno all'origine

SOLCO = 0.8;
module bandiera2d(h) {
    w = h * 1.5;
    for (i = [0:2])
        translate([i * w / 3 + (i > 0 ? SOLCO / 2 : 0), -h / 2])
            square([w / 3 - (i == 1 ? SOLCO : SOLCO / 2), h]);
}
// Bandiera e nominativo a sinistra, ente su due righe a destra
X_BAND = 8; X_NOM = X_BAND + 1.5 * S1 + 1.5 + 3.03 * S1; X_ENTE = 92;
module testi2d() {
    if (bandiera) translate([X_BAND, Y1]) bandiera2d(S1);
    translate([X_NOM, Y1]) text(riga1, size = S1, font = font, halign = "center", valign = "center");
    if (riga2 != "") translate([X_ENTE, Y2]) text(riga2, size = S2, font = font2, halign = "center", valign = "center");
    if (riga3 != "") translate([X_ENTE, Y3]) text(riga3, size = S2, font = font2, halign = "center", valign = "center");
}

// Braccio largo, con le scritte: in alto ha l'incavo per il rilievo dell'altro braccio
module largo2d() {
    difference() {
        union() {
            translate([R, -LB + R]) offset(r = R) square([L - 2 * R, LB - 2 * R]);
            // spigolo vivo dove aggancia il dente: su un angolo tondo il dente scivolerebbe
            translate([L - 1.2, -LB]) square([1.2, 1.2]);
        }
        translate([10 - 0.4, -DENTE]) square([105 + 0.8, DENTE + 1]);
        polygon([[L - 1.2, 0.1], [L + 0.1, 0.1], [L + 0.1, -1.2]]);          // invito per la linguetta
    }
}
// Braccio che preme, disegnato chiuso: rilievo, linguetta di chiusura con il dente e presa per riaprire
module stretto2d() {
    translate([0, LUCE]) square([L + 0.4 + GAMBO, LA]);
    translate([10, LUCE - DENTE]) square([105, DENTE + 0.01]);
    translate([L + 0.4, -LB - 3.2]) square([GAMBO, LB + 3.2 + LUCE + 0.01]);
    polygon([[L + 0.41, -LB - 0.2], [L + 0.4 - SCATTO, -LB - 0.2], [L + 0.4 - SCATTO, -LB - 0.8], [L + 0.41, -LB - 2.6]]);
    translate([L + 0.4, -LB - 4.8]) square([6, 1.6]);
    // rinforzo alla radice della linguetta, dove flette
    polygon([[L + 0.41, LUCE + 0.01], [L - 0.5, LUCE + 0.01], [L + 0.41, LUCE - 0.9]]);
}
// Perno con i due coni e l'anello di mezzo, allargato di g (g = 0 il pieno, g = GIOCO il vuoto dell'altro braccio)
module perno(g) {
    k = g * (sqrt(2) - 1);          // sul cono il gioco si misura di traverso
    CM = CZ + CR - CP;
    rotate_extrude($fn = 96) polygon([[0, -1], [CP + g, -1], [CP + g, CZ - k], [CR + g, CM - k], [CR + g, B - CM + k], [CP + g, B - CZ + k], [CP + g, B + 1], [0, B + 1]]);
}
module primo_strato(g) { translate([0, 0, -0.01]) cylinder(r = g, h = 0.21, $fn = 96); }
module largo() {
    difference() {
        linear_extrude(B) largo2d();
        // posto per i due anelli dell'altro braccio; resta l'attacco dell'anello di mezzo
        translate([CO[0], CO[1], 0]) difference() {
            union() { translate([0, 0, -1]) cylinder(r = CR + GIOCO, h = B + 2, $fn = 96); primo_strato(CR + 0.5); }
            perno(0);
            translate([0, 0, CZ + CR - CP]) cylinder(r = CR + 1, h = B - 2 * (CZ + CR - CP));
        }
    }
    intersection() {
        translate([CO[0], CO[1], 0]) perno(0);
        translate([-20, -20, 0]) cube([40, 40, B]);
    }
}
module stretto() {
    difference() {
        union() {
            linear_extrude(B) stretto2d();
            translate([CO[0], CO[1], 0]) cylinder(r = CR, h = B, $fn = 96);
        }
        translate([CO[0], CO[1], 0]) { perno(GIOCO); primo_strato(CP + 0.5); }
    }
}
module base() {
    translate([CENTRO[0], CENTRO[1], 0]) {
        largo();
        translate([CO[0], CO[1], 0]) rotate(APERTA) translate([-CO[0], -CO[1], 0]) stretto();
    }
}
module testo() { translate([CENTRO[0], CENTRO[1], B - 0.01]) linear_extrude(rilievo + 0.01) testi2d(); }

if (parte == "tutto" || parte == "base") base();
if (parte == "tutto" || parte == "testo") testo();
