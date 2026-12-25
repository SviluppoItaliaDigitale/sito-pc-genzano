/*
  Vista in 3D degli oggetti da stampare (/stampa-3d/<oggetto>/): mostra il file STL vero, che si gira
  da ogni lato con dito, mouse, tastiera o pulsanti. Il file da mostrare lo dice stampa3d.js
  (window.pcgzS3dFile e l'evento «s3d:file»), che va caricato prima di questo.
  three.js r160 (copia locale in vendor/three, licenza MIT). La vista parte quando entra nello schermo
  e disegna solo mentre l'oggetto si muove. Le scritte in rilievo si colorano dall'altezza.
  Negli oggetti in due pezzi che si montano (anteprima.insieme: gruccia, vassoio) mostra anche il secondo
  pezzo, nella posizione di montaggio: il file da scaricare resta quello del solo pezzo con il nominativo.
  Gli oggetti di più pezzi si smontano e si rimontano (pulsante «Smonta» e cursore): pezzi, pose e distanze in
  data/stampa_3d_smonta.yaml, che arriva qui come oggetto.smonta.
*/
import * as THREE from '../vendor/three/three.module.min.js';
import { OrbitControls } from '../vendor/three/OrbitControls.js';
import { creaScena, creaMisure, frase, quando } from './uso3d.js';
import { SCENE } from './uso3d-scene.js';

const DATI = JSON.parse(document.getElementById('s3d-dati').textContent);
const O = DATI.oggetto;
const vista = {
  box: document.querySelector('.s3d-visore'),
  img: document.querySelector('[data-s3d="immagine"]'),
  carica: document.querySelector('[data-s3d="caricamento"]'),
  comandi: document.querySelector('[data-s3d="comandi"]'),
};


// Colori della bandiera nella vista (verde, bianco, rosso della bandiera italiana)
const TRICOLORE_HEX = ['#009246', '#ffffff', '#ce2b37'];

const tre = {
  renderer: null, scena: null, palco: null, luce: null, suolo: null, camera: null, controlli: null, mesh: null,
  url: '', geoUrl: '', richiesta: 0, distanza: 200, rotto: false, gira: false, fermo: 0, forza: false,
  visibile: false, avviato: false,
  nuovoFile(url) {
    this.url = url;
    if (this.avviato && !this.rotto && this.geoUrl !== url) carica();
  },
};

function soloImmagine(testo) {
  vista.box.classList.remove('s3d-pronto');
  vista.img.classList.remove('visually-hidden');
  vista.comandi.hidden = true;
  if (sm.box) sm.box.hidden = true;
  if (us.box) us.box.hidden = true;
  vista.carica.hidden = !testo;
  vista.carica.textContent = testo || '';
}

/* Secondo pezzo degli oggetti che si montano, uguale per ogni nominativo: si scarica una volta sola.
   «ribalta» = spessore del pezzo quando il suo file è capovolto per la stampa (x diventa -x, z diventa
   ribalta - z). Se non si carica, la vista mostra il solo pezzo con il nominativo. */
const INSIEME = (O.anteprima && O.anteprima.insieme) || null;
const SMONTA = O.smonta || null;
let secondoPezzo = null;
function compagno() {
  if (!INSIEME && SMONTA) return pezziSmonta().then(pp => {
    const tutto = new Float32Array(pp.reduce((s, p) => s + p.length, 0));
    let i = 0;
    for (const p of pp) { tutto.set(p, i); i += p.length; }
    return tutto;
  }).catch(() => null);
  if (!INSIEME) return Promise.resolve(null);
  if (!secondoPezzo) secondoPezzo = fetch(`${DATI.base}${O.id}/${INSIEME.file}`)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then(buf => {
      const p = leggiStl(buf);
      if (typeof INSIEME.ribalta === 'number')
        for (let i = 0; i < p.length; i += 3) { p[i] = -p[i]; p[i + 2] = INSIEME.ribalta - p[i + 2]; }
      return p;
    })
    .catch(() => { secondoPezzo = null; return null; });
  return secondoPezzo;
}

/* Pezzi da smontare, ognuno già nella posizione montata. Si scaricano la prima volta che servono. */
let pezziPronti = null;
function pezziSmonta() {
  if (!pezziPronti) pezziPronti = Promise.all(SMONTA.pezzi.map(p => fetch(`${DATI.base}${O.id}/${p.file}`)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then(buf => {
      const v = leggiStl(buf), m = p.posa;
      for (let i = 0; i < v.length; i += 3) {
        const x = v[i], y = v[i + 1], z = v[i + 2];
        for (let k = 0; k < 3; k++) v[i + k] = m[k * 4] * x + m[k * 4 + 1] * y + m[k * 4 + 2] * z + m[k * 4 + 3];
      }
      return v;
    }))).catch(e => { pezziPronti = null; throw e; });
  return pezziPronti;
}

