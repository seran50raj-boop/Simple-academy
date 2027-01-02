/* Sounds made in the browser (no audio files, no voices).
   Breath sounds are real recordings in ../audio; the monitor and feedback are simple tones.
   Starts only after the student taps something, and can be muted; the choice is remembered. */

const KEY = "sa-ps2-sound";
let ctx = null, master = null;
let on = (() => { try { return localStorage.getItem(KEY) !== "off"; } catch (_) { return true; } })();
const VKEY = "sa-ps2-volume";
let vol = (() => { try { const v = parseFloat(localStorage.getItem(VKEY)); return isNaN(v) ? 0.7 : Math.max(0, Math.min(1, v)); } catch (_) { return 0.7; } })();
let beatTimer = null, alarmTimer = null;
const listeners = new Set();

/* iPhone: play even when the side switch is on silent (newer Safari has a setting for this;
   older ones switch over once an ordinary <audio> element has played) */
let silentEl = null;
function playbackMode() {
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (_) {}
  if (silentEl) return;
  try {
    silentEl = new Audio("data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==");
    silentEl.setAttribute("playsinline", ""); silentEl.volume = 0.01;
    silentEl.play().catch(() => { silentEl = null; });
  } catch (_) { silentEl = null; }
}
function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (_) {}
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = vol * 0.72; master.connect(ctx.destination);
    ctx.onstatechange = () => listeners.forEach(f => f(on));
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
/* unlock on a tap anywhere. Phones only count the END of a touch as permission to play,
   so listen for that too, and keep listening until the sound is really running */
const UNLOCK = ["pointerup", "touchend", "click", "keydown"];
function unlockOnTap() {
  if (!on) return;
  playbackMode();
  const a = audio();
  if (a && a.state === "running") UNLOCK.forEach(e => window.removeEventListener(e, unlockOnTap, true));
  else if (a) a.resume().then(() => { if (a.state === "running") { UNLOCK.forEach(e => window.removeEventListener(e, unlockOnTap, true)); listeners.forEach(f => f(on)); } }).catch(() => {});
}
UNLOCK.forEach(e => window.addEventListener(e, unlockOnTap, true));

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
function thud(freq = 70, dur = 0.18, gain = 0.4, when = 0) { tone(freq, dur, { type: "sine", gain, when, slide: -freq * 0.4 }); }
/* a short burst of filtered noise: the finger striking the chest */
function knock(freq = 900, dur = 0.04, gain = 0.25, when = 0) {
  if (!on) return;
  const a = audio(); if (!a) return;
  const t = a.currentTime + when, n = Math.ceil(a.sampleRate * dur);
  const b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
  for (let k = 0; k < n; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / n, 3);
  const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = b; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 1.2; g.gain.value = gain;
  src.connect(f); f.connect(g); g.connect(master); src.start(t);
}

/* ---------- real clinical recordings (see audio/CREDITS.md) ---------- */
const AUDIO = new URL("../audio/", import.meta.url);
const cache = new Map();
function buffer(name) {
  const a = audio(); if (!a) return Promise.resolve(null);
  if (!cache.has(name)) {
    cache.set(name, fetch(new URL(name + ".mp3", AUDIO))
      .then(r => r.arrayBuffer())
      .then(d => new Promise((ok, no) => a.decodeAudioData(d, ok, no)))
      .catch(() => null));
  }
  return cache.get(name);
}
/* play a recording on a loop; returns a stop function (safe to call before it starts) */
function loop(name, gain = 0.8) {
  if (!on) return () => {};
  const a = audio(); if (!a) return () => {};
  let stopped = false, src = null, g = null;
  buffer(name).then(b => {
    if (!b || stopped || !on) return;
    src = a.createBufferSource(); g = a.createGain();
    src.buffer = b; src.loop = true;
    g.gain.setValueAtTime(0.0001, a.currentTime); g.gain.exponentialRampToValueAtTime(gain, a.currentTime + 0.3);
    src.connect(g); g.connect(master); src.start();
  });
  return () => {
    stopped = true;
    if (src) try { g.gain.setTargetAtTime(0.0001, a.currentTime, 0.06); src.stop(a.currentTime + 0.4); } catch (_) {}
  };
}

