// 部位のバランスで決まる種族と、種族ごとに生えるパーツ（角・爪・翼など）
import * as THREE from 'three';
import { makeSkin } from './skin.js';
import { wingGeo } from './creature.js';

export const PARTS = ['head', 'arm', 'leg', 'tail'];
// ang: バトルでその部位の攻撃が出る、こする向き（度。0=よこ 90=たて -45=／ 45=＼）
export const PART = {
  head: { name: 'あたま', dir: [0, 1, 0.12], at: [0, 0.9, 0.35], yaw: 0, ang: 90 },
  arm: { name: 'うで', dir: [1, -0.05, 0.28], at: [0.98, 0.1, 0.15], yaw: 0, ang: 0 },
  leg: { name: 'あし', dir: [0.14, -1, 0.1], at: [0.44, -0.85, 0.2], yaw: 0, ang: -45 },
  tail: { name: 'しっぽ', dir: [0, 0.35, -1], at: [0, -0.3, -0.95], yaw: 2.55, ang: 45 },
};
// key は「よく育てた部位」。ひとつだけ・ふたつ・ぜんぶバランスよく の11種族
export const SPECIES = {
  egg: { name: 'たまご', f: [], move: 'すりすり ラッシュ' },
  head: { name: 'きょうりゅう', f: ['spikes', 'jaw'], move: 'ガブガブ ラッシュ' },
  arm: { name: 'きょじん', f: ['fists'], move: 'メガトン ラッシュ' },
  leg: { name: 'けもの', f: ['ears', 'feet'], move: 'しっぷう きゃく' },
  tail: { name: 'だいじゃ', f: ['spikes', 'sting'], move: 'たつまき テール' },
  'head+arm': { name: 'おに', f: ['horns', 'claws'], move: 'おにの らんぶ' },
  'head+leg': { name: 'ユニコーン', f: ['horn', 'ears', 'feet'], move: 'ホーン ストーム' },
  'head+tail': { name: 'ワニ', f: ['jaw', 'spikes', 'feet'], move: 'デス ロール' },
  'arm+leg': { name: 'ゴリラ', f: ['fists', 'feet'], move: 'ドラミング ラッシュ' },
  'arm+tail': { name: 'サソリ', f: ['claws', 'sting'], move: 'どくばり れんだ' },
  'leg+tail': { name: 'とかげ', f: ['spikes', 'feet', 'flame'], move: 'フレイム キック' },
  all: { name: 'ドラゴン', f: ['horns', 'wings', 'claws', 'spikes', 'flame'], move: 'ドラゴン ノヴァ' },
};
export function speciesOf(p) {
  const t = PARTS.reduce((s, k) => s + p[k], 0); if (t < 10) return 'egg';
  const r = PARTS.map((k) => [k, p[k] / t]).sort((a, b) => b[1] - a[1]);
  if (r[3][1] >= 0.15) return 'all';
  if (r[0][1] >= 0.52 && r[1][1] < 0.3) return r[0][0];
  return PARTS.filter((k) => k === r[0][0] || k === r[1][0]).join('+');
}

