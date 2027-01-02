// 見た目: もの・地面・あな・怪獣（画像ファイルなし）
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TYPES } from './things.js';
import { HALF } from './world.js';
const C = (c) => new THREE.Color(c), HP = Math.PI / 2;
export const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0 });
function part(p) {
  const k = p[0]; let g, i;
  if (k === 'b') { g = new THREE.BoxGeometry(p[1], p[2], p[3]); i = 4; } else if (k === 'r') { g = new RoundedBoxGeometry(p[1], p[2], p[3], 2, Math.min(p[1], p[2], p[3]) * 0.24); i = 4; }
  else if (k === 'c') { g = new THREE.CylinderGeometry(p[1], p[2], p[3], p[1] > 1 ? 28 : 14); i = 4; } else if (k === 's') { g = new THREE.SphereGeometry(1, p[1] > 1 ? 24 : 14, p[1] > 1 ? 16 : 10).scale(p[1], p[2], p[3]); i = 4; }
  else if (k[0] === 'o') { g = new THREE.ConeGeometry(p[1], p[2], +k[1] || 16); i = 3; } else if (k === 't') { g = new THREE.TorusGeometry(p[1], p[2], 8, p[1] > 1 ? 40 : 18).rotateX(HP); i = 3; }
  const [x, y, z, col, rx = 0, ry = 0, rz = 0] = p.slice(i); g = g.index ? g.toNonIndexed() : g; for (const a of Object.keys(g.attributes)) if (a !== 'position' && a !== 'normal') g.deleteAttribute(a);
  g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz))); g.translate(x, y, z); const c = C(col), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let q = 0; q < n; q++) a.set([c.r, c.g, c.b], q * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
}
export const build = (parts) => mergeGeometries(parts.map(part));
const geos = {}; export const geo = (id) => (geos[id] ||= build(TYPES[id][2]));

export function groundTex(D) {
  const S = 2048, W = HALF * 2 + 24, k = S / W, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), X = (x) => (x + W / 2) * k; g.fillStyle = D.ground; g.fillRect(0, 0, S, S);
  const dots = (cols, n, a, b) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.globalAlpha = 0.16 + Math.random() * 0.2; g.beginPath(); g.ellipse(Math.random() * S, Math.random() * S, a + Math.random() * b, a + Math.random() * b, 0, 0, 7); g.fill(); } g.globalAlpha = 1; };
  if (D.id === 'school') { dots(['#5fa834', '#86cc52'], 900, 6, 50); g.fillStyle = '#e9cf9a'; g.beginPath(); g.ellipse(X(0), X(0), 30 * k, 22 * k, 0, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 0.28 * k; for (const q of [0, 2.4, 4.8]) { g.beginPath(); g.ellipse(X(0), X(0), (28 - q) * k, (20 - q) * k, 0, 0, 7); g.stroke(); } g.beginPath(); g.arc(X(0), X(0), 4 * k, 0, 7); g.stroke(); }
  if (D.id === 'town') { dots(['#7f9274', '#a0b094'], 700, 8, 40); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2; for (let i = -HALF; i <= HALF; i += 3) { g.beginPath(); g.moveTo(X(i), 0); g.lineTo(X(i), S); g.moveTo(0, X(i)); g.lineTo(S, X(i)); g.stroke(); } }
  if (D.id === 'candy') { g.fillStyle = '#ffc2da'; for (let x = 0; x < 24; x++) for (let y = 0; y < 24; y++) if ((x + y) % 2) g.fillRect((x * S) / 24, (y * S) / 24, S / 24, S / 24); for (let i = 0; i < 1500; i++) { g.save(); g.translate(Math.random() * S, Math.random() * S); g.rotate(Math.random() * 6); g.fillStyle = ['#ff6fa8', '#6fd0ff', '#ffd23c', '#8ff0a0', '#b59aff'][i % 5]; g.fillRect(-7, -2.5, 14, 5); g.restore(); } }
  if (D.id === 'space') { dots(['#4a3b78', '#6e5ca3'], 900, 8, 60); for (let i = 0; i < 90; i++) { const x = Math.random() * S, y = Math.random() * S, r = 10 + Math.random() * 46; g.fillStyle = 'rgba(30,18,66,.55)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(190,170,240,.5)'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, r, 0.4, 3.4); g.stroke(); } }
  const rc = D.id === 'candy' ? '#8a5233' : '#5b6270'; for (const q of D.roads) { g.fillStyle = D.id === 'candy' ? '#fff' : '#dcdfe4'; g.fillRect(X(q - 4), 0, 8 * k, S); g.fillRect(0, X(q - 4), S, 8 * k); } for (const q of D.roads) { g.fillStyle = rc; g.fillRect(X(q - 3.4), 0, 6.8 * k, S); g.fillRect(0, X(q - 3.4), S, 6.8 * k); } g.fillStyle = '#fff'; for (const q of D.roads) for (let p = -HALF - 12; p < HALF + 12; p += 4) { if (D.roads.some((w) => Math.abs(p + 1 - w) < 5)) continue; g.fillRect(X(q - 0.12), X(p), 0.24 * k, 2 * k); g.fillRect(X(p), X(q - 0.12), 2 * k, 0.24 * k); }
  g.strokeStyle = D.ground; g.lineWidth = 8; g.strokeRect(0, 0, S, S); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export const hole = { value: new THREE.Vector3(0, 0, 1) }, time = { value: 0 }, rain = { value: 0 };