function leggiStl(buf) {
  const dv = new DataView(buf);
  const n = dv.getUint32(80, true);
  if (84 + n * 50 !== buf.byteLength) throw new Error('file STL non binario');
  const pos = new Float32Array(n * 9);
  for (let i = 0; i < n; i++) {
    const o = 84 + i * 50 + 12;
    for (let k = 0; k < 9; k++) pos[i * 9 + k] = dv.getFloat32(o + k * 4, true);
  }
  return pos;
}

/* Quota della faccia su cui stanno le scritte: la superficie orizzontale rivolta in alto più ampia,
   salvo quando il modello la indica (quota_scritte, per esempio il porta tesserino, dove la superficie
   più ampia è il fondo della tasca). */
function quotaBase(pos) {
  const a = O.anteprima || {};
  if (typeof a.quota_scritte === 'number') return a.quota_scritte;
  const aree = new Map();
  for (let t = 0; t < pos.length; t += 9) {
    const z0 = pos[t + 2], z1 = pos[t + 5], z2 = pos[t + 8];
    if (Math.abs(z0 - z1) > 1e-3 || Math.abs(z0 - z2) > 1e-3) continue;
    const ux = pos[t + 3] - pos[t], uy = pos[t + 4] - pos[t + 1], vx = pos[t + 6] - pos[t], vy = pos[t + 7] - pos[t + 1];
    const nz = ux * vy - uy * vx;            // doppia area con segno: positiva se la faccia guarda in alto
    if (nz <= 0) continue;
    const k = z0.toFixed(2);
    aree.set(k, (aree.get(k) || 0) + nz);
  }
  let best = 0, zb = 0;
  aree.forEach((v, k) => { if (v > best) { best = v; zb = parseFloat(k); } });
  return zb;
}

/* Il file è nella posizione di stampa: si rimette come lo si guarda. fianco = pezzo stampato in piedi
   sul lato sinistro; assi = rotazione che porta le scritte verso l'alto (fischietto). */
function orienta(pos) {
  const a = O.anteprima || {};
  if (typeof a.fianco === 'number')
    for (let i = 0; i < pos.length; i += 3) { const xs = pos[i]; pos[i] = pos[i + 2] + a.fianco; pos[i + 2] = -xs; }
  if (Array.isArray(a.assi))
    for (let i = 0; i < pos.length; i += 3) {
      const p = [pos[i], pos[i + 1], pos[i + 2]];
      for (let k = 0; k < 3; k++) pos[i + k] = a.assi[k][0] * p[0] + a.assi[k][1] * p[1] + a.assi[k][2] * p[2];
    }
}

/* Targa da tavolo: la piastra con le scritte è inclinata; per riconoscere le scritte dall'altezza si
   riporta in piano (inclina = [angolo, taglio alla base, mezza altezza della piastra], dal modello). */
function coordinatePiastra(pos, inclina) {
  if (!inclina) return pos;
  const [gradi, calo, meta] = inclina, a = gradi * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  const pc = new Float32Array(pos.length);
  for (let i = 0; i < pos.length; i += 3) {
    const y = pos[i + 1], z = pos[i + 2] + calo;
    pc[i] = pos[i]; pc[i + 1] = y * c + z * s - meta; pc[i + 2] = -y * s + z * c;
  }
  return pc;
}

/* suo = quanti numeri di «pos» sono del pezzo con il nominativo: dopo viene il secondo pezzo montato, che non
   ha scritte da colorare. */
