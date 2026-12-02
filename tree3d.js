/* =========================================================
   Капитал Без Суеты — 3D-дерево капитала (Three.js)
   Прогресс 0…1 берётся из window.treeProgress (его пишет основной скрипт).
   ========================================================= */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const box = document.getElementById('sceneBox');
const canvas = document.getElementById('gl');
const loadEl = document.getElementById('load');

const MOBILE = matchMedia('(max-width: 900px)').matches || Math.min(screen.width, screen.height) < 600;
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- рендерер ---------- */
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) {
  box.classList.add('nogl');
  if (loadEl) loadEl.classList.add('done');
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, MOBILE ? 1.75 : 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.75;

const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 100);

/* ---------- свет ---------- */
const hemi = new THREE.HemisphereLight(0xfff4e2, 0x2a2018, 0.9);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0d8, 2.6);
sun.position.set(3.2, 6.5, 3.0);
sun.castShadow = true;
sun.shadow.mapSize.set(MOBILE ? 1024 : 2048, MOBILE ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -3.6, right: 3.6, top: 5.2, bottom: -1.6, near: 1, far: 18 });
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.025;
scene.add(sun);
const rim = new THREE.DirectionalLight(0xbfe3d4, 0.9);
rim.position.set(-4, 3, -3.5);
scene.add(rim);

/* ---------- утилиты ---------- */
let seed = 20261202;
const R = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const seg = (p, a, b) => clamp((p - a) / (b - a));
const eout = t => 1 - (1 - t) ** 3;
const ein = t => t * t * t;
const eio = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const lerp = (a, b, t) => a + (b - a) * t;

function canvasTex(w, h, draw, color = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/* ---------- текстуры ---------- */
const soilTex = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#3b2a1e'; g.fillRect(0, 0, w, h);
  const cols = ['#2a1c13', '#33241a', '#4a3526', '#563f2d', '#24180f', '#5f4733'];
  for (let i = 0; i < 4200; i++) {
    g.fillStyle = cols[(R() * cols.length) | 0];
    g.globalAlpha = 0.35 + R() * 0.6;
    g.beginPath(); g.arc(R() * w, R() * h, 0.8 + R() * 5.5, 0, 7); g.fill();
  }
  g.globalAlpha = 0.5;
  for (let i = 0; i < 500; i++) { g.fillStyle = R() < 0.5 ? '#8a7158' : '#a08a70'; g.fillRect(R() * w, R() * h, 1.2, 1.2); }
  g.globalAlpha = 1;
});
soilTex.repeat.set(3, 3);
const soilBump = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#777'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    const v = (R() * 255) | 0; g.fillStyle = `rgb(${v},${v},${v})`;
    g.beginPath(); g.arc(R() * w, R() * h, 0.7 + R() * 3.2, 0, 7); g.fill();
  }
}, false);
soilBump.repeat.set(3, 3);

const barkTex = canvasTex(128, 256, (g, w, h) => {
  g.fillStyle = '#5b4434'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const x = R() * w, l = 20 + R() * 90, y = R() * h;
    g.strokeStyle = R() < 0.5 ? 'rgba(40,28,20,.55)' : 'rgba(130,105,85,.35)';
    g.lineWidth = 0.6 + R() * 2.2;
    g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + (R() - 0.5) * 6, y + l / 3, x + (R() - 0.5) * 6, y + (2 * l) / 3, x + (R() - 0.5) * 4, y + l); g.stroke();
  }
});
barkTex.repeat.set(1, 2);
const barkBump = canvasTex(128, 256, (g, w, h) => {
  g.fillStyle = '#888'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 220; i++) {
    const x = R() * w, l = 30 + R() * 120, y = R() * h;
    g.strokeStyle = R() < 0.6 ? '#222' : '#ddd'; g.lineWidth = 1 + R() * 2.5;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - 0.5) * 5, y + l); g.stroke();
  }
}, false);
barkBump.repeat.set(1, 2);

