// 自動プレイ: いちばん得な獲物へ向かう。skill が低いほど寄り道する
import { World, coinBase, bossHp, upCost, radius } from '../src/world.js';
import { STAGES, TYPES } from '../src/things.js';
export function play(s, up, skill, seed = 1) { let q = seed * 9301 + 49297; const rnd = () => ((q = (q * 16807) % 2147483647) / 2147483647); const w = new World(s, up, rnd); let t = 0, tg = null, th = 0; const log = [];
  while (w.time > 0) { th -= 1 / 30; if (th <= 0 || !tg || tg.st) { th = 0.5 + (1 - skill) * 1.2; let b = -1; for (const i of w.items) { if (i.st || i.r * 0.92 > w.R) continue; const d = Math.hypot(i.x - w.x, i.z - w.z), v = ((i.p + 3) / (d + 2)) * (1 - (1 - skill) * rnd()); if (v > b) { b = v; tg = i; } } } const dx = tg ? tg.x - w.x : 0, dz = tg ? tg.z - w.z : 0, d = Math.hypot(dx, dz) || 1, k = 0.55 + 0.45 * skill; w.step(1 / 30, (dx / d) * k, (dz / d) * k, (e) => e === 'level' && log.push(t | 0)); t += 1 / 30; }
  return { w, t, log }; }
for (const [id, t] of Object.entries(TYPES)) if (!t[2].every((p) => p.length >= 5)) throw id;
if (process.argv[1].endsWith('sim.mjs')) {
  for (let s = 0; s < 4; s++) for (const k of [0.3, 0.7, 1]) { const { w, t, log } = play(s, {}, k); const tot = w.items.length + w.n; console.log(STAGES[s].name, '腕', k, '|', w.n + '/' + w.total, 'こ', 'Lv', w.lv, '半径', w.r.toFixed(1), 'パワー', Math.round(w.pow), '時間', t.toFixed(0), 'レベル時刻', log.join(',')); }
  for (const k of [0.35, 0.7]) { let coin = 0, s = 0, runs = 0; const up = { size: 0, speed: 0, pull: 0, time: 0, power: 0 }, o = []; while (s < 12 && runs < 60) { runs++; const { w } = play(s, up, k, runs), dmg = w.pow * 1.15, hp = bossHp(s), win = dmg >= hp; coin += Math.round(coinBase(s) * Math.min(1.5, 0.35 + dmg / hp * 0.65)) + (win ? 20 : 0); o.push(`${s + 1}:${Math.round((dmg / hp) * 100)}%`); if (win) s++; for (;;) { const c = Object.keys(up).sort((a, b) => up[a] - up[b])[0]; if (coin < upCost(up[c])) break; coin -= upCost(up[c]); up[c]++; } } console.log('腕', k, runs, '回で', s, 'ステージ', JSON.stringify(up), o.join(' ')); }
}
