// 音はすべてその場で合成（音声ファイルなし）
let ctx, master, mus, nb, muted = false, step = 0, next = 0, theme = 'island', on = false;
const hz = (n) => 440 * 2 ** (n / 12), PENTA = [0, 2, 4, 7, 9];
export function unlock() {
  if (ctx) { if (ctx.state !== 'running') ctx.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A(); ctx.resume();
  const c = ctx.createDynamicsCompressor(); c.connect(ctx.destination); master = ctx.createGain(); master.gain.value = muted ? 0 : 0.7; master.connect(c); mus = ctx.createGain(); mus.gain.value = 0.5; mus.connect(master);
  nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; next = ctx.currentTime + 0.1;
}
export const setMuted = (m) => { muted = m; if (master) master.gain.setTargetAtTime(m ? 0 : 0.7, ctx.currentTime, 0.03); };
export const pause = (p) => { if (ctx) p ? ctx.suspend() : ctx.resume(); };
export const music = (t, o = true) => { theme = t; on = o; };
function tone(f, { t = 0, d = 0.2, g = 0.2, type = 'sine', to, a = 0.004, out } = {}) { if (!ctx) return; const s = ctx.currentTime + t, o = ctx.createOscillator(), v = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d); v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(g, s + a); v.gain.exponentialRampToValueAtTime(0.0008, s + d); o.connect(v).connect(out || master); o.start(s); o.stop(s + d + 0.02); }
function noise({ t = 0, d = 0.15, g = 0.3, f = 1000, to, type = 'lowpass', q = 0.7, out } = {}) { if (!ctx) return; const s = ctx.currentTime + t, b = ctx.createBufferSource(), l = ctx.createBiquadFilter(), v = ctx.createGain(); b.buffer = nb; b.loop = true; l.type = type; l.Q.value = q; l.frequency.setValueAtTime(f, s); if (to) l.frequency.exponentialRampToValueAtTime(to, s + d); v.gain.setValueAtTime(g, s); v.gain.exponentialRampToValueAtTime(0.0008, s + d); b.connect(l).connect(v).connect(out || master); b.start(s, Math.random() * 0.5); b.stop(s + d + 0.02); }
const S = { island: { bpm: 112, ch: [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]], w: 'triangle' }, canyon: { bpm: 100, ch: [[-3, 0, 4], [-5, 0, 3], [-7, -3, 0], [-5, -1, 2]], w: 'square' }, neon: { bpm: 126, ch: [[-3, 0, 4], [-7, -3, 0], [0, 4, 7], [-5, -1, 2]], w: 'sawtooth' } };
export function tick() {
  if (!ctx || !on || muted) { if (ctx) next = ctx.currentTime + 0.05; return; } if (next < ctx.currentTime - 0.3) next = ctx.currentTime;
  while (next < ctx.currentTime + 0.15) { const q = S[theme], b = 60 / q.bpm / 4, t = next - ctx.currentTime, k = step % 16, c = q.ch[Math.floor(step / 16) % 4], lo = q.w === 'triangle' ? 0.16 : 0.055, O = { t: Math.max(0, t), out: mus };
    if (k % 8 === 0 || k === 6) tone(hz(c[0] - 24 - 9 + 12), { ...O, d: 0.28, g: 0.34, type: 'triangle' }); if ([0, 3, 6, 10, 12, 14].includes(k)) tone(hz(c[(step * 7) % 3] - 9 + 12 * ((step >> 2) % 2)), { ...O, d: 0.22, g: lo, type: q.w }); if (k % 8 === 4) noise({ ...O, d: 0.1, g: 0.13, f: 1800, type: 'bandpass' }); if (k % 2 === 0) noise({ ...O, d: 0.03, g: 0.05, f: 8000, type: 'highpass' }); if (k % 4 === 0) tone(120, { ...O, d: 0.14, g: 0.3, to: 42 }); step++; next += b; }
}
export const sfx = {
  tap() { tone(660, { d: 0.08, g: 0.16, type: 'triangle' }); tone(990, { t: 0.04, d: 0.08, g: 0.1, type: 'triangle' }); },
  pull(p) { tone(180 + p * 420, { d: 0.05, g: 0.06, type: 'square' }); },
  shot(p, just) { noise({ d: 0.1, g: 0.5, f: 3200, to: 300 }); tone(240, { d: 0.14, g: 0.6, to: 60 }); noise({ d: 0.35 + p * 0.3, g: 0.22 + p * 0.2, f: 700, to: 4200, type: 'bandpass', q: 1.3 }); if (just) { [0, 7, 12, 19].forEach((n, i) => tone(hz(n), { t: i * 0.045, d: 0.4, g: 0.16, type: 'triangle' })); tone(70, { d: 0.6, g: 0.7, to: 28 }); noise({ d: 0.7, g: 0.5, f: 1600, to: 80 }); } },
  turbo() { noise({ d: 0.6, g: 0.5, f: 400, to: 5200, type: 'bandpass', q: 1.1 }); tone(110, { d: 0.5, g: 0.4, type: 'sawtooth', to: 520 }); tone(60, { d: 0.4, g: 0.6, to: 30 }); },
  land(v, s) { const g = Math.min(0.5, v * 0.03); if (s === 'sand') noise({ d: 0.2, g, f: 900, to: 200 }); else { tone(150, { d: 0.1, g, to: 60 }); noise({ d: 0.05, g: g * 0.5, f: 1400 }); } },
  coin(i) { const n = PENTA[i % 5] + 12 * Math.min(3, Math.floor(i / 5)) + 3; tone(hz(n), { d: 0.1, g: 0.15, type: 'square' }); tone(hz(n + 7), { t: 0.05, d: 0.28, g: 0.13, type: 'square' }); },
  bumper(i) { tone(hz(PENTA[i % 5] + 12), { d: 0.22, g: 0.24, type: 'square', to: hz(PENTA[i % 5] + 24) }); tone(140, { d: 0.14, g: 0.5, to: 50 }); },
  spring() { tone(180, { d: 0.45, g: 0.4, type: 'triangle', to: 900 }); tone(360, { t: 0.03, d: 0.4, g: 0.15, to: 1500 }); }, boost() { noise({ d: 0.45, g: 0.4, f: 500, to: 6000, type: 'bandpass' }); tone(220, { d: 0.35, g: 0.25, type: 'sawtooth', to: 880 }); },
  ring(i) { [0, 4, 7, 12].forEach((n, k) => tone(hz(n + 3 + Math.min(12, i * 2)), { t: k * 0.04, d: 0.5, g: 0.13, type: 'triangle' })); noise({ d: 0.3, g: 0.12, f: 5000, type: 'highpass' }); },
  crate() { noise({ d: 0.22, g: 0.55, f: 2600, to: 300 }); tone(190, { d: 0.12, g: 0.4, type: 'square', to: 60 }); }, boom() { noise({ d: 1.2, g: 0.9, f: 1800, to: 50 }); tone(110, { d: 1, g: 0.9, to: 24 }); }, load() { tone(300, { d: 0.5, g: 0.2, type: 'square', to: 80 }); [0.3, 0.5, 0.7].forEach((t, i) => tone(hz(i * 4), { t, d: 0.1, g: 0.18, type: 'square' })); },
  warp() { tone(900, { d: 0.5, g: 0.25, to: 120 }); tone(300, { t: 0.35, d: 0.5, g: 0.25, to: 1600 }); }, hit() { tone(320, { d: 0.15, g: 0.4, type: 'square', to: 90 }); noise({ d: 0.1, g: 0.4, f: 2000 }); }, wall() { tone(500, { d: 0.1, g: 0.15, type: 'triangle', to: 300 }); }, pin() { [1400, 2100, 2800].forEach((f) => tone(f, { d: 0.9, g: 0.12 })); },
  knock() { tone(1100, { d: 0.07, g: 0.35, type: 'triangle', to: 700 }); noise({ d: 0.03, g: 0.3, f: 4000 }); }, out() { noise({ d: 0.7, g: 0.5, f: 1500, to: 250 }); tone(420, { t: 0.2, d: 0.6, g: 0.2, type: 'triangle', to: 130 }); }, beat() { tone(70, { d: 0.16, g: 0.6, to: 40 }); tone(62, { t: 0.17, d: 0.18, g: 0.45, to: 36 }); },
  cup(l) { noise({ d: 0.08, g: 0.3, f: 900 }); [520, 430, 360, 310].forEach((f, i) => tone(f, { t: i * 0.07, d: 0.06, g: 0.25, type: 'triangle' })); const n = l > 2 ? [0, 4, 7, 12, 16, 19, 24, 28, 31] : l > 1 ? [0, 4, 7, 12, 16, 19] : [0, 4, 7, 12]; n.forEach((k, i) => { tone(hz(k + 3), { t: 0.3 + i * 0.075, d: 0.6, g: 0.18, type: 'triangle' }); if (l > 1) tone(hz(k - 9), { t: 0.3 + i * 0.075, d: 0.4, g: 0.05, type: 'sawtooth' }); }); if (l > 2) [1, 1.35, 1.8, 2.3].forEach((t) => { noise({ t, d: 0.8, g: 0.4, f: 2200, to: 100 }); tone(100, { t, d: 0.5, g: 0.5, to: 30 }); }); }, count(i) { tone(hz(i % 24), { d: 0.05, g: 0.1, type: 'square' }); },
  turn() { [7, 12].forEach((n, i) => tone(hz(n), { t: i * 0.09, d: 0.25, g: 0.18, type: 'triangle' })); },
};