const leafTex = canvasTex(128, 256, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  const path = new Path2D();
  path.moveTo(w / 2, h * 0.98);
  path.bezierCurveTo(w * 0.02, h * 0.72, w * 0.08, h * 0.22, w / 2, h * 0.02);
  path.bezierCurveTo(w * 0.92, h * 0.22, w * 0.98, h * 0.72, w / 2, h * 0.98);
  const gr = g.createLinearGradient(0, 0, w, 0);
  gr.addColorStop(0, '#c9d6bf'); gr.addColorStop(0.5, '#f4f8ef'); gr.addColorStop(1, '#b8c8ac');
  g.fillStyle = gr; g.fill(path);
  g.save(); g.clip(path);
  g.strokeStyle = 'rgba(90,110,70,.55)'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(w / 2, h * 0.98); g.lineTo(w / 2, h * 0.05); g.stroke();
  g.lineWidth = 1.4;
  for (let i = 1; i < 8; i++) {
    const y = h * (0.9 - i * 0.1);
    g.beginPath(); g.moveTo(w / 2, y); g.quadraticCurveTo(w * 0.3, y - 12, w * 0.12, y - 26); g.stroke();
    g.beginPath(); g.moveTo(w / 2, y); g.quadraticCurveTo(w * 0.7, y - 12, w * 0.88, y - 26); g.stroke();
  }
  g.restore();
});
leafTex.wrapS = leafTex.wrapT = THREE.ClampToEdgeWrapping;

const emblemBump = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#fff'; g.lineWidth = 7;
  g.beginPath(); g.arc(w / 2, h / 2, w * 0.43, 0, 7); g.stroke();
  g.lineWidth = 2.5; g.setLineDash([3, 6]);
  g.beginPath(); g.arc(w / 2, h / 2, w * 0.37, 0, 7); g.stroke();
  g.setLineDash([]);
  g.lineWidth = 7; g.lineCap = 'round';
  g.beginPath(); g.moveTo(w / 2, h * 0.76); g.lineTo(w / 2, h * 0.3); g.stroke();
  g.fillStyle = '#fff';
  const leaf = (x, y, a, s) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 0.5, -s * 0.35, s, 0); g.quadraticCurveTo(s * 0.5, s * 0.35, 0, 0); g.fill(); g.restore(); };
  for (let i = 0; i < 4; i++) { const y = h * (0.66 - i * 0.1), s = 52 - i * 7; leaf(w / 2, y, -2.4, s); leaf(w / 2, y, -0.74, s); }
  leaf(w / 2, h * 0.3, -1.57, 34);
}, false);

/* ---------- материалы ---------- */
const gold = new THREE.MeshStandardMaterial({ color: 0xe2b260, metalness: 1, roughness: 0.27 });
const goldFace = new THREE.MeshStandardMaterial({ color: 0xe8bb6a, metalness: 1, roughness: 0.3, bumpMap: emblemBump, bumpScale: 3 });
const soilMat = new THREE.MeshStandardMaterial({ map: soilTex, bumpMap: soilBump, bumpScale: 2.2, roughness: 1, color: 0xffffff });
const barkMat = new THREE.MeshStandardMaterial({ map: barkTex, bumpMap: barkBump, bumpScale: 1.6, roughness: 0.88, color: 0xd8c8b8 });
const leafMat = new THREE.MeshStandardMaterial({ map: leafTex, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.62, metalness: 0 });
const leafDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: leafTex, alphaTest: 0.45 });

/* ---------- земля ---------- */
const MR = 1.35, MH = 0.46;                         // радиус и высота холмика
const moundY = r => (r >= MR ? 0 : MH * (1 - (r / MR) ** 2) ** 1.35);
{
  const geo = new THREE.CircleGeometry(MR * 1.04, 128, 0, Math.PI * 2);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const r = Math.hypot(v.x, v.z), a = Math.atan2(v.z, v.x);
    const n = 0.018 * Math.sin(a * 7 + r * 9) + 0.012 * Math.sin(a * 13 - r * 17) + (R() - 0.5) * 0.012;
    v.y = Math.max(0, moundY(r) + n * (1 - r / (MR * 1.04)));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const mound = new THREE.Mesh(geo, soilMat);
  mound.castShadow = mound.receiveShadow = true;
  scene.add(mound);

  // комочки земли
  const cg = new THREE.IcosahedronGeometry(1, 1);
  const cn = MOBILE ? 260 : 520;
  const clumps = new THREE.InstancedMesh(cg, soilMat, cn);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Euler();
  for (let i = 0; i < cn; i++) {
    const r = Math.sqrt(R()) * MR * (R() < 0.85 ? 0.97 : 1.12), a = R() * Math.PI * 2, sz = 0.006 + R() ** 3 * 0.03;
    p.set(Math.cos(a) * r, moundY(r) + sz * 0.15, Math.sin(a) * r);
    e.set(R() * 6, R() * 6, R() * 6); q.setFromEuler(e);
    s.set(sz, sz * (0.45 + R() * 0.35), sz * (0.8 + R() * 0.4));
    clumps.setMatrixAt(i, m.compose(p, q, s));
  }
  clumps.castShadow = clumps.receiveShadow = true;
  scene.add(clumps);

  // невидимый пол — ловит тень
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.001;
  floor.receiveShadow = true;
  scene.add(floor);
}

