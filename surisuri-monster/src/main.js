import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { uTime, lerpSkin, makeSkin, MATS } from './skin.js';
import { Clay } from './clay.js';
import { FOES, buildFoe } from './creature.js';
import { SHAPES, PATHS, svgPath, Ink } from './shape.js';
import { WAZA, icon } from './waza.js';
import { buildWorld, Fx } from './world.js';
import { PARTS, GROW, PART, STYLE, STAT, SPECIES, speciesOf, rank, missing, Features } from './species.js';
import { Gesture, TECH } from './gesture.js';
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
// ---- セーブは3つ。save の下の項目は「いまのセーブ」のもの。ずかんは共通 ----
const PER = ['run', 'goal', 'know', 'tut', 'dS', 'dU'];
const pack = () => Object.fromEntries(PER.filter((k) => save[k] !== undefined).map((k) => [k, save[k]]));
save.slot = [0, 1, 2].includes(save.slot) ? save.slot : 0; save.slots = Array.from({ length: 3 }, (_, i) => save.slots?.[i] || {}); save.slots[save.slot] = pack();
function useSlot(i) { save.slots[save.slot] = pack(); save.slot = i; for (const k of PER) delete save[k]; Object.assign(save, structuredClone(save.slots[i])); store(); }
const store = () => { save.slots[save.slot] = pack(); try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };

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
  e.style.left = clamp(cls === 'tip' ? innerWidth / 2 : x + (Math.random() - 0.5) * 70, 60, innerWidth - 60) + 'px'; e.style.top = clamp(y + (Math.random() - 0.5) * 60, 110, innerHeight - 90) + 'px';
  $('nums').append(e); e.onanimationend = () => e.remove(); if ($('nums').childElementCount > 26) $('nums').firstChild.remove();
}
const show = (id, v = true) => $(id).classList.toggle('hide', !v);
function hint(t, y = '52%') { if (t) { $('hintT').textContent = t; $('hint').style.top = y; $('hint').style.left = mode === 'sculpt' && cam.aspect > 1 ? '35%' : '50%'; } show('hint', !!t); $('near').style.opacity = t ? 0 : 1; }

// ---------- ゲーム状態 ----------
let mode = 'title';
const G = { stage: 0, lv: 0, power: 0, mat: 0, name: '', shot: '', exp: 0, sp: 'egg', parts: { head: 0, arm: 0, leg: 0, tail: 0 }, sh: {}, tech: {} };
const heroS = { pos: V(0, 2, 0), yaw: 0, yawT: 0, sq: 0, sqV: 0, scale: 1, tilt: 0, roll: 0, jig: V(0, 0, 0) };
let foe = null; const foeS = { home: V(0.55, 0, -2.5), pos: V(0, 0, 0), sq: 0, sqV: 0, lean: 0, arms: 0, yaw: 0, hit: 0, red: 0, kx: 0, crouch: 0, roll: 0, turn: 0, armS: 0, scale: 1 };
const camS = { az: 0, el: 0.12, dist: 7, look: V(0, 1.7, 0) }, camT = { az: 0, el: 0.12, dist: 7, look: V(0, 1.7, 0), k: 3 };
function setCam(az, el, dist, x, y, z, k = 3, snap) { Object.assign(camT, { az, el, dist, k }); camT.look.set(x, y, z); if (snap) { Object.assign(camS, { az, el, dist }); camS.look.copy(camT.look); } }
const fit = (d, w) => Math.max(d, w / Math.min(cam.aspect, 1.5)); // 縦画面では引いて全体を入れる

function spawnFoe(stage, far = true) {
  if (foe) scene.remove(foe.group);
  foe = buildFoe(stage % FOES.length); scene.add(foe.group);
  foe.group.visible = true; foe.inner.visible = true;
  foeS.pos.set(far ? 0.9 : foeS.home.x, 0, far ? -4.6 : foeS.home.z); foeS.scale = 1; foeS.lean = foeS.arms = foeS.hit = foeS.red = foeS.kx = foeS.crouch = foeS.roll = foeS.turn = foeS.armS = 0;
  const loop = Math.floor(stage / FOES.length);
  const EL = [['みず', 'zig', '#5fa8ff'], ['いわ', 'hold', '#b3a899'], ['どく', 'circ', '#c07bff'], ['やみ', 'hold', '#77708c'], ['ほのお', 'circ', '#ff7a55']], i0 = EL.findIndex((e) => e[0] === foe.def.el), e = EL[(i0 + loop) % 5];
  foe.el = e[0]; foe.elT = e[1]; foe.mat.color.set(loop % 5 ? e[2] : '#fff'); // 2周目からは属性と色が変わる
  foe.label = (loop % 5 ? e[0] + 'の ' : '') + foe.def.name + (loop >= 5 ? ' ' + 'ⅡⅢⅣⅤ'[Math.min(3, Math.floor(loop / 5) - 1)] : '');
  foe.group.children[0].scale.setScalar(foe.def.size * (1 + Math.min(loop, 20) * 0.012));
  return foe;
}

// ---------- タイトル ----------
function goTitle() {
  Egg.on = false; egg.visible = false; hero.visible = true;
  mode = 'title'; au.setMode('calm'); clay.reset(); if (save.run) loadRun(); else { decorate(); G.mat = 3; } clay.openT = 1; $('play').textContent = save.run ? 'つづきから' : 'あそぶ'; $('fresh').style.display = save.run ? '' : 'none'; spawnFoe(Math.floor(Math.random() * 5));
  { const t = Math.min(1, 2.5 / (clay.info.H + (G.sp === 'dragon' && G.age > 1 ? 1 : 0))); heroS.scale = t * (cam.aspect > 1.15 ? 1 : 0.85); } placeOnPedestal(true); heroS.yaw = 0; heroS.tilt = heroS.roll = 0; world.pedestal.position.y = 0;
  ['sculpt', 'battle', 'result', 'zukan', 'waza', 'ask', 'pick', 'hint'].forEach((i) => show(i, false)); show('title');
  drawSlots();
  setCam(...titleCam(), 2, true);
}
let running = false;
function drawSlots() {
  $('slots').replaceChildren(...save.slots.map((q, i) => {
    const b = document.createElement('button'), R = q.run, n = document.createElement('small'), t = document.createElement('b'), l = document.createElement('em'), z = R && save.zukan.find((e) => e.id === R.id);
    if (z?.i) { const g = new Image(); g.src = z.i; g.alt = ''; b.append(g); } else { const g = document.createElement('i'); b.append(g); }
    n.textContent = i + 1; t.textContent = R ? R.name : 'あき'; l.textContent = R ? `Lv.${R.lv}` : 'たまご'; b.append(n, t, l); b.className = i === save.slot ? 'on' : ''; b.onclick = () => { if (running || i === save.slot) return; au.unlock(); au.sfx.tap(); useSlot(i); goTitle(); }; return b;
  }));
}
const titleCam = () => cam.aspect > 1.15 ? [0.1, 0.1, 6.9, -1.35, 1.75, 0] : [0.1, 0.1, fit(7.2, 4.3), 0, 1.5, 0];
// タイトル用に育ちきったドラゴンを見せる
function decorate() { G.sp = 'dragon'; G.lv = 50; G.age = 3; G.parts = { head: 400, arm: 400, leg: 400, tail: 480, neck: 230, back: 420, body: 120 }; G.sh = newSh(); G.tech = { ...newTech(), circ: 200 }; feats.set('dragon', 3); clay.furT = 0; clay.setGrow(G.parts, true); }

// ---------- そだてる（けいけんちを使って部位をこする） ----------
const S = { on: false, unit: 0, n: 0, resolve: null, part: 'head', sp: '', done: 0 };
// ---- 成長のペース。Lv.60（でんせつ・マグマ）まで約145戦、2時間ほど ----
const START_EXP = 18; // さいしょは1段階ぶんだけ
const need = (lv) => 16 + 1.1 * lv; // 次のレベルに必要なけいけんち
const winExp = (boss) => (boss ? 34 : 18);
// 勝ったときのボーナス: 早いほど倍率が上がる（60秒 1倍 → 20秒 2倍 → 10秒 3倍 → それより早いと さらに）/ 10秒以内は +100 / ノーダメージ 2倍
const SLOW = 60, FAST = 20, FLASH = 10, FLASH_EXP = 100;
const speedMul = (t) => Math.floor((t >= SLOW ? 1 : t >= FAST ? 1 + (SLOW - t) / (SLOW - FAST) : t >= FLASH ? 2 + (FAST - t) / (FAST - FLASH) : 3 + (FLASH - t) * 0.1) * 10 + 1e-6) / 10;
function bonuses(hits, sec) { const o = [], t = sec.toFixed(1) + 'びょう', m = speedMul(sec); if (!hits) o.push({ t: 'ノーダメージ！', s: 'けいけんち 2ばい', c: '#7fe6ff', x: 2, a: 0 }); if (m > 1) o.push({ t: sec <= FAST ? 'スピード げきは！' : 'タイム ボーナス', s: `${t}・けいけんち ${m}ばい`, c: '#8dff6a', x: m, a: 0 }); if (sec <= FLASH) o.push({ t: 'しんそく！！', s: `${t}・ボーナス +${FLASH_EXP}`, c: '#ffd23c', x: 1, a: FLASH_EXP }); return o; }
const AGES = [8, 20, 35, 60]; // こども / わかもの / おとな / でんせつ になるレベル
const MAT_LV = [[90, 7], [75, 6], [60, 5], [47, 4], [35, 3], [22, 2], [14, 1], [1, 0]]; // ギャラクシー, オーロラ, マグマ, クリスタル, おうごん, てつ, いわ, ねんど
const matOf = (lv) => MAT_LV.find((a) => lv >= a[0])[1];
const newSh = () => Object.fromEntries(GROW.map((k) => [k, [0, 0]])); // [ながく, ふとく] に使った量
const newTech = () => ({ zig: 0, circ: 0 });
// 育て方ごとの合計量。これの比で系統が決まる
/* くび・せなかの ながく/ふとく は形だけ。系統には影響しない（ドラゴンのまま首を伸ばせる） */
const LINE = [...PARTS, 'body'];
const styles = () => Egg.on ? { ...Egg.st } : ({ long: LINE.reduce((s, k) => s + G.sh[k][0], 0), wide: LINE.reduce((s, k) => s + G.sh[k][1], 0), zig: G.tech.zig, circ: G.tech.circ });
// 生まれつきの素質は、あとから育てた分より少し強く効く
const nature = () => { const a = styles(); if (!Egg.on && G.birth) for (const k in a) a[k] += (G.birth[k] || 0) * 3; return a; };
const soft = (x) => 1 - Math.exp(-x / 220);
const look = () => ({ hard: ['dragon', 'golem', 'serpent'].includes(G.sp) ? soft(G.tech.circ * 1.5 + 30) : 0, shine: soft(G.tech.circ || 0), aura: 0, mecha: G.sp === 'mecha', dragon: G.sp === 'dragon', chick: G.sp === 'egg' });
const style = (k) => { const [l, t] = G.sh[k]; return (l - t) / (l + t + 5); }; // +1 ながい … -1 ふとい
const styleName = (k) => { const s = style(k); return s > 0.3 ? 'ながい' : s < -0.3 ? 'ふとい' : ''; };
const plv = (k) => Math.floor(Math.sqrt(Math.max(0, G.parts[k] - 2) / 3.2)); // 見た目の育ち具合（画面には出さない）
const partLv = () => Object.fromEntries(GROW.map((k) => [k, plv(k)]));
// 能力は4つだけ: ながく=はやさ / ふとく=パワー / みがく=ぼうぎょ / ふわふわ=かいひ（全部の部位の合計で決まる）
const statLv = (x) => Math.floor(Math.sqrt(Math.max(0, x) / 4.5));
function stats() { const q = (i) => statLv(GROW.reduce((s, k) => s + G.sh[k][i], 0)); return { long: q(0), wide: q(1), circ: statLv(G.tech.circ), zig: statLv(G.tech.zig) }; }
// はやさ → 自分のターンの長さ（秒）
const turnTime = (spd) => Math.min(11, (4 + 0.25 * spd) * (SPECIES[G.sp]?.spd || 1));
// 敵のはやさ。自分のほうが速い（同じでもよい）と先制できる
const foeSpd = (st, id) => st < 1 ? 0 : Math.round(Math.sqrt((0.28 * (START_EXP + st * 20.5)) / 4.5) * ({ slime: 0.7, golem: 0.5, crab: 1, mush: 0.8, gyoro: 1.3, dragon: 1.1 }[id] || 1));
// かいひ → よける距離・ジャンプの滞空・みきりやすさ
function agile() { const e = Math.min(1, stats().zig / 15); return { fly: 0.42 * e, jump: 0.6 + 0.75 * e, side: 0.5 + 0.35 * e, dist: Math.min(cam.aspect < 1 ? 2.7 : 9, 2 + 1.6 * e), see: 0.24 + 0.16 * e, guard: 0.45 }; }
const HOWTO = { head: 'たて', neck: 'たて', body: 'たて', back: 'よこ' };
const roleText = (p) => `${PART[p].name}：${HOWTO[p] ? HOWTO[p] + 'に' : 'のびる むきに'} こすると ながく`;
function statPop(was, at) { const a = stats(); for (const k in a) if (a[k] > was[k]) { num(at, `${STAT[k]} アップ！`, 'tx'); au.sfx.charge(2); heroS.sqV += 3; fx.ring(at, '#ffe9a8', 1.5, 0.3, false, cam); } }
// さいしょは たまご。こするとヒビが入って生まれる
const eggMat = makeSkin({ a: '#d9c6a0', b: '#fff4d8', bump: 0.25, r0: 0.3, r1: 0.5, crackDark: 0, coat: 0.5, scale: 0.9 });
const egg = (() => { const p = []; for (let i = 0; i <= 40; i++) { const t = (i / 40) * Math.PI; p.push(new THREE.Vector2(Math.sin(t) * (0.86 - 0.13 * -Math.cos(t)), -Math.cos(t) * 1.12)); } const g = new THREE.LatheGeometry(p, 48); g.setAttribute('rest', g.attributes.position); const m = new THREE.Mesh(g, eggMat); m.castShadow = true; m.visible = false; scene.add(m); return m; })();
const SPOT = ['#c8553a', '#3f7fb5', '#5c9a3c', '#8a55b0', '#d39a22'];
const Egg = { on: false, k: 0, wob: 0, r: null, st: {}, pend: 0, last: 'wide' };
const noStyle = () => ({ long: 0, wide: 0, zig: 0, circ: 0 });
async function hatch() {
  Object.assign(Egg, { on: true, k: 0, wob: 0, st: noStyle(), pend: 0, last: '', rec: [] }); hudSculpt(); for (const e of $('how').children) e.classList.remove('on'); hero.visible = false; egg.visible = true; egg.scale.setScalar(1); eggMat.userData.u.uA.value.set(SPOT[Math.floor(Math.random() * SPOT.length)]); eggMat.userData.u.uB.value.set('#fff1d2'); $('sculpt').classList.add('egg'); hint('たまごを すりすり！\nさわりかたで けいとうが かわる', cam.aspect > 1 ? '46%' : '45%');
  await new Promise((r) => (Egg.r = r)); hint(''); if (Egg.last) eggStyle(Egg.last, 0); born();
  slowmo(0.35, 0.5); flash(1); au.sfx.boom(); au.sfx.rare(); shake = 0.5; buzz([40, 30, 90]); fx.burst(egg.position, '#fff1d2', 46); fx.spark(egg.position, '#ffe9a8', 130, 8, 0.22, 1, 4); fx.ring(egg.position, '#ffe9a8', 5, 0.6, false, cam);
  egg.visible = false; hero.visible = true; Egg.on = false; clay.openT = 1; clay.mouthOpen = 1; { au.sfx.piyo(); const q = SPECIES[rank(nature())[0][0]].name; call('うまれた！', '#ffd23c', 1.9, `${q}の そしつが ある ひよこ`); } heroS.sqV += 9; await tween(0.7, (k) => { heroS.scale = lerp(0.35, 1, k); }, E.back); heroS.scale = 1; clay.mouthOpen = 0.1; $('sculpt').classList.remove('egg');
}
// たまごへのさわり方を、育て方と同じ4種類に振り分ける（よこ=ふとく、たて=ながく）
function eggStyle(k, add) {
  if (k === 'zig' || k === 'circ') { for (const q of Egg.rec || []) if (now - q.t < 1.5) { Egg.st[q.k] -= q.v; Egg.st[k] += q.v; } Egg.rec = []; } else if (k === 'long' || k === 'wide') (Egg.rec ||= []).push({ k, v: Egg.pend, t: now });
  Egg.st[k] += Egg.pend + add; Egg.pend = 0; Egg.last = k; const c = { long: '#58d8ff', wide: '#ff8a2a' }[k] || TECH[k].color; fx.ring(egg.position, c, 1.9, 0.3, false, cam); fx.spark(egg.position.clone().add(V(0, 0, 0.9)), c, 10, 4, 0.14, 0.5, 2); for (const e of $('how').children) e.classList.toggle('on', e.dataset.g === k); }
