import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { World, R, CUP } from './physics.js';
import { HOLES, COURSES } from './holes.js';
import { Course, makeSky, THEME, ballTex } from './view.js';
import * as au from './audio.js';

const $ = (id) => document.getElementById(id), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const DEV = new URLSearchParams(location.search).has('dev'), COL = ['#ff3b3b', '#2f86ff', '#ffb800', '#23c55e'], KEY = 'dokkan-golf', MAX = 10;
let save = { n: 2, c: 0, best: {}, muted: false, seen: 0 }; try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {} const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
const show = (id, on = true) => $(id).classList.toggle('hide', !on), buzz = (p) => { try { navigator.vibrate?.(p); } catch {} };

// ---------- 描画 ----------
const canvas = $('c'); let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { show('title', false); show('nogl'); throw e; }
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, 1, 0.1, 1700), phone = Math.min(innerWidth, innerHeight) < 600;
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })), bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.3, 0.5, 1);
composer.addPass(new RenderPass(scene, cam)); composer.addPass(bloom); composer.addPass(new OutputPass()); let quality = 2;
function resize() { const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio || 1, [1, 1.4, 2][quality]); renderer.setPixelRatio(pr); renderer.setSize(w, h, false); composer.setPixelRatio(pr); composer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); fx && (fx.mat.uniforms.h.value = h * pr); }
const sun = new THREE.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 1, far: 170 }); const hemi = new THREE.HemisphereLight('#fff', '#555', 0.6); scene.add(sun, sun.target, hemi);

// ---------- 火花・紙ふぶき・衝撃波・軌跡 ----------
class Fx {
  constructor() {
    const n = (this.n = 1100); this.p = new Float32Array(n * 3); this.v = new Float32Array(n * 3); this.c = new Float32Array(n * 3); this.s = new Float32Array(n); this.a = new Float32Array(n); this.l = new Float32Array(n); this.m = new Float32Array(n).fill(1); this.g = new Float32Array(n); this.z = new Float32Array(n); this.i = 0;
    const g = (this.geo = new THREE.BufferGeometry()); for (const [k, a, d] of [['position', this.p, 3], ['color', this.c, 3], ['size', this.s, 1], ['alpha', this.a, 1]]) g.setAttribute(k, new THREE.BufferAttribute(a, d).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { h: { value: 800 } }, vertexShader: 'attribute float size,alpha;attribute vec3 color;varying vec4 c;uniform float h;void main(){c=vec4(color,alpha);vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=min(160.,size*h/-m.z);gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float k=pow(max(0.,1.-d),1.7);gl_FragColor=vec4(c.rgb*2.*k*c.a+vec3(k*k*k*c.a),1.);}' });
    const pts = new THREE.Points(g, this.mat); pts.frustumCulled = false; scene.add(pts);
    this.rings = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.84, 1, 56), new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: 0 })); m.visible = false; scene.add(m); return m; }); this.ri = 0;
    const N = (this.N = 260); this.conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.34, 0.22), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.6, emissive: '#fff', emissiveIntensity: 0.12 }), N); this.conf.frustumCulled = false; this.q = Array.from({ length: N }, () => ({ p: V(0, -99, 0), v: V(), r: new THREE.Euler(), w: V(), l: 0 })); this.o = new THREE.Object3D(); this.o.scale.setScalar(0); this.o.updateMatrix(); for (let i = 0; i < N; i++) { this.conf.setMatrixAt(i, this.o.matrix); this.conf.setColorAt(i, new THREE.Color(['#ff3b3b', '#2f86ff', '#ffd23c', '#23c55e', '#ff6fd0', '#ffffff'][i % 6])); } scene.add(this.conf); this.ci = 0;
    this.deb = Array.from({ length: 36 }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.9), new THREE.MeshStandardMaterial({ color: '#c98d4b', roughness: 0.8 })); m.visible = false; m.castShadow = true; m.userData = { v: V(), l: 0 }; scene.add(m); return m; }); this.di = 0;
  }
  spark(p, col, n = 20, sp = 5, size = 0.3, life = 0.6, g = 6) { const c = new THREE.Color(col); for (let k = 0; k < n; k++) { const i = (this.i = (this.i + 1) % this.n), j = i * 3, a = Math.random() * 6.283, u = Math.random() * 2 - 1, r = Math.sqrt(1 - u * u), q = sp * (0.3 + Math.random() * 0.9); this.p[j] = p.x; this.p[j + 1] = p.y; this.p[j + 2] = p.z; this.v[j] = Math.cos(a) * r * q; this.v[j + 1] = u * q + sp * 0.3; this.v[j + 2] = Math.sin(a) * r * q; this.c[j] = c.r; this.c[j + 1] = c.g; this.c[j + 2] = c.b; this.l[i] = this.m[i] = life * (0.5 + Math.random() * 0.7); this.g[i] = g; this.z[i] = size * (0.6 + Math.random() * 0.8); } }
  ring(p, col, size, t = 0.5, flat = true) { const m = this.rings[(this.ri = (this.ri + 1) % 6)]; m.visible = true; m.position.copy(p); if (flat) m.rotation.set(-Math.PI / 2, 0, 0); else m.quaternion.copy(cam.quaternion); m.material.color.set(col).multiplyScalar(1.6); m.userData = { t: 0, d: t, s: size }; }
  confetti(p, n = 130, sp = 11) { for (let k = 0; k < n; k++) { const q = this.q[(this.ci = (this.ci + 1) % this.N)]; q.p.copy(p); q.v.set((Math.random() - 0.5) * sp, sp * (0.7 + Math.random() * 0.8), (Math.random() - 0.5) * sp); q.w.set(Math.random() * 12, Math.random() * 12, Math.random() * 12); q.l = 3.6; } }
  wood(p, v) { for (let k = 0; k < 9; k++) { const m = this.deb[(this.di = (this.di + 1) % 36)]; m.visible = true; m.position.copy(p).add(V((Math.random() - 0.5) * 1.4, Math.random() * 1.4, (Math.random() - 0.5) * 1.4)); m.rotation.set(Math.random() * 6, Math.random() * 6, 0); m.userData.v.set((Math.random() - 0.5) * 9 + v.vx * 0.4, 4 + Math.random() * 6, (Math.random() - 0.5) * 9 + v.vz * 0.4); m.userData.l = 1.5; } }
  update(dt) {
    for (let i = 0; i < this.n; i++) { if (this.l[i] <= 0) { this.a[i] = this.s[i] = 0; continue; } this.l[i] -= dt; const j = i * 3, k = Math.max(0, this.l[i] / this.m[i]); this.v[j + 1] -= this.g[i] * dt; for (let q = 0; q < 3; q++) this.p[j + q] += this.v[j + q] * dt; this.a[i] = Math.min(1, k * 1.6); this.s[i] = this.z[i] * (0.35 + 0.65 * k); } for (const k in this.geo.attributes) this.geo.attributes[k].needsUpdate = true;
    for (const m of this.rings) if (m.visible) { const u = m.userData; u.t += dt; const k = u.t / u.d; if (k >= 1) { m.visible = false; continue; } m.scale.setScalar(0.2 + u.s * (1 - (1 - k) ** 3)); m.material.opacity = (1 - k) * 0.9; }
    for (let i = 0; i < this.N; i++) { const q = this.q[i]; if (q.l <= 0) continue; q.l -= dt; q.v.y = Math.max(-3.2, q.v.y - 14 * dt); q.v.x *= 1 - dt * 0.9; q.v.z *= 1 - dt * 0.9; q.p.addScaledVector(q.v, dt); q.r.x += q.w.x * dt; q.r.y += q.w.y * dt; this.o.position.copy(q.p); this.o.rotation.copy(q.r); this.o.scale.setScalar(Math.min(1, Math.max(0, q.l * 2))); this.o.updateMatrix(); this.conf.setMatrixAt(i, this.o.matrix); } this.conf.instanceMatrix.needsUpdate = true;
    for (const m of this.deb) if (m.visible) { const u = m.userData; u.l -= dt; u.v.y -= 22 * dt; m.position.addScaledVector(u.v, dt); m.rotation.x += dt * 9; m.rotation.z += dt * 7; m.scale.setScalar(Math.min(1, u.l * 2)); if (u.l <= 0) m.visible = false; }
  }
}
const fx = new Fx();
class Trail { constructor() { this.n = 46; this.pt = []; const g = (this.g = new THREE.BufferGeometry()); this.P = new Float32Array(this.n * 6); this.A = new Float32Array(this.n * 2); g.setAttribute('position', new THREE.BufferAttribute(this.P, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('a', new THREE.BufferAttribute(this.A, 1).setUsage(THREE.DynamicDrawUsage)); const ix = []; for (let i = 0; i < this.n - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(ix); this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color() } }, vertexShader: 'attribute float a;varying float k;void main(){k=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: 'varying float k;uniform vec3 c;void main(){gl_FragColor=vec4((c*1.5+vec3(k*k*.6))*k*.8,1.);}' }); const q = new THREE.Mesh(g, this.m); q.frustumCulled = false; scene.add(q); }
  reset(col) { this.pt = []; if (col) this.m.uniforms.c.value.set(col); } add(p, w) { this.pt.unshift({ p: p.clone(), w }); if (this.pt.length > this.n) this.pt.pop(); }
  draw() { const d = V(), s = V(), c = V(); for (let i = 0; i < this.n; i++) { const q = this.pt[Math.min(i, this.pt.length - 1)], r = this.pt[Math.min(i + 1, this.pt.length - 1)]; if (!q) { this.A[i * 2] = this.A[i * 2 + 1] = 0; continue; } if (i < this.pt.length - 1) { d.subVectors(q.p, r.p); c.subVectors(cam.position, q.p); s.crossVectors(d, c).normalize(); } const k = 1 - i / this.n, w = q.w * k; this.P.set([q.p.x + s.x * w, q.p.y + s.y * w, q.p.z + s.z * w, q.p.x - s.x * w, q.p.y - s.y * w, q.p.z - s.z * w], i * 6); this.A[i * 2] = this.A[i * 2 + 1] = i < this.pt.length - 1 ? k * Math.min(1, q.w * 3) : 0; } this.g.attributes.position.needsUpdate = this.g.attributes.a.needsUpdate = true; } }
const trail = new Trail();

// ---------- 予測線 ----------
const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff', toneMapped: false }), 40), land = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffe23c', transparent: true, opacity: 0.95, depthTest: false })); dots.frustumCulled = false; dots.visible = land.visible = false; land.renderOrder = 3; scene.add(dots, land);
const arrow = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-0.35, 1.1], [-0.35, 2.3], [-0.85, 2.3], [0, 3.5], [0.85, 2.3], [0.35, 2.3], [0.35, 1.1]].map((p) => new THREE.Vector2(...p)))).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.95, depthTest: false, side: THREE.DoubleSide })); arrow.renderOrder = 3; arrow.visible = false; scene.add(arrow);

