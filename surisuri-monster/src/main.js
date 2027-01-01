import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { uTime, lerpSkin, MATS } from './skin.js';
import { Clay } from './clay.js';
import { FOES, buildFoe } from './creature.js';
import { buildWorld, Fx } from './world.js';
import { PARTS, PART, SPECIES, speciesOf, Features } from './species.js';
import * as au from './audio.js';

const $ = (i) => document.getElementById(i);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const { clamp, lerp } = THREE.MathUtils;
const DEV = new URLSearchParams(location.search).has('dev');

const NAMES = ['トゲドン', 'ツンガー', 'ハリゴン', 'ガシガシ', 'ノビロン', 'ニョロガ', 'タワゴン', 'ドッシン', 'ズモモ', 'デカボン', 'マルポン', 'ポヨタ', 'ゴワッチ', 'ビリガン', 'モクゾー'];

// ---------- 保存 ----------
const KEY = 'surisuri-monster';
let save = { best: 0, zukan: [], mats: ['clay'], sp: [] };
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
const feats = new Features(clay);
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
  const s = document.createElement('span'); s.textContent = t; s.style.color = color; $('call').style.fontSize = `min(${Math.min(14.5, 84 / [...t].length)}vw, 19vh, 104px)`; s.style.setProperty('--d', d + 's');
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
const G = { stage: 0, lv: 0, power: 0, mat: 0, name: '', shot: '', exp: 0, sp: 'egg', parts: { head: 0, arm: 0, leg: 0, tail: 0 } };
const heroS = { pos: V(0, 2, 0), yaw: 0, yawT: 0, sq: 0, sqV: 0, scale: 1, tilt: 0, roll: 0, jig: V(0, 0, 0) };
let foe = null; const foeS = { home: V(0.55, 0, -2.5), pos: V(0, 0, 0), sq: 0, sqV: 0, lean: 0, arms: 0, yaw: 0, hit: 0, red: 0, kx: 0, scale: 1 };
const camS = { az: 0, el: 0.12, dist: 7, look: V(0, 1.7, 0) }, camT = { az: 0, el: 0.12, dist: 7, look: V(0, 1.7, 0), k: 3 };
function setCam(az, el, dist, x, y, z, k = 3, snap) { Object.assign(camT, { az, el, dist, k }); camT.look.set(x, y, z); if (snap) { Object.assign(camS, { az, el, dist }); camS.look.copy(camT.look); } }
const fit = (d, w) => Math.max(d, w / Math.min(cam.aspect, 1.5)); // 縦画面では引いて全体を入れる

function spawnFoe(stage, far = true) {
  if (foe) scene.remove(foe.group);
  foe = buildFoe(stage % FOES.length); scene.add(foe.group);
  foe.group.visible = true; foe.inner.visible = true;
  foeS.pos.set(far ? 0.9 : foeS.home.x, 0, far ? -4.6 : foeS.home.z); foeS.scale = 1; foeS.lean = foeS.arms = foeS.hit = foeS.red = foeS.kx = 0;
  foe.mat.color.set('#fff');
  const loop = Math.floor(stage / FOES.length);
  foe.label = ['', 'スーパー', 'ウルトラ', 'ゴッド'][Math.min(3, loop)] + foe.def.name;
  foe.group.children[0].scale.setScalar(foe.def.size * (1 + Math.min(loop, 3) * 0.07));
  return foe;
}

// ---------- タイトル ----------
function goTitle() {
  mode = 'title'; au.setMode('calm'); clay.reset(); decorate(); G.mat = 3; clay.openT = 1; spawnFoe(Math.floor(Math.random() * 5));
  heroS.scale = cam.aspect > 1.15 ? 0.86 : 0.74; placeOnPedestal(true); heroS.yaw = 0; heroS.tilt = heroS.roll = 0; world.pedestal.position.y = 0;
  ['sculpt', 'battle', 'result', 'zukan', 'hint'].forEach((i) => show(i, false)); show('title');
  $('best').textContent = save.best ? `さいこう ${save.best}たい げきは` : '';
  setCam(...titleCam(), 2, true);
}
const titleCam = () => cam.aspect > 1.15 ? [0.1, 0.1, 6.9, -1.35, 1.75, 0] : [0.1, 0.1, fit(6.8, 4.1), 0, 1.95, 0];
// タイトル用に育ちきったドラゴンを見せる
function decorate() { G.sp = 'all'; G.parts = { head: 50, arm: 50, leg: 50, tail: 60 }; feats.set('all'); clay.setGrow(G.parts, true); }

