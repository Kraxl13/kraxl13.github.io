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
  // Fanfare für einen bezwungenen Berg: Hornstoß, Akkord und Glitzern
  fanfare: (big) => {
    [[392, 0], [523, 0.16], [659, 0.32], [784, 0.48]].forEach(([f, d]) => { tone(f, 0.22, 'sawtooth', 0.045, d); tone(f / 2, 0.22, 'triangle', 0.08, d); });
    [523, 659, 784].forEach((f) => tone(f, 1.1, 'triangle', 0.07, 0.68));
    tone(1047, 1.2, 'sawtooth', 0.03, 0.68);
    tone(65, 0.6, 'sine', 0.2, 0.66); tone(98, 0.5, 'sine', 0.12, 0.7);
    [1568, 2093, 2637, 2093, 3136].forEach((f, i) => tone(f, 0.12, 'sine', 0.035, 1.1 + i * 0.09));
    if (big) [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.5, 'triangle', 0.08, 1.7 + i * 0.14));
  },
  motor: () => { tone(70 + Math.random() * 12, 0.16, 'sawtooth', 0.035); tone(140 + Math.random() * 20, 0.1, 'square', 0.012); },
  steam: () => { tone(1800 + Math.random() * 900, 0.09, 'sawtooth', 0.008); tone(120 + Math.random() * 20, 0.12, 'triangle', 0.02, 0.02); },
  flip: () => { [380, 520, 700, 940].forEach((f, i) => tone(f, 0.08, 'sine', 0.035, i * 0.05)); tone(220, 0.12, 'triangle', 0.04, 0.34); },
  whoosh: () => { [900, 700, 520, 380, 260, 180].forEach((f, i) => tone(f, 0.07, 'triangle', 0.025, i * 0.035)); },
  timeout: () => { tone(330, 0.2, 'sine', 0.1); tone(247, 0.35, 'sine', 0.1, 0.18); }
};