// ---------- 状態 ----------
const G = { mode: 'title', players: [], list: [], hi: 0, cur: 0, world: null, course: null, yaw: 0, loft: 1, pull: null, t: 0, shot: null, combo: 0, coinN: 0 };
let slow = 1, slowT = 0, stop = 0, shake = 0, flashA = 0, manual = DEV, sky = null, env = null;
const balls = []; const ballMat = COL.map((c, i) => new THREE.MeshPhysicalMaterial({ roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15, emissive: c, emissiveIntensity: 0.08 }));
COL.forEach((c, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(R, 36, 24), ballMat[i]); m.castShadow = true; m.visible = false; scene.add(m); balls.push(m); });
const halo = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.9, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.9, depthWrite: false })); halo.visible = false; scene.add(halo);
const clock = { now: 0, waits: [] }, wait = (s) => new Promise((r) => clock.waits.push({ t: clock.now + s, r }));
let run = 0; // 途中でタイトルへ戻ったとき、古い進行を止めるための番号
class Quit extends Error {} const pause = async (s, id) => { await wait(s); if (id !== run) throw new Quit(); };

let callT = 0, callD = 1; function call(t, col = '#fff', d = 1.2, sub = '') { const e = $('call'); e.children[0].textContent = t; e.children[0].style.color = col; e.children[0].style.fontSize = t.length > 7 ? `min(${88 / t.length}vw, ${Math.round(700 / t.length)}px)` : ''; e.children[1].textContent = sub; callT = callD = d; }
const nums = []; function num(p, t, col = '#fff', big = false) { const e = document.createElement('div'); e.className = 'n' + (big ? ' big' : ''); e.textContent = t; e.style.color = col; $('nums').append(e); nums.push({ e, p: V(p.x, p.y, p.z), t: 0 }); if (nums.length > 14) nums.shift().e.remove(); }
const hint = (t) => { $('hint').textContent = t; };
const pv = (b) => V(b.x, b.y, b.z);

