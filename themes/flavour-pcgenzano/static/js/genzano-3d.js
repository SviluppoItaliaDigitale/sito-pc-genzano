/*
 * Genzano in 3D — scena del rilievo con le aree di emergenza (/cartografia/genzano-in-3d/).
 * Dati: griglia di static/dati-3d/genzano-rilievo.json (scripts/genera-genzano-3d.py) e
 * aree con quota nel blocco JSON #g3d-dati scritto dallo shortcode genzano-3d.
 * Richiede WebGL e moduli ES (three.js r160 vendorizzato): dove non partono, lo shortcode
 * mostra la versione testuale. Nessun movimento automatico: la vista cambia solo su
 * comando di chi guarda, quindi non serve altro per «Pausa animazioni» e movimento ridotto.
 */
import * as THREE from '../vendor/three/three.module.min.js';
import { OrbitControls } from '../vendor/three/OrbitControls.js';

window.__g3dAvviato = true;

const COLORI = { AA: 0x0d6efd, AS: 0xea580c, AR: 0x198754 };
const LAGO = new THREE.Color(0x3b7fc4);
// Scala dei colori del terreno per quota relativa (0 = più basso, 1 = più alto).
const TAPPE = [
  [0.0, new THREE.Color(0x8fb06a)],
  [0.35, new THREE.Color(0xc9c08a)],
  [0.7, new THREE.Color(0xa88462)],
  [1.0, new THREE.Color(0xece6da)],
];

function nonParte(motivo) {
  if (motivo) console.warn('Genzano in 3D:', motivo);
  window.__g3dAvviato = false;
  if (typeof window.__g3dNonParte === 'function') window.__g3dNonParte();
}

function coloreQuota(t) {
  for (let i = 1; i < TAPPE.length; i++) {
    if (t <= TAPPE[i][0]) {
      const a = TAPPE[i - 1], b = TAPPE[i];
      return a[1].clone().lerp(b[1], (t - a[0]) / (b[0] - a[0]));
    }
  }
  return TAPPE[TAPPE.length - 1][1].clone();
}