export function makeGround() {
  const W = HALF * 2 + 24, g = new THREE.PlaneGeometry(900, 900).rotateX(-HP), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / W + 0.5, 0.5 - p.getZ(i) / W);
  const m = new THREE.MeshStandardMaterial({ roughness: 0.95 }); m.onBeforeCompile = (s) => { s.uniforms.uH = hole; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wp;').replace('#include <fog_vertex>', '#include <fog_vertex>\nwp=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 wp;uniform vec3 uH;').replace('void main() {', 'void main() {\nif(distance(wp.xz,uH.xy)<uH.z) discard;'); };
  const e = new THREE.Mesh(g, m); e.receiveShadow = true; return e;
}
// あな: 壁・底のうずまき・光るふち・目
export function makeHole() {
  const G = new THREE.Group(), wall = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.82, 2.4, 56, 1, true).translate(0, -1.2, 0), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { t: time, k: rain }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform float t,k;vec3 hue(float h){return .55+.45*cos(6.283*(h+vec3(0.,.33,.67)));}void main(){float d=-p.y/2.4,a=atan(p.z,p.x);float s=smoothstep(.55,1.,sin(a*3.+d*11.-t*5.));vec3 c=mix(vec3(.32,.12,.75),vec3(.015,.0,.06),pow(d,.55));c+=s*mix(vec3(.25,.15,.9),hue(a/6.283+t*.5),k)*(1.-d)*.5;gl_FragColor=vec4(c,1.);}' }));
  const bot = new THREE.Mesh(new THREE.CircleGeometry(0.84, 40).rotateX(-HP).translate(0, -2.38, 0), new THREE.MeshBasicMaterial({ color: '#05010f' }));
  const rim = new THREE.Mesh(new THREE.RingGeometry(0.97, 1.13, 72).rotateX(-HP), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: time, k: rain }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform float t,k;vec3 hue(float h){return .55+.45*cos(6.283*(h+vec3(0.,.33,.67)));}void main(){float a=atan(p.z,p.x),r=(length(p.xz)-.97)/.16;vec3 c=mix(vec3(.55,.3,1.),hue(a/6.283*2.-t*1.2),k);gl_FragColor=vec4(c*(1.3+k*.7),smoothstep(1.,.35,r));}' })); rim.position.y = 0.02; rim.renderOrder = 2;
  const eyes = new THREE.Group(); G.pup = []; for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.27, 22, 16), new THREE.MeshStandardMaterial({ color: '#fff', roughness: 0.2 })), b = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 12), new THREE.MeshStandardMaterial({ color: '#150a2e', roughness: 0.15 })), h = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff' })); e.position.set(s * 0.31, 0.3, -1.02); b.position.set(0, 0.03, 0.165); h.position.set(0.05, 0.1, 0.3); e.add(b, h); e.castShadow = true; eyes.add(e); G.pup.push(b); } G.eyes = eyes; G.rim = rim; G.add(wall, bot, rim, eyes); return G;
}
export function makeSky(a, b) { const m = new THREE.Mesh(new THREE.SphereGeometry(420, 24, 14), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { a: { value: C(a) }, b: { value: C(b) } }, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.0,.5,p.y)),1.);\n#include <colorspace_fragment>\n}' })); m.frustumCulled = false; m.renderOrder = -1; return m; }
// 怪獣（高さ 約10）
export function makeBoss([c, belly, horn], kind) {
  const G = new THREE.Group(), M = (parts) => { const m = new THREE.Mesh(build(parts), mat.clone()); m.castShadow = true; return m; };
  const spikes = Array.from({ length: 5 }, (_, i) => ['o', 0.7, 1.6, 0, 9.6 - i * 1.7, -1.9 - Math.sin((i / 4) * 2.6) * 1.9, horn, -0.5 - i * 0.28]);
  const body = M([['s', 3.9, 4, 3.5, 0, 4, 0, c], ['s', 2.8, 3, 1.3, 0, 3.7, 2.55, belly], ['s', 2.9, 2.5, 2.6, 0, 8, 0.2, c], ['o', 0.6, 1.9, 1.7, 10.6, 0, horn, 0, 0, -0.4], ['o', 0.6, 1.9, -1.7, 10.6, 0, horn, 0, 0, 0.4], ...spikes, ['s', 1.5, 0.9, 2, 2, 0.7, 0.8, c], ['s', 1.5, 0.9, 2, -2, 0.7, 0.8, c], ['s', 1.2, 1.1, 2.6, 0, 1.2, -3.8, c], ['s', 0.7, 0.7, 1.6, 0, 1.6, -6, horn],
    ...[-1, 1].flatMap((s) => [['s', 0.95, 1, 0.5, s * 1.15, 8.5, 2.25, '#fff'], ['s', 0.45, 0.55, 0.3, s * 1, 8.4, 2.68, '#1a1024'], ['b', 1.7, 0.4, 0.4, s * 1.2, 9.45, 2.4, horn, 0, 0, s * 0.4]]), ['s', 1.55, 0.6, 0.5, 0, 6.85, 2.4, '#5a1030'], ...[-0.9, -0.3, 0.3, 0.9].map((x) => ['o', 0.24, 0.55, x, 7.1, 2.75, '#fff', Math.PI]),
    ...(kind === 1 ? [['c', 1.5, 1.2, 1.3, 0, 10.9, 0, '#7d8794'], ['c', 1.7, 1.7, 0.25, 0, 11.6, 0, '#5b6270']] : kind === 2 ? [['o', 0.8, 2.6, 0, 11.3, 0, '#fff', 0, 0, 0.2]] : kind === 3 ? [['t', 1.5, 0.3, 0, 10.9, 0, '#ffc928'], ...[0, 1, 2, 3, 4].map((i) => ['o', 0.45, 1.3, Math.cos(i * 1.257) * 1.4, 11.5, Math.sin(i * 1.257) * 1.4, '#ffc928'])] : [['b', 2.4, 0.2, 1.7, 0, 10.6, 0.1, '#fff', 0, 0.3]])]);
  const arm = (s) => { const a = M([['s', 0.95, 2, 0.95, 0, -1.5, 0, c], ['s', 1.05, 0.9, 1.05, 0, -3.1, 0.2, c], ...[-0.5, 0, 0.5].map((x) => ['o', 0.22, 0.8, x, -3.8, 0.5, '#fff', Math.PI])]); a.position.set(s * 3.5, 6, 0.6); a.rotation.z = s * 0.55; return a; }; G.L = arm(-1); G.R = arm(1); G.body = body; G.add(body, G.L, G.R); return G;
}
// ずかん用の小さな絵
export function thumbs() {
  const out = {}; let r; try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); } catch { return out; } r.setSize(112, 112, false); r.toneMapping = THREE.ACESFilmicToneMapping; const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(30, 1, 0.01, 300), l = new THREE.DirectionalLight('#fff', 3.2), m = new THREE.Mesh(undefined, mat.clone()); l.position.set(2, 4, 3); s.add(l, new THREE.HemisphereLight('#fff', '#aab', 1.6), m);
  for (const id in TYPES) { m.geometry = geo(id); m.geometry.computeBoundingSphere(); const b = m.geometry.boundingSphere, d = b.radius * 4; c.position.set(b.center.x + d * 0.5, b.center.y + d * 0.42, b.center.z + d * 0.76); c.lookAt(b.center); r.render(s, c); out[id] = r.domElement.toDataURL('image/png'); } r.dispose(); r.forceContextLoss(); return out;
}
