// 手続き生成のノイズテクスチャと、全モデル共通のトライプラナーPBRマテリアル
import * as THREE from 'three';

const N = 512;
export const uTime = { value: 0 };

function hash(x, y, s) {
  let h = (x * 374761393 + y * 668265263 + s * 1274126177) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function vnoise(x, y, per, s) {
  const xi = Math.floor(x), yi = Math.floor(y);
  let fx = x - xi, fy = y - yi;
  fx = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  fy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const x0 = xi % per, x1 = (xi + 1) % per, y0 = yi % per, y1 = (yi + 1) % per;
  const a = hash(x0, y0, s), b = hash(x1, y0, s), c = hash(x0, y1, s), d = hash(x1, y1, s);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}
let noiseTex;
// RG = 高さの勾配, B = 高さ, A = ひび割れ
export function getNoise() {
  if (noiseTex) return noiseTex;
  const H = new Float32Array(N * N), C = new Float32Array(N * N);
  const cells = 9;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let v = 0, a = 0.5, f = 5;
    for (let o = 0; o < 6; o++) { v += a * vnoise((x / N) * f, (y / N) * f, f, o); a *= 0.52; f *= 2; }
    H[y * N + x] = v;
    // 距離の差 (F2-F1) でひび
    const wx = (x / N) * cells + (v - 0.5) * 0.9, wy = (y / N) * cells + (v - 0.5) * 0.9;
    const cx = Math.floor(wx), cy = Math.floor(wy);
    let f1 = 9, f2 = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const gx = cx + i, gy = cy + j, mx = (gx + cells * 2) % cells, my = (gy + cells * 2) % cells;
      const d = Math.hypot(gx + hash(mx, my, 31) - wx, gy + hash(mx, my, 47) - wy);
      if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d;
    }
    C[y * N + x] = Math.min(1, (f2 - f1) * 3.2);
  }
  const data = new Uint8Array(N * N * 4);
  const at = (x, y) => H[((y + N) % N) * N + ((x + N) % N)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x;
    const gx = (at(x + 1, y) - at(x - 1, y)) * 7, gy = (at(x, y + 1) - at(x, y - 1)) * 7;
    data[i * 4] = THREE.MathUtils.clamp(gx * 127 + 128, 0, 255);
    data[i * 4 + 1] = THREE.MathUtils.clamp(gy * 127 + 128, 0, 255);
    data[i * 4 + 2] = THREE.MathUtils.clamp(H[i] * 255, 0, 255);
    data[i * 4 + 3] = C[i] * 255;
  }
  noiseTex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  noiseTex.wrapS = noiseTex.wrapT = THREE.RepeatWrapping;
  noiseTex.magFilter = THREE.LinearFilter;
  noiseTex.minFilter = THREE.LinearMipmapLinearFilter;
  noiseTex.generateMipmaps = true;
  noiseTex.anisotropy = 4;
  noiseTex.needsUpdate = true;
  return noiseTex;
}

const col = (c) => new THREE.Color(c);
const DEF = {
  a: '#888', b: '#ccc', crack: '#000', rim: '#000', scale: 0.45, bump: 0.5, crackDark: 0.5,
  r0: 0.5, r1: 0.9, metal: 0, coat: 0.01, rainbow: 0, star: 0, env: 1,
};

