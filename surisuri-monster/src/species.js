// 育て方（のばす・ふとく・かたく・毛・みがく・ためる）の組み合わせで決まる「系統」と、系統ごとに生えるパーツ
import * as THREE from 'three';
import { makeSkin } from './skin.js';
import { dragonHead, dragonWing } from './dragon.js';

export const PARTS = ['head', 'arm', 'leg', 'tail']; // 攻撃に使う部位
export const GROW = [...PARTS, 'neck', 'back', 'body']; // 育てられる部位
// ang: バトルでその部位の攻撃が出る、こする向き（度。0=よこ 90=たて -45=／ 45=＼）
export const PART = {
  head: { name: 'あたま', at: [0, 0.9, 0.35], yaw: 0, ang: 90 },
  arm: { name: 'うで', at: [0.98, 0.1, 0.15], yaw: 0, ang: 0 },
  leg: { name: 'あし', at: [0.44, -0.85, 0.2], yaw: 0, ang: -45 },
  neck: { name: 'くび', at: [0, 0.68, 0.73], yaw: 0.35 },
  back: { name: 'せなか', at: [0, 0.3, -0.95], yaw: 2.75 },
  body: { name: 'どうたい', at: [0, -0.1, 0.98], yaw: 0.25 },
  tail: { name: 'しっぽ', at: [0, -0.3, -0.95], yaw: 2.55, ang: 45 },
};
export const STYLE = { long: 'ながく', wide: 'ふとく', circ: 'みがく', zig: 'ふわふわ' };
// 育て方 → のびる能力
export const STAT = { long: 'はやさ', wide: 'パワー', circ: 'ぼうぎょ', zig: 'かいひ' };
// r: 育て方のレシピ（重み）。いちばん近い系統になる。atk / hp / spd はとくいな能力
export const SPECIES = {
  egg: { name: 'ひよこ', r: {}, f: ['cface', 'cfeet', 'ctuft'], move: 'ぴよぴよ ラッシュ' },
  dragon: { name: 'ドラゴン', r: { wide: 1, circ: 1 }, f: ['dhead', 'wings', 'claws', 'feet', 'spikes'], move: 'ドラゴン ノヴァ', atk: 1.15, hp: 1.1 },
  mecha: { name: 'メカ', r: { long: 1, circ: 1 }, f: ['antenna', 'bolts', 'cannon', 'visor'], move: 'ギガ キャノン', hp: 1.25 },
  bug: { name: 'ムシ', r: { long: 1, circ: 1, zig: 1 }, f: ['feelers', 'jaws', 'sting', 'feet'], move: 'どくばり れんだ', spd: 1.2 },
  golem: { name: 'ゴーレム', r: { wide: 1, circ: 1, zig: 1 }, f: ['rocks', 'fists'], move: 'メガトン ラッシュ', hp: 1.3 },
  giant: { name: 'きょじん', r: { wide: 1 }, f: ['fists', 'horn'], move: 'じしん パンチ', atk: 1.2 },
  beast: { name: 'けもの', r: { zig: 1, wide: 1 }, f: ['ears', 'claws', 'feet'], move: 'しっぷう クロー', spd: 1.15, atk: 1.05 },
  bird: { name: 'トリ', r: { zig: 1, long: 1 }, f: ['beak', 'crest', 'fwings', 'feet'], move: 'ハリケーン ダイブ', spd: 1.25 },
  youkai: { name: 'ようかい', r: { zig: 1 }, f: ['ears', 'orbs', 'flame', 'claws'], move: 'きつねび らんぶ', atk: 1.1, spd: 1.1 },
  akuma: { name: 'あくま', r: { long: 1, wide: 1 }, f: ['horns', 'wings', 'sting', 'claws'], move: 'ダーク ノヴァ', atk: 1.25 },
  spirit: { name: 'せいれい', r: { zig: 1, circ: 1 }, f: ['halo', 'orbs'], move: 'ほしの いのり', hp: 1.1, atk: 1.1 },
  serpent: { name: 'だいじゃ', r: { long: 1 }, f: ['spikes', 'jaw', 'horns'], move: 'たつまき テール', spd: 1.2 },
  slime: { name: 'スライム', r: { circ: 1 }, f: ['bubbles'], move: 'ぷるぷる ストーム', hp: 1.2 },
};
const K = Object.keys(STYLE);
// それぞれの系統への近さ (0〜1) を高い順に返す
export function rank(a) {
  const n = Math.hypot(...K.map((k) => a[k])) || 1;
  return Object.entries(SPECIES).slice(1).map(([id, s]) => { const m = Math.hypot(...Object.values(s.r)); return [id, K.reduce((t, k) => t + (a[k] / n) * ((s.r[k] || 0) / m), 0)]; }).sort((x, y) => y[1] - x[1]);
}
export function speciesOf(a) { return K.reduce((s, k) => s + a[k], 0) < 5 ? 'egg' : rank(a)[0][0]; }
// その系統にもっと近づくには、どの育て方が足りないか
export function missing(id, a) { const r = SPECIES[id].r, s = K.reduce((t, k) => t + a[k], 0) || 1, m = Object.values(r).reduce((x, y) => x + y, 0); return Object.keys(r).sort((x, y) => (a[x] / s) / (r[x] / m) - (a[y] / s) / (r[y] / m))[0]; }

