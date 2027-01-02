// ボールの物理（描画なし・Nodeでも動く）
import { HOLES } from './holes.js';
export const R = 0.5, G = 20, CUP = 1.15, SEA = -1.5, DEEP = -8, CELL = 0.75, MARGIN = 24;
export const LOFT = [{ ang: 0.02, v: 21 }, { ang: 0.66, v: 32 }, { ang: 1.05, v: 29 }];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = ss(0, 1, x - i), v = ss(0, 1, z - j); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const FRIC = { green: 2.6, fair: 4, rough: 8, sand: 17 }, BOUNCE = { green: 0.34, fair: 0.45, rough: 0.28, sand: 0.05 };

export class World {
  constructor(i) {
    const h = (this.def = HOLES[i]); this.void = h.theme === 'neon'; this.t = 0;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const s of h.segs) for (const [x, z, , w] of s) { x0 = Math.min(x0, x - w); x1 = Math.max(x1, x + w); z0 = Math.min(z0, z - w); z1 = Math.max(z1, z + w); }
    this.x0 = x0 - MARGIN; this.z0 = z0 - MARGIN; this.nx = Math.ceil((x1 - x0 + MARGIN * 2) / CELL) + 1; this.nz = Math.ceil((z1 - z0 + MARGIN * 2) / CELL) + 1;
    this.H = new Float32Array(this.nx * this.nz); this.cupY = this.path(h.cup[0], h.cup[1]).y;
    for (let b = 0; b < this.nz; b++) for (let a = 0; a < this.nx; a++) this.H[b * this.nx + a] = this.raw(this.x0 + a * CELL, this.z0 + b * CELL);
    this.cup = { x: h.cup[0], z: h.cup[1], y: this.height(h.cup[0], h.cup[1]) };
    this.reset();
  }