function eggGesture(t, a) { eggStyle(t === 'line' ? (Math.abs(Math.sin(a)) > 0.707 ? 'long' : 'wide') : t, 0); }
// 生まれつきの素質。育て直しても残る
function born() {
  if (Object.values(Egg.st).every((v) => v <= 0)) Egg.st = { long: 1, wide: 1, zig: 1, circ: 1 }; const t = Object.values(Egg.st).reduce((x, y) => x + y, 0) || 1; G.birth = Object.fromEntries(Object.entries(Egg.st).map(([k, v]) => [k, (v / t) * 10])); Egg.on = false; innate(); hudSculpt();
}
function innate() {
  const b = G.birth || noStyle(); for (const k of PARTS) { G.parts[k] = 4; G.sh[k] = [b.long / 4, b.wide / 4]; clay.stT[k] = style(k); } for (const k of ['zig', 'circ']) G.tech[k] = b[k]; clay.setGrow(G.parts); G.sp = ''; setSpecies(true);
}
function crackEgg(v) { // v: こすった量
  if (!Egg.on || Egg.k >= 1) return; const a = Math.floor(Egg.k * 5); Egg.k = Math.min(1, Egg.k + v); Egg.wob += v * 3; const u = eggMat.userData.u; u.uHard.value = Egg.k * 0.95; u.uC.value.set('#ffb52e').multiplyScalar(Egg.k ** 3 * 5); hint('');
  if (Math.floor(Egg.k * 5) > a) { au.sfx.clang(); au.sfx.tick(a * 2); shake = Math.max(shake, 0.1 + a * 0.03); buzz(20); fx.spark(egg.position.clone().add(V(0, 0.2, 0.8)), '#fff1d2', 14, 4, 0.12, 0.5, 8); Egg.wob += 0.5; } if (Egg.k >= 1) Egg.r();
}
async function sculpt(first) {
  mode = 'sculpt'; au.setMode('calm'); ['title', 'result', 'battle'].forEach((i) => show(i, false));
  spawnFoe(G.stage); clay.openT = 1; clay.mouthOpen = 0;
  if (first) {
    clay.reset(); G.lv = 1; G.power = 0; G.mat = 0; G.exp = START_EXP; G.parts = Object.fromEntries(GROW.map((k) => [k, 0])); G.sh = newSh(); G.tech = newTech(); S.sp = ''; setSpecies(true);
    lerpSkin(clay.mat, MATS[0], 1); lerpSkin(clay.lidMat, MATS[0], 1);
  }
  heroS.yaw = heroS.yawT = 0; heroS.tilt = heroS.roll = 0; heroS.scale = 1; clay.measure(); placeOnPedestal(true); world.pedestal.position.y = 0;
  setCam(...sculptCam(), 3.5); $('foeName').textContent = foe.label; $('weakT').textContent = PART[foe.def.weak].name; $('elT').textContent = foe.el; $('elM').textContent = TECH[foe.elT].move; $('foeSp').textContent = foeSpd(G.stage, foe.def.id);
  Object.assign(S, { on: true, unit: 0, n: 0, done: 0, pend: 0, cur: '', max: G.exp, rubbed: false }); selectPart(first ? 'arm' : S.part || 'arm'); setView(save.min); $('home').style.display = first ? 'none' : ''; hudSculpt(); show('sculpt'); if (first) { S.on = false; await hatch(); S.on = true; freshStroke(); P.onClay = false; }
  hint(first ? 'すきな ところを すりすり！\nうごかしかたで のうりょくが かわる' : 'もっと そだてよう！', cam.aspect > 1 ? '36%' : '45%');
  await new Promise((r) => (S.resolve = r)); S.on = false; au.rub(0); hint(''); show('sculpt', false);
}
// 表示を隠すと、モンスターを画面のまんなかに大きく映す
function setView(min) { save.min = min; $('sculpt').classList.toggle('min', !!min); $('view').classList.toggle('on', !!min); $('viewT').textContent = min ? 'だす' : 'かくす'; }
// 育って大きくなるほどカメラを引いて、全身を画面に収める（ドラゴンは角と翼のぶん広く）
const sculptCam = () => { const i = clay.info, dr = G.sp === 'dragon' ? 1 : 0, up = Math.max(0, i.H + dr * 0.75 - 2.2), k = 1 + Math.max(up * 0.2, (Math.max(i.W, partLv().back ? feats.span * 3.9 * (1 + 0.4 * clay.st.back) : 0) - 2.9) * 0.16, 0); if (save.min && !Egg.on) { const H = i.H + dr * 0.6, W = Math.max(i.W, partLv().back ? feats.span * 3.9 * (1 + 0.4 * clay.st.back) : 0); return [0, 0.1, Math.max(fit(6.2, 3.4), (H + 0.9) * 2.15, ((W + 0.5) * 1.9) / Math.min(1.3, cam.aspect)), 0, 0.95 + H * 0.46, 0]; } return [0, 0.13, fit(7.4, 5.1) * k, (cam.aspect > 1 ? 1.15 : 0) * k, (cam.aspect < 1 ? 1.74 : 1.55) + up * 0.4, 0]; };
function placeOnPedestal(snap) { const y = 0.95 - clay.info.bottom * heroS.scale; if (snap) heroS.pos.set(0, y, 0); else heroS.pos.y += (y - heroS.pos.y) * 0.15; }
function selectPart(k, turn = true) { S.part = k; if (turn) heroS.yawT = PART[k].yaw; for (const b of $('parts').children) b.classList.toggle('on', b.dataset.p === k); }
// めざす系統を選ぶと、つぎにどの育て方をすればいいかを光らせる
const DO = { long: 'そって こする', wide: 'よこぎって こする', zig: 'ギザギザに こする', circ: 'ぐるぐる こする' };
function drawGoal() {
  const id = save.goal, a = nature(), tot = Object.values(a).reduce((x, y) => x + y, 0), g = id && SPECIES[id]; let next = '';
  if (g) next = tot < 0.02 ? Object.keys(g.r)[0] : missing(id, a);
  $('goal').classList.toggle('set', !!g); $('goalT').textContent = g ? 'めざす ' + g.name : 'めざす けいとうを えらぶ'; $('goalN').textContent = g ? `つぎは ${STYLE[next]}：${Egg.on && next === 'long' ? 'たてに こする' : Egg.on && next === 'wide' ? 'よこに こする' : DO[next]}` : '';
  for (const e of $('how').children) e.classList.toggle('next', e.dataset.g === next);
}
function openPick() {
  $('pickL').replaceChildren(...Object.entries(SPECIES).slice(1).map(([id, q]) => { const b = document.createElement('button'), n = document.createElement('b'), m = document.createElement('small'), k = Object.entries(q.r).sort((x, y) => y[1] - x[1]).map(([t]) => STYLE[t]); n.textContent = q.name; m.textContent = k.length > 1 ? k.join('＋') : k[0] + ' だけ'; b.append(n, m); b.className = save.goal === id ? 'on' : ''; b.onclick = () => { au.sfx.charge(2); save.goal = id; store(); show('pick', false); drawGoal(); }; return b; })); show('pick');
}
function hudSculpt() {

  { drawDirs(); const a = limbAxis(S.part), [x, y] = S.part === 'body' ? toScreen(V(0, 0, 0.5).applyMatrix4(clay.mesh.matrixWorld)) : S.part === 'head' ? toScreen(heroS.pos.clone().add(V(0, clay.headC.y, 0.3))) : S.part === 'neck' || S.part === 'back' ? toScreen((S.part === 'neck' ? V(0, 0.5 + (clay.headC.y - 0.5) * 0.3, 0.35) : V(0, 0.25, -0.5)).applyMatrix4(clay.mesh.matrixWorld)) : toScreen(clay.anchor(clay.tips[{ arm: 'armR', leg: 'legR', tail: 'tail' }[S.part]], V(0, 0, 0)).applyMatrix4(clay.mesh.matrixWorld)); $('guide').style.left = x + 'px'; $('guide').style.top = y + 'px'; $('guide').style.transform = `rotate(${Math.atan2(a[1], a[0])}rad)`; $('guide').classList.toggle('off', P.id !== null && P.onClay); }
  { const a = stats(); for (const e of $('how').children) e.children[2].textContent = `${STAT[e.dataset.g]} ${a[e.dataset.g]}`; }
  { // 近い系統と、もっと近づく育て方
    const a = nature(), tot = Object.values(a).reduce((x, y) => x + y, 0); $('near').style.visibility = tot < 0.02 ? 'hidden' : 'visible';
    if (tot >= 0.02) { const R = rank(a).slice(0, 3); [...$('near').children].forEach((e, i) => { const [id, p] = R[i], pc = Math.round(Math.max(0, p) ** 3 * 100); e.children[0].textContent = SPECIES[id].name; e.children[1].textContent = pc < 97 ? `+${STYLE[missing(id, a)]}` : 'かんぺき！'; e.style.setProperty('--w', pc + '%'); }); }
  }
  drawGoal(); $('role').textContent = roleText(S.part);
  $('spT').textContent = spName(); $('lvT').textContent = 'Lv.' + G.lv; $('matT').textContent = MATS[G.mat].name;
  $('sec').textContent = Math.ceil(G.exp); $('clock').style.setProperty('--p', S.max ? G.exp / S.max : 0);
}
// 進化: ひよこ → こども → わかもの → おとな → でんせつ
const age = () => AGES.filter((l) => G.lv >= l).length;
const AGE = ['', 'こどもの ', 'わかい ', '', 'でんせつの '];
const spName = () => AGE[G.sp === 'egg' ? 0 : age()] + SPECIES[G.sp].name;
function setSpecies(quiet) {
  const a = age(), s = a === 0 ? 'egg' : speciesOf(nature()), grew = a !== G.age; clay.furT = a === 0 ? 0.28 + 0.75 * (1 - Math.exp(-(G.tech.zig || 0) / 22)) : Math.min(1.25, (1 - Math.exp(-(G.tech.zig || 0) / 130)) * [0, 1, 1.05, 1.15, 1.25][a]); if (s === G.sp && !grew && !quiet) return; G.sp = s; G.age = a; feats.set(s, a); clay.setGrow(G.parts); if (quiet) return;
  if (grew) { // しんか！
    if (!save.sp.includes(s)) { save.sp.push(s); store(); } au.sfx.rare(); flash(1); slowmo(0.3, 0.5); shake = 0.45; heroS.sqV += 10; buzz([30, 30, 100]); fx.ring(heroS.pos, '#ffe9a8', 5.5, 0.7, false, cam); fx.spark(heroS.pos, '#ffd23c', 140, 8, 0.22, 1.1, 3); fx.spark(heroS.pos, '#fff3b0', 50, 4, 0.16, 1.4, 1);
    call('しんか！', '#ffd23c', 1.9, `${AGE[a]}${SPECIES[s].name}に なった！`); return;
  }
  const nw = !save.sp.includes(s); if (nw) { save.sp.push(s); store(); }
  au.sfx.charge(3); flash(0.45, '#ffe9a8'); fx.ring(heroS.pos, '#ffe9a8', 4, 0.5, false, cam); fx.spark(heroS.pos, '#ffd23c', 50, 6, 0.17, 0.8, 4); shake = Math.max(shake, 0.2); heroS.sqV += 6; buzz([20, 20, 50]);
  call(spName() + '！', '#ffd23c', 1.2, nw ? 'しんしゅ はっけん' : 'しゅぞく へんか');
}
function levelUp() {
  G.power -= need(G.lv); G.lv++; const old = G.mat; G.mat = matOf(G.lv);
  const m = MATS[G.mat], changed = G.mat !== old && G.lv >= AGES[0], c = m.rim || m.crack || m.b;
  if (!save.mats.includes(m.id)) { save.mats.push(m.id); store(); }
  if (changed && m.rare) { au.sfx.rare(); flash(0.9); slowmo(0.35, 0.5); call(m.name + '！', '#ffd23c', 1.5, 'レア そざい'); shake = 0.35; fx.spark(heroS.pos, c, 120, 8, 0.24, 1.1, 4); buzz([30, 40, 30, 40, 90]); }
  else { au.sfx.level(G.lv); flash(0.35); num(heroS.pos.clone().add(V(0, 1.2, 0)), changed ? m.name + '！' : 'レベルアップ！', 'tx'); shake = 0.16; fx.spark(heroS.pos, c, 60, 6, 0.18, 0.8, 5); buzz(40); }
  fx.ring(heroS.pos, c, 3.6, 0.5, false, cam); heroS.sqV += 5;
  if (age() !== G.age) setSpecies();
  for (const w of WAZA) if (w.lv === G.lv) setTimeout(() => { if (mode !== 'sculpt') return; call('あたらしい わざ！', '#7fe6ff', 1.8, w.name); au.sfx.rare(); fx.spark(heroS.pos, '#7fe6ff', 60, 6, 0.18, 0.9, 3); }, 1500);
}
// けいけんちを全部もどして、育て直す
async function respec() {
  if (!S.on || S.rounding) return; S.rounding = true; au.sfx.swing(); heroS.sqV -= 7; const t = Math.max(0, GROW.reduce((s, k) => s + G.parts[k], 0) - 16);
  await tween(0.45, () => clay.relax(0.2)); G.exp += t; S.max = G.exp; S.done = 0; for (const k of GROW) G.parts[k] = 0; G.sh = newSh(); G.tech = newTech(); for (const k of GROW) clay.stT[k] = 0; innate(); S.refund = t; hudSculpt(); S.rounding = false;
}