/* play a sound file once; resolves false if it couldn't be played (so a fallback can sound instead) */
function once(name, gain = 0.9) {
  const a = audio(); if (!a || !on) return Promise.resolve(false);
  return buffer(name).then(b => {
    if (!b || !on) return false;
    const src = a.createBufferSource(), g = a.createGain();
    src.buffer = b; g.gain.value = gain; src.connect(g); g.connect(master); src.start();
    return true;
  });
}
/* each lesson scene: a real recording on a loop, or a short repeating effect */
let clipStop = null, clipTimer = 0;
const SCENE_SOUNDS = {
  "approach:1": { loop: ["breathless", 0.7] },
  "approach:2": { every: 3000, play: () => { for (let i = 0; i < 2; i++) { tone(440, 0.4, { gain: .08, when: i * 0.6 }); tone(480, 0.4, { gain: .08, when: i * 0.6 }); } } },
  "airway:0": { loop: ["snoring", 0.9] },
  "airway:1": { loop: ["gurgling", 1] },
  "airway:2": { loop: ["stridor", 1] },
  // airway:3 is complete obstruction: deliberate silence
  "breathing:0": { loop: ["breathless", 0.8] },
  "breathing:1": { loop: ["wheeze", 1] },
  "breathing:2": { every: 900, play: (() => { let n = 0; return () => { n++ % 2 ? thud(140, .35, .35) : thud(90, .08, .35); }; })() },
  "circulation:1": { every: 1000, play: () => tone(1800, .02, { type: "square", gain: .02 }) },
  "circulation:2": { every: 520, play: () => { thud(58, .12, .45); thud(72, .1, .3, .14); } },
  "disability:1": { every: 3000, play: () => tone(2400, .015, { type: "square", gain: .05, when: .9 }) },
  "disability:2": { every: 4000, play: () => { tone(2000, .08, { type: "square", gain: .05, when: 2.6 }); } },
  "exposure:1": { every: 4000, play: () => { [0, .18, .36].forEach(w => tone(3000, .08, { type: "square", gain: .04, when: 2.4 + w })); } },
};

let sceneTimer = null, sceneKey = null, sceneStop = null, patientStop = null;