// ---------- コースの読み込み ----------
function loadHole(i) {
  G.course?.free(); const w = (G.world = new World(i)), T = THEME[w.def.theme]; G.course = new Course(scene, w, phone);
  if (!sky || sky.userData !== w.def.theme) { if (sky) { scene.remove(sky); sky.geometry.dispose(); sky.material.dispose(); } sky = makeSky(T); sky.userData = w.def.theme; sky.frustumCulled = false; sky.renderOrder = -1; const s2 = new THREE.Scene(), m = new THREE.Mesh(sky.geometry, sky.material.clone()); s2.add(m); const g = new THREE.Mesh(new THREE.CircleGeometry(700, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: { island: '#2f7f86', canyon: '#7a2f18', neon: '#1a0a3a' }[w.def.theme] })); g.position.y = -12; s2.add(g); const pm = new THREE.PMREMGenerator(renderer); env?.dispose(); env = pm.fromScene(s2, 0.01, 1, 1000); pm.dispose(); m.material.dispose(); scene.environment = env.texture; scene.add(sky); }
  scene.environmentIntensity = T.amb; scene.fog = new THREE.Fog(T.hor, T.fog[0], T.fog[1]); renderer.toneMappingExposure = T.exp; sun.color.set(T.sunC); sun.intensity = T.sunI; hemi.color.set(T.mid); hemi.groundColor.set(T.rough); hemi.intensity = w.void ? 1 : 0.5; bloom.strength = w.void ? 0.55 : 0.22; bloom.threshold = w.void ? 0.85 : 1.1; au.music(w.def.theme);
}
const par = () => G.world.def.par;

// ---------- カメラ ----------
const C = { p: V(0, 20, 30), l: V(), fov: 55, k: 4, tp: V(), tl: V(), tf: 55, head: 0 };
function aimCam(snap) {
  const b = G.players[G.cur].b, pl = G.pull?.p || 0, off = G.pull ? clamp(G.pull.off, -1.5, 1.5) * 0.55 : 0, y = G.yaw + off, far = (G.loft ? 8.5 + pl * 9 : 8 + pl * 4.5) * (cam.aspect < 0.8 ? 1.2 : 1), up = G.loft ? 4.2 + pl * 8 : 4 + pl * 3; C.tp.set(b.x + Math.sin(y) * far, b.y + up, b.z + Math.cos(y) * far); C.tl.set(b.x - Math.sin(y) * (4 + pl * 15), b.y + 0.4 + (G.loft ? pl * 2 : 0), b.z - Math.cos(y) * (4 + pl * 15)); C.tf = 55; C.k = 5; if (snap) { C.p.copy(C.tp); C.l.copy(C.tl); } C.head = y;
}
function flyCam(b, dt) {
  const sp = Math.hypot(b.vx, b.vz); if (sp > 1.5) { const h = Math.atan2(-b.vx, -b.vz); let d = h - C.head; d = Math.atan2(Math.sin(d), Math.cos(d)); C.head += d * Math.min(1, dt * (b.gnd ? 1.6 : 2.6)); }
  const w = G.world, dc = Math.hypot(b.x - w.cup.x, b.z - w.cup.z), near = b.gnd && dc < 7 && sp < 9, D = near ? 6.5 : 9 + Math.min(4, sp * 0.1), U = near ? 3.2 : 4.2 + (b.gnd ? 0 : 1.2); C.tp.set(b.x + Math.sin(C.head) * D, b.y + U, b.z + Math.cos(C.head) * D); C.tl.set(b.x - Math.sin(C.head) * 3, b.y + 0.5, b.z - Math.cos(C.head) * 3); if (near) C.tl.lerp(V(w.cup.x, w.cup.y, w.cup.z), 0.5); C.tf = 55 + clamp((sp - 16) * 0.9, 0, 20); C.k = near ? 3.5 : 6;
}
function stepCam(dt) {
  const k = 1 - Math.exp(-dt * C.k); C.p.lerp(C.tp, k); C.l.lerp(C.tl, 1 - Math.exp(-dt * C.k * 1.5)); C.fov = lerp(C.fov, C.tf, 1 - Math.exp(-dt * 5)); cam.position.copy(C.p); if (G.world) { const h = G.world.height(C.p.x, C.p.z) + 1.4; if (cam.position.y < h) cam.position.y = h; }
  if (shake > 0) { cam.position.x += (Math.random() - 0.5) * shake; cam.position.y += (Math.random() - 0.5) * shake; shake = Math.max(0, shake - dt * 2.6); } cam.lookAt(C.l); const f = cam.aspect < 0.8 ? C.fov + 9 : C.fov; if (Math.abs(cam.fov - f) > 0.01) { cam.fov = f; cam.updateProjectionMatrix(); }
}

// ---------- HUD ----------
const chipName = (i) => i + 1 + 'P';
function hud() {
  const w = G.world; $('holeN').textContent = `${G.hi + 1}ばんホール`; $('holeT').textContent = `${w.def.name}・パー${w.def.par}`;
  $('chips').replaceChildren(...G.players.map((p, i) => { const d = document.createElement('div'), b = document.createElement('i'), s = document.createElement('span'), u = document.createElement('u'); b.textContent = i + 1; b.style.background = COL[i]; s.textContent = `${p.s}打`; u.textContent = `●${p.coins}`; d.append(b, s, u); d.className = (i === G.cur && !p.done ? 'on ' : '') + (p.done ? 'done' : ''); return d; }));
}
function clubs() { for (const b of $('clubs').children) b.classList.toggle('on', +b.dataset.l === G.loft); }