function geometria(pos, suo) {
  const a = O.anteprima || { base: '#1d4f9a', rilievo: '#f07d00' };
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.computeBoundingBox();
  const b = geo.boundingBox, c = new THREE.Vector3();
  b.getCenter(c);
  const ril = a.rilievo_mm || 1;
  const pc = coordinatePiastra(pos, a.inclina);
  const zb = quotaBase(suo < pc.length ? pc.subarray(0, suo) : pc);
  const tri = TRICOLORE_HEX.map(h => new THREE.Color(h));
  const cb = new THREE.Color(a.base), cr = new THREE.Color(a.rilievo);
  const colori = new Float32Array(pos.length);
  // Nome e cognome incisi sul retro (stampa3d-nome.js): fondo e pareti dell'incisione si colorano come le scritte
  const retro = a.nome && a.nome.lato === 'retro' && Array.isArray(a.nome.zona) ? a.nome.zona : null;
  const zmin = b.min.z;
  for (let t = 0; t < pos.length; t += 9) {
    const zm = Math.max(pc[t + 2], pc[t + 5], pc[t + 8]);
    const mio = t < suo;
    const alto = mio && !a.incise && zm > zb + 0.01 && zm <= zb + ril + 0.02;
    let cc = alto ? cr : cb;
    // Scritte incise sul pezzo montato (vassoio: «Piatto», «Posate»…): il fondo dell'incisione, alla quota
    // «incisioni_z» di anteprima.insieme, prende il colore delle scritte
    if (!mio && INSIEME && typeof INSIEME.incisioni_z === 'number' && Math.abs(zm - INSIEME.incisioni_z) < 0.05
        && Math.abs(pc[t + 2] - pc[t + 5]) < 1e-3 && Math.abs(pc[t + 2] - pc[t + 8]) < 1e-3) cc = cr;
    // Scritte incise sul retro che sta sul piano (cover): fondo e pareti delle incisioni come le scritte, bandiera
    // a specchio nel file, quindi il verde sta dalla parte delle x più alte
    if (mio && a.incise && zm > zmin + 0.01 && zm <= zmin + ril + 0.05) {
      cc = cr;
      if (a.bandiera) {
        const cx = (pc[t] + pc[t + 3] + pc[t + 6]) / 3, cy = (pc[t + 1] + pc[t + 4] + pc[t + 7]) / 3;
        const [x0, y0, x1, y1] = a.bandiera;
        if (cx >= x0 - 0.1 && cx <= x1 + 0.1 && cy >= y0 - 0.1 && cy <= y1 + 0.1)
          cc = tri[2 - Math.max(0, Math.min(2, Math.floor((cx - x0) / (x1 - x0) * 3)))];
      }
    }
    if (mio && retro && zm > zmin + 0.01 && zm <= zmin + 0.7) {
      const cx = (pc[t] + pc[t + 3] + pc[t + 6]) / 3, cy = (pc[t + 1] + pc[t + 4] + pc[t + 7]) / 3;
      if (cx >= retro[0] - 0.5 && cx <= retro[2] + 0.5 && cy >= retro[1] - 0.5 && cy <= retro[3] + 0.5) cc = cr;
    }
    if (alto && a.bandiera) {
      const cx = (pc[t] + pc[t + 3] + pc[t + 6]) / 3, cy = (pc[t + 1] + pc[t + 4] + pc[t + 7]) / 3;
      const [x0, y0, x1, y1] = a.bandiera;
      if (cx >= x0 - 0.1 && cx <= x1 + 0.1 && cy >= y0 - 0.1 && cy <= y1 + 0.1)
        cc = tri[Math.max(0, Math.min(2, Math.floor((cx - x0) / (x1 - x0) * 3)))];   // il bordo sinistro può cadere poco prima di x0
    }
    for (let k = 0; k < 9; k += 3) { colori[t + k] = cc.r; colori[t + k + 1] = cc.g; colori[t + k + 2] = cc.b; }
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colori, 3));
  geo.translate(-c.x, -c.y, -c.z);
  tre.centro = c;
  tre.suo = suo;
  geo.computeVertexNormals();
  const lato = Math.max(b.max.x - b.min.x, (b.max.y - b.min.y) * 1.6);
  tre.distanza = lato * 0.5 / Math.tan(THREE.MathUtils.degToRad(15)) * 1.25;
  return geo;
}

/* Disegna solo mentre l'oggetto si muove (anche per l'inerzia), poi si ferma da solo: così la pagina
   non consuma batteria e memoria grafica quando nessuno la tocca. */
function passo() {
  if (document.hidden || !tre.mesh.visible) { ferma(); return; }
  const mosso = tre.controlli.update();
  if (mosso || tre.forza) {
    tre.renderer.render(tre.scena, tre.camera);
    tre.forza = false;
    tre.fermo = 0;
  } else if (++tre.fermo > 30) ferma();
}
function disegna() {
  if (!tre.renderer || tre.rotto) return;
  tre.forza = true;
  if (!tre.gira) { tre.gira = true; tre.fermo = 0; tre.renderer.setAnimationLoop(passo); }
}
function ferma() {
  if (tre.renderer && tre.gira) tre.renderer.setAnimationLoop(null);
  tre.gira = false;
}

function misura() {
  if (!tre.renderer) return;
  const w = vista.box.clientWidth, h = vista.box.clientHeight;
  if (!w || !h) return;
  tre.renderer.setSize(w, h, false);
  tre.camera.aspect = w / h;
  tre.camera.updateProjectionMatrix();
  disegna();
}

/* La luce segue ciò che si guarda, così le ombre restano nitide a ogni scala. */
function illumina(raggio, centro) {
  const l = tre.luce, c = l.shadow.camera;
  l.position.set(-0.6, 1.15, 1.25).normalize().multiplyScalar(raggio * 3).add(centro);
  l.target.position.copy(centro);
  c.left = c.bottom = -raggio * 1.3; c.right = c.top = raggio * 1.3; c.near = 1; c.far = raggio * 7;
  c.updateProjectionMatrix();
}

function posiziona(dir) {
  tre.camera.position.set(0, 0, dir * tre.distanza * (sm.zoom || 1)).add(tre.controlli.target);
  tre.camera.up.set(0, 1, 0);
  tre.controlli.update();
  disegna();
}

