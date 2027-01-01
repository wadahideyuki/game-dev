import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { uTime, lerpSkin, MATS } from './skin.js';
import { Clay } from './clay.js';
import { FOES, buildFoe } from './creature.js';
import { buildWorld, Fx } from './world.js';
import * as au from './audio.js';

const $ = (i) => document.getElementById(i);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const { clamp, lerp } = THREE.MathUtils;
const DEV = new URLSearchParams(location.search).has('dev');

const SHAPES = {
  toge: { name: 'とげとげ', names: ['トゲドン', 'ツンガー', 'ハリゴン', 'ガシガシ'] },
  nobi: { name: 'のっぽ', names: ['ノビロン', 'ニョロガ', 'タワゴン', 'ヒョロリ'] },
  doss: { name: 'どっしり', names: ['ドッシン', 'ズモモ', 'デカボン', 'モチドン'] },
  maru: { name: 'まんまる', names: ['マルポン', 'コロマル', 'ポヨタ', 'タマゴン'] },
};

const ICON = { toge: 'M12 1l3 6 7-3-3 7 4 4-6 1-1 7-4-5-4 5-1-7-6-1 4-4-3-7 7 3z', nobi: 'M7 24V6a5 5 0 0 1 10 0v18z', doss: 'M1 21c0-9 4-12 11-12s11 3 11 12z', maru: 'M12 3a9 9 0 1 0 .01 0z' };
function icon(t) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); s.setAttribute('viewBox', '-1 -1 26 26'); s.setAttribute('class', 'ic'); p.setAttribute('d', ICON[t]); s.append(p); return s; }

// ---------- 保存 ----------
const KEY = 'surisuri-monster';
let save = { best: 0, zukan: [], mats: ['clay'], seen: 0 };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };

// ---------- レンダラー ----------
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.18, 0.5, 1.6);
composer.addPass(new RenderPass(scene, cam)); composer.addPass(bloom); composer.addPass(new OutputPass());

let quality = 2; // 2: 高画質 / 1: 解像度を下げる / 0: 光のにじみなし
function resize() {
  const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio || 1, [1.25, 1.5, 2][quality]);
  renderer.setPixelRatio(pr); renderer.setSize(w, h, false); composer.setPixelRatio(pr); composer.setSize(w, h);
  cam.aspect = w / h; cam.updateProjectionMatrix(); if (fx) fx.mat.uniforms.h.value = h * pr * 1.3;
}

const world = buildWorld(renderer, scene);
let fx = new Fx(scene);
const clay = new Clay();
const hero = clay.group; scene.add(hero);
addEventListener('resize', resize); resize();