// ---------- そだてる（けいけんちを使って部位をこする） ----------
const S = { on: false, unit: 0, n: 0, resolve: null, part: 'head', sp: '', done: 0 };
const PER_LV = 16; // 全体レベルひとつに必要なけいけんち
const plv = (k) => Math.floor(G.parts[k] / 7); // 部位レベル
const partLv = () => Object.fromEntries(PARTS.map((k) => [k, plv(k)]));
async function sculpt(first) {
  mode = 'sculpt'; au.setMode('calm'); ['title', 'result', 'battle'].forEach((i) => show(i, false));
  spawnFoe(G.stage); clay.openT = first ? 0 : 1; clay.mouthOpen = 0;
  if (first) {
    clay.reset(); G.lv = 1; G.power = 0; G.mat = 0; G.exp = 80; G.parts = { head: 0, arm: 0, leg: 0, tail: 0 }; S.sp = ''; setSpecies(true);
    lerpSkin(clay.mat, MATS[0], 1); lerpSkin(clay.lidMat, MATS[0], 1);
  }
  heroS.yaw = heroS.yawT = 0; heroS.tilt = heroS.roll = 0; heroS.scale = 1; clay.measure(); placeOnPedestal(true); world.pedestal.position.y = 0;
  setCam(...sculptCam(), 3.5); $('foeName').textContent = foe.label; $('weakT').textContent = PART[foe.def.weak].name;
  Object.assign(S, { on: true, unit: 0, n: 0, done: 0, max: G.exp, rubbed: false }); selectPart(first ? 'arm' : foe.def.weak); hudSculpt(); show('sculpt');
  hint(first ? 'すきな ところを すりすり！' : 'もっと そだてよう！', cam.aspect > 1 ? '36%' : '45%');
  await new Promise((r) => (S.resolve = r)); S.on = false; au.rub(0); hint(''); show('sculpt', false);
}
const sculptCam = () => [0, 0.13, fit(7.4, 4.9), 0, cam.aspect < 1 ? 1.6 : 1.55, 0];
function placeOnPedestal(snap) { const y = 0.95 - clay.info.bottom * heroS.scale; if (snap) heroS.pos.set(0, y, 0); else heroS.pos.y += (y - heroS.pos.y) * 0.15; }
function selectPart(k, turn = true) { S.part = k; if (turn) heroS.yawT = PART[k].yaw; for (const b of $('parts').children) b.classList.toggle('on', b.dataset.p === k); }
function hudSculpt() {
  for (const b of $('parts').children) { const k = b.dataset.p; b.children[1].textContent = 'Lv.' + plv(k); b.children[2].firstChild.style.transform = `scaleX(${(G.parts[k] % 7) / 7})`; }
  $('spT').textContent = SPECIES[G.sp].name; $('lvT').textContent = 'Lv.' + G.lv; $('matT').textContent = MATS[G.mat].name;
  $('sec').textContent = Math.ceil(G.exp); $('clock').style.setProperty('--p', S.max ? G.exp / S.max : 0);
}
function setSpecies(quiet) {
  const s = speciesOf(G.parts); if (s === G.sp && !quiet) return; G.sp = s; feats.set(s); if (quiet) return;
  const nw = !save.sp.includes(s); if (nw) { save.sp.push(s); store(); }
  au.sfx.charge(3); flash(0.45, '#ffe9a8'); fx.ring(heroS.pos, '#ffe9a8', 4, 0.5, false, cam); fx.spark(heroS.pos, '#ffd23c', 50, 6, 0.17, 0.8, 4); shake = Math.max(shake, 0.2); heroS.sqV += 6; buzz([20, 20, 50]);
  call(SPECIES[s].name + '！', '#ffd23c', 1.2, nw ? 'しんしゅ はっけん' : 'しゅぞく へんか');
}
function levelUp() {
  G.power -= PER_LV; G.lv++;
  if (G.lv <= 5) G.mat = G.lv - 1; else if (G.lv % 2 === 0) { const r = [5, 6, 7].filter((i) => i !== G.mat); G.mat = r[Math.floor(Math.random() * r.length)]; }
  const m = MATS[G.mat], changed = G.lv <= 5 || G.lv % 2 === 0, c = m.rim || m.crack || m.b;
  if (!save.mats.includes(m.id)) { save.mats.push(m.id); store(); }
  if (changed && m.rare) { au.sfx.rare(); flash(0.9); slowmo(0.35, 0.5); call(m.name + '！', '#ffd23c', 1.5, 'レア そざい'); shake = 0.35; fx.spark(heroS.pos, c, 120, 8, 0.24, 1.1, 4); buzz([30, 40, 30, 40, 90]); }
  else { au.sfx.level(G.lv); flash(0.35); num(heroS.pos.clone().add(V(0, 1.2, 0)), changed ? m.name + '！' : 'レベルアップ！', 'tx'); shake = 0.16; fx.spark(heroS.pos, c, 60, 6, 0.18, 0.8, 5); buzz(40); }
  fx.ring(heroS.pos, c, 3.6, 0.5, false, cam); heroS.sqV += 5;
}
// けいけんちを全部もどして、育て直す
async function respec() {
  if (!S.on || S.rounding) return; S.rounding = true; au.sfx.swing(); heroS.sqV -= 7; const t = PARTS.reduce((s, k) => s + G.parts[k], 0);
  await tween(0.45, () => clay.relax(0.2)); G.exp += t; S.max = G.exp; S.done = 0; for (const k of PARTS) G.parts[k] = 0; clay.setGrow(G.parts); G.sp = ''; G.sp = 'egg'; feats.set('egg'); S.refund = t; hudSculpt(); S.rounding = false;
}

// ---------- 指の入力 ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(), tmp = V(0, 0, 0), tmp2 = V(0, 0, 0), inv = new THREE.Matrix4();
const P = { id: null, x: 0, y: 0, px: 0, py: 0, onClay: false, depth: V(0, 0, 0), spd: 0, sx: 0, sy: 0, t: 0, still: 0, dodged: false, rev: 0, dist: 0, acc: 0, dir: new THREE.Vector2() };
const castRay = (x, y) => { ndc.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2); ray.setFromCamera(ndc, cam); return ray.ray; };
function localRay(x, y) { clay.mesh.updateWorldMatrix(true, false); inv.copy(clay.mesh.matrixWorld).invert(); const r = castRay(x, y).clone().applyMatrix4(inv); r.direction.normalize(); return r; }
function freshStroke() { Object.assign(P, { sx: P.x, sy: P.y, t: 0, still: 0, dodged: false, rev: 0, dist: 0, acc: 0 }); P.dir.set(0, 0); }
canvas.addEventListener('pointerdown', (e) => {
  au.unlock(); if (P.id !== null) return; P.id = e.pointerId; try { canvas.setPointerCapture(e.pointerId); } catch {}
  P.x = P.px = e.clientX; P.y = P.py = e.clientY; P.onClay = false; freshStroke();
  if (mode === 'sculpt' && S.on) { const i = clay.pick(localRay(P.x, P.y)); if (i >= 0) { P.onClay = true; P.depth.fromArray(clay.pos, i * 3); } }
});
canvas.addEventListener('pointermove', (e) => { if (e.pointerId === P.id) { P.x = e.clientX; P.y = e.clientY; } });
const up = (e) => {
  if (e.pointerId !== P.id) return; const quick = P.t < 0.3, dx = P.x - P.sx, dy = P.y - P.sy;
  if (mode === 'battle' && B.on && !P.dodged) { if (quick && P.rev === 0 && Math.hypot(dx, dy) > flick()) dodge(dx, dy); else if (quick && P.dist < 12) strike(); }
  P.id = null;
};
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', (e) => { if (e.pointerId === P.id) P.id = null; });
addEventListener('contextmenu', (e) => e.preventDefault()); document.addEventListener('gesturestart', (e) => e.preventDefault()); document.addEventListener('touchmove', (e) => { if (!e.target.closest?.('#zukan')) e.preventDefault(); }, { passive: false });
const flick = () => Math.max(30, Math.min(innerWidth, innerHeight) * 0.085);

