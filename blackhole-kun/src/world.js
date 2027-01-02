// あなの動き・のみこみ・成長（描画なし。テストからも使う）
import { TYPES, STAGES } from './things.js';
export const HALF = 60, BASE = 0.72, GROW = 1.2, MAXLV = 16;
export const radius = (n) => BASE * GROW ** n;
export const points = (id) => Math.max(1, Math.round(TYPES[id][1] ** 2 * 12));
export const needFor = (n) => 44 * (GROW ** (2.06 * n) - 1); // レベルnになるのに必要な合計ポイント
export const UP = { size: 'おおきさ', speed: 'はやさ', pull: 'すいこみ', time: 'じかん', power: 'パワー' };
export const upCost = (lv) => Math.round((40 * 1.26 ** lv) / 5) * 5;
export const bossHp = (s) => Math.round((2600 * (1 + 0.42 * Math.min(s, 6)) * 1.13 ** s) / 10) * 10;
export class World {
  constructor(s, up = {}, rnd = Math.random) {
    this.s = s; this.def = STAGES[s % STAGES.length]; this.up = { size: 0, speed: 0, pull: 0, time: 0, power: 0, ...up }; this.items = []; this.rnd = rnd; this.x = this.z = 0; this.vx = this.vz = 0; this.lv = Math.min(5, this.up.size * 0.4); this.xp = needFor(this.lv); this.lv = Math.floor(this.lv); this.r = radius(Math.sqrt(0) + Math.min(5, this.up.size * 0.4)); this.base = this.xp;
    this.time = 60 + this.up.time * 2; this.pow = 0; this.combo = 0; this.comboT = 0; this.gauge = 0; this.fever = 0; this.ate = []; this.n = 0; this.best = 0; this.build(); this.total = this.items.filter((i) => !i.item).length;
  }
  free(x, z, r, road = true) { if (Math.abs(x) > HALF - r * 0.6 || Math.abs(z) > HALF - r * 0.6) return false; if (road) for (const q of this.def.roads) if (Math.abs(x - q) < r + 3.4 || Math.abs(z - q) < r + 3.4) return false; for (const o of this.items) { const d = o.r + r + 0.25; if (Math.abs(o.x - x) < d && Math.abs(o.z - z) < d && (o.x - x) ** 2 + (o.z - z) ** 2 < d * d) return false; } return true; }
  add(id, x, z, o = {}) { const r = TYPES[id][1]; this.items.push({ id, r, p: points(id), x, z, y: 0, yaw: 0, tx: 0, tz: 0, st: 0, vy: 0, wob: 0, sp: 0, ...o }); }
  build() {
    const R = this.rnd, D = this.def;
    for (const [id, n] of D.list) { const r = TYPES[id][1]; let left = n, tries = 0;
      if (r >= 1.1) { while (left > 0 && tries++ < 900) { const k = r > 5 ? 0.82 : 0.95, x = (R() * 2 - 1) * HALF * k, z = (R() * 2 - 1) * HALF * k; if (Math.hypot(x, z) < 9 + r * 1.6 || !this.free(x, z, r * 1.12)) continue; this.add(id, x, z, { yaw: r > 3 ? [0, 0, Math.PI / 2, 0][(R() * 4) | 0] : R() * 6.28 }); left--; } continue; }
      // ちいさいものは 列・輪・四角に並べる（なぞって ざーっと のみこめるように）
      while (left > 0 && tries++ < 500) { const near = R() < (r < 0.4 ? 0.3 : 0.16), a = R() * 6.283, d = near ? 3 + R() * 16 : Math.sqrt(R()) * HALF * 1.15, cx = Math.cos(a) * d, cz = Math.sin(a) * d, sp = r * 2.5 + 0.12, t = (R() * 3) | 0, yaw = R() * 6.283, m = Math.min(left, 6 + ((R() * 7) | 0));
        for (let i = 0; i < m; i++) { let ox, oz; if (t === 0) { ox = (i - m / 2) * sp; oz = 0; } else if (t === 1) { const q = (i / m) * 6.283, rr = (m * sp) / 6.283; ox = Math.cos(q) * rr; oz = Math.sin(q) * rr; } else { ox = ((i % 4) - 1.5) * sp; oz = (((i / 4) | 0) - 1) * sp; }
          const x = cx + ox * Math.cos(yaw) - oz * Math.sin(yaw), z = cz + ox * Math.sin(yaw) + oz * Math.cos(yaw); if (Math.hypot(x, z) < 1.6 || !this.free(x, z, r, false)) continue; this.add(id, x, z, { yaw: t === 1 ? R() * 6.28 : yaw }); left--; } } }
    for (let i = 0; i < D.mvN; i++) { const id = D.mv[i % D.mv.length], r = TYPES[id][1]; if (D.roads.length) { const q = D.roads[i % D.roads.length], al = R() < 0.5, dir = R() < 0.5 ? 1 : -1, p = (R() * 2 - 1) * HALF; this.add(id, al ? q + dir * 1.7 : p, al ? p : q - dir * 1.7, { mv: al ? [0, dir] : [dir, 0], sp: 4 + R() * 3, yaw: al ? (dir > 0 ? Math.PI : 0) : dir > 0 ? -Math.PI / 2 : Math.PI / 2 }); } else { const a = R() * 6.28; this.add(id, (R() * 2 - 1) * 50, (R() * 2 - 1) * 50, { mv: [Math.cos(a), Math.sin(a)], sp: 2 + R() * 3, yaw: Math.atan2(-Math.cos(a), -Math.sin(a)), turn: (R() - 0.5) * 0.5 }); } if (r) { /* 道の上だけを走る */ } }
    for (const [id, n] of [['clock', 4], ['fever', 3]]) for (let i = 0, t = 0; i < n && t < 300; t++) { const x = (R() * 2 - 1) * 55, z = (R() * 2 - 1) * 55; if (Math.hypot(x, z) > 14 && this.free(x, z, 0.8, false)) { this.add(id, x, z, { item: id, p: 0 }); i++; } }
  }
  get R() { return this.r * (this.fever > 0 ? 1.35 : 1); }
  get speed() { return (6 + this.r * 1.9) * (1 + this.up.speed * 0.05) * (this.fever > 0 ? 1.25 : 1); }
  get pull() { return this.r * (0.35 + 0.09 * this.up.pull) + 0.25 + (this.fever > 0 ? this.r * 1.6 + 1.5 : 0); }
  next() { let b = null; for (const i of this.items) if (!i.st && !i.item && i.r * 0.92 > this.r && (!b || i.r < b.r)) b = i; return b; }
  step(dt, dx, dz, ev = () => {}) {
    this.time -= dt * (this.fever > 0 ? 0.5 : 1); const sp = this.speed, k = 1 - Math.exp(-dt * 11); this.vx += (dx * sp - this.vx) * k; this.vz += (dz * sp - this.vz) * k; const lim = HALF + 1; this.x = Math.max(-lim, Math.min(lim, this.x + this.vx * dt)); this.z = Math.max(-lim, Math.min(lim, this.z + this.vz * dt));
    if (this.fever > 0) { this.fever -= dt; if (this.fever <= 0) ev('feverEnd'); } this.comboT -= dt; if (this.comboT <= 0 && this.combo) { this.combo = 0; } const want = radius(this.lv + (this.lv < MAXLV ? Math.min(1, (this.xp - needFor(this.lv)) / (needFor(this.lv + 1) - needFor(this.lv))) * 0.35 : 0)); this.r += (Math.max(this.r, want) - this.r) * (1 - Math.exp(-dt * 7));
    const R = this.R, P = R + this.pull;
    for (let n = this.items.length; n--; ) { const i = this.items[n];
      if (i.st === 2) { // 落ちていく
        i.vy -= (16 + R * 7) * dt; i.y += i.vy * dt; const q = 1 - Math.exp(-dt * 7); i.x += (this.x - i.x) * q; i.z += (this.z - i.z) * q; i.t += dt; i.tx += i.ax * dt; i.tz += i.az * dt; if (i.y < -i.r * 2.5 - R * 1.6 - 2) { i.gone = true; this.items.splice(n, 1); } continue; }
      if (i.mv) { i.x += i.mv[0] * i.sp * dt; i.z += i.mv[1] * i.sp * dt; if (Math.abs(i.x) > HALF + 2) { if (i.turn === undefined) i.x = -Math.sign(i.x) * (HALF + 1.9); else i.mv[0] = -Math.sign(i.x) * Math.abs(i.mv[0]); } if (Math.abs(i.z) > HALF + 2) { if (i.turn === undefined) i.z = -Math.sign(i.z) * (HALF + 1.9); else i.mv[1] = -Math.sign(i.z) * Math.abs(i.mv[1]); } if (i.turn !== undefined) { i.yaw = Math.atan2(-i.mv[0], -i.mv[1]); } }
      const ex = this.x - i.x, ez = this.z - i.z; if (Math.abs(ex) > P + i.r || Math.abs(ez) > P + i.r) { if (i.wob) i.wob = Math.max(0, i.wob - dt * 3); continue; } const d = Math.hypot(ex, ez);
      if (i.r * 0.92 <= R) {
        if (d < R - Math.min(i.r * 0.35, R * 0.4) || (d < R && i.r < R * 0.5)) { i.st = 2; i.t = 0; i.vy = Math.min(0, -R * 0.8); const g = d || 1; i.ax = (ez / g) * (2.2 + this.rnd() * 2); i.az = (-ex / g) * (2.2 + this.rnd() * 2); this.eat(i, ev); }
        else if (d < P) { const f = (1 - (d - R) / (P - R)) * (this.fever > 0 ? 22 + R * 5 : 5 + R * 2.5) * dt; i.x += (ex / d) * Math.min(f, d); i.z += (ez / d) * Math.min(f, d); i.wob = 0.5; }
      } else if (d < R + i.r * 0.6) { if (!i.wob) ev('big', i); i.wob = 1; } else if (i.wob) i.wob = Math.max(0, i.wob - dt * 3); }
  }
  eat(i, ev) {
    if (i.item === 'clock') { this.time += 5; ev('clock', i); return; } if (i.item === 'fever') { this.startFever(ev); return; }
    this.n++; this.combo++; this.best = Math.max(this.best, this.combo); this.comboT = 1.3; const g = i.p * (this.fever > 0 ? 2 : 1); this.pow += g * 1.13 ** this.up.power; this.xp += i.p; this.ate.push(i.id); if (this.fever <= 0) { this.gauge += 1 / (34 + this.n * 0.05); if (this.gauge >= 1) this.startFever(ev); } ev('eat', i, g);
    while (this.lv < MAXLV && this.xp >= needFor(this.lv + 1)) { const a = radius(this.lv); this.lv++; ev('level', { from: a, to: radius(this.lv) }); }
  }
  startFever(ev) { this.gauge = 0; this.fever = 6; ev('fever'); }
}
export const coinBase = (s) => Math.round(60 * 1.16 ** s); // 勝ったときの基本コイン