// ---------- 時間と演出 ----------
let now = 0, slow = 1, slowT = 0, stop = 0, shake = 0, punch = 0;
const jobs = new Set();
const E = { out: (t) => 1 - (1 - t) ** 3, in: (t) => t * t * t, io: (t) => t * t * (3 - 2 * t), back: (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2, lin: (t) => t };
const tween = (d, f, e = E.io) => new Promise((r) => { const j = { t: 0, d, f: (k) => f(e(k)), r }; jobs.add(j); });
const wait = (d) => tween(d, () => {});
const hitstop = (t) => { stop = Math.max(stop, t); };
const slowmo = (k, t) => { slow = k; slowT = t; };
const buzz = (p) => { try { navigator.vibrate?.(p); } catch {} };
function flash(a = 0.7, c = '#fff') { const f = $('flash'); f.style.transition = 'none'; f.style.background = c; f.style.opacity = a; f.offsetWidth; f.style.transition = 'opacity .35s'; f.style.opacity = 0; }
function call(t, color = '#ffd23c', d = 1.2, small = '') {
  const s = document.createElement('span'); s.textContent = t; s.style.color = color; $('call').style.fontSize = `min(${Math.min(14.5, 84 / [...t].length)}vw, 104px)`; s.style.setProperty('--d', d + 's');
  if (small) { const m = document.createElement('small'); m.textContent = small; s.append(m); }
  $('call').replaceChildren(s); s.onanimationend = () => s.remove();
}
const pv = V(0, 0, 0);
function toScreen(p) { pv.copy(p).project(cam); return [(pv.x * 0.5 + 0.5) * innerWidth, (-pv.y * 0.5 + 0.5) * innerHeight]; }
function num(p, text, cls = '') {
  const [x, y] = toScreen(p), e = document.createElement('div'); e.className = 'n ' + cls; e.textContent = text;
  e.style.left = clamp(x + (Math.random() - 0.5) * 70, 60, innerWidth - 60) + 'px'; e.style.top = clamp(y + (Math.random() - 0.5) * 60, 110, innerHeight - 90) + 'px';
  $('nums').append(e); e.onanimationend = () => e.remove(); if ($('nums').childElementCount > 26) $('nums').firstChild.remove();
}
const show = (id, v = true) => $(id).classList.toggle('hide', !v);
function hint(t, y = '52%') { if (t) { $('hintT').textContent = t; $('hint').style.top = y; } show('hint', !!t); }

// ---------- ゲーム状態 ----------
let mode = 'title';
const G = { stage: 0, lv: 0, power: 0, mat: 0, name: '', shot: '' };
const heroS = { pos: V(0, 2, 0), yaw: 0, sq: 0, sqV: 0, scale: 1, tilt: 0, roll: 0, jig: V(0, 0, 0) };
let foe = null; const foeS = { home: V(0.55, 0, -2.5), pos: V(0, 0, 0), sq: 0, sqV: 0, lean: 0, arms: 0, yaw: 0, hit: 0, red: 0, scale: 1 };
const camS = { az: 0, el: 0.12, dist: 7, look: V(0, 1.7, 0) }, camT = { az: 0, el: 0.12, dist: 7, look: V(0, 1.7, 0), k: 3 };
function setCam(az, el, dist, x, y, z, k = 3, snap) { Object.assign(camT, { az, el, dist, k }); camT.look.set(x, y, z); if (snap) { Object.assign(camS, { az, el, dist }); camS.look.copy(camT.look); } }
const fit = (d, w) => Math.max(d, w / Math.min(cam.aspect, 1.5)); // 縦画面では引いて全体を入れる

function spawnFoe(stage, far = true) {
  if (foe) scene.remove(foe.group);
  foe = buildFoe(stage % FOES.length); scene.add(foe.group);
  foe.group.visible = true; foe.inner.visible = true;
  foeS.pos.set(far ? 0.9 : foeS.home.x, 0, far ? -4.6 : foeS.home.z); foeS.scale = 1; foeS.lean = foeS.arms = foeS.hit = foeS.red = 0;
  foe.mat.color.set('#fff');
  const loop = Math.floor(stage / FOES.length);
  foe.label = ['', 'スーパー', 'ウルトラ', 'ゴッド'][Math.min(3, loop)] + foe.def.name;
  foe.group.children[0].scale.setScalar(foe.def.size * (1 + Math.min(loop, 3) * 0.07));
  return foe;
}

// ---------- タイトル ----------
function goTitle() {
  mode = 'title'; au.setMode('calm'); clay.reset(); decorate(); G.mat = 3; clay.openT = 1; spawnFoe(Math.floor(Math.random() * 5));
  heroS.pos.set(0, 1.98, 0); heroS.scale = 1; heroS.yaw = 0; heroS.tilt = heroS.roll = 0; world.pedestal.position.y = 0;
  ['sculpt', 'battle', 'result', 'zukan', 'hint'].forEach((i) => show(i, false)); show('title');
  $('best').textContent = save.best ? `さいこう ${save.best}たい げきは` : '';
  setCam(...titleCam(), 2, true);
}
const titleCam = () => cam.aspect > 1.15 ? [0.1, 0.1, 6.6, -1.35, 1.75, 0] : [0.1, 0.1, fit(6.6, 4.3), 0, 1.75, 0];
// タイトル用に最初から角の生えた見本を作る
function decorate() {
  const c = V(0, 0, 0), d = V(0, 0, 0);
  const grow = (x, y, z, n, R, g, dx, dy, dz) => { c.set(x, y, z); d.set(dx, dy, dz); for (let i = 0; i < n; i++) { clay.normals(); clay.rub(c, d, R, g); c.addScaledVector(d, 1); } };
  grow(0.45, 0.82, 0.05, 20, 0.5, 0.025, 0.014, 0.034, -0.006); grow(0.95, -0.1, 0.1, 17, 0.5, 0.02, 0.032, 0.012, 0.014); grow(0.38, -0.85, 0.15, 10, 0.5, 0.02, 0.008, -0.022, 0.012);
  clay.touch(); clay.measure();
}

// ---------- こねる ----------
const S = { t: 0, max: 0, on: false, started: false, ticks: 0, unit: 0, resolve: null, chk: 0, last: '' };
const need = (l) => [12, 15, 18, 22, 26][l - 1] ?? 26;
async function sculpt(first) {
  mode = 'sculpt'; au.setMode('calm'); show('title', false); show('result', false); show('battle', false);
  spawnFoe(G.stage); clay.openT = 0.0; clay.mouthOpen = 0;
  if (first) { clay.reset(); G.lv = 1; G.power = 0; G.mat = 0; lerpSkin(clay.mat, MATS[0], 1); lerpSkin(clay.lidMat, MATS[0], 1); }
  heroS.yaw = 0; heroS.tilt = heroS.roll = 0; heroS.scale = 1; clay.measure(); placeOnPedestal(true); world.pedestal.position.y = 0;
  setCam(0, 0.13, fit(7.2, 4.5), 0, cam.aspect < 1 ? 1.75 : 1.9, 0, 3.5);
  $('foeName').textContent = foe.label; $('weakT').replaceChildren(icon(foe.def.weak), SHAPES[foe.def.weak].name);
  Object.assign(S, { t: first ? 25 : 12, max: first ? 25 : 12, on: true, started: false, unit: 0, last: '' }); S.ticks = 0;
  hudSculpt(); show('sculpt'); hint(first ? 'ねんどを ゆびで すりすり！' : 'もっと すりすり！', '50%');
  await new Promise((r) => (S.resolve = r)); S.on = false; au.rub(0); hint(''); show('sculpt', false);
}
function placeOnPedestal(snap) { const y = 0.95 - clay.info.bottom * heroS.scale; if (snap) heroS.pos.set(0, y, 0); else heroS.pos.y += (y - heroS.pos.y) * 0.15; }
function hudSculpt() {
  const s = clay.info.type, ok = s === foe.def.weak; if (S.ic !== s) { S.ic = s; $('shapeT').replaceChildren(icon(s), SHAPES[s].name); } $('shape').classList.toggle('ok', ok);
  if (ok && S.last !== s && S.started) { au.sfx.charge(2); } S.last = s;
  $('lvT').textContent = 'Lv.' + G.lv; $('matT').textContent = MATS[G.mat].name; $('lvBar').firstChild.style.transform = `scaleX(${clamp(G.power / need(G.lv), 0, 1)})`;
  $('sec').textContent = Math.ceil(S.t); $('clock').style.setProperty('--p', S.t / S.max); $('clock').classList.toggle('hurry', S.started && S.t < 5);
}
function levelUp(at) {
  G.power -= need(G.lv); G.lv++;
  if (G.lv <= 5) G.mat = G.lv - 1; else if (G.lv % 2 === 0) { const r = [5, 6, 7].filter((i) => i !== G.mat); G.mat = r[Math.floor(Math.random() * r.length)]; }
  const m = MATS[G.mat], changed = G.lv <= 5 || G.lv % 2 === 0;
  if (!save.mats.includes(m.id)) { save.mats.push(m.id); store(); }
  const c = m.rim || m.crack || m.b;
  if (changed && m.rare) { au.sfx.rare(); flash(0.9); slowmo(0.35, 0.5); call(m.name + '！', '#ffd23c', 1.5, 'レア そざい'); shake = 0.35; fx.spark(heroS.pos, c, 120, 8, 0.24, 1.1, 4); buzz([30, 40, 30, 40, 90]); }
  else { au.sfx.level(G.lv); flash(0.4); call(changed ? m.name + '！' : 'Lv.' + G.lv, '#fff', 0.9); shake = 0.16; fx.spark(heroS.pos, c, 60, 6, 0.18, 0.8, 5); buzz(40); }
  fx.ring(heroS.pos, c, 3.6, 0.5, false, cam); heroS.sqV += 5;
}

// ---------- 指の入力 ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(), hit = V(0, 0, 0), tmp = V(0, 0, 0), tmp2 = V(0, 0, 0), inv = new THREE.Matrix4();
const P = { id: null, x: 0, y: 0, px: 0, py: 0, onClay: false, depth: V(0, 0, 0), spd: 0, moved: 0 };
const castRay = (x, y) => { ndc.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2); ray.setFromCamera(ndc, cam); return ray.ray; };
function localRay(x, y) { clay.mesh.updateWorldMatrix(true, false); inv.copy(clay.mesh.matrixWorld).invert(); const r = castRay(x, y).clone().applyMatrix4(inv); r.direction.normalize(); return r; }
canvas.addEventListener('pointerdown', (e) => {
  au.unlock(); if (P.id !== null) return; P.id = e.pointerId; try { canvas.setPointerCapture(e.pointerId); } catch {}
  P.x = P.px = e.clientX; P.y = P.py = e.clientY; P.moved = 0; P.onClay = false;
  if (mode === 'sculpt' && S.on) { const i = clay.pick(localRay(P.x, P.y)); if (i >= 0) { P.onClay = true; P.depth.fromArray(clay.pos, i * 3); } }
});
canvas.addEventListener('pointermove', (e) => { if (e.pointerId === P.id) { P.x = e.clientX; P.y = e.clientY; } });
const up = (e) => { if (e.pointerId !== P.id) return; P.id = null; if (mode === 'battle') release(); };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
addEventListener('contextmenu', (e) => e.preventDefault()); document.addEventListener('gesturestart', (e) => e.preventDefault()); document.addEventListener('touchmove', (e) => { if (!e.target.closest?.('#zList')) e.preventDefault(); }, { passive: false });