function ruota(verso) {
  const c = tre.controlli;
  const off = tre.camera.position.clone().sub(c.target);
  const s = new THREE.Spherical().setFromVector3(off);
  if (verso === 'sinistra') s.theta -= Math.PI / 6;
  if (verso === 'destra') s.theta += Math.PI / 6;
  if (verso === 'su') s.phi = Math.max(0.01, s.phi - Math.PI / 9);
  if (verso === 'giu') s.phi = Math.min(Math.PI - 0.01, s.phi + Math.PI / 9);
  tre.camera.position.copy(c.target).add(new THREE.Vector3().setFromSpherical(s));
  c.update();
  disegna();
}

function motore() {
  if (tre.renderer || tre.rotto) return !tre.rotto;
  try {
    tre.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    const r = tre.renderer;
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    r.domElement.setAttribute('aria-hidden', 'true');
    r.domElement.className = 's3d-tela';
    r.domElement.addEventListener('webglcontextlost', ev => {
      ev.preventDefault();
      tre.rotto = true;
      ferma();
      soloImmagine('La vista in 3D si è fermata: guarda l\'immagine.');
    });
    tre.scena = new THREE.Scene();
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    tre.palco = new THREE.Group();                    // oggetto, pezzi e scene: tutto ciò che può mettersi in piedi
    tre.scena.add(tre.palco);
    tre.scena.add(new THREE.HemisphereLight(0xffffff, 0x9fb2c8, 1.5));
    const riflesso = new THREE.DirectionalLight(0xbfdcff, 0.9);      // luce fredda da dietro: stacca i bordi dal fondo
    riflesso.position.set(80, 40, -90);
    tre.scena.add(riflesso);
    const luce = new THREE.DirectionalLight(0xffffff, 2.1);
    luce.castShadow = true;
    luce.shadow.mapSize.set(1024, 1024);
    luce.shadow.normalBias = 0.6;
    luce.shadow.radius = 5;
    tre.luce = luce;
    tre.scena.add(luce.target);
    luce.position.set(-40, 60, 120);
    tre.scena.add(luce);
    tre.camera = new THREE.PerspectiveCamera(30, 2, 1, 4000);
    tre.mesh = new THREE.Mesh(new THREE.BufferGeometry(),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.02 }));
    tre.mesh.visible = false;
    tre.mesh.castShadow = tre.mesh.receiveShadow = true;
    tre.palco.add(tre.mesh);
    const c = new OrbitControls(tre.camera, r.domElement);
    c.enablePan = false;
    c.enableDamping = true;
    c.dampingFactor = 0.1;
    c.minPolarAngle = 0;
    c.maxPolarAngle = Math.PI;
    c.addEventListener('start', () => { us.regia = false; tre.mano = true; disegna(); });
    c.addEventListener('change', disegna);
    tre.controlli = c;
    vista.box.appendChild(r.domElement);
    if (typeof ResizeObserver === 'function') new ResizeObserver(misura).observe(vista.box);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) disegna(); });
    return true;
  } catch (e) {
    tre.rotto = true;
    return false;
  }
}

/* ---------- Smonta e rimonta ----------
   Con quota = 0 si vede la forma montata di sempre; con quota > 0 il pezzo con il nominativo resta quello della
   forma principale (setDrawRange) e gli altri sono pezzi separati, ognuno spostato di quota × via. */
const sm = { quota: 0, meta: 0, gruppo: null, voci: [], passo: 0,
  box: document.querySelector('[data-s3d="smonta-box"]'), cursore: document.querySelector('[data-s3d="smonta-cursore"]'),
  tasto: document.querySelector('[data-s3d="smonta"]'), nota: document.querySelector('[data-s3d="smonta-nota"]') };