/* ---------- дерево ---------- */
const UP = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);
const MAXD = MOBILE ? 6 : 7;
const BASE = new THREE.Vector3(0, moundY(0) - 0.03, 0);
const branches = [], tips = [];
function grow(base, dir, len, r, d, t0) {
  branches.push({ d, base: base.clone(), dir: dir.clone(), len, r, t0, q: new THREE.Quaternion().setFromUnitVectors(UP, dir) });
  const tip = base.clone().addScaledVector(dir, len);
  if (d >= MAXD) { tips.push({ p: tip, dir: dir.clone(), t: t0 + 1 }); return; }
  const n = d === 0 ? 3 : R() < 0.38 ? 3 : 2;
  const az0 = R() * Math.PI * 2;
  const ref = Math.abs(dir.y) < 0.9 ? UP : X;
  for (let i = 0; i < n; i++) {
    const spread = (d < 2 ? 0.4 : 0.5) + R() * 0.32;
    const perp = new THREE.Vector3().crossVectors(dir, ref).normalize()
      .applyAxisAngle(dir, az0 + (i * Math.PI * 2) / n + (R() - 0.5) * 0.7);
    const nd = dir.clone().applyAxisAngle(perp, spread).lerp(UP, 0.2).normalize();
    grow(tip, nd, len * (d < 2 ? 0.8 : 0.71) * (0.94 + R() * 0.12), r * 0.68, d + 1, t0 + 0.85);
  }
}
grow(BASE, new THREE.Vector3(0.04, 1, 0.02).normalize(), 0.85, 0.1, 0, 0);
const TT = Math.max(...branches.map(b => b.t0)) + 1;

const treeGroup = new THREE.Group();
scene.add(treeGroup);

const bGeo = new THREE.CylinderGeometry(0.69, 1, 1, MOBILE ? 7 : 10, 1);
bGeo.translate(0, 0.5, 0);
const bMesh = new THREE.InstancedMesh(bGeo, barkMat, branches.length);
bMesh.castShadow = bMesh.receiveShadow = true;
bMesh.frustumCulled = false;
treeGroup.add(bMesh);

// листья
const lGeo = new THREE.PlaneGeometry(0.55, 1, 1, 4);
lGeo.translate(0, 0.5, 0);
{ const p = lGeo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, 0.16 * y * y); } lGeo.computeVertexNormals(); }
const tmpE = new THREE.Euler();
const LPT = MOBILE ? 9 : 11;
const leaves = [];
const addLeaf = (pos, tt, sz) => {
  tmpE.set((R() - 0.5) * 2.8, R() * Math.PI * 2, (R() - 0.5) * 2.8);
  leaves.push({ p: pos, q: new THREE.Quaternion().setFromEuler(tmpE), s: sz * (0.75 + R() * 0.5),
    dl: clamp((tt / TT) * 0.55 + R() * 0.45), c: GREENS[(R() * GREENS.length) | 0].clone().offsetHSL(0, 0, (R() - 0.5) * 0.07) });
};
const GREENS = ['#2c6a3b', '#357740', '#3f8446', '#4b8f48', '#5a9b4e', '#6aa857', '#7cb463', '#3a7a52'].map(c => new THREE.Color(c));
const LS = MOBILE ? 0.2 : 0.17;
for (const t of tips)
  for (let k = 0; k < LPT; k++)
    addLeaf(t.p.clone().add(new THREE.Vector3(R() - 0.5, R() - 0.35, R() - 0.5).multiplyScalar(0.36).addScaledVector(t.dir, 0.06)), t.t, LS);