function input(dt) {
  const dx = P.x - P.px, dy = P.y - P.py, px = Math.hypot(dx, dy), L = px / Math.min(innerWidth, innerHeight, 700);
  P.spd = lerp(P.spd, P.id !== null ? L / Math.max(dt, 0.008) : 0, 0.35);
  if (P.id === null || px < 0.5) { au.rub(P.id === null ? 0 : P.spd * 0.3); return; }
  if (mode === 'sculpt' && S.on) {
    if (!P.onClay) { heroS.yaw += dx * 0.008; const i = clay.pick(localRay(P.x, P.y)); if (i >= 0 && Math.abs(dx) < 3) { P.onClay = true; P.depth.fromArray(clay.pos, i * 3); } au.rub(0); }
    else rubClay(dt, L);
  } else if (mode === 'battle') rubBattle(L);
  P.px = P.x; P.py = P.y;
}
const la = V(0, 0, 0), lb = V(0, 0, 0), ld = V(0, 0, 0), ldir = V(0, 0, 0);
function rubClay(dt, L) {
  // カメラに平行な面の上で、指の動きをねんどの座標に変換する
  const r = localRay(P.px, P.py); cam.getWorldDirection(tmp).transformDirection(inv); plane.setFromNormalAndCoplanarPoint(tmp, P.depth);
  if (!r.intersectPlane(plane, la)) return; const r2 = localRay(P.x, P.y); if (!r2.intersectPlane(plane, lb)) return;
  const total = lb.distanceTo(la), steps = clamp(Math.ceil(total / 0.14), 1, 4);
  ld.copy(lb).sub(la).multiplyScalar(0.5 / steps);
  for (let i = 1; i <= steps; i++) {
    const k = i / steps; const rr = localRay(lerp(P.px, P.x, k), lerp(P.py, P.y, k)), vi = clay.pick(rr);
    if (vi >= 0) P.depth.fromArray(clay.pos, vi * 3); else P.depth.add(ld);
    clay.rub(P.depth, ld, 0.52, 0.012 + 0.03 * Math.min(1, total / steps / 0.14));
  }
  if (!S.started) { S.started = true; setTimeout(() => hint(''), 900); }
  const gain = Math.min(L * 2.6, dt * 5.2); G.power += gain; S.unit += gain; S.ticks += L;
  heroS.sqV += Math.min(0.5, L * 2); heroS.jig.x += (P.x - P.px) * 0.0009;
  au.rub(P.spd * 0.55, clamp(G.power / need(G.lv), 0, 1));
  tmp2.copy(P.depth).applyMatrix4(clay.mesh.matrixWorld); const m = MATS[G.mat];
  if (L > 0.006) fx.spark(tmp2, m.metal ? '#ffc36a' : m.glow ? '#ff6a20' : m.b, L > 0.03 ? 5 : 2, 2.6, 0.08, 0.5, 7, 0.4);
  if (S.unit > 1.25) { S.unit = 0; S.n = (S.n || 0) + 1; au.sfx.tick(S.n); buzz(6); }
  if (G.power >= need(G.lv)) levelUp(tmp2);
}

