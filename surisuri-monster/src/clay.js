// 球の表面を「頭・腕・足・しっぽ・胴」に割り当て、育ち具合から体を組み立てる。
// 指でこすった変形(off)はその上に重なって、自分だけの形として残る
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeSkin, makeFur, SHELLS, MATS } from './skin.js';
import { PARTS, GROW, PART } from './species.js';
import { makeEye, makeMouth } from './creature.js';

const v = new THREE.Vector3(), n = new THREE.Vector3(), q = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1);
const { lerp, clamp, smoothstep: ss } = THREE.MathUtils;
const LUT = 20;
// 球の上でそれぞれの部位になる範囲（中心の向き a と角度 w）。r は手足の向きの基準
const REGION = {
  head: { a: [0, 1, 0], w: 1.0, r: [0, 0, 1] },
  arm: { a: [0.98, 0.1, 0.12], w: 0.5, r: [0, 1, 0] },
  leg: { a: [0.46, -0.87, 0.06], w: 0.45, r: [0, 0, 1] },
  tail: { a: [0, -0.3, -0.95], w: 0.5, r: [1, 0, 0] },
};
for (const k in REGION) { const R = REGION[k]; R.A = new THREE.Vector3(...R.a).normalize(); R.U = new THREE.Vector3(...R.r).addScaledVector(R.A, -R.A.dot(new THREE.Vector3(...R.r))).normalize(); R.V = new THREE.Vector3().crossVectors(R.A, R.U); }
const HEAD_ARC = 2.45, NECK = 0.3;