const verso = v => {                                // una direzione del modello, girata come la vista
  const a = [...v], z = [0, 0, 0];
  orienta(a); orienta(z);
  return new THREE.Vector3(a[0] - z[0], a[1] - z[1], a[2] - z[2]);
};
async function preparaSmonta() {
  if (sm.gruppo) return;
  const pp = await pezziSmonta();
  if (sm.gruppo) return;
  const g = new THREE.Group(), base = new THREE.Color((O.anteprima && O.anteprima.base) || '#1d4f9a');
  const scritte = new THREE.Color((O.anteprima && O.anteprima.rilievo) || '#f07d00');
  sm.voci = pp.map((orig, k) => {
    const pos = orig.slice(), col = new Float32Array(pos.length);
    const tinta = base.clone().offsetHSL(0, -0.08, 0.07 + 0.07 * (k % 3));     // toni diversi: si distinguono i pezzi
    for (let t = 0; t < pos.length; t += 9) {
      const zm = Math.max(pos[t + 2], pos[t + 5], pos[t + 8]), zn = Math.min(pos[t + 2], pos[t + 5], pos[t + 8]);
      const inc = INSIEME && typeof INSIEME.incisioni_z === 'number' && Math.abs(zm - INSIEME.incisioni_z) < 0.05 && zm - zn < 1e-3;
      for (let q = 0; q < 9; q += 3) (inc ? scritte : tinta).toArray(col, t + q);
    }
    orienta(pos);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    geo.computeBoundingBox();
    const m = new THREE.Mesh(geo, tre.mesh.material);
    m.castShadow = m.receiveShadow = true;
    m.matrixAutoUpdate = true;
    g.add(m);
    return { m, via: verso(SMONTA.pezzi[k].via) };
  });
  g.visible = false;
  sm.gruppo = g;
  tre.palco.add(g);
}
/* I pezzi partono uno dopo l'altro: ognuno ha il suo tratto di corsa dentro la quota generale. */
const RITARDO = 0.14;
function quotaPezzo(k, t) {
  const n = sm.voci.length, tot = 1 + RITARDO * n, x = Math.min(1, Math.max(0, t * tot - RITARDO * k));
  return x * x * (3 - 2 * x);
}
/* Mette i pezzi alla quota chiesta (0 = montato, 1 = smontato). «tappe» = movimenti di una scena, al posto di «via». */
function posaPezzi(t, tappe, tempo) {
  const c = tre.centro, aperto = t > 0 || !!tappe;
  sm.gruppo.visible = aperto;
  tre.mesh.geometry.setDrawRange(0, aperto ? tre.suo / 3 : Infinity);
  tre.mesh.position.copy(verso(SMONTA.suo)).multiplyScalar(quotaPezzo(sm.voci.length, t));
  const orig = [0, 0, 0];
  orienta(orig);
  const perno = new THREE.Vector3(...orig), asse = verso([0, 0, 1]).normalize(), f = SMONTA.filetto;
  sm.voci.forEach(({ m, via }, k) => {
    const mossa = tappe && tappe[k] ? quando(tappe[k], tempo) : null;
    const d = mossa ? new THREE.Vector3(mossa[0], mossa[1], mossa[2]) : via.clone().multiplyScalar(quotaPezzo(k, t));
    m.quaternion.identity();
    if (f) m.quaternion.setFromAxisAngle(asse, Math.min(d.length(), f.alto) / f.passo * 2 * Math.PI);   // il tappo si svita
    // la rotazione è attorno all'asse del pezzo, non all'origine della vista
    m.position.copy(perno).applyQuaternion(m.quaternion).negate().add(perno).add(d).sub(c);
  });
}
/* Smontando si allarga l'inquadratura quanto serve. */
function applicaSmonta() {
  if (!sm.gruppo || !tre.centro) return;
  const t = sm.quota, su = verso(SMONTA.suo), c = tre.centro;
  posaPezzi(t);
  tre.mesh.geometry.computeBoundingBox();
  const prima = tre.mesh.geometry.boundingBox, b = prima.clone();
  sm.voci.forEach(({ m, via }) => b.union(m.geometry.boundingBox.clone().translate(via.clone().sub(c))));
  b.union(prima.clone().translate(su));
  const lato = v => Math.max(v.x, v.y * 1.6, v.z);
  const k = Math.max(1, lato(b.getSize(new THREE.Vector3())) / lato(prima.getSize(new THREE.Vector3())));
  const nuova = 1 + (k - 1) * t, centro = b.getCenter(new THREE.Vector3()).multiplyScalar(t);
  const ct = tre.controlli, off = tre.camera.position.clone().sub(ct.target).multiplyScalar(nuova / (sm.zoom || 1));
  sm.zoom = nuova;
  ct.maxDistance = tre.distanza * 2.5 * nuova;
  ct.target.copy(centro);
  tre.camera.position.copy(centro).add(off);
  ct.update();
  illumina(tre.distanza * 0.3 * nuova, centro);
  disegna();
}
function scriviSmonta() {
  const aperto = sm.meta > 0.5;
  sm.cursore.value = Math.round(sm.quota * 100);
  sm.cursore.setAttribute('aria-valuetext', sm.quota === 0 ? 'montato' : sm.quota === 1 ? 'smontato' : `aperto al ${Math.round(sm.quota * 100)} per cento`);
  sm.tasto.textContent = aperto ? 'Rimonta' : 'Smonta';
}
async function vaiSmonta(meta, subito, zitto) {
  if (us.scena) { fineUso(); posiziona(1); }
  if (misure.gruppo) togliMisure();
  sm.meta = meta;
  cancelAnimationFrame(sm.passo);
  try { await preparaSmonta(); } catch (e) {
    sm.meta = 0; scriviSmonta();
    sm.nota.textContent = 'I pezzi separati non si sono caricati. Riprova fra poco.';
    return;
  }
  if (meta !== sm.meta) return;
  if (sm.quota === 0 && meta) inclina();
  if (subito || pocoMoto()) {
    sm.quota = meta; applicaSmonta(); scriviSmonta();
  } else {
    const da = sm.quota, t0 = performance.now(), durata = 900 + 260 * sm.voci.length;
    const avanti = ora => {
      const x = pocoMoto() ? 1 : Math.min(1, (ora - t0) / durata), y = x;
      sm.quota = da + (meta - da) * y;
      applicaSmonta(); scriviSmonta();
      if (x < 1) sm.passo = requestAnimationFrame(avanti);
    };
    sm.passo = requestAnimationFrame(avanti);
  }
  if (zitto !== true) sm.nota.textContent = meta ? SMONTA.frase : 'Ora i pezzi sono di nuovo montati.';
}
/* Di fronte i pezzi si coprono: la vista si mette di tre quarti prima di aprirsi. */
function inclina() {
  const c = tre.controlli, d = tre.camera.position.distanceTo(c.target);
  if (tre.camera.position.clone().sub(c.target).normalize().z < 0.97) return;     // l'ha già girata chi guarda
  tre.camera.position.set(0.1, -0.62, 0.78).normalize().multiplyScalar(d * 0.82).add(c.target);
}
if (SMONTA && sm.box) {
  sm.tasto.addEventListener('click', () => vaiSmonta(sm.meta > 0.5 ? 0 : 1));
  sm.cursore.addEventListener('input', () => vaiSmonta(sm.cursore.value / 100, true));
}