// ---------- バトル ----------
const B = {};
const mult = () => 1 + 0.28 * (G.lv - 1);
async function battle() {
  const st = G.stage, d = foe.def, i = clay.info;
  Object.assign(B, { on: false, c: 0, lv: 0, busy: false, fever: B.fever || 0, rush: 0, rushU: 0, n: 0, over: false, combo: 0, warnT: -1, next: Math.max(1.6, 3.2 - st * 0.2), ticks: 0,
    eMax: Math.round(165 * (1 + 0.62 * st + 0.11 * st * st) * (d.boss ? 1.35 : 1)), pMax: Math.round(100 + 12 * G.lv + (i.type === 'doss' ? 35 : 0)),
    weak: i.type === d.weak, atk: 10 * mult() * (i.type === 'toge' ? 1.2 : 1), chSpd: i.type === 'nobi' ? 1.25 : 1, hitP: 17 * (1 + 0.42 * st + 0.02 * st * st) * (d.boss ? 1.25 : 1) });
  B.eHp = B.eMax; B.pHp = B.pMax;
  // 台から飛び降りて向かい合う
  clay.openT = 1; const from = heroS.pos.clone(), sc0 = heroS.scale, sc1 = 1.75 / Math.max(i.H, i.W * 0.95), to = heroHome(sc1);
  setCam(...battleCam(), 2.6); const fy = heroS.yaw % 6.283, yawT = faceYaw();
  au.sfx.swing(); au.setMode(d.boss ? 'boss' : 'battle');
  tween(0.9, (k) => { world.pedestal.position.y = -1.3 * k; }, E.in); const fp = foeS.pos.clone(); tween(0.9, (k) => { foeS.pos.lerpVectors(fp, foeS.home, k); });
  await tween(0.75, (k) => { heroS.pos.lerpVectors(from, to, k); heroS.pos.y += Math.sin(k * Math.PI) * 1.5; heroS.scale = lerp(sc0, sc1, k); heroS.yaw = lerp(fy, yawT, k); });
  shake = 0.25; heroS.sqV -= 7; au.sfx.hit(1); fx.ring(V(to.x, 0.06, to.z), '#ffcf9a', 2.2, 0.4, true); fx.spark(V(to.x, 0.1, to.z), '#c98a5a', 20, 3, 0.16, 0.5, 5);
  $('eName').textContent = foe.label; $('eWeak').textContent = 'よわてん ' + SHAPES[d.weak].name; $('pName').textContent = G.name; $('pLv').textContent = `Lv.${G.lv} ${SHAPES[i.type].name}`;
  hudBattle(); show('battle'); au.sfx.roar(d.boss); foeS.arms = 1; foeS.sqV += 6; shake = d.boss ? 0.45 : 0.2; call(foe.label, '#ff7a4a', 1.2, d.boss ? 'ボス とうじょう' : '');
  await wait(1.1); foeS.arms = 0;
  if (B.weak) { call('よわてん ばっちり！', '#ffd23c', 1); au.sfx.charge(3); await wait(0.5); }
  mode = 'battle'; B.on = true; P.px = P.x; P.py = P.y; if (st === 0) hint('すりすりで ためて\nゆびを はなすと アタック！', '58%');
  return new Promise((r) => (B.resolve = r));
}
const heroHome = (s) => V(cam.aspect < 1 ? -0.3 : -0.45, -clay.info.bottom * s, 1.9);
const faceYaw = () => (cam.aspect < 1 ? 2.5 : 2.2); // 横顔が見える角度
const battleCam = () => cam.aspect < 1 ? [0.16, 0.36, fit(9.6, 5), 0.05, 0.75, -0.3] : [0.8, 0.22, 9.4, 0, 1.05, -0.3];
const foeC = () => tmp2.set(foeS.pos.x, foe.height * 0.5, foeS.pos.z).clone();
function hudBattle() {
  for (const [id, h, m] of [['eHp', B.eHp, B.eMax], ['pHp', B.pHp, B.pMax]]) { const t = `scaleX(${clamp(h / m, 0, 1)})`, b = $(id); b.children[0].style.transform = t; b.children[1].style.transform = t; }
  $('fv').firstChild.style.transform = `scaleX(${B.rush > 0 ? B.rush / 5 : B.fever})`; $('fv').classList.toggle('on', B.rush > 0);
}
function rubBattle(L) {
  if (!B.on || B.over) return; au.rub(P.spd * 0.5, B.c / 3);
  if (B.rush > 0) { B.rushU += L; if (B.rushU > 0.11) { B.rushU = 0; flurry(); } return; }
  B.c = Math.min(3, B.c + Math.min(L * 0.34, 0.05) * B.chSpd); B.ticks += L; heroS.sqV += L * 3; heroS.jig.x += (P.x - P.px) * 0.0012;
  const l = Math.floor(B.c + 0.001); if (l > B.lv) { B.lv = l; au.sfx.charge(l); buzz(15 * l); fx.ring(heroC(), ['', '#ffd23c', '#ff9b21', '#ff4a1d'][l], 1.6 + l * 0.5, 0.35, false, cam); heroS.sqV += 4; if (l === 3) num(heroC(), 'マックス！', 'tx'); }
}
const heroC = () => V(heroS.pos.x, heroS.pos.y + (clay.info.top + clay.info.bottom) * 0.5 * heroS.scale, heroS.pos.z);
function release() { if (!B.on || B.over || B.busy || B.rush > 0 || B.c < 0.04) return; hint(''); attack(); }
function damage(v, big) {
  const c = foeC(); v = Math.max(1, Math.round(v * (0.92 + Math.random() * 0.16) * (B.weak ? 1.5 : 1))); B.eHp -= v; num(c, v, big); foeS.hit = 1; foeS.sqV -= big === 'big' ? 9 : 5; foeS.red = 0; hudBattle();
  if (B.eHp <= 0 && !B.over) kill();
}
async function attack() {
  B.busy = true; const c = B.c, l = B.lv; B.c = 0; B.lv = 0;
  const inWin = B.warnT >= 0 && B.warnT <= 0.55 && c > 0.12, type = clay.info.type, home = heroHome(heroS.scale), yaw = faceYaw();
  const goal = foeS.home.clone().lerp(home, 0.3); goal.y = home.y + foe.height * 0.22;
  if (inWin) { B.warnT = -1; $('warn').style.display = 'none'; B.next = 3.4; }
  au.sfx.swing(); clay.mouthOpen = 1;
  if (type === 'doss' || type === 'maru') await tween(0.3, (k) => { heroS.pos.lerpVectors(home, goal, k); heroS.pos.y += Math.sin(k * Math.PI * 0.8) * 2.1; heroS.tilt = k * (type === 'maru' ? 6.283 : 0.6); }, E.lin);
  else if (type === 'nobi') await tween(0.26, (k) => { heroS.pos.lerpVectors(home, goal, E.out(Math.min(1, k * 1.5)) * 0.85); heroS.tilt = k < 0.4 ? -k * 1.6 : lerp(-0.64, 1.25, E.in((k - 0.4) / 0.6)); }, E.lin);
  else await tween(0.24, (k) => { heroS.pos.lerpVectors(home, goal, k); heroS.tilt = k * 1.25; heroS.roll = k * 9.4; }, E.in);
  const p = foeC().lerp(heroC(), 0.35), pow = 0.35 + 1.05 * c ** 1.25;
  if (inWin) { call('カウンター！', '#35c6f0', 1); au.sfx.counter(); flash(0.6); slowmo(0.25, 0.45); shake = 0.55; punch = 1; buzz([40, 30, 80]); fx.spark(p, '#8ff0ff', 90, 9, 0.22, 0.8, 3); fx.ring(p, '#8ff0ff', 4.5, 0.5, false, cam); }
  else { au.sfx.hit(1 + l); hitstop(0.05 + l * 0.035); shake = 0.14 + l * 0.11; punch = l * 0.25; buzz(20 + l * 15); if (l === 3) flash(0.35, '#ffb13c'); }
  fx.spark(p, '#ffc25a', 18 + l * 22, 5 + l * 1.5, 0.15 + l * 0.02, 0.6, 6); fx.ring(p, l > 2 ? '#ff5a1d' : '#ffe0a0', 1.6 + l * 0.8, 0.35, false, cam);
  B.fever = Math.min(1, B.fever + 0.05 + c * 0.1 + (inWin ? 0.3 : 0));
  damage(B.atk * pow * (inWin ? 2 : 1), inWin || l > 1 ? 'big' : '');
  const at = heroS.pos.clone(), t0 = heroS.tilt, r0 = heroS.roll; heroS.sqV -= 7;
  await tween(0.24, (k) => { heroS.pos.lerpVectors(at, home, k); heroS.pos.y += Math.sin(k * Math.PI) * 0.7; heroS.tilt = lerp(t0, t0 > 6 ? 6.283 : 0, k); heroS.roll = lerp(r0, 9.425 * (r0 > 1 ? 4 / 3 : 0), k); heroS.yaw = yaw; });
  heroS.tilt = heroS.roll = 0; heroS.sqV -= 4; clay.mouthOpen = 0.2; B.busy = false;
  if (B.fever >= 1 && !B.over) startRush();
}
async function startRush() {
  B.rush = 5; B.warnT = -1; $('warn').style.display = 'none'; B.next = 7; flash(0.6, '#8fe6ff'); au.sfx.rare(); call('すりすり ラッシュ！', '#35c6f0', 1.3, 'いっぱい こすれ！'); shake = 0.3; clay.mouthOpen = 1;
}
function flurry() {
  const p = foeC(); p.x += (Math.random() - 0.5) * 1.2; p.y += (Math.random() - 0.5) * foe.height * 0.6; p.z += 0.9;
  B.n++; au.sfx.flurry(B.n); fx.spark(p, B.n % 2 ? '#7fe6ff' : '#ffd23c', 9, 5, 0.15, 0.4, 4); if (B.n % 3 === 0) fx.ring(p, '#bff4ff', 1.5, 0.22, false, cam);
  shake = Math.max(shake, 0.12); buzz(8); B.lunge = 1; damage(B.atk * 0.3, 'sm');
}
async function kill() {
  B.over = true; B.on = false; B.warnT = -1; $('warn').style.display = 'none'; hint(''); au.rub(0); const c = foeC(), g = foe.def.glow; B.rush = 0;
  slowmo(0.22, 0.7); flash(0.8); au.sfx.hit(3); shake = 0.5; buzz([60, 40, 120]);
  await wait(0.28); foe.group.visible = false; au.sfx.boom(); shake = 0.75; fx.burst(c, foe.def.body().prims[0].col, 60); fx.spark(c, g, 190, 10, 0.3, 1.3, 5); fx.spark(c, '#fff0c0', 60, 6, 0.2, 1.6, 2); fx.ring(c, g, 6, 0.7, false, cam); fx.ring(V(c.x, 0.07, c.z), '#ffd0a0', 7, 0.8, true);
  clay.mouthOpen = 1; await wait(0.5); call('げきは！', '#ffd23c', 1.4); au.sfx.win(); au.setMode('calm'); show('battle', false);
  // 勝利ジャンプはこちらを向いて
  const y0 = heroS.yaw, h = heroHome(heroS.scale); setCam(0.25, 0.16, fit(6, 3.6), h.x, 1.2, h.z, 3.5);
  while (B.busy) await wait(0.05);
  await tween(1.5, (k) => { heroS.yaw = lerp(y0, 6.283 + 0.25, Math.min(1, k * 2)); heroS.pos.copy(h); heroS.pos.y += Math.abs(Math.sin(k * 9.42)) * 0.6; }, E.lin);
  B.fever = Math.min(0.6, B.fever); B.resolve(true);
}
async function foeStrike() {
  const h = foeS.home, to = h.clone().lerp(heroHome(heroS.scale), 0.55); to.y = 0;
  await tween(0.15, (k) => { foeS.pos.lerpVectors(h, to, k); foeS.lean = lerp(-0.35, 0.5, k); foeS.arms = 1 - k * 2; }, E.in);
  if (!B.over) {
    const guard = P.id !== null && B.c > 0.25, v = Math.round(B.hitP * (guard ? 0.5 : 1) * (0.9 + Math.random() * 0.2)); B.pHp -= v; num(heroC(), v, 'bad'); if (guard) num(heroC().add(V(0, 0.7, 0)), 'ガード！', 'tx');
    au.sfx.hurt(); shake = guard ? 0.25 : 0.5; hitstop(0.06); heroS.sqV -= 9; heroS.jig.z += 0.35; buzz(70); fx.spark(heroC(), '#ff6a3a', 30, 5, 0.16, 0.5, 6);
    const q = $('vig'); q.style.transition = 'none'; q.style.opacity = guard ? 0.4 : 0.85; q.offsetWidth; q.style.transition = 'opacity .5s'; q.style.opacity = 0; hudBattle();
    if (B.pHp <= 0) lose();
  }
  await tween(0.35, (k) => { foeS.pos.lerpVectors(to, h, k); foeS.lean = 0.5 * (1 - k); foeS.arms = 0; }); foeS.striking = false;
}
async function lose() {
  B.over = true; B.on = false; au.rub(0); $('warn').style.display = 'none'; hint(''); slowmo(0.3, 0.6); au.setMode('calm'); au.sfx.lose(); clay.openT = 0; clay.mouthOpen = 0.6; while (B.busy) await wait(0.05);
  await tween(0.8, (k) => { heroS.roll = k * 1.5; heroS.pos.y = heroHome(heroS.scale).y * (1 - 0.35 * k); }, E.in); await wait(0.6); B.resolve(false);
}
function placeWarn() { const [x, y] = toScreen(foeC()), w = $('warn'); w.style.left = clamp(x, 105, innerWidth - 105) + 'px'; w.style.top = y + 'px'; }
function stepBattle(dt) {
  if (B.rush > 0) { B.rush -= dt; hudBattle(); if (B.rush <= 0) { B.fever = 0; B.next = 3; clay.mouthOpen = 0.2; B.n = 0; hudBattle(); } }
  B.lunge = Math.max(0, (B.lunge || 0) - dt * 9);
  if (!B.on) return;
  if (B.c > 0.05 && P.id !== null) { fx.gather(heroC(), ['#ffe9a8', '#ffd23c', '#ff9b21', '#ff4a1d'][B.lv], B.lv + 1, 1.5 + B.lv * 0.2); shake = Math.max(shake, B.lv * 0.022); }
  [...$('chg').children].forEach((e, i) => { const f = clamp(B.c - i, 0, 1); e.style.setProperty('--f', f); e.classList.toggle('full', f >= 1); });
  if (B.warnT < 0) { if (B.rush <= 0 && !foeS.striking) B.next -= dt; if (B.next <= 0 && !B.busy) { B.warnT = Math.max(1.15, 1.7 - G.stage * 0.05); B.warnM = B.warnT; B.win = false; au.sfx.warn(); foeS.red = 1; placeWarn(); $('warn').style.display = 'grid'; $('warn').classList.remove('now'); $('wt').textContent = '！'; if (G.stage === 0) hint(''); } }
  else {
    B.warnT -= dt; placeWarn(); const w = $('warn');
    $('wr').style.transform = `scale(${0.44 + 0.95 * Math.max(0, B.warnT / B.warnM)})`; foeS.lean = lerp(foeS.lean, -0.35, 0.12); foeS.arms = lerp(foeS.arms, 1, 0.14);
    if (B.warnT < 0.55 && !B.win) { B.win = true; w.classList.add('now'); $('wt').textContent = P.id !== null ? 'はなせ！' : 'いまだ！'; au.sfx.now(); }
    if (B.warnT <= 0) { B.warnT = -1; w.style.display = 'none'; foeS.red = 0; foeS.striking = true; B.next = Math.max(1.5, 3 - G.stage * 0.15) + Math.random(); if (B.rush <= 0) foeStrike(); else foeS.striking = false; }
  }
}