export const sound = {
  get on() { return on; },
  /* true once the browser is really playing (it stays silent until the first tap) */
  get live() { return !!ctx && ctx.state === "running"; },
  has(key) { return !!SCENE_SOUNDS[key]; },
  get volume() { return vol; },
  setVolume(v) {
    vol = Math.max(0, Math.min(1, v));
    try { localStorage.setItem(VKEY, String(vol)); } catch (_) {}
    if (master) master.gain.setTargetAtTime(vol * 0.72, ctx.currentTime, 0.05);
  },
  unlock() { if (on) { playbackMode(); const a = audio(); a && a.resume().then(() => listeners.forEach(f => f(on))).catch(() => {}); } },
  toggle() {
    on = !on;
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (_) {}
    if (!on) { this.stopMonitor(); this.stopScene(); if (silentEl) { silentEl.pause(); silentEl = null; } } else { playbackMode(); audio(); }
    listeners.forEach(f => f(on));
    return on;
  },
  onChange(f) { listeners.add(f); return () => listeners.delete(f); },

  /* pulse-oximeter beep: pitch falls as saturation falls, like a real monitor */
  startMonitor(hr, spo2, alarming, synced = false) {   // synced: the monitor on screen calls qrs() on each QRS (beep() stays the metronome)
    this.stopMonitor();
    if (!hr) return;
    const freq = () => 520 + Math.max(0, Math.min(100, spo2) - 80) * 22;  // 80% ~520 Hz, 100% ~960 Hz
    const beat = () => tone(freq(), 0.09, { type: "sine", gain: 0.14 });
    if (synced) this.qrs = beat; else { beat(); beatTimer = setInterval(beat, Math.round(60000 / hr)); }
    if (alarming) {                       // medium-priority alarm: three rising tones, repeated
      const alarm = () => { [0, 0.18, 0.36].forEach((w, i) => tone(660 + i * 110, 0.14, { type: "triangle", gain: 0.1, when: w })); };
      setTimeout(alarm, 600);
      alarmTimer = setInterval(alarm, 7000);
    }
  },
  stopMonitor() {
    clearInterval(beatTimer); clearInterval(alarmTimer); beatTimer = alarmTimer = null; this.qrs = null;
    if (patientStop) { patientStop(); patientStop = null; }
  },

  /* looping sound for the lesson scene on screen */
  scene(key) {
    if (key === sceneKey && (sceneTimer || sceneStop)) return;
    this.stopScene(); sceneKey = key;
    const sc = SCENE_SOUNDS[key]; if (!sc || !on) return;
    if (sc.loop) { sceneStop = loop(...sc.loop); return; }
    sc.play(); sceneTimer = setInterval(() => sc.play(), sc.every);
  },
  stopScene() {
    clearInterval(sceneTimer); sceneTimer = null; sceneKey = null;
    if (sceneStop) { sceneStop(); sceneStop = null; }
  },

  /* the case patient: real fast breathing, with real gurgling or wheeze on top when present */
  patient(rr, { wheeze = false, gurgle = false } = {}) {
    if (patientStop) { patientStop(); patientStop = null; }
    if (!on || !rr) return;
    const stops = [loop("breathless", 0.35)];
    if (wheeze) stops.push(loop("wheeze", 0.55));
    if (gurgle) stops.push(loop("gurgling", 0.7));
    patientStop = () => stops.forEach(f => f());
  },

  right() { tone(660, 0.12, { gain: 0.2 }); tone(990, 0.22, { gain: 0.2, when: 0.1 }); },
  xp() { tone(1320, 0.08, { type: "triangle", gain: 0.12, when: 0.25 }); },
  wrong() { tone(220, 0.28, { type: "sawtooth", gain: 0.08, slide: -60 }); },
  heartLost() { tone(392, 0.16, { type: "triangle", gain: 0.16 }); tone(262, 0.32, { type: "triangle", gain: 0.16, when: 0.14 }); },
  tap() { tone(1200, 0.03, { type: "triangle", gain: 0.05 }); },
  /* percussion notes: resonant (normal lung), dull (fluid), hyper-resonant (air) */
  /* percussion notes: modelled sound files (finger strike through the chest's own resonance), tones if they can't load */
  percuss(kind) {
    const k = kind === "dull" || kind === "hyper" ? kind : "resonant";
    once("perc-" + k, 1).then(ok => { if (!ok) this.percussTone(k); });
  },
  percussTone(kind) {
    if (kind === "dull") { knock(1400, 0.03, 0.35); tone(240, 0.07, { gain: 0.32, slide: -40 }); tone(480, 0.05, { gain: 0.08 }); }
    else if (kind === "hyper") { knock(500, 0.04, 0.3); tone(92, 0.62, { gain: 0.6, slide: -8 }); tone(184, 0.4, { gain: 0.16 }); tone(276, 0.25, { gain: 0.06 }); }
    else { knock(800, 0.035, 0.3); tone(135, 0.26, { gain: 0.48, slide: -14 }); tone(270, 0.16, { gain: 0.1 }); }
  },
  /* the CPR practice beat. Not called beep: that name is the synced monitor's, and stopMonitor() clears it */
  metro(accent = false) { tone(accent ? 1760 : 1320, 0.05, { type: "square", gain: accent ? 0.09 : 0.07 }); },
  /* play one recording for a few seconds (the breath-sounds card); a new clip stops the last one */
  clip(name, secs = 4.5) {
    if (clipStop) { clipStop(); clipStop = null; clearTimeout(clipTimer); }
    if (!on) return;
    const stop = loop(name, 0.9); clipStop = stop;
    clipTimer = setTimeout(() => { if (clipStop === stop) { stop(); clipStop = null; } }, secs * 1000);
  },
  stopClip() { if (clipStop) { clipStop(); clipStop = null; clearTimeout(clipTimer); } },
  ensureOn() { if (!on) this.toggle(); this.unlock(); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, { gain: 0.16, when: i * 0.12 })); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, 0.3, { type: "triangle", gain: 0.14, when: i * 0.2 })); },
};
