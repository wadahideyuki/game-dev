// 指の動かし方を見分ける: line(こする・角度つき) / zig(ギザギザ) / circ(ぐるぐる) / tap(タップ) / hold(長おし)
export const TECH = {
  tap: { name: 'かたく', move: 'れんだパンチ', how: 'れんだで タップ！', color: '#ffb070' },
  zig: { name: 'けをはやす', move: 'いなずま', how: 'ギザギザに うごかせ！', color: '#ffe95a' },
  circ: { name: 'みがく', move: 'たつまき', how: 'まるく ぐるぐる！', color: '#7df0c8' },
  hold: { name: 'ためる', move: 'はどうほう', how: 'おしっぱなし → はなせ！', color: '#b58cff' },
};
const axis = (a, b) => { const d = Math.abs(a - b) % Math.PI; return d > Math.PI / 2 ? Math.PI - d : d; };
export class Gesture {
  constructor(emit) { this.emit = emit; this.reset(0, 0); }
  reset(x, y) { this.p = [x, y]; this.c = [x, y]; this.path = 0; this.chords = []; this.h = null; this.newLoop(); this.hx = x; this.hy = y; this.hold = 0; this.moved = false; }
  newLoop() { this.turn = 0; this.area = 0; this.peri = 0; }
  // 一定距離ごとの点に間引いて、手ぶれの影響をなくす
  move(x, y, U) {
    if (Math.hypot(x - this.hx, y - this.hy) > 12) { this.hx = x; this.hy = y; this.hold = 0; this.moved = true; }
    const step = Math.max(7, U * 0.022); let dx = x - this.p[0], dy = y - this.p[1], d = Math.hypot(dx, dy); if (d < step) return;
    const a = Math.atan2(dy, dx), vx = this.p[0] - this.c[0], vy = this.p[1] - this.c[1], len = Math.hypot(vx, vy);
    // 円: 同じ向きに曲がり続けて一周し、ちゃんと丸いこと
    if (this.h !== null) { const t = Math.atan2(Math.sin(a - this.h), Math.cos(a - this.h)); if (Math.abs(t) > 1.9 || (this.turn * t < 0 && Math.abs(t) > 0.5)) this.newLoop(); else this.turn += t; }
    this.h = a; this.peri += d; this.area += (this.p[0] * y - x * this.p[1]) / 2; if (this.peri === d) { this.lx = this.p[0]; this.ly = this.p[1]; }
    if (Math.abs(this.turn) > 5.6) { const ar = Math.abs(this.area + (x * this.ly - this.lx * y) / 2), ok = (12.57 * ar) / (this.peri * this.peri) > 0.5 && this.peri > U * 0.3; this.newLoop(); if (ok) { this.chords = []; this.c = [x, y]; this.path = 0; this.emit('circ'); this.p = [x, y]; return; } }
    // 線: 折り返しまでがまっすぐなら「ひとこすり」
    const corner = len > step * 1.5 && (vx * dx + vy * dy) / (len * d) < 0.2;
    if (corner || len > U * 0.45) {
      const straight = len / Math.max(1, this.path) > 0.86, ang = Math.atan2(vy, vx);
      if (straight && len > U * 0.06) {
        const C = this.chords, n = C.length, side = n ? Math.sign(Math.sin(ang - C[n - 1].a)) : 0; C.push({ a: ang, side }); if (C.length > 4) C.shift(); const m = C.length, k = C[m - 1], j = C[m - 2], i = C[m - 3];
        if (m >= 4 && axis(k.a, j.a) > 0.5 && axis(j.a, i.a) > 0.5 && k.side !== j.side && axis(k.a, i.a) < 0.6) { this.chords = C.slice(-1); this.emit('zig'); }
        else if (!j || axis(k.a, j.a) <= 0.5) this.emit('line', ang);
      }
      this.c = [this.p[0], this.p[1]]; this.path = 0;
    }
    this.path += d; this.p = [x, y];
  }
  tick(dt) { this.hold += dt; }
}