// ---------- 全体の流れ ----------
function snapshot() {
  const keep = [hero.position.clone(), cam.position.clone(), cam.quaternion.clone(), cam.aspect]; const W = renderer.getSize(new THREE.Vector2()), pr = renderer.getPixelRatio();
  const r = Math.max(clay.info.H, clay.info.W) * heroS.scale, c = heroC(); foe && (foe.group.visible = false); hero.rotation.set(0, 0, 0); clay.openT = clay.open = 1; clay.face(1, false);
  renderer.setPixelRatio(1); renderer.setSize(240, 240, false); cam.aspect = 1; cam.position.set(c.x + 0.9, c.y + 0.5, c.z + r * 1.75); cam.lookAt(c); cam.updateProjectionMatrix(); renderer.render(scene, cam);
  const u = canvas.toDataURL('image/jpeg', 0.8);
  renderer.setPixelRatio(pr); renderer.setSize(W.x, W.y, false); cam.position.copy(keep[1]); cam.quaternion.copy(keep[2]); cam.aspect = keep[3]; cam.updateProjectionMatrix(); foe && (foe.group.visible = true); return u;
}
async function reveal(first) {
  clay.measure(); const i = clay.info, sh = SHAPES[i.type];
  if (first) G.name = sh.names[Math.floor(Math.random() * sh.names.length)];
  heroS.yaw = Math.atan2(Math.sin(heroS.yaw), Math.cos(heroS.yaw)); const y0 = heroS.yaw;
  setCam(0.2, 0.05, fit(5.4, 3.5), 0, heroS.pos.y, 0, 5); await tween(0.45, (k) => { heroS.yaw = y0 * (1 - k); });
  for (let k = 0; k < 3; k++) { heroS.sqV += 4 + k * 3; shake = 0.08 + k * 0.06; au.sfx.stamp(); fx.spark(heroS.pos, '#ffd890', 14, 4, 0.12, 0.5, 5); await wait(0.2 - k * 0.04); }
  clay.openT = 1; clay.open = 1; clay.mouthOpen = 1; flash(0.9); shake = 0.45; au.sfx.roar(false); au.sfx.rare(); fx.ring(heroS.pos, '#ffe9a8', 5, 0.6, false, cam); fx.spark(heroS.pos, '#ffd23c', 110, 8, 0.2, 1, 4); buzz([30, 30, 100]);
  call(G.name, '#ffd23c', 1.6, `${MATS[G.mat].name}の ${sh.name}`); await wait(1.5); clay.mouthOpen = 0.2; G.shot = snapshot();
}
let running = false;
async function run() {
  if (running) return; running = true; au.sfx.tap(); G.stage = 0; B.fever = 0; let first = true;
  for (;;) { await sculpt(first); await reveal(first); first = false; const win = await battle(); if (!win) break; G.stage++; if (G.stage > save.best) { save.best = G.stage; G.rec = true; store(); } await gotoPedestal(); }
  save.zukan.unshift({ n: G.name, i: G.shot, s: G.stage, l: G.lv, m: MATS[G.mat].name, t: SHAPES[clay.info.type].name }); save.zukan.length = Math.min(save.zukan.length, 24); store();
  show('battle', false); $('rTitle').textContent = G.rec ? 'しんきろく！' : G.stage ? 'よく がんばった！' : 'おしい！'; $('rImg').src = G.shot; $('rName').textContent = G.name; $('rInfo').textContent = `${G.stage}たい げきは・Lv.${G.lv} ${MATS[G.mat].name}`;
  if (G.rec) au.sfx.win(); G.rec = false; mode = 'result'; show('result'); running = false;
}
async function gotoPedestal() { const a = heroS.pos.clone(), s = heroS.scale, r = heroS.yaw % 6.283; mode = 'move'; await tween(0.7, (k) => { heroS.pos.lerpVectors(a, V(0, 0.95 - clay.info.bottom, 0), k); heroS.pos.y += Math.sin(k * 3.14) * 1.4; heroS.scale = lerp(s, 1, k); heroS.yaw = r * (1 - k); world.pedestal.position.y = -1.3 * (1 - k); }); }