// ---------- ゲームの流れ ----------
async function startGame(n, list, resume) {
  const id = ++run; au.unlock(); au.sfx.tap(); show('title', false); show('home'); G.list = list;
  G.players = resume ? resume.players.map((p) => ({ ...p })) : Array.from({ length: n }, () => ({ scores: [], coins: 0 })); G.hi = resume ? resume.hi : 0;
  try { for (; G.hi < list.length; G.hi++) { await playHole(list[G.hi], id); save.run = { players: G.players.map((p) => ({ scores: [...p.scores], coins: p.coins })), hi: G.hi + 1, list, c: save.c }; if (G.hi + 1 >= list.length) save.run = null; store(); await scoreBoard(id, G.hi + 1 >= list.length); } goTitle(); } catch (e) { if (!(e instanceof Quit)) throw e; }
}
async function playHole(i, id) {
  loadHole(i); const w = G.world; G.players.forEach((p, k) => { Object.assign(p, { s: 0, coins0: p.coins, done: false, b: w.ball(0, 0), start: false, off: {} }); p.b.on = false; balls[k].visible = false; }); G.cur = G.hi % G.players.length; G.mode = 'intro'; save.run = { players: G.players.map((p) => ({ scores: [...p.scores], coins: p.coins })), hi: G.hi, list: G.list, c: save.c }; store(); hud(); show('hud', false); trail.reset();
  // コース紹介: カップからティーまで飛ぶ
  const W = w.def.way.flat(), path = [[w.cup.x, w.cup.z], ...[...W].reverse().filter((p, k, a) => k === 0 || p !== a[k - 1]), [0, 2]].map(([x, z]) => V(x, Math.max(0, w.height(x, z)), z)); G.intro = { c: new THREE.CatmullRomCurve3(path, false, 'centripetal'), t: 0, d: 2.6 + w.def.par * 0.5 }; { const d = path[1].clone().sub(path[0]).setY(0).normalize(); C.p.copy(path[0]).add(V(d.x * 24 + 6, 15, d.z * 24)); } C.l.copy(path[0]); C.fov = C.tf = 60; call(w.def.name, '#ffd23c', 2.4, `${G.hi + 1}ばんホール ・ パー${w.def.par}`); au.sfx.turn();
  while (G.intro.t < 1) await pause(0.03, id); show('hud');
  while (G.players.some((p) => !p.done)) { const p = G.players[G.cur]; if (!p.done) await turn(p, id); do G.cur = (G.cur + 1) % G.players.length; while (G.players[G.cur].done && G.players.some((q) => !q.done)); }
  G.players.forEach((p) => p.scores.push(p.s));
}
function aimAt(b) { const t = G.world.target(b.x, b.z); return Math.atan2(b.x - t.x, b.z - t.z); }
async function turn(p, id) {
  const w = G.world, i = G.cur, b = p.b; if (!p.start) { p.start = true; b.on = true; w.place(b, 0, 0); b.lie = [0, 0]; const other = G.players.some((q) => q !== p && q.b.on && !q.b.in && Math.hypot(q.b.x, q.b.z) < 1.2); if (other) w.place(b, 1.5, 0); }
  for (const o of w.obj) o.off = p.off[o.id] && o.t === 'coin' ? 1 : 0; // コインは1人ずつ、木箱やばくだんは毎回もどる
  for (const q of G.players) q.spot = [q.b.x, q.b.z]; const t = w.target(b.x, b.z), D = Math.hypot(t.x - b.x, t.z - b.z), cup = Math.hypot(w.cup.x - b.x, w.cup.z - b.z);
  G.yaw = aimAt(b); G.loft = cup < 15 || (D < 24 && cup > 30) ? 0 : 1; G.pull = null; G.combo = 0; G.coinN = 0; clubs(); hud(); trail.reset(COL[i]); G.mode = 'ready'; aimCam(); C.k = 3.2;
  if (G.players.length > 1) { call(`${chipName(i)}の ばん！`, COL[i], 1.1); au.sfx.turn(); } await pause(G.players.length > 1 ? 0.9 : 0.35, id);
  G.mode = 'aim'; $('clubs').classList.remove('off'); hint(save.seen < 3 ? 'ゆびで うしろに ひっぱって はなす！' : ''); $('dist').textContent = `のこり ${Math.round(w.left(b.x, b.z))}m`;
  G.shot = null; while (!G.shot) await pause(0.02, id);
  p.s++; hud(); G.mode = 'fly'; $('clubs').classList.add('off'); hint(save.seen < 3 ? 'タップで ターボ！ よこなぞりで まがる' : ''); save.seen++; store(); show('turbo'); $('hud').classList.add('fly'); const from = [b.x, b.z]; let t0 = clock.now;
  while (G.players.some((q) => q.b.on && !q.b.in && !q.b.rest) && clock.now - t0 < 22) await pause(0.02, id);
  show('turbo', false); $('hud').classList.remove('fly'); hint(''); $('speed').style.opacity = 0; for (const o of w.obj) if (o.t === 'coin' && o.off) p.off[o.id] = 1;
  // 落ちたボールをもどす
  for (const q of G.players) if (q.b.fell) { q.b.fell = false; if (q === p) { p.s++; hud(); call('ポチャン…', '#8fd8ff', 1.2, '1打 ふえて もとの ばしょから'); await pause(1.1, id); w.place(b, ...from); } else w.place(q.b, ...q.spot); }
  for (const q of G.players) if (q.b.in && !q.done) { q.done = true; await holed(q, q !== p, id); }
  const bonus = Math.floor(G.combo / 5); if (G.combo >= 3 && !b.in) { call(`${G.combo}コンボ！`, '#ffd23c', 1, bonus ? `コイン +${bonus}` : ''); } p.coins += bonus; hud();
  if (!p.done && p.s >= MAX) { p.done = true; p.s = MAX; b.on = false; balls[i].visible = false; call('ギブアップ', '#b9c6de', 1.1, `${MAX}打で おしまい`); await pause(1, id); } else if (!p.done) await pause(G.combo >= 3 ? 0.9 : 0.45, id); hud();
}
async function holed(q, lucky, id) {
  const i = G.players.indexOf(q), d = q.s - par(), one = q.s === 1, w = G.world, c = V(w.cup.x, w.cup.y + 0.5, w.cup.z), lv = one ? 4 : d <= -2 ? 3 : d < 0 ? 2 : 1, nm = one ? 'ホールインワン！！' : d <= -3 ? 'アルバトロス！！' : d === -2 ? 'イーグル！！' : d === -1 ? 'バーディー！' : d === 0 ? 'パー！' : d === 1 ? 'ボギー' : 'カップイン！';
  G.mode = 'cup'; G.orbit = { a: C.head, c, t: 0, hi: one }; G.course.lift = 0; const add = one ? 10 : d <= -2 ? 5 : d < 0 ? 3 : 0; q.coins += add; hud(); au.sfx.cup(lv); call(nm, one ? '#ffe23c' : lv > 1 ? '#ff7ac0' : '#fff', one ? 3.2 : 2, [lucky ? `${chipName(i)} ラッキー！` : `${q.s}打`, add ? `コイン +${add}` : ''].filter(Boolean).join('・')); buzz(one ? [60, 40, 60, 40, 200] : 60);
  fx.confetti(c, 60 + lv * 45, 9 + lv * 1.6); fx.ring(c, COL[i], 5 + lv * 2, 0.7); fx.spark(c, '#ffd23c', 40 + lv * 30, 8 + lv * 2, 0.5, 1, 7); shake = 0.15 * lv; flashA = 0.09 * lv; if (one) { slow = 0.35; slowT = 0.9; }
  const col = ['#ff5a7a', '#ffd23c', '#5ad1ff', '#8dff6a', '#ff8cf0']; for (let k = 0; k < lv * 3; k++) { await pause(0.17, id); if (lv > 1) { const p = V(c.x + (Math.random() - 0.5) * 24, c.y + 9 + Math.random() * 9, c.z + (Math.random() - 0.5) * 24); fx.spark(p, col[k % 5], 60, 12, 0.6, 1.1, 5); if (lv > 2) { shake = Math.max(shake, 0.2); } } } await pause(0.9, id); balls[i].visible = false; q.b.on = false;
}

