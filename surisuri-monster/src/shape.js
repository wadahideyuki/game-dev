// 指で描いた形を見分ける: ばつ(2本) / さんかく / しかく / ほし(一筆書き)
// 角の数と、1周でどれだけ曲がったかで判定するので、向き・大きさ・描き始めの場所・回る向きは自由
// v: 威力（攻撃力の倍率）。heal / shield は特別な効果
export const SHAPES = {
  cross: { move: 'クロス スラッシュ', how: 'ばつを かけ！', v: 3.4, color: '#ff7a5a' },
  vee: { move: 'ブイ スラッシュ', how: 'ブイを かけ！', v: 3, color: '#ffb02e' },
  maru: { move: 'まんまる バリア', how: 'まるを ひとつ かけ！', v: 1.5, color: '#7df0c8', shield: 1 },
  tri: { move: 'トライ ブレイク', how: 'さんかくを かけ！', v: 6.2, color: '#7dff8a' },
  zed: { move: 'ゼット ブレード', how: 'ゼットを かけ！', v: 5, color: '#c49bff' },
  heart: { move: 'ハート ヒール', how: 'ハートを かけ！', v: 2.5, color: '#ff7ab8', heal: 0.22 },
  sq: { move: 'キューブ プレス', how: 'しかくを かけ！', v: 8.5, color: '#6fd0ff' },
  inf: { move: 'むげん サイクロン', how: 'よこむきの 8を かけ！', v: 10.5, color: '#8ff0ff' },
  star: { move: 'スター メテオ', how: 'ひとふでで ほし！', v: 12.5, color: '#ffd23c' },
};
const poly = (n, skip, a0) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((i * skip) / n) * Math.PI * 2; return [Math.cos(a), Math.sin(a)]; });
// お手本の線（1が外側の半径、yは下が正）。ばつは2本
export const PATHS = { cross: [[[-0.75, -0.75], [0.75, 0.75]], [[0.75, -0.75], [-0.75, 0.75]]], tri: [poly(3, 1, -Math.PI / 2)], sq: [poly(4, 1, -Math.PI * 0.75)], star: [poly(5, 2, -Math.PI / 2)],
  vee: [[[-0.7, -0.75], [0, 0.8], [0.7, -0.75]]], zed: [[[-0.75, -0.75], [0.75, -0.75], [-0.75, 0.75], [0.75, 0.75]]], maru: [poly(28, 1, -Math.PI / 2)],
  heart: [Array.from({ length: 41 }, (_, i) => { const t = (i / 40) * Math.PI * 2; return [Math.sin(t) ** 3 * 0.95, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17]; })],
  inf: [Array.from({ length: 41 }, (_, i) => { const t = (i / 40) * Math.PI * 2 + Math.PI / 2, d = 1 + Math.sin(t) ** 2; return [(1.05 * Math.cos(t)) / d, (1.5 * Math.sin(t) * Math.cos(t)) / d]; })] };
