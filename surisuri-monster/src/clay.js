// こすって変形する「ねんど」。左右対称に伸びるので、どう触ってもそれらしい形になる
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeSkin, MATS } from './skin.js';
import { makeEye, makeMouth } from './creature.js';

const v = new THREE.Vector3(), n = new THREE.Vector3(), q = new THREE.Quaternion();
const Z = new THREE.Vector3(0, 0, 1);

export class Clay {
  constructor() {
    let g = new THREE.IcosahedronGeometry(1, 33);
    g.deleteAttribute('uv'); g.deleteAttribute('normal');
    g = mergeVertices(g, 1e-4);
    this.geo = g;
    this.pos = g.attributes.position.array;
    this.count = this.pos.length / 3;
    this.rest = new Float32Array(this.pos);
    g.setAttribute('rest', new THREE.BufferAttribute(this.rest, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.pos), 3));
    this.nor = g.attributes.normal.array;
    g.attributes.position.setUsage(THREE.DynamicDrawUsage);
    g.attributes.normal.setUsage(THREE.DynamicDrawUsage);
    this.idx = g.index.array;
    this.buildNeighbours();
    this.mat = makeSkin(MATS[0], { sphereRest: true });
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.group = new THREE.Group();
    this.group.add(this.mesh);
    // 顔は頂点にくっついて、形といっしょに動く
    const lid = makeSkin(MATS[0]);
    this.lidMat = lid;
    this.eyes = [-1, 1].map((s) => {
      const e = makeEye(0.2, '#ffb41f', lid);
      this.mesh.add(e);
      return { obj: e, i: this.nearest(s * 0.36, 0.27, 0.9), s };
    });
    this.mouth = { obj: makeMouth(0.2), i: this.nearest(0, -0.16, 1) };
    this.mesh.add(this.mouth.obj);
    this.list = new Int32Array(this.count);
    this.w = new Float32Array(this.count);
    this.open = 0; this.openT = 0; this.mouthOpen = 0.2;
    this.reset();
  }
  nearest(x, y, z) {
    const l = Math.hypot(x, y, z); let b = -9, bi = 0;
    for (let i = 0; i < this.count; i++) {
      const d = (this.rest[i * 3] * x + this.rest[i * 3 + 1] * y + this.rest[i * 3 + 2] * z) / l;
      if (d > b) { b = d; bi = i; }
    }
    return bi;
  }
  buildNeighbours() {
    const sets = Array.from({ length: this.count }, () => new Set());
    for (let i = 0; i < this.idx.length; i += 3) {
      const a = this.idx[i], b = this.idx[i + 1], c = this.idx[i + 2];
      sets[a].add(b).add(c); sets[b].add(a).add(c); sets[c].add(a).add(b);
    }
    this.nStart = new Int32Array(this.count + 1);
    const flat = [];
    sets.forEach((s, i) => { this.nStart[i] = flat.length; for (const k of s) flat.push(k); });
    this.nStart[this.count] = flat.length;
    this.nList = new Int32Array(flat);
  }
  reset() {
    for (let i = 0; i < this.count; i++) {
      const x = this.rest[i * 3], y = this.rest[i * 3 + 1], z = this.rest[i * 3 + 2];
      const b = 1 + 0.05 * Math.sin(x * 3 + 1) * Math.sin(y * 4) * Math.sin(z * 3 + 2);
      this.pos[i * 3] = x * b; this.pos[i * 3 + 1] = y * b * 0.96; this.pos[i * 3 + 2] = z * b;
    }
    this.openT = 0;
    this.touch(); this.measure();
  }
  // まるい形へ少しずつ戻す
  relax(k) { for (let i = 0; i < this.pos.length; i++) this.pos[i] += (this.rest[i] - this.pos[i]) * k; this.touch(); }
  touch() { this.dirty = true; }
  normals() {
    const { pos, nor, idx } = this;
    nor.fill(0);
    for (let i = 0; i < idx.length; i += 3) {
      const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3;
      const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
      const wx = pos[c] - pos[a], wy = pos[c + 1] - pos[a + 1], wz = pos[c + 2] - pos[a + 2];
      const x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx;
      nor[a] += x; nor[a + 1] += y; nor[a + 2] += z; nor[b] += x; nor[b + 1] += y; nor[b + 2] += z; nor[c] += x; nor[c + 1] += y; nor[c + 2] += z;
    }
    for (let i = 0; i < nor.length; i += 3) {
      const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1;
      nor[i] /= l; nor[i + 1] /= l; nor[i + 2] /= l;
    }
  }
  // 視線にいちばん近い手前の頂点を拾う（指が太くても当たるように広めに判定）
  pick(ray) {
    const o = ray.origin, d = ray.direction, { pos, nor } = this;
    let best = -1, bt = 1e9, near = -1, nd = 0.3 * 0.3;
    for (let i = 0; i < this.count; i++) {
      const k = i * 3, x = pos[k] - o.x, y = pos[k + 1] - o.y, z = pos[k + 2] - o.z;
      if (nor[k] * d.x + nor[k + 1] * d.y + nor[k + 2] * d.z > 0.1) continue;
      const t = x * d.x + y * d.y + z * d.z;
      const r = x * x + y * y + z * z - t * t;
      if (r < 0.0081) { if (t < bt) { bt = t; best = i; } } else if (r < nd) { nd = r; near = i; }
    }
    return best >= 0 ? best : near;
  }
  // c: こすった点 / d: 指の移動 / grow: 盛り上がる量（すべてローカル座標）
  rub(c, d, R, grow) {
    const { pos, nor, list, w } = this;
    let m = 0, nx = 0, ny = 0, nz = 0; const R2 = R * R;
    for (let i = 0; i < this.count; i++) {
      const k = i * 3, y = pos[k + 1] - c.y, z = pos[k + 2] - c.z, yz = y * y + z * z;
      if (yz > R2) continue;
      const x1 = pos[k] - c.x, x2 = pos[k] + c.x;
      const d1 = 1 - (x1 * x1 + yz) / R2, d2 = 1 - (x2 * x2 + yz) / R2;
      if (d1 <= 0 && d2 <= 0) continue;
      const a = d1 > 0 ? d1 * d1 : 0;
      if (a > 0) { nx += nor[k] * a; ny += nor[k + 1] * a; nz += nor[k + 2] * a; }
      list[m++] = i;
    }
    const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    const LIM = 2.15;
    for (let j = 0; j < m; j++) {
      const i = list[j], k = i * 3, y = pos[k + 1] - c.y, z = pos[k + 2] - c.z, yz = y * y + z * z;
      const x1 = pos[k] - c.x, x2 = pos[k] + c.x;
      let a = Math.max(0, 1 - (x1 * x1 + yz) / R2), b = Math.max(0, 1 - (x2 * x2 + yz) / R2);
      a *= a; b *= b;
      const s = Math.max(1, a + b); a /= s; b /= s;
      const ga = a * a * grow, gb = b * b * grow;
      const r = Math.hypot(pos[k], pos[k + 1], pos[k + 2]);
      const lim = THREE.MathUtils.clamp((LIM - r) / 0.5, 0, 1);
      let dx = a * d.x - b * d.x + nx * (ga - gb), dy = (a + b) * d.y + ny * (ga + gb), dz = (a + b) * d.z + nz * (ga + gb);
      const out = (dx * pos[k] + dy * pos[k + 1] + dz * pos[k + 2]) / (r || 1);
      if (out > 0) { dx *= lim; dy *= lim; dz *= lim; }
      else if (r < 0.5) { dx *= 0.15; dy *= 0.15; dz *= 0.15; } // つぶれて裏返るのを防ぐ
      pos[k] += dx; pos[k + 1] += dy; pos[k + 2] += dz;
    }
    // 伸びた面をならして、三角形をきれいに保つ
    for (let j = 0; j < m; j++) {
      const i = list[j], k = i * 3; let ax = 0, ay = 0, az = 0;
      const s = this.nStart[i], e = this.nStart[i + 1];
      for (let t = s; t < e; t++) { const u = this.nList[t] * 3; ax += pos[u]; ay += pos[u + 1]; az += pos[u + 2]; }
      const c2 = 1 / (e - s);
      ax = ax * c2 - pos[k]; ay = ay * c2 - pos[k + 1]; az = az * c2 - pos[k + 2];
      const dn = ax * nor[k] + ay * nor[k + 1] + az * nor[k + 2];
      const f = 0.4, g = -0.34; // 法線方向は少しだけ平滑化
      pos[k] += ax * f + nor[k] * dn * g; pos[k + 1] += ay * f + nor[k + 1] * dn * g; pos[k + 2] += az * f + nor[k + 2] * dn * g;
    }
    this.touch();
  }
  measure() {
    const { pos } = this;
    let x1 = 0, y0 = 9, y1 = -9, z0 = 9, z1 = -9, rm = 0;
    for (let k = 0; k < pos.length; k += 3) {
      x1 = Math.max(x1, Math.abs(pos[k])); y0 = Math.min(y0, pos[k + 1]); y1 = Math.max(y1, pos[k + 1]);
      z0 = Math.min(z0, pos[k + 2]); z1 = Math.max(z1, pos[k + 2]);
      rm = Math.max(rm, Math.hypot(pos[k], pos[k + 1], pos[k + 2]));
    }
    const H = y1 - y0, W = Math.max(x1 * 2, z1 - z0), ratio = H / W;
    // 角（中心から遠い出っぱりの先）を数えて、たて横の比率とあわせてタイプを決める
    const tips = [], rr = (i) => Math.hypot(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
    for (let i = 0; i < this.count; i++) {
      const r = rr(i); if (r < 1.32) continue;
      let top = true; for (let t = this.nStart[i]; t < this.nStart[i + 1]; t++) if (rr(this.nList[t]) > r) { top = false; break; }
      if (top && !tips.some((j) => Math.hypot(pos[i * 3] - pos[j * 3], pos[i * 3 + 1] - pos[j * 3 + 1], pos[i * 3 + 2] - pos[j * 3 + 2]) < 0.55)) tips.push(i);
    }
    let type = 'maru';
    if (tips.length >= 3) type = 'toge';
    else if (ratio > 1.2) type = 'nobi';
    else if (ratio < 0.83) type = 'doss';
    else if (tips.length >= 2) type = 'toge';
    this.info = { H, W, ratio, tips: tips.length, type, bottom: y0, top: y1, r: rm };
    return this.info;
  }
  face(t, blinkable) {
    this.open += (this.openT - this.open) * 0.18;
    const blink = blinkable && (t % 3.7) < 0.12 ? 0 : 1;
    for (const e of this.eyes) {
      const k = e.i * 3;
      v.fromArray(this.pos, k); n.fromArray(this.nor, k); n.lerp(Z, 0.45).normalize();
      e.obj.position.copy(v).addScaledVector(n, -0.05);
      e.obj.quaternion.setFromUnitVectors(Z, n);
      e.obj.userData.lid(this.open * blink, e.s);
    }
    const k = this.mouth.i * 3;
    v.fromArray(this.pos, k); n.fromArray(this.nor, k); n.lerp(Z, 0.3).normalize();
    this.mouth.obj.position.copy(v);
    this.mouth.obj.quaternion.copy(q.setFromUnitVectors(Z, n));
    const o = 0.18 + this.open * 0.25 + this.mouthOpen * 0.7;
    this.mouth.obj.scale.set(0.9 + this.open * 0.2, o, 1);
  }
  update(t, blinkable) {
    if (this.dirty) {
      this.normals();
      this.geo.attributes.position.needsUpdate = true; this.geo.attributes.normal.needsUpdate = true;
      this.dirty = false;
    }
    this.face(t, blinkable);
  }
}
