import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { TYPES, STAGES } from './things.js';
import { World, UP, upCost, bossHp, coinBase, needFor, MAXLV, HALF } from './world.js';
import { mat, geo, groundTex, makeGround, makeHole, makeSky, makeBoss, thumbs, hole, time, rain } from './view.js';
import { Fx } from './fx.js';
import * as au from './audio.js';

const $ = (id) => document.getElementById(id), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const DEV = new URLSearchParams(location.search).has('dev'), KEY = 'blackhole-kun';
let save = { coin: 0, max: 0, s: 0, up: {}, zu: {}, muted: false, seen: 0, low: {} }; try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {} const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
const show = (id, on = true) => $(id).classList.toggle('hide', !on), buzz = (p) => { try { navigator.vibrate?.(p); } catch {} }, lvOf = (k) => save.up[k] || 0;
const KINDS = Object.keys(TYPES).filter((k) => k !== 'clock' && k !== 'fever');

// ---------- 描画 ----------
const canvas = $('c'); let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { show('title', false); show('nogl'); throw e; }
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.8; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, 1, 0.3, 900), fx = new Fx(scene, cam); let quality = 2;
{ const p = new THREE.PMREMGenerator(renderer); scene.environment = p.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.42; p.dispose(); }
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })), bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.16, 0.4, 1.15); composer.addPass(new RenderPass(scene, cam)); composer.addPass(bloom); composer.addPass(new OutputPass());
function resize() { const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio || 1, [1, 1.4, 2][quality]); renderer.setPixelRatio(pr); renderer.setSize(w, h, false); composer.setPixelRatio(pr); composer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); fx.mat.uniforms.h.value = h * pr; } addEventListener('resize', resize);
const sun = new THREE.DirectionalLight('#fff4de', 2.7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.06; const hemi = new THREE.HemisphereLight('#dff1ff', '#8a9a70', 0.75); scene.add(sun, sun.target, hemi);
const ground = makeGround(), pit = makeHole(); scene.add(ground, pit); let sky = null, things = new THREE.Group(), all = [], W = null; scene.add(things);

// ---------- 状態 ----------
const G = { mode: 'title', dir: [0, 0], t: 0 }, H = { x: 0, z: 0, r: 1, pop: 0 }, B = { g: null, hp: 1, max: 1, shake: 0 }, shots = [];
let tgt = null, slow = 1, slowT = 0, shake = 0, flashA = 0, manual = DEV, running = false;
const clock = { now: 0, waits: [] }, wait = (s) => new Promise((r) => clock.waits.push({ t: clock.now + s, r }));
let callT = 0, callD = 1; function call(t, col = '#fff', d = 1.1, sub = '') { const e = $('call'); e.children[0].textContent = t; e.children[0].style.color = col; e.children[0].style.fontSize = t.length > 7 ? `min(${88 / t.length}vw, ${Math.round(700 / t.length)}px)` : ''; e.children[1].textContent = sub; callT = callD = d; }
const nums = []; function num(p, t, col = '#fff', big = 0) { const e = document.createElement('div'); e.className = 'n'; e.textContent = t; e.style.color = col; e.style.fontSize = 20 + big + 'px'; $('nums').append(e); nums.push({ e, p: V(p.x, p.y, p.z), t: 0 }); if (nums.length > 16) nums.shift().e.remove(); }
const hint = (t) => { $('hint').textContent = t; };

// ---------- ステージ ----------
const O = new THREE.Object3D();
function place(i) { if (i.gone) O.scale.setScalar(0); else { O.position.set(i.x, i.y + (i.item ? 0.25 + Math.sin(G.t * 4 + i.x) * 0.15 : 0), i.z); O.rotation.set(i.tx + (i.wob ? Math.sin(G.t * 38 + i.x) * 0.05 * i.wob : 0), i.item ? G.t * 2 : i.yaw, i.tz + (i.wob ? Math.cos(G.t * 33 + i.z) * 0.05 * i.wob : 0), 'XZY'); O.scale.setScalar(i.item ? 1.3 : 1); } O.updateMatrix(); i.mesh.setMatrixAt(i.ix, O.matrix); i.mesh.instanceMatrix.needsUpdate = true; }
function load(s) {
  for (const m of things.children) m.dispose(); things.clear(); things.visible = true; clearBoss(); W = new World(s, save.up); all = W.items.slice(); const D = W.def, by = {}; for (const i of all) (by[i.id] ||= []).push(i);
  for (const id in by) { const m = new THREE.InstancedMesh(geo(id), mat, by[id].length); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; things.add(m); by[id].forEach((i, k) => { i.mesh = m; i.ix = k; place(i); }); }
  ground.material.map?.dispose(); ground.material.map = groundTex(D); ground.material.needsUpdate = true; if (sky) { scene.remove(sky); sky.material.dispose(); } sky = makeSky(...D.sky); scene.add(sky); scene.fog = new THREE.Fog(D.sky[1], 60, 260); hemi.color.set(D.sky[1]); hemi.groundColor.set(D.ground); sun.intensity = D.id === 'space' ? 2.2 : 2.7;
  H.x = W.x; H.z = W.z; H.r = W.R; tgt = null; au.music(D.id);
}
const fitName = (a, b) => { const o = new Set(); for (const i of W.items) if (!i.item && !i.st && i.r * 0.92 > a && i.r * 0.92 <= b) o.add(i.id); return [...o].sort((p, q) => TYPES[q][1] - TYPES[p][1])[0]; };
function onEv(e, i, g) {
  if (G.mode !== 'play') return;
  if (e === 'eat') {
    const r = i.r, big = r > W.r * 0.5; au.sfx.eat(r, W.combo); H.pop = Math.min(0.22, H.pop + 0.03 + r / W.r * 0.07); if (!save.zu[i.id]) { G.fresh.push(i.id); num(V(W.x, W.r * 1.4, W.z), 'はつ！ ' + TYPES[i.id][0], '#8ff0ff', 4); } save.zu[i.id] = (save.zu[i.id] || 0) + 1; G.pend += g; G.pendT = 0.22;
    if (big) { shake = Math.max(shake, Math.min(0.5, 0.05 + r * 0.05)); fx.spark(V(i.x, 0.3, i.z), W.fever > 0 ? '#ffd23c' : '#b58cff', 14 + r * 5, 3 + W.r * 1.6, 0.2 + W.r * 0.1, 0.6, 9); fx.ring(V(W.x, 0.06, W.z), W.fever > 0 ? '#ffd23c' : '#9a6bff', W.R * 1.7, 0.4); buzz(12 + r * 5); }
    const c = W.combo; if (c === 15 || c === 30 || c === 50 || c === 80 || (c > 80 && c % 50 === 0)) { const q = c >= 80 ? ['かみ！！', '#ff6fd0'] : c >= 50 ? ['やばい！！', '#ff5a3c'] : c >= 30 ? ['すごい！', '#ffd23c'] : ['いいね！', '#7dff8a']; call(q[0], q[1], 0.8, `${c} れんぞく`); au.sfx.ring(c / 15); flashA = Math.max(flashA, 0.18); }
  } else if (e === 'level') { const n = fitName(i.from, i.to); call('でっかくなった！', '#8ff0ff', 0.9, n ? `${TYPES[n][0]}が のめる！` : ''); au.sfx.level(W.lv); H.pop = 0.35; fx.ring(V(W.x, 0.08, W.z), '#8ff0ff', W.r * 3.4, 0.6); fx.spark(V(W.x, 0.5, W.z), '#8ff0ff', 40, 4 + W.r * 2, 0.25 + W.r * 0.1, 0.8, 5); flashA = Math.max(flashA, 0.14); buzz(40);
  } else if (e === 'fever') { call('フィーバー！！', '#ffd23c', 1.3, 'ぜんぶ すいこめ！'); au.sfx.fever(); flashA = 0.5; shake = 0.5; slow = 0.35; slowT = 0.35; fx.ring(V(W.x, 0.1, W.z), '#ffd23c', W.R * 6, 0.8); fx.confetti(V(W.x, 1, W.z), 60, 7 + W.r * 2); buzz([30, 30, 90]); $('hud').classList.add('fv');
  } else if (e === 'feverEnd') $('hud').classList.remove('fv');
  else if (e === 'clock') { num(V(W.x, W.r * 1.5, W.z), 'じかん +5びょう！', '#2ce08a', 10); au.sfx.coin(6); fx.spark(V(i.x, 1, i.z), '#2ce08a', 40, 6, 0.4, 0.8, 4); }
  else if (e === 'big' && G.t - (G.noT || 0) > 1.4) { G.noT = G.t; num(V(i.x, W.r + 1, i.z), 'まだ おおきい！', '#ffb0a0', 2); au.sfx.no(); }
}

// ---------- あそぶ ----------
async function play() {
  if (running) return; running = true; au.unlock(); au.sfx.tap(); show('title', false); load(save.s); G.fresh = []; G.pend = 0; G.pendT = 0; G.dir = [0, 0]; rain.value = 0; $('hud').classList.remove('fv'); show('hud'); show('bossHud', false); G.last = 99; G.mode = 'ready'; hud(); hint('ゆびで なぞって うごかそう'); camSnap();
  call('よーい', '#fff', 0.8); await wait(0.8); call('スタート！', '#ffd23c', 0.8); au.sfx.level(4); G.mode = 'play'; G.pt = 0; await new Promise((r) => (G.done = r)); const all100 = !W.items.some((i) => !i.item && !i.st); G.mode = 'over'; stick(false); hint(''); $('hud').classList.remove('fv');
  if (all100) { call('ぜんぶ のみこんだ！！', '#ffd23c', 1.7, 'パーフェクト！ パワー 1.5ばい'); W.pow *= 1.5; au.sfx.win(); fx.confetti(V(H.x, 2, H.z), 200, 12 + H.r * 2); flashA = 0.6; } else { call('そこまで！', '#fff', 1.3, `${W.n}こ のみこんだ！`); au.sfx.fever(); } await wait(1.7); await boss(all100);
}
function clearBoss() { if (B.g) { scene.remove(B.g); B.g = null; } for (const q of shots) scene.remove(q.m); shots.length = 0; }
async function boss(perfect) {
  const D = W.def; show('hud', false); things.visible = false; G.mode = 'boss'; Object.assign(H, { x: 0, z: 13, r: 3.2 }); W.fever = 0; B.g = makeBoss(D.bc, W.s % 4); B.g.position.set(0, 40, -15); scene.add(B.g); B.max = B.hp = bossHp(W.s); B.dead = false; B.hit = 0; B.taps = 0; B.fire = false; camSnap(); au.music('boss'); $('bName').textContent = D.boss; $('bPow').textContent = Math.round(W.pow).toLocaleString(); hudBoss(); show('bossHud');
  B.fall = true; await wait(0.75); shake = 1.2; au.sfx.boom(); fx.ring(V(0, 0.1, -15), '#fff', 16, 0.7); fx.spark(V(0, 0.5, -15), '#ffe0a0', 80, 14, 0.9, 1, 12); await wait(0.5); au.sfx.roar(); B.roar = 1; shake = 0.7; call(D.boss, '#ff7a5a', 1.3, 'あらわれた！'); await wait(1.5);
  call('はきだせ！！', '#ffd23c', 1, 'がめんを れんだ！'); hint('れんだすると パワーアップ！'); B.fire = true;
  // のみこんだものを、小さい順に全部ぶつける
  const src = W.ate.slice().sort((a, b) => TYPES[a][1] - TYPES[b][1]), n = Math.min(72, src.length), list = []; for (let i = 0; i < n; i++) list.push(src[Math.floor(((i + 0.5) / n) ** 0.55 * src.length)] || src[src.length - 1]); const ws = list.map((_, i) => 0.5 + (i / Math.max(1, n)) ** 2 * 3), sum = ws.reduce((a, b) => a + b, 0) || 1;
  for (let i = 0; i < n; i++) { spit(list[i], (W.pow * ws[i]) / sum, i, i === n - 1); if (B.dead) break; await wait(Math.max(0.035, 0.13 - i * 0.0016 - B.taps * 0.001)); } while (shots.length) await wait(0.1); B.fire = false; hint(''); await wait(0.25);
  const win = B.hp <= 0, ratio = clamp(1 - B.hp / B.max, 0, 1); if (win && !B.dead) die(); if (win) await wait(1.9); else { au.sfx.roar(); B.roar = 1; call(ratio > 0.85 ? 'おしい！！' : 'ざんねん！', '#8ff0ff', 1.6, `のこり ${Math.max(1, Math.round((1 - ratio) * 100))}パーセント`); au.sfx.lose(); await wait(1.7); }
  const first = win && W.s >= save.max, c = Math.round(coinBase(W.s) * Math.min(1.5, 0.35 + ratio * 0.65 + (B.over || 0))) + (win ? Math.round(coinBase(W.s) * 0.3) : 0) + G.fresh.length * 5 + (perfect ? 30 : 0); save.coin += c; if (win) { save.max = Math.max(save.max, W.s + 1); if (first) save.s = W.s + 1; } store(); result(win, c, perfect, ratio);
}
function spit(id, dmg, i, last) { const m = new THREE.Mesh(geo(id), mat), r = TYPES[id][1], sc = clamp(0.55 + r * 0.42, 0.7, 3.2) / r; m.castShadow = true; m.scale.setScalar(sc * 0.9); m.rotation.set(Math.random() * 6, Math.random() * 6, 0); scene.add(m); shots.push({ m, t: 0, d: 0.5 - Math.min(0.14, B.taps * 0.003), a: V(H.x + (Math.random() - 0.5) * 2, -1, H.z), b: V((Math.random() - 0.5) * 5, 3 + Math.random() * 5.5, -12), h: 4 + Math.random() * 5, dmg, last, big: r }); au.sfx.spit(i); H.pop = 0.16; if (i % 3 === 0) fx.spark(V(H.x, 0.5, H.z), '#b58cff', 8, 9, 0.5, 0.4, 2); }
function land(q) { const k = 1 + 0.3 * Math.min(1, B.taps / 32), d = Math.max(1, Math.round(q.dmg * k)); B.hp -= d; B.hit++; B.shake = Math.min(1, B.shake + 0.3); num(q.b, d.toLocaleString(), q.last ? '#ffd23c' : B.hit % 2 ? '#fff' : '#ffe9a0', q.last ? 34 : Math.min(26, 4 + B.hit * 0.28)); au.sfx.punch(q.big); fx.spark(q.b, '#ffd28a', 9, 8, 0.6, 0.4, 8); if (q.last) { shake = 1; fx.ring(q.b, '#fff', 12, 0.5, false); au.sfx.boom(); flashA = 0.35; } else shake = Math.max(shake, 0.16); hudBoss(); if (B.hp <= 0 && !B.dead) die(); }
function die() { B.dead = true; B.over = 0.15; slow = 0.25; slowT = 0.8; flashA = 0.8; shake = 1.3; au.sfx.boom(); au.sfx.win(); call('たおした！！', '#ffd23c', 1.7); const p = V(0, 6, -15); for (const c of ['#ffd23c', '#ff6a3c', '#ffffff']) fx.spark(p, c, 130, 17, 1, 1.4, 10); fx.ring(p, '#fff', 22, 0.8, false); fx.ring(V(0, 0.1, -15), '#ffd23c', 26, 0.9); fx.confetti(V(0, 7, -9), 220, 18); buzz([60, 40, 160]); }
function result(win, c, perfect, ratio) {
  G.mode = 'result'; show('bossHud', false); $('rT').textContent = win ? 'クリア！' : 'おしい！'; $('rT').style.color = win ? '#ffd23c' : '#8ff0ff'; const o = [`${W.n}こ のみこんだ${perfect ? '（パーフェクト！）' : `（${Math.floor((W.n / W.total) * 100)}パーセント）`}`, `さいこう ${W.best} れんぞく`, win ? 'つぎの ステージへ すすもう' : `かいじゅうの のこり ${Math.max(1, Math.round((1 - ratio) * 100))}パーセント。つよくして もういちど！`]; $('rI').replaceChildren(...o.map((t) => { const p = document.createElement('p'); p.textContent = t; return p; }));
  $('rN').replaceChildren(...G.fresh.slice(0, 12).map((id) => { const g = new Image(); g.src = pics()[id] || ''; g.alt = TYPES[id][0]; return g; })); $('rNt').textContent = G.fresh.length ? `はじめて のみこんだ：${G.fresh.length}しゅるい` : ''; $('rC').textContent = '+0'; show('result'); G.count = { n: c, t: 0, k: -1 }; running = false;
}

// ---------- タイトル・強化・ずかん ----------
let pic = null; const pics = () => (pic ||= thumbs());
const ICON = { size: '<circle cx="12" cy="12" r="4"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M10 3l2-2 2 2M10 21l2 2 2-2M3 10l-2 2 2 2M21 10l2 2-2 2"/>', speed: '<path d="M13 2L5 13h6l-2 9 9-12h-6z"/>', pull: '<path d="M5 3v9a7 7 0 0 0 14 0V3h-5v9a2 2 0 0 1-4 0V3zM5 7h5M14 7h5"/>', time: '<circle cx="12" cy="13" r="8.500"/><path d="M12 8v5l3.500 2M9 1.500h6"/>', power: '<path d="M12 1l3 7 7 .6-5.400 4.600 1.700 7.300L12 16.500 5.700 20.500l1.700-7.300L2 8.600 9 8z"/>' };
function title() { G.mode = 'title'; running = false; show('result', false); show('hud', false); show('bossHud', false); show('zukan', false); show('title'); load(save.s); drawTitle(); hint(''); camSnap(); }
function drawTitle() {
  const D = STAGES[save.s % 4]; $('sN').textContent = `ステージ ${save.s + 1}`; $('sT').textContent = D.name + (save.s > 3 ? ' ★'.repeat(Math.min(3, Math.floor(save.s / 4))) : ''); $('sB').textContent = (save.s < save.max ? 'たおした！ ' : '') + D.boss; $('sL').disabled = save.s <= 0; $('sR').disabled = save.s >= save.max; $('coin').textContent = save.coin.toLocaleString();
  $('ups').replaceChildren(...Object.keys(UP).map((k) => { const b = document.createElement('button'), c = upCost(lvOf(k)), ok = save.coin >= c; b.className = ok ? 'ok' : ''; b.innerHTML = `<svg viewBox="0 0 24 24">${ICON[k]}</svg><b></b><small></small><em></em>`; const [n, l, p] = b.querySelectorAll('b,small,em'); n.textContent = UP[k]; l.textContent = `Lv.${lvOf(k)}`; p.textContent = c.toLocaleString(); b.onclick = () => { au.unlock(); if (save.coin < c) { au.sfx.no(); b.classList.remove('ng'); b.offsetWidth; b.classList.add('ng'); return; } save.coin -= c; save.up[k] = lvOf(k) + 1; store(); au.sfx.buy(); buzz(25); drawTitle(); if (k === 'size') { load(save.s); } H.pop = 0.35; fx.ring(V(H.x, 0.1, H.z), '#ffd23c', H.r * 5, 0.6); fx.spark(V(H.x, 1, H.z), '#ffd23c', 50, 6, 0.4, 0.8, 5); }; return b; })); $('zN').textContent = `${KINDS.filter((k) => save.zu[k]).length}/${KINDS.length}`;
}
const pick = (d) => { const n = clamp(save.s + d, 0, save.max); if (n === save.s) return; au.unlock(); au.sfx.tap(); save.s = n; store(); load(n); drawTitle(); camSnap(); };
function zukan() { const P = pics(); $('zL').replaceChildren(...KINDS.slice().sort((a, b) => TYPES[a][1] - TYPES[b][1]).map((k) => { const d = document.createElement('div'), n = save.zu[k], g = new Image(), t = document.createElement('b'), c = document.createElement('small'); g.src = P[k] || ''; g.alt = ''; d.className = n ? '' : 'un'; t.textContent = n ? TYPES[k][0] : '？'; c.textContent = n ? `${n}こ` : ''; d.append(g, t, c); return d; })); show('title', false); show('zukan'); }
const tap = (id, f) => $(id).addEventListener('click', f); tap('play', play); tap('sL', () => pick(-1)); tap('sR', () => pick(1)); tap('zB', () => { au.unlock(); au.sfx.tap(); zukan(); }); tap('zX', () => { au.sfx.tap(); show('zukan', false); show('title'); }); tap('ok', () => { au.sfx.tap(); title(); });
const mute = () => { au.setMuted(save.muted); $('snd').classList.toggle('off', save.muted); }; tap('snd', () => { save.muted = !save.muted; store(); au.unlock(); mute(); }); mute();

// ---------- 操作: 画面のどこでも、なぞった向きへ動く ----------
const P = { id: null, x: 0, y: 0 }, keys = {}; const RAD = 62;
function stick(on, x = 0, y = 0) { const e = $('stick'); e.style.opacity = on ? 1 : 0; if (on) { e.style.transform = `translate(${P.x}px,${P.y}px)`; e.firstElementChild.style.transform = `translate(${x}px,${y}px)`; } }
canvas.addEventListener('pointerdown', (e) => { au.unlock(); if (G.mode === 'boss') { if (B.fire) { B.taps++; H.pop = 0.3; shake = Math.max(shake, 0.12); au.sfx.tick2(); buzz(10); fx.ring(V(H.x, 0.1, H.z), '#ffd23c', 7, 0.3); hudBoss(); } return; } if (P.id !== null) return; P.id = e.pointerId; P.x = e.clientX; P.y = e.clientY; try { canvas.setPointerCapture(e.pointerId); } catch {} if (G.mode === 'play' || G.mode === 'ready') stick(true); });
canvas.addEventListener('pointermove', (e) => { if (e.pointerId !== P.id) return; let x = e.clientX - P.x, y = e.clientY - P.y; const d = Math.hypot(x, y); if (d > RAD) { P.x += x * (1 - RAD / d); P.y += y * (1 - RAD / d); x *= RAD / d; y *= RAD / d; } const k = Math.min(1, d / (RAD * 0.55)) / (Math.hypot(x, y) || 1); G.dir = d < 6 ? [0, 0] : [x * k, y * k]; if (G.mode === 'play' || G.mode === 'ready') { stick(true, x, y); if (d > 30 && $('hint').textContent.startsWith('ゆび')) hint('ちいさい ものから のみこもう！'); } });
const up = (e) => { if (e.pointerId === P.id) { P.id = null; G.dir = [0, 0]; stick(false); } }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); addEventListener('keydown', (e) => { keys[e.key] = 1; if (e.key === ' ' && G.mode === 'boss' && B.fire) { B.taps++; hudBoss(); } }); addEventListener('keyup', (e) => { keys[e.key] = 0; }); addEventListener('contextmenu', (e) => e.preventDefault()); document.addEventListener('visibilitychange', () => { au.pause(document.hidden); P.id = null; G.dir = [0, 0]; });
for (const t of ['gesturestart', 'dblclick']) document.addEventListener(t, (e) => e.preventDefault(), { passive: false });