function input(dt) {
  const dx = P.x - P.px, dy = P.y - P.py, px = Math.hypot(dx, dy), L = px / Math.min(innerWidth, innerHeight, 700);
  P.spd = lerp(P.spd, P.id !== null ? L / Math.max(dt, 0.008) : 0, 0.35); P.t += dt;
  if (P.id === null || px < 0.5) { P.still += dt; if (P.id !== null && P.still > 0.1 && P.dist > 0) freshStroke(); au.rub(P.id === null ? 0 : P.spd * 0.3); return; }
  P.still = 0; P.dist += px;
  if (mode === 'sculpt' && S.on) {
    if (!P.onClay) { heroS.yawT = heroS.yaw += dx * 0.009; au.rub(0); } else rubClay(dt, L);
  } else if (mode === 'battle') rubBattle(L, dx, dy, px);
  P.px = P.x; P.py = P.y;
}
const la = V(0, 0, 0), lb = V(0, 0, 0), ld = V(0, 0, 0);
function rubClay(dt, L) {
  // カメラに平行な面の上で、指の動きをねんどの座標に変換する
  const r = localRay(P.px, P.py); cam.getWorldDirection(tmp).transformDirection(inv); plane.setFromNormalAndCoplanarPoint(tmp, P.depth);
  if (!r.intersectPlane(plane, la)) return; if (!localRay(P.x, P.y).intersectPlane(plane, lb)) return;
  const total = lb.distanceTo(la), steps = clamp(Math.ceil(total / 0.14), 1, 4), has = G.exp > 0 && !S.rounding, use = has ? Math.min(G.exp, L * 2.3, dt * 4.4) : 0;
  ld.copy(lb).sub(la).multiplyScalar(0.22 / steps); let part = S.part;
  for (let i = 1; i <= steps; i++) {
    const k = i / steps, vi = clay.pick(localRay(lerp(P.px, P.x, k), lerp(P.py, P.y, k)));
    if (vi >= 0) { P.depth.fromArray(clay.pos, vi * 3); part = clay.partOf(vi); } else P.depth.addScaledVector(ld, 2);
    if (has) clay.rub(P.depth, ld, 0.4, (use * 0.012) / steps);
  }
  heroS.sqV += Math.min(0.5, L * 2); heroS.jig.x += (P.x - P.px) * 0.0009; S.unit += L; au.rub(P.spd * 0.55, clamp(G.power / PER_LV, 0, 1));
  tmp2.copy(P.depth).applyMatrix4(clay.mesh.matrixWorld); const m = MATS[G.mat];
  if (!has) { if (S.unit > 1) { S.unit = 0; num(tmp2, 'けいけんちが ない！', 'sm'); } return; }
  if (part !== S.part) selectPart(part, false); if (!S.rubbed) { S.rubbed = true; setTimeout(() => hint(''), 1100); }
  const before = plv(part); G.exp = Math.max(0, G.exp - use); G.parts[part] += use; clay.setGrow(G.parts); if (S.refund > 0) S.refund -= use; else G.power += use; // 育て直しぶんは全体レベルに二重加算しない
  if (L > 0.006) fx.spark(tmp2, m.metal ? '#ffc36a' : m.glow ? '#ff6a20' : m.b, L > 0.03 ? 5 : 2, 2.6, 0.08, 0.5, 7, 0.4);
  if (S.unit > 0.8) { S.unit = 0; S.n++; au.sfx.tick(S.n); buzz(6); }
  if (plv(part) > before) { au.sfx.charge(1); num(tmp2, `${PART[part].name} Lv.${plv(part)}`, 'tx'); heroS.sqV += 3; fx.ring(tmp2, '#ffe9a8', 1.3, 0.3, false, cam); }
  if (G.power >= PER_LV) levelUp(); setSpecies();
}