// ---------- 指の入力 ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(), tmp = V(0, 0, 0), tmp2 = V(0, 0, 0), inv = new THREE.Matrix4();
const P = { id: null, x: 0, y: 0, px: 0, py: 0, onClay: false, depth: V(0, 0, 0), spd: 0, sx: 0, sy: 0, t: 0, still: 0, dodged: false, rev: 0, dist: 0, acc: 0, dir: new THREE.Vector2() };
const castRay = (x, y) => { ndc.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2); ray.setFromCamera(ndc, cam); return ray.ray; };
function localRay(x, y) { clay.mesh.updateWorldMatrix(true, false); inv.copy(clay.mesh.matrixWorld).invert(); const r = castRay(x, y).clone().applyMatrix4(inv); r.direction.normalize(); return r; }
const ges = new Gesture((t, a) => { if (Egg.on) eggGesture(t, a); else if (mode === 'battle') (t === 'line' ? strike(a) : tech(t)); else if (mode === 'sculpt') train(t, a); });
const ink = new Ink(), US = () => Math.min(innerWidth, innerHeight, 700);
function freshStroke() { Object.assign(P, { sx: P.x, sy: P.y, t: 0, still: 0, dodged: false, rev: 0, dist: 0, acc: 0 }); P.dir.set(0, 0); ges.loose = mode === 'sculpt'; ges.reset(P.x, P.y); }
canvas.addEventListener('pointerdown', (e) => {
  au.unlock(); if (P.id !== null) return; P.id = e.pointerId; try { canvas.setPointerCapture(e.pointerId); } catch {}
  P.x = P.px = e.clientX; P.y = P.py = e.clientY; P.onClay = false; P.part = null; freshStroke(); ink.start(P.x, P.y); drawInk();
  if (mode === 'sculpt' && S.on) { const i = clay.pick(localRay(P.x, P.y)); if (i >= 0) { P.onClay = true; P.depth.fromArray(clay.pos, i * 3); } }
});
canvas.addEventListener('pointermove', (e) => { if (e.pointerId !== P.id) return; if (mode === 'battle') { for (const c of e.getCoalescedEvents?.() || []) ink.add(c.clientX, c.clientY, US()); ink.add(e.clientX, e.clientY, US()); } P.x = e.clientX; P.y = e.clientY; });
const up = (e) => {
  if (e.pointerId !== P.id) return; const quick = P.t < 0.3, dx = P.x - P.sx, dy = P.y - P.sy;
  if (Egg.on && quick && P.dist < 12) { crackEgg(0.045); au.sfx.strike('arm', 1, false); }
  if (mode === 'sculpt' && S.on && P.onClay && quick && !ges.moved) tapClay();
  if (mode === 'battle' && B.on && B.rush <= 0 && !P.dodged && !threat()) { const k = ink.end(now, US()); drawInk(); if (k) { B.charge = 0; P.id = null; shape(k); return; } if (ink.last && ink.last.t === now) { const { a, b } = ink.last, q = Math.abs(b[1] - a[1]) / (Math.abs(b[0] - a[0]) + 1); if (q > 0.4 && q < 2.5) { P.id = null; return; } } } else ink.cancel(); /* ななめの1本目は「ばつ」の途中かもしれないので、よけない */
  if (mode === 'battle' && B.on && B.charge > 0) { const c = B.charge; B.charge = 0; if (c >= 1) tech('hold'); } else if (mode === 'battle' && B.on && !P.dodged) { if (quick && P.rev === 0 && Math.hypot(dx, dy) > flick()) { if (threat()) dodge(dx, dy); else strike(Math.atan2(dy, dx), true); } else if (quick && P.dist < 12) tech('tap'); }
  P.id = null;
};
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', (e) => { if (e.pointerId === P.id) { P.id = null; ink.cancel(); drawInk(); } });
addEventListener('contextmenu', (e) => e.preventDefault()); document.addEventListener('gesturestart', (e) => e.preventDefault()); document.addEventListener('touchmove', (e) => { if (!e.target.closest?.('#zukan, #waza, #pick')) e.preventDefault(); }, { passive: false });
const flick = () => Math.max(30, Math.min(innerWidth, innerHeight) * 0.085);

function input(dt) {
  const dx = P.x - P.px, dy = P.y - P.py, px = Math.hypot(dx, dy), L = px / Math.min(innerWidth, innerHeight, 700);
  P.spd = lerp(P.spd, P.id !== null ? L / Math.max(dt, 0.008) : 0, 0.35); P.t += dt;
  if (P.id !== null) { ges.tick(dt); if (ges.hold > 0.28) holding(dt); }
  if (P.id === null || px < 0.5) { P.still += dt; if (P.id !== null && P.still > 0.1 && P.dist > 12 && !(B.charge > 0)) { const h = ges.hold; freshStroke(); ges.hold = h; } au.rub(P.id === null ? 0 : P.spd * 0.3); return; }
  P.still = 0; P.dist += px;
  if (Egg.on) { { const v = Math.min(L * 0.25, dt * 0.21); Egg.pend += v; crackEgg(v); ges.move(P.x, P.y, Math.min(innerWidth, innerHeight, 700)); } fx.spark(egg.position.clone().add(V((Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.5, 0.8)), '#ffe9b8', 2, 2, 0.1, 0.4, 5); au.rub(P.spd * 0.5, Egg.k); P.px = P.x; P.py = P.y; return; }
  if (mode === 'sculpt' && S.on) {
    if (!P.onClay) { const hi = clay.pick(localRay(P.x, P.y)); if (hi >= 0) { P.onClay = true; P.depth.fromArray(clay.pos, hi * 3); } }
    if (!P.onClay) { heroS.yawT = heroS.yaw += dx * 0.009; au.rub(0); } else rubClay(dt, L);
  } else if (mode === 'battle') rubBattle(L, dx, dy, px);
  P.px = P.x; P.py = P.y;
}
const la = V(0, 0, 0), lb = V(0, 0, 0), ld = V(0, 0, 0);
// 部位が伸びる方向（根もと→先）の、画面上の向き。side: -1 は左うで・左あし
function limbAxis(p, side = 1) {
  if (p === 'head' || p === 'neck' || p === 'body') return [0, -1]; if (p === 'back') return [1, 0]; /* せなかは、羽を広げる方向=よこ が「ながく」 */ clay.mesh.updateWorldMatrix(true, false); const f = (x) => toScreen(x.applyMatrix4(clay.mesh.matrixWorld)), tip = p === 'tail' ? 'tail' : p + (side > 0 ? 'R' : 'L');
  const a = f(p === 'arm' ? V(0.46 * side, 0.16, 0.06) : p === 'leg' ? V(0.28 * side, -0.45, 0) : V(0, -0.28, -0.36)), b = f(V(0, 0, 0).fromArray(clay.pos, clay.tips[tip] * 3)), x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y);
  if (l < 8) return p === 'leg' ? [0, 1] : [Math.sign(x) || 1, 0];
  return [x / l, y / l];
}
const isLong = (a, p, side) => { const [x, y] = limbAxis(p, side); return axisDiff(a, Math.atan2(y, x)) < 0.785; };
// アイコンの矢印を、いま選んでいる部位の向きに合わせる
function drawDirs() { const [x, y] = limbAxis(S.part), g = Math.atan2(y, x), set = (k, a) => { document.querySelector(`#how [data-g=${k}]`).children[0].style.transform = `rotate(${a}rad)`; }; set('long', g); set('wide', g + Math.PI / 2); }
// 動かし方がわかった時点で、そこまでに使った分をその鍛え方に割り当てる
function train(t, a) {
  if (!S.on || S.pend <= 0) return; const use = S.pend, part = S.pp, at = tmp2.clone(), had = stats(); S.pend = 0;
  if (t === 'line') {
    const was = styleName(part), lg = isLong(a, part, S.side); G.sh[part][lg ? 0 : 1] += use; (S.rec ||= []).push({ part, i: lg ? 0 : 1, use, t: now }); clay.stT[part] = style(part); S.cur = lg ? 'long' : 'wide';
    const is = styleName(part); if (is && is !== was) { num(at, is === 'ながい' ? 'ながく なった！' : 'ふとく なった！', 'tx'); au.sfx.charge(2); }
  } else { let back = 0; for (const q of S.rec || []) if (now - q.t < 1.5) { const v = Math.min(q.use, G.sh[q.part][q.i]); G.sh[q.part][q.i] -= v; back += v; clay.stT[q.part] = style(q.part); } S.rec = []; learn(t, use + back, at); }
  statPop(had, at); setSpecies();
  for (const e of $('how').children) e.classList.toggle('on', e.dataset.g === S.cur);
}

function learn(t, use, at) {
  S.cur = t; G.tech[t] += use; fx.ring(at, TECH[t].color, 1.5, 0.3, false, cam); fx.spark(at, TECH[t].color, 16, 4, 0.14, 0.5, 2); heroS.sqV += 3; num(at, { zig: 'もふっ！', circ: 'つるん！' }[t], 'fl');
  if (t === 'zig') clay.fur.material.userData.u.uLen.value += 0.05; // ふわっとふくらむ
  for (const e of $('how').children) e.classList.toggle('on', e.dataset.g === S.cur);
}
const wingPop = (part, before) => { if (part === 'back' && before < 1 && plv('back') >= 1) { call('はねが はえた！', '#ffd23c', 1.4, 'せなかを そだてると おおきくなる'); au.sfx.rare(); fx.spark(heroC(), '#fff3b0', 70, 6, 0.18, 0.9, 3); } };

// 首や背中はねらいにくいので、選んでいるときは近くに触れてもその部位とみなす
const NEAR = { neck: ['head', 'arm', 'back', 'body'], back: ['tail', 'arm', 'neck', 'leg', 'body', 'head'], head: ['neck'], tail: ['back'] };
const touched = (i) => { const p = clay.partOf(i); 
  const T = { arm: [clay.tips.armR, clay.tips.armL], leg: [clay.tips.legR, clay.tips.legL] }[S.part]; /* 手足の先のすぐ近くなら、となりの部位に触れても手足とみなす */
  if (T && (p === 'body' || (p === 'leg' && S.part === 'arm'))) for (const t of T) if (Math.hypot(...[0, 1, 2].map((d) => clay.pos[i * 3 + d] - clay.pos[t * 3 + d])) < (p === 'body' ? 0.5 : 0.75) + clay.g[S.part] * 0.4) return S.part;
  return NEAR[S.part]?.includes(p) ? S.part : p; };
function touchPart() { const i = clay.pick(localRay(P.x, P.y)); if (i < 0) return null; tmp2.fromArray(clay.pos, i * 3).applyMatrix4(clay.mesh.matrixWorld); const p = touched(i); if (p !== S.part) selectPart(p, false); return p; }
function tapClay() { const p = touchPart(); if (!p) return; au.sfx.tick(3); buzz(8); heroS.sqV -= 3; } // タップは部位をえらぶだけ
// おしっぱなし: バトルでビームをためる
function holding(dt) {
  if (mode === 'battle' && B.on && !threat() && can('hold') && B.rush <= 0 && !B.dg && B.hurt <= 0) { const was = B.charge; B.charge = Math.min(1, B.charge + dt / 0.75); B.last = 9; fx.gather(heroC(), TECH.hold.color, 3, 1.3); if (was < 1 && B.charge >= 1) { au.sfx.charge(3); fx.ring(heroC(), TECH.hold.color, 2.4, 0.3, false, cam); num(heroC().add(V(0, 0.9, 0)), 'はなせ！', 'tx'); } }
}
function rubClay(dt, L) {
  // カメラに平行な面の上で、指の動きをねんどの座標に変換する
  const r = localRay(P.px, P.py); cam.getWorldDirection(tmp).transformDirection(inv); plane.setFromNormalAndCoplanarPoint(tmp, P.depth);
  if (!r.intersectPlane(plane, la)) return; if (!localRay(P.x, P.y).intersectPlane(plane, lb)) return;
  const total = lb.distanceTo(la), steps = clamp(Math.ceil(total / 0.14), 1, 4), has = G.exp > 0 && !S.rounding, use = has ? Math.min(G.exp, L * 4.2, dt * 7.5) : 0;
  S.side = P.depth.x < 0 ? -1 : 1; const ax = limbAxis(S.part, S.side), mx = P.x - P.px, my = P.y - P.py, along = Math.abs(ax[0] * mx + ax[1] * my) / (Math.hypot(mx, my) || 1); S.along = lerp(S.along ?? 0.7, along, 0.3);
  ld.copy(lb).sub(la).multiplyScalar(0.22 / steps); let part = S.part;
  for (let i = 1; i <= steps; i++) {
    const k = i / steps, vi = clay.pick(localRay(lerp(P.px, P.x, k), lerp(P.py, P.y, k)));
    if (vi >= 0) { P.depth.fromArray(clay.pos, vi * 3); part = P.part ||= touched(vi); } else P.depth.addScaledVector(ld, 2);
    if (has) clay.rub(P.depth, ld, 0.4, (use * 0.012) / steps);
  }
  heroS.sqV += Math.min(0.5, L * 2); heroS.jig.x += (P.x - P.px) * 0.0009; S.unit += L; au.rub(P.spd * 0.55, clamp(G.power / need(G.lv), 0, 1));
  tmp2.copy(P.depth).applyMatrix4(clay.mesh.matrixWorld); const m = MATS[G.mat];
  if (!has) { if (S.pend > 0) ges.move(P.x, P.y, Math.min(innerWidth, innerHeight, 700)); if (S.unit > 1) { S.unit = 0; num(tmp2, 'けいけんちが ない！', 'sm'); } return; }
  if (part !== S.part) selectPart(part, false); if (!S.rubbed) { S.rubbed = true; setTimeout(() => hint(''), 1100); }
  const before = plv(part); G.exp = Math.max(0, G.exp - use); G.parts[part] += use; clay.setGrow(G.parts); if (S.refund > 0) S.refund -= use; else G.power += use; // 育て直しぶんは全体レベルに二重加算しない
  S.pend += use; S.pp = part; ges.move(P.x, P.y, Math.min(innerWidth, innerHeight, 700));
  if (L > 0.006) fx.spark(tmp2, S.cur && TECH[S.cur] ? TECH[S.cur].color : S.along > 0.707 ? '#58d8ff' : '#ff8a2a', L > 0.03 ? 5 : 2, 2.6, 0.08, 0.5, 7, 0.4);
  if (S.unit > 0.8) { S.unit = 0; S.n++; au.sfx.tick(S.n); buzz(6); }
  wingPop(part, before);
  if (G.power >= need(G.lv)) levelUp();
}