// ---------- 表示 ----------
let nextId = ''; function hud() {
  const t = Math.max(0, W.time), s = Math.ceil(t); $('time').textContent = s; $('time').classList.toggle('low', s <= 10); if (s <= 10 && s < G.last && G.mode === 'play') { au.sfx.tick2(); } G.last = s; const a = needFor(W.lv), b = needFor(W.lv + 1); $('xp').style.transform = `scaleX(${W.lv >= MAXLV ? 1 : clamp((W.xp - a) / (b - a), 0, 1)})`; $('lv').textContent = `おおきさ ${W.lv + 1}`; $('fever').style.transform = `scaleX(${W.fever > 0 ? W.fever / 6 : W.gauge})`; $('pow').textContent = Math.round(W.pow).toLocaleString(); $('cnt').textContent = `${Math.floor((W.n / W.total) * 100)}パーセント`; $('cmb').textContent = W.combo > 4 ? `${W.combo} れんぞく` : '';
  const n = W.next(), id = n ? n.id : ''; if (id !== nextId) { nextId = id; $('next').style.display = id ? '' : 'none'; if (id) { $('nxI').src = pics()[id] || ''; $('nxT').textContent = TYPES[id][0]; } }
}
function hudBoss() { $('bHp').style.transform = `scaleX(${clamp(B.hp / B.max, 0, 1)})`; $('bN').textContent = Math.max(0, Math.ceil(B.hp)).toLocaleString(); $('bMul').textContent = B.taps ? `れんだ ${(1 + 0.3 * Math.min(1, B.taps / 32)).toFixed(2)}ばい` : ''; }