export function makeSkin(params = {}, opt = {}) {
  const p = { ...DEF, ...params };
  const m = new THREE.MeshPhysicalMaterial({
    metalness: p.metal, clearcoat: p.coat, clearcoatRoughness: 0.12,
    vertexColors: !!opt.vertexColors, envMapIntensity: p.env, side: opt.side ?? THREE.FrontSide,
  });
  const u = {
    uN: { value: getNoise() }, uT: uTime,
    uA: { value: col(p.a) }, uB: { value: col(p.b) }, uC: { value: col(p.crack) }, uRim: { value: col(p.rim) },
    uScale: { value: p.scale }, uBump: { value: p.bump }, uCD: { value: p.crackDark },
    uR: { value: new THREE.Vector2(p.r0, p.r1) }, uRainbow: { value: p.rainbow }, uStar: { value: p.star },
    uFlash: { value: new THREE.Color(0, 0, 0) }, uWob: { value: opt.wobble ?? 0 }, uBend: { value: new THREE.Vector3() }, uL1: { value: new THREE.Vector4() }, uL2: { value: new THREE.Vector2() },
  };
  m.userData.u = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 rest; ${opt.sphereRest ? 'attribute vec2 limb;' : ''} varying vec3 vRest; varying vec3 vRN;
        uniform float uT,uWob; uniform vec3 uBend; uniform vec4 uL1; uniform vec2 uL2;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vRest = ${opt.sphereRest ? 'position*.85' : 'rest'}; vRN = ${opt.sphereRest ? 'normal' : 'normal'};
        float hh = max(0., position.y + 1.);
        transformed += uBend * hh * hh * .25;
        ${opt.sphereRest ? `
        { float e = pow(limb.y, 1.5), p = abs(limb.x), sx = sign(limb.x);
          if (p > 3.5) transformed += e*vec3(.8*uL1.w, 0., .15*abs(uL1.w));
          else if (p > 2.5) transformed += e*(sx>0.?uL2.x:uL2.y)*vec3(0.,.3,.6);
          else if (p > 1.5) transformed += e*(sx>0.?uL1.y:uL1.z)*vec3(-sx*.4,.3,.75);
          else if (p > .5) transformed += e*uL1.x*vec3(0.,-.3,.6); }` : ''}
        transformed += normal * uWob * sin(uT*6. + position.y*4. + position.x*3.);`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vRest; varying vec3 vRN;
        uniform mat3 normalMatrix;
        uniform sampler2D uN; uniform float uT,uScale,uBump,uCD,uRainbow,uStar;
        uniform vec3 uA,uB,uC,uRim,uFlash; uniform vec2 uR;
        float sH,sK; vec3 sG;`)
      .replace('#include <color_fragment>', `
        vec3 bw = pow(abs(normalize(vRN)), vec3(4.)); bw /= (bw.x+bw.y+bw.z);
        vec3 sp = vRest*uScale;
        vec4 tx = texture2D(uN, sp.zy), ty = texture2D(uN, sp.xz+.37), tz = texture2D(uN, sp.xy+.71);
        sH = tx.b*bw.x + ty.b*bw.y + tz.b*bw.z;
        sK = tx.a*bw.x + ty.a*bw.y + tz.a*bw.z;
        vec2 gx = tx.rg*2.-1., gy = ty.rg*2.-1., gz = tz.rg*2.-1.;
        sG = vec3(0.,gx.y,gx.x)*bw.x + vec3(gy.x,0.,gy.y)*bw.y + vec3(gz.x,gz.y,0.)*bw.z;
        float mixv = smoothstep(.32,.68,sH);
        diffuseColor.rgb = mix(uA,uB,mixv) * mix(1.-uCD, 1., smoothstep(.02,.35,sK));
        #ifdef USE_COLOR
          diffuseColor.rgb *= vColor.rgb;
        #endif`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = mix(uR.x,uR.y,mixv);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec3 gV = normalMatrix * sG;
        normal = normalize(normal - uBump*(gV - dot(gV,normal)*normal));`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)),0.,1.), 2.5);
        totalEmissiveRadiance += uC * pow(1.-smoothstep(.0,.3,sK), 1.5) * (.75+.35*sin(uT*3.+sH*18.));
        totalEmissiveRadiance += uRim * fr + uFlash;
        if (uRainbow > 0.) {
          vec3 pal = .55+.5*cos(6.283*(fr*1.1 + sH*.9 + vRest.y*.25 + uT*.08 + vec3(0.,.33,.67)));
          diffuseColor.rgb = mix(diffuseColor.rgb, pal, uRainbow);
          totalEmissiveRadiance += pal*uRainbow*.13;
        }
        if (uStar > 0.) {
          float st = texture2D(uN, sp.xy*7.+.2).b * texture2D(uN, sp.zx*8.3+sp.y*3.).b;
          totalEmissiveRadiance += uStar*vec3(.75,.85,1.)*smoothstep(.45,.5,st)*3.;
          totalEmissiveRadiance += uStar*mix(vec3(.02,.0,.16),vec3(.32,.02,.3),mixv)*.9;
        }`);
  };
  m.customProgramCacheKey = () => 'skin' + (opt.sphereRest ? 1 : 0);
  return m;
}

