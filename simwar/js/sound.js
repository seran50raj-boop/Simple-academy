/* Sounds made in the browser (no audio files): monitor beeps, alarms and answer feedback.
   Starts only after the student taps something, and can be muted; the choice is remembered. */
const KEY = "sa-ps2-sound";
let ctx = null, master = null;
let on = (() => { try { return localStorage.getItem(KEY) !== "off"; } catch (_) { return true; } })();
let beatTimer = null, alarmTimer = null;
const listeners = new Set();

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
// unlock on the first tap anywhere (browsers block sound until then)
window.addEventListener("pointerdown", () => { if (on) audio(); }, { once: true, capture: true });

function tone(freq, dur, { type = "sine", gain = 0.25, when = 0, slide = 0 } = {}) {
  if (!on) return;
  const a = audio(); if (!a) return;
  const t = a.currentTime + when;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.linearRampToValueAtTime(freq + slide, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}

export const sound = {
  get on() { return on; },
  toggle() {
    on = !on;
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (_) {}
    if (!on) this.stopMonitor(); else audio();
    listeners.forEach(f => f(on));
    return on;
  },
  onChange(f) { listeners.add(f); return () => listeners.delete(f); },

  /* pulse-oximeter beep: pitch falls as saturation falls, like a real monitor */
  startMonitor(hr, spo2, alarming) {
    this.stopMonitor();
    if (!hr) return;
    const freq = () => 520 + Math.max(0, Math.min(100, spo2) - 80) * 22; // 80% ~520 Hz, 100% ~960 Hz
    const beat = () => tone(freq(), 0.09, { type: "sine", gain: 0.18 });
    beat();
    beatTimer = setInterval(beat, Math.round(60000 / hr));
    if (alarming) {
      // medium-priority alarm: three rising tones, repeated
      const alarm = () => { [0, 0.18, 0.36].forEach((w, i) => tone(660 + i * 110, 0.14, { type: "triangle", gain: 0.12, when: w })); };
      setTimeout(alarm, 600);
      alarmTimer = setInterval(alarm, 7000);
    }
  },
  stopMonitor() { clearInterval(beatTimer); clearInterval(alarmTimer); beatTimer = alarmTimer = null; },

  right() { tone(660, 0.12, { gain: 0.2 }); tone(990, 0.22, { gain: 0.2, when: 0.1 }); },
  xp() { tone(1320, 0.08, { type: "triangle", gain: 0.12, when: 0.25 }); },
  wrong() { tone(220, 0.28, { type: "sawtooth", gain: 0.08, slide: -60 }); },
  heartLost() { tone(392, 0.16, { type: "triangle", gain: 0.16 }); tone(262, 0.32, { type: "triangle", gain: 0.16, when: 0.14 }); },
  tap() { tone(1200, 0.03, { type: "triangle", gain: 0.05 }); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, { gain: 0.16, when: i * 0.12 })); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, 0.3, { type: "triangle", gain: 0.14, when: i * 0.2 })); },
};