// ---------- バトル: こする=連続攻撃 / スワイプ=回避 ----------
const B = {};
const COMBO = ['arm', 'arm', 'leg', 'tail', 'arm', 'head'];
const ATK = { rush: { name: 'とっしん', need: 'side' }, shot: { name: 'たま', need: 'side' }, wave: { name: 'じしん', need: 'up' } };
const heroHome = (s = heroS.scale) => V(cam.aspect < 1 ? -0.25 : -0.5, -clay.info.bottom * s, 2.3);
const battleCam = () => cam.aspect < 1 ? [0.1, 0.34, fit(9, 4.5), 0.05, 0.75, 0] : [0.42, 0.24, 8.4, 0, 1, 0];
const foeC = () => V(foeS.pos.x, foeS.pos.y + foe.height * 0.5, foeS.pos.z);
const heroC = () => V(heroS.pos.x, heroS.pos.y + (clay.info.top + clay.info.bottom) * 0.5 * heroS.scale, heroS.pos.z);
const right = () => V(Math.cos(camS.az), 0, -Math.sin(camS.az));
async function battle() {
  const st = G.stage, d = foe.def, i = clay.info, lv = partLv();
  Object.assign(B, { on: false, over: false, t: 0, eng: 0, last: 9, cool: 0, combo: 0, seq: 0, side: 1, gauge: B.gauge || 0, rush: 0, rushU: 0, n: 0, dg: null, dgCool: 0, hurt: 0, yaw: 0, spin: 0, hop: 0,
    st: 'idle', next: st ? 1.7 : 3.2, tele: 0, act: null, ai: 0, stun: 0, shots: [], lv,
    eMax: Math.round(330 * (1 + 0.6 * st + 0.1 * st * st) * (d.boss ? 1.4 : 1)), pMax: Math.round(100 + 9 * G.lv), atk: 7 * (1 + 0.2 * (G.lv - 1)), cad: 0.19 / (1 + 0.035 * lv.leg), hitP: 20 * (1 + 0.36 * st + 0.02 * st * st) * (d.boss ? 1.2 : 1) });
  B.eHp = B.eMax; B.pHp = B.pMax; clay.openT = 1;
  const from = heroS.pos.clone(), sc0 = heroS.scale, sc1 = (1.7 / Math.max(i.H, i.W * 0.9)) * Math.min(1.35, 1 + 0.02 * G.lv), to = heroHome(sc1), fy = Math.atan2(Math.sin(heroS.yaw), Math.cos(heroS.yaw));
  setCam(...battleCam(), 2.6); au.sfx.swing(); au.setMode(d.boss ? 'boss' : 'battle');
  tween(0.9, (k) => { world.pedestal.position.y = -1.3 * k; }, E.in); const fp = foeS.pos.clone(); tween(0.9, (k) => { foeS.pos.lerpVectors(fp, foeS.home, k); });
  await tween(0.75, (k) => { heroS.pos.lerpVectors(from, to, k); heroS.pos.y += Math.sin(k * Math.PI) * 1.5; heroS.scale = lerp(sc0, sc1, k); heroS.yaw = heroS.yawT = lerp(fy, FACE, k); });
  shake = 0.25; heroS.sqV -= 7; au.sfx.hit(1); fx.ring(V(to.x, 0.06, to.z), '#ffcf9a', 2.2, 0.4, true); fx.spark(V(to.x, 0.1, to.z), '#c98a5a', 20, 3, 0.16, 0.5, 5);
  $('eName').textContent = foe.label; $('eWeak').textContent = 'よわてん ' + PART[d.weak].name; $('pName').textContent = G.name; $('pLv').textContent = `Lv.${G.lv} ${SPECIES[G.sp].name}`; $('combo').textContent = '';
  hudBattle(); show('battle'); au.sfx.roar(d.boss); foeS.arms = 1; foeS.sqV += 6; shake = d.boss ? 0.45 : 0.2; call(foe.label, '#ff7a4a', 1.1, d.boss ? 'ボス とうじょう' : ''); await wait(1); foeS.arms = 0;
  mode = 'battle'; B.on = true; P.px = P.x; P.py = P.y; freshStroke(); if (st === 0) hint('すりすりで れんぞく こうげき！', '58%');
  return new Promise((r) => (B.resolve = r));
}
const FACE = 2.75;
function hudBattle() {
  for (const [id, h, m] of [['eHp', B.eHp, B.eMax], ['pHp', B.pHp, B.pMax]]) { const t = `scaleX(${clamp(h / m, 0, 1)})`, b = $(id); b.children[0].style.transform = t; b.children[1].style.transform = t; }
  $('fv').firstChild.style.transform = `scaleX(${B.rush > 0 ? B.rush / 4.5 : Math.min(1, B.gauge)})`; $('fv').classList.toggle('on', B.rush > 0);
}
const threat = () => B.st === 'tele' || B.st === 'act';
function rubBattle(L, dx, dy, px) {
  if (!B.on || B.over) return; au.rub(P.spd * 0.35, 0.4);
  if (P.dir.x * dx + P.dir.y * dy < 0) P.rev++; P.dir.set(dx / px, dy / px);
  if (B.rush > 0) { B.rushU += L; if (B.rushU > 0.1) { B.rushU = 0; flurry(); } return; }
  // 敵が構えている間は、新しくはらった最初の動きを回避として扱う
  const ox = P.x - P.sx, oy = P.y - P.sy;
  if (threat() && !P.dodged && P.rev === 0 && P.t < 0.35) { if (Math.hypot(ox, oy) > flick()) { P.dodged = true; dodge(ox, oy); } return; }
  if (P.rev > 0 || P.t > 0.3) { P.acc += L; if (P.acc > 0.13) { P.acc = 0; strike(); } }
}
function dodge(dx, dy) {
  if (!B.on || B.over || B.dg || B.dgCool > 0 || B.rush > 0 || B.hurt > 0.25) return; P.dodged = true;
  const dir = Math.abs(dx) > Math.abs(dy) * 0.9 ? 'side' : dy < 0 ? 'up' : 'back';
  B.dg = { dir, s: Math.sign(dx) || 1, t: 0, d: dir === 'up' ? 0.66 : 0.5 }; B.last = 9; B.eng = Math.min(B.eng, 0.25); au.sfx.dodge(); buzz(12); heroS.sqV += dir === 'up' ? 7 : 3; fx.spark(V(heroS.pos.x, 0.1, heroS.pos.z), '#d9a06f', 14, 3, 0.17, 0.4, 3);
}
function strike() {
  if (!B.on || B.over || B.dg || B.hurt > 0 || B.rush > 0) return; B.last = 0; hint('');
  if (B.eng < 0.72 || B.cool > 0) return; // まず飛び込む
  const big = B.seq % COMBO.length === COMBO.length - 1, p = COMBO[B.seq % COMBO.length], lv = B.lv[p], weak = p === foe.def.weak; B.seq++; B.combo++; B.cool = B.cad * (big ? 1.9 : 1);
  swing(p, big); const stun = B.stun > 0 ? 1.6 : 1, v = B.atk * (0.7 + 0.13 * lv) * (big ? 2.6 : p === 'tail' ? 1.4 : 1) * (weak ? 1.6 : 1) * stun * (1 + Math.min(0.5, B.combo * 0.01));
  const c = foeC(); c.x += (Math.random() - 0.5) * 0.9; c.y += (Math.random() - 0.5) * foe.height * 0.45; c.z += 0.8;
  au.sfx.strike(p, B.combo, big); fx.spark(c, weak ? '#ffd23c' : '#ffb070', big ? 50 : 14, big ? 7 : 4.5, big ? 0.2 : 0.13, 0.45, 5); if (big || weak) fx.ring(c, weak ? '#ffd23c' : '#fff0d0', big ? 2.8 : 1.4, 0.26, false, cam);
  hitstop(big ? 0.085 : 0.025); shake = Math.max(shake, big ? 0.38 : 0.1); punch = Math.max(punch, big ? 0.7 : 0.12); buzz(big ? 40 : 10); B.gauge += big ? 0.05 : 0.014; foeS.kx += big ? 0.5 : 0.1;
  damage(v, big || weak ? (big ? 'big' : 'wk') : 'sm'); $('combo').textContent = B.combo > 2 ? B.combo + ' コンボ' : ''; $('combo').style.animation = 'none'; $('combo').offsetWidth; $('combo').style.animation = '';
  if (B.gauge >= 1 && !B.over) startRush();
}
// 部位ごとの体の動き
function swing(p, big) {
  const L = clay.limb; if (p === 'arm') { B.side *= -1; L[B.side > 0 ? 'armR' : 'armL'] = 1.7; B.yaw = B.side * 0.5; }
  else if (p === 'leg') { L[B.side > 0 ? 'legR' : 'legL'] = 2; B.hop = 0.55; B.tiltV = -0.35; }
  else if (p === 'tail') { L.tail = -1.6; B.spin = 6.283; }
  else { L.head = 1.5; B.tiltV = big ? 0.95 : 0.6; B.hop = 0.3; }
  clay.mouthOpen = 1; heroS.sqV += 3;
}
function damage(v, cls) {
  v = Math.max(1, Math.round(v * (0.9 + Math.random() * 0.2))); B.eHp -= v; const c = foeC(); c.y += foe.height * 0.2; num(c, v, cls); foeS.hit = 1; foeS.sqV -= cls === 'big' ? 9 : 3; hudBattle(); if (B.eHp <= 0 && !B.over) kill();
}
function startRush() {
  cancelFoe(); B.rush = 4.5; B.n = 0; B.stun = 0; flash(0.6, '#8fe6ff'); au.sfx.rare(); call(SPECIES[G.sp].move + '！', '#35c6f0', 1.3, 'いっぱい こすれ！'); shake = 0.3; clay.mouthOpen = 1; slowmo(0.3, 0.35);
}
function flurry() {
  const p = foeC(); p.x += (Math.random() - 0.5) * 1.3; p.y += (Math.random() - 0.5) * foe.height * 0.6; p.z += 0.9; B.n++; swing(PARTS[B.n % 4], false); B.spin = B.n % 4 === 3 ? 6.283 : B.spin; B.combo++;
  au.sfx.flurry(B.n); fx.spark(p, B.n % 2 ? '#7fe6ff' : '#ffd23c', 9, 5, 0.15, 0.4, 4); if (B.n % 3 === 0) fx.ring(p, '#bff4ff', 1.5, 0.22, false, cam); shake = Math.max(shake, 0.12); buzz(8); $('combo').textContent = B.combo + ' コンボ'; damage(B.atk * 1.1, 'sm');
}
function endRush() { // しめの一発
  B.rush = 0; B.gauge = 0; B.next = 1.6; swing('head', true); const c = foeC(); flash(0.5, '#ffe9a8'); au.sfx.hit(3); au.sfx.boom(); shake = 0.6; punch = 1; slowmo(0.3, 0.3); fx.spark(c, '#ffd23c', 110, 9, 0.24, 0.9, 4); fx.ring(c, '#ffe9a8', 5, 0.5, false, cam); foeS.kx += 1; B.stun = 1; damage(B.atk * (4 + B.n * 0.12), 'big');
}
function cancelFoe() { B.st = 'idle'; B.act = null; foeS.red = 0; $('warn').style.display = 'none'; for (const s of B.shots) scene.remove(s.m); B.shots = []; }

