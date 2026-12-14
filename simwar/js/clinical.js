/* Clinical breath sounds, built sample by sample from their published acoustic features.
   Each function returns one breath cycle (Float32Array) that loops seamlessly.

   Reference features (ATS / ERS lung sound nomenclature, snoring acoustics literature):
   - Normal breath: soft broadband noise, most energy 100–600 Hz, inspiration louder than expiration.
   - Snoring: inspiratory; soft-palate flutter makes a train of pulses at a low pitch (~80–150 Hz)
     with harmonics, shaped by the throat; energy mostly 100–500 Hz. Irregular, never perfectly steady.
   - Gurgling: wet, bubbling rattle of secretions in the upper airway, on breathing in AND out;
     many short irregular bubble pops (low–mid pitch) riding on a coarse wet rumble.
   - Stridor: loud, high-pitched, monophonic, harsh; mainly inspiratory; rises with airflow.
   - Wheeze: musical, continuous (>250 ms), dominant pitch 400 Hz or more, often several notes
     at once (polyphonic) in asthma; mainly expiratory, with a long expiration. */

const TAU = Math.PI * 2;

/* simple biquad filters (RBJ cookbook), run over a whole array */
function biquad(x, sr, type, f0, q = 0.707) {
  const w = TAU * f0 / sr, c = Math.cos(w), s = Math.sin(w), a = s / (2 * q);
  let b0, b1, b2, a0, a1, a2;
  if (type === "lp") { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; }
  else if (type === "hp") { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; }
  else { b0 = a; b1 = 0; b2 = -a; } // band-pass, 0 dB peak
  a0 = 1 + a; a1 = -2 * c; a2 = 1 - a;
  const y = new Float32Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const v = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v;
  }
  return y;
}
const noise = n => { const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; return a; };
/* smooth random wander between -1 and 1, changing about `rate` times a second */
function wander(n, sr, rate) {
  const out = new Float32Array(n); let v = 0, target = 0, step = Math.max(1, Math.round(sr / rate));
  for (let i = 0; i < n; i++) { if (i % step === 0) target = Math.random() * 2 - 1; v += (target - v) * (rate * 4 / sr); out[i] = v; }
  return out;
}
/* airflow shape: a breath in (0..ti) then out (ti..ti+te); in = positive, out = negative */
function flow(t, ti, te) {
  if (t < ti) return Math.pow(Math.sin(Math.PI * t / ti), 0.8);
  if (t < ti + te) { const u = (t - ti) / te; return -Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), 0.9) * (u < 1 / 1.15 ? 1 : 0); }
  return 0;
}
function normalise(x, peak = 0.9) {
  let m = 0; for (const v of x) m = Math.max(m, Math.abs(v));
  if (m > 0) for (let i = 0; i < x.length; i++) x[i] *= peak / m;
  // short fades so the loop never clicks
  const f = Math.min(400, x.length >> 4);
  for (let i = 0; i < f; i++) { x[i] *= i / f; x[x.length - 1 - i] *= i / f; }
  return x;
}
/* the breath itself: shaped noise. Inspiration a little brighter and louder. */
function breathNoise(n, sr, ti, te, { inGain = 1, outGain = 0.6, bright = 900 } = {}) {
  const hi = biquad(biquad(noise(n), sr, "lp", bright, 0.6), sr, "hp", 120);
  const lo = biquad(noise(n), sr, "lp", 400, 0.7);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const f = flow(i / sr, ti, te);
    const g = f > 0 ? f * inGain : -f * outGain;
    out[i] = g * (0.7 * hi[i] + 0.5 * lo[i]);
  }
  return out;
}
const cycle = rr => { const p = 60 / rr; return { p, ti: p * 0.4, te: p * 0.55 }; };

/* ---------------- the sounds ---------------- */

export function breath(sr, rr = 16, effort = 1) {
  const { p, ti, te } = cycle(rr), n = Math.round(p * sr);
  return normalise(breathNoise(n, sr, ti, te, { inGain: 1, outGain: 0.55, bright: 700 + effort * 500 }), 0.5 + 0.3 * effort);
}

export function snore(sr) {
  const ti = 1.5, te = 2.1, p = 3.9, n = Math.round(p * sr);
  const jitter = wander(n, sr, 6), amp = wander(n, sr, 9);
  // soft-palate flutter: a train of short pulses, each the palate slapping shut
  const src = new Float32Array(n);
  let phase = 0, f0 = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr, fl = flow(t, ti, te);
    if (fl <= 0.15) { phase = 0; continue; }           // snores on breathing in
    f0 = 92 * (1 + 0.1 * jitter[i]) * (0.9 + 0.15 * fl);
    phase += f0 / sr;
    if (phase >= 1) phase -= 1;
    // asymmetric pulse: quick closure then slow opening; turbulence gated by the opening
    const pulse = Math.exp(-phase * 9) - 0.25;
    const g = Math.pow((fl - 0.15) / 0.85, 1.2) * (0.85 + 0.15 * amp[i]);
    src[i] = g * pulse;
  }
  // throat resonances (formants) give it the "snorting" colour
  const f1 = biquad(src, sr, "bp", 420, 2.2), f2 = biquad(src, sr, "bp", 1100, 3), f3 = biquad(src, sr, "lp", 260, 0.9);
  const turb = biquad(biquad(noise(n), sr, "lp", 1800), sr, "hp", 200);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sr, fl = flow(t, ti, te);
    const open = Math.max(0, src[i]) * 1.4;        // noise bursts as the palate opens
    out[i] = 1.6 * f3[i] + 1.1 * f1[i] + 0.5 * f2[i] + 0.35 * turb[i] * open
      + (fl < 0 ? -fl * 0.08 * turb[i] : 0);       // quiet breath out
  }
  return normalise(out, 0.95);
}