reset() {
    const D = this.def.obj, air = (o) => { const y = this.height(o.x, o.z) + R + (o.t === 'cannon' ? 2.4 : 0), ty = this.height(o.to[0], o.to[1]) + R, T = o.t === 'cannon' ? 2.5 : (o.p + Math.sqrt(Math.max(1, o.p * o.p - 2 * G * (ty - y)))) / G; return { y, T, v: [(o.to[0] - o.x) / T, o.t === 'cannon' ? (ty - y) / T + (G * T) / 2 : o.p, (o.to[1] - o.z) / T] }; };
    this.obj = D.map((o, id) => {
      const q = { ...o, id, cd: 0, off: 0 }; if (q.to && q.t !== 'warp') q.air = air(q);
      if (q.on) { const s = D.find((e) => e.t === q.on), a = air(s), t = a.T * q.k; q.x = s.x + a.v[0] * t; q.z = s.z + a.v[2] * t; q.y = a.y + a.v[1] * t - (G * t * t) / 2; q.a = Math.atan2(-a.v[0], -a.v[2]); q.soft = 1; q.gy = this.height(q.x, q.z); return q; } // 飛ぶ道すじの上に置く
      const g = this.height(o.x, o.z); q.gy = g; q.y = o.t === 'coin' ? (o.air ? o.y : g + o.y) : o.t === 'ring' ? o.y : g + (o.up ? 1.8 : 0); return q; });
  }
  // 次にねらう場所と、カップまでののこり
  target(x, z) {
    const S = this.def.segs, k = S.indexOf(this.path(x, z).s), W = this.def.way[k]; let i = 0;
    while (i < W.length - 1) { const a = W[i], b = W[i + 1], ax = a[0] - x, az = a[1] - z; if (Math.hypot(ax, az) < 7 || ax * (b[0] - a[0]) + az * (b[1] - a[1]) < 0) i++; else break; }
    const c = this.def.cup; if (Math.hypot(c[0] - x, c[1] - z) < 20) return { x: c[0], z: c[1] }; return { x: W[i][0], z: W[i][1] };
  }
  left(x, z) { const S = this.def.segs, c = this.def.cup, k = S.indexOf(this.path(x, z).s), W = this.def.way[k], t = this.target(x, z); let i = W.findIndex((q) => q[0] === t.x && q[1] === t.z), L = Math.hypot(t.x - x, t.z - z); if (i < 0) return L; for (; i < W.length - 1; i++) L += Math.hypot(W[i + 1][0] - W[i][0], W[i + 1][1] - W[i][1]); const e = W[W.length - 1]; return e[0] === c[0] && e[1] === c[1] ? L : L + 15 + (S.length - 1 - k) * 15; }
  // いちばん近い道までの距離（マイナスなら道の中）と、道の高さ
  path(x, z) { let best = { d: 1e9, y: 0 }; for (const s of this.def.segs) for (let i = 0; i < s.length - 1; i++) { const [ax, az, ay, aw] = s[i], [bx, bz, by, bw] = s[i + 1], dx = bx - ax, dz = bz - az, k = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1), d = Math.hypot(x - ax - dx * k, z - az - dz * k) - lerp(aw, bw, k); if (d < best.d) best = { d, y: lerp(ay, by, ss(0, 1, k)), s }; } return best; }
  raw(x, z) {
    let top = DEEP; for (const s of this.def.segs) { let d = 1e9, y = 0, wy = 0, W = 0; for (let i = 0; i < s.length - 1; i++) { const [ax, az, ay, aw] = s[i], [bx, bz, by, bw] = s[i + 1], dx = bx - ax, dz = bz - az, k = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1), q = Math.hypot(x - ax - dx * k, z - az - dz * k) - lerp(aw, bw, k), w = Math.exp(-Math.max(0, q + 12) * 0.9); wy += lerp(ay, by, k) * w; W += w; d = Math.min(d, q); } if (W < 1e-20) continue; y = wy / W;
      const edge = this.void ? 1.2 : 3.2 + noise(x * 0.16, z * 0.16) * 3, fall = this.void ? 1.6 : 4; let h = y + ss(0, edge, d) * (noise(x * 0.3 + 9, z * 0.3) * 1.2 - 0.3) * (this.void ? 0.5 : 1); h = lerp(h, DEEP, ss(edge, edge + fall + (y > 4 ? 1 : 0), d)); top = Math.max(top, h); }
    const c = this.def.cup, r = Math.hypot(x - c[0], z - c[1]); if (top > DEEP + 0.5) for (const m of this.def.mods) { const q = Math.hypot(x - m.x, z - m.z) / m.r; if (q >= 1) continue; const k = (1 - q * q) ** 2; top += m.t === 'hill' ? m.h * k : m.t === 'bowl' ? -m.h * k : -0.55 * ss(1, 0.65, q); }
    if (r < 11) top = lerp(this.cupY + 0.011 * r * r, top, ss(7, 11, r)); // グリーンはカップに向かってすり鉢
    return top;
  }
  height(x, z) { const a = (x - this.x0) / CELL, b = (z - this.z0) / CELL, i = Math.floor(a), j = Math.floor(b); if (i < 0 || j < 0 || i >= this.nx - 1 || j >= this.nz - 1) return DEEP; const u = a - i, v = b - j, H = this.H, n = this.nx, k = j * n + i; return (H[k] * (1 - u) + H[k + 1] * u) * (1 - v) + (H[k + n] * (1 - u) + H[k + n + 1] * u) * v; }
  normal(x, z) { const e = 0.4, a = this.height(x - e, z) - this.height(x + e, z), b = this.height(x, z - e) - this.height(x, z + e), l = Math.hypot(a, 2 * e, b); return [a / l, (2 * e) / l, b / l]; }
  surf(x, z) { const c = this.def.cup; if (Math.hypot(x - c[0], z - c[1]) < 9) return 'green'; for (const m of this.def.mods) if (m.t === 'sand') { const a = Math.atan2(z - m.z, x - m.x); if (Math.hypot(x - m.x, z - m.z) < m.r * (0.9 + 0.1 * Math.sin(a * 3 + m.x))) return 'sand'; } return this.path(x, z).d < 0 ? 'fair' : 'rough'; }
  ball(x = 0, z = 0) { return { x, z, y: this.height(x, z) + R, vx: 0, vy: 0, vz: 0, on: true, rest: true, still: 0, in: false, steer: 0, hold: 0, gnd: true, lie: [x, z] }; }
  shoot(b, yaw, p, loft, just = 1) { const L = LOFT[loft], v = L.v * p ** (loft ? 0.85 : 1.25) * just, c = Math.cos(L.ang); b.lie = [b.x, b.z]; b.vx = -Math.sin(yaw) * v * c; b.vz = -Math.cos(yaw) * v * c; b.vy = Math.sin(L.ang) * v; b.rest = false; b.still = 0; b.age = 0; b.lob = false; b.turbo = true; if (loft) b.y += 0.05; }
  turbo(b) { if (!b.turbo || b.rest || b.hold > 0) return false; b.turbo = false; const s = Math.hypot(b.vx, b.vz) || 1, k = (s + 13) / s; b.vx *= k; b.vz *= k; if (!b.gnd) b.vy = Math.max(b.vy, 0) + 6; return true; }
  place(b, x, z) { Object.assign(b, { x, z, y: this.height(x, z) + R, vx: 0, vy: 0, vz: 0, rest: true, hold: 0, still: 0 }); }

  // ev(type, data) で出来事を知らせる。dry=true は予測線用（しかけを消費しない）
  step(b, dt, ev = () => {}, dry = false) {
    if (b.in || b.rest || !b.on) return; b.age = (b.age || 0) + dt;
    if (b.hold > 0) { b.hold -= dt; if (b.hold <= 0) { Object.assign(b, { vx: b.go[0], vy: b.go[1], vz: b.go[2] }); b.y += 1.2; b.gnd = false; b.lob = b.kind === 'cannon'; ev(b.kind === 'cannon' ? 'fire' : 'warpout', b); } return; }
    b.vy -= G * dt; const sp0 = Math.hypot(b.vx, b.vz);
    if (!b.gnd && b.steer && sp0 > 2) { const k = (b.steer * 11 * dt) / sp0; const vx = b.vx, vz = b.vz; b.vx += -vz * k; b.vz += vx * k; }
    const f = b.lob ? 1 : 1 - 0.05 * dt; b.vx *= f; b.vz *= f; const px = b.x, py = b.y, pz = b.z; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
    const h = this.height(b.x, b.z), was = b.gnd; b.gnd = false;
    if (h > DEEP + 0.3 && b.y - R <= h + (was && b.vy < 1 ? 0.04 : 0) && (this.void || h > SEA - 0.3)) {
      const n = this.normal(b.x, b.z), vn = b.vx * n[0] + b.vy * n[1] + b.vz * n[2], s = this.surf(b.x, b.z); b.surf = s; if (b.y - R < h) b.y = h + R;
      if (vn < 0) { const hard = -vn > 2.2, e = hard ? BOUNCE[s] : 0; for (const [k, i] of [['vx', 0], ['vy', 1], ['vz', 2]]) b[k] -= (1 + e) * vn * n[i]; if (hard) { const q = (s === 'sand' ? 0.45 : s === 'rough' ? 0.72 : 0.86) * (b.lob ? 0.36 : 1); b.lob = false; /* 大砲のあとは着地で勢いを殺す */ b.vx *= q; b.vz *= q; ev('land', { v: -vn, s }); } }
      b.gnd = true; const v = Math.hypot(b.vx, b.vy, b.vz), q = Math.max(0, v - FRIC[s] * dt) / (v || 1); b.vx *= q; b.vy *= q; b.vz *= q;
      const pull = G * Math.hypot(n[0], n[2]); if (v < 0.5 && pull < FRIC[s] * 1.15) { b.still += dt; if (b.still > 0.2) { b.vx = b.vy = b.vz = 0; b.rest = true; ev('rest', b); return; } } else b.still = 0;
    }
    if (b.y < (this.void ? -11 : SEA)) { b.rest = true; b.vx = b.vy = b.vz = 0; ev('out', { x: b.x, y: b.y, z: b.z }); return; }
    if (b.age > 16 && b.gnd) { b.rest = true; b.vx = b.vy = b.vz = 0; ev('rest', b); return; }
    // ふちの壁（低いので、飛べば越えられる）
    if (this.def.wall && b.y - R - h < 1.6) { const q = this.path(b.x, b.z); if (q.d > -R && q.d < 1.2) { const e = 0.3, gx = this.path(b.x + e, b.z).d - this.path(b.x - e, b.z).d, gz = this.path(b.x, b.z + e).d - this.path(b.x, b.z - e).d, l = Math.hypot(gx, gz) || 1, nx = gx / l, nz = gz / l, v = b.vx * nx + b.vz * nz; b.x -= nx * (q.d + R); b.z -= nz * (q.d + R); if (v > 0) { b.vx -= 1.75 * v * nx; b.vz -= 1.75 * v * nz; if (v > 2) ev('wall', { x: b.x, y: b.y, z: b.z, v }); } } }
    // カップ
    const c = this.cup, dx = c.x - b.x, dz = c.z - b.z, d = Math.hypot(dx, dz), low = b.y - R - c.y;
    if (low < 1 && d < 3.4 && b.gnd) { const sp = Math.hypot(b.vx, b.vz); if (sp < 11) { const k = ((1 - d / 3.4) * 16 + 2) * dt / (d || 1); b.vx += dx * k; b.vz += dz * k; b.still = 0; } }
    if (low < 0.7 && low > -1 && d < CUP && Math.hypot(b.vx, b.vz) < 15) { b.in = true; b.vx = b.vy = b.vz = 0; ev('cup', b); return; }
    if (d < 0.5 && low < 6.5 && low > 0 && !b.pin) { b.pin = 1; b.vx *= 0.12; b.vz *= 0.12; b.vy = Math.min(b.vy, 0) * 0.5; ev('pin', b); } else if (d > 1.5) b.pin = 0;
    this.objects(b, px, py, pz, ev, dry);
  }
  objects(b, px, py, pz, ev, dry) {
    for (const o of this.obj) {
      if (o.off) continue; const dx = b.x - o.x, dz = b.z - o.z; if (dx * dx + dz * dz > 64) continue; const d = Math.hypot(dx, dz), dy = b.y - o.y, sp = Math.hypot(b.vx, b.vz), cool = this.t < o.cd;
      switch (o.t) {
        case 'coin': if (!dry && d < 1.5 && Math.abs(dy) < 1.6) { o.off = 1; ev('coin', o); } break;
        case 'bumper': if (d < 1.4 + R && dy < 2.4) { const k = 1 / (d || 1), v = Math.max(13, sp * 0.95), nx = dx * k, nz = dz * k, dot = b.vx * nx + b.vz * nz; b.x = o.x + nx * (1.42 + R); b.z = o.z + nz * (1.42 + R); let rx = b.vx - 2 * Math.min(0, dot) * nx + nx * 5, rz = b.vz - 2 * Math.min(0, dot) * nz + nz * 5; const q = v / (Math.hypot(rx, rz) || 1); b.vx = rx * q; b.vz = rz * q; if (b.gnd) b.vy = 3.5; b.still = 0; if (!dry) ev('bumper', o); } break;
        case 'spring': if (d < 2.1 && dy < 1.3 && b.vy <= 1 && !cool) { b.vy = o.p; if (o.to) { b.x = o.x; b.z = o.z; b.y = this.height(o.x, o.z) + R; [b.vx, b.vy, b.vz] = o.air.v; } const k = Math.max(1, 9 / (sp || 1)); if (sp > 0.5 && !o.to) { b.vx *= k; b.vz *= k; } b.gnd = false; if (!dry) { o.cd = this.t + 0.3; ev('spring', o); } } break;
        case 'boost': { const s = Math.sin(o.a), c = Math.cos(o.a), u = -dx * s - dz * c, w = dx * c - dz * s; if (Math.abs(u) < 3 && Math.abs(w) < 2.2 && dy < 1.6 && !cool) { const v = clamp(-(b.vx * s + b.vz * c) + 12, 27, 36); b.vx = -s * v - w * c * 1.5; b.vz = -c * v + w * s * 1.5; b.still = 0; if (dry) return; o.cd = this.t + 0.6; ev('boost', o); } break; }
        case 'ring': { const s = Math.sin(o.a), c = Math.cos(o.a), a0 = -(px - o.x) * s - (pz - o.z) * c, a1 = -dx * s - dz * c; if (a0 * a1 <= 0 && a0 !== a1 && Math.hypot(dx * c - dz * s, dy) < 2.7 && !cool) { const k = Math.min(1.22, 38 / (sp || 1)); if (!o.soft) { if (k > 1) { b.vx *= k; b.vz *= k; } b.vy += 2.5; } if (!dry) { o.cd = this.t + 0.6; ev('ring', o); } } break; }
        case 'crate': if (Math.abs(dx) < 0.9 + R && Math.abs(dz) < 0.9 + R && Math.abs(dy - 0.9) < 0.9 + R && !dry) { if (Math.hypot(sp, b.vy) > 5) { o.off = 1; b.vx *= 0.9; b.vz *= 0.9; ev('crate', o); } else { b.vx = Math.sign(dx) * 2; b.vz = Math.sign(dz) * 2; b.x += b.vx * 0.05; b.z += b.vz * 0.05; } } break;
        case 'tnt': if (d < 1 + R && dy < 2 && !dry) { o.off = 1; const c = this.cup, tx = c.x - b.x, tz = c.z - b.z, L = Math.hypot(tx, tz) || 1, k = Math.min(20, 6 + L * 0.42); b.vx = (tx / L) * k; b.vz = (tz / L) * k; b.vy = 14; b.gnd = false; ev('tnt', o); } break; // 爆風はカップのほうへ
        case 'mill': { const s = Math.sin(o.a), c = Math.cos(o.a), a = -dx * s - dz * c, u = dx * c - dz * s, v = b.y - (o.y + 5); if (Math.abs(a) < 0.5 + R && Math.hypot(u, v) < 4.9 && Math.hypot(u, v) > 0.6 && !cool && !dry) { const q = (((Math.atan2(v, u) - this.t * o.w) % 1.5708) + 1.5708) % 1.5708, k = Math.min(q, 1.5708 - q); if (k < 0.17) { const t = Math.atan2(v, u), vt = o.w * Math.hypot(u, v) * 2; const along = -b.vx * s - b.vz * c; b.vx += s * along * 1.6 + c * -Math.sin(t) * vt; b.vz += c * along * 1.6 - s * -Math.sin(t) * vt; b.vy += 5; o.cd = this.t + 0.5; ev('hit', o); } } break; }
        case 'bar': { if (dy > 1.9 || dry) break; const t = this.t * o.w, ux = Math.cos(t), uz = Math.sin(t), k = clamp(dx * ux + dz * uz, -o.l, o.l), ex = dx - ux * k, ez = dz - uz * k, e = Math.hypot(ex, ez); if (e < 0.45 + R && !cool) { const nx = ex / (e || 1), nz = ez / (e || 1), bar = [-uz * k * o.w, ux * k * o.w], rel = (b.vx - bar[0]) * nx + (b.vz - bar[1]) * nz; b.x += nx * (0.46 + R - e); b.z += nz * (0.46 + R - e); if (rel < 0) { b.vx -= 1.8 * rel * nx; b.vz -= 1.8 * rel * nz; b.vx += nx * 3; b.vz += nz * 3; b.vy += 2; } o.cd = this.t + 0.12; ev('hit', o); } break; }
        case 'warp': case 'cannon': if (d < 4.5 && b.gnd && sp < 14 && !cool) { const k = (14 * 1) / 120 / (d || 1); b.vx -= dx * k; b.vz -= dz * k; b.still = 0; } if (d < 1.9 && dy < 2 && !cool && !dry) {
          b.kind = o.t; b.hold = o.t === 'cannon' ? 0.9 : 0.5; b.gnd = false; o.cd = this.t + 2; b.still = 0;
          if (o.t === 'cannon') { b.x = o.x; b.z = o.z; b.y = o.y + 1.2; b.y = this.height(o.x, o.z) + R + 1.2; b.go = o.air.v; ev('load', o); }
          else { const v = Math.max(13, Math.min(20, sp)); b.x = o.to[0]; b.z = o.to[1]; b.y = this.height(b.x, b.z) + R; b.go = [-Math.sin(o.ya) * v, 4, -Math.cos(o.ya) * v]; ev('warp', o); }
          return; } break;
      }
    }
  }
  // ボール同士のぶつかり
  knock(list, ev) { for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { const a = list[i], b = list[j]; if (!a.on || !b.on || a.in || b.in || a.hold > 0 || b.hold > 0 || (a.rest && b.rest)) continue; const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, d = Math.hypot(dx, dy, dz); if (d >= 2 * R || d === 0) continue; const nx = dx / d, ny = dy / d, nz = dz / d, rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny + (a.vz - b.vz) * nz, push = (2 * R - d) / 2 + 0.002; a.x -= nx * push; a.z -= nz * push; b.x += nx * push; b.z += nz * push; if (rel <= 0) continue; const k = rel * 0.97; a.vx -= k * nx; a.vz -= k * nz; b.vx += k * nx; b.vz += k * nz; b.vy += Math.min(4, k * 0.2); for (const q of [a, b]) if (q.rest) { q.rest = false; q.age = 0; q.still = 0; } ev('knock', { x: a.x + dx / 2, y: a.y, z: a.z + dz / 2, v: rel }); } }
  preview(b, yaw, p, loft, n = 260) { const q = { ...b }; this.shoot(q, yaw, p, loft); q.turbo = false; const out = []; let land = null, k = 0; for (let i = 0; i < n * 4 && !q.rest && !q.in && !(q.hold > 0); i++) { this.step(q, 1 / 120, (t, e) => { if (t === 'land' && !land) land = [q.x, q.y, q.z]; if (t === 'out') land = null; }, true); if (i % 4 === 0) out.push([q.x, q.y, q.z]); if (land && ++k > 40) break; if (!loft && i > 150) break; } return { pts: out, land, inn: q.in }; }
}