// --- 敵の攻撃 ---
function telegraph() {
  const list = foe.def.atk, k = (B.kind = list[B.ai++ % list.length]); B.st = 'tele'; B.teleM = B.tele = Math.max(0.62, 1.05 - G.stage * 0.035); foeS.red = 1; au.sfx.warn();
  const w = $('warn'), side = ATK[k].need === 'side'; w.className = side ? 'side' : 'up'; $('wt').textContent = side ? 'よこに よけろ！' : 'ジャンプ！'; w.style.display = 'grid'; placeWarn();
  if (P.id !== null && P.still > 0.05) freshStroke();
  const key = side ? 'tS' : 'tU'; if (!save[key]) { save[key] = 1; store(); slowmo(0.35, 1.2); hint(side ? 'シュッと よこに スワイプ！' : 'うえに スワイプで ジャンプ！', '66%'); setTimeout(() => hint(''), 2600); }
}
function placeWarn() { const c = heroC(), [x, y] = toScreen(c), w = $('warn'); w.style.left = clamp(x, 130, innerWidth - 130) + 'px'; w.style.top = Math.min(y, innerHeight - 250) + 'px'; }
function startAct() {
  B.st = 'act'; $('warn').style.display = 'none'; B.act = { k: B.kind, t: 0, from: foeS.pos.clone(), hit: false, n: 0, max: foe.def.boss ? 3 : G.stage > 2 ? 2 : 1 };
  if (B.kind === 'rush') { au.sfx.roar(foe.def.boss); au.sfx.swing(); }
}
// 攻撃が当たる瞬間の判定。直前によけるほど「みきり」
function impact(need, at) {
  if (B.over) return false; const g = B.dg, ok = g && g.t < g.d * 0.92 && g.dir === need;
  if (ok) {
    const perfect = g.t < 0.24; B.gauge += perfect ? 0.3 : 0.12;
    if (perfect) { call('みきった！', '#35c6f0', 0.9); au.sfx.counter(); flash(0.35, '#bff4ff'); slowmo(0.22, 0.55); B.perfect = true; buzz([20, 20, 60]); fx.ring(heroC(), '#8ff0ff', 3.2, 0.45, false, cam); fx.spark(heroC(), '#8ff0ff', 40, 5, 0.16, 0.6, 2); punch = 0.6; }
    else { num(heroC().add(V(0, 0.9, 0)), 'かわした！', 'tx'); au.sfx.orb(7); }
    hudBattle(); return false;
  }
  const guard = g && g.dir === 'back', v = Math.round(B.hitP * (guard ? 0.45 : 1) * (0.9 + Math.random() * 0.2)); B.pHp -= v; num(heroC(), v, 'bad'); if (guard) num(heroC().add(V(0, 0.7, 0)), 'ガード！', 'tx');
  B.combo = 0; B.seq = 0; $('combo').textContent = ''; B.hurt = guard ? 0.2 : 0.5; B.eng = 0; B.last = 9; au.sfx.hurt(); shake = guard ? 0.25 : 0.55; hitstop(0.08); heroS.sqV -= 9; heroS.jig.z += 0.5; buzz(70); fx.spark(at || heroC(), '#ff6a3a', 36, 6, 0.18, 0.5, 6);
  const q = $('vig'); q.style.transition = 'none'; q.style.opacity = guard ? 0.4 : 0.85; q.offsetWidth; q.style.transition = 'opacity .5s'; q.style.opacity = 0; hudBattle(); if (B.pHp <= 0) lose(); return true;
}
function endAct() { B.st = 'idle'; B.act = null; foeS.red = 0; foeS.arms = 0; if (B.perfect) { B.perfect = false; B.stun = 1.7; num(foeC(), 'スキあり！', 'tx'); B.next = 1.2; } else B.next = Math.max(1.1, 2.5 - G.stage * 0.1) + Math.random() * 0.8; }
const shotGeo = new THREE.IcosahedronGeometry(0.3, 3);
function stepFoe(dt) {
  const h = foeS.home;
  if (B.stun > 0) { B.stun -= dt; foeS.lean = Math.sin(now * 9) * 0.12; foeS.red = 0; if (Math.random() < 0.3) fx.spark(foeC().add(V(0, foe.height * 0.55, 0)), '#ffe9a8', 1, 1.5, 0.12, 0.5, 0); return; }
  if (B.st === 'idle') { B.next -= dt; foeS.pos.lerp(tmp.copy(h), 1 - Math.exp(-dt * 8)); if (B.next <= 0 && B.rush <= 0) telegraph(); return; }
  if (B.st === 'tele') {
    B.tele -= dt; placeWarn(); const k = 1 - B.tele / B.teleM; foeS.lean = lerp(foeS.lean, B.kind === 'rush' ? -0.4 : -0.2, 0.14); foeS.arms = lerp(foeS.arms, 1, 0.16); foeS.pos.z = h.z - k * (B.kind === 'rush' ? 0.7 : 0.1);
    $('warn').classList.toggle('now', B.tele < 0.32); if (B.kind === 'shot') fx.gather(foeC().add(V(0, 0.3, 0.9)), foe.def.glow, 2, 1.1); if (B.tele <= 0) startAct(); return;
  }
  const a = B.act; a.t += dt;
  if (a.k === 'rush') {
    const to = tmp2.copy(heroHome()).setY(0); to.z += 0.2;
    if (a.t < 0.3) { const k = (a.t / 0.3) ** 2; foeS.pos.lerpVectors(a.from, to, k); foeS.lean = lerp(-0.4, 0.55, k); foeS.arms = 1 - 2 * k; fx.spark(V(foeS.pos.x, 0.1, foeS.pos.z), '#c98a5a', 2, 2, 0.2, 0.5, 2); if (!a.hit && k > 0.62) { a.hit = true; impact('side'); } }
    else if (a.t < 0.5) { foeS.lean *= 0.85; } else if (a.t < 0.95) { foeS.pos.lerpVectors(to, h, E.io((a.t - 0.5) / 0.45)); foeS.lean *= 0.9; foeS.arms = 0; } else endAct();
  } else if (a.k === 'wave') {
    const u = 0.42; if (a.t < u) { foeS.pos.y = Math.sin((a.t / u) * Math.PI) * 1.5; foeS.arms = 1; }
    else { if (!a.land) { a.land = true; foeS.pos.y = 0; foeS.sqV -= 11; foeS.arms = -0.6; shake = 0.5; au.sfx.boom(); const p = V(foeS.pos.x, 0.08, foeS.pos.z); fx.ring(p, '#ff8a3a', 7.5, 0.75, true); fx.ring(p, '#ffe0a0', 6, 0.75, true); fx.spark(p, '#c98a5a', 60, 7, 0.24, 0.8, 9, 0.2); } if (!a.hit && a.t > u + 0.2) { a.hit = true; impact('up'); } if (a.t > u + 0.6) endAct(); }
  } else {
    if (a.n < a.max && a.t > a.n * 0.72) { a.n++; const m = new THREE.Mesh(shotGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(foe.def.glow).multiplyScalar(2.6) })); scene.add(m); B.shots.push({ m, t: 0, from: foeC().add(V(0, 0.3, 0.8)) }); foeS.arms = -0.8; foeS.sqV += 5; au.sfx.swing(); }
    foeS.arms = lerp(foeS.arms, a.n < a.max ? 1 : 0, 0.08); if (a.n >= a.max && !B.shots.length) endAct();
  }
  for (const s of [...B.shots]) {
    s.t += dt / 0.52; const to = heroHome(); to.y = 0.8; s.m.position.lerpVectors(s.from, to, s.t); s.m.position.y += Math.sin(s.t * 3.14) * 0.5; s.m.scale.setScalar(1 + Math.sin(now * 40) * 0.12); fx.spark(s.m.position, foe.def.glow, 2, 0.7, 0.2, 0.35, 0);
    if (!s.hit && s.t > 0.93) { s.hit = true; if (impact('side', s.m.position)) s.t = 9; } if (s.t > 1.35) { scene.remove(s.m); B.shots.splice(B.shots.indexOf(s), 1); }
  }
}
// --- 主人公の位置は毎フレーム、踏み込み・回避・のけぞりから合成する ---
function stepHero(dt) {
  const home = heroHome(), near = foeS.home.clone().lerp(home, 0.42), R = right(); near.y = home.y; near.addScaledVector(R, -0.85);
  B.last += dt; B.cool -= dt; B.dgCool -= dt; B.hurt = Math.max(0, B.hurt - dt); const want = B.rush > 0 || B.last < 0.38 ? 1 : 0; B.eng += (want - B.eng) * (1 - Math.exp(-dt * (want ? 15 : 7))); if (B.last > 1.6) { B.combo = 0; B.seq = 0; $('combo').textContent = ''; }
  heroS.pos.lerpVectors(home, near, B.eng); let roll = 0;
  if (B.dg) { const g = B.dg; g.t += dt; const k = Math.min(1, g.t / g.d), s = Math.sin(k * Math.PI); if (g.dir === 'side') { heroS.pos.addScaledVector(R, g.s * 2 * Math.min(1, s * 1.25)); heroS.pos.y += s * 0.35; roll = g.s * E.io(k) * 6.283; } else if (g.dir === 'up') heroS.pos.y += s * 2.2; else heroS.pos.z += s * 0.9;
    if (Math.random() < 0.8) fx.spark(heroC(), '#9fe8ff', 2, 0.8, 0.2, 0.3, 0); if (k >= 1) { B.dg = null; B.dgCool = 0.06; heroS.sqV -= 4; } }
  B.hop = Math.max(0, B.hop - dt * 2.6); B.yaw *= Math.exp(-dt * 10); B.tiltV = (B.tiltV || 0) * Math.exp(-dt * 9); B.spin = Math.max(0, B.spin - dt * 34);
  heroS.pos.y += Math.sin(Math.min(1, B.hop * 2) * Math.PI * 0.5) * B.hop * 1.1; if (B.hurt > 0) heroS.pos.z += Math.sin((B.hurt / 0.5) * Math.PI) * 0.8;
  heroS.yaw = FACE + B.yaw + B.spin; heroS.tilt = B.tiltV + (B.eng - (B.pe || 0)) * 2 - (B.hurt > 0 ? 0.5 * B.hurt : 0); B.pe = B.eng; heroS.roll = roll;
}
function stepBattle(dt) {
  if (B.over) return; B.t += dt; B.slowHud = (B.slowHud || 0) + dt;
  if (B.rush > 0) { B.rush -= dt; hudBattle(); if (B.rush <= 0) endRush(); }
  if (B.over) return; stepHero(dt); stepFoe(dt);
}
async function kill() {
  B.over = true; B.on = false; cancelFoe(); hint(''); au.rub(0); const c = foeC(), g = foe.def.glow; B.rush = 0; B.gauge = Math.min(0.5, B.gauge);
  slowmo(0.22, 0.7); flash(0.8); au.sfx.hit(3); shake = 0.5; buzz([60, 40, 120]);
  await wait(0.28); foe.group.visible = false; au.sfx.boom(); shake = 0.75; fx.burst(c, foe.def.body().prims[0].col, 60); fx.spark(c, g, 190, 10, 0.3, 1.3, 5); fx.spark(c, '#fff0c0', 60, 6, 0.2, 1.6, 2); fx.ring(c, g, 6, 0.7, false, cam); fx.ring(V(c.x, 0.07, c.z), '#ffd0a0', 7, 0.8, true);
  clay.mouthOpen = 1; const h = heroHome(), a = heroS.pos.clone(); tween(0.4, (k) => { heroS.pos.lerpVectors(a, h, k); heroS.tilt *= 0.8; heroS.roll *= 0.8; });
  const gain = Math.round((28 + 3 * G.stage) * (foe.def.boss ? 1.8 : 1)); await wait(0.45); call('げきは！', '#ffd23c', 1.3); au.sfx.win(); au.setMode('calm'); show('battle', false);
  // けいけんちの玉が飛び散って、吸い込まれる
  const orbs = Array.from({ length: 16 }, (_, i) => { const m = new THREE.Mesh(shotGeo, orbMat); m.scale.setScalar(0.42); scene.add(m); const e = V(c.x + (Math.random() - 0.5) * 4.5, 0.25, c.z + Math.random() * 3); return { m, e, d: 0.55 + i * 0.055 }; });
  const y0 = heroS.yaw; setCam(0.25, 0.18, fit(6.6, 4), h.x, 1.15, h.z - 0.2, 3.2); let got = 0;
  await tween(1.9, (k) => {
    const t = k * 1.9; heroS.yaw = lerp(y0, 6.283 + 0.25, Math.min(1, k * 2.2)); heroS.pos.y = h.y + Math.abs(Math.sin(k * 12.57)) * 0.5 * (k > 0.25 ? 1 : 0);
    orbs.forEach((o, i) => { if (o.x) return; if (t < 0.5) { const q = t / 0.5; o.m.position.lerpVectors(c, o.e, q); o.m.position.y += Math.sin(q * 3.14) * 1.8; } else if (t > o.d) { const q = Math.min(1, (t - o.d) / 0.3); o.m.position.lerpVectors(o.e, heroC(), q * q); if (q >= 1) { o.x = 1; scene.remove(o.m); au.sfx.orb(got++); fx.spark(heroC(), '#9dff6a', 6, 3, 0.13, 0.4, 2); heroS.sqV += 2; } } });
  }, E.lin);
  orbs.forEach((o) => scene.remove(o.m)); G.exp += gain; num(heroC().add(V(0, 1, 0)), `けいけんち +${gain}`, 'exp'); au.sfx.charge(3); await wait(0.7); B.resolve(true);
}
const orbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.9, 3.2, 0.5) });
async function lose() {
  B.over = true; B.on = false; cancelFoe(); au.rub(0); hint(''); slowmo(0.3, 0.6); au.setMode('calm'); au.sfx.lose(); clay.openT = 0; clay.mouthOpen = 0.6; const y = heroS.pos.y, t0 = heroS.tilt, h = heroHome();
  await tween(0.8, (k) => { heroS.roll = k * 1.5; heroS.tilt = t0 * (1 - k); heroS.pos.y = lerp(y, h.y * 0.65, k); }, E.in); await wait(0.6); B.resolve(false);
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
  clay.measure(); const sp = SPECIES[G.sp];
  if (first) G.name = NAMES[Math.floor(Math.random() * NAMES.length)];
  heroS.yawT = null;
  heroS.yaw = Math.atan2(Math.sin(heroS.yaw), Math.cos(heroS.yaw)); const y0 = heroS.yaw;
  setCam(0.2, 0.05, fit(5.4, 3.5), 0, heroS.pos.y, 0, 5); await tween(0.45, (k) => { heroS.yaw = y0 * (1 - k); });
  for (let k = 0; k < 3; k++) { heroS.sqV += 4 + k * 3; shake = 0.08 + k * 0.06; au.sfx.stamp(); fx.spark(heroS.pos, '#ffd890', 14, 4, 0.12, 0.5, 5); await wait(0.2 - k * 0.04); }
  clay.openT = 1; clay.open = 1; clay.mouthOpen = 1; flash(0.9); shake = 0.45; au.sfx.roar(false); au.sfx.rare(); fx.ring(heroS.pos, '#ffe9a8', 5, 0.6, false, cam); fx.spark(heroS.pos, '#ffd23c', 110, 8, 0.2, 1, 4); buzz([30, 30, 100]);
  call(G.name, '#ffd23c', 1.6, `${MATS[G.mat].name}の ${sp.name}`); await wait(1.5); clay.mouthOpen = 0.2; G.shot = snapshot();
}
let running = false;
async function run() {
  if (running) return; running = true; au.sfx.tap(); G.stage = 0; B.gauge = 0; let first = true;
  for (;;) { await sculpt(first); await reveal(first); first = false; const win = await battle(); if (!win) break; G.stage++; if (G.stage > save.best) { save.best = G.stage; G.rec = true; store(); } await gotoPedestal(); }
  save.zukan.unshift({ n: G.name, i: G.shot, s: G.stage, l: G.lv, m: MATS[G.mat].name, t: SPECIES[G.sp].name }); save.zukan.length = Math.min(save.zukan.length, 24); store();
  show('battle', false); $('rTitle').textContent = G.rec ? 'しんきろく！' : G.stage ? 'よく がんばった！' : 'おしい！'; $('rImg').src = G.shot; $('rName').textContent = G.name; $('rInfo').textContent = `${G.stage}たい げきは・Lv.${G.lv} ${MATS[G.mat].name}の ${SPECIES[G.sp].name}`;
  if (G.rec) au.sfx.win(); G.rec = false; mode = 'result'; show('result'); running = false;
}
async function gotoPedestal() { const a = heroS.pos.clone(), s = heroS.scale, r = heroS.yaw % 6.283; mode = 'move'; await tween(0.7, (k) => { heroS.pos.lerpVectors(a, V(0, 0.95 - clay.info.bottom, 0), k); heroS.pos.y += Math.sin(k * 3.14) * 1.4; heroS.scale = lerp(s, 1, k); heroS.yaw = r * (1 - k); heroS.tilt *= 0.9; heroS.roll *= 0.9; world.pedestal.position.y = -1.3 * (1 - k); }); }