for (const b of branches) if (b.d >= MAXD - 2)
  for (let k = 0; k < (MOBILE ? 2 : 3); k++)
    addLeaf(b.base.clone().addScaledVector(b.dir, b.len * (0.3 + R() * 0.7)).add(new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(0.16)), b.t0 + 1, LS * 0.9);
const lMesh = new THREE.InstancedMesh(lGeo, leafMat, leaves.length);
lMesh.customDepthMaterial = leafDepth;
lMesh.castShadow = true; lMesh.receiveShadow = true;
lMesh.frustumCulled = false;
leaves.forEach((l, i) => lMesh.setColorAt(i, l.c));
treeGroup.add(lMesh);

// плоды-монеты
const cGeo = new THREE.CylinderGeometry(1, 1, 0.16, 28);
cGeo.rotateX(Math.PI / 2);
const fruits = tips.filter(() => R() < (MOBILE ? 0.2 : 0.13)).map(t => ({
  p: t.p.clone().addScaledVector(new THREE.Vector3(t.p.x, 0, t.p.z).normalize(), 0.14).add(new THREE.Vector3((R() - 0.5) * 0.1, -0.12 - R() * 0.08, (R() - 0.5) * 0.1)),
  a: R() * Math.PI * 2, sp: 0.4 + R() * 0.5, dl: R(),
}));
const goldFruit = gold.clone(); goldFruit.emissive = new THREE.Color(0x6b4510); goldFruit.emissiveIntensity = 0.35; goldFruit.roughness = 0.22;
const fMesh = new THREE.InstancedMesh(cGeo, goldFruit, fruits.length);
fMesh.castShadow = true; fMesh.frustumCulled = false;
treeGroup.add(fMesh);

// главная монета
const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.034, 72), [gold, goldFace, goldFace]);
coin.castShadow = true;
scene.add(coin);
const coinLand = new THREE.Vector3(0.24, moundY(0.24) + 0.012, 0.1);

/* ---------- обновление сцены по прогрессу ---------- */
const M = new THREE.Matrix4(), S = new THREE.Vector3(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), E = new THREE.Euler();
const ZERO = new THREE.Vector3(0, 0, 0);
let lastTP = -1, lastLP = -1, lastFP = -1;

function updateTree(p, time) {
  const tp = seg(p, 0.16, 0.74);
  if (tp !== lastTP) {
    const girth = 0.3 + 0.7 * eout(tp);
    const tt = tp * TT;
    for (let i = 0; i < branches.length; i++) {
      const b = branches[i], l = eout(clamp(tt - b.t0));
      if (l <= 0) S.set(0, 0, 0); else S.set(b.r * girth, b.len * l, b.r * girth);
      bMesh.setMatrixAt(i, M.compose(b.base, b.q, S));
    }
    bMesh.instanceMatrix.needsUpdate = true;
    lastTP = tp;
  }
  const lp = seg(p, 0.48, 0.82);
  if (lp !== lastLP) {
    for (let i = 0; i < leaves.length; i++) {
      const L = leaves[i], s = eout(seg(lp, L.dl * 0.65, L.dl * 0.65 + 0.35)) * L.s;
      S.set(s, s, s);
      lMesh.setMatrixAt(i, M.compose(s > 0 ? L.p : ZERO, L.q, S));
    }
    lMesh.instanceMatrix.needsUpdate = true;
    lastLP = lp;
  }
  const fp = seg(p, 0.78, 0.94);
  if (fp !== lastFP || (fp > 0 && !REDUCE)) {
    for (let i = 0; i < fruits.length; i++) {
      const f = fruits[i], t = seg(fp, f.dl * 0.6, f.dl * 0.6 + 0.4);
      const s = (t < 0.7 ? eout(t / 0.7) * 1.15 : 1.15 - 0.15 * eout((t - 0.7) / 0.3)) * 0.095;
      E.set(0, f.a + (REDUCE ? 0 : time * f.sp), 0); Q.setFromEuler(E);
      S.set(s, s, s);
      fMesh.setMatrixAt(i, M.compose(f.p, Q, S));
    }
    fMesh.instanceMatrix.needsUpdate = true;
    lastFP = fp;
  }

  // монета: парит → падает → лежит в земле
  const fall = ein(seg(p, 0.075, 0.16)), settle = eout(seg(p, 0.15, 0.2));
  const hover = new THREE.Vector3(0, 1.0 + (REDUCE ? 0 : Math.sin(time * 1.6) * 0.04), 0);
  coin.position.lerpVectors(hover, coinLand, fall);
  coin.position.y -= settle * 0.035;
  const spin = REDUCE ? 0.6 : time * 0.9;
  coin.rotation.set(
    lerp(Math.PI / 2, -0.28, eout(seg(p, 0.1, 0.18))),
    lerp(spin, 0.4, fall),
    lerp(0, 0.15, fall),
  );

  // ветер
  const grown = eout(tp);
  if (!REDUCE) {
    treeGroup.rotation.z = Math.sin(time * 0.9) * 0.012 * grown;
    treeGroup.rotation.x = Math.sin(time * 0.7 + 1.3) * 0.008 * grown;
  }
}

