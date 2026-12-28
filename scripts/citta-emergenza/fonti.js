/* Fonti delle indicazioni, luogo per luogo: [testo, indirizzo]. Un indirizzo che non comincia con https è una pagina del sito.
   Le fonti esterne sono quelle rilette il 28/12/2026 o già citate e verificate nelle pagine del sito indicate accanto. */
const DPC=['Dipartimento della Protezione Civile, «Sei preparato?»: temporali, vento, neve, frane, alluvioni e crisi idriche','https://rischi.protezionecivile.gov.it/it/meteo-idro/sei-preparato/'];
const FON={
allerta:[['Allerte meteo: che cosa significano i colori','allerte-meteo/'],DPC],
casa:[['Kit di emergenza','rischi-prevenzione/kit-emergenza/'],['Piano familiare','piano-familiare/']],
temporale:[DPC,['Temporali intensi','rischi-prevenzione/temporali-intensi/']],
alluvione:[DPC,['Rischio idrogeologico','rischi-prevenzione/rischio-idrogeologico/']],
frana:[DPC,['Frane: riconoscerle e mettersi al sicuro','comunicazioni/2026-11-12-frane-video-3d/']],
terremoto:[['Rischio sismico, sulle indicazioni di «Io non rischio»','rischi-prevenzione/rischio-sismico/']],
incendio:[['Rischio incendi boschivi, sulle indicazioni di «Io non rischio»','rischi-prevenzione/rischio-incendio/']],
neve:[DPC,['Neve e ghiaccio: come prepararsi','comunicazioni/2026-12-02-neve-e-ghiaccio-preparazione/']],
'112':[['Numeri utili','numeri-utili/'],['Segnalare un’emergenza al 112','comunicazioni/2026-10-08-segnalare-emergenze-112-come-fare/'],['L’app Where Are U','comunicazioni/2026-04-27-app-where-are-u-112-localizzazione-emergenza/']],
attesa:[['Le aree di attesa di Genzano di Roma','aree-attesa/'],['Piano familiare','piano-familiare/']],
coc:[['Piano di emergenza comunale','piano-emergenza/'],['Il modello di intervento','conoscere/le-quattro-fasi/modello-di-intervento/']],
ricovero:[['Cartografia: le aree di ricovero','cartografia/'],['Piano familiare','piano-familiare/']],
calore:[['Ondate di calore, sulle indicazioni del Ministero della Salute','rischi-prevenzione/ondate-di-calore/']],
siccita:[DPC,['Siccità e crisi idrica','rischi-prevenzione/siccita/']],
'incendio-casa':[['Incendi domestici','comunicazioni/2026-05-13-incendi-domestici-cucina-elettrodomestici/'],['Cosa fare in caso di emergenza','formazione/cosa-fare-in-caso-di/']],
gas:[['Vigili del Fuoco, «Attenti al monossido» (PDF)','https://www.vigilfuoco.it/sites/default/files/noi-docs/14_noivvf_02_2016_attenti%20al%20monossido.pdf'],['Monossido di carbonio','comunicazioni/2026-10-02-monossido-carbonio-intossicazioni/'],['Idee sbagliate: odore di gas','rischi-prevenzione/idee-sbagliate/']],
blackout:[['Blackout','rischi-prevenzione/blackout/']],
scuola:[['Scuole di Genzano e rischi del territorio','rischi-prevenzione/scuole-genzano-rischi-locali/'],['Kit per il docente supplente','formazione/schede-stampabili/kit-docente-supplente/']],
sostanze:[['Rischio chimico-industriale','rischi-prevenzione/rischio-industriale/'],['Io non rischio: industrie, cosa fare','https://iononrischio.protezionecivile.gov.it/it/preparati/industriale/cosa-fare/'],['Dipartimento della Protezione Civile: informazione alla popolazione sul rischio industriale (PDF)','https://www.protezionecivile.gov.it/static/20052ad37957f026e7d7ece33e7ea357/parte-2-linee-guida-linformazione-alla-popolazione.pdf']],
animali:[['Kit calamità per gli animali','formazione/kit-calamita-animali/'],['Piano familiare','piano-familiare/'],['Dossier: gli animali nell’emergenza','dossier/animali-nell-emergenza/']],
'it-alert':[['IT-alert, domande frequenti','https://www.it-alert.gov.it/it/faq/'],['IT-alert: come funziona e come reagire','comunicazioni/2026-06-11-it-alert-come-funziona-reagire/']],
defibrillatore:[['Italian Resuscitation Council, Linee guida 2025, capitolo 4 (PDF)','https://www.ircouncil.it/wp-content/uploads/2026/02/CAPITOLO_4-BLS-ADULTO.pdf'],['Massaggio cardiaco','formazione/primo-soccorso/massaggio-cardiaco/']],
dispersi:[['Perdersi nei boschi dei Castelli Romani','comunicazioni/2026-05-21-perdersi-nei-boschi-castelli-romani/'],['La ricerca dei dispersi','comunicazioni/2026-05-25-ricerca-dispersi-soccorso-volontariato/']],
treno:[['Rete Ferroviaria Italiana, passaggi a livello: l’articolo 147 del Codice della strada','https://www.rfi.it/it/Sicurezza-e-tecnologie/sicurezza-first/guida-ai-comportamenti-sicuri/passaggi-a-livello.html'],['Ministero delle Infrastrutture e dei Trasporti, relazione d’indagine su un urto al passaggio a livello: abbattere le barriere (PDF)','https://www.era.europa.eu/system/files/2023-07/IT%2030.06.2015%20RELAZIONE.pdf'],['Polizia di Stato, regole per viaggiare sicuri: soste impreviste lungo la linea (PDF)','https://www.poliziadistato.it/statics/34/consigli-per-evitare-infortuni--1-.pdf']],
sede:[['Diventa volontario','diventa-volontario/'],['Numeri utili','numeri-utili/']]};