const tap = (id, f) => $(id).addEventListener('click', () => { au.unlock(); f(); });
tap('play', run); tap('again', run); tap('toTitle', () => { au.sfx.tap(); goTitle(); }); tap('done', () => { if (S.on && mode === 'sculpt') { au.sfx.tap(); S.resolve(); } });
tap('round', respec); for (const b of $('parts').children) b.addEventListener('click', () => { au.unlock(); if (S.on) { au.sfx.tap(); selectPart(b.dataset.p); } });
tap('snd', () => { const m = $('snd').classList.toggle('off'); au.setMuted(m); });
tap('zukanBtn', () => {
  au.sfx.tap(); $('spl').replaceChildren(...Object.keys(SPECIES).slice(1).map((k) => { const s = document.createElement('span'), h = save.sp.includes(k); s.textContent = h ? SPECIES[k].name : '？？？'; s.className = h ? '' : 'no'; return s; }));
  $('mats').replaceChildren(...MATS.map((m) => { const s = document.createElement('span'), h = save.mats.includes(m.id); s.textContent = h ? m.name : '？？？'; s.className = h ? '' : 'no'; return s; }));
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
    if ((S.chk = (S.chk || 0) + dt) > 0.12) { S.chk = 0; clay.measure(); hudSculpt(); } placeOnPedestal();
    if (P.id === null || P.onClay) heroS.yaw += (heroS.yawT - heroS.yaw) * (1 - Math.exp(-dt * 7));
    if (G.exp <= 0 && !S.rounding) { S.done += dt; if (S.done > 1.6) S.resolve(); } else S.done = 0;
  }
  if (mode === 'title') { heroS.yaw = Math.sin(now * 0.7) * 0.55; clay.measure && placeOnPedestal(); }
  if (mode === 'battle') stepBattle(dt);
  // 主人公: ばねでぷるぷるさせる
  heroS.sqV += (-heroS.sq * 190 - heroS.sqV * 11) * dt; heroS.sq = clamp(heroS.sq + heroS.sqV * dt, -0.35, 0.3); heroS.jig.multiplyScalar(0.86);
  const s = heroS.scale, br = Math.sin(now * 3) * 0.012, yS = 1 + heroS.sq + br, xS = 1 / Math.sqrt(yS), bt = clay.info.bottom;
  hero.position.copy(heroS.pos); hero.position.y += bt * s * (1 - yS); hero.position.x += heroS.jig.x; hero.position.z += heroS.jig.z; hero.scale.set(s * xS, s * yS, s * xS);
  ori.set(heroS.tilt, heroS.yaw, heroS.roll, 'YXZ'); hero.rotation.copy(ori);
  lerpSkin(clay.mat, MATS[G.mat], 1 - Math.exp(-rdt * 7)); lerpSkin(clay.lidMat, MATS[G.mat], 1 - Math.exp(-rdt * 7));
  const ch = mode === 'battle' && B.rush > 0 ? 1 : 0, pu = ch * (0.5 + 0.5 * Math.sin(now * 22)) * 0.35;
  // 手足としっぽ: 攻撃の振りは減衰し、ふだんはゆらゆら動く
  { const L = clay.limb, d = Math.exp(-dt * 11), w = mode === 'battle' ? 1 : mode === 'sculpt' ? 0 : 0.6, tt = now * (mode === 'battle' ? 7 : 3); for (const k in L) L[k] *= d; const r = (k, v) => { L[k] += v * w * (1 - d); }; r('armR', Math.sin(tt) * 0.3 + 0.15); r('armL', -Math.sin(tt) * 0.3 + 0.15); r('legR', -Math.sin(tt) * 0.16); r('legL', Math.sin(tt) * 0.16); r('tail', Math.sin(tt * 0.6) * 0.55); r('head', Math.sin(tt * 0.5) * 0.1); if (mode === 'battle' && B.rush <= 0 && B.last > 0.2) clay.mouthOpen *= 0.9; } clay.mat.userData.u.uFlash.value.setRGB(pu * 0.2, pu * 0.8, pu); clay.lidMat.userData.u.uFlash.value.copy(clay.mat.userData.u.uFlash.value);
  clay.update(now, true, rdt); feats.update(dt, now, mode === 'title' ? { head: 3, arm: 3, leg: 3, tail: 3 } : partLv(), B.dg || B.rush > 0 ? 1 : 0); feats.skin.color.set(MATS[G.mat].b).multiplyScalar(0.6);
  // 敵
  if (foe) {
    foeS.sqV += (-foeS.sq * 170 - foeS.sqV * 10) * dt; foeS.sq = clamp(foeS.sq + foeS.sqV * dt, -0.35, 0.3); foeS.hit = Math.max(0, foeS.hit - dt * 5); if (mode !== 'battle' || B.st === 'idle') foeS.lean *= 0.9; foeS.kx *= Math.exp(-dt * 7);
    const f = foe, sw = Math.sin(now * 2.2), y = 1 + foeS.sq + sw * 0.018, x = 1 / Math.sqrt(y); f.group.scale.set(x, y, x); f.group.position.copy(foeS.pos); f.group.position.z -= foeS.hit * 0.12 + foeS.kx; if (foeS.red) f.group.position.x += Math.sin(now * 60) * 0.03;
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
goTitle(); tick(0.016); draw();
document.fonts?.ready.then(() => { $('load').style.opacity = 0; setTimeout(() => $('load').remove(), 450); });
if (DEV) window.G = { screenOf: (p) => { const i = clay.nearest(...PART[p].at), q = clay.anchor(i, V(0, 0, 0)); clay.mesh.updateWorldMatrix(true, false); return toScreen(q.applyMatrix4(clay.mesh.matrixWorld)); }, G, B, S, feats, selectPart, PARTS, clay, heroS, foeS, P, spawnFoe, tick, draw, setCam, MATS, get foe() { return foe; }, get mode() { return mode; }, renderer, save, levelUp };
if (!DEV) requestAnimationFrame((t) => { last = t; loop(t + 1); });
addEventListener('resize', () => { if (mode === 'battle') setCam(...battleCam(), 3); else if (mode === 'sculpt') setCam(...sculptCam(), 3.5); else if (mode === 'title') setCam(...titleCam(), 2); });