async function avvia() {
  const stage = document.getElementById('g3d-stage');
  const datiEl = document.getElementById('g3d-dati');
  if (!stage || !datiEl) return;
  const dati = JSON.parse(datiEl.textContent);

  const prova = document.createElement('canvas');
  if (!(prova.getContext('webgl2') || prova.getContext('webgl'))) {
    nonParte('WebGL non disponibile');
    return;
  }

  // Una richiesta appesa (rete mobile instabile) non deve lasciare il caricamento
  // senza fine: dopo 20 secondi si rinuncia e si porta alla versione testuale.
  let g;
  const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
  const limite = ctrl ? setTimeout(() => ctrl.abort(), 20000) : null;
  try {
    const r = await fetch(dati.griglia, ctrl ? { signal: ctrl.signal } : undefined);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    g = await r.json();
  } catch (e) {
    nonParte('griglia non letta: ' + (e.name === 'AbortError' ? 'tempo scaduto' : e.message));
    return;
  } finally {
    if (limite) clearTimeout(limite);
  }

  const { ovest, sud, est, nord } = g.riquadro;
  const nx = g.nx, ny = g.ny;
  const latMedia = (nord + sud) / 2;
  const W = (est - ovest) * 111.32 * Math.cos(latMedia * Math.PI / 180); // km
  const H = (nord - sud) * 111.32;                                          // km
  let qMin = Infinity, qMax = -Infinity;
  for (const q of g.quote) { if (q < qMin) qMin = q; if (q > qMax) qMax = q; }

  let esagerazione = 2;
  const y = (q) => (q - qMin) / 1000 * esagerazione;

  function quotaGriglia(lon, lat) {
    const fx = Math.min(Math.max((lon - ovest) / (est - ovest) * nx - 0.5, 0), nx - 1);
    const fy = Math.min(Math.max((nord - lat) / (nord - sud) * ny - 0.5, 0), ny - 1);
    const x0 = Math.floor(fx), y0 = Math.floor(fy);
    const x1 = Math.min(x0 + 1, nx - 1), y1 = Math.min(y0 + 1, ny - 1);
    const tx = fx - x0, ty = fy - y0;
    const q = (i, j) => g.quote[j * nx + i];
    return (q(x0, y0) * (1 - tx) + q(x1, y0) * tx) * (1 - ty) + (q(x0, y1) * (1 - tx) + q(x1, y1) * tx) * ty;
  }
  const xz = (lon, lat) => [
    (lon - ovest) / (est - ovest) * W - W / 2,
    (nord - lat) / (nord - sud) * H - H / 2,
  ];

  // Scena
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.domElement.setAttribute('aria-hidden', 'true');
  const scena = new THREE.Scene();
  scena.background = new THREE.Color(0xeef3f8);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 100);
  scena.add(new THREE.HemisphereLight(0xffffff, 0x667788, 1.1));
  const sole = new THREE.DirectionalLight(0xffffff, 1.6);
  sole.position.set(-6, 10, 4);
  scena.add(sole);

  // Terreno: un vertice per cella, righe da nord (z negativo) a sud.
  const geo = new THREE.PlaneGeometry(W, H, nx - 1, ny - 1);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colori = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const c = g.lago[i] ? LAGO : coloreQuota((g.quote[i] - qMin) / (qMax - qMin));
    colori[i * 3] = c.r; colori[i * 3 + 1] = c.g; colori[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colori, 3));
  const terreno = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }));
  scena.add(terreno);

  // Aree di emergenza: cilindro (AA), cubo (AS), cono (AR).
  const forme = {
    AA: () => new THREE.CylinderGeometry(0.09, 0.09, 0.34, 20),
    AS: () => new THREE.BoxGeometry(0.17, 0.3, 0.17),
    AR: () => new THREE.ConeGeometry(0.12, 0.36, 20),
  };
  const segni = dati.aree.map((a) => {
    const m = new THREE.Mesh(forme[a.tipo](), new THREE.MeshLambertMaterial({ color: COLORI[a.tipo] }));
    const [px, pz] = xz(a.lon, a.lat);
    m.userData = { area: a, x: px, z: pz };
    scena.add(m);
    return m;
  });

  function applicaRilievo() {
    for (let i = 0; i < pos.count; i++) pos.setY(i, y(g.quote[i]));
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    for (const m of segni) {
      const d = m.userData;
      m.position.set(d.x, y(quotaGriglia(d.area.lon, d.area.lat)) + 0.17, d.z);
    }
  }
  applicaRilievo();

  // Vista iniziale: da sud, un po' dall'alto.
  const controlli = new OrbitControls(camera, renderer.domElement);
  controlli.enableDamping = false;
  controlli.minDistance = 1.2;
  controlli.maxDistance = 30;
  controlli.maxPolarAngle = Math.PI * 0.47;
  const iniziale = { target: new THREE.Vector3(0, 0.2, 0), pos: new THREE.Vector3(0, 8.5, 11) };
  function ripristina() {
    controlli.target.copy(iniziale.target);
    camera.position.copy(iniziale.pos);
    controlli.update();
  }

  stage.appendChild(renderer.domElement);
  const caricamento = document.getElementById('g3d-loading');
  if (caricamento) caricamento.remove();

  function disegna() { renderer.render(scena, camera); }
  function adatta() {
    const w = stage.clientWidth, h = stage.clientHeight || Math.round(w * 0.62);
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    disegna();
  }
  controlli.addEventListener('change', disegna);
  window.addEventListener('resize', adatta);
  ripristina();
  adatta();

  // Comandi a pulsanti, per chi non usa il trascinamento.
  const info = document.getElementById('g3d-info');
  const scelta = document.getElementById('g3d-area');
  function ruota(dAz, dPol) {
    const off = camera.position.clone().sub(controlli.target);
    const s = new THREE.Spherical().setFromVector3(off);
    s.theta += dAz;
    s.phi = Math.min(Math.max(s.phi + dPol, 0.15), controlli.maxPolarAngle);
    off.setFromSpherical(s);
    camera.position.copy(controlli.target).add(off);
    controlli.update();
  }
  function distanza(f) {
    const off = camera.position.clone().sub(controlli.target);
    const d = Math.min(Math.max(off.length() * f, controlli.minDistance), controlli.maxDistance);
    camera.position.copy(controlli.target).add(off.setLength(d));
    controlli.update();
  }
  function descrivi(a) {
    return a.id + ' · ' + a.nome + ' (' + dati.tipi[a.tipo].toLowerCase() + '), ' + a.indirizzo +
      '. Quota indicativa ' + a.quota + ' metri.';
  }
  function vaiA(id) {
    const m = segni.find((s) => s.userData.area.id === id);
    if (!m) {
      ripristina();
      info.textContent = 'Vista di tutto il territorio.';
      return;
    }
    controlli.target.copy(m.position);
    camera.position.copy(m.position).add(new THREE.Vector3(0, 1.6, 2.2));
    controlli.update();
    info.textContent = descrivi(m.userData.area);
  }
  const azioni = {
    sinistra: () => ruota(-Math.PI / 12, 0),
    destra: () => ruota(Math.PI / 12, 0),
    su: () => ruota(0, -0.12),
    giu: () => ruota(0, 0.12),
    vicino: () => distanza(0.8),
    lontano: () => distanza(1.25),
    ripristina: () => { scelta.value = ''; ripristina(); info.textContent = 'Vista iniziale, da sud.'; },
  };
  document.querySelectorAll('#g3d-comandi [data-azione]').forEach((b) => {
    b.addEventListener('click', () => azioni[b.dataset.azione]());
  });
  scelta.addEventListener('change', () => vaiA(scelta.value));
  const rilievo = document.getElementById('g3d-rilievo');
  rilievo.addEventListener('click', () => {
    const acceso = rilievo.getAttribute('aria-pressed') === 'true';
    rilievo.setAttribute('aria-pressed', acceso ? 'false' : 'true');
    esagerazione = acceso ? 1 : 2;
    applicaRilievo();
    if (scelta.value) vaiA(scelta.value);
    else disegna();
    info.textContent = acceso
      ? 'Rilievo alla scala vera: altezze e distanze nella stessa proporzione.'
      : 'Rilievo accentuato: le altezze sono raddoppiate per leggere meglio colline e conca del lago.';
  });

  // Tocco o clic su un segno: dice di quale area si tratta.
  const raggio = new THREE.Raycaster();
  const punto = new THREE.Vector2();
  let partenza = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { partenza = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!partenza || Math.hypot(e.clientX - partenza[0], e.clientY - partenza[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    punto.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raggio.setFromCamera(punto, camera);
    const colpo = raggio.intersectObjects(segni)[0];
    if (colpo) {
      scelta.value = colpo.object.userData.area.id;
      info.textContent = descrivi(colpo.object.userData.area);
    }
  });

  document.getElementById('g3d-comandi').hidden = false;
  info.textContent = 'Vista iniziale, da sud. Il rilievo è accentuato: le altezze sono raddoppiate.';
}

avvia().catch((e) => nonParte(e && e.message));