// ---------- バトル: こする=連続攻撃 / スワイプ=回避 ----------
const B = {};
const AX = (p) => (PART[p].ang * Math.PI) / 180;
const axisDiff = (a, b) => { let d = Math.abs(a - b) % Math.PI; return d > Math.PI / 2 ? Math.PI - d : d; }; // 向きは往復どちらでもよい
// 予備動作で見分ける: しゃがむ→ジャンプ / 両手を上げてのけぞる→よこ（左右どちらでもよい）
const DODGE = { S: 'よこに よけろ！', U: 'ジャンプ！' };
const heroHome = (s = heroS.scale) => V(cam.aspect < 1 ? -0.25 : -0.5, -clay.info.bottom * s, 2.3);
const battleCam = () => cam.aspect < 1 ? [0.1, 0.34, fit(9, 4.5), 0.05, 0.75, 0] : [0.42, 0.24, 8.4, 0, 1, 0];
const foeC = () => V(foeS.pos.x, foeS.pos.y + foe.height * 0.5, foeS.pos.z);
const heroC = () => V(heroS.pos.x, heroS.pos.y + (clay.info.top + clay.info.bottom) * 0.5 * heroS.scale, heroS.pos.z);
const right = () => V(Math.cos(camS.az), 0, -Math.sin(camS.az));
// その戦いまでに普通に育てたときの強さ（敵の強さの基準）
function par(st) { let e = START_EXP + st * 20.5, lv = 1; const tot = e; while (e >= need(lv)) e -= need(lv++); return { lv, p: Math.floor(Math.sqrt(Math.max(0, tot / 4 - 1) / 3.2)) }; }
const power = (lv, p) => (1 + 0.2 * (lv - 1)) * (0.85 + 0.1 * p);
async function battle() {
  const st = G.stage, d = foe.def, i = clay.info, sv = stats(), P0 = par(st), late = Math.min(1, st / 60);
  Object.assign(B, { on: false, over: false, t: 0, eng: 0, last: 9, cool: 0, combo: 0, seq: 0, side: 1, gauge: B.gauge || 0, rush: 0, rushU: 0, n: 0, dg: null, dgCool: 0, hurt: 0, yaw: 0, spin: 0, hop: 0,
    charge: 0, sv, turn: 'wait', tt: 0, ttM: 1, left: 0, bonus: 1, shield: 0, healed: 0, taught: 0, gotT: 0, dodT: 0, perfT: 0, hits: 0, clk: 0, grace: 0, tut: save.tut ? -1 : 0, open: 0, elSaid: 0, lastT: '', rep: 0, wk: 0, told: {}, mk: null, brk: 0, miss: 0, st: 'idle', next: 1, tele: 0, act: null, ai: 0, stun: 0, shots: [],
    eMax: Math.round((st < 1 ? 500 : 640) * power(P0.lv, P0.p) * (1 + 0.55 * late) * (d.boss ? 1.4 : 1)), pMax: 100 + 9 * G.lv, atk: 7 * (1 + 0.2 * (G.lv - 1)) * (1 + 0.07 * sv.wide), cad: 0.19, hitP: (100 + 9 * P0.lv) * (Math.min(0.19, 0.14 + st * 0.01) + 0.03 * late) * (d.boss ? 1.2 : 1) / (1 + 0.09 * sv.circ) });
  B.ag = agile(); B.eHp = B.eMax; { const q = SPECIES[G.sp]; B.atk *= q.atk || 1; B.pMax = Math.round(B.pMax * (q.hp || 1)); } B.pHp = B.pMax; clay.openT = 1;
  const from = heroS.pos.clone(), sc0 = heroS.scale, sc1 = (1.7 / Math.max(i.H, i.W * 0.9)) * [0.62, 0.78, 0.95, 1.1, 1.28][G.age || 0], to = heroHome(sc1), fy = Math.atan2(Math.sin(heroS.yaw), Math.cos(heroS.yaw));
  setCam(...battleCam(), 2.6); au.sfx.swing(); au.setMode(d.boss ? 'boss' : 'battle');
  tween(0.9, (k) => { world.pedestal.position.y = -1.3 * k; }, E.in); const fp = foeS.pos.clone(); tween(0.9, (k) => { foeS.pos.lerpVectors(fp, foeS.home, k); });
  await tween(0.75, (k) => { heroS.pos.lerpVectors(from, to, k); heroS.pos.y += Math.sin(k * Math.PI) * 1.5; heroS.scale = lerp(sc0, sc1, k); heroS.yaw = heroS.yawT = lerp(fy, FACE, k); });
  shake = 0.25; heroS.sqV -= 7; au.sfx.hit(1); fx.ring(V(to.x, 0.06, to.z), '#ffcf9a', 2.2, 0.4, true); fx.spark(V(to.x, 0.1, to.z), '#c98a5a', 20, 3, 0.16, 0.5, 5);
  $('eName').textContent = foe.label; $('eWeak').textContent = `${foe.el}タイプ・よわてん ${PART[d.weak].name}`; $('pName').textContent = G.name; $('pLv').textContent = spName(); $('combo').textContent = '';
  hudBattle(); show('battle'); au.sfx.roar(d.boss); foeS.arms = 1; foeS.sqV += 6; shake = d.boss ? 0.45 : 0.2; call(foe.label, '#ff7a4a', 1.1, d.boss ? 'ボス とうじょう' : ''); await wait(1); foeS.arms = 0;
  mode = 'battle'; B.on = true; P.px = P.x; P.py = P.y; freshStroke(); if (B.tut >= 0) { B.turn = 'me'; newMark(); call('わざの れんしゅう', '#ffd23c', 1.3, 'おてほんの とおりに うごかそう'); } else firstTurn();
  return new Promise((r) => (B.resolve = r));
}
const FACE = 2.75;
function hudBattle() {
  for (const [id, h, m] of [['eHp', B.eHp, B.eMax], ['pHp', B.pHp, B.pMax]]) { const t = `scaleX(${clamp(h / m, 0, 1)})`, b = $(id); b.children[0].style.transform = t; b.children[1].style.transform = t; }
  $('fv').firstChild.style.transform = `scaleX(${B.rush > 0 ? B.rush / 3 : Math.min(1, B.gauge)})`; $('fv').classList.toggle('on', B.rush > 0);
}
// ---- 技はレベルが上がると覚える ----
const can = (k) => (B.tut >= 0 && ['naname', 'tap'].includes(k)) || G.lv >= (WAZA.find((w) => w.k === k)?.lv ?? 1);
const learned = () => WAZA.filter((w) => can(w.k));
const isDiag = (a) => Math.abs(Math.sin(2 * a)) > 0.7; // ななめ45度のあたり
function locked(k) { const w = WAZA.find((x) => x.k === k); if (now - (B.lockT || -9) > 1.2) { B.lockT = now; num(heroC().add(V(0, 1, 0)), `${w.name}は Lv.${w.lv}から`, 'tip'); } }
function wazaRow(w, lv) { const d = document.createElement('div'), ok = lv >= w.lv; d.className = ok ? '' : 'lock'; d.innerHTML = `${icon(w.k)}<p><b></b><span></span><em></em></p>`; const [b, h, e] = d.querySelectorAll('b, span, em'); b.textContent = w.name; h.textContent = w.how; e.textContent = ok ? w.em : `Lv.${w.lv}で おぼえる`; return d; }
// ---- ターン制: 自分のターンは攻撃、敵のターンはよける ----
const threat = () => B.turn !== 'me';
function firstTurn() { const f = foeSpd(G.stage, foe.def.id); if (B.sv.long >= f) startMine('せんせい こうげき！', `はやさ ${B.sv.long} たい ${f}`); else startFoe('さきを とられた！', `はやさ ${B.sv.long} たい ${f}`); }
function startMine(t, sub) {
  B.bonus = !B.gotT && B.dodT ? (B.perfT ? 2.2 : 1.6) : 1; B.turn = 'me'; B.shield = 0; B.healed = 0; B.taught = 0; B.st = 'idle'; B.act = null; foeS.red = 0; foeS.arms = 0; B.ttM = turnTime(B.sv.long); B.tt = B.ttM + 0.6; B.grace = 1.6; B.open = B.bonus > 1 ? 1 : 0; B.rep = 0; B.lastT = ''; B.charge = 0;
  freshStroke(); if (P.id !== null) ink.start(P.x, P.y); newMark(); call(t || 'きみの ターン！', B.bonus > 2 ? '#7fe6ff' : '#ffd23c', 1, sub || (B.bonus > 1 ? `よけたので こうげき ${B.bonus}ばい！` : 'いまだ、こうげき！')); au.sfx.charge(B.bonus > 1 ? 3 : 2); if (B.bonus > 1) { fx.ring(heroC(), '#ffd23c', 3, 0.35, false, cam); fx.spark(heroC(), '#ffd23c', 40, 5, 0.16, 0.6, 2); heroS.sqV += 4; }
}
function startFoe(t, sub) {
  const st = G.stage; B.turn = 'foe'; B.st = 'idle'; B.left = 1 + (st >= 3 ? 1 : 0) + (st >= 15 ? 1 : 0) + (foe.def.boss ? 1 : 0); B.next = 0.9; B.gotT = B.dodT = B.perfT = 0; B.bonus = 1; B.mk = null; B.charge = 0; B.eng = Math.min(B.eng, 0.4); B.last = 9; hint('');
  $('mark').style.display = $('demo').style.display = 'none'; ink.cancel(); drawInk(); freshStroke(); drawTips(); call(t || 'てきの ターン！', '#ff7a4a', 0.9, sub || 'うごきを みて よけろ！'); au.sfx.swing();
}
function hudTurn() {
  { const e = $('btime'), t = B.clk, k = B.tut >= 0 ? '' : `${t <= FLASH ? 'f' : t <= FAST ? 'q' : ''}`; e.style.display = B.tut >= 0 ? 'none' : ''; e.className = k; e.textContent = `${t.toFixed(1)}びょう・けいけんち ${speedMul(t)}ばい${t <= FLASH ? ` +${FLASH_EXP}` : ''}${B.hits ? '' : '・ノーダメ'}`; }
  const e = $('ctr'), me = B.turn === 'me', on = B.on && !B.over && B.tut < 0 && B.rush <= 0; e.style.display = on ? 'block' : 'none'; if (!on) return; $('battle').classList.toggle('foeT', !me); e.className = me ? (B.bonus > 2 ? 'big' : '') : 'foe';
  $('ctrT').textContent = me ? 'きみの ターン' + (B.bonus > 1 ? ` ${B.bonus}ばい` : '') : 'てきの ターン'; $('ctrB').style.transform = `scaleX(${me ? clamp(B.tt / B.ttM, 0, 1) : 0})`;
}
function rubBattle(L, dx, dy, px) {
  if (!B.on || B.over) return; au.rub(P.spd * 0.35, 0.4);
  if (P.dir.x * dx + P.dir.y * dy < 0) P.rev++; P.dir.set(dx / px, dy / px);
  if (B.rush > 0) { // ラッシュ中は、どう動かしても連打になる
    B.rushU += L;
    if (B.rushU > 0.13) { B.rushU = 0; flurry(); } return; }
  // 敵のターンは、新しくはらった最初の動きを回避として扱う
  const ox = P.x - P.sx, oy = P.y - P.sy;
  if (threat()) { if (P.dodged || P.rev > 0 || P.t > 0.35) return; if (Math.hypot(ox, oy) > flick()) { P.dodged = true; dodge(ox, oy); } return; }
  B.charge = 0; if (P.rev > 0 || P.t > 0.2) ges.move(P.x, P.y, Math.min(innerWidth, innerHeight, 700));
}
function dodge(dx, dy) {
  const old = B.dg; if (!B.on || B.over || !threat() || (old && !old.won) || B.dgCool > 0 || B.rush > 0 || B.hurt > 0.25) return; P.dodged = true; // よけきったあとなら、空中からでも次のよけに移れる
  const dir = Math.abs(dx) > Math.abs(dy) * 0.9 ? 'side' : dy < 0 ? 'up' : 'back';
  B.dg = { dir, s: Math.sign(dx) || 1, t: 0, d: dir === 'up' ? B.ag.jump : dir === 'side' ? B.ag.side : 0.5, y0: old ? old.y || 0 : 0 }; B.last = 9; B.eng = Math.min(B.eng, 0.25); au.sfx.dodge(); buzz(12); heroS.sqV += dir === 'up' ? 7 : 3; fx.spark(V(heroS.pos.x, 0.1, heroS.pos.z), '#d9a06f', 14, 3, 0.17, 0.4, 3);
}
// --- 光る線（こする向きの指示）---
// 状況でマークが変わる: ふだん→線 / 敵の攻撃のあと→ぐるぐる / 弱ってきた→タップ / 一度だけ属性の技を教える
const TUT = [['line', 3, 'ななめに こすれ！'], ['tap', 5, 'トントン れんだ！']];
const isWeak = () => B.eHp < B.eMax * 0.3;
const elText = () => `${foe.el}には ${TECH[foe.elT].move}！`;
function newMark() {
  const st = G.stage, tm = (k, need, say) => { B.mk = { k, p: null, a: 0, n: 0, need, spin: 0, say }; drawMark(true); };
  if (B.tut >= 0) { const t = TUT[B.tut]; if (t[0] === 'line') { B.mk = { k: 'line', p: 'leg', a: AX('leg'), n: 0, need: t[1], spin: 0, say: t[2] }; drawMark(true); } else tm(...t); return; }
  if (isWeak()) return tm('tap', 8, 'よわったら れんだで とどめ！');
  // 覚えたばかりの技は、次のたたかいで お手本つきで教える（1ターンに1つ）
  const nw = !B.taught && learned().find((w) => !['naname', 'tap', 'line'].includes(w.k) && !save.know?.[w.k]); if (nw) { B.taught = 1; tm(nw.k, 1, SHAPES[nw.k]?.how || TECH[nw.k].how); B.mk.life = 14; B.mk.demo = 1; B.told[B.mk.say] = 0; drawMark(true); return; }
  const sh = (hard) => { let ks = learned().filter((w) => SHAPES[w.k] && !SHAPES[w.k].shield && (!SHAPES[w.k].heal || (B.pHp < B.pMax * 0.6 && !B.healed))).map((w) => w.k).sort((a, b) => SHAPES[a].v - SHAPES[b].v); if (!ks.length) return false; if (hard) ks = ks.slice(-2); const k = SHAPES.heart && ks.includes('heart') && Math.random() < 0.5 ? 'heart' : ks[Math.floor(Math.random() * ks.length)]; B.lastSh = B.brk; tm(k, 1, SHAPES[k].how); B.mk.life = 6; return true; };
  if (B.open > 0) { B.open = 0; if (sh(B.bonus > 2)) return; }
  if (B.brk >= 1 && !B.elSaid && can(foe.elT)) { B.elSaid = 1; return tm(foe.elT, foe.elT === 'hold' ? 1 : 2, elText()); }
  if (B.brk % 3 === 2 && B.lastSh !== B.brk && sh(false)) return;
  const all = can('line'), pool = PARTS.filter((p) => all || isDiag(AX(p))), opts = pool.filter((p) => p !== B.mk?.p); let p = opts[Math.floor(Math.random() * opts.length)]; if (pool.includes(foe.def.weak) && Math.random() < 0.35 && foe.def.weak !== B.mk?.p) p = foe.def.weak;
  B.mk = { k: 'line', p, a: AX(p), need: st < 2 ? 4 : 5, n: 0, spin: all && st >= 3 && Math.random() < Math.min(0.6, 0.2 + st * 0.05) ? (Math.random() < 0.5 ? -1 : 1) * (0.35 + Math.min(0.5, st * 0.04)) : 0 }; drawMark(true);
}
const nearPart = (a) => PARTS.reduce((x, y) => (axisDiff(a, AX(y)) < axisDiff(a, AX(x)) ? y : x));
function drawMark(pop) {
  if (pop && B.mk) { const k = B.mk.say || B.mk.k; B.mk.txt = B.tut >= 0 || !B.told[k]; B.told[k] = 1; }
  const e = $('mark'), on = B.on && !B.over && B.mk && B.rush <= 0 && (B.stun <= 0 || B.mk.k !== 'line') && !threat(); drawTips(); drawDemo(on); e.style.display = on ? 'block' : 'none'; if (!on) return; const [x, y] = toScreen(foeC()), m = B.mk;
  if (SHAPES[m.k]) { if (e.dataset.s !== m.k) { e.dataset.s = m.k; $('mshape').setAttribute('d', svgPath(m.k, 56)); } } e.style.left = clamp(x, 90, innerWidth - 90) + 'px'; e.style.top = y + 'px'; $('mname').style.left = cam.aspect < 1 ? innerWidth / 2 - clamp(x, 90, innerWidth - 90) + 'px' : 0; $('mline').style.transform = `rotate(${m.a}rad)`; $('mname').textContent = m.txt ? m.say || 'この むきに こすれ！' : ''; e.className = (SHAPES[m.k] ? 'k-shape' : 'k-' + m.k) + (m.p === foe.def.weak ? ' weak' : ''); $('hold').style.transform = `scale(${B.charge})`;
  if (pop || m.n !== m.dn) { m.dn = m.n; $('mpip').replaceChildren(...Array.from({ length: m.need }, (_, i) => { const d = document.createElement('i'); if (i < m.n) d.className = 'f'; return d; })); }
  if (pop) { e.style.animation = 'none'; e.offsetWidth; e.style.animation = ''; }
}
// 画面下の技アイコン: いま効く技が光る
function drawTips() {
  const box = $('tips'), L = learned(), key = L.map((w) => w.k).join(); if (box.dataset.key !== key) { box.dataset.key = key; box.innerHTML = L.map((w) => `<span data-g="${w.k}">${icon(w.k)}<em>${'<i></i>'.repeat(w.p)}</em></span>`).join(''); }
  const m = B.mk, mk = m ? (m.k === 'line' ? (isDiag(m.a) ? 'naname' : 'line') : m.k) : '';
  for (const e of box.children) { const k = e.dataset.g; e.classList.toggle('hot', k === mk && !threat()); e.classList.toggle('el', k === foe.elT); e.classList.toggle('tired', B.lastT === k && B.rep >= 2); }
}
// 練習中だけ、指のお手本を動かす
function drawDemo(on) {
  const d = $('demo'), v = on && (B.tut >= 0 || B.mk?.demo) && P.id === null; d.style.display = v ? 'block' : 'none'; $('skip').style.display = B.on && B.tut >= 0 ? 'block' : 'none'; if (!v) return;
  const t = now, k = B.mk.k, tri = (u) => { u = ((u % 1) + 1) % 1; return u < 0.5 ? u * 4 - 1 : 3 - u * 4; }; let x = 0, y = 0, z = 1;
  if (k === 'line') { x = Math.cos(B.mk.a) * Math.sin(t * 9) * 60; y = Math.sin(B.mk.a) * Math.sin(t * 9) * 60; } else if (k === 'zig') { x = tri(t * 0.4) * 90; y = tri(t * 2) * 32; } else if (SHAPES[k]) { const L = PATHS[k], q = ((t * 0.55) % 1) * L.length, c = L[Math.floor(q)], f = (q % 1) * (c.length - 1), i = Math.floor(f), u = f - i; x = lerp(c[i][0], c[i + 1][0], u) * 80; y = lerp(c[i][1], c[i + 1][1], u) * 80; } else if (k === 'circ') { x = Math.cos(t * 7) * 48; y = Math.sin(t * 7) * 48; } else if (k === 'tap') z = 1 - Math.max(0, Math.sin(t * 20)) * 0.22; else z = t % 1.5 < 1.1 ? 0.8 : 1.12;
  d.style.transform = `translate(${x}px, ${y}px) scale(${z})`;
}
function endTut() { B.tut = -1; save.tut = 1; store(); B.brk = 0; B.told = {}; B.elSaid = 0; B.next = 2; B.open = 0; B.eHp = B.eMax; B.rep = 0; B.combo = 0; hudBattle(); firstTurn(); }
// ang: こすった向き(ラジアン)
// よけきって自分のターンになったら、空中からでも攻撃できる
const inAir = () => B.dg && B.dg.won && !threat();
function strike(ang, flicked) {
  if (!B.on || B.over || threat() || (B.dg && !inAir()) || B.hurt > 0 || B.rush > 0) return; B.last = 0;
  if (B.eng < 0.72 || B.cool > 0) return; // まず飛び込む
  const m = B.mk, free = B.stun > 0, ok = free || (m && m.k === 'line' && !threat() && axisDiff(ang, m.a) < 0.46), p = ok && !free ? m.p : nearPart(ang), weak = p === foe.def.weak;
  if (flicked && !ok) return; B.cool = B.cad; swing(p, false); const c = foeC(); c.x += (Math.random() - 0.5) * 0.7; c.y += (Math.random() - 0.5) * foe.height * 0.35; c.z += 0.9; const a = ang, base = B.atk * 0.68 * (weak ? 1.5 : 1);
  if (!ok) { // 向きが違う: はじかれる
    if (ink.live && !ink.rub) return; // 形を描いているところかもしれない
    if (m && SHAPES[m.k] && !threat()) { au.sfx.strike(p, 0, false); fx.slash(c, '#ffb070', a, 2, cam); damage(mul() * base * 0.4, 'sm'); return; }
    if (threat() || (m && m.k !== 'line')) { au.sfx.strike(p, 0, false); fx.slash(c, '#ffb070', a, 1.8, cam); damage(base * 0.08, 'sm'); return; } // いまは別の技のチャンス
    B.miss++; B.combo = 0; $('combo').textContent = ''; au.sfx.clang(); fx.spark(c, '#cfd8e6', 9, 5, 0.09, 0.3, 8); foeS.sqV += 2; damage(base * 0.06, 'gd'); if (B.miss % 3 === 0) num(foeC().add(V(0, foe.height * 0.5, 0)), 'カキン！', 'gd'); return;
  }
  hint(''); B.miss = 0; B.rep = Math.max(0, B.rep - 0.5); B.combo++; const col = weak ? '#ffd23c' : { arm: '#ffb070', head: '#ff7a5a', leg: '#7dff8a', tail: '#6fd0ff' }[p], fin = !free && ++m.n >= m.need;
  au.sfx.strike(p, B.combo, fin); fx.slash(c, col, a, fin ? 4.6 : 2.9, cam); fx.spark(c, col, fin ? 60 : 16, fin ? 8 : 5, fin ? 0.2 : 0.13, 0.45, 5);
  hitstop(fin ? 0.1 : 0.03); shake = Math.max(shake, fin ? 0.42 : 0.12); punch = Math.max(punch, fin ? 0.75 : 0.15); buzz(fin ? 45 : 12); B.gauge += fin ? 0.02 : 0; foeS.kx += fin ? 0.5 : 0.1;
  const co = $('combo'); co.textContent = B.combo > 2 ? B.combo + ' コンボ' : ''; co.style.animation = 'none'; co.offsetWidth; co.style.animation = '';
  damage(mul() * base * (fin ? 2.8 : 1) * (free ? 0.75 : 1) * (1 + Math.min(0.6, B.combo * 0.012)), fin || B.bonus > 1 ? 'big' : weak ? 'wk' : 'sm'); if (B.over) return;
  if (fin) { swing(p, true); breakMark(c, col); }
  if (B.gauge >= 1) startRush();
}
function breakMark(c, col) { au.sfx.brk(); if (B.tut >= 0) { fx.ring(c, col, 3, 0.3, false, cam); num(heroC().add(V(0, 1.3, 0)), 'できた！', 'tx'); B.gauge = 0; B.mk = null; if (++B.tut >= TUT.length) endTut(); else newMark(); return; } fx.ring(c, col, 3, 0.3, false, cam); B.brk++; if (B.brk % 4 === 0 && !isWeak()) { cancelFoe(); B.stun = 1.5; B.next = 0.5; flash(0.3, '#ffe9a8'); call('ダウン！', '#ffd23c', 0.9, 'じかんが とまった！ すきに こすれ！'); } newMark(); }
// --- 形を描く大技: 時間がかかる形ほど大ダメージ ---
function drawInk() { // 指のあと: ふだんはすぐ消える。お手本の形を描いている間だけ、閉じる場所がわかるように残す
  const on = mode === 'battle' && B.on && ink.live && !ink.rub && !threat() && B.rush <= 0 && ink.len > 30, e = $('ink'), keep = on && SHAPES[B.mk?.k] ? 1e9 : ink.cor > 0 && can('tri') ? 350 : 90, t = performance.now(), L = on ? ink.pts.filter((p) => t - p[2] < keep) : [];
  e.style.display = L.length > 1 ? 'block' : 'none'; if (L.length > 1) e.lastElementChild.setAttribute('points', L.map((p) => Math.round(p[0]) + ',' + Math.round(p[1])).join(' '));
}
const stamps = [], stampGeo = {};
function stamp(k, hit) { // 描いた形が光って敵にぶつかる
  const g = (stampGeo[k] ||= PATHS[k].flatMap((path) => path.slice(1).flatMap((b, i) => { const a = path[i], A = V(a[0], -a[1], 0), q = V(b[0], -b[1], 0); return [new THREE.TubeGeometry(new THREE.LineCurve3(A, q), 1, 0.085, 8), new THREE.SphereGeometry(0.085, 8, 6).translate(q.x, q.y, 0)]; }))), G3 = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: new THREE.Color(SHAPES[k].color).multiplyScalar(2.4), transparent: true }); for (const x of g) G3.add(new THREE.Mesh(x, m)); scene.add(G3); stamps.push({ G3, m, t: 0, hit });
}
function stepStamps(dt) { for (let i = stamps.length; i--; ) { const s = stamps[i]; s.t += dt; const k = Math.min(1, s.t / 0.26), e = k * k, z = Math.max(0, (s.t - 0.26) / 0.16), c = foeC(); c.z += 1.1; s.G3.position.lerpVectors(heroC().add(V(0, 0.9, 0.3)), c, e); s.G3.scale.setScalar(lerp(0.35, 1.5, e) * (1 + z * 1.1)); s.G3.lookAt(cam.position); s.G3.rotateZ((1 - e) * 5); s.m.opacity = 1 - z; if (k >= 1 && s.hit) { s.hit(); s.hit = null; } if (z >= 1) { scene.remove(s.G3); s.m.dispose(); stamps.splice(i, 1); } } }
function shape(k) {
  if (!B.on || B.over || threat() || B.rush > 0 || B.hurt > 0 || (B.dg && !inAir())) return; if (!can(k)) return locked(k); know(k); const T = SHAPES[k], m = B.mk, hit = m && m.k === k && !threat(); hint(''); B.miss = 0; B.last = 0; B.combo++;
  B.rep = B.lastT === k ? B.rep + 1 : 0; B.lastT = k; const tired = Math.max(0.35, 0.75 ** B.rep);
  const v = B.atk * T.v * (hit ? 1.25 : 1) * tired * mul() * (1 + Math.min(0.6, B.combo * 0.012)), big = T.v > 5; if (hit) m.n++;
  call(T.move + '！', T.color, 0.9); au.sfx.charge(k === 'star' ? 3 : 2); swing(k === 'sq' ? 'leg' : k === 'star' ? 'head' : 'arm', true);
  stamp(k, () => { if (!B.on || B.over) return; const c = foeC(); c.z += 0.9; au.sfx.hit(big ? 3 : 2); if (k === 'star' || k === 'sq') au.sfx.boom(); shake = Math.max(shake, 0.2 + T.v * 0.035); punch = 1; hitstop(0.05 + T.v * 0.006); buzz(30 + T.v * 6); if (big) flash(0.12 + T.v * 0.022, T.color); fx.spark(c, T.color, 30 + T.v * 11, 5 + T.v * 0.5, 0.2, 0.7, 4); fx.ring(c, T.color, 2 + T.v * 0.35, 0.4, false, cam); foeS.kx += 0.2 + T.v * 0.1;
    if (tired < 0.6) num(c.clone().add(V(0, 0.9, 0)), 'おなじ わざは きかなくなる！', 'tip'); B.gauge += hit ? 0.03 : 0; if (T.heal && !B.healed) { B.healed = 1; const h = Math.round(B.pMax * T.heal); B.pHp = Math.min(B.pMax, B.pHp + h); num(heroC().add(V(0, 0.6, 0)), '+' + h, 'heal'); fx.spark(heroC(), T.color, 50, 4, 0.2, 1, -1); hudBattle(); } if (T.shield) { B.shield = 1; num(heroC().add(V(0, 0.9, 0)), 'バリア！', 'tx'); fx.ring(heroC(), T.color, 3, 0.5, false, cam); }
    damage(v, 'big'); if (B.over) return; if (hit && B.mk === m) { B.open = 0; breakMark(c, T.color); } if (B.gauge >= 1) startRush(); });
}
// --- わざ: タップ・ギザギザ・ぐるぐる・長おし ---
const know = (k) => { if (!(save.know ||= {})[k]) { save.know[k] = 1; store(); } };
function tech(t) {
  if (!B.on || B.over || (threat() && B.rush <= 0) || (B.dg && !inAir()) || B.hurt > 0) return; if (B.rush > 0) { flurry(); return; }
  if (!can(t) || (t === 'zig' && ink.live && !ink.rub && ink.cor < 3)) return; /* ゼットの途中を いなずまと まちがえない */
  know(t); const T = TECH[t], lv = Math.min(6, B.sv.wide), m = B.mk, hit = m && m.k === t && !threat(), c = foeC(); c.z += 0.9; B.last = t === 'hold' ? 9 : 0; hint(''); B.miss = 0;
  if (t === 'tap') { if (B.eng < 0.6) return; swing('arm', false); }
  B.combo++; const fin = hit && ++m.n >= m.need, el = foe.elT === t, hot = t === 'tap' && isWeak(); let v;
  if (t !== 'tap') { B.rep = B.lastT === t ? B.rep + 1 : 0; B.lastT = t; }
  const tired = t === 'tap' ? 1 : Math.max(0.3, 0.7 ** B.rep), k = (hit ? 1.4 : 0.7) * (el ? 1.6 : 1) * (hot ? 2 : 1) * tired * (B.stun > 0 ? 1.25 : 1) * (threat() ? 0.25 : 1);
  if (tired < 0.6) num(foeC().add(V(0, foe.height * 0.6, 0)), 'おなじ わざは きかなくなる！', 'tip'); else if (el || (hot && t !== 'tap')) num(foeC().add(V(0, foe.height * 0.6, 0)), hot ? 'チャンス！' : 'よわてん！', 'wk');
  if (t === 'tap') { v = B.atk * 0.4; au.sfx.strike('arm', B.combo, fin); c.x += (Math.random() - 0.5) * 0.9; c.y += (Math.random() - 0.5) * 0.9; fx.spark(c, T.color, 12, 4.5, 0.13, 0.35, 5); fx.ring(c, T.color, 1, 0.18, false, cam); hitstop(0.02); }
  else {
    v = B.atk * 2.3; num(heroC().add(V(0, 1, 0)), T.move + '！', 'tx'); shake = Math.max(shake, 0.35); punch = Math.max(punch, 0.5); buzz(35); hitstop(0.05);
    if (t === 'zig') { swing('head', true); au.sfx.counter(); flash(0.28, '#fff6b0'); for (let i = 0; i < 3 + Math.min(4, lv); i++) setTimeout(() => bolt(foeC().add(V((Math.random() - 0.5) * 1.6, 0, 0.5))), i * 60); }
    if (t === 'circ') { v *= 1.3; /* 2周ぶんの手間 */ swing('tail', true); B.spin = 12.566; au.sfx.swing(); for (let i = 0; i < 90; i++) { const a = i * 0.42, r = 0.35 + i * 0.014, p = V(foeS.pos.x + Math.cos(a) * r, 0.1 + i * 0.032, foeS.pos.z + Math.sin(a) * r); fx.spark(p, T.color, 1, 1.2, 0.24, 0.8, -1); } fx.ring(V(c.x, 0.08, c.z - 0.9), T.color, 4, 0.5, true); foeS.sqV += 9; }
    if (t === 'hold') { au.sfx.boom(); flash(0.3, '#d9c2ff'); clay.mouthOpen = 1; beam.t = 0; beam.w = 0.5 + Math.min(0.6, lv * 0.08); B.recoil = 0.5; v *= 1.35; fx.spark(c, T.color, 90, 8, 0.22, 0.7, 3); fx.ring(c, T.color, 4, 0.45, false, cam); }
  }
  B.gauge += fin ? 0.02 : 0; foeS.kx += t === 'tap' ? 0.08 : 0.5; const co = $('combo'); co.textContent = B.combo > 2 ? B.combo + ' コンボ' : '';
  damage(mul() * v * k * (1 + Math.min(0.6, B.combo * 0.012)) * (fin ? 1.3 : 1), t === 'tap' ? (fin || B.bonus > 1 ? 'big' : 'sm') : 'big'); if (B.over) return; if (fin) { if (t === 'circ') B.open = 0; breakMark(c, T.color); } if (B.gauge >= 1) startRush();
}
const boltMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.2, 1.4), transparent: true });
function bolt(p) { // 空から落ちるジグザグの雷
  const pts = []; for (let i = 0; i <= 9; i++) pts.push(V(p.x + (i === 9 ? 0 : (Math.random() - 0.5) * 0.9), 6 - i * 0.6, p.z + (Math.random() - 0.5) * 0.3)); const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0), 30, 0.045, 5), m = new THREE.Mesh(g, boltMat); scene.add(m); fx.spark(p, '#fff3a0', 14, 5, 0.17, 0.4, 5); setTimeout(() => { scene.remove(m); g.dispose(); }, 130);
}
const beam = { t: 9, w: 0.5, m: new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 20, 1, true).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.2, 4.5), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })) };
beam.m.visible = false; scene.add(beam.m);
function stepBeam(dt) { beam.t += dt; const k = beam.t / 0.42, on = k < 1; beam.m.visible = on; if (!on) return; const a = heroC().add(V(0, 0.25, -0.3)), b = foeC(), w = beam.w * Math.sin(Math.min(1, k * 1.6 + 0.2) * 3.14) + 0.02; beam.m.position.lerpVectors(a, b, 0.5); beam.m.lookAt(b); beam.m.scale.set(w, w, a.distanceTo(b) + 0.6); beam.m.material.opacity = 1 - k * 0.5; }
// 部位ごとの体の動き
function swing(p, big) {
  const L = clay.limb; if (p === 'arm') { B.side *= -1; L[B.side > 0 ? 'armR' : 'armL'] = 1.7; B.yaw = B.side * 0.5; }
  else if (p === 'leg') { L[B.side > 0 ? 'legR' : 'legL'] = 2; B.hop = 0.55; B.tiltV = -0.35; }
  else if (p === 'tail') { L.tail = -1.6; B.spin = 6.283; }
  else { L.head = 1.5; B.tiltV = big ? 0.95 : 0.6; B.hop = 0.3; }
  clay.mouthOpen = 1; heroS.sqV += 3;
}
function damage(v, cls) {
  v = Math.max(1, Math.round(v * (0.9 + Math.random() * 0.2))); B.eHp -= v; if (B.tut >= 0) { B.eHp = Math.max(B.eHp, B.eMax * 0.35); B.gauge = 0; } const c = foeC(); c.y += foe.height * 0.2; num(c, v, cls); foeS.hit = 1; foeS.sqV -= cls === 'big' ? 9 : 3; hudBattle(); if (B.eHp <= 0 && !B.over) kill(); else if (!B.wk && isWeak()) { B.wk = 1; call('よわってきた！', '#ff7a4a', 1, 'れんだで とどめ！'); if (B.rush <= 0) newMark(); }
}
function startRush() {
  cancelFoe(); B.rush = 3; B.n = 0; B.stun = 0; flash(0.6, '#8fe6ff'); au.sfx.rare(); call(SPECIES[G.sp].move + '！', '#35c6f0', 1.3, 'すきに うごかせ！'); shake = 0.3; clay.mouthOpen = 1; slowmo(0.3, 0.35); B.mk = null; B.charge = 0;
}
function flurry() {
  const p = foeC(); p.x += (Math.random() - 0.5) * 1.3; p.y += (Math.random() - 0.5) * foe.height * 0.6; p.z += 0.9; B.n++; swing(PARTS[B.n % 4], false); B.spin = B.n % 4 === 3 ? 6.283 : B.spin; B.combo++;
  au.sfx.flurry(B.n); fx.spark(p, B.n % 2 ? '#7fe6ff' : '#ffd23c', 9, 5, 0.15, 0.4, 4); if (B.n % 3 === 0) fx.ring(p, '#bff4ff', 1.5, 0.22, false, cam); shake = Math.max(shake, 0.12); buzz(8); $('combo').textContent = B.combo + ' コンボ'; damage(B.atk * 0.36, 'sm');
}
function endRush() { // しめの一発
  B.rush = 0; B.gauge = 0; swing('head', true); const c = foeC(); flash(0.5, '#ffe9a8'); au.sfx.hit(3); au.sfx.boom(); shake = 0.6; punch = 1; slowmo(0.3, 0.3); fx.spark(c, '#ffd23c', 110, 9, 0.24, 0.9, 4); fx.ring(c, '#ffe9a8', 5, 0.5, false, cam); foeS.kx += 1; B.stun = 0.9; damage(B.atk * (2.4 + B.n * 0.04), 'big'); if (!B.over) newMark();
}
function cancelFoe() { $('ctr').style.display = 'none'; $('mark').style.display = $('demo').style.display = $('skip').style.display = 'none'; B.st = 'idle'; B.act = null; foeS.red = 0; $('warn').style.display = 'none'; for (const s of B.shots) scene.remove(s.m); B.shots = []; }

