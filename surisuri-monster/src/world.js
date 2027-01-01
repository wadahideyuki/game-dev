// 夕焼けの岩の闘技場・空・光・火花などのエフェクト
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeSkin, getNoise } from './skin.js';
import { n3 } from './creature.js';

const SUN = new THREE.Vector3(-0.62, 0.3, -0.72).normalize();

function skyMesh() {
  return new THREE.Mesh(new THREE.SphereGeometry(50, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, toneMapped: false,
    uniforms: { uN: { value: getNoise() }, s: { value: SUN } },
    vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 d; uniform sampler2D uN; uniform vec3 s;
      void main(){ vec3 r=normalize(d); float y=max(r.y,0.); float sd=max(dot(r,s),0.);
        vec3 c=mix(vec3(1.0,.50,.22),vec3(.62,.36,.38),smoothstep(0.,.2,y));
        c=mix(c,vec3(.13,.2,.42),smoothstep(.12,.75,y));
        c+=vec3(1.,.45,.12)*pow(sd,6.)*.7 + vec3(1.,.75,.4)*pow(sd,60.)*2.5 + vec3(1.,.9,.7)*smoothstep(.9985,.9992,sd)*25.;
        vec2 uv=r.xz/(y+.12);
        float n=texture2D(uN,uv*.045).b*.6+texture2D(uN,uv*.13+.3).b*.4;
        float cl=smoothstep(.47,.68,n)*smoothstep(.02,.18,y);
        vec3 cc=mix(vec3(.42,.25,.3),vec3(1.25,.66,.38),pow(sd,2.)*.8+.25*smoothstep(.7,.5,n));
        c=mix(c,cc,cl*.85);
        if(r.y<0.) c=mix(c,vec3(.2,.11,.07),smoothstep(0.,-.12,r.y));
        gl_FragColor=vec4(c,1.); }`,
  }));
}

function rock(seed, sx, sy, sz, x, y, z, det = 5) {
  const g = new THREE.IcosahedronGeometry(1, det); g.deleteAttribute('uv');
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let a = p.getX(i), b = p.getY(i), c = p.getZ(i);
    const n = n3(a * 1.6 + seed, b * 1.6 + seed, c * 1.6 + 7) * 0.8 + n3(a * 4 + seed, b * 7 + 3, c * 4 + seed) * 0.28;
    const k = 0.55 + n;
    p.setXYZ(i, a * k * sx + x, b * k * sy + y, c * k * sz + z);
  }
  g.computeVertexNormals(); return g;
}

export function buildWorld(renderer, scene) {
  const sky = skyMesh();
  const tmp = new THREE.Scene(); tmp.add(sky);
  const cube = new THREE.WebGLCubeRenderTarget(1024, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  new THREE.CubeCamera(0.1, 100, cube).update(renderer, tmp);
  scene.background = cube.texture;
  // 反射用の環境: 空＋やわらかい大型ライト
  const box = (c, i, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); tmp.add(m); };
  box('#ffe2c4', 5, 12, 7, 8, 11, 14); box('#a9c8ff', 3, 6, 16, -18, 7, 8); box('#ffb27a', 4, 5, 14, 19, 6, -4);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(tmp, 0.01).texture; scene.environmentIntensity = 0.75;
  scene.fog = new THREE.Fog('#b58078', 14, 70);

  const key = new THREE.DirectionalLight('#ffd9b0', 3.1); key.position.set(4, 9, 7);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 4; key.shadow.bias = -0.0008; key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 7, bottom: -5, near: 1, far: 26 });
  const rim = new THREE.DirectionalLight('#ff8a45', 3.4); rim.position.copy(SUN).multiplyScalar(12);
  scene.add(key, rim);

  // 地面
  const gg = new THREE.RingGeometry(0.01, 46, 96, 40); gg.rotateX(-Math.PI / 2); gg.deleteAttribute('uv');
  const gp = gg.attributes.position;
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i), r = Math.hypot(x, z); gp.setY(i, r > 5.5 ? (n3(x * 0.35 + 50, 2, z * 0.35 + 50) * 1.1 - 0.35) * Math.min(1, (r - 5.5) / 5) - 0.06 : -0.06); }
  gg.computeVertexNormals(); gg.setAttribute('rest', gg.attributes.position);
  const ground = new THREE.Mesh(gg, makeSkin({ a: '#54402f', b: '#98795a', bump: 0.9, r0: 0.8, r1: 1, crackDark: 0.35, scale: 0.16 }));
  ground.receiveShadow = true; scene.add(ground);

  // 石だたみの丸い舞台
  const slabs = [];
  const ring = (r0, r1, n, off) => { for (let i = 0; i < n; i++) {
    const a0 = ((i + off) / n) * 6.283, a1 = ((i + 1 + off) / n) * 6.283, gap = 0.022, s = new THREE.Shape();
    const g0 = gap / Math.max(r0, 0.3), g1 = gap / r1;
    s.absarc(0, 0, r1 - gap, a0 + g1, a1 - g1, false); if (r0 > 0) s.absarc(0, 0, r0 + gap, a1 - g0, a0 + g0, true); else s.lineTo(0, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2, curveSegments: 7 });
    g.rotateX(-Math.PI / 2); g.translate(0, -0.185 + ((i * 37 + n * 11) % 7) * 0.005, 0); g.deleteAttribute('uv'); slabs.push(g);
  } };
  ring(0, 1.25, 6, 0); ring(1.25, 2.6, 12, 0.3); ring(2.6, 4, 18, 0.1); ring(4, 5.5, 24, 0.4);
  const sg = mergeGeometries(slabs); sg.setAttribute('rest', sg.attributes.position);
  const stage = new THREE.Mesh(sg, makeSkin({ a: '#6e5f54', b: '#b3a08c', bump: 0.8, r0: 0.55, r1: 0.92, crackDark: 0.3, scale: 0.3 }));
  stage.receiveShadow = true; scene.add(stage);

  // 岩の柱と遠くの山
  const rocks = [];
  for (let i = 0; i < 15; i++) { const a = (i / 15) * 6.283 + 0.25, r = 8.6 + (i * 53 % 7) * 0.5, h = 1.4 + (i * 29 % 11) * 0.36; if (Math.cos(a) > 0.5 || Math.cos(a) < -0.9) continue; rocks.push(rock(i * 3.1, 1 + (i % 3) * 0.3, h * 1.5, 1.1, Math.sin(a) * r, h * 0.35, Math.cos(a) * r, 9)); }
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 6.1 + (i * 17 % 9) * 0.45, s = 0.14 + (i * 13 % 7) * 0.05; rocks.push(rock(i * 1.7, s, s * 0.8, s, Math.sin(a) * r, 0.05, Math.cos(a) * r, 3)); }
  const rg = mergeGeometries(rocks); rg.setAttribute('rest', rg.attributes.position);
  const rm = new THREE.Mesh(rg, makeSkin({ a: '#4f3a33', b: '#9a7663', bump: 1.1, r0: 0.75, r1: 1, crackDark: 0.5, scale: 0.17 }));
  rm.castShadow = rm.receiveShadow = true; scene.add(rm);
  const mts = [];
  for (let i = 0; i < 22; i++) { const a = (i / 22) * 6.283, r = 33 + (i * 7 % 5) * 2.4; mts.push(rock(i * 5.3, 6.5, 6 + (i * 31 % 7) * 1.1, 5, Math.sin(a) * r, 0, Math.cos(a) * r, 10)); }
  const mg = mergeGeometries(mts); mg.setAttribute('rest', mg.attributes.position);
  scene.add(new THREE.Mesh(mg, makeSkin({ a: '#55383a', b: '#8d6560', bump: 1, scale: 0.05 })));

  // こねる台
  const prof = [[0, 0.95], [0.98, 0.95], [1.05, 0.9], [1.05, 0.78], [0.9, 0.7], [0.82, 0.3], [0.95, 0.14], [1.15, 0.08], [1.18, -0.1]].map((p) => new THREE.Vector2(...p));
  const pg = new THREE.LatheGeometry(prof.reverse(), 64).toNonIndexed(); pg.deleteAttribute('uv'); pg.computeVertexNormals(); pg.setAttribute('rest', pg.attributes.position);
  const pedestal = new THREE.Mesh(pg, makeSkin({ a: '#564a42', b: '#a8988a', bump: 0.9, r0: 0.5, r1: 0.9, crackDark: 0.5, scale: 0.4 }));
  pedestal.castShadow = pedestal.receiveShadow = true; scene.add(pedestal);
  return { key, rim, pedestal };
}

// ---- 火花・破片・衝撃波 ----
export class Fx {
  constructor(scene) {
    const n = (this.n = 900);
    this.p = new Float32Array(n * 3); this.v = new Float32Array(n * 3); this.c = new Float32Array(n * 3);
    this.s = new Float32Array(n); this.a = new Float32Array(n); this.life = new Float32Array(n); this.max = new Float32Array(n).fill(1); this.g = new Float32Array(n); this.sz = new Float32Array(n); this.i = 0;
    const g = new THREE.BufferGeometry();
    for (const [k, a, d] of [['position', this.p, 3], ['color', this.c, 3], ['size', this.s, 1], ['alpha', this.a, 1]]) g.setAttribute(k, new THREE.BufferAttribute(a, d).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { h: { value: 800 } },
      vertexShader: 'attribute float size,alpha; attribute vec3 color; varying vec4 c; uniform float h; void main(){ c=vec4(color,alpha); vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*h/-m.z; gl_Position=projectionMatrix*m; }',
      fragmentShader: 'varying vec4 c; void main(){ float d=length(gl_PointCoord-.5)*2.; float k=pow(max(0.,1.-d),1.8); gl_FragColor=vec4(c.rgb*2.2*k*c.a+vec3(k*k*k*c.a),1.); }',
    });
    this.pts = new THREE.Points(g, this.mat); this.pts.frustumCulled = false; scene.add(this.pts);
    const rg = rock(4, 0.16, 0.16, 0.16, 0, 0, 0, 2); rg.setAttribute('rest', rg.attributes.position);
    this.dm = makeSkin({ a: '#777', b: '#fff', bump: 0.8, scale: 2 }); this.dn = 70;
    this.deb = new THREE.InstancedMesh(rg, this.dm, this.dn); this.deb.castShadow = true; this.deb.frustumCulled = false; scene.add(this.deb);
    this.d = Array.from({ length: this.dn }, () => ({ p: new THREE.Vector3(0, -9, 0), v: new THREE.Vector3(), r: new THREE.Euler(), w: 0, s: 0 }));
    this.rings = Array.from({ length: 5 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 64), new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: 0 })); m.userData = { t: 9, d: 1, s: 1 }; m.visible = false; scene.add(m); return m; });
    this.o = new THREE.Object3D();
    const sgm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color() }, k: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 u; uniform vec3 c; uniform float k; void main(){ float x=u.x*2.-1., y=(u.y*2.-1.); float w=(1.-x*x); float d=1.-smoothstep(0.,w,abs(y+.35*w-.2)); float a=d*smoothstep(0.,.25,k*1.9-u.x)*(1.-smoothstep(.35,1.,k)); gl_FragColor=vec4((c*2.2+vec3(d*d))*a,1.); }' });
    this.slashes = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.26), sgm.clone()); m.visible = false; m.renderOrder = 5; m.userData = { t: 0 }; scene.add(m); return m; }); this.si = 0;
  }
  spark(pos, color, n = 8, sp = 3, size = 0.12, life = 0.6, grav = 6, up = 0.5) {
    const c = new THREE.Color(color);
    for (let k = 0; k < n; k++) {
      const i = (this.i = (this.i + 1) % this.n), j = i * 3, th = Math.random() * 6.283, z = Math.random() * 2 - 1, r = Math.sqrt(1 - z * z), s = sp * (0.3 + Math.random());
      this.p[j] = pos.x; this.p[j + 1] = pos.y; this.p[j + 2] = pos.z;
      this.v[j] = r * Math.cos(th) * s; this.v[j + 1] = (z + up) * s; this.v[j + 2] = r * Math.sin(th) * s;
      this.c[j] = c.r; this.c[j + 1] = c.g; this.c[j + 2] = c.b; this.sz[i] = size * (0.5 + Math.random()); this.max[i] = this.life[i] = life * (0.5 + Math.random()); this.g[i] = grav;
    }
  }
  // 中心に吸い込まれる粒（ため用）
  gather(pos, color, n = 2, R = 1.8) {
    const c = new THREE.Color(color);
    for (let k = 0; k < n; k++) {
      const i = (this.i = (this.i + 1) % this.n), j = i * 3, d = new THREE.Vector3().randomDirection(), l = 0.4;
      this.p[j] = pos.x + d.x * R; this.p[j + 1] = Math.max(0.05, pos.y + d.y * R); this.p[j + 2] = pos.z + d.z * R;
      for (let q = 0; q < 3; q++) this.v[j + q] = (pos.getComponent(q) - this.p[j + q]) / l;
      this.c[j] = c.r; this.c[j + 1] = c.g; this.c[j + 2] = c.b; this.sz[i] = 0.14; this.max[i] = this.life[i] = l; this.g[i] = 0;
    }
  }
  ring(pos, color, scale = 3, dur = 0.45, flat = false, cam) {
    const m = this.rings.find((r) => !r.visible) || this.rings[0];
    m.visible = true; m.position.copy(pos); m.material.color.set(color).multiplyScalar(2); m.userData = { t: 0, d: dur, s: scale };
    if (flat) m.rotation.set(-Math.PI / 2, 0, 0); else if (cam) m.quaternion.copy(cam.quaternion);
  }
  // 画面上の角度 ang(ラジアン) に沿って走る斬撃
  slash(pos, color, ang, size, cam) { const m = this.slashes[(this.si = (this.si + 1) % 6)]; m.visible = true; m.position.copy(pos); m.quaternion.copy(cam.quaternion); m.rotateZ(-ang); m.scale.set(size, size, 1); m.material.uniforms.c.value.set(color); m.userData.t = 0; }
  burst(pos, color, n = 40) {
    this.dm.userData.u.uB.value.set(color); this.dm.userData.u.uA.value.set(color).multiplyScalar(0.35);
    for (let i = 0; i < this.dn; i++) { const d = this.d[i]; if (i >= n) { d.s = 0; continue; } d.p.copy(pos).add(new THREE.Vector3().randomDirection().multiplyScalar(0.6)); d.v.randomDirection().multiplyScalar(3 + Math.random() * 5); d.v.y = Math.abs(d.v.y) + 2; d.w = 4 + Math.random() * 10; d.s = 0.5 + Math.random() * 1.7; }
  }
  update(dt) {
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] <= 0) { this.a[i] = 0; this.s[i] = 0; continue; }
      this.life[i] -= dt; const j = i * 3, k = Math.max(0, this.life[i] / this.max[i]);
      this.v[j + 1] -= this.g[i] * dt; this.p[j] += this.v[j] * dt; this.p[j + 1] += this.v[j + 1] * dt; this.p[j + 2] += this.v[j + 2] * dt;
      if (this.p[j + 1] < 0.03 && this.g[i] > 0) { this.p[j + 1] = 0.03; this.v[j + 1] *= -0.45; }
      this.a[i] = k; this.s[i] = this.sz[i] * (0.4 + k * 0.6);
    }
    for (const a of Object.values(this.pts.geometry.attributes)) a.needsUpdate = true;
    this.d.forEach((d, i) => {
      if (d.s > 0) { d.v.y -= 14 * dt; d.p.addScaledVector(d.v, dt); if (d.p.y < 0.08) { d.p.y = 0.08; d.v.y *= -0.35; d.v.x *= 0.7; d.v.z *= 0.7; d.w *= 0.6; d.s -= dt * 1.2; } d.r.x += d.w * dt; d.r.y += d.w * dt * 0.7; }
      this.o.position.copy(d.p); this.o.rotation.copy(d.r); this.o.scale.setScalar(Math.max(0.0001, d.s)); this.o.updateMatrix(); this.deb.setMatrixAt(i, this.o.matrix);
    });
    this.deb.instanceMatrix.needsUpdate = true;
    for (const m of this.slashes) if (m.visible) { m.userData.t += dt / 0.24; m.material.uniforms.k.value = m.userData.t; if (m.userData.t >= 1) m.visible = false; }
    for (const r of this.rings) if (r.visible) { const u = r.userData; u.t += dt; const k = u.t / u.d; if (k >= 1) { r.visible = false; continue; } r.scale.setScalar(0.2 + u.s * (1 - (1 - k) ** 3)); r.material.opacity = (1 - k) * 0.9; }
  }
}
