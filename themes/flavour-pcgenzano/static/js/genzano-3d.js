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
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  const scena = new THREE.Scene();
  // Foschia leggera in lontananza, dello stesso colore dell'orizzonte del cielo (CSS).
  scena.fog = new THREE.Fog(0xdde8f2, 16, 40);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 100);
  scena.add(new THREE.HemisphereLight(0xf4f8ff, 0x5a5040, 0.95));
  // Luce da nord-ovest, come nelle carte in rilievo: i versanti a sud-est restano in ombra.
  const sole = new THREE.DirectionalLight(0xfff6e8, 1.9);
  sole.position.set(-7, 9, -6);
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

  // Blocco: pareti laterali e fondo, così il rilievo sembra un plastico appoggiato sul tavolo.
  const BASE = -0.28;
  const bordo = [];
  for (let i = 0; i < nx; i++) bordo.push(i);                              // nord, da ovest a est
  for (let j = 1; j < ny; j++) bordo.push(j * nx + nx - 1);                // est, da nord a sud
  for (let i = nx - 2; i >= 0; i--) bordo.push((ny - 1) * nx + i);         // sud, da est a ovest
  for (let j = ny - 2; j >= 1; j--) bordo.push(j * nx);                    // ovest, da sud a nord
  bordo.push(0);
  const pareti = new THREE.BufferGeometry();
  const pp = new Float32Array(bordo.length * 2 * 3);
  const idx = [];
  for (let k = 0; k < bordo.length - 1; k++) {
    const a = k * 2, b = (k + 1) * 2;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  pareti.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  pareti.setIndex(idx);
  const materialeParete = new THREE.MeshLambertMaterial({ color: 0x8a7258, side: THREE.DoubleSide });
  scena.add(new THREE.Mesh(pareti, materialeParete));
  const fondo = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshLambertMaterial({ color: 0x6b5843, side: THREE.DoubleSide }));
  fondo.rotation.x = -Math.PI / 2;
  fondo.position.y = BASE;
  scena.add(fondo);
  function aggiornaPareti() {
    for (let k = 0; k < bordo.length; k++) {
      const v = bordo[k];
      const x = pos.getX(v), z = pos.getZ(v);
      pp.set([x, pos.getY(v), z], k * 6);
      pp.set([x, BASE, z], k * 6 + 3);
    }
    pareti.attributes.position.needsUpdate = true;
    pareti.computeVertexNormals();
    pareti.computeBoundingSphere();
  }

  // Scritte sul modello: cartelli che guardano sempre chi osserva.
  function cartello(testo, opz) {
    const o = Object.assign({ altezza: 0.028, sfondo: 'rgba(255,255,255,0.92)', colore: '#1a1a1a', bordo: '#5c6f82', peso: 600 }, opz);
    const px = 64, pad = 18;
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    const font = o.peso + ' ' + px + 'px "Titillium Web", system-ui, sans-serif';
    ctx.font = font;
    const w = Math.ceil(ctx.measureText(testo).width) + pad * 2;
    const h = px + pad * 1.4;
    c.width = w; c.height = h;
    ctx.font = font;
    ctx.fillStyle = o.sfondo;
    ctx.strokeStyle = o.bordo;
    ctx.lineWidth = 4;
    const r = 14;
    ctx.beginPath();
    ctx.moveTo(r, 2); ctx.lineTo(w - r, 2); ctx.quadraticCurveTo(w - 2, 2, w - 2, r);
    ctx.lineTo(w - 2, h - r); ctx.quadraticCurveTo(w - 2, h - 2, w - r, h - 2);
    ctx.lineTo(r, h - 2); ctx.quadraticCurveTo(2, h - 2, 2, h - r);
    ctx.lineTo(2, r); ctx.quadraticCurveTo(2, 2, r, 2);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = o.colore;
    ctx.textBaseline = 'middle';
    ctx.fillText(testo, pad, h / 2 + 2);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    // Dimensione fissa sullo schermo: i nomi restano leggibili da vicino e da lontano.
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, fog: false, sizeAttenuation: false }));
    sp.scale.set(o.altezza * w / h, o.altezza, 1);
    sp.center.set(0.5, 0);
    sp.renderOrder = 10;
    return sp;
  }

  // Aree di emergenza: spillo con la testa a forma del tipo (cilindro AA, cubo AS, cono AR)
  // e il codice scritto sopra. Il gruppo parte dal suolo; la testa sta in cima all'asta.
  const ASTA = 0.32;
  const forme = {
    AA: () => new THREE.CylinderGeometry(0.075, 0.075, 0.13, 24),
    AS: () => new THREE.BoxGeometry(0.13, 0.13, 0.13),
    AR: () => new THREE.ConeGeometry(0.09, 0.17, 24),
  };
  const materialeAsta = new THREE.MeshLambertMaterial({ color: 0x33414f });
  const segni = dati.aree.map((a) => {
    const gruppo = new THREE.Group();
    const asta = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, ASTA, 8), materialeAsta);
    asta.position.y = ASTA / 2;
    const testa = new THREE.Mesh(forme[a.tipo](), new THREE.MeshLambertMaterial({ color: COLORI[a.tipo] }));
    testa.position.y = ASTA + 0.07;
    const base = new THREE.Mesh(new THREE.CircleGeometry(0.05, 20), new THREE.MeshBasicMaterial({ color: COLORI[a.tipo], transparent: true, opacity: 0.55 }));
    base.rotation.x = -Math.PI / 2;
    base.position.y = 0.005;
    const etichetta = cartello(a.id, { altezza: 0.022, colore: '#ffffff', sfondo: '#' + COLORI[a.tipo].toString(16).padStart(6, '0'), bordo: '#ffffff', peso: 700 });
    etichetta.position.y = ASTA + 0.2;
    gruppo.add(asta, testa, base, etichetta);
    const [px, pz] = xz(a.lon, a.lat);
    gruppo.userData = { area: a, x: px, z: pz, testa, etichetta };
    testa.userData.segno = gruppo;
    asta.userData.segno = gruppo;
    scena.add(gruppo);
    return gruppo;
  });
  const teste = segni.map((m) => m.userData.testa).concat(segni.map((m) => m.children[0]));

  // Nomi dei luoghi (data/genzano_3d_luoghi.yaml, coordinate OpenStreetMap).
  const luoghi = (dati.luoghi || [])
    .filter((l) => l.lon > ovest && l.lon < est && l.lat > sud && l.lat < nord)
    .map((l) => {
      const sp = cartello(l.nome, l.rilievo
        ? { altezza: 0.036, peso: 700, colore: '#003366', bordo: '#003366' }
        : { altezza: 0.028 });
      // Allineamento facoltativo, per non sovrapporre due nomi vicini (es. Genzano e il lago).
      if (l.allinea === 'sinistra') sp.center.set(1, 0);
      if (l.allinea === 'destra') sp.center.set(0, 0);
      const [px, pz] = xz(l.lon, l.lat);
      sp.userData = { luogo: l, x: px, z: pz };
      scena.add(sp);
      return sp;
    });

  // Rosa dei venti essenziale: freccia verso nord appoggiata sul bordo settentrionale.
  const nordFreccia = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 3), new THREE.MeshLambertMaterial({ color: 0x003366 }));
  nordFreccia.rotation.x = -Math.PI / 2;
  const nordScritta = cartello('N', { altezza: 0.032, peso: 700, colore: '#ffffff', sfondo: '#003366', bordo: '#003366' });
  scena.add(nordFreccia, nordScritta);

  function applicaRilievo() {
    for (let i = 0; i < pos.count; i++) pos.setY(i, y(g.quote[i]));
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    aggiornaPareti();
    for (const m of segni) {
      const d = m.userData;
      m.position.set(d.x, y(quotaGriglia(d.area.lon, d.area.lat)), d.z);
    }
    for (const sp of luoghi) {
      const d = sp.userData;
      sp.position.set(d.x, y(quotaGriglia(d.luogo.lon, d.luogo.lat)) + 0.12, d.z);
    }
    nordFreccia.position.set(0, y(qMax) * 0.15 + 0.25, -H / 2 - 0.45);
    nordScritta.position.set(0, nordFreccia.position.y + 0.25, -H / 2 - 0.45);
  }
  applicaRilievo();

  // I codici delle aree compaiono quando ci si avvicina: da lontano si coprirebbero a vicenda.
  // L'area scelta resta sempre scritta ed è più grande.
  let scelta_id = '';
  function aggiornaEtichette() {
    const d = camera.position.distanceTo(controlli.target);
    const vicino = d < 7.5;
    for (const m of segni) {
      const sel = m.userData.area.id === scelta_id;
      m.userData.etichetta.visible = vicino || sel;
      m.scale.setScalar(sel ? 1.45 : 1);
    }
  }

  const controlli = new OrbitControls(camera, renderer.domElement);
  controlli.enableDamping = false;
  controlli.minDistance = 0.8;
  controlli.maxDistance = 30;
  controlli.maxPolarAngle = Math.PI * 0.47;
  const centro = (dati.luoghi || []).find((l) => l.rilievo);
  const [cx, cz] = centro ? xz(centro.lon, centro.lat) : [0, 0];
  const cy = centro ? y(quotaGriglia(centro.lon, centro.lat)) : 0.2;
  // Vista iniziale: da sud, un po' dall'alto, sul centro e sul lago con il territorio intorno.
  const iniziale = { target: new THREE.Vector3(cx / 2, cy / 2, cz / 2 + 0.4), pos: new THREE.Vector3(cx / 2 - 3, cy / 2 + 8.6, cz / 2 + 11.4) };
  function ripristina() {
    controlli.target.copy(iniziale.target);
    camera.position.copy(iniziale.pos);
    controlli.update();
  }

  stage.appendChild(renderer.domElement);
  const caricamento = document.getElementById('g3d-loading');
  if (caricamento) caricamento.remove();

  function disegna() { aggiornaEtichette(); renderer.render(scena, camera); }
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
    scelta_id = id || '';
    const m = segni.find((s) => s.userData.area.id === id);
    if (!m) {
      ripristina();
      info.textContent = 'Vista di tutto il territorio.';
      return;
    }
    controlli.target.copy(m.position).add(new THREE.Vector3(0, ASTA / 2, 0));
    camera.position.copy(controlli.target).add(new THREE.Vector3(-0.8, 2.0, 2.8));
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
    ripristina: () => { scelta.value = ''; scelta_id = ''; ripristina(); info.textContent = 'Vista iniziale, da sud.'; },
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
    const colpo = raggio.intersectObjects(teste)[0];
    if (colpo) {
      const area = colpo.object.userData.segno.userData.area;
      scelta.value = area.id;
      scelta_id = area.id;
      disegna();
      info.textContent = descrivi(area);
    }
  });

  document.getElementById('g3d-comandi').hidden = false;
  info.textContent = 'Vista iniziale, da sud. Il rilievo è accentuato: le altezze sono raddoppiate.';
}

avvia().catch((e) => nonParte(e && e.message));