const tap = (id, f) => $(id).addEventListener('click', () => { au.unlock(); f(); });
tap('play', run); tap('again', run); tap('toTitle', () => { au.sfx.tap(); goTitle(); }); tap('done', () => { if (S.on && mode === 'sculpt') { au.sfx.tap(); S.resolve(); } });
tap('round', async () => { if (!S.on || S.rounding) return; S.rounding = true; au.sfx.swing(); heroS.sqV -= 7; await tween(0.45, () => clay.relax(0.2)); clay.measure(); S.rounding = false; });
tap('snd', () => { const m = $('snd').classList.toggle('off'); au.setMuted(m); });
tap('zukanBtn', () => {
  au.sfx.tap(); $('mats').replaceChildren(...MATS.map((m) => { const s = document.createElement('span'), h = save.mats.includes(m.id); s.textContent = h ? m.name : '？？？'; s.className = h ? '' : 'no'; return s; }));
  const L = save.zukan.map((z) => { const d = document.createElement('div'), g = new Image(), b = document.createElement('b'); g.src = z.i; g.alt = ''; b.textContent = z.n; d.append(g, b, `${z.m}・${z.t}・${z.s}たい`); return d; });
  if (!L.length) { const p = document.createElement('p'); p.textContent = 'つくった モンスターが ここに ならぶよ'; L.push(p); } $('zList').replaceChildren(...L); show('zukan'); show('title', false);
});
tap('zClose', () => { show('zukan', false); show('title'); });
let hidden = false; document.addEventListener('visibilitychange', () => { hidden = document.hidden; au.pause(hidden); last = performance.now(); });

