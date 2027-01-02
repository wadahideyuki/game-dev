// 自動プレイ: 各ホールが最後までまわれるか、打数のめやすを調べる
import { World, LOFT } from '../src/physics.js';
import { HOLES } from '../src/holes.js';
const DT = 1 / 120, rnd = (a) => (Math.random() - 0.5) * 2 * a;
function play(w, b, yaw, p, loft, tb) { const e = {}; w.shoot(b, yaw, p, loft); let n = 0; while (!b.rest && !b.in && n++ < 2600) { w.t += DT; w.step(b, DT, (t) => { e[t] = (e[t] || 0) + 1; }); if (tb && n === tb) w.turbo(b); } return e; }
const clone = (w) => w.obj.map((o) => ({ ...o }));
// 人に近いレベル: 何通りかを頭の中で試して良さそうなものを選び、実際は少しずれる
function bot(i, tries, err) {
  const w = new World(i), b = w.ball(); let s = 0, pen = 0; const ev = {};
  while (!b.in && s < 12) { s++; const T = w.target(b.x, b.z), base = Math.atan2(b.x - T.x, b.z - T.z), keep = clone(w), t0 = w.t, start = { ...b }; let best = null; const D = Math.hypot(b.x - T.x, b.z - T.z);
    for (let k = 0; k < tries; k++) { const y = base + (k ? rnd(D > 30 ? 0.9 : 0.25) : 0), l = D < 14 ? 0 : Math.floor(Math.random() * 3), p = l ? 0.35 + Math.random() * 0.65 : Math.min(1, 0.12 + Math.random() * (D / 40)), tb = Math.random() < 0.5 && D > 30 ? 40 + Math.floor(Math.random() * 80) : 0, q = { ...start }; w.obj = keep.map((o) => ({ ...o })); w.t = t0; const e = play(w, q, y, p, l, tb), c = q.in ? -50 : e.out ? 500 : w.left(q.x, q.z); if (!best || c < best.c) best = { c, y, p, l, tb }; }
    w.obj = keep; w.t = t0; const e = play(w, b, best.y + rnd(err), Math.min(1, best.p * (1 + rnd(err))), best.l, best.tb); for (const k in e) ev[k] = (ev[k] || 0) + e[k]; if (e.out) { pen++; s++; w.place(b, ...b.lie); } }
  if (!b.in && process.env.DBG) console.log('   つまり', i + 1, b.x.toFixed(1), b.z.toFixed(1), 'のこり', w.left(b.x, b.z).toFixed(1), b.surf);
  return { s, pen, ev, in: b.in };
}
const N = +process.argv[2] || 8; for (const [nm, tr, er] of [['こども', 6, 0.09], ['なれた人', 30, 0.03]]) { console.log('--', nm); let tot = 0; HOLES.forEach((h, i) => { const r = Array.from({ length: N }, () => bot(i, tr, er)), a = r.map((x) => x.s), ev = {}; r.forEach((x) => { for (const k in x.ev) ev[k] = (ev[k] || 0) + x.ev[k] / N; }); tot += a.reduce((x, y) => x + y) / N; console.log(i + 1, h.name, 'par', h.par, '打数', a.join(' '), '池', r.reduce((x, y) => x + y.pen, 0), Object.entries(ev).filter(([k]) => !['land', 'rest'].includes(k)).map(([k, v]) => k + v.toFixed(1)).join(' ')); }); console.log('合計', tot.toFixed(1), 'par', HOLES.reduce((a, h) => a + h.par, 0)); }