/* ---------- Guarda come si usa ----------
   L'oggetto vero e ciò a cui si aggancia (scene in uso3d-scene.js). A fine scena si può girare la vista; il
   pulsante riporta all'oggetto da solo. Con le animazioni ridotte si vede subito la fine. */
const USO = SCENE[O.id] || null;
const us = { scena: null, passo: 0, t: 0, box: document.querySelector('[data-s3d="uso-box"]'),
  tasto: document.querySelector('[data-s3d="uso"]'), nota: document.querySelector('[data-s3d="uso-nota"]') };
const pocoMoto = () => matchMedia('(prefers-reduced-motion: reduce)').matches || /a11y-pause-anim/.test(document.documentElement.className);
const inPiedi = () => (USO.piedi ? new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2) : new THREE.Quaternion());
function mettiUso(t) {
  us.t = t;
  const m = us.scena.applica(t), c = tre.centro;
  if (USO.smonta || USO.pezzi) {
    const q = USO.smonta ? quando(USO.smonta, t)[0] : 0;
    posaPezzi(q, USO.pezzi, t);
    if (USO.oggetto) { const d = new THREE.Vector3(m[0], m[1], m[2]); tre.mesh.position.add(d); if (!USO.pezzi) sm.voci.forEach(v => v.m.position.add(d)); }
  } else {
    // giro dell'oggetto attorno a un punto (l'apribottiglia che fa leva)
    const p = new THREE.Vector3(...(USO.perno || [0, 0, 0])).sub(c), r = Math.PI / 180;
    tre.mesh.rotation.set(m[3] * r, m[4] * r, m[5] * r);
    tre.mesh.position.copy(p).applyEuler(tre.mesh.rotation).negate().add(p).add(new THREE.Vector3(m[0], m[1], m[2]));
  }
  us.scena.gruppo.position.copy(c).negate();
  if (us.regia) inquadraUso(t);
  const f = pocoMoto() ? USO.frasi.map(x => x[1]).join(' ') : frase(USO, t);
  if (us.nota.textContent !== f) us.nota.textContent = f;
  disegna();
}
/* La telecamera gira piano intorno alla scena e si avvicina; se chi guarda la tocca, da lì in poi decide chi guarda. */
function inquadraUso(t) {
  const c = tre.controlli, q = inPiedi();
  const d = USO.largo * 0.5 / Math.tan(THREE.MathUtils.degToRad(15)) / Math.max(1, Math.min(1.6, tre.camera.aspect)) * (1.12 - 0.12 * t);
  c.target.set(...USO.mira).sub(tre.centro).applyQuaternion(q);
  const da = new THREE.Vector3(...USO.da).normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), (0.42 - 0.62 * t) * (USO.verso || 1));
  tre.camera.position.copy(da).multiplyScalar(d).add(c.target);
  c.minDistance = d * 0.3;
  c.maxDistance = Math.max(tre.distanza, d) * 2.5;
  c.update();
}
function fineUso() {
  if (!us.scena) return;
  cancelAnimationFrame(us.passo);
  tre.palco.remove(us.scena.gruppo);
  tre.palco.quaternion.identity();
  us.scena.libera();
  us.scena = null;
  tre.mesh.position.set(0, 0, 0);
  tre.mesh.rotation.set(0, 0, 0);
  if (sm.gruppo) { sm.quota = sm.meta = 0; sm.zoom = 1; posaPezzi(0); scriviSmonta(); }
  tre.controlli.minDistance = tre.distanza * 0.4;
  tre.controlli.maxDistance = tre.distanza * 2.5;
  tre.controlli.target.set(0, 0, 0);
  us.tasto.textContent = 'Guarda come si usa';
  us.nota.textContent = '';
}
async function iniziaUso() {
  if (us.attesa) return;
  if (USO.smonta || USO.pezzi) {
    us.attesa = true;
    try { await preparaSmonta(); } catch (e) { us.nota.textContent = 'La scena non si è caricata. Riprova fra poco.'; return; } finally { us.attesa = false; }
    cancelAnimationFrame(sm.passo);
    sm.quota = sm.meta = 0; sm.zoom = 1; sm.nota.textContent = ''; scriviSmonta();
  }
  if (misure.gruppo) togliMisure();
  us.scena = creaScena(THREE, USO);
  tre.palco.add(us.scena.gruppo);
  tre.palco.quaternion.copy(inPiedi());
  tre.camera.up.set(0, 1, 0);
  us.regia = true;
  us.tasto.textContent = 'Torna all\'oggetto';
  inquadraUso(0);
  illumina(USO.largo * 0.55, tre.controlli.target);
  if (pocoMoto()) { mettiUso(1); return; }
  const t0 = performance.now();
  const avanti = ora => {
    if (!us.scena) return;
    const t = pocoMoto() ? 1 : Math.max(0, Math.min(1, (ora - t0) / (USO.durata || 7000)));   // se si ferma il movimento, si va alla fine
    mettiUso(t);
    if (t < 1) us.passo = requestAnimationFrame(avanti);
  };
  mettiUso(0);
  us.passo = requestAnimationFrame(avanti);
}
if (USO && us.box) us.tasto.addEventListener('click', () => {
  if (us.scena) { fineUso(); posiziona(1); } else iniziaUso();
});