// ---------- メインループ ----------
let last = performance.now(), acc = 0, frames = 0; const ori = new THREE.Euler();
function tick(rdt) {
  au.tickMusic(); if (slowT > 0) { slowT -= rdt; if (slowT <= 0) slow = 1; }
  input(rdt);
  let dt = rdt * slow; if (stop > 0) { stop -= rdt; dt = 0; }
  now += dt; uTime.value = now;
  for (const j of [...jobs]) { j.t += dt; const k = Math.min(1, j.t / j.d); j.f(k); if (k >= 1) { jobs.delete(j); j.r(); } }
  if (mode === 'sculpt' && S.on) {
    if (S.started) S.t -= dt; if ((S.chk += dt) > 0.15) { S.chk = 0; clay.measure(); hudSculpt(); } placeOnPedestal();
    if (S.t <= 0) S.resolve();
  }
  if (mode === 'title') { heroS.yaw = Math.sin(now * 0.7) * 0.55; clay.measure && placeOnPedestal(); }
  if (mode === 'battle') stepBattle(dt);
  // 主人公: ばねでぷるぷるさせる
  heroS.sqV += (-heroS.sq * 190 - heroS.sqV * 11) * dt; heroS.sq = clamp(heroS.sq + heroS.sqV * dt, -0.35, 0.3); heroS.jig.multiplyScalar(0.86);
  const s = heroS.scale, br = Math.sin(now * 3) * 0.012, yS = 1 + heroS.sq + br, xS = 1 / Math.sqrt(yS), bt = clay.info.bottom, lng = (B.lunge || 0) * (mode === 'battle' ? 1 : 0);
  hero.position.copy(heroS.pos); hero.position.y += bt * s * (1 - yS); hero.position.x += heroS.jig.x; hero.position.z += heroS.jig.z; hero.scale.set(s * xS, s * yS, s * xS);
  if (lng) hero.position.lerp(foeS.home, lng * 0.45 + 0.1); if (B.rush > 0 && mode === 'battle') heroS.sqV += Math.sin(now * 50) * 1.5;
  ori.set(heroS.tilt, heroS.yaw, heroS.roll, 'YXZ'); hero.rotation.copy(ori);
  lerpSkin(clay.mat, MATS[G.mat], 1 - Math.exp(-rdt * 7)); lerpSkin(clay.lidMat, MATS[G.mat], 1 - Math.exp(-rdt * 7));
  const ch = mode === 'battle' ? B.c / 3 : 0, pu = ch * (0.5 + 0.5 * Math.sin(now * 22)) * 0.5; clay.mat.userData.u.uFlash.value.setRGB(pu, pu * 0.45, pu * 0.08); clay.lidMat.userData.u.uFlash.value.copy(clay.mat.userData.u.uFlash.value);
  clay.update(now, true);
  // 敵
  if (foe) {
    foeS.sqV += (-foeS.sq * 170 - foeS.sqV * 10) * dt; foeS.sq = clamp(foeS.sq + foeS.sqV * dt, -0.35, 0.3); foeS.hit = Math.max(0, foeS.hit - dt * 5); if (mode !== 'battle' || B.warnT < 0) if (!foeS.striking) foeS.lean *= 0.9;
    const f = foe, sw = Math.sin(now * 2.2), y = 1 + foeS.sq + sw * 0.018, x = 1 / Math.sqrt(y); f.group.scale.set(x, y, x); f.group.position.copy(foeS.pos); f.group.position.z -= foeS.hit * 0.35; if (foeS.red) f.group.position.x += Math.sin(now * 60) * 0.03;
    f.group.rotation.set(foeS.lean, Math.atan2(hero.position.x - foeS.pos.x, hero.position.z - foeS.pos.z) * 0.8, 0);
    f.arms.forEach((a, i) => { const sg = i ? -1 : 1; a.rotation.set(-foeS.arms * 1.5 + Math.sin(now * 2.2 + i) * 0.1, 0, sg * (foeS.arms * 0.35 + Math.sin(now * 2.2 + i * 2) * 0.07)); }); f.wings.forEach((a, i) => { a.rotation.y = (i ? -1 : 1) * (Math.sin(now * 3) * 0.3 + foeS.arms * 0.3); a.rotation.z = (i ? -1 : 1) * Math.sin(now * 3) * 0.15; });
    const w = foeS.hit * 0.55, rd = foeS.red * (0.16 + 0.14 * Math.sin(now * 24)); f.mat.userData.u.uFlash.value.setRGB(w + rd, w * 0.9 + rd * 0.1, w * 0.8); const bl = (now + 1) % 4.3 < 0.13 ? 0 : 0.8; f.eyes.forEach((e) => e.userData.lid(bl, e.userData.side));
  }
  // 空気中の火の粉
  if (Math.random() < 0.25) fx.spark(V((Math.random() - 0.5) * 12, 0.3, (Math.random() - 0.5) * 10 - 1), '#ff8a3a', 1, 0.5, 0.06, 4, -0.25, 1);
  fx.update(dt);
  const k = 1 - Math.exp(-rdt * camT.k); camS.az = lerp(camS.az, camT.az, k); camS.el = lerp(camS.el, camT.el, k); camS.dist = lerp(camS.dist, camT.dist, k); camS.look.lerp(camT.look, k);
  shake *= Math.exp(-rdt * 6); punch *= Math.exp(-rdt * 7); const az = camS.az + Math.sin(now * 0.3) * 0.03, ce = Math.cos(camS.el), D = camS.dist * (1 - punch * 0.12);
  cam.position.set(camS.look.x + Math.sin(az) * ce * D, Math.max(0.3, camS.look.y + Math.sin(camS.el) * D), camS.look.z + Math.cos(az) * ce * D); cam.lookAt(camS.look);
  cam.position.x += (Math.random() - 0.5) * shake * 0.6; cam.position.y += (Math.random() - 0.5) * shake * 0.6;
}
function draw() { if (quality > 0) composer.render(); else renderer.render(scene, cam); }
function loop(t) {
  requestAnimationFrame(loop); if (hidden) return; const raw = (t - last) / 1000; last = t; if (raw <= 0) return;
  // 重い端末では自動で画質を落とす
  if (raw < 0.25) { acc += raw; if (++frames >= 90) { if (acc / frames > 0.024 && quality > 0 && !DEV) { quality--; resize(); } acc = 0; frames = 0; } }
  tick(Math.min(raw, 0.05)); draw();
}
goTitle(); clay.normals(); tick(0.016); draw();
document.fonts?.ready.then(() => { $('load').style.opacity = 0; setTimeout(() => $('load').remove(), 450); });
if (DEV) window.G = { G, B, S, clay, heroS, foeS, P, spawnFoe, tick, draw, setCam, MATS, get foe() { return foe; }, get mode() { return mode; }, renderer, save, levelUp };
if (!DEV) requestAnimationFrame((t) => { last = t; loop(t + 1); });
addEventListener('resize', () => { if (mode === 'battle') setCam(...battleCam(), 3); else if (mode === 'sculpt') setCam(0, 0.13, fit(7.2, 4.5), 0, cam.aspect < 1 ? 1.75 : 1.9, 0, 3.5); else if (mode === 'title') setCam(...titleCam(), 2); });