// ---------- できごと ----------
function onEv(p, t, e) {
  const b = p.b, mine = p === G.players[G.cur], at = e && e.x !== undefined ? V(e.x, e.y ?? b.y, e.z) : pv(b), C2 = G.course, comb = (n = 1) => { G.combo += n; if (G.combo >= 2) num(at.clone().add(V(0, 1.6, 0)), `${G.combo}コンボ`, G.combo >= 10 ? '#ff5ad0' : G.combo >= 5 ? '#ffd23c' : '#fff', G.combo >= 5); };
  const coin = (n) => { G.players[G.cur].coins += n; hud(); };
  switch (t) {
    case 'land': au.sfx.land(e.v, e.s); if (e.v > 4) { fx.spark(V(b.x, b.y - R + 0.1, b.z), e.s === 'sand' ? '#ffe2a0' : G.world.void ? '#6ea8ff' : '#b8f08a', Math.min(26, e.v * 1.6), e.v * 0.35, 0.28, 0.45, 9); if (e.v > 11) { fx.ring(V(b.x, b.y - R + 0.15, b.z), '#ffffff', 3, 0.35); shake = Math.max(shake, 0.15); } } break;
    case 'coin': au.sfx.coin(G.coinN++); coin(1); fx.spark(at, '#ffd23c', 14, 4, 0.3, 0.45, 4); num(at, '+1', '#ffe23c'); buzz(8); break;
    case 'bumper': au.sfx.bumper(G.combo); C2.pop(e.id); comb(); coin(1); fx.ring(at.clone().add(V(0, 1, 0)), '#ff5a8a', 4, 0.35); fx.spark(pv(b), '#ffd23c', 26, 8, 0.4, 0.45, 6); shake = Math.max(shake, 0.28); stop = 0.045; buzz(20); break;
    case 'spring': au.sfx.spring(); C2.pop(e.id); comb(); fx.ring(at, '#35c6f0', 5, 0.45); call('びょーん！', '#6fe3ff', 0.7); shake = 0.25; buzz(25); break;
    case 'boost': au.sfx.boost(); C2.pop(e.id); comb(); fx.spark(pv(b), '#ff8a2b', 40, 8, 0.45, 0.5, 2); C.fov += 9; shake = Math.max(shake, 0.22); buzz(20); break;
    case 'ring': au.sfx.ring(G.combo); C2.pop(e.id); comb(2); coin(2); fx.ring(at, '#ffe23c', 7, 0.5, false); fx.spark(at, '#ffe23c', 50, 9, 0.45, 0.7, 2); C.fov += 7; slow = 0.45; slowT = 0.16; buzz(25); break;
    case 'crate': au.sfx.crate(); comb(); coin(1); fx.wood(at, b); fx.spark(at.clone().add(V(0, 1, 0)), '#ffce85', 20, 6, 0.35, 0.4, 8); shake = Math.max(shake, 0.25); stop = 0.03; buzz(20); break;
    case 'tnt': au.sfx.boom(); comb(3); coin(2); fx.spark(at, '#ff8a2b', 130, 17, 1.1, 0.9, 4); fx.spark(at, '#ffe23c', 60, 9, 0.8, 0.7, -2); fx.ring(at, '#ffb02e', 13, 0.6); fx.ring(at, '#fff', 8, 0.4, false); call('ドッカーン！', '#ff7a2b', 1); shake = 1; flashA = 0.55; stop = 0.1; slow = 0.35; slowT = 0.45; buzz([40, 20, 90]); break;
    case 'load': au.sfx.load(); C2.pop(e.id); call('はっしゃ よーい…', '#ffd23c', 0.8); break;
    case 'fire': au.sfx.boom(); comb(3); { const q = pv(b); fx.spark(q, '#ffb02e', 90, 13, 0.9, 0.7, 3); fx.ring(q, '#fff', 8, 0.45); } for (const o of G.world.obj) if (o.t === 'cannon' && Math.hypot(o.x - b.x, o.z - b.z) < 2) C2.pop(o.id); call('ドーン！', '#ff7a2b', 0.8); shake = 0.9; flashA = 0.4; buzz([50, 20, 60]); break;
    case 'warp': au.sfx.warp(); comb(2); fx.spark(at, '#6fe3ff', 60, 7, 0.5, 0.6, -3); flashA = 0.25; break; case 'warpout': fx.spark(pv(b), '#ff7ad8', 60, 8, 0.5, 0.6, 1); fx.ring(pv(b), '#ff7ad8', 5, 0.45); C.head = Math.atan2(-b.vx, -b.vz); break;
    case 'hit': au.sfx.hit(); fx.spark(pv(b), '#fff', 24, 7, 0.35, 0.4, 7); shake = 0.3; stop = 0.05; break; case 'wall': au.sfx.wall(); fx.spark(pv(b), '#6fd0ff', 10, 4, 0.3, 0.3, 3); break;
    case 'pin': au.sfx.pin(); comb(3); coin(3); call('ピン ちょくげき！', '#ffe23c', 0.9, 'コイン +3'); fx.spark(pv(b), '#fff', 40, 8, 0.4, 0.5, 5); slow = 0.4; slowT = 0.3; break;
    case 'out': au.sfx.out(); b.fell = true; balls[G.players.indexOf(p)].visible = false; if (!G.world.void) { const q = V(e.x, -1.4, e.z), l = G.world.def.theme === 'canyon'; fx.spark(q, l ? '#ff7a1f' : '#c8f4ff', 70, 9, 0.6, 0.8, 14); fx.ring(q, l ? '#ff8a2b' : '#dff8ff', 5, 0.8); } break;
    case 'cup': if (mine) shake = 0.2; break;
  }
}
function turbo() { const p = G.players[G.cur]; if (G.mode !== 'fly' || !G.world.turbo(p.b)) return; show('turbo', false); au.sfx.turbo(); const q = pv(p.b); fx.ring(q, '#fff', 6, 0.35, false); fx.spark(q, '#ff8a2b', 60, 10, 0.55, 0.5, 1); call('ターボ！', '#ff8a2b', 0.6); C.fov += 12; shake = 0.35; slow = 0.3; slowT = 0.12; G.fire = 1; buzz(40); }