// --- 敵の攻撃 ---
function telegraph() {
  const list = foe.def.atk, k = (B.kind = list[B.ai++ % list.length]); B.st = 'tele'; B.teleM = B.tele = Math.max(0.78, 1.25 - G.stage * 0.035); foeS.red = 1;
  B.need = k === 'wave' ? 'U' : 'S'; au.sfx.tele(B.need);
  num(foeC().add(V(0, foe.height * 0.62, 0)), '！', 'bad big'); if (P.id !== null && P.still > 0.05) freshStroke();
  // 矢印が出るのは、その動きを一度よけられるまで
  const w = $('warn'); if (save['d' + B.need]) { w.style.display = 'none'; return; }
  w.className = B.need; $('wt').textContent = DODGE[B.need]; w.style.display = 'grid'; placeWarn(); slowmo(0.4, 1.1);
}
function placeWarn() { const c = heroC(), [x, y] = toScreen(c), w = $('warn'); w.style.left = clamp(x, 130, innerWidth - 130) + 'px'; w.style.top = Math.min(y, innerHeight - (innerHeight < 520 ? 250 : 335)) + 'px'; }
function startAct() {
  B.left--; B.st = 'act'; $('warn').style.display = 'none'; B.act = { k: B.kind, t: 0, from: foeS.pos.clone(), hit: false, n: 0, max: foe.def.boss ? 2 : 1 };
  if (B.kind === 'rush') { au.sfx.roar(foe.def.boss); au.sfx.swing(); }
}
// 攻撃が当たる瞬間の判定。直前によけるほど「みきり」
function impact(need, at) {
  if (B.over) return false; const g = B.dg, ok = g && g.t < g.d * 0.92 && g.dir === (need === 'U' ? 'up' : 'side');
  if (ok) { g.won = true;
    if (!save['d' + need]) { save['d' + need] = 1; store(); }
    const perfect = g.t < B.ag.see; B.dodT++; B.gauge += perfect ? 0.34 : 0.17;
    if (perfect) { call('みきった！', '#35c6f0', 0.9); au.sfx.counter(); flash(0.35, '#bff4ff'); slowmo(0.22, 0.55); B.perfT = 1; buzz([20, 20, 60]); fx.ring(heroC(), '#8ff0ff', 3.2, 0.45, false, cam); fx.spark(heroC(), '#8ff0ff', 40, 5, 0.16, 0.6, 2); punch = 0.6; }
    else { num(heroC().add(V(0, 0.9, 0)), 'かわした！', 'tx'); au.sfx.orb(7); }
    hudBattle(); return false;
  }
  const guard = g && g.dir === 'back', v = Math.round(B.hitP * (guard ? B.ag.guard : 1) * (B.shield ? 0.45 : 1) * (0.9 + Math.random() * 0.2)); B.pHp -= v; num(heroC(), v, 'bad'); if (guard) num(heroC().add(V(0, 0.7, 0)), 'ガード！', 'tx');
  B.gotT = 1; B.hits++; B.gauge = Math.max(0, B.gauge - 0.15); B.combo = 0; $('combo').textContent = ''; B.hurt = guard ? 0.2 : 0.5; B.eng = 0; B.last = 9; au.sfx.hurt(); shake = guard ? 0.25 : 0.55; hitstop(0.08); heroS.sqV -= 9; heroS.jig.z += 0.5; buzz(70); fx.spark(at || heroC(), '#ff6a3a', 36, 6, 0.18, 0.5, 6);
  const q = $('vig'); q.style.transition = 'none'; q.style.opacity = guard ? 0.4 : 0.85; q.offsetWidth; q.style.transition = 'opacity .5s'; q.style.opacity = 0; hudBattle(); if (B.pHp <= 0) lose(); else if (!guard) num(heroC().add(V(0, 1.1, 0)), { S: 'よこが せいかい', U: 'ジャンプが せいかい' }[need], 'tip'); return true;
}
// よけきった次のターンは、どの攻撃も同じように強くなる（とくべつ扱いの技はない）
const mul = () => { const air = inAir() && B.dg.dir === 'up'; if (air && !B.dg.told) { B.dg.told = true; num(heroC().add(V(0, 0.9, 0)), 'くうちゅう こうげき！', 'tx'); } return B.bonus * (air ? 1.2 : 1); };
function endAct() { B.st = 'idle'; B.act = null; foeS.red = 0; foeS.arms = 0; B.next = B.left > 0 ? 0.45 : 0.15; }
const sideX = () => foeS.home.x; // 正面で構える（片側に寄ると、よける向きがあるように見えるため）
const handPos = () => V(foeS.pos.x, foe.height * 0.95, foeS.pos.z + 0.6); // 両手の間（頭の上）
const shotGeo = new THREE.IcosahedronGeometry(0.3, 3);
function stepFoe(dt) {
  const h = foeS.home;
  if (B.stun > 0) { B.stun -= dt; foeS.lean = Math.sin(now * 9) * 0.12; foeS.red = 0; if (Math.random() < 0.3) fx.spark(foeC().add(V(0, foe.height * 0.55, 0)), '#ffe9a8', 1, 1.5, 0.12, 0.5, 0); return; }
  if (B.st === 'idle') { foeS.pos.lerp(tmp.copy(h), 1 - Math.exp(-dt * 8)); if (B.turn === 'foe' && (B.next -= dt) <= 0) { if (B.left > 0) telegraph(); else startMine(); } return; }
  if (B.st === 'tele') {
    B.tele -= dt; placeWarn(); const k = 1 - B.tele / B.teleM, e = Math.min(1, k * 3.2), sh = Math.sin(now * 55) * 0.025 * k;
    if (B.need === 'U') { foeS.crouch = lerp(foeS.crouch, 0.4, 0.2); foeS.arms = lerp(foeS.arms, -0.7, 0.16); foeS.pos.x = h.x + sh; if (Math.random() < 0.5) fx.spark(V(foeS.pos.x + (Math.random() - 0.5) * 2.4, 0.08, foeS.pos.z + 0.4), '#d09a68', 1, 1.6, 0.2, 0.5, 3, 1); }
    else { foeS.roll = lerp(foeS.roll, Math.sin(now * 16) * 0.13, 0.3); foeS.turn = lerp(foeS.turn, 0, 0.17); foeS.lean = lerp(foeS.lean, -0.35, 0.17); /* のけぞって左右にゆれる */ foeS.armS = lerp(foeS.armS, 1, 0.2); foeS.pos.x = lerp(h.x, sideX(), E.io(e)) + sh; foeS.pos.z = h.z - e * (B.kind === 'rush' ? 0.6 : 0.1); if (B.kind === 'shot') fx.gather(handPos(), foe.def.glow, 2, 0.8); else if (Math.random() < 0.5) fx.spark(handPos(), '#ff6a3a', 1, 0.6, 0.2, 0.35, 0); }
    $('warn').classList.toggle('now', B.tele < 0.32); if (B.tele <= 0) startAct(); return;
  }
  const a = B.act; a.t += dt;
  if (a.k === 'rush') {
    const to = tmp2.copy(heroHome()).setY(0); to.z += 0.2; foeS.turn *= 0.88; foeS.roll = lerp(foeS.roll, 0, 0.25); foeS.armS = lerp(foeS.armS, a.t < 0.3 ? -0.5 : 0, 0.3);
    if (a.t < 0.3) { const k = (a.t / 0.3) ** 2; foeS.pos.lerpVectors(a.from, to, k); foeS.lean = lerp(-0.4, 0.55, k); fx.spark(V(foeS.pos.x, 0.1, foeS.pos.z), '#c98a5a', 2, 2, 0.2, 0.5, 2); if (!a.hit && k > 0.62) { a.hit = true; impact(B.need); } }
    else if (a.t < 0.5) { foeS.lean *= 0.85; } else if (a.t < 0.95) { foeS.pos.lerpVectors(to, h, E.io((a.t - 0.5) / 0.45)); foeS.lean *= 0.9; foeS.arms = 0; } else endAct();
  } else if (a.k === 'wave') {
    const u = 0.42; foeS.crouch = lerp(foeS.crouch, a.t < u ? -0.25 : 0, 0.35); if (a.t < u) { foeS.pos.y = Math.sin((a.t / u) * Math.PI) * 1.5; foeS.arms = 1; }
    else { if (!a.land) { a.land = true; foeS.pos.y = 0; foeS.sqV -= 11; foeS.arms = -0.6; shake = 0.5; au.sfx.boom(); const p = V(foeS.pos.x, 0.08, foeS.pos.z); fx.ring(p, '#ff8a3a', 7.5, 0.75, true); fx.ring(p, '#ffe0a0', 6, 0.75, true); fx.spark(p, '#c98a5a', 60, 7, 0.24, 0.8, 9, 0.2); } if (!a.hit && a.t > u + 0.2) { a.hit = true; impact('U'); } if (a.t > u + 0.6) endAct(); }
  } else {
    if (a.n < a.max && a.t > a.n * 0.95) { a.n++; const m = new THREE.Mesh(shotGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(foe.def.glow).multiplyScalar(2.6) })); scene.add(m); B.shots.push({ m, t: 0, from: handPos(), need: B.need, }); foeS.armS = -0.6; foeS.sqV += 5; au.sfx.swing(); }
    { const m = a.n < a.max ? 1 : 0; foeS.armS = lerp(foeS.armS, m, 0.14); foeS.roll = lerp(foeS.roll, 0, 0.16); foeS.turn = lerp(foeS.turn, 0, 0.16); foeS.pos.x = lerp(foeS.pos.x, lerp(h.x, sideX(), m), 0.14); if (m) fx.gather(handPos(), foe.def.glow, 1, 0.7); } if (a.n >= a.max && !B.shots.length) endAct();
  }
  for (const s of [...B.shots]) {
    s.t += dt / 0.52; const to = heroHome(); to.y = 0.8; s.m.position.lerpVectors(s.from, to, s.t); s.m.position.y += Math.sin(s.t * 3.14) * 0.5; s.m.scale.setScalar(1 + Math.sin(now * 40) * 0.12); fx.spark(s.m.position, foe.def.glow, 2, 0.7, 0.2, 0.35, 0);
    if (!s.hit && s.t > 0.93) { s.hit = true; if (impact(s.need, s.m.position)) s.t = 9; } if (s.t > 1.35) { scene.remove(s.m); B.shots.splice(B.shots.indexOf(s), 1); }
  }
}
// --- 主人公の位置は毎フレーム、踏み込み・回避・のけぞりから合成する ---
function stepHero(dt) {
  const home = heroHome(), near = foeS.home.clone().lerp(home, 0.42), R = right(); near.y = home.y; near.addScaledVector(R, -0.85);
  B.last += dt; B.cool -= dt; B.dgCool -= dt; B.hurt = Math.max(0, B.hurt - dt); const want = B.rush > 0 || B.last < 0.38 ? 1 : 0; B.eng += (want - B.eng) * (1 - Math.exp(-dt * (want ? 15 : 7))); if (B.last > 1.6) { B.combo = 0; $('combo').textContent = ''; }
  heroS.pos.lerpVectors(home, near, B.eng); let roll = 0;
  if (B.dg) { const g = B.dg; g.t += dt; const k = Math.min(1, g.t / g.d), s = Math.sin(k * Math.PI); if (g.dir === 'side') { heroS.pos.addScaledVector(R, g.s * B.ag.dist * Math.min(1, s * 1.25)); g.y = s * 0.35 + g.y0 * (1 - k); heroS.pos.y += g.y; roll = g.s * E.io(k) * 6.283; } else if (g.dir === 'up') { g.y = Math.pow(Math.max(0, s), 1 - 0.9 * B.ag.fly) * Math.min(2.9, 1 + g.d * 1.8, Math.max(0.9, 3.5 - clay.info.H * heroS.scale)) + g.y0 * (1 - k); heroS.pos.y += g.y; } /* 羽があると ふわっと うく */ else heroS.pos.z += s * 0.9;
    if (Math.random() < 0.8) fx.spark(heroC(), '#9fe8ff', 2, 0.8, 0.2, 0.3, 0); if (k >= 1) { B.dg = null; B.dgCool = 0.06; heroS.sqV -= 4; } }
  B.hop = Math.max(0, B.hop - dt * 2.6); B.yaw *= Math.exp(-dt * 10); B.tiltV = (B.tiltV || 0) * Math.exp(-dt * 9); B.spin = Math.max(0, B.spin - dt * 34);
  heroS.pos.y += Math.sin(Math.min(1, B.hop * 2) * Math.PI * 0.5) * B.hop * 1.1; B.recoil = Math.max(0, (B.recoil || 0) - dt); heroS.pos.z += B.recoil * 0.8; if (B.hurt > 0) heroS.pos.z += Math.sin((B.hurt / 0.5) * Math.PI) * 0.8;
  heroS.yaw = FACE + B.yaw + B.spin; heroS.tilt = B.tiltV + (B.eng - (B.pe || 0)) * 2 - (B.hurt > 0 ? 0.5 * B.hurt : 0); B.pe = B.eng; heroS.roll = roll;
}
const bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color('#7df0c8'), transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })); bubble.visible = false; scene.add(bubble);
// 自分のターンの残り時間。形を描いている間はゆっくり減り、描きおわるまで少し待つ
function stepTurn(dt) {
  bubble.visible = !!B.shield; if (B.shield) { bubble.position.copy(heroC()); bubble.scale.setScalar(1.25 + Math.sin(now * 5) * 0.03); }
  if (B.turn !== 'me' || B.tut >= 0 || B.rush > 0 || B.stun > 0) return; const draw = ink.drawing && P.id !== null; B.tt -= dt * (draw ? 0.6 : 1); if (B.tt > 0) return;
  if (stamps.some((s) => s.hit)) return; if (draw && (B.grace -= dt) > 0) return; startFoe();
}
function stepBattle(dt) {
  if (B.over) { bubble.visible = false; ink.cancel(); drawInk(); $('ctr').style.display = 'none'; return; } if (ink.live) { ink.t += dt; drawInk(); } stepStamps(dt); B.t += dt; if (B.on && B.tut < 0) B.clk += dt; B.slowHud = (B.slowHud || 0) + dt;
  if (B.rush > 0) { B.rush -= dt; hudBattle(); if (B.rush <= 0) endRush(); }
  if (B.over) return; stepHero(dt); stepFoe(dt); stepTurn(dt); hudTurn(); if (B.mk?.life && !threat() && (B.mk.life -= dt) <= 0) { B.lastSh = B.brk; newMark(); } if (B.mk) { const m = B.mk; if (m.spin && !threat() && B.stun <= 0) { m.a += m.spin * dt; m.p = nearPart(m.a); } drawMark(); }
}
async function kill() {
  B.over = true; B.on = false; cancelFoe(); hint(''); au.rub(0); const c = foeC(), g = foe.def.glow; B.rush = 0; B.gauge = Math.min(0.5, B.gauge);
  slowmo(0.22, 0.7); flash(0.8); au.sfx.hit(3); shake = 0.5; buzz([60, 40, 120]);
  await wait(0.28); foe.group.visible = false; au.sfx.boom(); shake = 0.75; fx.burst(c, foe.def.body().prims[0].col, 60); fx.spark(c, g, 190, 10, 0.3, 1.3, 5); fx.spark(c, '#fff0c0', 60, 6, 0.2, 1.6, 2); fx.ring(c, g, 6, 0.7, false, cam); fx.ring(V(c.x, 0.07, c.z), '#ffd0a0', 7, 0.8, true);
  clay.mouthOpen = 1; const h = heroHome(), a = heroS.pos.clone(); tween(0.4, (k) => { heroS.pos.lerpVectors(a, h, k); heroS.tilt *= 0.8; heroS.roll *= 0.8; });
  let gain = winExp(foe.def.boss); const bon = bonuses(B.hits, B.clk); await wait(0.45); call('げきは！', '#ffd23c', 1.3); au.sfx.win(); au.setMode('calm'); show('battle', false);
  // けいけんちの玉が飛び散って、吸い込まれる
  const orbs = Array.from({ length: 16 }, (_, i) => { const m = new THREE.Mesh(shotGeo, orbMat); m.scale.setScalar(0.42); scene.add(m); const e = V(c.x + (Math.random() - 0.5) * 4.5, 0.25, c.z + Math.random() * 3); return { m, e, d: 0.55 + i * 0.055 }; });
  const y0 = heroS.yaw; setCam(0.25, 0.18, fit(6.6, 4), h.x, 1.15, h.z - 0.2, 3.2); let got = 0;
  await tween(1.9, (k) => {
    const t = k * 1.9; heroS.yaw = lerp(y0, 6.283 + 0.25, Math.min(1, k * 2.2)); heroS.pos.y = h.y + Math.abs(Math.sin(k * 12.57)) * 0.5 * (k > 0.25 ? 1 : 0);
    orbs.forEach((o, i) => { if (o.x) return; if (t < 0.5) { const q = t / 0.5; o.m.position.lerpVectors(c, o.e, q); o.m.position.y += Math.sin(q * 3.14) * 1.8; } else if (t > o.d) { const q = Math.min(1, (t - o.d) / 0.3); o.m.position.lerpVectors(o.e, heroC(), q * q); if (q >= 1) { o.x = 1; scene.remove(o.m); au.sfx.orb(got++); fx.spark(heroC(), '#9dff6a', 6, 3, 0.13, 0.4, 2); heroS.sqV += 2; } } });
  }, E.lin);
  orbs.forEach((o) => scene.remove(o.m)); G.exp += gain; num(heroC().add(V(0, 1, 0)), `けいけんち +${gain}`, 'exp'); au.sfx.charge(3); await wait(0.6);
  for (const [i, b] of bon.entries()) { // ボーナスを1つずつ見せて、けいけんちが増えていく
    const up = Math.round(gain * b.x + b.a) - gain; gain += up; G.exp += up; call(b.t, b.c, 0.95, b.s); num(heroC().add(V(0, -1, 0)), `けいけんち +${up}`, 'exp'); au.sfx.charge(3); if (b.a) { au.sfx.rare(); flash(0.3, b.c); } fx.spark(heroC(), b.c, 50 + b.a * 0.6, 6, 0.18, 0.9, 3); fx.ring(heroC(), b.c, 3 + i, 0.5, false, cam); heroS.sqV += 5; buzz(30); await wait(0.9);
  }
  await wait(0.2); B.resolve(true);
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
const KEEP = ['stage', 'lv', 'power', 'mat', 'exp', 'parts', 'sh', 'tech', 'birth', 'sp', 'age', 'name', 'id'];
function saveRun() { save.run = Object.fromEntries(KEEP.map((k) => [k, G[k]])); store(); }
// 育て方が6種類だったころのデータ: 系統が変わらないように、合計はそのままで4種類に配り直す
function migrate() {
  const o = G.tech, b = G.birth || {}, sum = (x) => PARTS.reduce((s, k) => s + G.sh[k][x], 0), L = sum(0), W = sum(1), tot = L + W + o.tap + o.zig + o.circ + o.hold; G.parts.body = 0; G.sh.body = [0, 0];
  let q = { long: L + (o.hold || 0), wide: W, circ: o.circ + (o.tap || 0), zig: o.zig }; if (G.sp !== 'egg' && SPECIES[G.sp]) q = { long: 0, wide: 0, circ: 0, zig: 0, ...SPECIES[G.sp].r };
  const n = Object.values(q).reduce((x, y) => x + y, 0) || 1, f = (k) => q[k] / n; G.tech = { zig: tot * f('zig'), circ: tot * f('circ') }; const P4 = PARTS.reduce((s, k) => s + G.parts[k], 0) || 1; for (const k of PARTS) G.sh[k] = [(tot * f('long') * G.parts[k]) / P4, (tot * f('wide') * G.parts[k]) / P4];
  const bt = Object.values(b).reduce((x, y) => x + y, 0); G.birth = { long: bt * f('long'), wide: bt * f('wide'), zig: bt * f('zig'), circ: bt * f('circ') };
}
function loadRun() { Object.assign(G, structuredClone(save.run)); if (G.parts.back === undefined) { // くび・せなかが無かったころのデータ: 翼のある系統は翼を引きつぐ
    G.parts.neck = 0; G.parts.back = ['dragon', 'akuma', 'bird'].includes(G.sp) ? G.parts.arm : 0; G.sh.neck = [0, 0]; G.sh.back = [0, 0]; }
  if (G.parts.body === undefined) migrate();
  clay.reset(); for (const k of GROW) clay.stT[k] = clay.st[k] = style(k); setSpecies(true); clay.ch = clay.chT; clay.dr = clay.drT; clay.box = clay.boxT; clay.setGrow(G.parts, true); for (const m of [clay.mat, clay.lidMat]) lerpSkin(m, MATS[G.mat], 1, look()); }
// ずかんは1匹につき1枚。育つと写真も新しくなる
function record() { const z = { id: G.id, n: G.name, i: G.shot, s: G.stage, l: G.lv, m: G.sp === 'egg' ? 'ふわふわ' : MATS[G.mat].name, t: spName() }, i = save.zukan.findIndex((e) => e.id && e.id === G.id); if (i >= 0) save.zukan.splice(i, 1); save.zukan.unshift(z); save.zukan.length = Math.min(save.zukan.length, 24); }
async function reveal(first) {
  clay.measure(); const sp = SPECIES[G.sp];
  if (first) G.name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const full = first || G.shownAge !== G.age; G.shownAge = G.age; heroS.yawT = null;
  heroS.yaw = Math.atan2(Math.sin(heroS.yaw), Math.cos(heroS.yaw)); const y0 = heroS.yaw;
  setCam(0.2, 0.05, fit(5.4, 3.5), 0, heroS.pos.y, 0, 5); await tween(0.45, (k) => { heroS.yaw = y0 * (1 - k); });
  if (!full) { G.shot = snapshot(); return; } // ふだんは演出を短く
  for (let k = 0; k < 3; k++) { heroS.sqV += 4 + k * 3; shake = 0.08 + k * 0.06; au.sfx.stamp(); fx.spark(heroS.pos, '#ffd890', 14, 4, 0.12, 0.5, 5); await wait(0.2 - k * 0.04); }
  clay.openT = 1; clay.open = 1; clay.mouthOpen = 1; flash(0.9); shake = 0.45; if (G.sp === 'egg') au.sfx.piyo(); else au.sfx.roar(false); au.sfx.rare(); fx.ring(heroS.pos, '#ffe9a8', 5, 0.6, false, cam); fx.spark(heroS.pos, '#ffd23c', 110, 8, 0.2, 1, 4); buzz([30, 30, 100]);
  call(G.name, '#ffd23c', 1.6, G.sp === 'egg' ? 'ひよこ' : `${MATS[G.mat].name}の ${spName()}`); await wait(1.5); clay.mouthOpen = 0.2; G.shot = snapshot();
}

async function run(fresh) {
  if (running) return; running = true; au.sfx.tap(); show('ask', false); B.gauge = 0; let first = !!fresh || !save.run, win;
  if (first) { G.stage = 0; G.id = Date.now(); G.shownAge = -1; } else { loadRun(); G.shownAge = G.age; }
  for (;;) {
    await sculpt(first); await reveal(first); first = false; saveRun(); record(); store(); win = await battle(); if (!win) break;
    G.stage++; if (G.stage > save.best) { save.best = G.stage; store(); } saveRun(); await gotoPedestal();
  }
  // 負けてもモンスターは消えない。少しだけけいけんちをもらって再挑戦
  G.exp += 5; saveRun(); show('battle', false); $('rTitle').textContent = 'おしい！'; $('rImg').src = G.shot; $('rName').textContent = G.name; const left = AGES.find((l) => G.lv < l);
  $('rInfo').textContent = `${G.stage}たい げきは・Lv.${G.lv} ${spName()}` + (left ? `\nつぎの しんかは Lv.${left}` : ''); mode = 'result'; show('result'); running = false;
}
async function gotoPedestal() { const a = heroS.pos.clone(), s = heroS.scale, r = heroS.yaw % 6.283; mode = 'move'; await tween(0.7, (k) => { heroS.pos.lerpVectors(a, V(0, 0.95 - clay.info.bottom, 0), k); heroS.pos.y += Math.sin(k * 3.14) * 1.4; heroS.scale = lerp(s, 1, k); heroS.yaw = r * (1 - k); heroS.tilt *= 0.9; heroS.roll *= 0.9; world.pedestal.position.y = -1.3 * (1 - k); }); }

const tap = (id, f) => $(id).addEventListener('click', () => { au.unlock(); f(); });
tap('play', () => run(false)); tap('again', () => run(false)); tap('fresh', () => { au.sfx.tap(); show('ask'); }); tap('askY', () => run(true)); tap('askN', () => { au.sfx.tap(); show('ask', false); }); tap('toTitle', () => { au.sfx.tap(); goTitle(); }); tap('done', () => { if (S.on && mode === 'sculpt') { au.sfx.tap(); S.resolve(); } });
tap('home', () => { if (!S.on || S.rounding) return; au.sfx.tap(); saveRun(); location.reload(); }); tap('round', respec); tap('view', () => { au.sfx.tap(); setView(!save.min); store(); if (mode === 'sculpt') setCam(...sculptCam(), 3.5); }); tap('goal', () => { au.sfx.tap(); openPick(); }); tap('pickX', () => { au.sfx.tap(); save.goal = ''; store(); show('pick', false); drawGoal(); }); for (const b of $('parts').children) b.addEventListener('click', () => { au.unlock(); if (S.on) { au.sfx.tap(); selectPart(b.dataset.p); } });
tap('snd', () => { const m = $('snd').classList.toggle('off'); au.setMuted(m); });
tap('zukanBtn', () => {
  au.sfx.tap(); $('spl').replaceChildren(...Object.keys(SPECIES).slice(1).map((k) => { const s = document.createElement('span'), h = save.sp.includes(k); s.className = h ? '' : 'no'; const b = document.createElement('b'), m = document.createElement('small'); b.textContent = h ? SPECIES[k].name : '？？？'; const q = Object.entries(SPECIES[k].r).sort((x, y) => y[1] - x[1]).map(([t]) => STYLE[t]); m.textContent = q.length > 1 ? q.join('＋') : q[0] + ' だけ'; s.append(b, m); return s; }));
  $('mats').replaceChildren(...MATS.map((m) => { const s = document.createElement('span'), h = save.mats.includes(m.id); s.textContent = h ? m.name : '？？？'; s.className = h ? '' : 'no'; return s; }));
  const L = save.zukan.map((z) => { const d = document.createElement('div'), g = new Image(), b = document.createElement('b'); g.src = z.i; g.alt = ''; b.textContent = z.n; d.append(g, b, `${z.m}・${z.t}・${z.s}たい`); return d; });
  if (!L.length) { const p = document.createElement('p'); p.textContent = 'つくった モンスターが ここに ならぶよ'; L.push(p); } $('zList').replaceChildren(...L); show('zukan'); show('title', false);
});
tap('wazaBtn', () => { au.sfx.tap(); const lv = save.run ? save.run.lv : 1; $('wl').replaceChildren(...WAZA.map((w) => wazaRow(w, lv)), $('wnt').content.cloneNode(true)); show('waza'); show('title', false); });
tap('wClose', () => { show('waza', false); show('title'); });
tap('reTut', () => { save.tut = 0; store(); show('waza', false); run(false); });
tap('skip', () => { if (B.tut >= 0 && B.on) endTut(); });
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
    if ((S.chk = (S.chk || 0) + dt) > 0.12) { S.chk = 0; clay.measure(); hudSculpt(); setCam(...sculptCam(), 3); } placeOnPedestal();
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
  { const k = 1 - Math.exp(-rdt * 7), L = look(); lerpSkin(clay.mat, MATS[G.mat], k, L); lerpSkin(clay.lidMat, MATS[G.mat], k, L); }
  const ch = mode === 'battle' && B.rush > 0 ? 1 : 0, pu = ch * (0.5 + 0.5 * Math.sin(now * 22)) * 0.35;
  // 手足としっぽ: 攻撃の振りは減衰し、ふだんはゆらゆら動く
  { const L = clay.limb, d = Math.exp(-dt * 11), w = mode === 'battle' ? 1 : mode === 'sculpt' ? 0 : 0.6, tt = now * (mode === 'battle' ? 7 : 3); for (const k in L) L[k] *= d; const r = (k, v) => { L[k] += v * w * (1 - d); }; r('armR', Math.sin(tt) * 0.3 + 0.15); r('armL', -Math.sin(tt) * 0.3 + 0.15); r('legR', -Math.sin(tt) * 0.16); r('legL', Math.sin(tt) * 0.16); r('tail', Math.sin(tt * 0.6) * 0.55); r('head', Math.sin(tt * 0.5) * 0.1); if (mode === 'battle' && B.rush <= 0 && B.last > 0.2) clay.mouthOpen *= 0.9; } clay.mat.userData.u.uFlash.value.setRGB(pu * 0.2, pu * 0.8, pu); if (mode === 'battle' && B.on && B.bonus > 1) { const g = 0.16 + 0.12 * Math.sin(now * 20); clay.mat.userData.u.uFlash.value.setRGB(g, g * 0.7, 0); }; clay.lidMat.userData.u.uFlash.value.copy(clay.mat.userData.u.uFlash.value);
  clay.update(now, true, rdt); feats.update(dt, now, mode === 'title' ? { head: 3, arm: 3, leg: 3, tail: 3, back: save.run ? plv('back') : 3 } : partLv(), B.dg || B.rush > 0 ? 1 : 0); feats.skin.color.set(G.sp === 'akuma' ? '#2a0f3a' : MATS[G.mat].b).multiplyScalar(G.sp === 'akuma' ? 1 : 0.6);
  // 敵
  if (foe) {
    foeS.sqV += (-foeS.sq * 170 - foeS.sqV * 10) * dt; foeS.sq = clamp(foeS.sq + foeS.sqV * dt, -0.35, 0.3); foeS.hit = Math.max(0, foeS.hit - dt * 5); if (mode !== 'battle' || B.st === 'idle') { foeS.lean *= 0.9; for (const k of ['crouch', 'roll', 'turn', 'armS']) foeS[k] *= 0.86; } foeS.kx *= Math.exp(-dt * 7);
    const f = foe, sw = Math.sin(now * 2.2), y = (1 + foeS.sq + sw * 0.018) * (1 - foeS.crouch), x = 1 / Math.sqrt(y); f.group.scale.set(x, y, x); f.group.position.copy(foeS.pos); f.group.position.z -= foeS.hit * 0.12 + foeS.kx; if (foeS.red) f.group.position.x += Math.sin(now * 60) * 0.03;
    f.group.rotation.set(foeS.lean, Math.atan2(hero.position.x - foeS.pos.x, hero.position.z - foeS.pos.z) * 0.8 + foeS.turn, foeS.roll);
    f.arms.forEach((a, i) => { const sg = i ? -1 : 1; const as = (mode === 'battle' ? foeS.armS : 0); a.rotation.set(-(foeS.arms + as * 1.5) * 1.5 + Math.sin(now * 2.2 + i) * 0.1, 0, sg * (foeS.arms * 0.35 + as * 0.5 + Math.sin(now * 2.2 + i * 2) * 0.07)); }); f.wings.forEach((a, i) => { a.rotation.y = (i ? -1 : 1) * (Math.sin(now * 3) * 0.3 + foeS.arms * 0.3); a.rotation.z = (i ? -1 : 1) * Math.sin(now * 3) * 0.15; });
    const w = foeS.hit * 0.55, rd = foeS.red * (0.16 + 0.14 * Math.sin(now * 24)); f.mat.userData.u.uFlash.value.setRGB(w + rd, w * 0.9 + rd * 0.1, w * 0.8); const bl = (now + 1) % 4.3 < 0.13 ? 0 : 0.8; f.eyes.forEach((e) => e.userData.lid(bl, e.userData.side));
  }
  if (Egg.on) { if ((Egg.hud = (Egg.hud || 0) + rdt) > 0.12) { Egg.hud = 0; hudSculpt(); } Egg.wob *= Math.exp(-rdt * 4); const w = Math.sin(now * 24) * (0.03 + Egg.wob * 0.12) + Math.sin(now * 2) * 0.02; egg.position.set(0, 2.05, 0); egg.rotation.set(0, now * 0.2, w); egg.position.x = -w * 1.1; }
  // 空気中の火の粉
  if (Math.random() < 0.25) fx.spark(V((Math.random() - 0.5) * 12, 0.3, (Math.random() - 0.5) * 10 - 1), '#ff8a3a', 1, 0.5, 0.06, 4, -0.25, 1);
  fx.update(dt); stepBeam(dt);
  // 鍛えた わざ のオーラ

  if (mode !== 'title' && G.tech.circ >= 6) { const a = now * 5, c = heroC(); if (Math.random() < 0.5) fx.spark(V(c.x + Math.cos(a) * 1.15, heroS.pos.y + 0.1 + clay.info.bottom * 0.2, c.z + Math.sin(a) * 1.15), TECH.circ.color, 1, 0.2, 0.15, 0.5, 0); }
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
if (DEV) window.G = { speedMul, bonuses, useSlot, WAZA, can, setView, stats, ink, shape, PATHS, FOES, agile, dodge, impact, GROW, openPick, limbAxis, clock: () => now, Egg, crackEgg, styles, setSpecies, look, tech: (t) => tech(t), newMark: (k) => { newMark(); if (k) { B.mk = { k, p: null, a: 0, n: 0, need: 2, spin: 0 }; drawMark(true); } }, screenOf: (p) => { const i = clay.nearest(...PART[p].at), q = clay.anchor(i, V(0, 0, 0)); clay.mesh.updateWorldMatrix(true, false); return toScreen(q.applyMatrix4(clay.mesh.matrixWorld)); }, G, B, S, feats, selectPart, PARTS, clay, heroS, foeS, P, spawnFoe, tick, draw, setCam, MATS, get foe() { return foe; }, get mode() { return mode; }, renderer, save, levelUp };
if (!DEV) requestAnimationFrame((t) => { last = t; loop(t + 1); });
addEventListener('resize', () => { if (mode === 'battle') setCam(...battleCam(), 3); else if (mode === 'sculpt') setCam(...sculptCam(), 3.5); else if (mode === 'title') setCam(...titleCam(), 2); });
