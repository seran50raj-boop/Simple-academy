/* Bedside monitor traces, drawn on canvas in real time.
   ECG lead II, pulse oximeter (pleth) and breathing all come from one clock, so the pulse wave follows each QRS
   and the numbers match the picture. A gap sweeps across and redraws, as on a real monitor.
   vitals.rhythm: "hyperk" (wide QRS, tall peaked T, no P), "pea" (broad, slow, no pulse), "cpr" (chest compressions).
   Without it, a heart rate means sinus rhythm and no heart rate means PEA. */
const g = (t, c, w) => { const z = (t - c) / w; return z > 4 || z < -4 ? 0 : Math.exp(-z * z / 2); };
const COLOR = { ecg: "#39ff7a", pleth: "#3fd8ff", resp: "#ffe14d" };

export function monitorTraces(root, vitals, onBeat) {
  const cv = [...root.querySelectorAll("canvas[data-wave]")];
  if (!cv.length || !vitals) return () => {};
  const hr = vitals.HR[0], kind = vitals.rhythm || (hr ? "sinus" : "pea"), rrSec = 60 / (hr || (kind === "cpr" ? 110 : 28)), breath = vitals.RR[0] ? 60 / vitals.RR[0] : 0, sys = +String(vitals.BP[0]).split("/")[0] || 120;
  const q = Math.sqrt(rrSec), PR = Math.min(0.16, 0.09 + rrSec * 0.08), pulse = sys < 90 ? 0.62 : sys < 100 ? 0.78 : 1;   // weak pulse, small wave
  const beats = [];                                                  // R-wave times in seconds, each with its own small variation
  let next = -20, flashed = 0;
  const plan = until => { while (next < until) { beats.push(next); next += rrSec * (1 + (Math.random() - 0.5) * 0.03); } while (beats[0] < until - 40) { beats.shift(); if (flashed) flashed--; } };
  const near = (t, back, fwd, f) => { let s = 0; for (let i = beats.length - 1; i >= 0; i--) { const d = t - beats[i]; if (d > back) break; if (d > -fwd) s += f(d); } return s; };
  const air = t => { if (!breath) return 0; const u = (((t / breath) % 1) + 1) % 1; return u < 0.4 ? 0.5 - 0.5 * Math.cos(Math.PI * u / 0.4) : 0.5 + 0.5 * Math.cos(Math.PI * (u - 0.4) / 0.6); };
  const beat = {
    sinus: d => 0.13 * g(d, -PR, 0.021) - 0.1 * g(d, -0.026, 0.008) + 1.1 * g(d, 0, 0.0105) - 0.26 * g(d, 0.027, 0.0095) + 0.27 * g(d, 0.27 * q, 0.046 * q),
    hyperk: d => 0.78 * g(d, 0, 0.034) - 0.42 * g(d, 0.095, 0.034) + 1.08 * g(d, 0.34, 0.038),
    pea: d => 0.72 * g(d, 0, 0.072) - 0.36 * g(d, 0.2, 0.07) + 0.24 * g(d, 0.45, 0.095),
    cpr: d => 0.62 * g(d, 0, 0.075) - 0.34 * g(d, 0.2, 0.08),
  }[kind], rough = kind === "cpr" ? 0.07 : 0.006, flow = kind === "pea" ? 0 : kind === "cpr" ? 0.34 : pulse;   // no pulse, no pulse wave; compressions make a small one
  const value = {                                                    // each returns roughly 0 (bottom) to 1 (top)
    ecg: t => 0.27 + 0.62 * near(t, 0.9, 0.3, beat) + 0.018 * (air(t) - 0.5) + (Math.random() - 0.5) * rough,
    pleth: t => 0.1 + 0.76 * flow * near(t, 1.9, 0, d => { const u = (d - 0.17) / rrSec; return u < -0.1 ? 0 : 0.96 * g(u, 0.2, u < 0.2 ? 0.075 : 0.13) + 0.44 * g(u, 0.5, 0.13); }) * (0.96 + 0.05 * air(t)),
    resp: t => 0.13 + 0.72 * air(t),
  };
  let now = 0, last = 0, raf = 0, live = true;
  const W = cv.map(c => ({ c, x: c.getContext("2d"), kind: c.dataset.wave, w: 0, h: 0, at: 0, pps: 0 }));
  const y = (o, t) => o.h - 3 - Math.max(0, Math.min(1.02, value[o.kind](t))) * (o.h - 6);
  const line = (o, a, b) => {                                        // draws one stretch of time, breaking where it wraps to the left edge
    const { x: k } = o, span = o.w / o.pps, dt = 0.7 / o.pps; let p = null; const runs = [];
    for (let t = a; ; t = Math.min(b, t + dt)) { const px = (t % span + span) % span * o.pps; if (!p || px < p[p.length - 1][0]) runs.push(p = []); p.push([px, y(o, t)]); if (t >= b) break; }
    for (const [w, al] of [[5, 0.16], [2, 1]]) { k.lineWidth = w; k.globalAlpha = al; k.lineCap = w > 2 ? "butt" : "round";   // square ends, so the soft glow does not pile up where stretches meet
      for (const r of runs) { if (r.length < 2) continue; k.beginPath(); r.forEach((v, i) => (i ? k.lineTo(v[0], v[1]) : k.moveTo(v[0], v[1]))); k.stroke(); } }
    k.globalAlpha = 1;
  };
  const gap = (o, b) => { const x = (b * o.pps) % o.w, n = 16; o.x.clearRect(x + 1, 0, n, o.h); if (x + n > o.w) o.x.clearRect(0, 0, x + n - o.w, o.h); };
  const size = o => {
    const w = o.c.clientWidth, h = o.c.clientHeight; if (!w || !h || (w === o.w && h === o.h)) return; const r = Math.min(3, devicePixelRatio || 1);
    o.c.width = Math.round(w * r); o.c.height = Math.round(h * r); o.x.setTransform(r, 0, 0, r, 0, 0); o.x.strokeStyle = COLOR[o.kind]; o.x.lineJoin = o.x.lineCap = "round"; o.w = w; o.h = h;
    o.pps = o.kind === "resp" ? w / Math.max(9, w / 24) : w / Math.max(2.4, Math.min(5, w / 84));                       // breathing runs slower, so several breaths fit
    line(o, now - (w - 16) / o.pps, now); o.at = now;                // start with a full screen of trace
  };
  plan(2); while (beats[flashed] <= 0) flashed++;
  const ro = new ResizeObserver(() => W.forEach(size)); cv.forEach(c => ro.observe(c)); W.forEach(size);
  const tick = ms => {
    if (!live) return; if (!cv[0].isConnected) return stop();
    now += last ? Math.min(0.1, (ms - last) / 1000) : 0; last = ms; plan(now + 2);
    for (const o of W) if (o.w && now > o.at) { gap(o, now); line(o, o.at, now); o.at = now; }
    while (beats[flashed] <= now) { flashed++; if (hr) onBeat?.(); }
    raf = requestAnimationFrame(tick);
  };
  const stop = () => { live = false; cancelAnimationFrame(raf); ro.disconnect(); };
  raf = requestAnimationFrame(tick);
  return stop;
}