// ---------- 入力: ひっぱって はなす ----------
const PT = { id: null, x0: 0, y0: 0, x: 0, y: 0, t: 0 };
const reach = () => Math.min(innerWidth, innerHeight) * (phone ? 0.52 : 0.36);
canvas.addEventListener('pointerdown', (e) => { au.unlock(); if (G.mode === 'intro') { G.intro.t = Math.max(G.intro.t, 0.999); return; } if (PT.id !== null) return; Object.assign(PT, { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: performance.now() }); try { canvas.setPointerCapture(e.pointerId); } catch {} });
canvas.addEventListener('pointermove', (e) => { if (e.pointerId !== PT.id) return; PT.x = e.clientX; PT.y = e.clientY; if (G.mode === 'aim') drag(); });
function drag() { const dx = PT.x - PT.x0, dy = PT.y - PT.y0, L = Math.hypot(dx, dy) / reach(); if (L < 0.06) { G.pull = null; aimUI(); return; } const old = G.pull?.p || 0; G.pull = { p: Math.min(1.1, L), off: Math.atan2(dx, dy) }; if (Math.floor(old * 14) !== Math.floor(G.pull.p * 14)) au.sfx.pull(G.pull.p); aimUI(); }
// 92%ふきんで はなすと ジャスト。ひっぱりすぎると ぶれる
const isJust = (p) => p >= 0.9 && p <= 0.99;
function aimUI() {
  const q = G.pull, s = $('sling'), pw = $('power'); s.style.opacity = q ? 1 : 0; pw.className = q ? 'on' + (isJust(q.p) ? ' just' : q.p > 0.99 ? ' over' : '') : ''; if (!q) { dots.visible = land.visible = arrow.visible = false; return; }
  const [l, a, b] = s.children; for (const [k, v] of [['x1', PT.x0], ['y1', PT.y0], ['x2', PT.x], ['y2', PT.y]]) l.setAttribute(k, v); a.setAttribute('cx', PT.x0); a.setAttribute('cy', PT.y0); b.setAttribute('cx', PT.x); b.setAttribute('cy', PT.y); pw.children[0].style.height = Math.min(100, (q.p / 1.1) * 101) + '%';
  const B = G.players[G.cur].b, yaw = G.yaw + q.off, r = G.world.preview(B, yaw, Math.min(1, q.p), G.loft), o = new THREE.Object3D(), n = Math.min(40, Math.ceil(r.pts.length / 3)); dots.visible = true; for (let i = 0; i < n; i++) { const p = r.pts[Math.min(r.pts.length - 1, i * 3 + 1)]; o.position.set(...p); o.scale.setScalar((1 - (i / n) * 0.45) * (1 + C.p.distanceTo(o.position) * 0.02)); o.updateMatrix(); dots.setMatrixAt(i, o.matrix); } dots.count = n; dots.instanceMatrix.needsUpdate = true; dots.material.color.set(isJust(q.p) ? '#ffe23c' : q.p > 0.99 ? '#ff6a4a' : '#ffffff');
  const e = r.land; land.visible = !!e; if (e) land.position.set(e[0], e[1] - R + 0.15, e[2]); arrow.visible = true; arrow.position.set(B.x, B.y - R + 0.25, B.z); arrow.rotation.y = yaw; arrow.scale.set(1, 1, 0.7 + q.p * 0.9); arrow.material.color.set(COL[G.cur]);
}
function release(e) {
  if (e.pointerId !== PT.id) return; PT.id = null; const quick = performance.now() - PT.t < 260 && Math.hypot(PT.x - PT.x0, PT.y - PT.y0) < 16; if (G.mode === 'fly') { G.players[G.cur].b.steer = 0; if (quick) turbo(); return; } if (G.mode !== 'aim' || !G.pull || e.type === 'pointercancel') { G.pull = null; aimUI(); return; }
  fire(G.yaw + G.pull.off, G.pull.p);
}
addEventListener('pointerup', release); addEventListener('pointercancel', release);
function fire(yaw, p) {
  const b = G.players[G.cur].b, just = isJust(p), over = p > 0.99, putt = G.loft === 0; G.pull = null; aimUI(); G.fire = just ? 1 : 0; G.world.shoot(b, yaw + (over ? (Math.random() - 0.5) * 0.22 : 0), Math.min(1, p), G.loft, just && !putt ? 1.1 : 1); C.head = yaw; G.shot = 1; au.sfx.shot(p, just); const q = pv(b); fx.ring(q, '#fff', 2 + p * 4, 0.35); fx.spark(q, just ? '#ffd23c' : '#fff', 16 + p * 50, 4 + p * 9, 0.35, 0.45, 6); shake = p * 0.35; stop = p > 0.5 ? 0.06 : 0; buzz(Math.round(10 + p * 40)); if (just) { call('ジャスト！！', '#ffe23c', 0.8); flashA = 0.25; C.fov += 10; } else if (over) call('ひっぱりすぎ！', '#ff8a6a', 0.7);
}
const press = (id, f) => $(id).addEventListener('click', () => { au.unlock(); f(); });
for (const b of $('clubs').children) b.addEventListener('click', () => { au.unlock(); if (G.mode !== 'aim') return; au.sfx.tap(); G.loft = +b.dataset.l; clubs(); });
$('turbo').addEventListener('pointerdown', (e) => { e.preventDefault(); au.unlock(); turbo(); });

