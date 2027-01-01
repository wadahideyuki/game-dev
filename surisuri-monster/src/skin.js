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
    uFlash: { value: new THREE.Color(0, 0, 0) }, uWob: { value: opt.wobble ?? 0 }, uBend: { value: new THREE.Vector3() }, uL1: { value: new THREE.Vector4() }, uL2: { value: new THREE.Vector2() }, uHard: { value: 0 }, uPanel: { value: 0 }, uBelly: { value: 0 },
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
        uniform vec3 uA,uB,uC,uRim,uFlash; uniform vec2 uR; uniform float uHard,uPanel,uBelly; float sScale,sSeam;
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
        // かたさ: ウロコもよう / 機械: パネルの継ぎ目
        sScale = 1.; sSeam = 0.;
        if (uHard > .01) { float a = texture2D(uN, vRest.zy*.95).a*bw.x + texture2D(uN, vRest.xz*.95+.2).a*bw.y + texture2D(uN, vRest.xy*.95+.6).a*bw.z; sScale = smoothstep(.0,.62,a);
          if (uBelly > .01) { float b = smoothstep(.27,.19,abs(vRest.x))*smoothstep(.2,.3,vRest.z)*smoothstep(-.44,-.36,vRest.y)*smoothstep(2.8,2.4,vRest.y)*uBelly; float r = fract(vRest.y*6.5 + vRest.x*vRest.x*3.); float pl = smoothstep(0.,.16,r)*(.62+.38*r); sScale = mix(sScale, pl, b); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*.45 + vec3(.42,.3,.14), b*.8); } diffuseColor.rgb *= mix(1., .34+.8*sScale, uHard); }
        if (uPanel > .01) { vec3 g = abs(fract(vRest*1.55+.5)-.5); vec3 l = smoothstep(.0,.035,g); float ln = mix(1.,l.x,1.-bw.x)*mix(1.,l.y,1.-bw.y)*mix(1.,l.z,1.-bw.z); sSeam = (1.-ln)*uPanel; diffuseColor.rgb *= 1.-.85*sSeam; }
        #ifdef USE_COLOR
          diffuseColor.rgb *= vColor.rgb;
        #endif`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = mix(uR.x,uR.y,mixv); roughnessFactor = mix(roughnessFactor, .95, uHard*(1.-smoothstep(.0,.9,sScale)));`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec3 gV = normalMatrix * sG;
        normal = normalize(normal - uBump*(gV - dot(gV,normal)*normal));
        if (uHard > .01) { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); float hx = dFdx(sScale), hy = dFdy(sScale); vec3 r1 = cross(dy,normal), r2 = cross(normal,dx); float det = dot(dx,r1); vec3 gr = sign(det)*(hx*r1+hy*r2); normal = normalize(abs(det)*normal - (.012*uHard)*gr); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)),0.,1.), 2.5);
        totalEmissiveRadiance += uC * pow(1.-smoothstep(.0,.3,sK), 1.5) * (.75+.35*sin(uT*3.+sH*18.));
        totalEmissiveRadiance += uRim * fr + uFlash + sSeam*vec3(.05,.9,1.3)*(.5+.5*sin(uT*2.+vRest.y*5.))*.8;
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
export function lerpSkin(m, params, k, st) {
  const p = { ...DEF, ...params }, u = m.userData.u;
  const L = THREE.MathUtils.lerp;
  if (st && st.chick) { p.a = '#f0a818'; p.b = '#ffe05a'; p.crack = '#000'; p.rim = '#3a2600'; p.bump = 0.15; p.metal = 0; p.r0 = 0.7; p.r1 = 0.9; p.coat = 0; p.rainbow = 0; p.star = 0; p.env = 0.8; p.crackDark = 0; p.rim = new THREE.Color('#3a2600').lerp(new THREE.Color('#a06bff'), Math.min(1, st.aura * 6)); p.coat = Math.min(0.9, st.shine * 5); p.r0 *= 1 - Math.min(0.7, st.shine * 4); p.r1 *= 1 - Math.min(0.6, st.shine * 4); st = { hard: Math.min(0.6, st.hard * 4), shine: 0, aura: 0 }; } // ひよこでも育て方が少し見える
  if (st) { // 育て方による見た目: ツヤ / 光 / ウロコ / 機械
    p.r0 *= 1 - 0.75 * st.shine; p.r1 *= 1 - 0.7 * st.shine; p.coat = Math.max(p.coat, st.shine); p.env *= 1 + 0.3 * st.shine; p.bump *= 1 - 0.5 * st.shine;
    if (st.mecha) { const g = new THREE.Color('#8fa0b3'); p.a = new THREE.Color(p.a).lerp(g, 0.45).multiplyScalar(0.7); p.b = new THREE.Color(p.b).lerp(g, 0.45); p.metal = 1; p.r0 = 0.2; p.r1 = 0.4; p.bump = 0.08; p.crackDark = 0; }
    p.rim = new THREE.Color(p.rim).lerp(new THREE.Color('#a06bff'), st.aura * 0.75);
    u.uHard.value = L(u.uHard.value, st.mecha ? 0 : st.hard, k); u.uPanel.value = L(u.uPanel.value, st.mecha ? 1 : 0, k); u.uBelly.value = L(u.uBelly.value, st.dragon && m.userData.body ? 1 : 0, k);
  }
  u.uA.value.lerp(col(p.a), k); u.uB.value.lerp(col(p.b), k);
  u.uC.value.lerp(col(p.crack).multiplyScalar(p.glow ?? 1), k); u.uRim.value.lerp(col(p.rim), k);
  u.uBump.value = L(u.uBump.value, p.bump, k); u.uCD.value = L(u.uCD.value, p.crackDark, k);
  u.uR.value.x = L(u.uR.value.x, p.r0, k); u.uR.value.y = L(u.uR.value.y, p.r1, k);
  u.uRainbow.value = L(u.uRainbow.value, p.rainbow, k); u.uStar.value = L(u.uStar.value, p.star, k);
  m.metalness = L(m.metalness, p.metal, k); m.clearcoat = Math.max(0.01, L(m.clearcoat, p.coat, k));
  m.envMapIntensity = L(m.envMapIntensity, p.env, k);
}