export class Clay {
  constructor() {
    let g = new THREE.IcosahedronGeometry(1, 36); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4);
    this.geo = g; this.pos = g.attributes.position.array; const N = (this.count = this.pos.length / 3);
    this.rest = new Float32Array(this.pos); this.off = new Float32Array(N * 3); this.idx = g.index.array;
    g.setAttribute('rest', new THREE.BufferAttribute(this.rest, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.pos), 3)); this.nor = g.attributes.normal.array;
    // limb: x=部位(0胴 1頭 2腕 3足 4しっぽ, 負は左) y=先端からの割合
    this.limbW = new Float32Array(N * 2); g.setAttribute('limb', new THREE.BufferAttribute(this.limbW, 2));
    this.reg = new Int8Array(N); this.s = new Float32Array(N); this.cs = new Float32Array(N); this.sn = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      v.fromArray(this.rest, i * 3); const sx = v.x < 0 ? -1 : 1; v.x = Math.abs(v.x);
      PARTS.forEach((p, j) => { const R = REGION[p], t = Math.acos(clamp(v.dot(R.A), -1, 1)); if (t >= R.w) return; const a = v.dot(R.U), b = v.dot(R.V), l = Math.hypot(a, b) || 1; this.reg[i] = j + 1; this.s[i] = 1 - t / R.w; this.cs[i] = l < 1e-5 ? 1 : a / l; this.sn[i] = b / l; this.limbW[i * 2] = (j + 1) * (p === 'arm' || p === 'leg' ? sx : 1); this.limbW[i * 2 + 1] = this.s[i]; });
    }
    for (const a of ['position', 'normal']) g.attributes[a].setUsage(THREE.DynamicDrawUsage);
    this.buildNeighbours();
    this.mat = makeSkin(MATS[0], { sphereRest: true }); this.lidMat = makeSkin(MATS[0]); this.mat.userData.body = 1;
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
    this.fur = new THREE.InstancedMesh(g, makeFur(this.mat.userData.u), SHELLS); for (let i = 0; i < SHELLS; i++) this.fur.setMatrixAt(i, new THREE.Matrix4()); this.fur.frustumCulled = false; this.fur.visible = false; this.mesh.add(this.fur); this.furT = 0; this.ch = this.chT = 0; this.gk = 1; this.box = this.boxT = 0; this.dr = this.drT = 0; this.headC = new THREE.Vector3(); this.headR = 0.47;
    this.group = new THREE.Group(); this.group.add(this.mesh);
    this.eyes = [-1, 1].map((s) => { const e = makeEye(0.17, '#ffb41f', this.lidMat); this.mesh.add(e); return { obj: e, i: this.headVert(1.22, s * 0.6), s }; });
    this.mouth = { obj: makeMouth(0.19), i: this.headVert(1.86, 0) }; this.mesh.add(this.mouth.obj);
    this.tips = { armR: this.limbVert('arm', 1, 0, 1), armL: this.limbVert('arm', 1, 0, -1), legR: this.limbVert('leg', 0.8, 0, 1), legL: this.limbVert('leg', 0.8, 0, -1), tail: this.limbVert('tail', 1, 0, 1) };
    this.g = Object.fromEntries(GROW.map((p) => [p, 0])); this.gT = { ...this.g }; this.fist = this.fistT = 0; this.jaw = 1; this.st = Object.fromEntries(GROW.map((p) => [p, 0])); this.stT = { ...this.st };
    this.limb = { head: 0, armR: 0, armL: 0, tail: 0, legR: 0, legL: 0 };
    this.list = new Int32Array(N); this.acc = new Float32Array(N * 3); this.lut = new Float32Array((LUT + 1) * 13);
    this.open = this.openT = 0; this.mouthOpen = 0.2; this.reset();
  }
  nearest(x, y, z) { const l = Math.hypot(x, y, z); let b = -9, bi = 0; for (let i = 0; i < this.count; i++) { const d = (this.rest[i * 3] * x + this.rest[i * 3 + 1] * y + this.rest[i * 3 + 2] * z) / l; if (d > b) { b = d; bi = i; } } return bi; }
  limbVert(p, s, az, side = 1) { const R = REGION[p], t = (1 - s) * R.w; v.copy(R.A).multiplyScalar(Math.cos(t)).addScaledVector(R.U, Math.sin(t) * Math.cos(az)).addScaledVector(R.V, Math.sin(t) * Math.sin(az)); return this.nearest(v.x * side, v.y, v.z); }
  // 頭の球の上の点。psi: 頭頂からの角度 / az: 正面からの左右の角度
  headVert(psi, az) { return this.limbVert('head', NECK + (1 - NECK) * (1 - psi / HEAD_ARC), az); }
  buildNeighbours() {
    const sets = Array.from({ length: this.count }, () => new Set());
    for (let i = 0; i < this.idx.length; i += 3) { const [a, b, c] = [this.idx[i], this.idx[i + 1], this.idx[i + 2]]; sets[a].add(b).add(c); sets[b].add(a).add(c); sets[c].add(a).add(b); }
    this.nStart = new Int32Array(this.count + 1); const flat = []; sets.forEach((s, i) => { this.nStart[i] = flat.length; for (const k of s) flat.push(k); }); this.nStart[this.count] = flat.length; this.nList = new Int32Array(flat);
  }
  reset() { this.off.fill(0); for (const p of GROW) this.g[p] = this.gT[p] = this.st[p] = this.stT[p] = 0; this.fist = this.fistT = 0; this.box = this.boxT = this.dr = this.drT = 0; this.ch = this.chT; this.furT = 0; this.openT = 0; this.build(); this.measure(); }
  // けいけんち → 育ち具合（はじめはぐんぐん、だんだんゆっくり）
  setGrow(parts, snap) { for (const p of GROW) { this.gT[p] = this.gk * 1.45 * (1 - Math.exp(-(parts[p] || 0) / 260)); if (snap) this.g[p] = this.gT[p]; } if (snap) { this.build(); this.measure(); } }
  buildLimb(p) { // 中心線・太さ・断面の向きをまとめて計算しておく
    const g = this.g[p], ln = 1 + 0.42 * this.st[p], th = 1 - 0.34 * this.st[p], R = REGION[p], c = (this._c ||= Array.from({ length: LUT + 1 }, () => new THREE.Vector3())), T = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), L = this.lut;
    for (let i = 0; i <= LUT; i++) { const t = i / LUT;
      if (p === 'arm') { const l = (0.34 + 0.95 * g) * ln * (1 - 0.15 * this.ch); c[i].set(0.46 + l * (t * 0.95 - t * t * 0.28), 0.16 - l * (0.12 * t + 0.34 * t * t) * (1 - 0.75 * this.ch), 0.06 + l * 0.42 * t * t); if (this.dr) { const D = this.dr; c[i].x += D * (0.12 - 0.16 * t * t) * (1 + g * 0.3); c[i].y += D * (0.1 - 0.16 * t); c[i].z += D * 0.3 * t * t * (1 + g); } }
      else if (p === 'leg') { const l = (0.7 + 0.9 * g - 0.3 * this.ch) * ln * (1 + 0.4 * this.dr) + 0.42 * this.dr; c[i].set(0.28 + 0.1 * t + 0.05 * g, -0.45 - l * t, 0.02 + 0.1 * Math.sin(t * 3.14) * g + this.dr * (0.3 * Math.sin(t * 3.6) * (1 - t * 0.55) + 0.05)); if (this.dr) c[i].x += this.dr * 0.09; }
      else { const l = (0.42 + 1.5 * g) * ln * (1 + 0.28 * this.dr); c[i].set(0, -0.28 + l * (-0.12 * Math.sin(t * 3.14) + 0.62 * t * t * t), -0.36 - l * (t - 0.24 * t * t * t)); } }
    { const tl = this.tl || 0, w = (this.tw || 1) - 1; for (const q of c) { if (p === 'arm') { q.x += 0.4 * w; q.y += tl * 0.3; } else if (p === 'leg') { q.x += 0.2 * w; q.y -= tl * 0.45; } else { q.y -= tl * 0.25; q.z -= 0.34 * w; } } } // 胴体が大きくなったぶん付け根をずらす
    for (let i = 0; i <= LUT; i++) { const t = i / LUT; T.subVectors(c[Math.min(LUT, i + 1)], c[Math.max(0, i - 1)]).normalize();
      e1.copy(R.U).addScaledVector(T, -T.dot(R.U)).normalize(); e2.crossVectors(T, e1); let r;
      if (p === 'arm') r = lerp(0.23 + 0.07 * g, 0.14 + 0.05 * g, t) + (0.05 + 0.09 * g + 0.24 * this.fist) * (1 - 0.75 * this.dr) * Math.exp(-(((t - 0.97) / 0.2) ** 2)) + 0.05 * g * Math.exp(-(((t - 0.3) / 0.16) ** 2)) + this.dr * (0.1 * Math.exp(-(((t - 0.12) / 0.18) ** 2)) + 0.045 * Math.exp(-(((t - 0.6) / 0.16) ** 2)) - 0.05 * t);
      else if (p === 'leg') r = lerp(0.29 + 0.1 * g, 0.19 + 0.05 * g, Math.min(1, t * 1.2)) + 0.04 * Math.exp(-(((t - 1) / 0.15) ** 2)) + this.dr * (0.07 * Math.exp(-(((t - 0.2) / 0.22) ** 2)) - 0.08 * ss(t, 0.35, 0.7));
      else r = lerp(0.3 + 0.07 * g + 0.1 * this.dr, 0.07 + 0.03 * g, t ** 0.85);
      if (this.ch) r = lerp(r, p === 'arm' ? 0.2 * (1 - t * 0.55) : p === 'leg' ? lerp(0.16, 0.055, Math.min(1, t * 2.2)) : 0.2 * (1 - t * 0.8), this.ch);
      r *= lerp(1, th, Math.min(1, t * 2.5));
      L.set([c[i].x, c[i].y, c[i].z, T.x, T.y, T.z, e1.x, e1.y, e1.z, e2.x, e2.y, e2.z, r], i * 13); }
  }
  build() {
    const { pos, rest, off, reg, s: S, cs, sn, lut: L, g } = this, by = [null, 'head', 'arm', 'leg', 'tail'], fat = 1 + 0.05 * (g.head + g.arm + g.leg + g.tail), gh = g.head, D = this.dr, B = this.ch, Rf = 0.47 + 0.2 * gh + 0.07 * B, Rh = Rf * (1 - 0.54 * D), hl = 1 + 0.3 * this.st.head, hw = 1 - 0.26 * this.st.head; const tb = g.body, tl = 0.62 * tb * (1 + 0.7 * this.st.body), tw = 1 + 0.42 * tb * (1 - 0.75 * this.st.body); this.tl = tl; this.tw = tw; let hy = tl * 0.55 + 0.42 + 0.1 * gh + Rh * 0.86 * hl + D * (0.5 + 0.13 * gh) - B * 0.3; const nl = 1.05 * g.neck * (1 + 0.5 * this.st.neck) * (1 + 0.15 * D), nr = (0.05 + 0.1 * g.neck) * (1 - 0.6 * this.st.neck), hz = 0.07 + 0.1 * gh + D * 0.16 + nl * (0.12 + 0.2 * D); hy += nl; this.neckL = nl; this.headC.set(0, hy + D * 0.1, hz); this.headR = Rf;
    const bx = this.box, cube = (x, y, z) => 1 + bx * (0.9 / Math.pow(Math.abs(x) ** 7 + Math.abs(y) ** 7 + Math.abs(z) ** 7, 1 / 7) - 1); // 機械系は角ばらせる
    for (let r = 0; r <= 4; r++) { const p = by[r]; if (r > 1) this.buildLimb(p);
      for (let i = 0; i < this.count; i++) { if (reg[i] !== r) continue; const k = i * 3, sx = rest[k] < 0 ? -1 : 1, x = Math.abs(rest[k]), y = rest[k + 1], z = rest[k + 2];
        const qf = bx ? cube(x, y, z) : 1; let X = x * 0.55 * fat * qf * tw, Y = y * (0.66 * fat + tl * 0.5) * qf - 0.02, W = z * (z > 0 ? 0.56 : 0.5) * fat * qf * tw; if (y < 0) { X *= 1 + 0.12 * -y * (1 - D * 2.2); W *= 1 + 0.1 * -y * (1 - D * 2); } if (B) { X *= 1 + 0.16 * B; Y *= 1 - 0.2 * B; W *= 1 + (z > 0 ? 0.12 : 0.22) * B; } if (D) { const ch = Math.exp(-(((y - 0.38) / 0.42) ** 2)); X *= 1 + 0.34 * D * ch; W *= 1 + 0.2 * D * ch * (z > 0 ? 1 : 0.5); Y += 0.1 * D * Math.max(0, y); } // ドラゴン: 厚い胸、しまった腰
        if (r) { const s = S[i]; let a, b, c, w;
          if (r === 1) { const t = s < NECK ? 0 : (s - NECK) / (1 - NECK), psi = HEAD_ARC * (1 - t), az = Math.atan2(sn[i], cs[i]), qh = bx ? cube(Math.sin(psi) * Math.sin(az), Math.cos(psi), Math.sin(psi) * Math.cos(az)) : 1, h = Math.sin(psi) * Rh * qh, f = Math.exp(-(((psi - 1.72) / 0.5) ** 2) - (az / 0.72) ** 2);
            a = Math.sin(az) * h * 1.04 * hw; b = hy + Math.cos(psi) * Rh * 0.95 * hl * qh - f * 0.03; c = hz + Math.cos(az) * h * 0.98 + f * (0.1 + 0.34 * gh) * (1 - B); a = Math.abs(a); w = ss(s, 0, NECK * 1.15);
            if (nl > 0.01 && s < NECK * 1.15) { // 首: 太さは根もとで早めにしぼり、高さはなめらかに伸ばして S字に反らせる
              const q = Math.min(1, nl * 1.6), wr = lerp(w, ss(s, 0, NECK * 0.62), q), bow = Math.sin(Math.PI * w); a += Math.abs(Math.sin(az)) * nr * bow; c += Math.cos(az) * nr * bow - bow * nl * 0.16;
              X += (a - X) * wr; Y += (b - Y) * w; W += (c - W) * lerp(w, wr, 0.5); pos[k] = X * sx + off[k]; pos[k + 1] = Y + off[k + 1]; pos[k + 2] = W + off[k + 2]; continue; } }
          else { const E = 0.74, t = Math.min(1, s / E) * LUT, j = Math.min(LUT - 1, Math.floor(t)), fr = t - j, o = j * 13, m = (d) => L[o + d] + (L[o + 13 + d] - L[o + d]) * fr, an = s > E ? ((s - E) / (1 - E)) * 1.5708 : 0, rr = m(12) * (bx ? 1 + bx * (0.92 / Math.pow(Math.abs(cs[i]) ** 7 + Math.abs(sn[i]) ** 7, 1 / 7) - 1) : 1), h = rr * Math.cos(an), f = rr * Math.sin(an) * (r === 4 ? 2.2 : r === 3 ? 0.55 : 1);
            a = m(0) + m(3) * f + (m(6) * cs[i] + m(9) * sn[i]) * h; b = m(1) + m(4) * f + (m(7) * cs[i] + m(10) * sn[i]) * h; c = m(2) + m(5) * f + (m(8) * cs[i] + m(11) * sn[i]) * h;
            if (r === 3 && cs[i] > 0) c += (1 - B * 0.8) * ss(s, 0.55, 0.78) * cs[i] * Math.cos(an) * (0.12 + 0.1 * g.leg + 0.1 * D); w = ss(s, 0, 0.3); }
          X += (a - X) * w; Y += (b - Y) * w; W += (c - W) * w; }
        pos[k] = X * sx + off[k]; pos[k + 1] = Y + off[k + 1]; pos[k + 2] = W + off[k + 2]; } }
    this.dirty = true;
  }
  normals() {
    const { pos, nor, idx } = this; nor.fill(0);
    for (let i = 0; i < idx.length; i += 3) { const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3, ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2], wx = pos[c] - pos[a], wy = pos[c + 1] - pos[a + 1], wz = pos[c + 2] - pos[a + 2], x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx;
      nor[a] += x; nor[a + 1] += y; nor[a + 2] += z; nor[b] += x; nor[b + 1] += y; nor[b + 2] += z; nor[c] += x; nor[c + 1] += y; nor[c + 2] += z; }
    for (let i = 0; i < nor.length; i += 3) { const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1; nor[i] /= l; nor[i + 1] /= l; nor[i + 2] /= l; }
  }
  // 視線にいちばん近い手前の頂点を拾う（指が太くても当たるように広めに判定）
  pick(ray) {
    const o = ray.origin, d = ray.direction, { pos, nor } = this; let best = -1, bt = 1e9, near = -1, nd = 0.3 * 0.3;
    for (let i = 0; i < this.count; i++) { const k = i * 3, x = pos[k] - o.x, y = pos[k + 1] - o.y, z = pos[k + 2] - o.z; if (nor[k] * d.x + nor[k + 1] * d.y + nor[k + 2] * d.z > 0.1) continue;
      const t = x * d.x + y * d.y + z * d.z, r = x * x + y * y + z * z - t * t; if (r < 0.0081) { if (t < bt) { bt = t; best = i; } } else if (r < nd) { nd = r; near = i; } }
    return best >= 0 ? best : near;
  }
  partOf(i) { /* どの部位でもない、おなか側は どうたい */ if (this.reg[i] === 1 && this.s[i] < NECK * 0.9) return this.rest[i * 3 + 2] < -0.3 ? 'back' : 'neck'; if (!this.reg[i] && this.rest[i * 3 + 2] < -0.35 && this.rest[i * 3 + 1] > -0.3) return 'back'; return this.reg[i] ? PARTS[this.reg[i] - 1] : 'body'; }
  // 指の跡をつける。左右対称・やりすぎない範囲で残る
  rub(c, d, R, grow) {
    const { pos, nor, off, list } = this, R2 = R * R; let m = 0;
    for (let i = 0; i < this.count; i++) { const k = i * 3, y = pos[k + 1] - c.y, z = pos[k + 2] - c.z, yz = y * y + z * z; if (yz > R2) continue; const a = Math.max(0, 1 - ((pos[k] - c.x) ** 2 + yz) / R2), b = Math.max(0, 1 - ((pos[k] + c.x) ** 2 + yz) / R2); if (!a && !b) continue; list[m++] = i;
      const A = a * a, B = b * b, s = Math.max(1, A + B), G = grow * (A + B); off[k] += (A * d.x - B * d.x + nor[k] * G) / s; off[k + 1] += ((A + B) * d.y + nor[k + 1] * G) / s; off[k + 2] += ((A + B) * d.z + nor[k + 2] * G) / s;
      const l = Math.hypot(off[k], off[k + 1], off[k + 2]), M = 0.2; if (l > M) { const f = (M + (l - M) * 0.5) / l; off[k] *= f; off[k + 1] *= f; off[k + 2] *= f; } }
    for (let j = 0; j < m; j++) { const i = list[j], k = i * 3, s = this.nStart[i], e = this.nStart[i + 1]; let x = 0, y = 0, z = 0; for (let t = s; t < e; t++) { const u = this.nList[t] * 3; x += off[u]; y += off[u + 1]; z += off[u + 2]; } const f = 0.3, w = 1 / (e - s); off[k] += (x * w - off[k]) * f; off[k + 1] += (y * w - off[k + 1]) * f; off[k + 2] += (z * w - off[k + 2]) * f; }
    this.need = true;
  }
  relax(k) { for (let i = 0; i < this.off.length; i++) this.off[i] *= 1 - k; this.need = true; }
  measure() {
    const { pos } = this; let x1 = 0, y0 = 9, y1 = -9, z0 = 9, z1 = -9;
    for (let k = 0; k < pos.length; k += 3) { x1 = Math.max(x1, Math.abs(pos[k])); y0 = Math.min(y0, pos[k + 1]); y1 = Math.max(y1, pos[k + 1]); z0 = Math.min(z0, pos[k + 2]); z1 = Math.max(z1, pos[k + 2]); }
    return (this.info = { H: y1 - y0, W: x1 * 2, D: z1 - z0, bottom: y0, top: y1 });
  }
  // シェーダーと同じ手足の動きを加えた、頂点の実際の位置と向き
  anchor(i, out, nor) {
    const k = i * 3, L = this.limb, r = this.reg[i], e = this.s[i] ** 1.5, sx = this.rest[k] > 0 ? 1 : -1; out.fromArray(this.pos, k); if (nor) nor.fromArray(this.nor, k);
    if (r === 1) { out.y -= 0.3 * e * L.head; out.z += 0.6 * e * L.head; } else if (r === 2) { const a = (sx > 0 ? L.armR : L.armL) * e; out.x -= sx * 0.4 * a; out.y += 0.3 * a; out.z += 0.75 * a; } else if (r === 3) { const a = (sx > 0 ? L.legR : L.legL) * e; out.y += 0.3 * a; out.z += 0.6 * a; } else if (r === 4) { out.x += 0.8 * e * L.tail; out.z += 0.15 * e * Math.abs(L.tail); }
    return out;
  }
  face(t, blinkable) {
    this.open += (this.openT - this.open) * 0.18; const blink = blinkable && t % 3.7 < 0.12 ? 0 : 1, big = 1 + 0.25 * this.g.head;
    const own = this.dr < 0.5 && this.ch < 0.5; this.mouth.obj.visible = own; for (const e of this.eyes) e.obj.visible = own;
    for (const e of this.eyes) { this.anchor(e.i, v, n); n.lerp(Z, 0.4).normalize(); e.obj.position.copy(v).addScaledVector(n, -0.045); e.obj.quaternion.setFromUnitVectors(Z, n); e.obj.scale.setScalar(big); e.obj.userData.lid(this.open * blink, e.s); }
    this.anchor(this.mouth.i, v, n); n.lerp(Z, 0.35).normalize(); this.mouth.obj.position.copy(v); this.mouth.obj.quaternion.copy(q.setFromUnitVectors(Z, n));
    this.mouth.obj.scale.set((0.9 + this.open * 0.2) * this.jaw * big, (0.18 + this.open * 0.22 + this.mouthOpen * 0.55) * (0.6 + this.jaw * 0.4) * big, big);
  }
  update(t, blinkable, dt = 0.016) {
    const k = 1 - Math.exp(-dt * 9); let ch = this.need; for (const p of GROW) { const ds = this.stT[p] - this.st[p]; if (Math.abs(ds) > 0.002) { this.st[p] += ds * k; ch = true; } const d = this.gT[p] - this.g[p]; if (Math.abs(d) > 0.0005) { this.g[p] += d * k; ch = true; } } if (Math.abs(this.fistT - this.fist) > 0.002) { this.fist += (this.fistT - this.fist) * k; ch = true; } if (Math.abs(this.boxT - this.box) > 0.002) { this.box += (this.boxT - this.box) * k; ch = true; } if (Math.abs(this.chT - this.ch) > 0.002) { this.ch += (this.chT - this.ch) * k; ch = true; } if (Math.abs(this.drT - this.dr) > 0.002) { this.dr += (this.drT - this.dr) * k; ch = true; }
    { const U = this.fur.material.userData.u.uLen; U.value += (this.furT * 0.21 - U.value) * k; this.fur.visible = U.value > 0.012; }
    if (ch) { this.need = false; this.build(); }
    const L = this.limb, u = this.mat.userData.u; u.uL1.value.set(L.head, L.armR, L.armL, L.tail); u.uL2.value.set(L.legR, L.legL);
    if (this.dirty) { this.normals(); this.geo.attributes.position.needsUpdate = this.geo.attributes.normal.needsUpdate = true; this.dirty = false; }
    this.face(t, blinkable);
  }
}