/* ---------- Misure ----------
   Quote di ingombro lette dal modello che si sta guardando, montato se ha più pezzi: larghezza, altezza e spessore. */
const misure = { gruppo: null, tasto: document.querySelector('[data-s3d="misure"]') };
function mettiMisure() {
  const g = tre.mesh.geometry;
  g.computeBoundingBox();
  const gr = creaMisure(THREE, g.boundingBox, tre.distanza, '"Titillium Web", Arial, sans-serif', '#003366');
  misure.gruppo = gr;
  tre.palco.add(gr);
  misure.tasto.setAttribute('aria-pressed', 'true');
  misure.tasto.classList.add('active');
  const n = document.querySelector('[data-s3d="colori-nota"]');
  if (n) n.textContent = `Ingombro letto dal modello, scritte comprese: ${gr.userData.testo}. Le altre misure sono nella scheda tecnica.`;
  posiziona(1);
  const d = tre.distanza * 1.18;
  tre.camera.position.set(0.32, -0.2, 0.93).normalize().multiplyScalar(d);
  tre.controlli.update();
  disegna();
}
function togliMisure() {
  if (!misure.gruppo) return;
  misure.gruppo.userData.libera();
  tre.palco.remove(misure.gruppo);
  misure.gruppo = null;
  misure.tasto.setAttribute('aria-pressed', 'false');
  misure.tasto.classList.remove('active');
  const n = document.querySelector('[data-s3d="colori-nota"]');
  if (n) n.textContent = '';
  disegna();
}
if (misure.tasto) misure.tasto.addEventListener('click', () => {
  if (!tre.mesh || !tre.mesh.visible || tre.rotto) return;
  if (misure.gruppo) { togliMisure(); return; }
  if (us.scena) fineUso();
  if (sm.gruppo && sm.quota) { cancelAnimationFrame(sm.passo); sm.quota = sm.meta = 0; applicaSmonta(); scriviSmonta(); sm.nota.textContent = ''; }
  mettiMisure();
});

/* ---------- Entrata ----------
   La prima volta l'oggetto si presenta da sé, una volta sola: se ha più pezzi si monta, altrimenti fa mezzo giro.
   Dura meno di cinque secondi, si ferma se si tocca la vista e non parte con le animazioni in pausa. */
let entrato = false;
async function entrata() {
  if (entrato) return;
  entrato = true;
  if (pocoMoto()) return;
  if (SMONTA) {
    try { await preparaSmonta(); } catch (e) { return; }
    if (us.scena || misure.gruppo || sm.meta) return;
    sm.quota = 1; inclina(); applicaSmonta(); scriviSmonta();
    vaiSmonta(0, false, true);
    return;
  }
  const c = tre.controlli, d = tre.camera.position.length(), verso0 = tre.camera.position.z < 0 ? -1 : 1, t0 = performance.now();
  const avanti = ora => {
    if (tre.mano || us.scena || misure.gruppo || !tre.mesh.visible) return;
    const x = pocoMoto() ? 1 : Math.min(1, (ora - t0) / 1900), y = 1 - Math.pow(1 - x, 3), a = (1 - y) * 2.1;
    tre.camera.position.set(Math.sin(a) * d * verso0, (1 - y) * d * 0.35, Math.cos(a) * d * verso0);
    c.update();
    disegna();
    if (x < 1) requestAnimationFrame(avanti);
  };
  requestAnimationFrame(avanti);
}

/* Mostra una forma già pronta (posizione di stampa): il file STL scaricato o quello con nome e cognome.
   p2 = secondo pezzo già nella posizione di montaggio, se l'oggetto ne ha uno. */
