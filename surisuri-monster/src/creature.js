// 距離関数(SDF)を溶け合わせて、有機的なモンスターのメッシュを作る
import * as THREE from 'three';
import { makeSkin } from './skin.js';

const sm = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
function h3(x, y, z) { let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
export function n3(x, y, z) {
  const a = Math.floor(x), b = Math.floor(y), c = Math.floor(z);
  const s = (t) => t * t * (3 - 2 * t), u = s(x - a), v = s(y - b), w = s(z - c), L = (p, q, t) => p + (q - p) * t;
  return L(L(L(h3(a, b, c), h3(a + 1, b, c), u), L(h3(a, b + 1, c), h3(a + 1, b + 1, c), u), v),
    L(L(h3(a, b, c + 1), h3(a + 1, b, c + 1), u), L(h3(a, b + 1, c + 1), h3(a + 1, b + 1, c + 1), u), v), w);
}
// 部品: E = 楕円体, C = 太さの変わるカプセル, M = 左右対称コピー
export const E = (c, r, col) => ({ c, r: Array.isArray(r) ? r : [r, r, r], col });
export const C = (a, b, ra, rb, col) => ({ a, b, ra, rb, col });
export const M = (...ps) => ps.flatMap((p) => [p, p.c ? { ...p, c: [-p.c[0], p.c[1], p.c[2]] } : { ...p, a: [-p.a[0], p.a[1], p.a[2]], b: [-p.b[0], p.b[1], p.b[2]] }]);
function dist(p, x, y, z) {
  if (p.c) {
    const a = x - p.c[0], b = y - p.c[1], c = z - p.c[2], r = p.r;
    const k0 = Math.hypot(a / r[0], b / r[1], c / r[2]), k1 = Math.hypot(a / (r[0] * r[0]), b / (r[1] * r[1]), c / (r[2] * r[2]));
    return k1 < 1e-6 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1;
  }
  const bx = p.b[0] - p.a[0], by = p.b[1] - p.a[1], bz = p.b[2] - p.a[2], ax = x - p.a[0], ay = y - p.a[1], az = z - p.a[2];
  const t = Math.max(0, Math.min(1, (ax * bx + ay * by + az * bz) / (bx * bx + by * by + bz * bz)));
  return Math.hypot(ax - bx * t, ay - by * t, az - bz * t) - (p.ra + (p.rb - p.ra) * t);
}

export function sdfGeo({ prims, k = 0.25, carve = [], rough = 0, rf = 2.5, res = 54 }) {
  const lo = [9, 9, 9], hi = [-9, -9, -9];
  for (const p of prims) for (let i = 0; i < 3; i++) {
    const pts = p.c ? [[p.c[i], p.r[i]]] : [[p.a[i], p.ra], [p.b[i], p.rb]];
    for (const [c, r] of pts) { lo[i] = Math.min(lo[i], c - r); hi[i] = Math.max(hi[i], c + r); }
  }
  const pad = 0.12 + rough; for (let i = 0; i < 3; i++) { lo[i] -= pad; hi[i] += pad; }
  const h = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / res;
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1;
  const f = (x, y, z) => {
    let d = 9;
    for (const p of prims) d = sm(d, dist(p, x, y, z), k);
    for (const c of carve) d = -sm(-d, dist(c, x, y, z), 0.06);
    if (rough) d += ((n3(x * rf + 9, y * rf + 9, z * rf + 9) - 0.5) + (n3(x * rf * 2.3 + 5, y * rf * 2.3 + 5, z * rf * 2.3 + 5) - 0.5) * 0.5) * rough * 2;
    return d;
  };
  const F = new Float32Array(nx * ny * nz), id = (i, j, l) => i + nx * (j + ny * l);
  for (let l = 0; l < nz; l++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[id(i, j, l)] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + l * h);
  const vi = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [];
  const corners = [0, 1, 2, 3, 4, 5, 6, 7].map((c) => [c & 1, (c >> 1) & 1, (c >> 2) & 1]);
  const edges = []; for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) edges.push([a, a | b]);
  for (let l = 0; l < nz - 1; l++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const vs = corners.map(([a, b, c]) => F[id(i + a, j + b, l + c)]);
    let s = 0; for (const q of vs) if (q < 0) s++;
    if (s === 0 || s === 8) continue;
    let x = 0, y = 0, z = 0, m = 0;
    for (const [a, b] of edges) if ((vs[a] < 0) !== (vs[b] < 0)) {
      const t = vs[a] / (vs[a] - vs[b]), A = corners[a], B = corners[b];
      x += A[0] + (B[0] - A[0]) * t; y += A[1] + (B[1] - A[1]) * t; z += A[2] + (B[2] - A[2]) * t; m++;
    }
    vi[id(i, j, l)] = P.length / 3;
    P.push(lo[0] + (i + x / m) * h, lo[1] + (j + y / m) * h, lo[2] + (l + z / m) * h);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d); };
  for (let l = 1; l < nz - 1; l++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = F[id(i, j, l)] < 0;
    if (s !== F[id(i + 1, j, l)] < 0) quad(vi[id(i, j - 1, l - 1)], vi[id(i, j, l - 1)], vi[id(i, j, l)], vi[id(i, j - 1, l)], !s);
    if (s !== F[id(i, j + 1, l)] < 0) quad(vi[id(i - 1, j, l - 1)], vi[id(i - 1, j, l)], vi[id(i, j, l)], vi[id(i, j, l - 1)], !s);
    if (s !== F[id(i, j, l + 1)] < 0) quad(vi[id(i - 1, j - 1, l)], vi[id(i, j - 1, l)], vi[id(i, j, l)], vi[id(i - 1, j, l)], !s);
  }
  const nv = P.length / 3, pos = new Float32Array(P), nor = new Float32Array(nv * 3), cl = new Float32Array(nv * 3), e = h * 0.5, c = new THREE.Color(), t = new THREE.Color();
  for (let i = 0; i < nv; i++) {
    let x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], gx, gy, gz;
    for (let it = 0; it < 2; it++) {
      const d = f(x, y, z);
      gx = f(x + e, y, z) - f(x - e, y, z); gy = f(x, y + e, z) - f(x, y - e, z); gz = f(x, y, z + e) - f(x, y, z - e);
      const g = Math.hypot(gx, gy, gz) || 1; gx /= g; gy /= g; gz /= g;
      if (it === 0) { const s = Math.max(-h, Math.min(h, d)) * 0.8; x -= gx * s; y -= gy * s; z -= gz * s; }
    }
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; nor[i * 3] = gx; nor[i * 3 + 1] = gy; nor[i * 3 + 2] = gz;
    let W = 0; c.setRGB(0, 0, 0);
    for (const p of prims) { const w = Math.exp(-Math.max(0, dist(p, x, y, z)) * 34); t.set(p.col || '#ffffff'); c.r += t.r * w; c.g += t.g * w; c.b += t.b * w; W += w; }
    c.multiplyScalar(1 / W);
    for (const q of carve) { const d = dist(q, x, y, z); if (d < 0.03) c.lerp(t.set(q.col || '#3a0710'), Math.min(1, (0.03 - d) * 30)); }
    cl[i * 3] = c.r; cl[i * 3 + 1] = c.g; cl[i * 3 + 2] = c.b;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.BufferAttribute(cl, 3)); g.setAttribute('rest', g.attributes.position);
  g.setIndex(I);
  return g;
}