/* ---------- камера ---------- */
const v = { halfW: 1.0, halfH: 0.75, cy: 0.72, az: -0.42, el: 0.2 };
const bb = new THREE.Box3();
for (const l of leaves) bb.expandByPoint(l.p);
for (const t of tips) bb.expandByPoint(t.p);
const crownR = Math.max(bb.max.x, -bb.min.x, bb.max.z, -bb.min.z) + 0.15;
const topY = bb.max.y + 0.12;
const vEnd = { halfW: Math.max(crownR, MR), halfH: topY / 2 + 0.08, cy: topY / 2 - 0.05, az: 0.38, el: 0.2 };
const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; }, { passive: true });

function updateCamera(p) {
  const k = eio(seg(p, 0.06, 0.8));
  const halfW = lerp(v.halfW, vEnd.halfW, k), halfH = lerp(v.halfH, vEnd.halfH, k), cy = lerp(v.cy, vEnd.cy, k);
  mouse.sx += (mouse.x - mouse.sx) * 0.05; mouse.sy += (mouse.y - mouse.sy) * 0.05;
  const az = lerp(v.az, vEnd.az, k) + (REDUCE ? 0 : mouse.sx * 0.22);
  const el = lerp(v.el, vEnd.el, k) + (REDUCE ? 0 : mouse.sy * 0.06);
  const vf = THREE.MathUtils.degToRad(camera.fov) / 2, hf = Math.atan(Math.tan(vf) * camera.aspect);
  const portrait = camera.aspect < 0.9;
  const dist = portrait
    ? Math.max(halfH / Math.tan(vf), (halfW * 0.72) / Math.tan(hf)) * 0.97
    : Math.max(halfH / Math.tan(vf), halfW / Math.tan(hf)) * 1.1 + halfW * 0.5;
  camera.position.set(Math.sin(az) * Math.cos(el) * dist, cy + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
  camera.lookAt(0, cy, 0);
}

/* ---------- размер и цикл ---------- */
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  dirty = true;
}
new ResizeObserver(resize).observe(canvas);

let visible = true, dirty = true, lastP = -1;
new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) loop(); }).observe(box);
const clock = new THREE.Clock();
let raf = 0;
function frame() {
  raf = 0;
  const p = typeof window.treeProgress === 'number' ? window.treeProgress : 0;
  const time = clock.getElapsedTime();
  const animate = !REDUCE;                                 // ветер, вращение монет и параллакс
  if (animate || p !== lastP || dirty) {
    updateTree(p, time);
    updateCamera(p);
    renderer.render(scene, camera);
    lastP = p; dirty = false;
  }
  if (visible && !document.hidden) loop();
}
function loop() { if (!raf) raf = requestAnimationFrame(frame); }
document.addEventListener('visibilitychange', loop);
addEventListener('scroll', loop, { passive: true });

resize();
updateTree(0, 0); updateCamera(0);
renderer.compile(scene, camera);
renderer.render(scene, camera);
box.classList.add('ready');
if (loadEl) loadEl.classList.add('done');
window.tree3dReady = true;
loop();