// ---------- 得点表 ----------
const total = (p) => p.scores.reduce((a, b) => a + b, 0) - Math.floor(p.coins / 10);
async function scoreBoard(id, last) {
  G.mode = 'score'; show('hud', false); const ps = G.players.map((p, i) => ({ p, i, t: total(p) })).sort((a, b) => a.t - b.t || b.p.coins - a.p.coins), multi = ps.length > 1, top = ps[0].t, pars = G.list.slice(0, G.hi + 1).map((k) => HOLES[k].par);
  $('scT').textContent = last ? (multi ? `${chipName(ps[0].i)}の かち！` : 'ゴール！') : `${G.hi + 1}ばんホール しゅうりょう`; $('scT').style.color = last && multi ? COL[ps[0].i] : '';
  $('scL').replaceChildren(...ps.map(({ p, i, t }, k) => { const d = document.createElement('div'); d.className = 'r' + (multi && t === top && p.coins === ps[0].p.coins ? ' win' : ''); d.innerHTML = '<i></i><div class="h"></div><div class="c"></div><div class="t"></div>'; const [a, h, c, s] = d.children; a.textContent = i + 1; a.style.background = COL[i]; p.scores.forEach((x, j) => { const e = document.createElement('span'); e.textContent = x; e.className = x === 1 ? 'a' : x < pars[j] ? 'u' : x > pars[j] ? 'o' : ''; h.append(e); }); c.textContent = `コイン${p.coins}${p.coins >= 10 ? ` → −${Math.floor(p.coins / 10)}` : ''}`; s.textContent = t; const m = document.createElement('small'); m.textContent = '打'; s.append(m); return d; }));
  const P = pars.reduce((a, b) => a + b, 0); let note = `コイン10まいで 1打 へるよ。すくない ほうが かち！（パー ${P}）`; if (last && !multi) { const k = G.list.join(), o = save.best[k]; if (o === undefined || top < o) { save.best[k] = top; note = o === undefined ? `パー ${P} の コースを ${top}打！` : `しんきろく！ いままでの ${o}打を こえた！`; store(); } else note = `じこベスト ${o}打（パー ${P}）`; } $('scN').textContent = note; $('scB').textContent = last ? 'タイトルへ' : 'つぎの ホール';
  show('score'); if (last) { au.sfx.cup(4); const c = V(G.world.cup.x, G.world.cup.y + 1, G.world.cup.z); for (let k = 0; k < 6; k++) { fx.confetti(c, 40, 15); fx.spark(c.clone().add(V((Math.random() - 0.5) * 20, 12, (Math.random() - 0.5) * 20)), COL[k % 4], 80, 13, 0.7, 1.2, 5); await pause(0.25, id); } } else au.sfx.turn();
  G.next = false; while (!G.next) await pause(0.05, id); show('score', false);
}

// ---------- タイトル ----------
function goTitle() {
  run++; G.mode = 'title'; G.players = []; balls.forEach((b) => { b.visible = false; }); trail.reset(); G.pull = null; aimUI(); show('hud', false); show('score', false); show('ask', false); show('home', false); show('title'); show('turbo', false); $('hud').classList.remove('fly'); callT = 0; $('speed').style.opacity = 0; loadHole(COURSES[Math.max(0, save.c - 1)].holes[save.c ? 0 : 2]); show('cont', !!save.run); menu();
}
function menu() {
  for (const b of $('pN').children) b.classList.toggle('on', +b.dataset.n === save.n); const all = [{ name: 'ぜんぶ', s: '9ホール' }, { name: 'なんごく', s: '3ホール' }, { name: 'マグマ', s: '3ホール' }, { name: 'ネオン', s: '3ホール' }];
  $('pC').replaceChildren(...all.map((c, i) => { const b = document.createElement('button'), s = document.createElement('small'); b.textContent = c.name; s.textContent = c.s; b.append(s); b.className = i === save.c ? 'on' : ''; b.onclick = () => { au.unlock(); au.sfx.tap(); if (save.c !== i) { save.c = i; store(); goTitle(); } }; return b; }));
}
const listOf = (c) => (c ? COURSES[c - 1].holes : COURSES.flatMap((x) => x.holes));
for (const b of $('pN').children) b.onclick = () => { au.unlock(); au.sfx.tap(); save.n = +b.dataset.n; store(); menu(); };
press('play', () => { save.run = null; store(); startGame(save.n, listOf(save.c)); }); press('cont', () => { const r = save.run; if (r) startGame(r.players.length, r.list, r); }); press('scB', () => { au.sfx.tap(); G.next = true; });
press('snd', () => { save.muted = !save.muted; store(); au.setMuted(save.muted); $('snd').classList.toggle('off', save.muted); }); $('snd').classList.toggle('off', save.muted); au.setMuted(save.muted);
press('home', () => { au.sfx.tap(); show('ask'); }); press('askN', () => { au.sfx.tap(); show('ask', false); }); press('askY', () => { au.sfx.tap(); if (G.mode !== 'score' && G.players.length) { save.run = { players: G.players.map((p) => ({ scores: [...p.scores].slice(0, G.hi), coins: p.coins0 ?? p.coins })), hi: G.hi, list: G.list, c: save.c }; store(); } goTitle(); });
document.addEventListener('visibilitychange', () => au.pause(document.hidden)); addEventListener('resize', resize); document.addEventListener('gesturestart', (e) => e.preventDefault()); document.addEventListener('contextmenu', (e) => e.preventDefault());