const v = new THREE.Vector3(), n = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion();
const rest = (g) => { g.setAttribute('rest', g.attributes.position); return g; };
function curved(r, h, bend, seg = 10) { // 曲がった角。+Yに伸びて +Z側へ反る
  const g = new THREE.ConeGeometry(r, h, 14, seg); g.translate(0, h / 2 - 0.05, 0); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = Math.max(0, p.getY(i) / h); p.setZ(i, p.getZ(i) + bend * y * y); }
  g.computeVertexNormals(); return rest(g);
}
export class Features {
  constructor(clay) {
    this.clay = clay; this.items = []; this.on = new Set();
    this.bone = makeSkin({ a: '#b79d6e', b: '#f4e6c4', bump: 0.35, r0: 0.25, r1: 0.5, scale: 1.2, coat: 0.4, crackDark: 0.1 });
    this.fire = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 1.5, 0.25), toneMapped: true });
    this.skin = new THREE.MeshPhysicalMaterial({ color: '#a33a1e', roughness: 0.45, side: THREE.DoubleSide, clearcoat: 0.3 });
    const B = this.bone, near = (x, y, z) => clay.nearest(x, y, z);
    // lean: 生える向きを法線からどれだけこの方向へ寄せるか
    const add = (f, geo, mat, anchor, lean, k, part, size = 1, roll = 0) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; const g = new THREE.Group(); g.add(m); m.rotation.y = roll; clay.mesh.add(g); this.items.push({ f, g, anchor, lean: new THREE.Vector3(...lean).normalize(), k, part, size, s: 0 }); return g; };
    const horn = curved(0.15, 0.95, -0.4), uni = curved(0.11, 1.15, 0.12), ear = curved(0.19, 0.6, -0.08), claw = curved(0.075, 0.36, 0.1, 6), spike = curved(0.14, 0.42, -0.1, 6), sting = curved(0.17, 0.7, 0.35);
    for (const s of [-1, 1]) {
      add('horns', horn, B, clay.headVert(0.72, s * 1.25), [s * 0.5, 0.9, 0.1], 0.55, 'head');
      add('ears', ear, clay.lidMat, clay.headVert(0.75, s * 1.6), [s * 0.35, 1, 0], 0.6, 'head');
      for (const j of [-1, 0, 1]) {
        add('claws', claw, B, () => s > 0 ? clay.tips.armR : clay.tips.armL, [s * 0.8, j * 0.45, 0.75], 0.75, 'arm', 1.1);
        add('feet', claw, B, () => s > 0 ? clay.tips.legR : clay.tips.legL, [s * 0.1 + j * 0.4, -0.15, 1], 0.9, 'leg', 1);
      }
      const w = wingGeo(), wg = new THREE.Group(); const bm = new THREE.Mesh(w.bone, B), sm = new THREE.Mesh(w.skin, this.skin); bm.castShadow = sm.castShadow = true; wg.add(bm, sm); wg.scale.x = s;
      clay.mesh.add(wg); this.items.push({ f: 'wings', g: wg, anchor: near(s * 0.4, 0.3, -0.85), wing: s, part: 'arm', size: 0.95, s: 0 });
    }
    add('horn', uni, B, clay.headVert(0.72, 0), [0, 0.8, 0.7], 0.6, 'head');
    [clay.headVert(0.35, Math.PI), clay.headVert(1.15, Math.PI), near(0, 0.35, -0.94), near(0, 0.12, -1), clay.limbVert('tail', 0.3, -1.57), clay.limbVert('tail', 0.5, -1.57), clay.limbVert('tail', 0.68, -1.57)].forEach((i, j) => add('spikes', spike, B, i, [0, 0.8, -0.5], 0.3, 'tail', [0.9, 1.05, 1.1, 1, 0.9, 0.7, 0.5][j]));
    add('sting', sting, B, () => clay.tips.tail, [0, 0.8, -0.6], 0.6, 'tail');
    for (const s of [-1, 1]) for (const [i, sz] of [[clay.limbVert('arm', 0.35, 0, s), 1], [clay.limbVert('arm', 0.62, 0, s), 0.8], [near(s * 0.55, 0.45, -0.6), 1.1], [clay.headVert(1.1, s * 2.2), 0.9], [clay.limbVert('leg', 0.5, s * 1.57, s), 0.8]]) add('zsp', spike, B, i, [s * 0.5, 0.5, -0.4], 0.25, 'zig', sz);
    this.zig = 0; this.flame = add('flame', curved(0.17, 0.6, 0), this.fire, () => clay.tips.tail, [0, 1, -0.2], 0.9, 'tail');
  }
  set(species) { this.on = new Set(SPECIES[species].f); this.clay.jaw = this.on.has('jaw') ? 1.75 : 1; this.clay.fistT = this.on.has('fists') ? 1 : 0; }
  update(dt, t, lv, flap) {
    for (const it of this.items) {
      const target = (it.f === 'zsp' ? this.zig > 0 : this.on.has(it.f)) ? it.size * (0.85 + Math.min(0.55, (it.f === 'zsp' ? this.zig * 1.6 : lv[it.part] || 0) * 0.05)) : 0;
      it.s += (target - it.s) * (1 - Math.exp(-dt * 9)); it.g.visible = it.s > 0.02; if (!it.g.visible) continue;
      const i = typeof it.anchor === 'function' ? it.anchor() : it.anchor;
      this.clay.anchor(i, v, n);
      if (it.wing) { it.g.position.copy(v); it.g.scale.set(it.s * it.wing, it.s, it.s); it.g.rotation.set(0, it.wing * (Math.sin(t * 4) * 0.25 + flap * 0.8), it.wing * Math.sin(t * 4) * 0.12); continue; }
      n.lerp(it.lean, it.k).normalize(); it.g.position.copy(v).addScaledVector(n, -0.06); it.g.quaternion.copy(q.setFromUnitVectors(up, n)); it.g.scale.setScalar(it.s);
      if (it.f === 'flame') it.g.scale.y *= 1 + Math.sin(t * 23) * 0.18 + Math.sin(t * 37) * 0.1;
    }
  }
}