// ---------- カメラ・毎フレーム ----------
const K = { p: V(0, 20, 20), l: V() }; function camGoal() {
  const tall = cam.aspect < 1 ? 1.32 : 1; if (G.mode === 'boss' || G.mode === 'result') { const d = cam.aspect < 1 ? 1.25 : 1; return [V(0, 9.5 * d, 14 + 24 * d), V(0, 4.2, -7)]; }
  if (G.mode === 'title') { const a = G.t * 0.06; return [V(H.x + Math.sin(a) * 20, 19 * tall, H.z + Math.cos(a) * 25 * tall), V(H.x, cam.aspect < 1 ? -3.5 : -1, H.z)]; }
  const d = (13 + H.r * 5.6) * tall; return [V(H.x, d * 0.84, H.z + d * 0.56), V(H.x, 0, H.z - H.r * 0.15)];
}
function camSnap() { const [p, l] = camGoal(); K.p.copy(p); K.l.copy(l); }
function demo(dt) { if (!tgt || tgt.st || tgt.gone) { let b = 1e9; for (const i of W.items) { if (i.st || i.item || i.r * 0.92 > W.R) continue; const d = Math.hypot(i.x - W.x, i.z - W.z) - i.r * 4; if (d < b) { b = d; tgt = i; } } } const x = tgt ? tgt.x - W.x : 0, z = tgt ? tgt.z - W.z : 0, d = Math.hypot(x, z) || 1; W.step(dt, (x / d) * 0.5, (z / d) * 0.5); if (W.r > 4) load(save.s); }
function tick(rdt) {
  if (slowT > 0) { slowT -= rdt; if (slowT <= 0) slow = 1; } const dt = rdt * slow; G.t += dt; time.value = G.t; clock.now += rdt; for (let i = clock.waits.length; i--; ) if (clock.waits[i].t <= clock.now) clock.waits.splice(i, 1)[0].r();
  if (G.mode === 'play') { const kx = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0), kz = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0), k = Math.hypot(kx, kz) || 1, d = kx || kz ? [kx / k, kz / k] : G.dir; W.step(dt, d[0], d[1], onEv); if (G.pend && (G.pendT -= rdt) <= 0) { num(V(W.x + W.r * 0.7, W.r + 0.6, W.z), `+${Math.round(G.pend)}`, W.fever > 0 ? '#ffd23c' : '#fff', Math.min(30, Math.sqrt(G.pend) * 1.3)); G.pend = 0; } if (G.pt < 7 && (G.pt += rdt) >= 7) hint(''); hud(); if (W.time <= 0 || !W.items.some((i) => !i.item && !i.st)) { if (G.done) { const f = G.done; G.done = null; G.mode = 'end'; f(); } } }
  else if (G.mode === 'title') demo(dt); else if (G.mode === 'over' || G.mode === 'end' || G.mode === 'ready') { const t = W.time; W.step(dt, 0, 0); W.time = t; }
  if (G.mode !== 'boss' && G.mode !== 'result') { H.x = W.x; H.z = W.z; H.r += (W.R - H.r) * (1 - Math.exp(-rdt * 9)); for (const i of all) if (i.st === 2 || i.wob || i.mv || i.item || i.was) { if (i.gone && i.off) continue; place(i); i.was = i.wob > 0; if (i.gone) i.off = true; } }
  H.pop *= Math.exp(-rdt * 9); const R = H.r * (1 + H.pop); hole.value.set(H.x, H.z, R); pit.position.set(H.x, 0, H.z); pit.scale.setScalar(R); const fv = W.fever > 0 || B.fire ? 1 : 0; rain.value += (fv - rain.value) * (1 - Math.exp(-rdt * 8));
  { const s = W.speed || 1, ex = clamp(W.vx / s, -1, 1), ez = clamp(W.vz / s, -1, 1), bl = (G.t % 3.4) < 0.12 ? 0.1 : 1; pit.eyes.children.forEach((e) => { e.scale.y += (bl - e.scale.y) * 0.5; }); for (const p of pit.pup) p.position.set(ex * 0.1, 0.03 - ez * 0.07, 0.165); pit.eyes.position.y = Math.abs(Math.sin(G.t * 7)) * 0.05 * (Math.abs(ex) + Math.abs(ez)); }
  // 怪獣
  if (B.g) { const g = B.g; if (B.fall) { g.position.y = Math.max(0, g.position.y - rdt * (30 + (40 - g.position.y) * 2.2)); if (g.position.y <= 0) { B.fall = false; B.sq = 0.45; } } B.sq = (B.sq || 0) * Math.exp(-rdt * 6); B.shake *= Math.exp(-rdt * 7); B.roar = Math.max(0, (B.roar || 0) - rdt); const sh = B.shake, br = Math.sin(G.t * 2.6) * 0.025, y = 1 - B.sq - sh * 0.1 + br; if (B.dead) { B.dt = (B.dt || 0) + dt; g.scale.setScalar(Math.max(0, 1 - B.dt * 1.5)); g.rotation.y += dt * 14; g.position.y += dt * 8; } else { B.dt = 0; g.scale.set(1 + B.sq * 0.5 + sh * 0.07, y, 1 + B.sq * 0.5); g.rotation.set(-sh * 0.14, Math.sin(G.t * 1.3) * 0.12 + Math.sin(G.t * 60) * sh * 0.06, Math.sin(G.t * 50) * sh * 0.04); } const up = B.roar > 0 ? 2 : 0.55 + Math.sin(G.t * 3) * 0.15; g.L.rotation.z += (-up - g.L.rotation.z) * 0.2; g.R.rotation.z += (up - g.R.rotation.z) * 0.2; for (const m of [g.body, g.L, g.R]) { m.material.emissive.set('#ff5030'); m.material.emissiveIntensity = Math.min(0.55, sh * 0.5); } }
  for (let i = shots.length; i--; ) { const q = shots[i]; q.t += dt / q.d; if (q.t >= 1) { scene.remove(q.m); shots.splice(i, 1); land(q); continue; } q.m.position.lerpVectors(q.a, q.b, q.t); q.m.position.y += Math.sin(q.t * Math.PI) * q.h; q.m.rotation.x += dt * 9; q.m.rotation.y += dt * 7; }
  if (G.count) { const c = G.count; c.t += rdt; const k = Math.min(1, c.t / 1.1), n = Math.round(c.n * k); if (Math.floor(k * 14) !== c.k) { c.k = Math.floor(k * 14); au.sfx.coin(c.k); } $('rC').textContent = '+' + n.toLocaleString(); if (k >= 1) G.count = null; }
  const [p, l] = camGoal(), q = 1 - Math.exp(-rdt * (G.mode === 'play' ? 6 : 4)); K.p.lerp(p, q); K.l.lerp(l, q); cam.position.copy(K.p); shake = Math.max(0, shake - rdt * 2.4); const sk = shake * (0.25 + H.r * 0.09); cam.position.x += (Math.random() - 0.5) * sk; cam.position.y += (Math.random() - 0.5) * sk; cam.lookAt(K.l); const D = cam.position.distanceTo(K.l); scene.fog.near = D * 2 + 20; scene.fog.far = D * 4 + 190; if (sky) sky.position.copy(cam.position);
  const ext = D * (cam.aspect < 1 ? 0.62 : 0.78) + 4, sc = sun.shadow.camera; if (Math.abs(sc.right - ext) > ext * 0.06) { Object.assign(sc, { left: -ext, right: ext, top: ext, bottom: -ext, near: 1, far: 260 }); sc.updateProjectionMatrix(); } const st = (ext * 2) / 1024; sun.target.position.set(Math.round(K.l.x / st) * st, 0, Math.round(K.l.z / st) * st); sun.position.copy(sun.target.position).add(V(-42, 78, 36));
  fx.update(dt); if (callT > 0) { callT -= rdt; const k = 1 - Math.max(0, callT) / callD, i = Math.min(1, k * callD * 9), e = $('call'); e.style.opacity = Math.min(1, callT * 6); e.style.transform = `scale(${1 + (1 - i) ** 2 * 1.2}) rotate(-3deg)`; } else $('call').style.opacity = 0;
  const v = V(); for (let i = nums.length; i--; ) { const n = nums[i]; n.t += rdt; if (n.t > 0.85) { n.e.remove(); nums.splice(i, 1); continue; } v.copy(n.p).project(cam); n.e.style.opacity = Math.min(1, (0.85 - n.t) * 4); n.e.style.transform = `translate(${(v.x * 0.5 + 0.5) * innerWidth}px, ${(-v.y * 0.5 + 0.5) * innerHeight - n.t * 70}px) translate(-50%,-50%) scale(${1 + Math.max(0, 0.14 - n.t) * 5})`; }
  flashA = Math.max(0, flashA - rdt * 2); $('flash').style.opacity = flashA; $('speed').style.opacity = rain.value * (G.mode === 'play' ? 0.5 : 0); au.tick();
}
function draw() { if (quality > 0) composer.render(); else renderer.render(scene, cam); }
resize(); title();
let lastT = 0, slowN = 0, frames = 0; function loop(t) { requestAnimationFrame(loop); const raw = t - lastT, d = Math.min(0.05, raw / 1000 || 0.016); lastT = t; if (manual) return; tick(d); draw(); if (++frames > 90 && raw < 400) { slowN = raw > 27 ? slowN + 1 : Math.max(0, slowN - 0.7); if (slowN > 50 && quality > 0) { quality--; slowN = 0; frames = 0; resize(); if (quality === 0) { sun.shadow.mapSize.set(1024, 1024); sun.shadow.map?.dispose(); sun.shadow.map = null; } } } } requestAnimationFrame(loop);
if (DEV) { window.G = Object.assign(G, { tick, draw, save, B, H, load, title, play, zukan, cam }); Object.defineProperty(G, 'W', { get: () => W }); Object.defineProperty(G, 'manual', { set: (v) => { manual = v; } }); }