const v = new THREE.Vector3(), n = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion();
const rest = (g) => { g.setAttribute('rest', g.attributes.position); return g; };
function curved(r, h, bend, seg = 10) { // 曲がった角。+Yに伸びて +Z側へ反る
  const g = new THREE.ConeGeometry(r, h, 14, seg); g.translate(0, h / 2 - 0.05, 0); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = Math.max(0, p.getY(i) / h); p.setZ(i, p.getZ(i) + bend * y * y); }
  g.computeVertexNormals(); return rest(g);
}
function featherWing() { // 羽を1枚ずつ並べた翼
  const g = new THREE.Group(), fg = new THREE.SphereGeometry(1, 10, 8); rest(fg); g.userData.parts = [];
  for (let i = 0; i < 11; i++) { const t = i / 10, l = 0.55 + 0.75 * Math.sin(0.5 + t * 2.1), a = 0.95 - t * 2.2, m = new THREE.Mesh(fg); m.scale.set(l / 2, 0.1, 0.03); const bx = 0.15 + 0.95 * Math.sin(t * 1.5), by = 0.75 * Math.sin((1 - t) * 1.4) + 0.05; m.position.set(bx + Math.cos(a) * l * 0.42, by + Math.sin(a) * l * 0.42, -0.1 - t * 0.02 - i * 0.008); m.rotation.z = a; m.castShadow = true; g.add(m); g.userData.parts.push(m); }
  return g;
}
export class Features {
  constructor(clay) {
    this.clay = clay; this.items = []; this.on = new Set();
    this.bone = makeSkin({ a: '#b79d6e', b: '#f4e6c4', bump: 0.35, r0: 0.25, r1: 0.5, scale: 1.2, coat: 0.4, crackDark: 0.1 });
    this.steel = makeSkin({ a: '#4b5563', b: '#9aa7b6', bump: 0.08, r0: 0.2, r1: 0.4, metal: 1, crackDark: 0, env: 1.3 });
    this.fire = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 1.5, 0.25) }); this.neon = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 3.4, 4.6) }); this.holy = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.3, 4.6) });
    this.skin = new THREE.MeshPhysicalMaterial({ color: '#a33a1e', roughness: 0.45, side: THREE.DoubleSide, clearcoat: 0.3, vertexColors: true });
    const B = this.bone, M = this.steel, near = (x, y, z) => clay.nearest(x, y, z), hv = (a, b) => clay.headVert(a, b);
    // lean: 生える向きを法線からどれだけこの方向へ寄せるか
    const add = (f, geo, mat, anchor, lean, k, part, size = 1, o = {}) => { const g = new THREE.Group(), list = Array.isArray(geo) ? geo : [[geo, mat]]; for (const [ge, ma, p] of list) { const m = new THREE.Mesh(ge, ma); m.castShadow = true; if (p) m.position.set(...p); g.add(m); } clay.mesh.add(g); this.items.push({ f, g, anchor, lean: new THREE.Vector3(...lean).normalize(), k, part, size, s: 0, ...o }); return g; };
    const horn = curved(0.15, 0.95, -0.4), uni = curved(0.12, 0.8, 0.12), ear = curved(0.19, 0.6, -0.08), claw = curved(0.075, 0.36, 0.1, 6), spike = curved(0.14, 0.42, -0.1, 6), sting = curved(0.17, 0.7, 0.35);
    const cyl = (r, h, s = 16) => rest(new THREE.CylinderGeometry(r, r, h, s)), sph = (r) => rest(new THREE.SphereGeometry(r, 18, 14)), box = (x, y, z) => rest(new THREE.BoxGeometry(x, y, z)), turn = (g) => rest(g.rotateX(Math.PI / 2));
    const feeler = rest(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [0, 0.45, 0], [0, 0.75, 0.25], [0, 0.8, 0.65]].map((p) => new THREE.Vector3(...p))), 20, 0.028, 6)), rock = rest(new THREE.DodecahedronGeometry(0.3, 0));
    for (const s of [-1, 1]) {
      add('horns', horn, B, hv(0.72, s * 1.25), [s * 0.5, 0.9, 0.1], 0.55, 'head');
      add('ears', ear, clay.lidMat, hv(0.75, s * 1.6), [s * 0.35, 1, 0], 0.6, 'head', 1.15);
      const aR = () => (s > 0 ? clay.tips.armR : clay.tips.armL), lR = () => (s > 0 ? clay.tips.legR : clay.tips.legL);
      for (const j of [-1, 0, 1]) { add('claws', claw, B, aR, [s * 0.8, j * 0.45, 0.75], 0.75, 'arm', 1.1); add('feet', claw, B, lR, [s * 0.1 + j * 0.4, -0.15, 1], 0.9, 'leg', 1); }
      const w = (this._w ||= dragonWing()), wg = new THREE.Group(), bm = new THREE.Mesh(w.bone, B), sm = new THREE.Mesh(w.skin, this.skin); bm.castShadow = sm.castShadow = true; wg.add(bm, sm); clay.mesh.add(wg);
      this.items.push({ f: 'wings', g: wg, anchor: near(s * 0.4, 0.3, -0.85), wing: s, part: 'arm', size: 0.95, s: 0 });
      const fw = featherWing(); fw.userData.parts.forEach((m) => (m.material = clay.lidMat)); clay.mesh.add(fw); this.items.push({ f: 'fwings', g: fw, anchor: near(s * 0.5, 0.3, -0.8), wing: s, part: 'arm', size: 1.15, s: 0 });
      // 機械
      add('antenna', [[cyl(0.025, 0.5), M, [0, 0.22, 0]], [sph(0.075), this.neon, [0, 0.5, 0]]], null, hv(0.55, s * 1.57), [s * 0.5, 1, 0], 0.7, 'head');
      add('bolts', [[cyl(0.13, 0.16, 6), M], [cyl(0.07, 0.24), this.neon]], null, hv(1.5, s * 1.57), [s, 0, 0], 0.9, 'head', 1.1);
      add('bolts', [[cyl(0.1, 0.12, 6), M]], null, clay.limbVert('leg', 0.42, s * 1.57, s), [s, 0, 0], 0.5, 'leg');
      add('cannon', [[box(0.34, 0.3, 0.42), M, [0, 0.1, 0]], [turn(cyl(0.12, 0.6)), M, [0, 0.14, 0.4]], [turn(cyl(0.075, 0.62)), this.neon, [0, 0.14, 0.41]]], null, clay.limbVert('arm', 0.2, 0, s), [0, 1, 0], 1, 'arm', 1.05, { keep: 1 });
      // 虫・岩
      add('feelers', [[feeler, B], [sph(0.06), B, [0, 0.8, 0.66]]], null, hv(0.6, s * 0.75), [s * 0.45, 1, 0.3], 0.7, 'head', 1.1);
      add('jaws', curved(0.08, 0.42, 0.18), B, hv(1.95, s * 0.5), [s * 0.35, -0.35, 1], 0.9, 'head', 1, { keep: 0 });
      add('rocks', rock, clay.lidMat, clay.limbVert('arm', 0.2, 0, s), [s * 0.4, 1, 0], 0.5, 'arm', 1.25); add('rocks', rock, clay.lidMat, clay.limbVert('arm', 0.5, 0, s), [0, 1, 0], 0.3, 'arm', 0.7); add('rocks', rock, clay.lidMat, hv(0.4, s * 1.4), [0, 1, 0], 0.4, 'head', 0.75);
    }
    this.dh = dragonHead(clay.lidMat, B); clay.mesh.add(this.dh); this.items.push({ f: 'dhead', g: this.dh, head: 1, part: 'head', size: 1, s: 0 });
    { // ひよこ: つぶらな目・くちばし・ほっぺ・足・とさか
      const blk = new THREE.MeshPhysicalMaterial({ color: '#120a08', roughness: 0.08, clearcoat: 1 }), wht = new THREE.MeshBasicMaterial({ color: '#ffffff' }), org = new THREE.MeshPhysicalMaterial({ color: '#ff7a14', roughness: 0.4, clearcoat: 0.4 }), pink = new THREE.MeshStandardMaterial({ color: '#ff8f86', roughness: 0.9 }); this.ceyes = [];
      for (const s of [-1, 1]) {
        this.ceyes.push(add('cface', [[sph(0.1), blk, [0, 0.03, 0]], [sph(0.03), wht, [s * -0.03, 0.115, -0.045]], [sph(0.014), wht, [s * 0.03, 0.125, 0.03]]], null, hv(1.36, s * 0.62), [0, 0, 1], 0.25, 'head', 1.15));
        add('cface', [[rest(new THREE.SphereGeometry(0.085, 16, 10).scale(1, 0.3, 0.7)), pink, [0, 0.03, 0]]], null, hv(1.72, s * 0.86), [s * 0.3, 0, 1], 0.2, 'head', 1.15);
        const toe = [-1, 0, 1].map((j) => [rest(new THREE.CapsuleGeometry(0.035, 0.17, 4, 8).rotateX(Math.PI / 2).rotateY(j * 0.55)), org, [j * 0.07, 0, 0.1]]); add('cfeet', [...toe, [cyl(0.045, 0.16), org, [0, 0.07, 0]]], null, () => (s > 0 ? clay.tips.legR : clay.tips.legL), [0, 1, 0], 1, 'leg', 1.15, { keep: 1 });
      }
      add('cface', [[rest(new THREE.ConeGeometry(0.125, 0.26, 4).rotateY(0.785).scale(1, 1, 0.72)), org, [0, 0.12, 0]]], null, hv(1.6, 0), [0, -0.15, 1], 0.95, 'head', 1.15);
      for (const i of [-1, 0, 1]) add('ctuft', curved(0.035, 0.26, 0.1, 6), clay.lidMat, hv(0.06, 0), [i * 0.45, 1, 0.1], 1, 'head', 1.2 - Math.abs(i) * 0.3);
    }
    add('visor', [[rest(new THREE.TorusGeometry(0.47, 0.055, 10, 40, 2.5).rotateZ(0.32).rotateX(Math.PI / 2)), this.neon, [0, 0, 0]]], null, hv(0.9, 0), [0, 1, 0], 1, 'head', 1, { visor: 1 });
    add('horn', uni, B, hv(0.72, 0), [0, 0.8, 0.7], 0.6, 'head');
    add('beak', [[rest(new THREE.ConeGeometry(0.2, 0.55, 4, 1).rotateY(0.785).scale(1.1, 1, 0.75)), B, [0, 0.16, 0]]], null, hv(1.78, 0), [0, -0.12, 1], 0.95, 'head', 1.25);
    for (const i of [-1, 0, 1]) add('crest', curved(0.11, 0.55, -0.35), clay.lidMat, hv(0.35, i < 0 ? 0 : Math.PI), [0, 1, -0.3 * i - 0.2], 0.8, 'head', 1.2 - Math.abs(i) * 0.25);
    [hv(0.35, Math.PI), hv(1.15, Math.PI), near(0, 0.35, -0.94), near(0, 0.12, -1), clay.limbVert('tail', 0.3, -1.57), clay.limbVert('tail', 0.5, -1.57), clay.limbVert('tail', 0.68, -1.57)].forEach((i, j) => add('spikes', spike, B, i, [0, 0.8, -0.5], 0.3, 'tail', [0.9, 1.05, 1.1, 1, 0.9, 0.7, 0.5][j]));
    for (const [q, z] of [[0.24, 0.8], [0.15, 0.95], [0.06, 1.05]]) add('spikes', spike, B, clay.limbVert('head', q, Math.PI), [0, 0.5, -0.8], 0.4, 'tail', z);
    this.span = 0;
    add('sting', sting, B, () => clay.tips.tail, [0, 0.8, -0.6], 0.6, 'tail');
    add('flame', curved(0.17, 0.6, 0), this.fire, () => clay.tips.tail, [0, 1, -0.2], 0.9, 'tail');
    add('halo', [[rest(new THREE.TorusGeometry(0.42, 0.04, 10, 48).rotateX(Math.PI / 2)), this.holy, [0, 0.35, 0]]], null, hv(0.02, 0), [0, 1, 0], 1, 'head', 1, { keep: 1 });
    for (let i = 0; i < 3; i++) { add('orbs', sph(0.13), this.holy, near(0, 0, 1), [0, 1, 0], 1, 'tail', 1, { orb: i }); add('bubbles', sph(0.16), clay.lidMat, near(0, 0, 1), [0, 1, 0], 1, 'tail', 1, { orb: i + 0.5 }); }
  }
  // st: 0 ひよこ / 1 こども / 2 わかもの / 3 おとな / 4 でんせつ
  set(species, st = 3) { const C = this.clay; const egg = species === 'egg', dra = species === 'dragon'; this.k = egg ? 1 : [1, 0.5, 0.72, 0.95, 1.15][st]; if (dra && st < 2) { this.on.delete('dhead'); this.on.add('horns'); this.on.delete('spikes'); } /* こどものドラゴンは丸い顔のまま */ C.chT = egg ? 1 : [0, 0.4, 0, 0, 0][st]; C.gk = egg ? 0.1 : [1, 0.35, 0.65, 0.9, 1.1][st]; this.on = new Set(SPECIES[species].f); C.jaw = this.on.has('jaw') ? 1.75 : this.on.has('beak') ? 0.01 : 1; C.fistT = this.on.has('fists') ? 1 : 0; C.drT = dra ? [0, 0.12, 0.62, 1, 1][st] : 0; this.big = dra || species === 'akuma' ? 1.2 : 1; this.feather = ['egg', 'bird', 'beast', 'spirit', 'youkai'].includes(species); C.boxT = species === 'mecha' ? 1 : species === 'golem' ? 0.4 : 0; C.mat.userData.u.uWob.value = species === 'slime' ? 0.03 : 0; }
  update(dt, t, lv, flap) {
    for (const it of this.items) {
      const fly = it.f === 'wings' || it.f === 'fwings', target = fly ? ((lv.back || 0) >= 1 && (it.f === 'fwings') === this.feather ? (0.34 + 0.8 * this.clay.g.back) * (this.big || 1) : 0) : this.on.has(it.f) ? it.size * (it.f[0] === 'c' && ['cface', 'cfeet', 'ctuft'].includes(it.f) ? 1 : this.k ?? 1) * (0.85 + Math.min(0.55, (lv[it.part] || 0) * 0.05)) : 0;
      it.s += (target - it.s) * (1 - Math.exp(-dt * 9)); it.g.visible = it.s > 0.02; if (!it.g.visible) continue;
      if (it.orb !== undefined) { const a = t * 1.6 + it.orb * 2.094; it.g.position.set(Math.cos(a) * 1.25, 0.25 + Math.sin(t * 2 + it.orb * 2) * 0.25, Math.sin(a) * 1.25); it.g.scale.setScalar(it.s); continue; }
      if (it.head) { const C = this.clay, L = C.limb.head; it.g.position.copy(C.headC); it.g.position.y -= 0.3 * L; it.g.position.z += 0.6 * L; it.g.scale.setScalar(Math.min(1, it.s * 1.15) * C.headR * 2.1); it.g.rotation.set(0.06 + L * 0.25 + Math.sin(t * 1.7) * 0.025, Math.sin(t * 0.9) * 0.09, 0); it.g.userData.jaw.rotation.x = 0.1 + C.mouthOpen * 0.5 + Math.sin(t * 1.7) * 0.03; continue; }
      const i = typeof it.anchor === 'function' ? it.anchor() : it.anchor; this.clay.anchor(i, v, n);
      if (it.wing) { it.g.position.copy(v); { const k = it.s, q = this.clay.st.back; this.span = k; it.g.scale.set(k * it.wing * (1 + 0.45 * q), k * (1 - 0.3 * q), k); } /* ながく=よこ幅, ふとく=たて幅 */ it.g.rotation.set(0, it.wing * (Math.sin(t * 4) * 0.25 + flap * 0.8), it.wing * Math.sin(t * 4) * 0.12); continue; }
      if (it.visor) { const h = 1 + 0.42 * this.clay.g.head; it.g.position.set(0, v.y - 0.06 * h, v.z - 0.44 * h); it.g.scale.setScalar(it.s > 0.5 ? h * 1.08 : it.s); continue; }
      if (it.keep) { it.g.position.copy(v); it.g.scale.setScalar(it.s); it.g.quaternion.identity(); continue; }
      if (it.f === 'cface' && this.ceyes.includes(it.g)) it.blink = t % 3.3 < 0.11; n.lerp(it.lean, it.k).normalize(); it.g.position.copy(v).addScaledVector(n, -0.06); it.g.quaternion.copy(q.setFromUnitVectors(up, n)); it.g.scale.setScalar(it.s);
      if (it.blink) it.g.scale.z *= 0.12;
      if (it.f === 'flame') it.g.scale.y *= 1 + Math.sin(t * 23) * 0.18 + Math.sin(t * 37) * 0.1;
    }
  }
}
