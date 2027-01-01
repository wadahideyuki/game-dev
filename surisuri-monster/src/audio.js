// 音はすべてその場で合成（音声ファイルなし）
let ctx, master, noiseBuf, rubGain, rubFilter, step = 0, nextT = 0, mode = 'calm', muted = false;
const PENTA = [0, 2, 4, 7, 9];
const hz = (n) => 440 * 2 ** (n / 12);

export function unlock() {
  if (ctx) { if (ctx.state !== 'running') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ctx = new AC(); ctx.resume();
  const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
  master = ctx.createGain(); master.gain.value = muted ? 0 : 0.7; master.connect(comp);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  rubFilter = ctx.createBiquadFilter(); rubFilter.type = 'bandpass'; rubFilter.Q.value = 1.3;
  rubGain = ctx.createGain(); rubGain.gain.value = 0; s.connect(rubFilter).connect(rubGain).connect(master); s.start();
  nextT = ctx.currentTime + 0.1;
}
export function setMuted(m) { muted = m; if (master) master.gain.setTargetAtTime(m ? 0 : 0.7, ctx.currentTime, 0.03); }
export function pause(p) { if (ctx) p ? ctx.suspend() : ctx.resume(); }
export function setMode(m) { mode = m; }
// こする音: 速さで音色が変わる
export function rub(speed, pitch = 0) {
  if (!ctx) return; const t = ctx.currentTime;
  rubGain.gain.setTargetAtTime(Math.min(0.42, speed * 0.3), t, 0.025);
  rubFilter.frequency.setTargetAtTime(500 + pitch * 500 + Math.min(2600, speed * 1700), t, 0.04);
}
function tone(f, { t = 0, d = 0.2, g = 0.2, type = 'sine', to, a = 0.004 } = {}) {
  if (!ctx) return; const s = ctx.currentTime + t, o = ctx.createOscillator(), v = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d);
  v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(g, s + a); v.gain.exponentialRampToValueAtTime(0.0008, s + d);
  o.connect(v).connect(master); o.start(s); o.stop(s + d + 0.02);
}
function noise({ t = 0, d = 0.15, g = 0.3, f = 1000, to, type = 'lowpass', q = 0.7 } = {}) {
  if (!ctx) return; const s = ctx.currentTime + t, b = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), v = ctx.createGain();
  b.buffer = noiseBuf; b.loop = true; fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f, s); if (to) fl.frequency.exponentialRampToValueAtTime(to, s + d);
  v.gain.setValueAtTime(g, s); v.gain.exponentialRampToValueAtTime(0.0008, s + d);
  b.connect(fl).connect(v).connect(master); b.start(s, Math.random() * 0.5); b.stop(s + d + 0.02);
}
export const sfx = {
  tick(i) { const n = PENTA[i % 5] + 12 * (Math.floor(i / 5) % 3) - 5; tone(hz(n + 12), { d: 0.16, g: 0.11, type: 'triangle' }); tone(hz(n + 24), { d: 0.08, g: 0.04 }); },
  level(l) { [0, 4, 7, 12, 16].forEach((n, i) => tone(hz(n + l * 2 - 2), { t: i * 0.05, d: 0.35, g: 0.16, type: 'triangle' })); noise({ d: 0.5, g: 0.12, f: 3000, to: 9000, type: 'highpass' }); tone(90, { d: 0.35, g: 0.5, to: 40 }); },
  rare() { [0, 7, 12, 16, 19, 24, 28].forEach((n, i) => { tone(hz(n), { t: i * 0.07, d: 0.7, g: 0.16, type: 'triangle' }); tone(hz(n + 12), { t: i * 0.07 + 0.02, d: 0.5, g: 0.06, type: 'sawtooth' }); }); tone(60, { d: 0.9, g: 0.6, to: 30 }); },
  charge(l) { tone(hz(-5 + l * 5), { d: 0.25, g: 0.2, type: 'square' }); tone(hz(7 + l * 5), { t: 0.05, d: 0.3, g: 0.13, type: 'triangle' }); },
  swing() { noise({ d: 0.22, g: 0.3, f: 500, to: 3500, type: 'bandpass', q: 1.5 }); },
  hit(p = 1) { noise({ d: 0.13 + p * 0.06, g: 0.5, f: 2500 + p * 600, to: 200 }); tone(170, { d: 0.18 + p * 0.07, g: 0.65, to: 38 }); tone(320, { d: 0.06, g: 0.2, type: 'square', to: 90 }); },
  flurry(i) { noise({ d: 0.07, g: 0.3, f: 3000, to: 400 }); tone(150 + (i % 8) * 28, { d: 0.09, g: 0.35, to: 60 }); },
  counter() { [1200, 1830, 2710].forEach((f) => tone(f, { d: 0.9, g: 0.09 })); this.hit(3); },
  hurt() { tone(220, { d: 0.35, g: 0.35, type: 'sawtooth', to: 60 }); noise({ d: 0.25, g: 0.45, f: 900, to: 100 }); },
  dodge() { noise({ d: 0.2, g: 0.35, f: 900, to: 5200, type: 'bandpass', q: 1.2 }); tone(500, { d: 0.14, g: 0.08, to: 1100 }); },
  clang() { [1900, 2850].forEach((f) => tone(f, { d: 0.12, g: 0.06, type: 'square' })); noise({ d: 0.04, g: 0.15, f: 5000, type: 'highpass' }); },
  brk() { noise({ d: 0.35, g: 0.5, f: 6000, to: 400 }); [0, 7, 12].forEach((n, i) => tone(hz(n + 7), { t: i * 0.04, d: 0.3, g: 0.13, type: 'triangle' })); },
  piyo() { [0, 0.16, 0.42].forEach((t) => { tone(2100, { t, d: 0.09, g: 0.2, to: 3300 }); tone(3100, { t: t + 0.07, d: 0.08, g: 0.16, to: 2300 }); }); },
  orb(i) { tone(hz(PENTA[i % 5] + 12 * Math.floor(i / 5)), { d: 0.18, g: 0.14, type: 'triangle' }); },
  strike(p, i, big) { const f = { arm: 190, leg: 150, tail: 120, head: 95 }[p]; noise({ d: big ? 0.2 : 0.09, g: big ? 0.55 : 0.36, f: big ? 3800 : 2600, to: 220 }); tone(f + (i % 6) * 9, { d: big ? 0.26 : 0.12, g: big ? 0.65 : 0.42, to: 40 }); },
  tele(n) { if (n === 'U') { tone(95, { d: 0.5, g: 0.35, type: 'sawtooth', to: 55, a: 0.05 }); noise({ d: 0.45, g: 0.25, f: 250, q: 2 }); } else { const k = n === 'L' ? 10 : 3; tone(hz(k), { d: 0.12, g: 0.16, type: 'square' }); tone(hz(k), { t: 0.14, d: 0.12, g: 0.16, type: 'square' }); } },
  warn() { tone(hz(3), { d: 0.12, g: 0.16, type: 'square' }); tone(hz(3), { t: 0.16, d: 0.12, g: 0.16, type: 'square' }); },
  now() { tone(hz(19), { d: 0.14, g: 0.2, type: 'triangle' }); },
  roar(b) { tone(b ? 75 : 130, { d: b ? 1.1 : 0.6, g: 0.4, type: 'sawtooth', to: b ? 42 : 70, a: 0.06 }); noise({ d: b ? 1.1 : 0.6, g: 0.35, f: 400, to: 150, q: 3 }); },
  boom() { noise({ d: 1.1, g: 0.8, f: 1800, to: 50 }); tone(110, { d: 1, g: 0.8, to: 24 }); },
  win() { [0, 0, 0, 5, 9, 12].forEach((n, i) => { const t = [0, 0.12, 0.24, 0.36, 0.5, 0.64][i]; tone(hz(n), { t, d: i === 5 ? 0.9 : 0.16, g: 0.17, type: 'square' }); tone(hz(n - 5), { t, d: i === 5 ? 0.9 : 0.16, g: 0.1, type: 'triangle' }); }); },
  lose() { [0, -2, -4, -7].forEach((n, i) => tone(hz(n - 5), { t: i * 0.2, d: 0.4, g: 0.18, type: 'triangle' })); },
  tap() { tone(hz(7), { d: 0.09, g: 0.18, type: 'triangle', to: hz(14) }); },
  stamp() { tone(140, { d: 0.14, g: 0.55, to: 50 }); noise({ d: 0.07, g: 0.35, f: 2200 }); },
};
// BGMシーケンサー
const BASS = { calm: [0, , , , 0, , , , -5, , , , -3, , , ,], battle: [0, , 0, , 3, , 0, , 5, , 3, , -2, , -2, 0], boss: [0, 0, , 0, 1, , 0, , 0, 0, , 0, -4, , -2, ,] };
export function tickMusic() {
  if (!ctx || ctx.state !== 'running') return;
  const bpm = mode === 'calm' ? 100 : mode === 'boss' ? 148 : 136, s16 = 60 / bpm / 4;
  if (nextT < ctx.currentTime - 0.3) nextT = ctx.currentTime;
  while (nextT < ctx.currentTime + 0.12) {
    const i = step % 16, t = Math.max(0, nextT - ctx.currentTime), n = BASS[mode][i];
    if (n !== undefined) tone(hz(n - 36), { t, d: s16 * 1.8, g: mode === 'calm' ? 0.13 : 0.2, type: mode === 'calm' ? 'triangle' : 'sawtooth' });
    if (mode === 'calm') { if ([0, 3, 6, 10, 13].includes(i)) tone(hz(PENTA[(step * 7 + (step >> 4)) % 5] - 12 + (i % 2) * 12), { t, d: 0.3, g: 0.05 }); if (i % 8 === 4) noise({ t, d: 0.05, g: 0.05, f: 5000, type: 'highpass' }); }
    else {
      if ([0, 6, 8, 11].includes(i)) { tone(105, { t, d: 0.2, g: 0.45, to: 42 }); noise({ t, d: 0.04, g: 0.12, f: 900 }); }
      if (i === 4 || i === 12) noise({ t, d: 0.13, g: 0.16, f: 1800, type: 'bandpass' });
      if (i % 2 === 0) noise({ t, d: 0.03, g: 0.05, f: 7000, type: 'highpass' });
      if (step % 64 >= 32 && i % 4 === 2) tone(hz([0, 3, 7, 10][(step >> 2) % 4] - 0), { t, d: 0.15, g: 0.045, type: 'square' });
    }
    nextT += s16; step++;
  }
}