function mostra(pos, chi, p2) {
  const suo = pos.length;
  if (p2) {
    const tutto = new Float32Array(suo + p2.length);
    tutto.set(pos);
    tutto.set(p2, suo);
    pos = tutto;
  }
  orienta(pos);
  const geo = geometria(pos, suo);
  if (tre.mesh.geometry) tre.mesh.geometry.dispose();
  tre.mesh.geometry = geo;
  tre.mesh.visible = true;
  tre.geoUrl = chi;
  const c = tre.controlli;
  c.minDistance = tre.distanza * 0.4;
  c.maxDistance = tre.distanza * 2.5;
  sm.zoom = 1;
  misura();
  posiziona(O.anteprima && O.anteprima.incise ? -1 : 1);   // la cover si mostra dal retro, dove sono le scritte
  vista.img.classList.add('visually-hidden');          // resta per i lettori di schermo
  vista.carica.hidden = true;
  vista.comandi.hidden = false;
  vista.box.classList.add('s3d-pronto');
  if (misure.gruppo) togliMisure();
  illumina(tre.distanza * 0.3, new THREE.Vector3());
  if (USO && us.box) { us.box.hidden = false; if (us.scena) mettiUso(us.t); }
  if (SMONTA && sm.box && p2) { sm.box.hidden = false; if (sm.quota) applicaSmonta(); }
  disegna();
  entrata();
}

async function carica() {
  const mia = ++tre.richiesta;
  const url = tre.url;
  vista.carica.hidden = false;
  vista.carica.textContent = 'Sto preparando la vista in 3D…';
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(r.status);
    const pos = leggiStl(await r.arrayBuffer());
    const p2 = await compagno();
    if (mia !== tre.richiesta) return;
    mostra(pos, url, p2);
  } catch (e) {
    if (mia !== tre.richiesta) return;
    soloImmagine('La vista in 3D non si è caricata: guarda l\'immagine.');
  }
}

function avvia() {
  if (tre.avviato) return;
  tre.avviato = true;
  if (!motore()) { soloImmagine('Il tuo browser non mostra la vista in 3D: guarda l\'immagine.'); return; }
  carica();
}

{
  vista.comandi.addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (!b || tre.rotto || !tre.mesh || !tre.mesh.visible) return;
    if (b.dataset.ruota || b.dataset.vista) { us.regia = false; tre.mano = true; }   // da qui l'inquadratura la decide chi guarda
    if (b.dataset.ruota) ruota(b.dataset.ruota);
    if (b.dataset.vista) posiziona(b.dataset.vista === 'retro' ? -1 : 1);
    // «Un colore solo»: fa vedere l'oggetto come esce da una stampante a un colore, senza le scritte evidenziate.
    // La vista parte sempre con le scritte colorate: questo è un confronto, e il pulsante dice in che stato è.
    if (b.dataset.colori !== undefined) {
      const solo = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', solo ? 'true' : 'false');
      b.classList.toggle('active', solo);      // stato visibile con la classe di Bootstrap, senza regole nuove nel foglio di stile
      const m = tre.mesh.material;
      m.vertexColors = !solo;
      m.color.set(solo ? ((O.anteprima && O.anteprima.base) || '#1d4f9a') : '#ffffff');
      m.needsUpdate = true;
      const nota = document.querySelector('[data-s3d="colori-nota"]');
      if (nota) nota.textContent = solo
        ? 'Ora vedi l\'oggetto in un colore solo, come esce da una stampante a un colore: le scritte si leggono per il rilievo.'
        : 'Ora le scritte sono di nuovo evidenziate.';
      disegna();
    }
  });
  // La vista in 3D parte quando entra nello schermo, o al primo tocco
  vista.box.addEventListener('pointerdown', avvia, { once: true });
  if (typeof IntersectionObserver === 'function') {
    const oss = new IntersectionObserver(voci => {
      if (voci.some(v => v.isIntersecting)) { oss.disconnect(); avvia(); }
    }, { rootMargin: '100px' });
    oss.observe(vista.box);
  } else avvia();
}


tre.nuovoFile(window.pcgzS3dFile || '');
document.addEventListener('s3d:file', ev => tre.nuovoFile(ev.detail));
// Forma con nome e cognome, preparata da stampa3d-nome.js: si mostra senza scaricare nulla
document.addEventListener('s3d:geometria', async ev => {
  const pos = ev.detail && ev.detail.pos;
  if (!pos) return;
  if (!tre.avviato) avvia();
  const mia = ++tre.richiesta;           // un caricamento in corso non la sovrascrive
  if (tre.rotto || !tre.mesh) return;    // senza vista 3D resta l'immagine: il file si scarica lo stesso
  const p2 = await compagno();
  if (mia !== tre.richiesta || tre.rotto) return;     // nel frattempo è arrivata un'altra forma, o la vista si è fermata
  mostra(pos, 'nome', p2);
  if (ev.detail.lato === 'retro') posiziona(-1);
});