// 素材を目標パラメータへなめらかに変化させる
export function lerpSkin(m, params, k) {
  const p = { ...DEF, ...params }, u = m.userData.u;
  const L = THREE.MathUtils.lerp;
  u.uA.value.lerp(col(p.a), k); u.uB.value.lerp(col(p.b), k);
  u.uC.value.lerp(col(p.crack).multiplyScalar(p.glow ?? 1), k); u.uRim.value.lerp(col(p.rim), k);
  u.uBump.value = L(u.uBump.value, p.bump, k); u.uCD.value = L(u.uCD.value, p.crackDark, k);
  u.uR.value.x = L(u.uR.value.x, p.r0, k); u.uR.value.y = L(u.uR.value.y, p.r1, k);
  u.uRainbow.value = L(u.uRainbow.value, p.rainbow, k); u.uStar.value = L(u.uStar.value, p.star, k);
  m.metalness = L(m.metalness, p.metal, k); m.clearcoat = Math.max(0.01, L(m.clearcoat, p.coat, k));
  m.envMapIntensity = L(m.envMapIntensity, p.env, k);
}

// こするほど進化する素材。5番目からはレア素材がランダムで出る
export const MATS = [
  { id: 'clay', name: 'ねんど', a: '#8a4a2c', b: '#b96c42', bump: 0.45, r0: 0.55, r1: 0.85, crackDark: 0.1, coat: 0.15 },
  { id: 'rock', name: 'いわ', a: '#4d4a47', b: '#98928a', bump: 1.1, r0: 0.7, r1: 0.95, crackDark: 0.75 },
  { id: 'iron', name: 'てつ', a: '#7f8790', b: '#c3cbd2', bump: 0.28, r0: 0.18, r1: 0.42, metal: 1, crackDark: 0.35, env: 1.3 },
  { id: 'gold', name: 'おうごん', a: '#c9820f', b: '#f2b63a', bump: 0.22, r0: 0.16, r1: 0.34, metal: 1, crackDark: 0.2, coat: 0.2, env: 1.25 },
  { id: 'crystal', name: 'クリスタル', a: '#1793c9', b: '#7fe6ff', bump: 0.3, r0: 0.03, r1: 0.12, metal: 0.25, crackDark: 0.3, rim: '#39c8ff', crack: '#0b5f8c', coat: 1, env: 1.9 },
  { id: 'magma', name: 'マグマ', rare: 1, a: '#1a1210', b: '#3d2a24', bump: 1.0, r0: 0.6, r1: 0.95, crack: '#ff4a08', glow: 4.5, crackDark: 0.6 },
  { id: 'aurora', name: 'オーロラ', rare: 1, a: '#ffffff', b: '#ffffff', bump: 0.12, r0: 0.05, r1: 0.16, metal: 0.75, crackDark: 0, rainbow: 1, coat: 1, env: 1.7 },
  { id: 'galaxy', name: 'ギャラクシー', rare: 1, a: '#0a0620', b: '#2c1060', bump: 0.15, r0: 0.05, r1: 0.2, metal: 0.4, crackDark: 0, star: 1, rim: '#8a4dff', coat: 1, env: 1.2 },
];