const eyeTex = new Map();
function irisTexture(color) {
  if (eyeTex.has(color)) return eyeTex.get(color);
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#f4efe4'; x.fillRect(0, 0, 512, 256);
  const cx = 128, cy = 128;
  x.strokeStyle = 'rgba(190,40,30,.35)'; x.lineWidth = 1;
  for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28; let r = 118; x.beginPath(); x.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); for (let j = 1; j < 6; j++) { r -= 9; const b = a + (Math.random() - 0.5) * 0.25; x.lineTo(cx + Math.cos(b) * r, cy + Math.sin(b) * r); } x.stroke(); }
  const k = new THREE.Color(color), st = (m) => '#' + k.clone().multiplyScalar(m).getHexString();
  const g = x.createRadialGradient(cx, cy, 8, cx, cy, 52); g.addColorStop(0, st(0.5)); g.addColorStop(0.45, st(1.25)); g.addColorStop(0.85, st(0.75)); g.addColorStop(1, '#120a06');
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 52, 0, 7); x.fill();
  for (let i = 0; i < 90; i++) { const a = (i / 90) * 6.283; x.strokeStyle = i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.2)'; x.beginPath(); x.moveTo(cx + Math.cos(a) * 20, cy + Math.sin(a) * 20); x.lineTo(cx + Math.cos(a) * 47, cy + Math.sin(a) * 47); x.stroke(); }
  x.fillStyle = '#050303'; x.beginPath(); x.arc(cx, cy, 24, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  eyeTex.set(color, t); return t;
}
const withRest = (g) => { g.setAttribute('rest', g.attributes.position); return g; };
export function makeEye(r, color, lidMat, angry = 0.3) {
  const g = new THREE.Group();
  const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), new THREE.MeshPhysicalMaterial({ map: irisTexture(color), roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.03 }));
  // 球のUVは u=.25 が +Z 方向
  g.add(ball);
  const white = new THREE.Color('#ffffff');
  const lg = withRest(new THREE.SphereGeometry(r * 1.09, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2));
  lg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(lg.attributes.position.count * 3).fill(white.r), 3));
  const up = new THREE.Mesh(lg, lidMat), lo = new THREE.Mesh(lg, lidMat);
  g.add(up, lo); up.castShadow = true;
  g.userData.lid = (o, side = 0) => { up.rotation.set(0.12 - o * 0.62, 0, 0); lo.rotation.set(Math.PI - 0.04 + o * 0.6, 0, 0); g.children[1].rotation.z = -side * angry * o; };
  g.userData.ball = ball;
  g.userData.lid(1, 0);
  return g;
}
export const toothMat = new THREE.MeshPhysicalMaterial({ color: '#f3e8cf', roughness: 0.35, clearcoat: 0.6 });
export function makeMouth(r) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshStandardMaterial({ color: '#2a0508', roughness: 0.35 }));
  m.scale.set(1, 1, 0.3); g.add(m);
  for (const s of [-1, 1]) {
    const t = new THREE.Mesh(new THREE.ConeGeometry(r * 0.17, r * 0.55, 10), toothMat);
    t.position.set(s * r * 0.5, r * 0.6, r * 0.25); t.rotation.x = Math.PI; g.add(t);
  }
  return g;
}
function tooth(x, y, z, r, h, up) {
  const t = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), toothMat);
  t.position.set(x, y, z); if (!up) t.rotation.x = Math.PI; t.castShadow = true; return t;
}

