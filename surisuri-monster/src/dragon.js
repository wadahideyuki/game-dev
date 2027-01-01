// ドラゴン専用の頭と翼
import * as THREE from 'three';
import { sdfGeo, E, C, M, toothMat } from './creature.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const rest = (g) => { g.setAttribute('rest', g.attributes.position); return g; };
// 先細りで反った角。pts を通る曲線に沿って太さを変える
export function hornGeo(pts, r0, r1, rings = 0) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), N = 26, S = 12, P = [], I = [], f = c.computeFrenetFrames(N, false);
  for (let i = 0; i <= N; i++) { const t = i / N, p = c.getPointAt(t), r = THREE.MathUtils.lerp(r0, r1, t ** 0.85) * (1 + (rings ? 0.09 * Math.max(0, Math.sin(t * rings * 6.283)) * (1 - t) : 0)); for (let j = 0; j < S; j++) { const a = (j / S) * 6.283, q = p.clone().addScaledVector(f.normals[i], Math.cos(a) * r).addScaledVector(f.binormals[i], Math.sin(a) * r); P.push(q.x, q.y, q.z); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < S; j++) { const a = i * S + j, b = i * S + ((j + 1) % S); I.push(a, b, a + S, b, b + S, a + S); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return rest(g);
}
function slitEye() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#3a0d02'; x.fillRect(0, 0, 256, 128);
  const g = x.createRadialGradient(64, 64, 3, 64, 64, 42); g.addColorStop(0, '#fff2a0'); g.addColorStop(0.45, '#ffb300'); g.addColorStop(0.85, '#d63a00'); g.addColorStop(1, '#3a0d02'); x.fillStyle = g; x.beginPath(); x.arc(64, 64, 42, 0, 7); x.fill();
  for (let i = 0; i < 60; i++) { const a = (i / 60) * 6.283; x.strokeStyle = i % 2 ? 'rgba(255,240,160,.3)' : 'rgba(90,10,0,.35)'; x.beginPath(); x.moveTo(64 + Math.cos(a) * 9, 64 + Math.sin(a) * 9); x.lineTo(64 + Math.cos(a) * 40, 64 + Math.sin(a) * 40); x.stroke(); }
  x.fillStyle = '#080200'; x.beginPath(); x.ellipse(64, 64, 6.5, 36, 0, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshPhysicalMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: 0.75, roughness: 0.15, clearcoat: 1 });
}
export function dragonHead(skin, bone) {
  const g = new THREE.Group(), jaw = new THREE.Group(); const add = (ge, m, to = g) => { const o = new THREE.Mesh(ge, m); o.castShadow = true; to.add(o); return o; };
  add(sdfGeo({ k: 0.11, res: 76, prims: [
    E([0, 0.1, -0.08], [0.31, 0.27, 0.36]), C([0, 0.08, 0.15], [0, 0.0, 0.74], 0.22, 0.135), E([0, 0.05, 0.82], [0.135, 0.095, 0.12]), C([0, 0.2, 0.3], [0, 0.11, 0.8], 0.07, 0.04), C([0, 0.3, 0.2], [0, 0.36, -0.35], 0.07, 0.07), C([0, -0.05, -0.15], [0, -0.28, -0.42], 0.25, 0.3),
    ...M(C([0.13, 0.175, 0.5], [0.285, 0.27, 0.14], 0.045, 0.062), C([0.285, 0.27, 0.14], [0.47, 0.35, -0.3], 0.058, 0.008), E([0.235, -0.06, 0.05], [0.13, 0.17, 0.27]), C([0.14, -0.05, 0.3], [0.1, -0.07, 0.8], 0.075, 0.05), E([0.085, 0.115, 0.86], [0.05, 0.045, 0.06]),
      C([0.3, 0.02, -0.12], [0.66, 0.16, -0.52], 0.1, 0.012), C([0.3, -0.12, -0.12], [0.62, -0.1, -0.5], 0.09, 0.012), C([0.26, -0.24, -0.1], [0.48, -0.36, -0.4], 0.075, 0.012))],
    carve: [...M(E([0.09, 0.115, 0.93], [0.022, 0.024, 0.045]), E([0.262, 0.135, 0.3], [0.06, 0.05, 0.1])), E([0, -0.27, 0.62], [0.13, 0.15, 0.5])] }), skin);
  jaw.position.set(0, -0.13, 0.0); g.add(jaw);
  add(sdfGeo({ k: 0.08, res: 56, prims: [C([0, -0.05, 0.02], [0, -0.06, 0.66], 0.15, 0.075), ...M(C([0.19, 0.0, 0.0], [0.085, -0.035, 0.7], 0.085, 0.05)), C([0, -0.1, 0.6], [0, -0.27, 0.5], 0.05, 0.01), ...M(C([0.15, -0.08, 0.2], [0.24, -0.22, 0.05], 0.06, 0.01))], carve: [E([0, 0.07, 0.42], [0.075, 0.085, 0.36])] }), skin, jaw);
  const mouth = new THREE.MeshStandardMaterial({ color: '#7c1018', roughness: 0.35 }), tongue = add(new THREE.SphereGeometry(1, 16, 10), mouth, jaw); tongue.scale.set(0.06, 0.022, 0.3); tongue.position.set(0, -0.005, 0.38);
  const inner = add(new THREE.SphereGeometry(1, 16, 10), new THREE.MeshStandardMaterial({ color: '#26040a', roughness: 0.6 })); inner.scale.set(0.15, 0.08, 0.3); inner.position.set(0, -0.11, 0.2);
  const th = (x, y, z, r, h, up, to) => { const t = add(new THREE.ConeGeometry(r, h, 8), toothMat, to); t.position.set(x, y, z); t.rotation.set(up ? 0.12 : Math.PI - 0.12, 0, 0); };
  for (const s of [-1, 1]) {
    [[0.085, 0.84, 0.022, 0.1], [0.122, 0.74, 0.03, 0.17], [0.14, 0.62, 0.02, 0.085], [0.152, 0.52, 0.023, 0.11], [0.165, 0.42, 0.018, 0.075], [0.18, 0.32, 0.018, 0.07]].forEach(([x, z, r, h]) => th(x * s, -0.115 - h * 0.28, z, r, h, false, g));
    [[0.065, 0.7, 0.024, 0.12], [0.1, 0.58, 0.018, 0.075], [0.12, 0.46, 0.018, 0.075], [0.14, 0.34, 0.016, 0.06]].forEach(([x, z, r, h]) => th(x * s, 0.02 + h * 0.3, z, r, h, true, jaw));
    const e = add(new THREE.SphereGeometry(0.07, 24, 18), (g.userData.eye ||= slitEye())); e.position.set(0.212 * s, 0.14, 0.305); e.rotation.set(-0.02, s * 0.75, 0); e.scale.set(1, 0.85, 1.05);
    add(hornGeo([[0.17 * s, 0.3, -0.12], [0.27 * s, 0.52, -0.34], [0.36 * s, 0.68, -0.72], [0.36 * s, 0.92, -1.1]], 0.1, 0.008, 7), bone);
    add(hornGeo([[0.27 * s, 0.18, -0.22], [0.44 * s, 0.24, -0.46], [0.54 * s, 0.24, -0.76]], 0.065, 0.006, 5), bone);
  }
  g.userData.jaw = jaw; return g;
}
// 指の骨と、ふちがえぐれた膜でできた大きな翼 (+X側)
export function dragonWing() {
  const S = [0, 0, 0], W = [0.95, 1.05, -0.28], tips = [[2.55, 1.0, -0.62], [2.3, 0.1, -0.66], [1.7, -0.55, -0.58], [0.95, -0.85, -0.42]], root = [0.05, -0.5, -0.05];
  const bone = sdfGeo({ k: 0.06, res: 84, prims: [C(S, [0.35, 0.72, -0.2], 0.12, 0.085), C([0.35, 0.72, -0.2], W, 0.085, 0.07), C(W, [1.02, 1.36, -0.16], 0.05, 0.008), ...tips.flatMap((t) => { const m = [(W[0] + t[0]) / 2 + 0.06, (W[1] + t[1]) / 2 + 0.16, (W[2] + t[2]) / 2 - 0.06]; return [C(W, m, 0.052, 0.038), C(m, t, 0.038, 0.01)]; })] });
  const P = [], K = [], I = [], A = 12, Bn = 10, v = (a) => V(...a), finger = (i, u) => { if (i === 4) return v([0.35, 0.72, -0.2]).lerp(v(root), u); const t = v(tips[i]), m = v(W).lerp(t, 0.5).add(V(0.06, 0.16, -0.06)), w = v(W); return new THREE.QuadraticBezierCurve3(w, m.multiplyScalar(2).sub(w.clone().add(t).multiplyScalar(0.5)), t).getPoint(u); };
  for (let k = 0; k < 4; k++) { const o = P.length / 3; for (let i = 0; i <= A; i++) for (let j = 0; j <= Bn; j++) { const q = j / Bn, sc = 1 - 0.24 * Math.sin(Math.PI * q), u = (i / A) * sc, p = finger(k, u).lerp(finger(k + 1, u), q); p.z -= Math.sin(Math.PI * q) * 0.1 * u; P.push(p.x, p.y, p.z); const e = Math.min(1, 0.35 + Math.sin(Math.PI * q) * 0.75), d = e * (0.65 + 0.45 * u); K.push(d, d * 0.9, d * 0.85); }
    for (let i = 0; i < A; i++) for (let j = 0; j < Bn; j++) { const a = o + i * (Bn + 1) + j; I.push(a, a + 1, a + Bn + 1, a + 1, a + Bn + 2, a + Bn + 1); } }
  const skin = new THREE.BufferGeometry(); skin.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); skin.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); skin.setIndex(I); skin.computeVertexNormals(); return { bone, skin };
}