// アイコンやマーク用のSVGパス
export const svgPath = (k, r) => PATHS[k].map((l) => l.map((p, i) => (i ? 'L' : 'M') + (p[0] * r).toFixed(1) + ' ' + (p[1] * r).toFixed(1)).join('')).join('');
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), D = 180 / Math.PI;
function resample(p, n) {
  let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
  const s = L / (n - 1), o = [p[0]]; let d = 0, a = p[0];
  for (let i = 1; i < p.length; ) { const b = p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d + l >= s && l > 0) { const t = (s - d) / l; a = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; o.push(a); d = 0; } else { d += l; a = b; i++; } }
  while (o.length < n) o.push(p[p.length - 1]); return o.slice(0, n);
}
export function closedShape(raw, U) {
  if (raw.length < 8) return null; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of raw) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const w = x1 - x0, h = y1 - y0, dg = Math.hypot(w, h); if (dg < U * 0.16 || Math.min(w, h) / Math.max(w, h) < 0.28) return null;
  // 描き終わりが始点を通りすぎたぶんは切り、少し足りないぶんはつなぐ
  let p = resample(raw, 96); const s = p[0]; let best = 95, bd = 1e9; for (let i = 78; i < 96; i++) { const d = Math.hypot(p[i][0] - s[0], p[i][1] - s[1]); if (d < bd - dg * 0.01) { bd = d; best = i; } }
  if (bd > dg * 0.3) return null; p = resample([...p.slice(0, best + 1), s], 97).slice(0, 96); const N = 96, K = 5, T = [];
  for (let i = 0; i < N; i++) { const a = p[(i - K + N) % N], b = p[i], c = p[(i + K) % N]; T.push(wrap(Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0])) * D); }
  let sum = 0; for (const t of T) sum += t / K; const sg = Math.sign(sum), tot = Math.abs(sum), C = [];
  for (let i = 0; i < N; i++) { const v = T[i] * sg; if (v < 46) continue; let top = true; for (let j = 1; j <= 6; j++) if (T[(i + j) % N] * sg > v || T[(i - j + N) % N] * sg >= v) { top = false; break; } if (top) C.push(v); }
  let pos = 0, neg = 0, cusp = -1, cv = -34; for (let i = 0; i < N; i++) { const v = T[i] * sg; if (v > 0) pos += v / K; else neg -= v / K; if (v < cv) { cv = v; cusp = i; } }
  const sharp = Math.max(...T.map(Math.abs)); if (tot < 150 && pos > 170 && neg > 170) return sharp < 75 ? 'inf' : null; // 右回りと左回りが半分ずつ＝8の字
  const area = () => { let A = 0, L = 0; for (let i = 0; i < N; i++) { const a = p[i], b = p[(i + 1) % N]; A += (a[0] * b[1] - b[0] * a[1]) / 2; L += Math.hypot(b[0] - a[0], b[1] - a[1]); } return (12.57 * Math.abs(A)) / (L * L); };
  { // ハート: 上のまんなかがへこみ、いちばん下がまんなかにある
    const cx = (x0 + x1) / 2, top = (a, b) => p.reduce((m, q) => (q[0] >= a && q[0] <= b ? Math.min(m, q[1]) : m), 1e9), low = p.reduce((a, b) => (b[1] > a[1] ? b : a)), dent = top(cx - w * 0.07, cx + w * 0.07) - Math.max(top(x0, cx - w * 0.1), top(cx + w * 0.1, x1));
    const hole = cusp >= 0 && p[cusp][1] < (y0 + y1) / 2 && Math.abs(p[cusp][0] - cx) < w * 0.25; if ((hole || dent > h * 0.06) && dent < h * 0.6 && C.length < 5 && area() > 0.42 && tot > 200 && tot < 500 && Math.abs(low[0] - cx) < w * 0.3) return 'heart'; }
  const n = C.length, min = Math.min(...C), corner = C.reduce((a, b) => a + b, 0);
  if (n === 5 && tot > 560 && tot < 880 && min > 85) return 'star';
  if (tot < 250 || tot > 470) return null;
  if (area() < 0.3) return null; // ほそながい＝こすっただけ
  if (n === 0 && Math.min(w, h) / Math.max(w, h) > 0.55) return 'maru';
  if (n === 3 && corner > 245 && min > 60) return 'tri'; if (n === 4 && corner > 235) return 'sq'; return null;
}
// 開いた形: ブイ(角1つ) / ゼット(逆向きの角2つ)
export function openShape(raw, U) {
  if (raw.length < 6) return null; const N = 64, K = 5, p = resample(raw, N), C = []; const T = p.map((b, i) => { if (i < K || i >= N - K) return 0; const a = p[i - K], c = p[i + K]; return wrap(Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0])) * D; });
  for (let i = K; i < N - K; i++) { const v = Math.abs(T[i]); if (v < 50) continue; let top = true; for (let j = 1; j <= 6; j++) if (Math.abs(T[i + j] || 0) > v || Math.abs(T[i - j] || 0) >= v) { top = false; break; } if (top) C.push(i); }
  if (C.length < 1 || C.length > 2) return null; const k = [0, ...C, N - 1], legs = []; for (let i = 1; i < k.length; i++) { const a = p[k[i - 1]], b = p[k[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let t = 0; for (let j = k[i - 1]; j < k[i]; j++) t += Math.hypot(p[j + 1][0] - p[j][0], p[j + 1][1] - p[j][1]); if (l / t < 0.86 || l < U * 0.09) return null; legs.push({ l, a: Math.atan2(b[1] - a[1], b[0] - a[0]) }); }
  const turn = legs.slice(1).map((g, i) => wrap(g.a - legs[i].a) * D), L = legs.map((g) => g.l); if (Math.min(...L) / Math.max(...L) < 0.35) return null;
  if (turn.length === 1) return Math.abs(turn[0]) > 75 && Math.abs(turn[0]) < 160 ? 'vee' : null;
  return turn[0] * turn[1] < 0 && Math.abs(Math.sin(legs[0].a)) < 0.62 && Math.abs(Math.sin(legs[2].a)) < 0.62 && turn.every((t) => Math.abs(t) > 80 && Math.abs(t) < 163) ? 'zed' : null;
}
export class Ink {
  constructor() { this.pts = []; this.last = null; this.live = false; }
  start(x, y) { this.pts = [[x, y, performance.now()]]; this.live = true; this.t = 0; this.rub = false; this.cor = 0; this.ci = 0; this.len = 0; }
  add(x, y, U) { // 描いている途中: 角の数と、往復こすり(ほぼ真後ろへの折り返し)かどうかを見ておく
    if (!this.live) return; const P = this.pts, q = P[P.length - 1], d = Math.hypot(x - q[0], y - q[1]); if (d < Math.max(5, U * 0.012)) return; P.push([x, y, performance.now()]); this.len += d; const n = P.length - 1, k = 4;
    if (n - this.ci >= 5 && n >= k * 2) { const a = P[n - 2 * k], b = P[n - k], t = Math.abs(wrap(Math.atan2(y - b[1], x - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]))) * D; if (t > 50) { this.ci = n; this.cor++; if (t > 163) this.rub = true; } }
    if (P.length > 900) this.rub = true;
  }
  get drawing() { return this.live && !this.rub && this.cor > 0 && this.t < 4; }
  end(now, U) { // 指をはなしたとき
    if (!this.live) return null; this.live = false; const P = this.pts, a = P[0], b = P[P.length - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (l > U * 0.14 && l / this.len > 0.88) { const o = this.last; this.last = { a, b, l, t: now }; if (o && now - o.t < 1.5 && crossed(o, this.last)) { this.last = null; return 'cross'; } return null; }
    this.last = null; return closedShape(P, U) || openShape(P, U);
  }
  cancel() { this.live = false; this.pts = []; this.last = null; }
}
function crossed(p, q) { // 2本の線が、真ん中あたりで交わっているか（少し届かなくてもよい）
  const rx = p.b[0] - p.a[0], ry = p.b[1] - p.a[1], sx = q.b[0] - q.a[0], sy = q.b[1] - q.a[1], c = rx * sy - ry * sx; if (Math.abs(c) / (p.l * q.l) < 0.5) return false;
  const dx = q.a[0] - p.a[0], dy = q.a[1] - p.a[1], t = (dx * sy - dy * sx) / c, u = (dx * ry - dy * rx) / c; return t > 0 && t < 1 && u > 0 && u < 1 || (t > -0.12 && t < 1.12 && u > -0.12 && u < 1.12);
}