// 敵の設計図。weak は弱点の部位、el は属性、elT はその属性によく効く技、atk は攻撃の順番 (rush 突進 / wave 地しん / shot 弾)
export const FOES = [
  { id: 'slime', el: 'みず', elT: 'zig', name: 'プルドロ', weak: 'arm', atk: ['rush', 'wave'], size: 1.05, glow: '#58ff4a',
    skin: { a: '#8fbf7a', b: '#ffffff', bump: 0.1, r0: 0.04, r1: 0.14, crackDark: 0, rim: '#2c9a22', coat: 1, env: 1.3 }, wob: 0.035,
    body: () => ({ k: 0.5, prims: [E([0, 0.75, 0], [1, 0.85, 0.95], '#2fae2a'), E([0, 1.45, -0.05], [0.5, 0.45, 0.5], '#6be04a'), E([0, 0.16, 0], [1.3, 0.24, 1.2], '#1d8a24'), ...M(E([0.95, 0.2, 0.6], 0.3, '#1d8a24'), E([1.25, 0.12, -0.2], 0.24, '#1d8a24')), C([0, 1.7, 0], [0.15, 2.1, -0.1], 0.2, 0.06, '#9cf26a')], carve: [E([0, 0.62, 1.0], [0.5, 0.2, 0.35], '#0c3a10')] }),
    eyes: [[0.36, 1.18, 0.78, 0.23]], iris: '#ffd21f', teeth: [[0.28, 0.74, 0.93, 0.07, 0.17, 0], [0.13, 0.5, 0.98, 0.06, 0.13, 1]] },
  { id: 'golem', el: 'いわ', elT: 'hold', name: 'イワゴロン', weak: 'head', atk: ['wave', 'shot'], size: 1.1, glow: '#ffa63d',
    skin: { a: '#6f6a64', b: '#ffffff', bump: 1.2, r0: 0.7, r1: 1, crackDark: 0.8, scale: 0.55, crack: '#5a2400' }, wob: 0,
    body: () => ({ k: 0.12, rough: 0.14, rf: 2.2, prims: [E([0, 1.25, 0], [0.95, 0.8, 0.7], '#8b8278'), E([0, 2.0, 0.15], [0.52, 0.45, 0.48], '#a0968a'), E([0, 1.95, 0.5], [0.45, 0.14, 0.2], '#6d655d'), ...M(E([0.85, 1.75, 0], [0.45, 0.35, 0.45], '#5f7a3c'), C([0.42, 0.8, 0], [0.5, 0.25, 0.1], 0.33, 0.38, '#7a7168'))], carve: [E([0, 1.7, 0.62], [0.3, 0.08, 0.3], '#1a0d06')] }),
    eyes: [[0.22, 2.1, 0.63, 0.15]], iris: '#ff8a1a',
    arm: { at: [1.1, 1.7, 0.05], d: { k: 0.12, rough: 0.14, rf: 2.4, res: 40, prims: [C([0, 0, 0], [0.35, -0.6, 0.1], 0.28, 0.24, '#8b8278'), E([0.42, -1.05, 0.2], [0.46, 0.44, 0.46], '#97897a')] } } },
  { id: 'crab', el: 'みず', elT: 'zig', name: 'ガザミオー', weak: 'leg', atk: ['rush', 'wave', 'rush'], size: 1.15, glow: '#ff6a3d',
    skin: { a: '#9a8a80', b: '#ffffff', bump: 0.45, r0: 0.22, r1: 0.5, crackDark: 0.3, scale: 0.7, coat: 0.8 }, wob: 0,
    body: () => ({ k: 0.12, rough: 0.03, rf: 5, res: 66, prims: [E([0, 0.95, 0], [1.05, 0.48, 0.75], '#c22a16'), E([0, 0.72, 0.1], [0.85, 0.35, 0.65], '#e9b48a'), ...M(C([0.35, 1.3, -0.1], [0.45, 1.65, -0.2], 0.16, 0.02, '#f2c19a'), C([0.8, 1.15, -0.1], [1.1, 1.45, -0.2], 0.15, 0.02, '#f2c19a'), C([0.28, 1.1, 0.6], [0.34, 1.5, 0.75], 0.09, 0.08, '#c22a16'),
      C([0.8, 0.8, 0.2], [1.5, 1.05, 0.35], 0.13, 0.1, '#b02211'), C([1.5, 1.05, 0.35], [1.8, 0.05, 0.5], 0.1, 0.03, '#7c1409'), C([0.8, 0.8, -0.1], [1.55, 1.15, -0.25], 0.13, 0.1, '#b02211'), C([1.55, 1.15, -0.25], [1.95, 0.05, -0.35], 0.1, 0.03, '#7c1409'), C([0.7, 0.8, -0.4], [1.3, 1.1, -0.8], 0.13, 0.1, '#b02211'), C([1.3, 1.1, -0.8], [1.6, 0.05, -1.1], 0.1, 0.03, '#7c1409'))], carve: [E([0, 0.78, 0.8], [0.28, 0.1, 0.25])] }),
    eyes: [[0.34, 1.58, 0.78, 0.15]], iris: '#35e0c8', teeth: [[0.12, 0.84, 0.76, 0.05, 0.14, 0]],
    arm: { at: [0.85, 1.0, 0.55], d: { k: 0.1, rough: 0.03, rf: 5, res: 46, prims: [C([0, 0, 0], [0.45, 0.05, 0.45], 0.16, 0.15, '#b02211'), E([0.5, 0.3, 0.75], [0.33, 0.36, 0.4], '#d43420'), C([0.66, 0.5, 0.95], [0.42, 1.0, 1.25], 0.2, 0.05, '#e9b48a'), C([0.35, 0.45, 0.95], [0.08, 0.85, 1.2], 0.15, 0.04, '#e9b48a')] } } },
  { id: 'mush', el: 'どく', elT: 'circ', name: 'ドクマッシュ', weak: 'tail', atk: ['shot', 'rush'], size: 1.1, glow: '#c86bff',
    skin: { a: '#a39a96', b: '#ffffff', bump: 0.35, r0: 0.35, r1: 0.7, crackDark: 0.12, scale: 0.6, coat: 0.35, rim: '#1c0826' }, wob: 0.012,
    body: () => ({ k: 0.14, res: 62, prims: [C([0, 0.35, 0], [0, 1.3, 0], 0.62, 0.5, '#e6d6b8'), E([0, 1.75, 0], [1.25, 0.62, 1.2], '#7a1fa0'), E([0, 1.42, 0], [1.05, 0.16, 1.0], '#d9c3e0'), ...M(E([0.45, 2.1, 0.72], [0.22, 0.14, 0.18], '#f5e9a0'), E([0.95, 1.85, 0.45], [0.2, 0.17, 0.2], '#f5e9a0'), E([0.5, 2.25, -0.3], [0.2, 0.12, 0.2], '#f5e9a0'), C([0.35, 0.2, 0.1], [0.45, 0.1, 0.35], 0.22, 0.2, '#b79e77')), E([0, 2.34, 0.2], [0.24, 0.1, 0.24], '#f5e9a0')], carve: [E([0, 0.6, 0.66], [0.27, 0.15, 0.28])] }),
    eyes: [[0.24, 1.02, 0.47, 0.17]], iris: '#ff3b6b', teeth: [[0.15, 0.72, 0.6, 0.05, 0.14, 0], [0, 0.72, 0.63, 0.05, 0.12, 0]],
    arm: { at: [0.55, 0.95, 0.1], d: { k: 0.12, res: 34, prims: [C([0, 0, 0], [0.5, -0.1, 0.25], 0.15, 0.13, '#e6d6b8'), E([0.62, -0.08, 0.35], 0.22, '#7a1fa0')] } } },
  { id: 'gyoro', el: 'やみ', elT: 'hold', name: 'ギョロリン', weak: 'arm', atk: ['rush', 'shot', 'wave'], size: 1.15, glow: '#6aa8ff',
    skin: { a: '#8b8fae', b: '#ffffff', bump: 0.75, r0: 0.4, r1: 0.75, crackDark: 0.45, scale: 0.9, rim: '#0a1440', coat: 0.3 }, wob: 0.006,
    body: () => ({ k: 0.2, rough: 0.035, rf: 5, res: 60, prims: [E([0, 1.2, 0], [0.95, 1.0, 0.85], '#2b4fb0'), E([0, 0.85, 0.3], [0.68, 0.6, 0.62], '#a9b8d8'), E([0, 1.62, 0.58], [0.56, 0.52, 0.32], '#24408f'), ...M(C([0.5, 1.95, -0.05], [1.0, 2.35, 0], 0.22, 0.14, '#e0d3b0'), C([1.0, 2.35, 0], [0.95, 2.85, 0.15], 0.14, 0.02, '#f0e6c8'), C([0.45, 0.4, 0.05], [0.5, 0.15, 0.3], 0.3, 0.26, '#223a80'))], carve: [E([0, 0.82, 0.92], [0.5, 0.2, 0.4])] }),
    eyes: [[0, 1.62, 0.66, 0.4]], iris: '#ff5a1f', teeth: [[0.34, 0.95, 0.82, 0.07, 0.2, 0], [0.14, 0.99, 0.93, 0.06, 0.16, 0], [0.24, 0.66, 0.86, 0.06, 0.17, 1]],
    arm: { at: [0.9, 1.3, 0.1], d: { k: 0.14, rough: 0.03, rf: 5, res: 40, prims: [C([0, 0, 0], [0.45, -0.45, 0.2], 0.22, 0.2, '#2b4fb0'), E([0.52, -0.62, 0.32], 0.27, '#223a80'), C([0.5, -0.7, 0.5], [0.45, -0.85, 0.75], 0.09, 0.02, '#f0e6c8'), C([0.68, -0.66, 0.45], [0.72, -0.8, 0.7], 0.09, 0.02, '#f0e6c8')] } } },
  { id: 'dragon', el: 'ほのお', elT: 'circ', name: 'マグマドラゴン', weak: 'head', atk: ['shot', 'wave', 'rush', 'shot'], size: 1.35, boss: 1, glow: '#ff5a10',
    skin: { a: '#7a6a66', b: '#ffffff', bump: 1.1, r0: 0.45, r1: 0.85, crackDark: 0.6, scale: 0.55, crack: '#ff4306', glow: 3.5, rim: '#2a0600' }, wob: 0,
    body: () => ({ k: 0.16, rough: 0.05, rf: 4, res: 78, prims: [E([0, 1.05, -0.1], [0.78, 0.85, 0.75], '#4a2420'), E([0, 0.95, 0.3], [0.55, 0.65, 0.5], '#a8603a'), C([0, 1.6, 0.05], [0, 2.3, 0.3], 0.42, 0.33, '#4a2420'), E([0, 2.5, 0.45], [0.45, 0.38, 0.5], '#54281f'), E([0, 2.42, 0.9], [0.32, 0.22, 0.42], '#54281f'), E([0, 2.16, 0.78], [0.28, 0.12, 0.42], '#8a4a30'),
      ...M(C([0.28, 2.75, 0.25], [0.55, 3.2, -0.2], 0.13, 0.03, '#e8d0a0'), C([0.36, 2.5, 0.2], [0.75, 2.6, -0.15], 0.1, 0.02, '#e8d0a0'), C([0.24, 2.66, 0.75], [0.36, 2.72, 0.5], 0.1, 0.07, '#3a1a16'), C([0.5, 0.6, 0.1], [0.62, 0.2, 0.35], 0.35, 0.27, '#3f1f1b'), C([0.55, 0.12, 0.5], [0.58, 0.06, 0.75], 0.1, 0.03, '#e8d0a0'), C([0.75, 0.12, 0.45], [0.84, 0.06, 0.68], 0.09, 0.03, '#e8d0a0')),
      C([0, 2.85, 0.2], [0, 3.1, 0.0], 0.12, 0.02, '#ff7a30'), C([0, 2.3, -0.1], [0, 2.5, -0.4], 0.14, 0.02, '#ff7a30'), C([0, 1.8, -0.5], [0, 2.0, -0.85], 0.15, 0.02, '#ff7a30'), C([0, 0.6, -0.6], [0.6, 0.3, -1.3], 0.38, 0.2, '#4a2420'), C([0.6, 0.3, -1.3], [1.35, 0.5, -1.4], 0.2, 0.04, '#4a2420')], carve: [E([0, 2.27, 1.05], [0.26, 0.06, 0.45], '#ff5a10')] }),
    eyes: [[0.3, 2.68, 0.8, 0.16]], iris: '#ffd400', teeth: [[0.2, 2.24, 1.12, 0.04, 0.13, 0], [0.09, 2.24, 1.24, 0.035, 0.11, 0], [0.16, 2.28, 1.02, 0.035, 0.1, 1]],
    arm: { at: [0.68, 1.45, 0.25], d: { k: 0.1, rough: 0.04, rf: 4, res: 36, prims: [C([0, 0, 0], [0.3, -0.35, 0.3], 0.2, 0.16, '#4a2420'), C([0.3, -0.4, 0.4], [0.24, -0.5, 0.65], 0.08, 0.02, '#e8d0a0'), C([0.4, -0.35, 0.4], [0.42, -0.45, 0.65], 0.08, 0.02, '#e8d0a0')] } }, wings: 1 },
];