// ---------- 毎フレーム ----------
let acc = 0, beat = 0;
function tick(rdt) {
  clock.now += rdt; G.t += rdt; if (stop > 0) { stop -= rdt; } if (slowT > 0) { slowT -= rdt; if (slowT <= 0) slow = 1; } let dt = stop > 0 ? 0 : rdt * slow; const w = G.world, asking = !$('ask').classList.contains('hide'); if (asking) dt = 0;
  for (let i = clock.waits.length; i--; ) if (!asking && clock.waits[i].t <= clock.now) clock.waits.splice(i, 1)[0].r(); else if (asking) clock.waits[i].t += rdt;
  const cur = G.players[G.cur];
  if (w) {
    // カップぎわの ドキドキ
    if (G.mode === 'fly' && cur) { const b = cur.b, d = Math.hypot(b.x - w.cup.x, b.z - w.cup.z), s = Math.hypot(b.vx, b.vz); if (b.gnd && !b.rest && !b.in && d < 6 && s < 9 && s > 0.3) { dt *= 0.5; beat -= rdt; if (beat <= 0) { au.sfx.beat(); beat = 0.5; } G.course.lift = 1; } else if (d > 8) G.course.lift = 0; }
    acc = Math.min(acc + dt, 0.1); const H = 1 / 120; while (acc >= H) { acc -= H; w.t += H; for (const p of G.players) if (p.b?.on) w.step(p.b, H, (t, e) => onEv(p, t, e)); if (G.players.length > 1) w.knock(G.players.filter((p) => p.b?.on).map((p) => p.b), (t, e) => { au.sfx.knock(); fx.spark(V(e.x, e.y, e.z), '#fff', 26, 7, 0.35, 0.4, 5); G.combo += 2; num(V(e.x, e.y + 1.5, e.z), 'ごっつん！', '#ffd23c', true); shake = Math.max(shake, 0.25); }); }
    G.players.forEach((p, i) => { const b = p.b, m = balls[i]; if (!b) return; if (b.in && b.on) { m.visible = true; m.position.lerp(V(w.cup.x, w.cup.y - 0.7, w.cup.z), Math.min(1, rdt * 12)); m.scale.setScalar(Math.max(0, m.scale.x - rdt * 2.2)); return; } m.visible = b.on && !b.fell && !(b.hold > 0); m.scale.setScalar(1); m.position.set(b.x, b.y, b.z); const s = Math.hypot(b.vx, b.vz); if (s > 0.05 && !b.rest) m.rotateOnWorldAxis(V(b.vz / s, 0, -b.vx / s), (s * dt) / R); m.material.emissiveIntensity = G.mode === 'fly' && i === G.cur && G.fire ? 0.9 : w.void ? 0.35 : 0.08; });
    if (G.mode === 'fly' && cur) { const b = cur.b, s = Math.hypot(b.vx, b.vy, b.vz); if (PT.id !== null) b.steer = clamp((PT.x - PT.x0) / (reach() * 0.45), -1, 1); if (b.on && !b.in && !b.rest && !b.fell && dt > 0) { if (b.hold > 0) trail.reset(); else trail.add(pv(b), clamp(s * 0.016, 0.05, 0.42)); if (G.fire && s > 6) fx.spark(pv(b), Math.random() < 0.5 ? '#ff7a1f' : '#ffd23c', 3, 1.6, 0.55, 0.4, -2); } $('speed').style.opacity = clamp((s - 24) / 26, 0, 0.75); if (!b.turbo || b.rest) show('turbo', false); flyCam(b, rdt); $('dist').textContent = `のこり ${Math.round(Math.hypot(b.x - w.cup.x, b.z - w.cup.z))}m`; } else if (trail.pt.length) trail.pt.pop();
    if (G.mode === 'aim' || G.mode === 'ready') { aimCam(); if (G.mode === 'ready') C.k = 3.4; if (G.pull) aimUI(); }
    halo.visible = G.mode === 'aim' && !!cur; if (halo.visible) { halo.position.set(cur.b.x, cur.b.y - R + 0.14, cur.b.z); halo.scale.setScalar(1 + Math.sin(G.t * 5) * 0.12); halo.material.color.set(COL[G.cur]); }
    if (G.mode === 'intro') { const n = G.intro; n.t += rdt / n.d; const k = Math.min(1, n.t), e = k * k * (3 - 2 * k), a = n.c.getPoint(e), b = n.c.getPoint(Math.min(1, e + 0.06)); C.tl.copy(a); const d = b.clone().sub(a).setY(0).normalize(); C.tp.copy(a).add(V(d.x * 20, 12 + Math.sin(k * 3.14) * 5, d.z * 20)); if (k > 0.9) C.tp.y = 7; C.k = 4; C.tf = 60; }
    if (G.mode === 'cup' || G.mode === 'score') { const o = G.orbit || { a: 0, c: V(w.cup.x, w.cup.y, w.cup.z) }; o.a += rdt * 0.5; C.tp.set(o.c.x + Math.sin(o.a) * 10, o.c.y + 5, o.c.z + Math.cos(o.a) * 10); C.tl.copy(o.c).add(V(0, 1.5, 0)); C.tf = 58; C.k = 3; }
    if (G.mode === 'title') { const c = w.cup, a = G.t * 0.1 + 0.6; C.tp.set(c.x * 0.6 + Math.sin(a) * 44, 21 + Math.sin(G.t * 0.2) * 3, c.z * 0.75 + Math.cos(a) * 44); C.tl.set(c.x * 0.6, 3, c.z * 0.75); C.tf = 55; C.k = 2; }
    G.course.update(G.t, rdt); const f = cur?.b?.on && G.mode !== 'title' && G.mode !== 'intro' ? pv(cur.b) : C.l.clone(), q = THEME[w.def.theme].sun, sz = 76 / 2048 * 8; f.x = Math.round(f.x / sz) * sz; f.z = Math.round(f.z / sz) * sz; sun.target.position.set(f.x, 0, f.z); sun.position.set(f.x + q[0] * 85, q[1] * 85 + 8, f.z + q[2] * 85); if (sky) { sky.position.copy(cam.position); sky.material.uniforms.t.value = G.t; }
  }
  fx.update(asking ? 0 : rdt * (stop > 0 ? 0.1 : Math.max(0.4, slow))); stepCam(rdt); trail.draw();
  if (callT > 0) { callT -= rdt; const k = 1 - Math.max(0, callT) / callD, i = Math.min(1, k * callD * 9), e = $('call'); e.style.opacity = Math.min(1, callT * 6); e.style.transform = `scale(${1 + (1 - i) ** 2 * 1.4}) rotate(-3deg)`; } else $('call').style.opacity = 0;
  const v = V(); for (let i = nums.length; i--; ) { const n = nums[i]; n.t += rdt; if (n.t > 0.9) { n.e.remove(); nums.splice(i, 1); continue; } v.copy(n.p).project(cam); n.e.style.opacity = v.z < 1 ? Math.min(1, (0.9 - n.t) * 4) : 0; n.e.style.transform = `translate(${(v.x * 0.5 + 0.5) * innerWidth}px, ${(-v.y * 0.5 + 0.5) * innerHeight - n.t * 60}px) translate(-50%,-50%) scale(${1 + Math.max(0, 0.15 - n.t) * 5})`; }
  flashA = Math.max(0, flashA - rdt * 2.2); $('flash').style.opacity = flashA; au.tick();
}
function draw() { if (quality > 0) composer.render(); else renderer.render(scene, cam); }
$('flash').style.background = '#fff'; resize(); goTitle(); C.p.set(0, 30, 40);
document.fonts?.ready.then(() => { ballMat.forEach((m, i) => { m.map = ballTex(COL[i], i + 1); m.needsUpdate = true; }); }); document.fonts?.load('20px Dela', 'ドカン1');
let lastT = 0, slowN = 0, frames = 0; function loop(t) { requestAnimationFrame(loop); const d = Math.min(0.05, (t - lastT) / 1000 || 0.016); const raw = t - lastT; lastT = t; if (manual) return; tick(d); draw(); if (++frames > 90 && raw < 400) { slowN = raw > 27 ? slowN + 1 : Math.max(0, slowN - 0.7); if (slowN > 50 && quality > 0) { quality--; slowN = 0; frames = 0; resize(); if (quality === 0) { sun.shadow.mapSize.set(1024, 1024); sun.shadow.map?.dispose(); sun.shadow.map = null; } } } } requestAnimationFrame(loop);
if (DEV) window.G = Object.assign(G, { tick, draw, hit: fire, turbo, HOLES, save, startGame, C, cam, get nq() { return clock.waits.length; }, set manual(v) { manual = v; } });
