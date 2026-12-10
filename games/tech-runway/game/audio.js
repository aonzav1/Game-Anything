// Cozy Pixel chiptune & wooden tap Web Audio kit for Runway 2026.
// Lazy AudioContext initialized outside user click; plays only after first gesture.
(() => {
  let ac = null;
  let on = true;
  const ctx = () => {
    if (!ac) {
      try { ac = new (window.AudioContext || window.webkitAudioContext)(); }
      catch { ac = null; }
    }
    return ac;
  };

  function tone(freq, dur, { type = 'triangle', gain = 0.14, slide = 0, delay = 0 } = {}) {
    const a = ctx();
    if (!a || !on) return;
    const t = a.currentTime + delay;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  function noise(dur, { gain = 0.2, freq = 900, q = 1, delay = 0, type = 'bandpass' } = {}) {
    const a = ctx();
    if (!a || !on) return;
    const t = a.currentTime + delay;
    const n = Math.floor(a.sampleRate * dur);
    const buf = a.createBuffer(1, n, a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = a.createBufferSource();
    const f = a.createBiquadFilter();
    const g = a.createGain();
    s.buffer = buf;
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    g.gain.value = gain;
    s.connect(f).connect(g).connect(a.destination);
    s.start(t);
  }

  const SFX = {
    click() {
      noise(0.035, { gain: 0.14, freq: 1400, type: 'bandpass' });
      tone(440, 0.06, { type: 'triangle', gain: 0.09 });
    },
    stamp() {
      noise(0.09, { gain: 0.35, freq: 240, type: 'lowpass' });
      tone(120, 0.16, { type: 'triangle', gain: 0.28, slide: -45 });
    },
    build() {
      tone(392, 0.09, { type: 'square', gain: 0.05 });
      tone(523, 0.12, { type: 'square', gain: 0.05, delay: 0.08 });
    },
    levelup() {
      [523, 659, 784, 1047].forEach((f, i) =>
        tone(f, 0.18, { type: 'square', gain: 0.06, delay: i * 0.07 })
      );
    },
    ai() {
      [440, 659, 880, 1175].forEach((f, i) =>
        tone(f, 0.22, { type: 'sine', gain: 0.09, delay: i * 0.045 })
      );
    },
    coin() {
      tone(988, 0.07, { type: 'square', gain: 0.055 });
      tone(1319, 0.18, { type: 'square', gain: 0.055, delay: 0.07 });
    },
    warn() {
      tone(220, 0.16, { type: 'sawtooth', gain: 0.06, slide: -40 });
      tone(175, 0.24, { type: 'sawtooth', gain: 0.05, delay: 0.14, slide: -35 });
    },
    win() {
      [523, 659, 784, 1047, 1319].forEach((f, i) =>
        tone(f, 0.35, { type: 'triangle', gain: 0.12, delay: i * 0.11 })
      );
    },
    lose() {
      [392, 349, 311, 262].forEach((f, i) =>
        tone(f, 0.35, { type: 'sawtooth', gain: 0.055, delay: i * 0.2, slide: i === 3 ? -50 : 0 })
      );
    },
  };

  if (window.requestIdleCallback) window.requestIdleCallback(() => ctx(), { timeout: 400 });
  else setTimeout(() => ctx(), 400);

  window.GAAudio = {
    play(name, arg) {
      try { if (on) SFX[name]?.(arg); }
      catch { /* audio optional */ }
    },
    toggle() {
      on = !on;
      return on;
    },
    get on() { return on; },
    unlock() {
      const a = ctx();
      if (a && a.state === 'suspended') a.resume();
    },
  };
})();