export function wingGeo() {
  // こうもり型の膜。骨はカプセル、膜は薄い面
  const bones = [[[0, 0, 0], [0.9, 0.95, -0.25], 0.1, 0.07], [[0.9, 0.95, -0.25], [2.1, 0.75, -0.5], 0.07, 0.02], [[0.9, 0.95, -0.25], [1.75, -0.15, -0.45], 0.06, 0.02], [[0.9, 0.95, -0.25], [1.05, -0.55, -0.35], 0.06, 0.02]];
  const bone = sdfGeo({ k: 0.08, res: 52, prims: bones.map(([a, b, r, s]) => C(a, b, r, s, '#4a2420')) });
  const pts = [[2.1, 0.75, -0.5], [1.8, 0.35, -0.42], [1.75, -0.15, -0.45], [1.35, -0.15, -0.36], [1.05, -0.55, -0.35], [0.6, -0.3, -0.2], [0, -0.35, 0], [0, 0, 0]];
  const P = [0.9, 0.95, -0.25], idx = []; pts.forEach((p) => P.push(...p));
  for (let i = 1; i < pts.length; i++) idx.push(0, i, i + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(idx); g.computeVertexNormals();
  return { bone, skin: g };
}

const cache = new Map();
export function buildFoe(i) {
  if (cache.has(i)) return cache.get(i);
  const d = FOES[i], mat = makeSkin(d.skin, { vertexColors: true, wobble: d.wob });
  mat.userData.u.uC.value.multiplyScalar(d.skin.glow ?? 1);
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
  const add = (geo, to) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; to.add(m); return m; };
  add(sdfGeo(d.body()), inner);
  const lid = makeSkin({ ...d.skin, a: '#555', b: '#777', crack: '#000' });
  lid.color.set('#ffffff'); { const c = new THREE.Color(d.body().prims[0].col); lid.userData.u.uA.value.copy(c).multiplyScalar(0.6); lid.userData.u.uB.value.copy(c); }
  const eyes = [];
  for (const [x, y, z, r] of d.eyes) for (const s of x ? [-1, 1] : [0]) {
    const e = makeEye(r, d.iris, lid, 0.35); e.position.set(x * s, y, z); e.userData.side = s; e.userData.lid(0.8, s); inner.add(e); eyes.push(e);
  }
  for (const [x, y, z, r, h, up] of d.teeth || []) for (const s of x ? [-1, 1] : [1]) inner.add(tooth(x * s, y, z, r, h, up));
  const arms = [];
  if (d.arm) { const ag = sdfGeo(d.arm.d); for (const s of [1, -1]) { const a = new THREE.Group(); a.position.set(d.arm.at[0] * s, d.arm.at[1], d.arm.at[2]); a.scale.x = s; add(ag, a); inner.add(a); arms.push(a); } }
  const wings = [];
  if (d.wings) {
    const w = wingGeo(), sk = new THREE.MeshPhysicalMaterial({ color: '#8f2410', roughness: 0.55, side: THREE.DoubleSide, emissive: '#5a1000', emissiveIntensity: 0.7 });
    for (const s of [1, -1]) { const a = new THREE.Group(); a.position.set(0.35 * s, 1.75, -0.4); a.scale.x = s; add(w.bone, a); const f = new THREE.Mesh(w.skin, sk); f.castShadow = true; a.add(f); inner.add(a); wings.push(a); }
  }
  inner.scale.setScalar(d.size);
  const box = new THREE.Box3().setFromObject(inner);
  const o = { def: d, group: g, inner, mat, lid, eyes, arms, wings, height: box.max.y };
  cache.set(i, o);
  return o;
}