// こするほど進化する素材。5番目からはレア素材がランダムで出る
// 毛: 体の表面を少しずつ外にずらして重ね、ノイズで間引く
const LIMB = `{ float e = pow(limb.y, 1.5), p = abs(limb.x), sx = sign(limb.x);
  if (p > 3.5) transformed += e*vec3(.8*uL1.w, 0., .15*abs(uL1.w)); else if (p > 2.5) transformed += e*(sx>0.?uL2.x:uL2.y)*vec3(0.,.3,.6);
  else if (p > 1.5) transformed += e*(sx>0.?uL1.y:uL1.z)*vec3(-sx*.4,.3,.75); else if (p > .5) transformed += e*uL1.x*vec3(0.,-.3,.6); }`;
export const SHELLS = 11;
export function makeFur(src) {
  const m = new THREE.MeshLambertMaterial(), u = { uN: { value: getNoise() }, uT: uTime, uLen: { value: 0 }, uA: src.uA, uB: src.uB, uL1: src.uL1, uL2: src.uL2, uFlash: src.uFlash };
  m.userData.u = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec3 rest; attribute vec2 limb; uniform float uT,uLen; uniform vec4 uL1; uniform vec2 uL2; varying float vS; varying vec3 vP,vNn; varying float vF;`)
      .replace('#include <begin_vertex>', `vec3 transformed = position; vS = (float(gl_InstanceID)+1.)/${SHELLS}.; vP = rest; vNn = normalize(rest);
        vF = (limb.x > .5 && limb.x < 1.5) ? 1.-smoothstep(.06,.27,rest.z)*(1.-smoothstep(.945,.985,rest.y)) : 1.; ${LIMB}
        float l = uLen*vF; transformed += normal*l*vS + vec3(sin(uT*2.+position.y*3.)*.02, -.35, 0.)*l*vS*vS;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D uN; uniform vec3 uA,uB,uFlash; varying float vS,vF; varying vec3 vP,vNn;`)
      .replace('#include <color_fragment>', `vec3 bw = pow(abs(vNn), vec3(4.)); bw /= (bw.x+bw.y+bw.z); vec3 q = vP*4.2;
        float h = texture2D(uN,q.zy).b*bw.x + texture2D(uN,q.xz+.3).b*bw.y + texture2D(uN,q.xy+.6).b*bw.z;
        if (vF < .15 || h < mix(.3,.6,vS)) discard; diffuseColor.rgb = mix(uA,uB,smoothstep(.42,.6,h)) * mix(.28,1.25,vS*vS*.6+vS*.4) + .015;`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += uFlash;');
  };
  return m;
}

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
