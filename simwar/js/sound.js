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

/* ---------- clinical sounds built from noise and tones ---------- */
let noiseBuf = null;
function noise() {
  const a = audio(); if (!a) return null;
  if (!noiseBuf) {
    noiseBuf = a.createBuffer(1, a.sampleRate * 2, a.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const n = a.createBufferSource(); n.buffer = noiseBuf; n.loop = true; return n;
}
/* shaped burst of filtered noise: breath, snore, stridor */
function breath(dur, { type = "bandpass", freq = 700, q = 0.8, gain = 0.2, when = 0, flutter = 0, attack = 0.25 } = {}) {
  if (!on) return;
  const a = audio(), n = noise(); if (!a || !n) return;
  const t = a.currentTime + when;
  const f = a.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = a.createGain(); g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + dur * attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  n.connect(f); f.connect(g);
  if (flutter) {                       // palate flutter for snoring
    const lfo = a.createOscillator(), lg = a.createGain();
    lfo.frequency.value = flutter; lg.gain.value = gain * 0.9;
    const am = a.createGain(); am.gain.value = 0.1;
    lfo.connect(lg); lg.connect(am.gain); g.connect(am); am.connect(master);
    lfo.start(t); lfo.stop(t + dur + 0.05);
  } else g.connect(master);
  n.start(t); n.stop(t + dur + 0.05);
}
function thud(freq = 70, dur = 0.18, gain = 0.4, when = 0) { tone(freq, dur, { type: "sine", gain, when, slide: -freq * 0.4 }); }
function bubble(when) { const f = 250 + Math.random() * 500; tone(f, 0.06 + Math.random() * 0.05, { type: "sine", gain: 0.12, when, slide: f * 0.8 }); }
function say(text, { rate = 1, pitch = 1, male = false } = {}) {
  if (!on || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.rate = rate; u.pitch = pitch; u.lang = "en-IN";
  const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
  const pick = vs.find(v => male ? /male|ravi|rishi|david|daniel|google uk english male/i.test(v.name) : /female|veena|heera|samantha|zira|google uk english female/i.test(v.name)) || vs.find(v => /en-IN/i.test(v.lang)) || vs[0];
  if (pick) u.voice = pick;
  speechSynthesis.speak(u);
}

/* each scene: a function that plays one cycle, and how often to repeat it (ms); once=true plays a single time */
const SCENE_SOUNDS = {
  "approach:1": { once: true, play: () => { say("Are you all right?", { rate: 1, pitch: 1.05 }); setTimeout(() => say("I can't… breathe…", { rate: .8, pitch: .8, male: true }), 1500); } },
  "approach:2": { every: 3000, play: () => { for (let i = 0; i < 2; i++) { tone(440, 0.4, { gain: .08, when: i * 0.6 }); tone(480, 0.4, { gain: .08, when: i * 0.6 }); } } },
  "airway:0": { every: 2600, play: () => { breath(1.2, { type: "lowpass", freq: 320, q: 1, gain: .5, flutter: 32, attack: .4 }); breath(1.0, { freq: 500, gain: .06, when: 1.3 }); } },
  "airway:1": { every: 1800, play: () => { breath(1.3, { type: "lowpass", freq: 600, gain: .06 }); for (let i = 0; i < 9; i++) bubble(Math.random() * 1.3); } },
  "airway:2": { every: 1400, play: () => { breath(0.75, { freq: 1050, q: 14, gain: .35, attack: .35 }); tone(980, 0.7, { type: "sine", gain: .05, slide: 60 }); } },
  "airway:3": { every: 1600, play: () => { thud(55, .22, .35); thud(60, .2, .25, .8); } },
  "breathing:0": { every: 2000, play: () => { breath(0.8, { freq: 900, q: .7, gain: .16 }); breath(0.9, { freq: 600, q: .7, gain: .12, when: .95 }); } },
  "breathing:1": { every: 1600, play: () => { breath(.55, { freq: 700, gain: .08 }); breath(.9, { freq: 500, gain: .06, when: .6 }); tone(420, .8, { type: "triangle", gain: .05, when: .6, slide: -30 }); tone(560, .8, { type: "triangle", gain: .035, when: .62, slide: -40 }); } },
  "breathing:2": { every: 900, play: (() => { let n = 0; return () => { n++ % 2 ? thud(140, .35, .35) : thud(90, .08, .35); }; })() },
  "circulation:1": { every: 1000, play: () => tone(1800, .02, { type: "square", gain: .02 }) },
  "circulation:2": { every: 520, play: () => { thud(58, .12, .45); thud(72, .1, .3, .14); } },
  "disability:1": { every: 3000, play: () => tone(2400, .015, { type: "square", gain: .05, when: .9 }) },
  "disability:2": { every: 4000, play: () => { tone(2000, .08, { type: "square", gain: .05, when: 2.6 }); } },
  "exposure:1": { every: 4000, play: () => { [0, .18, .36].forEach(w => tone(3000, .08, { type: "square", gain: .04, when: 2.4 + w })); } },
};
let sceneTimer = null, sceneKey = null, patientTimer = null;

export const sound = {
  get on() { return on; },
  toggle() {
    on = !on;
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (_) {}
    if (!on) { this.stopMonitor(); this.stopScene(); } else audio();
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
  stopMonitor() { clearInterval(beatTimer); clearInterval(alarmTimer); clearInterval(patientTimer); beatTimer = alarmTimer = patientTimer = null; },

  /* looping sound for the lesson scene on screen */
  scene(key) {
    if (key === sceneKey && sceneTimer) return;
    this.stopScene(); sceneKey = key;
    const sc = SCENE_SOUNDS[key]; if (!sc || !on) return;
    sc.play();
    if (!sc.once) sceneTimer = setInterval(() => sc.play(), sc.every);
  },
  stopScene() { clearInterval(sceneTimer); sceneTimer = null; sceneKey = null; try { speechSynthesis.cancel(); } catch (_) {} },

  /* Mr Rao breathing at his rate, with a wheeze when present; he speaks at the airway step */
  patient(rr, { wheeze = false, speak = null } = {}) {
    clearInterval(patientTimer); patientTimer = null;
    if (!on || !rr) return;
    const period = 60000 / rr;
    const cycle = () => {
      const p = period / 1000;
      breath(p * .4, { freq: 800, q: .7, gain: .07 });
      breath(p * .5, { freq: 550, q: .7, gain: .05, when: p * .45 });
      if (wheeze) tone(450, p * .45, { type: "triangle", gain: .03, when: p * .47, slide: -30 });
    };
    cycle(); patientTimer = setInterval(cycle, period);
    if (speak) setTimeout(() => say(speak, { rate: .7, pitch: .75, male: true }), 700);
  },

  right() { tone(660, 0.12, { gain: 0.2 }); tone(990, 0.22, { gain: 0.2, when: 0.1 }); },
  xp() { tone(1320, 0.08, { type: "triangle", gain: 0.12, when: 0.25 }); },
  wrong() { tone(220, 0.28, { type: "sawtooth", gain: 0.08, slide: -60 }); },
  heartLost() { tone(392, 0.16, { type: "triangle", gain: 0.16 }); tone(262, 0.32, { type: "triangle", gain: 0.16, when: 0.14 }); },
  tap() { tone(1200, 0.03, { type: "triangle", gain: 0.05 }); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, { gain: 0.16, when: i * 0.12 })); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, 0.3, { type: "triangle", gain: 0.14, when: i * 0.2 })); },
};
