// Kleine Soundeffekte, im Browser erzeugt (keine Audiodateien nötig).
let ctx = null;
let on = true;
try { on = localStorage.getItem('gq-sound') !== 'off'; } catch (e) { /* ohne Speicher: Ton an */ }

export const soundOn = () => on;
export function toggleSound() {
  on = !on;
  try { localStorage.setItem('gq-sound', on ? 'on' : 'off'); } catch (e) { /* egal */ }
  return on;
}

function tone(freq, dur, type = 'sine', vol = 0.12, delay = 0) {
  if (!on) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.05);
  } catch (e) { /* kein Audio verfügbar */ }
}

export const sfx = {
  tick: () => tone(880, 0.07, 'square', 0.05),
  wrong: () => { tone(220, 0.15, 'sawtooth', 0.06); tone(180, 0.2, 'sawtooth', 0.06, 0.1); },
  step: () => tone(300 + Math.random() * 60, 0.05, 'triangle', 0.05),
  ok: (tier) => {
    const base = [392, 440, 523, 587, 659][tier] || 440;
    tone(base, 0.18, 'triangle'); tone(base * 1.25, 0.18, 'triangle', 0.12, 0.12); tone(base * 1.5, 0.3, 'triangle', 0.12, 0.24);
  },
  summit: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.13, i * 0.12)),
  timeout: () => { tone(330, 0.2, 'sine', 0.1); tone(247, 0.35, 'sine', 0.1, 0.18); }
};