export function gurgle(sr) {
  const ti = 1.3, te = 1.7, p = 3.2, n = Math.round(p * sr);
  const out = breathNoise(n, sr, ti, te, { inGain: 0.25, outGain: 0.2, bright: 600 });
  // coarse wet rumble: low noise broken up irregularly
  const rum = biquad(noise(n), sr, "lp", 320, 1.2), chop = wander(n, sr, 28);
  for (let i = 0; i < n; i++) {
    const fl = Math.abs(flow(i / sr, ti, te));
    out[i] += 0.55 * fl * rum[i] * Math.max(0, chop[i] + 0.2);
  }
  // bubbles: each one a short pop whose pitch rises as it bursts, scattered with the airflow
  let t = 0;
  while (t < p) {
    const fl = Math.abs(flow(t, ti, te));
    const rate = 6 + 70 * fl;                       // more bubbles when more air moves
    t += -Math.log(1 - Math.random()) / rate;
    if (fl < 0.12 || t >= p) continue;
    const f = 140 + Math.random() * Math.random() * 520, d = 0.018 + Math.random() * 0.05;
    const a = (0.25 + Math.random() * 0.75) * fl, start = Math.round(t * sr), len = Math.round(d * sr);
    let ph = 0;
    for (let k = 0; k < len && start + k < n; k++) {
      const u = k / len, freq = f * (1 + 0.9 * u);
      ph += TAU * freq / sr;
      out[start + k] += a * Math.sin(ph) * Math.exp(-u * 4) * Math.min(1, k / 30);
    }
  }
  return normalise(biquad(out, sr, "lp", 1600), 0.9);
}

export function stridor(sr) {
  const ti = 1.05, te = 1.35, p = 2.5, n = Math.round(p * sr);
  const vib = wander(n, sr, 10), rough = wander(n, sr, 45);
  const tone = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const fl = flow(i / sr, ti, te);
    if (fl <= 0) continue;
    const f = 760 + 160 * fl + 18 * vib[i];          // pitch climbs with inspiratory flow
    ph += TAU * f / sr;
    // a reedy, harsh note: fundamental plus strong harmonics, with crowing roughness
    const w = Math.sin(ph) + 0.55 * Math.sin(2 * ph + 0.3) + 0.3 * Math.sin(3 * ph + 0.9) + 0.12 * Math.sin(4 * ph);
    tone[i] = Math.pow(fl, 1.4) * w * (0.8 + 0.2 * rough[i]);
  }
  const hiss = biquad(noise(n), sr, "bp", 1400, 1.4);
  const out = breathNoise(n, sr, ti, te, { inGain: 0.35, outGain: 0.3, bright: 1500 });
  for (let i = 0; i < n; i++) {
    const fl = Math.max(0, flow(i / sr, ti, te));
    out[i] += 0.55 * tone[i] + 0.35 * fl * hiss[i];
  }
  return normalise(out, 0.85);
}

export function wheeze(sr, rr = 22) {
  // short breath in, long breath out (air trapping); several notes at once on breathing out
  const p = 60 / rr, ti = p * 0.33, te = p * 0.62, n = Math.round(p * sr);
  const out = breathNoise(n, sr, ti, te, { inGain: 0.7, outGain: 0.45, bright: 1000 });
  const notes = [[440, 1, 0.08], [575, 0.6, 0.0], [700, 0.38, 0.15]];
  const vib = wander(n, sr, 5);
  for (const [f0, a, delay] of notes) {
    let ph = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr - ti - delay * te;
      if (t < 0 || t > te * 0.85) continue;
      const u = t / (te * 0.85), env = Math.sin(Math.PI * Math.min(1, u * 1.1)) * (u < 1 / 1.1 ? 1 : 0);
      const f = f0 * (1 - 0.07 * u) * (1 + 0.006 * vib[i]);   // pitch sags as the breath empties
      ph += TAU * f / sr;
      out[i] += 0.32 * a * env * (Math.sin(ph) + 0.08 * Math.sin(2 * ph));
    }
  }
  return normalise(out, 0.8);
}

/* the bedside patient: tachypnoeic breathing, with a wheeze when present */
export function patient(sr, rr, hasWheeze) {
  return hasWheeze ? wheeze(sr, rr) : breath(sr, rr, Math.min(1, Math.max(0, (rr - 16) / 14)));
}
