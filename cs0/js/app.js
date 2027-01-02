import { COURSE, ART, LESSONS, CASE, PRACTICE, CAPSTONE, CHECK } from "./content.js";
import { auth, store, sb } from "./store.js";
import { SCENES, bedside, wardBed, simRoom } from "./scenes.js";
import { sound } from "./sound.js";

const root = document.getElementById("app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = sel => root.querySelector(sel);
const $$ = sel => [...root.querySelectorAll(sel)];

const ICON = {
  back: `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="#16171a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  go: `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  heart: on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.4-7 10-7 10z" ${on ? 'fill="#d9402e"' : 'fill="none" stroke="#c9ccd2" stroke-width="1.8"'}/></svg>`,
  ecg: `<svg class="ecg" viewBox="0 0 318 48" preserveAspectRatio="none" aria-hidden="true"><path d="M0 26h38l5-5 5 5h14l4 6 6-26 6 34 5-14h30l6-5 6 5h20l4 6 6-26 6 34 5-14h30l6-5 6 5h20l4 6 6-26 6 34 5-14h20" fill="none" stroke="#d9402e" stroke-width="1.8" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`,
};
const badgeFor = l => l.letter || "→";
/* one colour per teaching point on a card (red is kept for alarms and assessment) */
const POINT = ["#c26a0a", "#7b4bd1", "#c2367a", "#0e7c86", "#6b7a1f"];
const pc = k => POINT[k % POINT.length];
const SPK = on => on
  ? `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#16171a"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="#16171a" stroke-width="1.8" stroke-linecap="round"/></svg>`
  : `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#9aa1ab"/><path d="M16 9l5 6M21 9l-5 6" stroke="#9aa1ab" stroke-width="1.8" stroke-linecap="round"/></svg>`;
/* speaker: pulses with a "Tap for sound" tag while this card has sound the student cannot hear yet; slider for volume */
const soundBtn = (has = true) => {
  const quiet = has && (!sound.on || !sound.live);
  return `<span class="snd-wrap ${has ? "has" : ""} ${quiet ? "quiet" : ""}" data-snd-wrap>
    ${quiet ? `<span class="snd-tag" aria-hidden="true">${sound.on ? "Tap for sound" : "Turn sound on"}</span>` : ""}
    ${sound.on && has ? `<input class="snd-vol" type="range" min="0" max="100" step="1" value="${Math.round(sound.volume * 100)}" aria-label="Volume" style="--v:${Math.round(sound.volume * 100)}%">` : ""}
    <button class="icon-btn snd" data-sound aria-pressed="${sound.on}" aria-label="${sound.on ? "Mute sounds" : "Turn sounds on"}">${SPK(sound.on)}</button></span>`;
};
let soundRestart = null;
function wireSound(restart) {
  soundRestart = restart || null;
  const w = root.querySelector("[data-snd-wrap]"); if (!w) return;
  const has = w.classList.contains("has");
  const b = w.querySelector("[data-sound]");
  b.onclick = () => {
    if (sound.on && !sound.live) { sound.unlock(); setTimeout(redrawSound, 120); if (restart) restart(); return; }  // first tap just wakes the sound up
    const on = sound.toggle(); redrawSound(); if (on && restart) restart();
  };
  const r = w.querySelector(".snd-vol");
  if (r) r.oninput = () => { sound.setVolume(r.value / 100); r.style.setProperty("--v", r.value + "%"); if (!sound.live) sound.unlock(); };
  w.dataset.has = has ? "1" : "";
}
function redrawSound() {
  const w = root.querySelector("[data-snd-wrap]"); if (!w) return;
  const has = w.classList.contains("has");
  w.outerHTML = soundBtn(has); wireSound(soundRestart);
}
sound.onChange(() => { const w = root.querySelector("[data-snd-wrap]"); if (w && w.classList.contains("quiet") !== (w.classList.contains("has") && !(sound.on && sound.live))) redrawSound(); });
/* XP, one rule everywhere: right first time 10, right after a retry 5; +20 for finishing; replays earn none */
const QXP = [10, 5], SXP = [10, 5];
const PRACTICE_BONUS = 50;   /* extra XP for finishing an optional practice patient the first time */
const triesXp = (table, tries) => tries ? table[Math.min(tries, table.length) - 1] : 0;
/* tries it took to get a lesson question right (0 = not right yet) */
const isQ = c => c.type === "check" || c.type === "do";
function qTries(k) {
  const c = L.l.cards[k];
  if (c.type === "do") { const t = L.tries?.[k]; if (t) { const at = t.indexOf(true); return at < 0 ? 0 : at + 1; } const pr = L.prior?.[k]; return pr ? (pr.ok ? 1 : 2) : 0; }
  const p = L.picked[k];
  if (p) { const at = p.findIndex(o => c.options[o].ok); return at < 0 ? 0 : at + 1; }
  const pr = L.prior?.[k]; return pr ? (pr.ok ? 1 : 2) : 0;
}
const lessonQXp = () => L.l.cards.reduce((t, c, k) => t + (isQ(c) ? triesXp(QXP, qTries(k)) : 0), 0);
/* Show answer options in a random order (kept fixed while the question is on screen). */
function shuffled(n) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* The guide pinned to the bottom of every screen: says what kind of card this is.
   Teach and Practice are Part 1 (no marks); Assess is Part 2 (scored). */
const KINDS = [
  { k: "teach", t: "Teach", s: "Learn · no marks" },
  { k: "practice", t: "Practice", s: "Try · no marks" },
  { k: "assess", t: "Assess", s: "Scored · 3 hearts" },
];
/* one shape per kind of card: Teach a dot, Practice a rhombus, Assess an asterisk */
const SHAPE = {
  teach: `<svg viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5"/></svg>`,
  practice: `<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1.3 12.7 7 7 12.7 1.3 7z"/></svg>`,
  assess: `<svg viewBox="0 0 14 14" aria-hidden="true"><path class="ast" d="M7 1.4v11.2M2.15 4.2l9.7 5.6M2.15 9.8l9.7-5.6"/></svg>`,
};
const NAME = { teach: "Teach", practice: "Practice", assess: "Assess" };
/* track: { kinds:[...], done:[bool...], i: current index or -1 } — one mark per card */
function marks(track) {
  if (!track) return "";
  const n = track.kinds.length, done = track.done.filter(Boolean).length;
  const at = track.i >= 0 ? `Card ${track.i + 1} of ${n}` : `${n} cards`;
  return `<div class="g-track" role="img" aria-label="${at}, ${done} done">
    ${track.kinds.map((k, j) => `<span class="mk ${k} ${track.done[j] ? "done" : ""} ${j === track.i ? "now" : ""}" title="${NAME[k]}">${SHAPE[k]}</span>`).join("")}
    <span class="g-count">${track.i >= 0 ? `${track.i + 1}<small>/${n}</small>` : `${done}<small>/${n}</small>`}</span>
  </div>`;
}
function guide(now, track) {
  const lab = now ? "This card is" : "How the course works";
  return `<nav class="guide ${now ? "" : "legend"}" aria-label="${lab}">${marks(track)}<div class="guide-in">
    <span class="g-lab">${lab}</span>
    ${KINDS.map(x => `<div class="g ${x.k} ${x.k === now ? "on" : ""}" ${x.k === now ? 'aria-current="step"' : ""}><b>${SHAPE[x.k]}${x.t}</b><span>${x.s}</span></div>`).join("")}
  </div></nav>`;
}
const kindOf = c => c.type === "check" || c.type === "do" ? "practice" : "teach";
function lessonTrack(l, i, curDone) {
  return { kinds: l.cards.map(kindOf), i, done: l.cards.map((_, k) => k < i || (k === i && curDone)) };
}
function caseTrack(i, doneFn) {
  return { kinds: CUR.steps.map(() => "assess"), i, done: CUR.steps.map((_, k) => doneFn(k)) };
}
/* a chain of teaching points: each one leads to the next with an animated arrow */
function chain(items, { cur, shown, fresh, all = false }) {
  const link = (k, kind = "") => `<div class="link ${kind} ${k === fresh ? "fresh" : ""}" style="--pa:${pc(k - 1)};--pc:${pc(k)}" aria-hidden="true"><svg viewBox="0 0 24 44"><defs><linearGradient id="lg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pc(k - 1)}"/><stop offset="1" stop-color="${pc(k)}"/></linearGradient></defs><path class="ln" d="M12 2V36" stroke="url(#lg${k})" pathLength="100"/><path class="hd" d="M6 30L12 37L18 30"/><circle class="run" cx="12" cy="4" r="3.2"/></svg></div>`;
  let h = "";
  for (let k = 0; k < Math.min(shown, items.length); k++) {
    const it = items[k], open = all || k === cur;
    if (k) h += link(k);
    h += open
      ? `<div class="pt open ${k === fresh ? "fresh" : ""}" style="--pc:${pc(k)}"><button class="pt-h" data-pt="${k}" aria-expanded="true"><span class="pt-n">${k + 1}</span><b>${esc(it.label)}</b></button>
          <div class="pt-b">${it.title ? `<p class="t">${esc(it.title)}</p>` : ""}<p class="body">${esc(it.body)}</p></div></div>`
      : `<button class="pt shut" data-pt="${k}" style="--pc:${pc(k)}" aria-expanded="false"><span class="pt-n">${k + 1}</span><b>${esc(it.label)}</b><span class="pt-s">${esc(it.title || "")}</span></button>`;
  }
  if (shown < items.length) {
    h += link(shown, "wait") + `<button class="pt ghost" data-reveal style="--pc:${pc(shown)}"><span class="pt-n">${shown + 1}</span><b>Next: ${esc(items[shown].label)}</b><span class="tap">Tap</span></button>`;
  }
  return `<div class="chain">${h}</div>`;
}
let vitalsTimer = null, counterRaf = 0, navDir = null;
/* animations are part of the teaching, so they play whatever the phone's "reduce motion" setting is */
const calm = () => false;
function show(html, focusSel, slide = true) {
  clearInterval(vitalsTimer); vitalsTimer = null; sound.stopMonitor();
  if (!html.includes('class="scene"')) sound.stopScene();
  let g = "";
  const m = html.indexOf('<nav class="guide');
  if (m >= 0) { g = html.slice(m, html.indexOf("</nav>", m) + 6); html = html.slice(0, m) + html.slice(m + g.length); }
  /* card to card: a Cover Flow-style swing, direction-aware (forward or back) */
  const dir = slide && navDir, old = dir && root.querySelector(".screen");
  if (old) {
    const rc = old.getBoundingClientRect(), ghost = old.cloneNode(true);
    [ghost, ...ghost.querySelectorAll("*")].forEach(el => [...el.attributes].forEach(at => (at.name === "id" || at.name.startsWith("data-")) && el.removeAttribute(at.name)));
    ghost.classList.add("cf-ghost", "cf-out-" + dir); ghost.setAttribute("aria-hidden", "true"); ghost.inert = true;
    Object.assign(ghost.style, { top: rc.top + "px", left: rc.left + "px", width: rc.width + "px", height: rc.height + "px" });
    document.body.appendChild(ghost); setTimeout(() => ghost.remove(), 600);
  }
  navDir = null;
  root.innerHTML = `<div class="screen ${slide ? "slide" : ""} ${old ? "cf-in-" + dir : ""} ${g ? "has-guide" : ""}">${html}</div>${g}`;
  if (slide) window.scrollTo(0, 0);
  runCounters();
  iosTip();
  const f = focusSel && $(focusSel);
  if (f) f.focus({ preventScroll: true });
}
/* iPhones mute web sounds when the silent switch is on: say so on the first cards with sound */
const IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function iosTip() {
  if (!IS_IOS || !root.querySelector("[data-snd-wrap].has")) return;
  try { if (localStorage.getItem("sa-ios-tip")) return; } catch (_) {}
  const scr = root.querySelector(".screen"); if (!scr) return;
  const d = document.createElement("div"); d.className = "ios-tip"; d.setAttribute("role", "note");
  d.innerHTML = `<b>On an iPhone?</b> Sounds won't play while the phone is on silent. Flip the silent switch on the side (or turn off Silent Mode in Control Centre), turn the volume up, then tap the speaker. <button class="center-link" data-iostip><u>Got it</u></button>`;
  const bar = scr.querySelector(".bar"); bar ? bar.after(d) : scr.prepend(d);
  d.querySelector("[data-iostip]").onclick = () => { try { localStorage.setItem("sa-ios-tip", "1"); } catch (_) {} d.remove(); };
}
/* numbers inside the scenes that tick in time with the animation */
function runCounters() {
  cancelAnimationFrame(counterRaf);
  const crt = root.querySelector(".s-crt"), glu = root.querySelector(".s-glu"), temp = root.querySelector(".s-temp"), gup = root.querySelector(".s-glu-up");
  if (!crt && !glu && !temp && !gup) return;
  const t0 = performance.now();
  const tick = now => {
    const t = (now - t0) / 1000;
    if (crt) { const p = (t % 5) / 5; crt.textContent = p < 0.26 ? "0.0 s" : Math.min(4, (p - 0.26) / 0.74 * 5.4).toFixed(1) + " s"; }
    if (glu) { const p = Math.min(1, (t % 4) / 2.6); const v = 112 - 54 * p; glu.textContent = Math.round(v); glu.setAttribute("fill", v < 70 ? "#ff5a46" : "#7ee0a8"); }
    if (temp) { const p = Math.min(1, (t % 4) / 2.4); temp.textContent = (36.8 + 1.8 * p).toFixed(1) + "°C"; }
    if (gup) { const p = Math.min(1, (t % 5) / 3.4); const v = 47 + 65 * p; gup.textContent = Math.round(v); gup.setAttribute("fill", v < 70 ? "#ff5a46" : "#7ee0a8"); }
    counterRaf = requestAnimationFrame(tick);
  };
  if (calm()) { if (crt) crt.textContent = "4.0 s"; if (glu) glu.textContent = "58"; if (temp) temp.textContent = "38.6°C"; if (gup) gup.textContent = "112"; return; }
  counterRaf = requestAnimationFrame(tick);
}
/* swipe left to continue, like a feed */
let touchX = null, touchY = null;
root.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; }, { passive: true });
root.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY; touchX = null;
  if (dx > 70 && Math.abs(dy) < 50) { const p = root.querySelector("[data-prev]"); if (p) { p.click(); return; } }
  if (dx < -70 && Math.abs(dy) < 50) { const n = root.querySelector("[data-reveal]") || root.querySelector("[data-next]:not([disabled])"); if (n) n.click(); }
}, { passive: true });
/* wrong answer: a pop-up with the explanation and one clear next step. Closing it leaves the same feedback under the question. */
function wrongPop(opt = {}) {
  document.querySelector(".wp-back")?.remove();
  const scr = root.querySelector(".screen"); if (!scr) return;
  const fb = scr.querySelector(".feedback.no");
  const why = opt.why ?? (fb?.querySelector("p")?.textContent || "");
  const recall = scr.querySelector("[data-recall]"), review = scr.querySelector("[data-review]");
  const alt = recall ? { el: recall, t: "Read “" + (recall.querySelector("span:last-child")?.lastChild?.textContent || "the card") + "” again", n: "You'll come straight back to this question." }
    : review ? { el: review, t: review.textContent.replace(/^\s*Unsure\?\s*/, "").replace(/^Review\s+Lesson\s*·\s*/i, "Review the lesson: ").trim() || "Review the lesson", n: "You'll come back to this decision." } : null;
  const back = document.createElement("div"); back.className = "wp-back"; back.setAttribute("role", "dialog"); back.setAttribute("aria-modal", "true"); back.setAttribute("aria-labelledby", "wpT");
  back.innerHTML = `<div class="wp"><div class="wp-ic" aria-hidden="true">✕</div>
    <h2 id="wpT">${esc(opt.title || "Not quite")}</h2>${why ? `<p class="wp-why">${esc(why)}</p>` : ""}
    <p class="wp-next">${esc(opt.next || "Pick another answer. This explanation stays under the question.")}</p>
    <button class="btn wp-ok" data-wpok>OK, try again</button>
    ${alt ? `<button class="wp-alt" data-wpalt>${esc(alt.t)}<small>${esc(alt.n)}</small></button>` : ""}</div>`;
  document.body.appendChild(back);
  const close = () => { back.remove(); document.removeEventListener("keydown", key); const o = root.querySelector(".screen .opt:not([disabled])") || root.querySelector(".screen .do-chips button:not([disabled]), .screen .m1-tiles button:not([disabled])"); if (o) { o.scrollIntoView({ block: "center", behavior: "smooth" }); o.focus({ preventScroll: true }); } };
  const key = e => { if (e.key === "Escape" || e.key === "Enter") { e.preventDefault(); close(); } };
  document.addEventListener("keydown", key);
  back.querySelector("[data-wpok]").onclick = close;
  back.onclick = e => { if (e.target === back) close(); };
  if (alt) back.querySelector("[data-wpalt]").onclick = () => { back.remove(); document.removeEventListener("keydown", key); alt.el.click(); };
  setTimeout(() => back.querySelector("[data-wpok]")?.focus(), 60);
}
/* while a question is unanswered after a wrong try, the greyed-out button says what to do */
function nudgeNext() {
  const scr = root.querySelector(".screen"), nx = scr?.querySelector("[data-next][disabled]");
  if (!nx || nx.textContent.trim() !== "Continue") return;
  if (scr.querySelector(".feedback.no")) nx.textContent = scr.querySelector(".opts") ? "Try another answer" : "Have another go";
  else if (scr.querySelector(".opts, .do-chips, .m1-tiles, .scl, .bud, .spot, .pz, .bld-say")) nx.textContent = "Answer to continue";
}
function pop(text, cls = "xp-pop") {
  if (calm()) return;
  const el = document.createElement("div"); el.className = cls; el.textContent = text; document.body.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}
/* a short burst of confetti for real achievements (skipped when the phone asks for less motion) */
function confetti(n = 140) {
  if (calm()) return;
  const c = document.createElement("canvas"), x = c.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
  c.className = "confetti"; c.width = innerWidth * dpr; c.height = innerHeight * dpr; document.body.appendChild(c); x.scale(dpr, dpr);
  const col = ["#8a3fd6", "#ec5a3c", "#f2a33a", "#0e7c86", "#1f7a4d", "#c2367a"];
  const P = Array.from({ length: n }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 80, y: innerHeight * .35, vx: (Math.random() - .5) * 13, vy: -Math.random() * 13 - 4,
    r: Math.random() * 6.28, vr: (Math.random() - .5) * .3, w: 6 + Math.random() * 6, h: 3 + Math.random() * 4, c: col[n * Math.random() % col.length | 0] }));
  const t0 = performance.now();
  (function f(t) {
    const k = (t - t0) / 1900; x.clearRect(0, 0, innerWidth, innerHeight);
    P.forEach(p => { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.globalAlpha = Math.max(0, 1 - k); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
    k < 1 ? requestAnimationFrame(f) : c.remove();
  })(t0);
}

/* badges: worked out from progress, never needed for the certificate */
const BADGES = [
  { id: "first", t: "First steps", d: "Finish your first lesson", g: "M12 4v16M6 10l6-6 6 6", ok: () => LESSONS.some(l => store.lesson(l.id)) },
  { id: "sharp", t: "Sharp eye", d: "Every question right first time in one lesson", g: "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zm9-2.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z", ok: () => LESSONS.some(l => { const r = store.lesson(l.id); return r && r.max && r.score === r.max; }) },
  { id: "guide", t: "Lessons done", d: "Finish all four lessons", g: "M5 12l4 4 10-10", ok: () => LESSONS.every(l => store.lesson(l.id)) },
  { id: "saved", t: "First day done", d: "Get through your first sim day with at least one heart to spare", g: "M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z", ok: () => !!store.caseBest?.survived },
  { id: "flawless", t: "Flawless", d: "Every case decision right first time", g: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z", ok: () => !!(store.caseBest?.survived && store.caseBest.score === CASE.steps.length) },
  { id: "notes", t: "Note taker", d: "Star 5 cards for your cheat sheet", g: "M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4", ok: () => store.stars.length >= 5 },
  { id: "streak", t: "On a roll", d: "Keep a 3-day refresher streak", g: "M12 3c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-3 1.5-4.5 3-6 0 2 1 3 2 3 0-3-1-5 1-8z", ok: () => (store.daily.best || 0) >= 3 },
  { id: "cert", t: "Certified", d: "Earn your CS ZERO certificate", g: "M12 2l3 3h4v4l3 3-3 3v4h-4l-3 3-3-3H5v-4l-3-3 3-3V5h4z", ok: () => !!store.cert },
];
const medal = (b, on) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="md ${on ? "on" : ""}"><path d="${b.g}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function checkBadges() {
  const fresh = BADGES.filter(b => b.ok() && !store.seenBadge(b.id));
  if (!fresh.length) return;
  store.markBadges(fresh.map(b => b.id));
  fresh.forEach((b, k) => setTimeout(() => { pop(`Badge unlocked · ${b.t}`, "xp-pop badge-pop"); sound.xp(); }, 700 + k * 1300));
}

/* star a teaching card to collect it in "My cheat sheet" */
const STAR = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.4l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
const starBtn = key => `<button class="icon-btn star ${store.starred(key) ? "on" : ""}" data-star="${esc(key)}" aria-pressed="${store.starred(key)}" aria-label="${store.starred(key) ? "Remove from my cheat sheet" : "Save to my cheat sheet"}">${STAR(store.starred(key))}</button>`;
function wireStar() {
  const b = root.querySelector("[data-star]"); if (!b) return;
  b.onclick = () => {
    const on = store.toggleStar(b.dataset.star);
    b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.innerHTML = STAR(on);
    b.setAttribute("aria-label", on ? "Remove from my cheat sheet" : "Save to my cheat sheet");
    pop(on ? "Saved to your cheat sheet" : "Removed from your cheat sheet"); sound.tap();
    if (on) checkBadges();
  };
}
function cheatSheet() {
  const keys = store.stars;
  const item = k => {
    const [id, ix] = k.split(":"), l = LESSONS.find(x => x.id === id), c = l?.cards[+ix];
    if (!c) return "";
    const pts = c.type === "idea" ? c.tabs.items.map(it => [it.title, it.body]) : c.type === "rules" ? c.items.map(it => [it.t, it.d]) : [];
    return `<article class="cs-card"><p class="eyebrow ${l.letter ? "red" : ""}">${l.letter ? esc(l.letter) + " · " : ""}${esc(l.title)}</p>
      <h2>${esc(c.headline)}</h2>${c.lead ? `<p class="body">${esc(c.lead)}</p>` : ""}
      <ul>${pts.map(([t, d]) => `<li><b>${esc(t)}</b> ${esc(d)}</li>`).join("")}</ul>
      <button class="cs-x no-print" data-unstar="${esc(k)}">Remove</button></article>`;
  };
  show(`
    <div class="bar no-print"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">My cheat sheet</span></div>
    <h1 class="md">My cheat sheet</h1>
    <p class="body">${keys.length ? `${keys.length} card${keys.length === 1 ? "" : "s"} you starred, in the order you saved them. Read it before you next teach.` : "Nothing here yet. Tap the star at the top of any teaching card to save it here."}</p>
    <div class="cs-list">${keys.map(item).join("")}</div>
    ${keys.length ? `<button class="btn no-print" data-print>Save as PDF or print</button>` : ""}
    <button class="btn ghost no-print" data-home>Back to the map</button>`);
  $("[data-back]").onclick = () => home(); $("[data-home]").onclick = () => home();
  $("[data-print]") && ($("[data-print]").onclick = () => window.print());
  $$("[data-unstar]").forEach(b => b.onclick = () => { store.toggleStar(b.dataset.unstar); cheatSheet(); });
}

/* ---------- daily refresher: three questions a day, a streak, no XP ---------- */
const dayStr = (d = new Date()) => d.toLocaleDateString("en-CA");
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };
const partOneDone = () => LESSONS.every(l => store.lesson(l.id));
function daysToEvent() {
  if (!COURSE.eventDate) return null;
  const n = Math.ceil((new Date(COURSE.eventDate + "T09:00:00") - new Date()) / 864e5);
  return n >= 0 ? n : null;
}
function dailyQuestions() {
  const all = LESSONS.flatMap(l => l.cards.filter(c => c.type === "check").map(c => ({ l, c })));
  let h = 2166136261; for (const ch of dayStr() + (auth.user?.id || "")) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  const idx = all.map((_, k) => k).sort(() => rnd() - .5).slice(0, 3);
  return idx.map(k => all[k]);
}
let D = null;
function daily() {
  if (!partOneDone()) return home();
  const qs = dailyQuestions();
  D = { qs, i: 0, picked: [], firstOk: 0 };
  dailyCard();
}
function dailyCard() {
  const { qs, i } = D, { l, c } = qs[i], picked = D.picked[i] || [];
  const last = picked.length ? c.options[picked[picked.length - 1]] : null, solved = !!(last && last.ok);
  const order = D.order?.[i] || (D.order = { ...(D.order || {}), [i]: c.options.map((_, k) => k).sort(() => Math.random() - .5) })[i];
  show(`
    <div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button>
      <div class="track" role="progressbar" aria-valuenow="${Math.round(i / qs.length * 100)}" aria-valuemin="0" aria-valuemax="100" aria-label="Refresher progress"><i style="width:${i / qs.length * 100}%"></i></div>
      <span class="xp">${i + 1} of ${qs.length}</span></div>
    <p class="eyebrow">Daily refresher · ${l.letter ? esc(l.letter) + " · " : ""}${esc(l.title)}</p>
    <h1 class="md">${esc(c.q)}</h1>
    <div class="opts">${order.map(k => { const o = c.options[k], cls = picked.includes(k) ? (o.ok ? "right" : "wrong") : solved && o.ok ? "right" : "";
      return `<button class="opt ${cls}" data-opt="${k}" ${picked.includes(k) || solved ? "disabled" : ""}>${esc(o.t)}</button>`; }).join("")}</div>
    ${last ? `<div class="feedback ${last.ok ? "ok" : "no"}" role="status"><b>${last.ok ? "Correct." : "Not quite. Pick another answer above."}</b><p>${esc(last.why)}</p></div>` : ""}
    <div class="spacer"></div>
    <button class="btn" data-next ${solved ? "" : "disabled"}>${i + 1 < qs.length ? "Next question" : "Finish today's round"}</button>`);
  $("[data-back]").onclick = () => home();
  $$("[data-opt]").forEach(b => b.onclick = () => {
    const k = +b.dataset.opt; (D.picked[i] = D.picked[i] || []).push(k);
    if (D.picked[i].length === 1 && c.options[k].ok) D.firstOk++;
    c.options[k].ok ? sound.right() : (sound.wrong(), shake(".opts"));
    dailyCard();
    if (!c.options[k].ok) wrongPop();
  });
  $("[data-next]").onclick = () => { if (i + 1 < qs.length) { D.i++; dailyCard(); } else dailyDone(); };
  nudgeNext();
}
function dailyDone() {
  const before = store.daily.last === dayStr();
  const d = store.finishDaily(dayStr(), yesterday(), D.firstOk);
  const left = daysToEvent();
  if (!before) confetti(90);
  show(`
    <div class="bar"><span class="bar-title">Daily refresher</span></div>
    <p class="eyebrow red">${before ? "Already done today" : "Round complete"}</p>
    <h1>${d.streak}-day streak</h1>
    <div class="score"><b>${D.firstOk}/${D.qs.length}</b><span>right first time today</span></div>
    <p class="body">${d.streak > 1 ? "Keep it going: come back tomorrow for three new questions." : "Come back tomorrow for three new questions and start a streak."}${left !== null ? ` Your session is in ${left} day${left === 1 ? "" : "s"}.` : ""}</p>
    <p class="note">The refresher is practice: it builds your streak but doesn't change your XP or your certificate.</p>
    <div class="spacer"></div>
    <button class="btn" data-home>Back to the map</button>`);
  $("[data-home]").onclick = () => home();
  checkBadges();
}

/* ---------- college league: totals per college, no names ---------- */
/* your own position: only you see it */
const rankLine = r => {
  if (!r || !r.total) return "";
  if (!r.xp) return `Earn your first XP to join the rankings (${r.total} student${r.total === 1 ? "" : "s"} taking part).`;
  const pct = Math.max(1, Math.ceil(r.rank / r.total * 100));
  return pct <= 50 ? `You're <b>#${r.rank}</b> of ${r.total} · top ${pct}%` : `You're <b>#${r.rank}</b> of ${r.total}. Every answer you get right first time moves you up.`;
};
async function showMyRank() {
  const el = document.getElementById("myRank"); if (!el) return;
  try { const { data } = await sb.rpc("cs0_my_rank"); const t = rankLine(data); if (t && document.getElementById("myRank")) { el.innerHTML = t + ` <small>Only you can see this.</small>`; el.hidden = false; } } catch (_) {}
}

async function league() {
  show(`<div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">Leaderboards</span></div>
    <h1 class="md">Leaderboards</h1><p class="body">Loading…</p>`);
  $("[data-back]").onclick = () => home();
  const mine = (auth.profile?.institution || "").trim().replace(/\s+/g, " ").toLowerCase();
  let rows = [], top = [], mineRank = null;
  try {
    const [a, b, c] = await Promise.all([sb.rpc("cs0_league"), sb.rpc("cs0_top10"), sb.rpc("cs0_my_rank")]);
    if (a.error) throw a.error; rows = a.data || []; top = b.data || []; mineRank = c.data || null;
  }
  catch (_) { root.querySelector(".body").textContent = "Couldn't load the league. Check your connection and try again."; return; }
  const max = Math.max(1, ...rows.map(r => +r.total_xp));
  const me = rows.findIndex(r => r.institution.trim().replace(/\s+/g, " ").toLowerCase() === mine);
  show(`
    <div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">Leaderboards</span></div>
    <p class="eyebrow red" style="margin:0">${esc(COURSE.event)}</p>
    <h1 class="md">Leaderboards</h1>
    <h2 class="lb-h">Top 10 students</h2>
    ${mineRank && rankLine(mineRank) ? `<p class="my-rank">${rankLine(mineRank)} <small>Only you can see your rank.</small></p>` : ""}
    <ol class="league top10">${top.map(t => `<li class="${t.me ? "me" : ""}"><span class="lg-n">${t.pos <= 3 ? `<span class="medal-n m${t.pos}">${t.pos}</span>` : t.pos}</span>
      <span class="lg-b"><b>${t.me ? "You" : t.name ? esc(t.name) : "A participant"}</b><small>${esc(t.institution || "")}</small></span>
      <span class="lg-x">${Number(t.xp).toLocaleString("en-IN")}<small>XP</small></span></li>`).join("") || `<li class="empty">No XP yet. Be the first.</li>`}</ol>
    <label class="consent board-opt"><input type="checkbox" id="boardOpt" ${auth.profile?.show_on_board ? "checked" : ""}> <span>Show my first name on the leaderboard (otherwise you appear as “A participant”)</span></label>
    <h2 class="lb-h">College league</h2>
    <p class="body">${me >= 0 ? `${esc(rows[me].institution)} is <b>#${me + 1}</b> of ${rows.length}.` : "Your college will appear once you earn XP."} Every student's XP counts towards their college.</p>
    <ol class="league">${rows.map((r, k) => `<li class="${k === me ? "me" : ""}"><span class="lg-n">${k + 1}</span>
      <span class="lg-b"><b>${esc(r.institution)}</b><small>${r.students} student${r.students === 1 ? "" : "s"} · average ${r.avg_xp} XP</small><span class="lg-bar"><i style="width:${Math.round(r.total_xp / max * 100)}%"></i></span></span>
      <span class="lg-x">${Number(r.total_xp).toLocaleString("en-IN")}<small>XP</small></span></li>`).join("") || `<li class="empty">No XP yet. Be the first.</li>`}</ol>
    <button class="btn ghost" data-home>Back to the map</button>`);
  $("[data-back]").onclick = () => home(); $("[data-home]").onclick = () => home();
  $("#boardOpt").onchange = async e => {
    const on = e.target.checked;
    try { await auth.setBoard(on); pop(on ? "Your first name will show on the board" : "You'll show as \"A participant\""); league(); }
    catch (_) { e.target.checked = !on; pop("Couldn't save. Try again."); }
  };
}

/* ---------- appearance: auto (follow the phone), light or dark ---------- */
const THEMES = { auto: "Auto", light: "Light", dark: "Dark" };
const themePick = () => { try { return localStorage.getItem("sa-theme") || "auto"; } catch (_) { return "auto"; } };
function applyTheme() {
  const p = themePick(), dark = p === "dark" || (p === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0e0f12" : "#f6f6f7");
}
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applyTheme);
const isDark = () => document.documentElement.classList.contains("dark");
/* light / dark switch: sun on the left, moon on the right */
const themeSwitch = () => `<button class="th-sw" data-themesw role="switch" aria-checked="${isDark()}" aria-label="Dark mode">
  <svg class="th-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
  <svg class="th-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor"/></svg>
  <i class="th-knob"></i></button>`;
function wireThemeSwitch() {
  $$("[data-themesw]").forEach(b => b.onclick = () => {
    const dark = !isDark();
    try { localStorage.setItem("sa-theme", dark ? "dark" : "light"); } catch (_) {}
    applyTheme(); sound.tap();
    $$("[data-themesw]").forEach(x => x.setAttribute("aria-checked", String(dark)));
    pop(dark ? "Dark mode on" : "Light mode on");
  });
}
function cycleTheme() {
  const order = ["auto", "light", "dark"], next = order[(order.indexOf(themePick()) + 1) % 3];
  try { localStorage.setItem("sa-theme", next); } catch (_) {}
  applyTheme(); return next;
}

/* ---------- extras on the home screen ---------- */
function homeExtras() {
  const d = store.daily, today = dayStr(), left = daysToEvent();
  const streakLive = d.last === today || d.last === yesterday();
  const earned = BADGES.filter(b => b.ok()).length;
  return `<section class="extras" aria-label="More">
    ${left !== null ? `<p class="countdown"><b>${left}</b> day${left === 1 ? "" : "s"} to go</p>` : ""}
    <p class="my-rank" id="myRank" hidden></p>
    <div class="ex-row">
      <button class="ex-tile" data-sheet><span class="ex-ic">${STAR(true)}</span><b>My cheat sheet</b><small>${store.stars.length ? `${store.stars.length} saved card${store.stars.length === 1 ? "" : "s"}` : "Star cards to save them"}</small></button>
      <button class="ex-tile ${partOneDone() ? "" : "locked"}" data-daily ${partOneDone() ? "" : "aria-disabled=\"true\""}><span class="ex-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-3 1.5-4.5 3-6 0 2 1 3 2 3 0-3-1-5 1-8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span><b>Daily refresher</b>
        <small>${!partOneDone() ? "Unlocks after the four lessons" : d.last === today ? `Done today · ${d.streak}-day streak` : streakLive && d.streak ? `${d.streak}-day streak · keep it going` : "3 questions · 1 minute"}</small></button>
      <button class="ex-tile" data-league><span class="ex-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 13v4M8 20h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>Leaderboards</b><small>Top 10 students and the college league</small></button>
    </div>
    ${PRACTICE.length ? `<div class="more-pts"><p class="eyebrow" style="margin:0">Practice patients · optional · +${PRACTICE_BONUS} bonus XP each</p>
      <div class="pt-row">${PRACTICE.map(pc => { const b = store.practiceBest(pc.id);
        return `<button class="pt-card ${partOneDone() ? "" : "locked"}" data-pcase="${pc.id}"><b>${esc(pc.title)}</b><small>${esc(pc.teaser)}</small>
          <span class="pt-st">${!partOneDone() ? "Unlocks after the four lessons" : b ? (b.survived ? `✓ Done · ${b.score}/${b.max} right first time` : "Tried · go again") : `+${PRACTICE_BONUS} bonus XP · ${Math.max(2, Math.round(pc.steps.length * 40 / 60))} min`}</span></button>`; }).join("")}</div></div>` : ""}
    <div class="badges"><p class="eyebrow" style="margin:0">Badges · ${earned} of ${BADGES.length}</p>
      <ul>${BADGES.map(b => { const on = b.ok(); return `<li class="${on ? "on" : ""}" title="${esc(b.d)}">${medal(b, on)}<b>${esc(b.t)}</b><small>${on ? "Earned" : esc(b.d)}</small></li>`; }).join("")}</ul></div>
  </section>`;
}

function shake(sel) {
  const el = root.querySelector(sel); if (!el || calm()) return;
  el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake");
}
function syncLine() {
  const s = store.sync, p = store.pending;
  const map = { ok: ["ok", "Progress saved"], saving: ["", "Saving…"], offline: ["bad", "Offline: saved on this phone, will upload later"], error: ["bad", "Could not save to the cloud yet"], idle: ["", "Progress is saved to your account"] };
  const [cls, txt] = map[s] || map.idle;
  return `<div class="sync ${cls}" role="status"><span class="dot"></span>${txt}${p && s !== "ok" ? ` · ${p} waiting` : ""}${s === "error" || s === "offline" ? ` <button class="center-link" data-retry><u>Try again</u></button>` : ""}</div>`;
}
function wireSync() {
  const b = $("[data-retry]"); if (b) b.onclick = () => store.retry();
}

/* ================= sign in ================= */
let pendingEmail = "";
function signIn(err = "") {
  show(`
    <div class="bar"><span class="brand"><b>SIMple Academy</b> · ${esc(COURSE.event)}</span></div>
    <div class="home-head">
      <p class="eyebrow red" style="margin:0">${esc(COURSE.kicker)}</p>
      <h1>${esc(COURSE.title)}</h1>
      <p class="body">${esc(COURSE.subtitle)}</p>
    </div>
    <form id="f" class="field" novalidate>
      <label for="email">Your email</label>
      <input id="email" type="email" inputmode="email" autocomplete="email" required value="${esc(pendingEmail)}" placeholder="name@college.edu">
      <p class="err" id="err" role="alert">${esc(err)}</p>
      <button class="btn" type="submit">Email me a sign-in code</button>
    </form>
    <p class="note">We will send a 6-digit code to this email. No password needed. Your progress is saved to this email, so you can continue on any phone or laptop.</p>
    <div class="spacer"></div>
    <p class="footer-note">CS ZERO · The language of simulation · SIMple Academy</p>`, "#email");
  $("#f").onsubmit = async e => {
    e.preventDefault();
    const email = $("#email").value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $("#err").textContent = "Please enter a valid email address."; return; }
    const btn = $("#f .btn"); btn.disabled = true; btn.textContent = "Sending…";
    /* only registered delegates: check the list before a code is sent (the database checks again on every save) */
    try { const { data, error } = await sb.rpc("cs0_email_allowed", { p_email: email }); if (!error && data === false) { btn.disabled = false; btn.textContent = "Email me a sign-in code"; $("#err").textContent = NOT_LISTED; return; } } catch (_) {}
    try { await auth.sendCode(email); pendingEmail = email; codeScreen(); }
    catch (ex) { btn.disabled = false; btn.textContent = "Email me a sign-in code"; $("#err").textContent = friendly(ex); }
  };
}
function friendly(ex) {
  const m = String(ex?.message || ex || "");
  if (/rate|security purposes|seconds/i.test(m)) return "Please wait a minute before asking for another code.";
  if (/expired|invalid|token/i.test(m)) return "That code didn't work. Check it, or ask for a new one.";
  if (/fetch|network/i.test(m)) return "No connection. Check your internet and try again.";
  return m || "Something went wrong. Please try again.";
}
function codeScreen(err = "") {
  show(`
    <div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">Sign in</span></div>
    <h1 class="md">Check your email</h1>
    <p class="body">We sent a 6-digit code to <b>${esc(pendingEmail)}</b>. It can take a minute to arrive; check spam too.</p>
    <form id="f" class="field" novalidate>
      <label for="code">6-digit code</label>
      <input id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" placeholder="123456" style="letter-spacing:.3em;font-size:22px;font-weight:700">
      <p class="err" id="err" role="alert">${esc(err)}</p>
      <button class="btn" type="submit">Sign in</button>
    </form>
    <button class="center-link" data-resend>Didn't get it? <u>Send a new code</u></button>`, "#code");
  $("[data-back]").onclick = () => signIn();
  const code = $("#code");
  code.oninput = () => { code.value = code.value.replace(/\D/g, "").slice(0, 6); if (code.value.length === 6) $("#f").requestSubmit(); };
  $("#f").onsubmit = async e => {
    e.preventDefault();
    if (code.value.length !== 6) { $("#err").textContent = "Enter all 6 digits."; return; }
    const btn = $("#f .btn"); btn.disabled = true; btn.textContent = "Checking…";
    try { await auth.verify(pendingEmail, code.value); route(); }
    catch (ex) { btn.disabled = false; btn.textContent = "Sign in"; $("#err").textContent = friendly(ex); code.select(); }
  };
  $("[data-resend]").onclick = async () => {
    try { await auth.sendCode(pendingEmail); $("#err").textContent = "A new code is on its way."; }
    catch (ex) { $("#err").textContent = friendly(ex); }
  };
}
function profileScreen(err = "") {
  const p = auth.profile || {};
  const WORKSHOP_DAYS = [["2026-12-17", "Thu 17 December", "Day 1"], ["2026-12-18", "Fri 18 December", "Day 2"]];
  const YEARS = COURSE.roles;
  show(`
    <div class="bar"><span class="bar-title">Your details</span></div>
    <h1 class="md">A little about you</h1>
    <p class="body">We use this to track your progress and to put your name on your certificate.</p>
    <form id="f" novalidate style="display:grid;gap:14px">
      <div class="field"><label for="name">Full name <small>as it should appear on your certificate</small></label><input id="name" autocomplete="name" required value="${esc(p.name)}"></div>
      <div class="field"><label for="phone">Phone number</label><input id="phone" type="tel" inputmode="tel" autocomplete="tel" required value="${esc(p.phone)}" placeholder="10-digit mobile number"></div>
      <div class="field"><label for="dob">Date of birth</label><input id="dob" type="date" required value="${esc(p.dob)}" max="${new Date().toISOString().slice(0, 10)}"></div>
      <div class="field"><label for="st">State of your college</label><select id="st" required><option value="">Loading…</option></select></div>
      <div class="field"><label for="col">Medical college</label><select id="col" required disabled><option value="">Choose a state first</option></select></div>
      <div class="field" id="otherWrap" hidden><label for="inst">Name of your college or hospital</label><input id="inst" autocomplete="organization" value="${esc(p.institution)}" placeholder="Type the full name"></div>
      <div class="field"><label for="year">${esc(COURSE.roleLabel)}</label><select id="year" required><option value="">Choose…</option>${YEARS.map(y => `<option ${p.year_of_study === y ? "selected" : ""}>${esc(y)}</option>`).join("")}</select></div>

      <label class="consent board-yes"><input type="checkbox" id="board" ${p.show_on_board === true ? "checked" : ""}> <span><b>Show my first name on the leaderboard</b> <small>Optional. If you tick this and make the top 10, others see your first name and institution. Leave it unticked to appear as “A participant”. You can change it any time.</small></span></label>
      <label class="consent"><input type="checkbox" id="ok" ${p.consent_at ? "checked" : ""}> <span>I agree that SIMple Academy may store these details to track my progress and issue my certificate. Only the course faculty see your details; the leaderboard shows just your first name and college, and only if the box above is ticked.</span></label>
      <p class="err" id="err" role="alert">${esc(err)}</p>
      <button class="btn" type="submit">Save and start</button>
    </form>
    <p class="note">Signed in as ${esc(auth.user?.email)}.</p>`, "#name");
  /* state, then college (from the NMC list), with "Other" to type a name */
  const OTHER = "__other";
  import("./colleges.js").then(({ COLLEGES, STATES, OUTSIDE }) => {
    const st = $("#st"), col = $("#col"), wrap = $("#otherWrap"), inst = $("#inst");
    if (!st) return;
    st.innerHTML = `<option value="">Choose…</option>${STATES.map(x => `<option>${esc(x)}</option>`).join("")}<option>${esc(OUTSIDE)}</option>`;
    const fill = (state, pick) => {
      const list = (COLLEGES[state] || []).slice().sort((a, b) => a.localeCompare(b, "en"));
      col.disabled = !state || state === OUTSIDE;
      col.innerHTML = !state ? `<option value="">Choose a state first</option>` : state === OUTSIDE ? `<option value="${OTHER}">Type your college below</option>`
        : `<option value="">Choose your college (${list.length})…</option>${list.map(x => `<option ${x === pick ? "selected" : ""}>${esc(x)}</option>`).join("")}<option value="${OTHER}" ${pick === OTHER ? "selected" : ""}>Other: my college isn't listed</option>`;
      if (state === OUTSIDE) col.value = OTHER;
      const other = col.value === OTHER;
      wrap.hidden = !other; inst.required = other;
      if (!other) inst.value = "";
    };
    st.onchange = () => { $("#err").textContent = ""; fill(st.value, ""); };
    inst.oninput = () => { $("#err").textContent = ""; };
    
    col.onchange = () => { $("#err").textContent = ""; const other = col.value === OTHER; wrap.hidden = !other; inst.required = other; if (other) inst.focus(); };
    // returning students: show what they gave before
    const ps = p.institution_state, pi = p.institution || "";
    if (ps && (STATES.includes(ps) || ps === OUTSIDE)) {
      st.value = ps;
      const known = (COLLEGES[ps] || []).includes(pi);
      fill(ps, known ? pi : pi ? OTHER : "");
      if (!known && pi) { inst.value = pi; wrap.hidden = false; inst.required = true; }
    } else if (pi) { wrap.hidden = false; inst.value = pi; }
  });
  $("#f").onsubmit = async e => {
    e.preventDefault();
    const v = id => $(id).value.trim();
    const institution_state = v("#st"), colPick = $("#col").value;
    const institution = colPick && colPick !== OTHER ? colPick : v("#inst");
    const name = v("#name"), phone = v("#phone").replace(/[\s-]/g, ""), dob = v("#dob"), year_of_study = v("#year");
    if (!institution_state) { $("#err").textContent = "Please choose the state of your college."; return; }
    if (!institution) { $("#err").textContent = colPick === OTHER ? "Please type the name of your college." : "Please choose your college."; return; }
    if (!name || !phone || !dob || !year_of_study) { $("#err").textContent = "Please fill in every field."; return; }
    const workshop_day = null;

    if (!/^(\+?91)?[6-9]\d{9}$/.test(phone) && !/^\+\d{8,15}$/.test(phone)) { $("#err").textContent = "Please enter a valid mobile number."; return; }
    const age = (Date.now() - new Date(dob)) / 3.156e10;
    if (!(age > 15 && age < 90)) { $("#err").textContent = "Please check your date of birth."; return; }
    if (!$("#ok").checked) { $("#err").textContent = "Please tick the consent box to continue."; return; }
    const btn = $("#f .btn"); btn.disabled = true; btn.textContent = "Saving…";
    try { await auth.saveProfile({ name, phone, dob, institution, institution_state, year_of_study, workshop_day, show_on_board: $("#board").checked }); home(); }
    catch (ex) { btn.disabled = false; btn.textContent = "Save and start"; $("#err").textContent = friendly(ex); }
  };
}

/* ================= end of course: survey, then certificate ================= */
const courseComplete = () => LESSONS.every(l => store.lesson(l.id)) && !!store.caseBest && !!store.capstone;   // finishing counts, not the score
const LIKERT = [
  ["overall", "Overall, how good was this course?"],
  ["clear", "The ideas were clear and easy to follow"],
  ["visuals", "The pictures and animations helped me understand"],
  ["hands", "The practice cards helped me use the words correctly"],
  ["case", "The first sim day felt realistic"],
  ["confident", "I feel more confident using simulation terms with my team"],
];
function survey() {
  const ans = {};
  show(`
    <div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">Your feedback</span></div>
    <p class="eyebrow red" style="margin:0">One last step</p>
    <h1 class="md">How did you find the course?</h1>
    <p class="body">Two minutes. Your answers help us improve CS ZERO, and unlock your certificate.</p>
    <form id="sv" class="survey" novalidate>
      ${LIKERT.map(([k, q], i) => `<fieldset class="lk" data-k="${k}"><legend><b>${i + 1}.</b> ${esc(q)}</legend>
        <div class="lk-row">${[1, 2, 3, 4, 5].map(n => `<button type="button" class="lk-b" data-v="${n}" aria-pressed="false">${n}</button>`).join("")}</div>
        <div class="lk-ends"><span>${i ? "Strongly disagree" : "Poor"}</span><span>${i ? "Strongly agree" : "Excellent"}</span></div></fieldset>`).join("")}
      <fieldset class="lk" data-k="pace"><legend><b>7.</b> The difficulty was…</legend>
        <div class="lk-row pills">${["Too easy", "About right", "Too hard"].map(t => `<button type="button" class="lk-b wide" data-v="${t}" aria-pressed="false">${t}</button>`).join("")}</div></fieldset>
      <fieldset class="lk" data-k="recommend"><legend><b>8.</b> How likely are you to recommend it to a friend? <small>0 to 10</small></legend>
        <div class="lk-row nps">${Array.from({ length: 11 }, (_, n) => `<button type="button" class="lk-b" data-v="${n}" aria-pressed="false">${n}</button>`).join("")}</div></fieldset>
      <div class="field" data-txt="liked"><label for="liked">9. What did you like most? <small>(required)</small></label><textarea id="liked" rows="3" maxlength="800" required placeholder="A sentence or two"></textarea></div>
      <div class="field" data-txt="improve"><label for="improve">10. What should we improve? <small>(required)</small></label><textarea id="improve" rows="3" maxlength="800" required placeholder="A sentence or two"></textarea></div>
      <p class="err" id="err" role="alert"></p>
      <button class="btn red" type="submit">Submit and get my certificate</button>
    </form>`);
  $("[data-back]").onclick = () => home();
  $$(".lk").forEach(fs => fs.querySelectorAll(".lk-b").forEach(b => b.onclick = () => {
    fs.querySelectorAll(".lk-b").forEach(x => x.setAttribute("aria-pressed", "false"));
    b.setAttribute("aria-pressed", "true"); sound.tap();
    const v = b.dataset.v; ans[fs.dataset.k] = isNaN(+v) ? v : +v; fs.classList.remove("missing");
  }));
  ["liked", "improve"].forEach(k => $(`#${k}`).oninput = e => { if (e.target.value.trim().length >= MIN_TEXT) $(`[data-txt="${k}"]`).classList.remove("missing"); });
  $("#sv").onsubmit = async e => {
    e.preventDefault();
    const need = [...LIKERT.map(x => x[0]), "pace", "recommend"].filter(k => ans[k] === undefined);
    if (need.length) { need.forEach(k => $(`.lk[data-k="${k}"]`).classList.add("missing")); $("#err").textContent = "Please answer every rated question (they are marked in red)."; $(`.lk[data-k="${need[0]}"]`).scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    ans.liked = $("#liked").value.trim(); ans.improve = $("#improve").value.trim();
    const short = ["liked", "improve"].filter(k => ans[k].replace(/\s+/g, " ").length < MIN_TEXT);
    if (short.length) { short.forEach(k => $(`[data-txt="${k}"]`).classList.add("missing")); $("#err").textContent = `Please write at least a few words for questions 9 and 10 (${MIN_TEXT} characters or more).`; $(`#${short[0]}`).focus(); return; }
    const btn = $("#sv .btn"); btn.disabled = true; btn.textContent = "Sending…";
    ans.check = { pre: store.pre?.score ?? null, post: store.post?.score ?? null, of: CHECK.length };
    try { await store.saveSurvey(ans); await store.certificate(); certificate(); }
    catch (ex) { btn.disabled = false; btn.textContent = "Submit and get my certificate"; $("#err").textContent = /not completed/.test(ex.message || "") ? "Finish every lesson, the first sim day and your own sim in words first." : friendly(ex); }
  };
}
const MIN_TEXT = 10;
/* before the survey: remind them of the bonus XP still waiting in the optional patients */
function bonusReminder() {
  const left = PRACTICE.filter(pc => !store.earned("case:" + pc.id));
  show(`<div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">Before your feedback</span></div>
    <p class="eyebrow red" style="margin:0">Bonus XP waiting</p>
    <h1 class="md">${left.length === 2 ? "Two patients" : "One patient"} with bonus XP before you finish?</h1>
    <p class="body">Each optional patient earns <b>+${PRACTICE_BONUS} bonus XP</b> on top of the usual XP, up to <b>${7 * 10 + 20 + PRACTICE_BONUS} XP</b> each. That can move you up the leaderboard and your college up the league. They don't change your certificate.</p>
    <div class="pt-row">${left.map(pc => `<button class="pt-card" data-pcase="${pc.id}"><b>${esc(pc.title)}</b><small>${esc(pc.teaser)}</small><span class="pt-st">+${PRACTICE_BONUS} bonus XP · ${pc.steps.length} decisions</span></button>`).join("")}</div>
    <div class="spacer"></div>
    <button class="btn ghost" data-skip>No thanks, go to the feedback</button>`);
  $("[data-back]").onclick = () => home();
  $$("[data-pcase]").forEach(b => b.onclick = () => caseIntro(PRACTICE.find(pc => pc.id === b.dataset.pcase)));
  $("[data-skip]").onclick = () => survey();
}
async function openCertificate(skipBonus = false) {
  if (!courseComplete()) return home();
  if (store.cert) return certificate();
  if (!store.surveyDone) return !store.post ? knowCheck("post") : !skipBonus && PRACTICE.some(pc => !store.earned("case:" + pc.id)) ? bonusReminder() : survey();
  try { await store.certificate(); certificate(); } catch (_) { survey(); }
}
/* guilloche: interlaced sine rosettes, the fine-line pattern used on banknotes */
function guilloche(w, h) {
  let d = "";
  for (let k = 0; k < 14; k++) {
    let p = "";
    for (let x = 0; x <= w; x += 6) {
      const y = h / 2 + Math.sin(x / 38 + k * 0.45) * (h * 0.32) * Math.cos(x / 210 + k * 0.2) + Math.sin(x / 11 + k) * 3;
      p += (x ? "L" : "M") + x + " " + y.toFixed(1);
    }
    d += `<path d="${p}"/>`;
  }
  return d;
}
function certificate() {
  const c = store.cert, p = auth.profile || {};
  const when = new Date(c.issued_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const micro = COURSE.micro + c.code + " · ";
  show(`
    <div class="bar no-print"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">Your certificate</span></div>
    <p class="body no-print">Congratulations, ${esc((c.name || "").split(" ")[0])}. Save it as a PDF or print it.</p>
    <div class="cert-wrap"><article class="cert" aria-label="Certificate of completion">
      <svg class="cert-bg" viewBox="0 0 1123 794" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#8a3fd6"/><stop offset="1" stop-color="#ec5a3c"/></linearGradient>
          <path id="mt" d="M34 34H1089V760H34Z"/></defs>
        <g class="guil" fill="none" stroke="url(#cg)" stroke-width=".6" opacity=".16" transform="translate(0 40)">${guilloche(1123, 160)}</g>
        <g class="guil" fill="none" stroke="url(#cg)" stroke-width=".6" opacity=".12" transform="translate(0 600)">${guilloche(1123, 150)}</g>
        <rect x="22" y="22" width="1079" height="750" rx="18" fill="none" stroke="url(#cg)" stroke-width="2.5"/>
        <rect x="44" y="44" width="1035" height="706" rx="10" fill="none" stroke="#16171a" stroke-opacity=".25" stroke-width=".8"/>
        <text font-size="5.2" letter-spacing=".6" fill="#6b5a86" font-family="Jost,sans-serif"><textPath href="#mt">${micro.repeat(28)}</textPath></text>
        <image href="assets/simdia-logo.svg" x="331" y="210" width="460" height="166" opacity=".05"/>
      </svg>
      <div class="cert-in">
        <img class="cert-logo" src="assets/simdia-logo.svg" alt="Simdia">
        <p class="cert-kicker">SIMple Academy · Certificate of completion</p>
        <p class="cert-small">This certifies that</p>
        <h2 class="cert-name">${esc(c.name)}</h2>
        ${c.institution ? `<p class="cert-small">${esc(c.institution)}</p>` : ""}
        <p class="cert-body">has successfully completed<br>${COURSE.certLine}</p>
        <div class="cert-foot">
          <div class="cert-sign"><img class="sig-img" src="assets/signature.png" alt="Signature of Dr Rajkumar Elanjeran"><i></i><b>Dr Rajkumar Elanjeran</b><small>Course Director · SIMple Academy</small></div>
          <div class="cert-seal" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="sr" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs>
            <circle cx="60" cy="60" r="56" fill="url(#cg)"/><circle cx="60" cy="60" r="38" fill="none" stroke="#fff" stroke-opacity=".7"/>
            <text font-size="8.4" letter-spacing="2.2" fill="#fff" font-family="Jost,sans-serif"><textPath href="#sr">AUTHENTIC · SIMPLE ACADEMY · SIMDIA ·</textPath></text>
            <text x="60" y="56" text-anchor="middle" font-size="11" fill="#fff" font-family="Jost,sans-serif" font-weight="500">CS ZERO</text><text x="60" y="72" text-anchor="middle" font-size="13" fill="#fff" font-family="Jost,sans-serif">${new Date(c.issued_at).getFullYear()}</text></svg></div>
          <div class="cert-id"><div class="qr" id="qr"></div><small>Issued ${esc(when)}</small><b>${esc(c.code)}</b><small>Certificate number</small></div>
        </div>
      </div>
    </article></div>
    <div class="cert-actions no-print"><button class="btn" data-print>Save as PDF or print</button><button class="btn ghost" data-home>Back to the map</button></div>
    <p class="note no-print">Each certificate carries a unique number signed by the course. Faculty can check any number in the instructor dashboard; an altered or invented number will fail.</p>`);
  $("[data-back]").onclick = () => home(); $("[data-home]").onclick = () => home();
  $("[data-print]").onclick = () => { store.markCertSaved(); window.print(); };
  if (!store.seenBadge("cert")) confetti(240);
  checkBadges();
  drawQR($("#qr"), `SIMDIA CERTIFICATE ${c.code}`);
}
/* small QR code with the certificate number, drawn with a tiny library loaded on demand */
function drawQR(el, text) {
  const go = () => { try { const q = window.qrcode(0, "M"); q.addData(text); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 2, margin: 0, scalable: true }); } catch (_) {} };
  if (window.qrcode) return go();
  const s = document.createElement("script"); s.src = "js/vendor/qrcode.js"; s.onload = go; document.head.appendChild(s);
}

/* ================= home ================= */
/* ---------- the course map: a winding path, one illustrated stop per section ---------- */
const STOP_ART = {
  andragogy: `<circle cx="24" cy="14" r="6"/><path d="M12 40c0-9 5-16 12-16s12 7 12 16"/><path d="M6 24a18 18 0 0 1 6-12M42 24a18 18 0 0 0-6-12"/>`,
  knowles: `<circle cx="24" cy="24" r="6"/><circle cx="24" cy="7" r="3"/><circle cx="39" cy="15" r="3"/><circle cx="39" cy="33" r="3"/><circle cx="24" cy="41" r="3"/><circle cx="9" cy="33" r="3"/><circle cx="9" cy="15" r="3"/>`,
  kolb: `<path d="M24 6a18 18 0 1 1-17 12"/><path d="M4 12l3 7 7-3"/><circle cx="24" cy="24" r="3"/>`,
  rcdp: `<path d="M10 14v20M18 14v20"/><path d="M40 14L26 24l14 10z"/>`,
  adults: `<circle cx="24" cy="14" r="6"/><path d="M12 40c0-9 5-16 12-16s12 7 12 16"/><path d="M6 24a18 18 0 0 1 6-12M42 24a18 18 0 0 0-6-12"/>`,
  experience: `<path d="M24 6a18 18 0 1 1-17 12"/><path d="M4 12l3 7 7-3"/><circle cx="24" cy="24" r="3"/>`,
  safety: `<path d="M24 5l15 5v11c0 10-7 17-15 21-8-4-15-11-15-21V10z"/><path d="M17 24l5 5 9-10"/>`,
  modes: `<rect x="6" y="20" width="16" height="12" rx="3"/><circle cx="34" cy="14" r="6"/><path d="M24 40c0-7 4-12 10-12s10 5 10 12"/><path d="M6 40h16"/>`,
  people: `<circle cx="12" cy="16" r="5"/><circle cx="24" cy="12" r="5"/><circle cx="36" cy="16" r="5"/><path d="M3 40c0-6 4-10 9-10M45 40c0-6-4-10-9-10M14 40c0-7 4-12 10-12s10 5 10 12"/>`,
  session: `<path d="M6 24h8M20 24h8M34 24h8"/><circle cx="10" cy="24" r="4"/><circle cx="24" cy="24" r="4"/><circle cx="38" cy="24" r="4"/>`,
  purpose: `<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="2"/>`,
  challenge: `<path d="M6 40h36"/><path d="M10 40V28h8v12M20 40V18h8v22M30 40V8h8v32"/>`,
  others: `<circle cx="16" cy="16" r="6"/><circle cx="32" cy="16" r="6"/><path d="M4 40c0-7 5-12 12-12s12 5 12 12M20 40c0-7 5-12 12-12s12 5 12 12"/>`,
  motivation: `<path d="M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/>`,
  assessment: `<path d="M24 6L6 40h36z"/><path d="M12 30h24M17 21h14"/>`,
  capstone: `<rect x="10" y="8" width="28" height="34" rx="3"/><path d="M18 8V5h12v3"/><path d="M16 20h16M16 27h16M16 34h10"/>`,
  approach: `<path d="M24 7L42 39H6Z"/><path d="M24 19V28M24 33V34"/>`,
  airway: `<path d="M17 41V35H12C10 35 9 33 9 31V27L6 25L10 19C10 11 16 6 24 6C33 6 40 13 40 22C40 28 37 32 34 35V41"/><path d="M29 19C33 24 34 30 34 41" stroke-dasharray="3 3"/>`,
  breathing: `<path d="M24 5V19M24 19L19 24M24 19L29 24"/><path d="M19 13C13 13 7 22 7 32C7 38 10 42 15 42C19 42 21 39 21 35V16C21 14 20 13 19 13Z"/><path d="M29 13C35 13 41 22 41 32C41 38 38 42 33 42C29 42 27 39 27 35V16C27 14 28 13 29 13Z"/>`,
  circulation: `<path d="M24 40C14 33 6 27 6 18C6 12 10 8 15 8C19 8 22 10 24 13C26 10 29 8 33 8C38 8 42 12 42 18C42 27 34 33 24 40Z"/><path d="M10 23H18L21 17L25 29L28 23H38"/>`,
  disability: `<path d="M19 9C14 9 11 13 11 16C7 17 6 21 7 24C5 26 5 31 9 33C9 37 13 40 17 39C19 41 22 41 24 39V11C23 10 21 9 19 9Z"/><path d="M29 9C34 9 37 13 37 16C41 17 42 21 41 24C43 26 43 31 39 33C39 37 35 40 31 39C29 41 26 41 24 39V11C25 10 27 9 29 9Z"/><path d="M15 20C17 21 18 23 17 26M33 20C31 21 30 23 31 26"/>`,
  exposure: `<circle cx="20" cy="20" r="12"/><path d="M29 29L41 41"/><path d="M15 20H25M20 15V25"/>`,
  case: `<path d="M5 34V18M5 30H43V38M43 30V26C43 23 41 22 38 22H22V30"/><circle cx="14" cy="24" r="4"/><path d="M5 38V40M43 38V40"/>`,
  finish: `<path d="M12 42V6"/><path d="M12 8C18 5 22 11 28 8C32 6 35 7 38 8V24C35 23 32 22 28 24C22 27 18 21 12 24"/>`,
};
/* rough reading time: an idea card ~60 s, a rules card ~45 s, a question ~30 s; the case ~40 s a step */
const SECS = { idea: 60, rules: 45, check: 30 };
const lessonMins = l => Math.max(1, Math.round(l.cards.reduce((t, c) => t + (SECS[c.type] || 40), 0) / 60));
const caseMins = () => Math.max(2, Math.round(CASE.steps.length * 40 / 60));
function gameMap({ lessonDone, cardsIn, nextIdx, caseNext, caseFilled, best, nCase }) {
  const markRow = (kinds, filled) => kinds.map((k, j) => `<span class="mk ${k} ${j < filled ? "done" : ""}">${SHAPE[k]}</span>`).join("");
  const passed = !!best;   // the case is done once finished, whatever the outcome
  const stops = LESSONS.map((l, i) => {
    const got = cardsIn(l, i), done = lessonDone[i], next = i === nextIdx;
    return { id: l.id, attr: `data-lesson="${l.id}"`, badge: l.letter || "", title: l.title, sub: done ? "Done" : got ? `${got} of ${l.cards.length} cards · ~${Math.max(1, Math.round(lessonMins(l) * (1 - got / l.cards.length)))} min left` : `${l.cards.length} cards · ${lessonMins(l)} min`,
      state: done ? "done" : next ? "next" : "todo", part: !done && got > 0, marks: markRow(l.cards.map(kindOf), got), region: 1 };
  });
  stops.push({ id: "case", attr: "data-case", badge: "", title: CASE.title, sub: best ? "Done" : `${nCase} decisions · ${caseMins()} min`,
    state: passed ? "done" : caseNext ? "next" : "todo", part: !passed && caseFilled > 0, marks: markRow(CASE.steps.map(() => "assess"), caseFilled), region: 2 });
  const capDone = !!store.capstone;
  stops.push({ id: "capstone", attr: "data-capstone", badge: "", title: CAPSTONE.title, sub: capDone ? "Saved · open to edit" : "Describe a sim in the right words · 5 min",
    state: capDone ? "done" : passed && LESSONS.every(l => store.lesson(l.id)) ? "next" : "todo", part: false, marks: "", region: 2 });
  const allDone = courseComplete();
  stops.push({ id: "finish", attr: allDone ? "data-cert" : "", badge: "", title: allDone ? "Your certificate" : COURSE.brand, sub: allDone ? (store.cert ? "Open certificate" : "Feedback, then certificate") : "Finish every stop", state: allDone ? (store.cert ? "done" : "next") : "todo", part: false, marks: "", region: 3 });
  const n = stops.length, GAP = innerWidth >= 1100 ? 136 : 168, W = 96 + GAP * (n - 1) + 96, H = 330;
  const P = stops.map((_, i) => [96 + i * GAP, i % 2 ? 214 : 112]);
  let d = `M${P[0][0]} ${P[0][1]}`;
  for (let i = 1; i < n; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; d += `C${x0 + GAP * .55} ${y0} ${x1 - GAP * .55} ${y1} ${x1} ${y1}`; }
  const firstOpen = stops.findIndex(s => s.state !== "done"), upto = firstOpen < 0 ? n - 1 : firstOpen;
  const frac = Math.min(100, (upto / (n - 1)) * 100);
  const reg = (i0, i1, cls, label) => { const x0 = P[i0][0] - 80, x1 = P[i1][0] + 80; return `<rect class="reg ${cls}" x="${x0}" y="18" width="${x1 - x0}" height="${H - 30}" rx="34"/><text class="reg-t ${cls}" x="${x0 + 22}" y="44">${label}</text>`; };
  return `<div class="gmap" tabindex="0" aria-label="Course map. Scroll sideways to see every stop.">
    <div class="gworld" style="width:${W}px;height:${H}px">
      <svg class="groad" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
        ${reg(0, LESSONS.length - 1, "p1", "PART 1 · LESSONS  ·  ● Teach  ◆ Practice")}
        ${reg(LESSONS.length, LESSONS.length + 1, "p2", "PART 2 · YOUR SIM DAY · YOUR SIM IN WORDS")}
        ${reg(n - 1, n - 1, "p3", "CERTIFICATE")}
        <g class="hills">${P.map(([x, y], i) => `<path d="M${x - 70} ${y + (i % 2 ? -54 : 70)}q18-14 36 0t36 0" /><circle cx="${x + (i % 2 ? 58 : -60)}" cy="${y + (i % 2 ? 46 : -44)}" r="3"/>`).join("")}</g>
        <path class="road-bed" d="${d}"/>
        <path class="road-dash" d="${d}"/>
        <path class="road-done" d="${d}" pathLength="100" style="stroke-dasharray:${frac} 100"/>
        <circle class="walker" r="5"><animateMotion dur="2.6s" repeatCount="indefinite" keyPoints="0;${(frac / 100).toFixed(3)}" keyTimes="0;1" calcMode="linear" path="${d}"/></circle>
      </svg>
      ${stops.map((st, i) => {
        const [x, y] = P[i], tag = st.attr ? "button" : "div";
        return `<${tag} class="gstop ${st.state} ${st.part ? "part" : ""} s-${st.id}" style="left:${x}px;top:${y}px" ${st.attr} aria-label="${esc(st.title)}: ${esc(st.sub)}">
          ${st.state === "next" ? `<span class="pin">${st.id === "finish" ? "Claim it" : st.part ? "Continue" : "You are here"}</span>` : ""}
          <span class="medal"><svg viewBox="0 0 48 48" aria-hidden="true">${STOP_ART[st.id]}</svg>${st.badge ? `<i class="lt">${esc(st.badge)}</i>` : ""}${st.state === "done" ? `<i class="tick">✓</i>` : ""}</span>
          <span class="gl"><b>${esc(st.title)}</b><small>${esc(st.sub)}</small>${st.marks ? `<span class="st-marks">${st.marks}</span>` : ""}</span>
        </${tag}>`;
      }).join("")}
    </div>
  </div>
  <p class="gmap-hint">Swipe the map sideways · tap a stop to open it</p>`;
}
/* ---------- the before-and-after check: five questions, no marks ---------- */
let K = null;
function knowCheck(which) {
  K = { which, i: 0, picks: [], order: CHECK.map(c => shuffled(c.options.length)) };
  knowCard();
}
function knowCard() {
  const c = CHECK[K.i], pre = K.which === "pre", pick = K.picks[K.i];
  show(`
    <div class="bar"><span class="bar-title">${pre ? "Before you start" : "Before your feedback"}</span>
      <div class="track" role="progressbar" aria-valuenow="${Math.round(K.i / CHECK.length * 100)}" aria-valuemin="0" aria-valuemax="100" aria-label="Quick check progress"><i style="width:${K.i / CHECK.length * 100}%"></i></div>
      <span class="xp">${K.i + 1} of ${CHECK.length}</span></div>
    <p class="eyebrow">${pre ? "Quick check · no marks" : "The same five questions again"}</p>
    <h1 class="md">${esc(c.q)}</h1>
    <div class="opts">${K.order[K.i].map(k => { const o = c.options[k], cls = !pre && pick !== undefined ? (o.ok ? "right" : k === pick ? "wrong" : "") : ""; return `<button class="opt ${cls}" data-kopt="${k}" ${pick !== undefined ? "disabled" : ""}>${esc(o.t)}</button>`; }).join("")}</div>
    ${!pre && pick !== undefined ? `<div class="feedback ${c.options[pick].ok ? "ok" : "no"}" role="status"><b>${c.options[pick].ok ? "Correct." : "Not this time."}</b><p>${esc(c.options.find(o => o.ok).why)}</p></div>` : ""}
    <div class="spacer"></div>
    ${pre ? `<p class="note">Answer what you know, or your best guess. Nothing here counts. It shows us, and you, what the course teaches: you'll see the same questions at the end.</p>` : ""}
    ${!pre && pick !== undefined ? `<button class="btn" data-knext>${K.i + 1 < CHECK.length ? "Next question" : "See how you did"}</button>` : ""}`);
  $$("[data-kopt]").forEach(b => b.onclick = () => {
    K.picks[K.i] = +b.dataset.kopt; sound.tap();
    if (pre) { if (K.i + 1 < CHECK.length) { K.i++; knowCard(); } else knowDone(); } else knowCard();
  });
  const nx = $("[data-knext]");
  if (nx) nx.onclick = () => { if (K.i + 1 < CHECK.length) { K.i++; knowCard(); } else knowDone(); };
}
function knowDone() {
  const score = K.picks.filter((p, i) => CHECK[i].options[p]?.ok).length, pre = K.which === "pre";
  const before = store.pre?.score;
  store.setCheck(K.which, { score, of: CHECK.length, picks: K.picks });
  show(`
    <div class="bar"><span class="bar-title">${pre ? "Before you start" : "Before your feedback"}</span></div>
    <p class="eyebrow red">${pre ? "Thanks" : "How far you've come"}</p>
    <h1>${!pre && before !== undefined ? `${before} → ${score}` : score}<small style="font-size:.5em"> of ${CHECK.length}</small></h1>
    <p class="body">${pre ? "That's your starting point. Don't worry about the score: the course teaches all five. You'll answer the same questions at the end, just before your feedback." : before !== undefined ? `You started on ${before} and finished on ${score}. ${score === CHECK.length ? "Full marks." : score > before ? "That's the course at work." : "The explanations show where to look again."}` : "Thanks: that's recorded."}</p>
    <div class="spacer"></div>
    <button class="btn" data-kgo>${pre ? "Start the course" : "Go to your feedback"}</button>`);
  $("[data-kgo]").onclick = () => pre ? home() : openCertificate();
}

function home() {
  if (!store.pre) return knowCheck("pre");
  const p = auth.profile;
  const best = store.caseBest;
  const nCase = CASE.steps.length;
  const lessonDone = LESSONS.map(l => !!store.lesson(l.id));
  const caseFilled = best ? nCase : store.caseSteps;
  const cardsIn = (l, i) => lessonDone[i] ? l.cards.length : Math.min(l.cards.length, store.cards(l.id)?.n || 0);
  const nextIdx = lessonDone.indexOf(false);                 // first lesson not done, or -1
  const caseNext = nextIdx < 0 && !best;
  const cardsAll = LESSONS.reduce((n, l) => n + l.cards.length, 0) + nCase;
  const cardsDone = LESSONS.reduce((n, l, i) => n + cardsIn(l, i), 0) + caseFilled;
  const stopsDone = lessonDone.filter(Boolean).length + (best ? 1 : 0) + (store.capstone ? 1 : 0);
  const stops = LESSONS.length + 2;
  const markRow = (kinds, filled) => kinds.map((k, j) => `<span class="mk ${k} ${j < filled ? "done" : ""}">${SHAPE[k]}</span>`).join("");
  const count = (l, k) => l.cards.filter(c => kindOf(c) === k).length;

  const stop = (l, i) => {
    const r = store.lesson(l.id), done = lessonDone[i], next = i === nextIdx, got = cardsIn(l, i), part = !done && got > 0;
    const checks = l.cards.filter(c => c.type === "check" || c.type === "do").length;
    const what = `${count(l, "teach")} teach · ${count(l, "practice")} practice`;
    return `<li class="stop ${done ? "done" : next ? "next" : "todo"} ${part ? "part" : ""}"><button data-lesson="${l.id}">
      <span class="node" aria-hidden="true">${done ? "✓" : esc(badgeFor(l))}</span>
      <span class="st"><b>${l.letter ? esc(l.letter) + " · " : ""}${esc(l.title)}</b>
        <span class="st-sub">${done ? `Done · ${r.score}/${checks} right first try` : part ? `In progress · ${got} of ${l.cards.length} cards` : what}</span>
        <span class="st-marks" aria-label="${got} of ${l.cards.length} cards done">${markRow(l.cards.map(kindOf), got)}</span></span>
      ${next ? `<span class="here">${part ? "Continue" : "Next up"}</span>` : `<span class="go">${ICON.go}</span>`}</button></li>`;
  };
  const caseStop = `<li class="stop case ${best ? "done" : caseNext ? "next" : "todo"}"><button data-case>
      <span class="node" aria-hidden="true">${best ? "✓" : "✱"}</span>
      <span class="st"><b>${esc(CASE.title)}</b>
        <span class="st-sub">${best ? `Best ${best.score}/${nCase} right first try · ${best.hearts} ♥ left` : `${nCase} decisions · 3 hearts${nextIdx >= 0 ? " · best after Part 1" : ""}`}</span>
        <span class="st-marks" aria-label="${caseFilled} of ${nCase} steps done">${markRow(CASE.steps.map(() => "assess"), caseFilled)}</span></span>
      ${caseNext ? `<span class="here red">${caseFilled ? "Continue" : "Next up"}</span>` : `<span class="go">${ICON.go}</span>`}</button></li>`;

  show(`
    <div class="bar"><span class="brand"><b>SIMple Academy</b> · ${esc(COURSE.event)}</span><span class="spacer"></span><span class="xp">${store.xp} XP</span>${themeSwitch()}</div>
    <div class="home-head">
      <p class="who">Hi ${esc(p?.name?.split(" ")[0] || "there")}${p?.institution ? ` · <span class="pill">${esc(p.institution)}</span>` : ""}</p>
      <p class="eyebrow red" style="margin:0">${esc(COURSE.kicker)}</p>
      <h1>${esc(COURSE.title)}</h1>
    </div>
    <section class="cmap" aria-labelledby="cm">
      <div class="cmap-h">
        <div><p class="eyebrow" id="cm" style="margin:0">Your course map</p>
          <p class="cmap-big">${stopsDone}<small> of ${stops} stops</small></p></div>
        <div class="cmap-ring" style="--p:${Math.round(cardsDone / cardsAll * 100)}" role="img" aria-label="${cardsDone} of ${cardsAll} cards done"><b>${cardsDone}</b><small>/${cardsAll} cards</small></div>
      </div>
      ${gameMap({ lessonDone, cardsIn, nextIdx, caseNext, caseFilled, best, nCase })}
    </section>
    ${homeExtras()}
    <div class="spacer"></div>
    ${syncLine()}
    <button class="center-link" data-out>Not ${esc(p?.name || "you")}? <u>Sign out</u></button>
    <div class="home-btns"><button class="theme-btn" data-tour>Quick guide</button></div>
    <p class="footer-note credits">Based on Knowles, Kolb and the RCDP literature. References are listed at the end of each lesson.</p>
    ${guide(null)}`);
  $$("[data-lesson]").forEach(b => b.onclick = () => lessonGate(b.dataset.lesson));
  $("[data-case]").onclick = () => caseIntro();
  $("[data-cert]") && ($("[data-cert]").onclick = () => openCertificate());
  $("[data-capstone]") && ($("[data-capstone]").onclick = () => capstone());
  $("[data-sheet]").onclick = () => cheatSheet();
  $("[data-daily]").onclick = () => partOneDone() ? daily() : pop("Finish the four lessons first");
  $("[data-league]").onclick = () => league();
  showMyRank();
  wireThemeSwitch();
  $$("[data-pcase]").forEach(b => b.onclick = () => partOneDone() ? caseIntro(PRACTICE.find(pc => pc.id === b.dataset.pcase)) : pop("Finish the four lessons first"));
  checkBadges();
  const gm = $(".gmap"), here = $(".gstop.next") || $(".gstop.done:last-of-type");
  if (gm && here) gm.scrollLeft = Math.max(0, here.offsetLeft - gm.clientWidth / 2);
  $("[data-out]").onclick = async () => { await auth.signOut(); accessOk = null; pendingEmail = ""; signIn(); };
  $("[data-tour]").onclick = () => { tourReset(); tour("home", true); };
  wireSync();
  tour("home");
}

/* ================= quick guide =================
   A short tour that lights up each part of the screen in turn. It opens by itself once
   (home on the first visit, then the first lesson card) and again from "Quick guide". */
const TOUR_KEY = "sa-tour";
const tourSeen = () => { try { return JSON.parse(localStorage.getItem(TOUR_KEY) || "{}"); } catch (_) { return {}; } };
const tourMark = k => { try { localStorage.setItem(TOUR_KEY, JSON.stringify({ ...tourSeen(), [k]: 1 })); } catch (_) {} };
const tourReset = () => { try { localStorage.removeItem(TOUR_KEY); } catch (_) {} };
const TOURS = {
  home: () => [
    { t: `Welcome${auth.profile?.name ? ", " + auth.profile.name.split(" ")[0] : ""}`, d: "A one-minute tour of where everything is. You can open it again any time from “Quick guide” at the bottom of this page." },
    { sel: ".cmap", t: "Your course map", d: "Four short lessons, then your first day in a sim centre, where you pick the right word at each step. Tap a stop to open it. Swipe the map sideways. The ring shows how many cards you've done." },
    { sel: ".bar .xp", soft: true, t: "XP", d: "10 XP for a right first answer, 5 after a retry, and 20 for finishing a lesson or the case. Going over a lesson again is practice: no XP." },
    { sel: ".guide", t: "Three kinds of card", d: "Teach cards explain. Practice cards let you try, with no marks. Assess is your first sim day: it is scored and you have 3 hearts." },
    { sel: "[data-sheet]", t: "My cheat sheet", d: "Tap the star on any teaching card to save it here, for quick revision before you teach." },
    { sel: "[data-daily]", t: "Daily refresher", d: "Unlocks after the four lessons: three questions a day. Come back daily to build a streak." },
    { sel: "[data-league]", t: "Leaderboards", d: "Your own rank (only you see it), the top 10 learners, and how your institution is doing." },
        { sel: ".badges", t: "Badges", d: "Earned along the way. Tap one to see how to get it." },
    { sel: "[data-themesw]", t: "Light or dark", d: "Tap this switch to change between light and dark mode. Dark is easier on the eyes at night. Try it now.", demo: "theme" },
    { t: "Your certificate", d: "Finish the four lessons (or pass the quick check that lets you skip one), get through your first sim day, describe a simulation in the right words, and answer a short survey. Your score doesn't matter: finishing does." },
  ],
  card: () => [
    { t: "Inside a lesson", d: "Each lesson is a short run of cards. Here's how a card works." },
    { sel: ".track", t: "Progress", d: "How far you are through this lesson. Your place is saved, so you can stop and come back." },
    { sel: ".scene", t: "The picture", d: "It moves to show what each point means. It changes as you tap through the points." },
    { sel: ".pt-list, .chain, .pt", t: "Numbered points", d: "Tap the next point to open it. Tap any earlier point to see it again." },
    { sel: "[data-snd-wrap]", t: "Sound", d: "Some cards have sound. Tap the speaker to turn sound on, and slide to set the volume. On an iPhone, switch off silent mode and turn the volume up, or nothing will play." },
    { sel: "[data-star]", t: "Save it", d: "Tap the star to keep this card in your cheat sheet." },
    { sel: "[data-next]", t: "Continue", d: "Opens once you've seen every point. On a phone you can also swipe left." },
    { sel: "[data-back]", t: "Back to the map", d: "Leave at any time. Your progress is kept." },
  ],
};
let tourEl = null;
function tourClose() {
  if (!tourEl) return;
  tourEl.remove(); tourEl = null;
  window.removeEventListener("resize", tourPlace); document.removeEventListener("keydown", tourKey, true);
}
function tourKey(e) { if (e.key === "Escape") { e.preventDefault(); tourEl?.querySelector("[data-tskip]")?.click(); } }
let tourPlace = () => {};
function tour(which, force = false) {
  if (!force && tourSeen()[which]) return;
  if (tourEl) return;
  const visible = sel => { const e = root.querySelector(sel); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const steps = TOURS[which]().filter(s => !s.sel || visible(s.sel) || s.soft).map(s => s.sel && !visible(s.sel) ? { ...s, sel: null } : s);
  if (!steps.length) return;
  let k = 0;
  tourEl = document.createElement("div");
  tourEl.className = "tour"; tourEl.setAttribute("role", "dialog"); tourEl.setAttribute("aria-modal", "true"); tourEl.setAttribute("aria-label", "Quick guide");
  tourEl.innerHTML = `<div class="tour-hole" aria-hidden="true"></div><div class="tour-tip"><p class="tour-n"></p><h2></h2><p class="tour-d"></p>
    <button class="btn sm ghost tour-demo" data-tdemo hidden>Show me: switch mode</button>
    <div class="tour-btns"><button class="center-link" data-tskip><u>Skip</u></button><span class="spacer"></span><button class="btn sm ghost" data-tback>Back</button><button class="btn sm" data-tnext>Next</button></div></div>`;
  document.body.appendChild(tourEl);
  const hole = tourEl.querySelector(".tour-hole"), tip = tourEl.querySelector(".tour-tip");
  tourPlace = () => {
    const st = steps[k], el = st.sel && root.querySelector(st.sel);
    const W = innerWidth, H = innerHeight, tw = Math.min(360, W - 24);
    tip.style.width = tw + "px";
    if (!el) { hole.style.cssText = `left:${W / 2}px;top:${H / 2}px;width:0;height:0`; tip.style.left = (W - tw) / 2 + "px"; tip.style.top = Math.max(12, (H - tip.offsetHeight) / 2) + "px"; return; }
    const r = el.getBoundingClientRect(), pad = 6;
    const top = Math.max(4, r.top - pad), bot = Math.min(H - 4, r.bottom + pad);
    hole.style.cssText = `left:${r.left - pad}px;top:${top}px;width:${r.width + pad * 2}px;height:${Math.max(0, bot - top)}px`;
    const th = tip.offsetHeight, below = H - bot, above = top;
    let y = below >= th + 14 ? bot + 10 : above >= th + 14 ? top - th - 10 : H - th - 12;
    tip.style.top = Math.max(12, y) + "px";
    tip.style.left = Math.min(W - tw - 12, Math.max(12, r.left + r.width / 2 - tw / 2)) + "px";
  };
  const draw = () => {
    const st = steps[k], el = st.sel && root.querySelector(st.sel);
    tip.querySelector(".tour-n").textContent = `${k + 1} of ${steps.length}`;
    tip.querySelector("h2").textContent = st.t; tip.querySelector(".tour-d").textContent = st.d;
    tip.querySelector("[data-tback]").hidden = k === 0;
    tip.querySelector("[data-tnext]").textContent = k === steps.length - 1 ? (which === "home" ? "Let's start" : "Got it") : "Next";
    tourEl.classList.toggle("centre", !el);
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.top < 70 || r.bottom > innerHeight - 200) el.scrollIntoView({ block: r.height > innerHeight * .5 ? "start" : "center", behavior: "auto" });
      const gm = el.closest(".gmap"); if (gm) gm.scrollLeft = 0;
    }
    tourPlace(); requestAnimationFrame(tourPlace);
    tip.querySelector("[data-tnext]").focus({ preventScroll: true });
    const demo = tip.querySelector("[data-tdemo]"); demo.hidden = st.demo !== "theme";
    tourEl.classList.toggle("lets-tap", st.demo === "theme");
  };
  const end = () => { tourMark(which); tourClose(); scrollTo({ top: 0 }); };
  tip.querySelector("[data-tnext]").onclick = () => { sound.tap(); if (k < steps.length - 1) { k++; draw(); } else end(); };
  tip.querySelector("[data-tback]").onclick = () => { if (k) { k--; draw(); } };
  tip.querySelector("[data-tskip]").onclick = end;
  tip.querySelector("[data-tdemo]").onclick = () => root.querySelector("[data-themesw]")?.click();
  window.addEventListener("resize", tourPlace); document.addEventListener("keydown", tourKey, true);
  setTimeout(draw, 60);
}

/* ================= lesson player ================= */
let L = null; // { l, i, results:{}, seenTabs:Set, xp, start, returnTo }
/* ================= before a lesson: start it, or skip it with a quick check ================= */
function lessonGate(id) {
  const l = LESSONS.find(x => x.id === id);
  if (!l.testOut || store.lesson(id) || (store.cards(id)?.n || 0) > 0) return lesson(id);
  const ideas = l.cards.filter(c => c.type === "idea").map(c => c.headline);
  show(`<div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">Lesson ${esc(l.letter)}</span></div>
    <p class="eyebrow red" style="margin:0">Part 1 · Lesson ${esc(l.letter)}</p>
    <h1 class="md">${esc(l.title)}</h1>
    <p class="body">${l.cards.length} cards · about ${lessonMins(l)} minutes. ${l.objectives ? "By the end you can:" : "What's inside:"}</p>
    <ul class="gate-list ${l.objectives ? "obj" : ""}">${(l.objectives || ideas).map(h => `<li>${esc(h)}</li>`).join("")}</ul>
    <button class="btn" data-startl>Start the lesson</button>
    <div class="gate-skip"><b>Already teach this?</b><p class="body">Take a 3-question check. Get all three right first time and the lesson counts as done. You can still open it whenever you like.</p>
      <button class="btn ghost" data-testout>Take the quick check</button></div>`);
  $("[data-back]").onclick = () => home();
  $("[data-startl]").onclick = () => lesson(id);
  $("[data-testout]").onclick = () => testOut(l);
}
let TO = null;
function testOut(l) {
  TO = { l, i: 0, picks: [], order: l.testOut.map(q => shuffled(q.options.length)), start: Date.now() };
  testOutCard();
}
function testOutCard() {
  const { l, i } = TO, q = l.testOut[i], pick = TO.picks[i], n = l.testOut.length;
  show(`<div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button>
      <div class="track" role="progressbar" aria-valuenow="${Math.round(i / n * 100)}" aria-valuemin="0" aria-valuemax="100" aria-label="Quick check progress"><i style="width:${i / n * 100}%"></i></div><span class="xp">${i + 1} of ${n}</span></div>
    <p class="eyebrow red">Quick check · ${esc(l.title)}</p>
    <p class="note" style="margin:0">One answer each. All three right first time and the lesson counts as done.</p>
    <h1 class="md">${esc(q.q)}</h1>
    <div class="opts">${TO.order[i].map(k => { const o = q.options[k]; const cls = pick == null ? "" : k === pick ? (o.ok ? "right" : "wrong") : o.ok ? "right" : "dim";
      return `<button class="opt ${cls}" data-to="${k}" ${pick != null ? "disabled" : ""}>${esc(o.t)}</button>`; }).join("")}</div>
    ${pick != null ? `<div class="feedback ${q.options[pick].ok ? "ok" : "no"}" role="status"><b>${q.options[pick].ok ? "Correct." : "Not this time."}</b><p>${esc(q.options[pick].ok ? q.options[pick].why : `${q.options[pick].why} The better answer: ${q.options.find(o => o.ok).t}.`)}</p></div>` : ""}
    <div class="spacer"></div>
    <button class="btn" data-next ${pick == null ? "disabled" : ""}>${i + 1 < n ? "Next question" : "See my result"}</button>`);
  $("[data-back]").onclick = () => home();
  $$("[data-to]").forEach(b => b.onclick = () => { const k = +b.dataset.to; TO.picks[i] = k; q.options[k].ok ? sound.right() : sound.wrong(); testOutCard(); });
  $("[data-next]").onclick = () => { if (i + 1 < n) { TO.i++; testOutCard(); } else testOutDone(); };
}
function testOutDone() {
  const { l } = TO, qs = l.testOut, right = qs.filter((q, k) => q.options[TO.picks[k]]?.ok).length, all = right === qs.length;
  if (all && !store.lesson(l.id)) {
    const { gain: xp } = store.award("lesson:" + l.id, 50);
    store.finishLesson(l.id, { score: right, max: right, xp, at: new Date().toISOString(), tested: true },
      { score: right, max_score: qs.length, seconds: Math.round((Date.now() - TO.start) / 1000), answers: qs.map((q, k) => ({ q: q.q, first: q.options[TO.picks[k]].t, ok: true, tested: true })) });
    confetti(120); if (xp) pop(`+${xp} XP`);
  }
  show(`<div class="bar"><span class="bar-title">Quick check</span></div>
    <p class="eyebrow red" style="margin:0">${esc(l.title)}</p>
    <h1>${all ? "Lesson done." : `${right} of ${qs.length}.`}</h1>
    <p class="body">${all ? "All three right first time, so this lesson counts as done. It stays open on the map if you'd like to look through it, including the critiques and the hands-on cards." : `Worth doing the lesson: it takes about ${lessonMins(l)} minutes, and the questions you missed are covered in it.`}</p>
    <div class="spacer"></div>
    ${all ? `<button class="btn" data-home>Back to the map</button><button class="btn ghost" data-startl>Look through the lesson anyway</button>` : `<button class="btn" data-startl>Start the lesson</button><button class="btn ghost" data-home>Back to the map</button>`}`);
  $("[data-home]").onclick = () => home();
  $("[data-startl]").onclick = () => lesson(l.id);
  checkBadges();
}

/* ================= Part 3: the learner's own teaching plan ================= */
async function capstone(edit = false) {
  show(`<div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">${esc(CAPSTONE.title)}</span></div><p class="body">Loading…</p>`);
  $("[data-back]").onclick = () => home();
  let plan = null; try { plan = await store.loadCapstone(); } catch (_) {}
  if (plan && !edit) return capstoneReview(plan);
  const v = plan || {};
  show(`<div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">${esc(CAPSTONE.title)}</span></div>
    <p class="eyebrow red" style="margin:0">Part 3</p>
    <h1 class="md">${esc(CAPSTONE.title)}</h1>
    <p class="body">${esc(CAPSTONE.intro)}</p>
    <form id="cp" class="cap" novalidate>
      ${CAPSTONE.fields.map((f, i) => f.choice ? `<fieldset class="field cap-f" data-k="${f.k}"><legend><b>${i + 1}.</b> ${esc(f.label)}</legend>
          <div class="cap-pick">${f.choice.map(c => `<button type="button" class="lk-b wide ${v[f.k] === c ? "on" : ""}" data-cv="${esc(c)}" aria-pressed="${v[f.k] === c}">${esc(c)}</button>`).join("")}</div></fieldset>`
        : `<div class="field cap-f" data-k="${f.k}"><label for="cp-${f.k}"><b>${i + 1}.</b> ${esc(f.label)}</label><textarea id="cp-${f.k}" rows="3" maxlength="900" placeholder="${esc(f.hint)}">${esc(v[f.k] || "")}</textarea></div>`).join("")}
      <p class="err" id="err" role="alert"></p>
      <button class="btn red" type="submit">Save my plan</button>
    </form>`);
  $("[data-back]").onclick = () => home();
  const ans = { ...v };
  $$("[data-cv]").forEach(b => b.onclick = () => { const fs = b.closest("fieldset"); fs.querySelectorAll("[data-cv]").forEach(x => { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
    b.classList.add("on"); b.setAttribute("aria-pressed", "true"); ans[fs.dataset.k] = b.dataset.cv; fs.classList.remove("missing"); sound.tap(); });
  $$(".cap-f textarea").forEach(t => t.oninput = () => { if (t.value.trim().length >= 10) t.closest(".cap-f").classList.remove("missing"); });
  $("#cp").onsubmit = async e => {
    e.preventDefault();
    CAPSTONE.fields.forEach(f => { if (!f.choice) ans[f.k] = $(`#cp-${f.k}`).value.trim(); });
    const miss = CAPSTONE.fields.filter(f => f.choice ? !ans[f.k] : (ans[f.k] || "").length < f.min);
    $$(".cap-f").forEach(x => x.classList.toggle("missing", miss.some(f => f.k === x.dataset.k)));
    if (miss.length) { $("#err").textContent = "Please complete the parts marked in red: a sentence or two for each."; $(`.cap-f[data-k="${miss[0].k}"]`).scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    const btn = $("#cp .btn"); btn.disabled = true; btn.textContent = "Saving…";
    const first = !store.capstone;
    try { await store.saveCapstone(ans); if (first) { confetti(120); const { gain } = store.award("capstone", 30); if (gain) { store.addXp?.(gain); pop(`+${gain} XP`); } } capstoneReview(ans); checkBadges(); }
    catch (ex) { btn.disabled = false; btn.textContent = "Save my plan"; $("#err").textContent = friendly(ex); }
  };
}
function capstoneReview(plan) {
  show(`<div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">${esc(CAPSTONE.title)}</span></div>
    <p class="eyebrow red" style="margin:0">Saved</p>
    <h1 class="md">Your plan</h1>
    <dl class="cap-view">${CAPSTONE.fields.map(f => `<dt>${esc(f.label)}</dt><dd>${esc(plan[f.k] || "")}</dd>`).join("")}</dl>
    <div class="cap-check"><p class="lead" style="margin:0 0 6px">Check it against the course</p>
      ${CAPSTONE.check.map((t, k) => `<label class="consent"><input type="checkbox" id="cc${k}"> <span>${esc(t)}</span></label>`).join("")}
      <p class="note" style="margin:6px 0 0">If you can't tick one, edit the plan: it's yours to keep improving.</p></div>
    <div class="spacer"></div>
    ${courseComplete() ? `<button class="btn red" data-cert>${store.cert ? "Open my certificate" : "Get my certificate"}</button>` : ""}
    <button class="btn ghost" data-edit>Edit my plan</button>
    <button class="btn ghost" data-home>Back to the map</button>`);
  $("[data-back]").onclick = () => home(); $("[data-home]").onclick = () => home();
  $("[data-edit]").onclick = () => capstone(true);
  $("[data-cert]") && ($("[data-cert]").onclick = () => openCertificate());
}

function lesson(id, returnTo = null) {
  const l = LESSONS.find(x => x.id === id);
  // pick up where the student left off (card by card), unless the lesson is already finished
  const saved = store.cards(id);
  const start = !returnTo && !store.lesson(id) && saved && saved.n > 0 && saved.n < l.cards.length ? saved.n : 0;
  const prior = start ? saved.r || {} : {};
  L = { l, practice: store.earned("lesson:" + l.id), i: start, results: Object.fromEntries(Object.entries(prior).map(([k, v]) => [k, !!v.ok])), prior,
        seen: new Set([0]), tab: 0, start: Date.now(), returnTo, picked: {}, order: {}, max: start };
  card();
  if (start) pop(`Welcome back · card ${start + 1} of ${l.cards.length}`, "xp-pop resume");
}
/* a card the learner has already passed: everything open, earlier answers shown */
function reviewState(c, k) {
  if (c.type === "idea") L.seen = new Set(c.tabs.items.map((_, j) => j));
  if (c.type === "rules") L.rv = c.items.length;
  const pr = L.prior?.[k];
  if (!pr) return;
  if (c.type === "check" && !(L.picked[k] || []).length) {
    const ci = c.options.findIndex(o => o.ok), fi = c.options.findIndex(o => o.t === pr.first);
    L.picked[k] = pr.ok || fi < 0 || fi === ci ? [ci] : [fi, ci];
  }
  if (c.type === "do" && !(L.tries = L.tries || {})[k]) {
    L.tries[k] = pr.ok ? [true] : [false, true];
    (L.doWhy = L.doWhy || {})[k] = typeof c.why === "string" ? c.why : "";
  }
}
function card() {
  const { l, i } = L, c = l.cards[i];
  if (i < (L.max || 0)) reviewState(c, i);
  const pct = (i / l.cards.length) * 100;
  const checksBefore = l.cards.slice(0, i).filter(isQ).length;
  const xp = lessonQXp();
  const head = `<div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button>
      <div class="track" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="Lesson progress"><i style="width:${pct}%"></i></div>
      <span class="xp">${L.practice ? "Practice" : `+${xp} XP`}</span>${c.type === "idea" || c.type === "rules" ? starBtn(`${l.id}:${i}`) : ""}${soundBtn(c.type === "idea" && sound.has(`${c.scene || l.id}:${L.tab}`))}</div>
    <p class="eyebrow ${l.letter ? "red" : ""}">Part 1 · ${l.letter ? esc(l.letter) + " · " : ""}${esc(l.title)}</p>`;
  let body = "";
  if (c.type === "idea") {
    L.tab = L.tab || 0; L.seen = L.seen || new Set([0]);
    const items = c.tabs.items, shown = L.seen.size;
    const scene = SCENES[`${c.scene || l.id}:${L.tab}`] || ART[c.art] || "";
    body = `<div class="split"><div class="lay-vis"><div class="scene" style="--pc:${pc(L.tab)}" aria-live="polite"><span class="badge-live"><i></i>${esc(items[L.tab].label)}</span>${scene}</div></div><div class="lay-txt">
      <h1 class="md">${esc(c.headline)}</h1>
      <p class="lead">${esc(c.lead)}</p>
      <p class="q-small">${esc(c.tabs.prompt)}</p>
      ${chain(items.map(t => ({ label: t.label, title: t.title, body: t.body })), { cur: L.tab, shown, fresh: L.fresh })}
      <div class="spacer"></div>
      ${shown < items.length ? `<p class="hint" style="text-align:center">Point ${shown} of ${items.length} · tap the next point</p>` : `<p class="swipe-hint">All ${items.length} points · swipe left or tap Continue</p>`}
      <button class="btn" data-next ${shown < items.length ? "disabled" : ""}>Continue</button></div></div>`;
  } else if (c.type === "rules") {
    L.rv = L.rv || 1;
    const rc = L.rcur ?? L.rv - 1, rscene = SCENES[`${l.id}:r${rc}`] || "";
    body = `<div class="split"><div class="lay-vis"><div class="scene" style="--pc:${pc(rc)}" aria-live="polite"><span class="badge-live"><i></i>${esc(c.items[rc].t)}</span>${rscene}</div></div><div class="lay-txt">
      <h1 class="md">${esc(c.headline)}</h1>
      ${chain(c.items.map(r => ({ label: r.t, body: r.d })), { cur: rc, shown: L.rv, fresh: L.fresh, all: true })}
      <div class="spacer"></div>
      ${L.rv < c.items.length ? `<p class="hint" style="text-align:center">Step ${L.rv} of ${c.items.length} · tap the next step</p>` : `<p class="swipe-hint">All ${c.items.length} steps · tap any step to see it again</p>`}
      <button class="btn" data-next ${L.rv < c.items.length ? "disabled" : ""}>Continue</button></div></div>`;
  } else if (c.type === "do") {
    body = doCard(c, i, checksBefore);
  } else {
    const picked = L.picked[i] || [];
    const solved = picked.some(k => c.options[k].ok);
    const last = picked.length ? c.options[picked[picked.length - 1]] : null;
    body = `<p class="eyebrow" style="display:flex;align-items:center;gap:8px">Question ${checksBefore + 1} <span class="mode learn">Practice check</span></p>
      <h1 class="md">${esc(c.q)}</h1>
      <div class="opts">${(L.order[i] = L.order[i] || shuffled(c.options.length)).map(k => {
        const o = c.options[k];
        const cls = picked.includes(k) ? (o.ok ? "right" : "wrong") : solved ? "dim" : "";
        return `<button class="opt ${cls}" data-opt="${k}" ${picked.includes(k) || solved ? "disabled" : ""}>${esc(o.t)}</button>`;
      }).join("")}</div>
      ${last ? `<div class="feedback ${last.ok ? "ok" : "no"}" role="status"><b>${last.ok && L.practice ? "Correct." : last.ok ? `Correct. +${triesXp(QXP, picked.length)} XP${picked.length > 1 ? ` <small>(try ${picked.length})</small>` : ""}` : `Not quite. Pick another answer above${picked.length < 2 && !L.practice ? " for +5 XP" : ""}.`}</b><p>${esc(last.why)}</p></div>` : ""}
      ${solved ? whyOthers(c.options, picked, picked.length > 1) : ""}
      <div class="spacer"></div>
      <button class="btn" data-next ${solved ? "" : "disabled"}>Continue</button>`;
  }
  const curDone = c.type === "do" ? (L.tries?.[i] || []).includes(true) : c.type === "check" ? (L.picked[i] || []).some(k => c.options[k].ok) : c.type === "idea" ? L.seen.size >= c.tabs.items.length : (L.rv || 1) >= c.items.length;
  show(head + body + guide(kindOf(c), lessonTrack(l, i, curDone)), null, !L.stay);
  L.fresh = -1;
  L.stay = false;
  nudgeNext();
  $("[data-back]").onclick = () => leaveLesson();
  if (c.type === "idea") { const key = `${c.scene || l.id}:${L.tab}`; sound.scene(key); wireSound(() => sound.scene(key)); } else { sound.stopScene(); wireSound(); }
  wireStar();
  if (c.type === "do") wireDo(c, i);
  if (c.type === "idea" && !L.stay) tour("card");
  const next = $("[data-next]");
  if (next && i > 0) {
    const row = document.createElement("div"); row.className = "nav-row";
    const prev = document.createElement("button"); prev.className = "btn ghost"; prev.dataset.prev = ""; prev.setAttribute("aria-label", "Previous card"); prev.innerHTML = "← Previous card";
    next.before(row); row.append(prev, next);
    prev.onclick = () => { clearInterval(cntTimer); navDir = "back"; L.i--; L.tab = 0; L.seen = new Set([0]); L.rv = 1; L.rcur = null; L.fresh = -1; card(); };
  }
  /* stuck on a question (two wrong tries): point back to the teaching card it draws on */
  if (c.type === "check" || c.type === "do") {
    const picked = L.picked?.[i] || [], tries = L.tries?.[i] || [];
    const wrongs = c.type === "check" ? picked.filter(k => !c.options[k].ok).length : Math.max(tries.filter(x => !x).length, L.doS?.[i]?.miss || 0);
    const solved = c.type === "check" ? picked.some(k => c.options[k].ok) : tries.includes(true);
    let t = -1; for (let j = i - 1; j >= 0; j--) if (l.cards[j].type === "idea") { t = j; break; }
    if (wrongs >= 2 && !solved && t >= 0) {
      const box = document.createElement("div"); box.className = "recall"; box.setAttribute("role", "note");
      box.innerHTML = `<p><b>Two tries so far.</b> It may help to look back at the card this question comes from:</p>
        <button class="recall-b" data-recall><span>↩</span><span><small>Go back to</small>${esc(l.cards[t].headline)}</span></button>
        <small class="recall-n">You'll come straight back here afterwards. No marks are lost for looking.</small>`;
      const fb = root.querySelector(".screen .feedback") || root.querySelector(".screen .spacer") || next;
      fb ? fb.after(box) : root.querySelector(".screen").appendChild(box);
      box.querySelector("[data-recall]").onclick = () => { clearInterval(cntTimer); L.returnQ = i; navDir = "back"; L.i = t; L.tab = 0; L.seen = new Set([0]); L.rv = 1; L.rcur = null; L.fresh = -1; card(); };
    }
  }
  /* revisiting a teaching card from a question: a way straight back to it */
  if (L.returnQ != null && i < L.returnQ && next) {
    const back = document.createElement("button"); back.className = "btn recall-ret"; back.innerHTML = "Back to the question →";
    next.closest(".nav-row") ? next.closest(".nav-row").after(back) : next.after(back);
    back.onclick = () => { clearInterval(cntTimer); navDir = "fwd"; L.i = L.returnQ; L.returnQ = null; L.tab = 0; L.seen = new Set([0]); L.rv = 1; L.rcur = null; L.fresh = -1; card(); };
  }
  if (L.returnQ != null && i >= L.returnQ) L.returnQ = null;
  if (next) next.onclick = () => {
    const rec = c.type === "check" && L.picked[i] ? { [i]: { ok: !!L.results[i], first: c.options[L.picked[i][0]].t } }
      : c.type === "do" && L.tries?.[i] ? { [i]: { ok: !!L.results[i], first: L.results[i] ? "Right first try" : "Needed another try" } } : {};
    store.saveCard(l.id, i + 1, rec);
    clearInterval(cntTimer);
    navDir = "fwd"; L.i++; L.max = Math.max(L.max || 0, L.i); L.tab = 0; L.seen = new Set([0]); L.rv = 1; L.rcur = null; L.fresh = -1; L.i >= l.cards.length ? lessonDone() : card(); };
  /* one point leads to the next: reveal it, draw the arrow, switch the picture */
  const reveal = $("[data-reveal]");
  if (reveal) reveal.onclick = () => {
    sound.tap();
    if (c.type === "idea") { const k = L.seen.size; L.seen.add(k); L.tab = k; L.fresh = k; }
    else { L.fresh = L.rv; L.rcur = L.rv; L.rv++; }
    L.stay = true; card();
    setTimeout(() => $(".pt.fresh")?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" }), 380);
  };
  $$("[data-pt]").forEach(b => b.onclick = () => {
    sound.tap();
    if (c.type === "idea") L.tab = +b.dataset.pt; else L.rcur = +b.dataset.pt;
    L.stay = true; card();
  });
  $$("[data-opt]").forEach(b => b.onclick = () => {
    const k = +b.dataset.opt;
    (L.picked[i] = L.picked[i] || []).push(k);
    if (L.picked[i].length === 1) L.results[i] = !!c.options[k].ok;
    L.stay = true; card();
    if (c.options[k].ok) { sound.right(); if (!L.practice) { pop(`+${triesXp(QXP, L.picked[i].length)} XP`); sound.xp(); } } else { sound.wrong(); shake(".opts"); wrongPop(); }
    $(".feedback")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
}
/* ---------- hands-on cards: order, dial, count, tap ---------- */
const DO_ART = {
  triangle: `<svg class="do-svg" viewBox="0 0 320 260" role="img" aria-label="The right side of a patient's chest, lying flat with the right arm raised above the head. Ribs can be felt; count the spaces from the sternal angle">
    <defs><clipPath id="trunk"><path d="M70 252V96C70 74 96 62 136 58L150 58L232 56C256 60 270 82 272 112L274 252Z"/></clipPath></defs>
    <path d="M70 252V96C70 74 96 62 136 58L150 58L232 56C256 60 270 82 272 112L274 252Z" fill="#f4ddd0" stroke="#16171a" stroke-width="2.4" stroke-linejoin="round"/>
    <g clip-path="url(#trunk)" fill="none" stroke="#d9b29f" stroke-width="2.6" stroke-linecap="round"><path d="M74 71.8Q170.0 65.0 266 48.2"/><path d="M74 90.8Q170.0 84.0 266 67.2"/><path d="M74 109.8Q170.0 103.0 266 86.2"/><path d="M74 128.8Q170.0 122.0 266 105.2"/><path d="M74 147.8Q170.0 141.0 266 124.2"/><path d="M74 166.8Q170.0 160.0 266 143.2"/><path d="M74 185.8Q170.0 179.0 266 162.2"/><path d="M74 204.8Q170.0 198.0 266 181.2"/><path d="M74 223.8Q170.0 217.0 266 200.2"/></g>
    <path d="M136 58C126 40 124 18 128 -4H222C224 18 228 40 232 56C214 70 168 72 136 58Z" fill="#f4ddd0" stroke="#16171a" stroke-width="2.4" stroke-linejoin="round"/><path d="M150 50C160 40 170 30 176 -4" fill="none" stroke="#c99a86" stroke-width="1.8"/>
    <path d="M140 60C150 70 168 74 186 72C204 74 222 66 232 58" fill="none" stroke="#c99a86" stroke-width="2"/>
    <path d="M136 60C128 78 118 96 104 112" fill="none" stroke="#c99a86" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M232 58C238 80 240 110 236 140" fill="none" stroke="#c99a86" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="90" cy="117" r="5" fill="#b98270"/>
    <path d="M70 72h10" stroke="#16171a" stroke-width="2.4" stroke-linecap="round"/>
    <text x="64" y="68" text-anchor="end" font-family="Jost,sans-serif" font-size="10" fill="#5c6068">Sternal</text>
    <text x="64" y="80" text-anchor="end" font-family="Jost,sans-serif" font-size="10" fill="#5c6068">angle</text>
    <text x="64" y="92" text-anchor="end" font-family="Jost,sans-serif" font-size="10" fill="#5c6068">(2nd rib)</text>
    <text x="64" y="121" text-anchor="end" font-family="Jost,sans-serif" font-size="10" fill="#5c6068">nipple</text>
    <text x="40" y="250" font-family="Jost,sans-serif" font-size="11" fill="#8a8f99">Front of chest</text><text x="300" y="250" text-anchor="end" font-family="Jost,sans-serif" font-size="11" fill="#8a8f99">Back</text>
    <text x="10" y="16" font-family="Jost,sans-serif" font-size="11" fill="#8a8f99">His right side.</text><text x="10" y="30" font-family="Jost,sans-serif" font-size="11" fill="#8a8f99">Arm raised ↑</text>
    <path class="do-reveal" d="M182 72L118 125L234 111Z" fill="rgba(31,122,77,.22)" stroke="#1f7a4d" stroke-width="2"/>
    <rect data-zone="chest" x="70" y="56" width="204" height="196" fill="transparent"/></svg>`,
  pupils: `<svg class="do-svg" viewBox="0 0 320 170" role="img" aria-label="Two eyes, one pupil larger than the other">
    <path d="M44 38c16-12 34-16 50-14M184 38c16-12 34-16 50-14" fill="none" stroke="#3a2c26" stroke-width="4" stroke-linecap="round"/>
    <path d="M30 86c18-28 38-40 60-40s42 12 60 40c-18 28-38 40-60 40S48 114 30 86z" fill="#fff" stroke="#16171a" stroke-width="2.4"/>
    <path d="M170 86c18-28 38-40 60-40s42 12 60 40c-18 28-38 40-60 40s-42-12-60-40z" fill="#fff" stroke="#16171a" stroke-width="2.4"/>
    <circle cx="90" cy="86" r="26" fill="#6d8fb0"/><circle cx="230" cy="86" r="26" fill="#6d8fb0"/>
    <circle cx="90" cy="86" r="18" fill="#16171a"/><circle cx="230" cy="86" r="7" fill="#16171a"/>
    <circle cx="97" cy="78" r="3.5" fill="#fff"/><circle cx="236" cy="80" r="3" fill="#fff"/>
    <text x="90" y="156" text-anchor="middle" font-family="Jost,sans-serif" font-size="11" fill="#8a8f99">His right eye</text>
    <text x="230" y="156" text-anchor="middle" font-family="Jost,sans-serif" font-size="11" fill="#8a8f99">His left eye</text>
    <circle class="do-reveal" cx="90" cy="86" r="23" fill="none" stroke="#1f7a4d" stroke-width="3" stroke-dasharray="4 3"/>
    <circle data-zone="ok" cx="90" cy="86" r="34" fill="transparent"/>
    <circle data-zone="normal" cx="230" cy="86" r="34" fill="transparent"/></svg>`,
};
/* the safe triangle: which space was tapped (rib k runs y = 34 + 19k - 24(x-72)/196), and is it between the borders? */
function triangleJudge(x, y) {
  const raw = (y - 34 + 24 * (x - 72) / 196) / 19;
  /* fingers are wide: a tap just over a rib line counts for the space next to it */
  const space = raw >= 3.8 && raw < 4 ? 4 : raw >= 6 && raw < 6.25 ? 5 : Math.floor(raw);
  if (y < 64 && x > 130) return [false, "That's the armpit itself. Come down onto the chest wall and count the spaces."];
  if (space <= 3) return [false, `That's the ${space <= 2 ? "2nd" : "3rd"} space: too high. Count down from the sternal angle (the 2nd rib): the drain goes in the 4th or 5th space.`];
  if (space >= 6) return [false, `That's the ${space}th space: too low. Below the 5th space you risk the liver on the right or the spleen on the left.`];
  if (x < 116) return [false, "Right space, but too far forward: that's through the chest muscle (pectoralis major). Move back to the side of the chest."];
  if (x > 234) return [false, "Right space, but too far back: behind the edge of the back muscle (latissimus dorsi) the drain kinks when he lies down. Come forward a little."];
  return [true, ""];
}
const ZONE_WHY = {
  "2nd": "That's the 2nd space at the mid-clavicular line: too high and too far forward for a drain. Go to the side, level with the nipple.",
  low: "Too low. Below the 5th space you risk the liver on the right or the spleen on the left.",
  mid: "That's over the breastbone and the heart. Chest drains go in the side of the chest.",
  normal: "That pupil is small and normal. Look for the one that is larger than the other.",
};
const DO_LABEL = { order: "Put in order", dial: "Set the dial", count: "Count it", tap: "Tap the spot", cpr: "CPR rate", percuss: "Listen", match: "Match them", tf: "True or false", sort: "Sort them", scale: "Set the scale", budget: "Share the time", spot: "Spot the problems", pause: "Press pause", build: "Build it", reflect: "Your experience" };
/* CPR rate meter: 0–160 a minute on a half dial; green band 100–120 */
const CPR_MIN = 60, CPR_MAX = 160, cprAng = r => -90 + 180 * (Math.min(CPR_MAX, Math.max(CPR_MIN, r)) - CPR_MIN) / (CPR_MAX - CPR_MIN);
const cprArc = (a, b, col) => { const P = r => { const t = (cprAng(r) - 90) * Math.PI / 180; return `${(160 + 110 * Math.cos(t)).toFixed(1)} ${(150 + 110 * Math.sin(t)).toFixed(1)}`; };
  return `<path d="M${P(a)}A110 110 0 0 1 ${P(b)}" fill="none" stroke="${col}" stroke-width="22"/>`; };
const cprGauge = (r = 0) => `<svg class="do-svg cpr-g" viewBox="0 0 320 198" role="img" aria-label="Compression rate meter. Green band 100 to 120 a minute">
  ${cprArc(60, 100, "#f6d48b")}${cprArc(100, 120, "#3fb37a")}${cprArc(120, 160, "#f2a39f")}
  ${[60, 80, 100, 120, 140, 160].map(v => { const t = (cprAng(v) - 90) * Math.PI / 180; return `<text x="${(160 + 136 * Math.cos(t)).toFixed(1)}" y="${(154 + 136 * Math.sin(t)).toFixed(1)}" text-anchor="middle" font-family="Jost,sans-serif" font-size="11" fill="#5c6068">${v}</text>`; }).join("")}
  <text x="58" y="172" text-anchor="middle" font-family="Jost,sans-serif" font-size="11" fill="#a06b00">Too slow</text><text x="262" y="172" text-anchor="middle" font-family="Jost,sans-serif" font-size="11" fill="#c2302b">Too fast</text>
  <g class="cpr-needle" style="transform:rotate(${cprAng(r)}deg)"><path d="M160 150L156 146L160 52L164 146Z" fill="#16171a"/></g><circle cx="160" cy="150" r="9" fill="#16171a"/>
  <text x="160" y="190" text-anchor="middle" font-family="Jost,sans-serif" fill="#5c6068" font-size="12"><tspan class="cpr-rate" font-size="26" font-weight="500" fill="#16171a">${r ? Math.round(r) : "–"}</tspan> a minute</text></svg>`;
function cprScore(ts, secs) {
  const iv = []; for (let k = 1; k < ts.length; k++) iv.push(ts[k] - ts[k - 1]);
  const n = ts.length, span = n > 1 ? (ts[n - 1] - ts[0]) / 1000 : 0;
  const avg = n > 1 ? 60 * (n - 1) / span : 0;
  const good = iv.filter(d => d >= 500 && d <= 600).length;                 /* 100–120 a minute */
  const slow = iv.filter(d => d > 600).length, fast = iv.filter(d => d < 500).length;
  const pauses = iv.filter(d => d > 1500).length;
  return { n, avg, good: iv.length ? Math.round(100 * good / iv.length) : 0, slow, fast, pauses, span };
}
const MT_KINDS = ["match", "sort", "tf"];
const sclWord = (v, ends) => v < 20 ? `Mostly ${ends[0].toLowerCase()}` : v < 42 ? `Leaning ${ends[0].toLowerCase()}` : v <= 58 ? "Shared between you" : v <= 80 ? `Leaning ${ends[1].toLowerCase()}` : `Mostly ${ends[1].toLowerCase()}`;
function doCard(c, i, before) {
  L.tries = L.tries || {}; L.doS = L.doS || {};
  const t = L.tries[i] || [], solved = t.includes(true), st = L.doS[i] = L.doS[i] || {};
  const last = L.doWhy?.[i];
  let area = "";
  if (c.kind === "order") {
    st.order = st.order || shuffled(c.items.length); st.got = st.got || 0;
    area = `<ol class="do-slots">${c.items.map((it, k) => `<li class="${k < st.got || solved ? "in" : ""}">${k < st.got || solved ? esc(it) : k + 1}</li>`).join("")}</ol>
      <div class="do-chips">${st.order.map(k => `<button class="chip ${k < st.got || solved ? "used" : ""}" data-chip="${k}" ${k < st.got || solved ? "disabled" : ""}>${esc(c.items[k])}</button>`).join("")}</div>`;
  } else if (c.kind === "dial") {
    const v = st.v ?? c.start, f = Math.min(1, v / 15);
    area = `<div class="do-dial"><svg class="do-svg" viewBox="0 0 320 210" role="img" aria-label="Oxygen flowmeter and reservoir mask">
        <rect x="22" y="8" width="76" height="196" rx="10" fill="#f1f3f6" stroke="#16171a" stroke-width="2"/>
        <rect x="36" y="14" width="48" height="14" rx="4" fill="#1f7a4d"/><text x="60" y="25" text-anchor="middle" font-family="Jost,sans-serif" font-size="10" font-weight="500" fill="#fff">OXYGEN</text>
        <rect x="46" y="32" width="28" height="152" rx="12" fill="#fff" stroke="#16171a" stroke-width="2"/>
        ${Array.from({ length: 16 }, (_, k) => `<path d="M52 ${176 - k * 9.4}h${k % 5 ? 6 : 12}" stroke="#16171a" stroke-width="1.2"/>${k % 5 ? "" : `<text x="80" y="${180 - k * 9.4}" font-family="Jost,sans-serif" font-size="10" fill="#5c6068">${k}</text>`}`).join("")}
        <circle class="do-ball" cx="60" cy="${176 - v * 9.4}" r="7" fill="#1f7a4d" stroke="#16171a" stroke-width="1.5"/>
        <circle cx="60" cy="194" r="9" fill="#2f3237" stroke="#16171a" stroke-width="1.5"/><path d="M54 194h12M60 188v12" stroke="#5c6068" stroke-width="1.4"/>
        <path d="M98 182h10" stroke="#16171a" stroke-width="6" stroke-linecap="round"/>
        <path d="M108 182C150 196 190 186 214 150" fill="none" stroke="#9cb4c4" stroke-width="7" stroke-linecap="round"/>
        <path d="M108 182C150 196 190 186 214 150" fill="none" stroke="#eef6fb" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="248" cy="74" rx="46" ry="58" fill="#f6e3d6" stroke="#16171a" stroke-width="2.2"/>
        <path d="M226 58c6-3 12-3 16 0M256 58c6-3 12-3 16 0" fill="none" stroke="#16171a" stroke-width="2" stroke-linecap="round"/>
        <path d="M204 84l-4 0M292 84l4 0" stroke="#16171a" stroke-width="2"/>
        <path d="M202 88C210 92 220 92 224 94M294 88C286 92 276 92 272 94" fill="none" stroke="#7a8592" stroke-width="2"/>
        <path d="M248 64c-10 0-26 24-28 40 4 14 52 14 56 0-2-16-18-40-28-40z" fill="#e9f6ff" fill-opacity=".88" stroke="#16171a" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="228" cy="100" r="4" fill="#fff" stroke="#16171a" stroke-width="1.4"/><circle cx="268" cy="100" r="4" fill="#fff" stroke="#16171a" stroke-width="1.4"/>
        <rect x="241" y="116" width="14" height="14" rx="3" fill="#fff" stroke="#16171a" stroke-width="1.8"/>
        <path d="M214 150C224 140 236 134 242 128" fill="none" stroke="#9cb4c4" stroke-width="7" stroke-linecap="round"/><path d="M214 150C224 140 236 134 242 128" fill="none" stroke="#eef6fb" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse class="do-bag" cx="248" cy="${158 + 6 * (1 - f)}" rx="${12 + 20 * f}" ry="${8 + 22 * f}" fill="#bfe1f7" stroke="#16171a" stroke-width="2"/>
        <text x="300" y="200" text-anchor="end" font-family="Jost,sans-serif" font-size="11" fill="#5c6068">reservoir bag</text></svg>
      <div class="dial-ctl"><output class="dial-v">${v} <small>${esc(c.unit)}</small></output>
        <input type="range" min="${c.min}" max="${c.max}" step="1" value="${v}" aria-label="Oxygen flow" ${solved ? "disabled" : ""}>
        <button class="btn sm" data-set ${solved ? "disabled" : ""}>Set the flow</button></div></div>`;
  } else if (c.kind === "count") {
    const phase = solved ? "done" : st.phase || "ready";
    area = `<div class="do-count"><div class="cnt-vis ${phase === "watch" ? "go" : ""}" style="--rr:${(60 / c.rate).toFixed(2)}s">
        <svg viewBox="0 0 200 150" class="do-svg" role="img" aria-label="A chest breathing"><path class="cnt-chest" d="M40 140V70c0-24 30-46 60-46s60 22 60 46v70z" fill="#f4ddd0" stroke="#16171a" stroke-width="2.4"/><path d="M100 40v90" stroke="#c9a493" stroke-width="2"/><g fill="none" stroke="#e3c3b2" stroke-width="1.6"><path d="M56 70c14 6 30 8 40 6M144 70c-14 6-30 8-40 6M54 92c16 6 30 8 42 6M146 92c-16 6-30 8-42 6"/></g></svg>
        <span class="cnt-t">${phase === "watch" ? `<b id="cntT">${c.secs}</b> s` : phase === "ask" || phase === "done" ? "Time's up" : `${c.secs} seconds`}</span></div>
      ${phase === "ready" ? `<button class="btn" data-watch>Start the ${c.secs}-second count</button>` : ""}
      ${phase === "watch" ? `<button class="btn red cnt-tap" data-breath>Breath! <span id="cntN">${st.n || 0}</span></button>` : ""}
      ${phase === "ask" || phase === "done" ? `<p class="body">You counted <b>${st.n || 0}</b> in ${c.secs} seconds: that's <b>${(st.n || 0) * (60 / c.secs)}</b> a minute. What is his rate?</p>
        <div class="opts">${(st.ord = st.ord || shuffled(c.options.length)).map(k => { const o = c.options[k], p = (st.picked || []).includes(k);
          return `<button class="opt ${p ? (o.ok ? "right" : "wrong") : solved && o.ok ? "right" : solved ? "dim" : ""}" data-copt="${k}" ${p || solved ? "disabled" : ""}>${esc(o.t)}</button>`; }).join("")}</div>
        ${solved ? "" : `<button class="center-link" data-rewatch><u>Watch again</u></button>`}` : ""}</div>`;
  } else if (c.kind === "tap") {
    const at = L.tapAt?.[i];
    let art = DO_ART[c.art];
    if (at) art = art.replace("</svg>", `<g class="tap-mark ${at[2] ? "ok" : "no"}" pointer-events="none"><circle cx="${at[0].toFixed(1)}" cy="${at[1].toFixed(1)}" r="9" fill="none" stroke-width="2.5"/><circle cx="${at[0].toFixed(1)}" cy="${at[1].toFixed(1)}" r="2.6"/></g></svg>`);
    area = `${c.steps && !solved ? `<ol class="do-steps">${c.steps.map(t => `<li>${esc(t)}</li>`).join("")}</ol>` : ""}<div class="do-tap ${solved ? "solved" : ""}">${art}</div>${c.art === "triangle" && !solved ? `<p class="note" style="margin:6px 0 0">Your tap shows as a circle, so you can see where it landed and adjust.</p>` : ""}`;
  } else if (c.kind === "cpr") {
    const phase = solved ? "done" : st.phase || "ready", sc = st.score;
    area = `<div class="do-cpr ${st.metro ? "metro" : ""}">${cprGauge(sc && phase !== "run" ? sc.avg : 0)}
      <p class="cpr-what">This meter measures <b>speed only</b>: pushes a minute. It can't feel how hard you press, so a gentle tap counts the same as a firm one. <b>Green</b> is 100–120 a minute; <b>yellow</b> is too slow; <b>red</b> is too fast. On a real chest, push 5–6 cm deep and let it come all the way back up.</p>
      ${phase === "run" ? `<p class="cpr-live"><span><b id="cprT">${c.secs}</b> s left</span><span><b id="cprN">0</b> compressions</span></p>` : ""}
      ${phase === "ready" && st.metro ? `<p class="body"><b>Practice with the beat.</b> Push with every beep (110 a minute) for ${c.secs} seconds. Feel the rhythm: next you'll do it without the beat.</p>` : ""}
      ${phase === "ready" && !st.metro && !st.didMetro && !sc ? `<p class="body"><b>First, hear the rhythm.</b> Practise with a beat at 110 a minute, then do it on your own.</p><button class="btn sm" data-cprmetro>Hear the beat and practise with it</button><p class="note" style="margin:0">Or tap the pad below to go straight in without the beat.</p>` : ""}
      ${phase === "ready" && !st.metro && (st.didMetro || sc) ? `<p class="body">The timer starts with your first push. Find a steady rhythm and hold it for ${c.secs} seconds.${st.didMetro ? " This time without the beat: keep the rhythm you just practised." : ""}</p>` : ""}
      ${phase === "ready" || phase === "run" ? `<button class="cpr-pad" data-cpr aria-label="Push. Tap here for each compression">
          <svg viewBox="0 0 120 90" aria-hidden="true"><path d="M30 72c0-26 12-40 30-40s30 14 30 40" fill="#f4ddd0" stroke="#16171a" stroke-width="2.4"/><path d="M38 30c10-12 34-12 44 0l-4 12H42z" fill="#cfe4ff" stroke="#16171a" stroke-width="2.2" stroke-linejoin="round"/><path d="M60 8v14M53 16l7 7 7-7" fill="none" stroke="#16171a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>${phase === "run" ? "Push" : "Tap to start"}</span></button>` : ""}
      ${sc && phase !== "run" ? `<div class="cpr-res">
          <div><b>${Math.round(sc.avg)}</b><small>a minute on average</small></div>
          <div><b>${sc.good}%</b><small>at 100–120 a minute</small></div>
          <div><b>${sc.n}</b><small>compressions</small></div></div>
          <div class="cpr-bar" aria-hidden="true"><i style="width:${sc.slow / Math.max(1, sc.n - 1) * 100}%" class="s"></i><i style="width:${sc.good}%" class="g"></i><i style="width:${sc.fast / Math.max(1, sc.n - 1) * 100}%" class="f"></i></div>
          ${st.metroDone ? `<p class="body cpr-note">That was with the beat. Now keep the same rhythm on your own.</p><button class="btn sm" data-cprsolo>Try without the beat</button>` :
            solved ? "" : t.length ? `<div class="cpr-next"><button class="btn sm" data-cprmetro>Practise with a beat (110 a minute)</button><button class="btn sm ghost" data-cpragain>Try again without</button></div>` : ""}` : ""}</div>`;
  }
  if (c.kind === "percuss") {
    const keys = c.notes.map(n => n.k);
    st.mystery = st.mystery || keys[Math.floor(Math.random() * keys.length)];
    st.picked = st.picked || [];
    const word = c.label || "note";
    area = `<div class="pc-notes ${c.rec ? "rec" : ""}">${c.notes.map(n => `<button class="pc-note" data-note="${n.k}"><span class="pc-ic" aria-hidden="true">${c.rec ? "▶" : "♪"}</span><b>${esc(n.t)}</b><small>${esc(n.d)}</small></button>`).join("")}</div>
      ${c.rec ? `<p class="note" style="margin:6px 0 0">Each sound plays for a few seconds. Use headphones if you can.</p>` : ""}
      <div class="pc-quiz"><button class="btn sm pc-play" data-mystery>${st.heard ? `Play the mystery ${word} again` : `Play the mystery ${word}`}</button>
      ${st.heard ? `<p class="body" style="margin:8px 0 6px">Which ${word} was that?</p><div class="opts">${c.notes.map(n => { const p = st.picked.includes(n.k), ok = n.k === st.mystery;
        return `<button class="opt ${p ? (ok ? "right" : "wrong") : solved && ok ? "right" : solved ? "dim" : ""}" data-pcpick="${n.k}" ${p || solved ? "disabled" : ""}>${esc(n.t)}</button>`; }).join("")}</div>` : ""}</div>`;
  } else if (c.kind === "match" && c.mode === "one") {
    /* one quote at a time: tap the assumption it speaks to; matched tiles are used up */
    st.order = st.order || shuffled(c.lines.length); st.at = st.at || 0; st.miss = st.miss || 0;
    const n = c.lines.length, at = solved ? n : st.at, cur = at < n ? c.lines[st.order[at]] : null;
    const doneK = st.order.slice(0, at).map(k => c.lines[k].k), used = new Set(c.keys.map(x => x[0]).filter(k => doneK.filter(x => x === k).length >= c.lines.filter(l => l.k === k).length));
    const lab = k => c.keys.find(x => x[0] === k);
    area = `${cur ? `<p class="m1-count">${esc(c.unit || "Learner")} ${at + 1} of ${n}</p>
      <div class="m1-say"><span class="m1-av" style="--c:${pc(at)}" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="15" r="7"/><path d="M6 38c0-9 6-14 14-14s14 5 14 14"/></svg></span><blockquote>${esc(cur.t)}</blockquote></div>
      ${st.wrong ? (lab(st.wrong)[3] || cur.cue ? `<p class="m1-no" role="status"><b>Not ${esc(lab(st.wrong)[1])}.</b> ${esc(lab(st.wrong)[3] || "")} ${esc(cur.cue || "")} Try another.</p>` : `<p class="m1-no" role="status">Not <b>${esc(lab(st.wrong)[1])}</b> (${esc(lab(st.wrong)[2])}). Read it again and try another.</p>`) : `<p class="m1-hint">${esc(c.ask || "Which assumption is this learner speaking to?")}</p>`}` : ""}
      <div class="m1-tiles ${c.keys.length === 4 ? "even" : ""}">${c.keys.map(([k, t, h], j) => `<button class="m1-t ${used.has(k) || solved ? "used" : ""} ${st.wrong === k ? "no" : ""}" style="--c:${pc(j)}" data-m1="${k}" ${used.has(k) || solved ? "disabled" : ""}><b>${esc(t)}</b><small>${esc(h)}</small></button>`).join("")}</div>
      ${at ? `<ol class="m1-done">${st.order.slice(0, at).map(k => `<li><span>${esc(c.lines[k].t)}</span><b>${esc(lab(c.lines[k].k)[1])}</b></li>`).join("")}</ol>` : ""}`;
  } else if (MT_KINDS.includes(c.kind)) {
    st.order = st.order || (c.kind === "tf" ? c.lines.map((_, k) => k) : shuffled(c.lines.length)); st.ans = st.ans || {}; st.bad = st.bad || [];
    const full = c.lines.every((_, k) => st.ans[k]), words = c.kind !== "match";
    const done = c.lines.filter((_, k) => st.ans[k]).length;
    area = `${words ? "" : `<div class="mt-key">${c.keys.map(([k, t]) => `<span><b>${k}</b> ${esc(t)}</span>`).join("")}</div>`}
      <ol class="mt-lines ${words ? "words" : ""} ${c.kind}">${st.order.map(k => { const ln = c.lines[k], a = solved ? ln.k : st.ans[k];
        return `<li class="${solved ? "ok" : st.bad.includes(k) ? "bad" : ""}"><p>${esc(ln.t)}</p><div class="mt-pick" role="group" aria-label="Your answer">${c.keys.map(([kk, lab]) => `<button class="mt-b ${a === kk ? "on" : ""}" data-mt="${k}:${kk}" aria-pressed="${a === kk}" ${solved ? "disabled" : ""}>${esc(words ? lab : kk)}</button>`).join("")}</div>${solved && ln.why ? `<p class="mt-why">${esc(ln.why)}</p>` : ""}</li>`; }).join("")}</ol>
      ${solved ? "" : `<p class="do-count-line">${done} of ${c.lines.length} answered</p><button class="btn sm" data-mtcheck ${full ? "" : "disabled"}>Check my answers</button>`}`;
  } else if (c.kind === "scale") {
    st.v = st.v || {}; st.bad = st.bad || [];
    const moved = c.rows.every((_, k) => st.v[k] != null);
    area = `<div class="scl-ends" aria-hidden="true"><span>← ${esc(c.ends[0])}</span><span>${esc(c.ends[1])} →</span></div>
      <ol class="scl">${c.rows.map((r, k) => { const v = st.v[k] ?? 50, bad = st.bad.find(b => b.k === k);
        return `<li class="${solved ? "ok" : bad ? "bad" : ""}"><p>${esc(r.t)}</p>
        <div class="scl-track" style="--v:${v}%">${solved || bad ? `<i class="scl-band" style="left:${r.lo}%;width:${r.hi - r.lo}%"></i>` : ""}
          <input type="range" min="0" max="100" step="1" value="${v}" data-scl="${k}" aria-label="${esc(r.t)}: from ${esc(c.ends[0])} to ${esc(c.ends[1])}" ${solved ? "disabled" : ""}></div>
        <p class="scl-read">${st.v[k] == null && !solved ? "Move the slider" : sclWord(v, c.ends)}</p>
        ${bad ? `<p class="mt-why">${esc(bad.why)}</p>` : solved && r.why ? `<p class="mt-why">${esc(r.why)}</p>` : ""}</li>`; }).join("")}</ol>
      ${solved ? "" : `<button class="btn sm" data-sclcheck ${moved ? "" : "disabled"}>${moved ? "Check my settings" : "Move every slider first"}</button>`}`;
  } else if (c.kind === "budget") {
    st.v = st.v || c.parts.map(p => p.start); st.bad = st.bad || [];
    const used = st.v.reduce((a, b) => a + b, 0), left = c.total - used;
    area = `<div class="bud-sum ${left === 0 ? "full" : left < 0 ? "over" : ""}"><b>${used}</b> of ${c.total} ${esc(c.unit)} used${left > 0 ? ` · ${left} left to share` : left < 0 ? ` · ${-left} too many` : ""}
        <span class="bud-bar" aria-hidden="true">${c.parts.map((p, k) => `<i style="width:${st.v[k] / Math.max(c.total, used) * 100}%;background:${pc(k)}"></i>`).join("")}</span></div>
      <ol class="bud">${c.parts.map((p, k) => { const bad = st.bad.includes(k);
        return `<li class="${solved ? "ok" : bad ? "bad" : ""}" style="--pc:${pc(k)}"><div class="bud-t"><b>${esc(p.t)}</b>${p.sub ? `<small>${esc(p.sub)}</small>` : ""}</div>
          <div class="bud-ctl"><button class="bud-b" data-bud="${k}:-1" aria-label="Less time for ${esc(p.t)}" ${solved || st.v[k] <= 0 ? "disabled" : ""}>−</button><output>${st.v[k]}<small> ${esc(c.unit)}</small></output><button class="bud-b" data-bud="${k}:1" aria-label="More time for ${esc(p.t)}" ${solved ? "disabled" : ""}>+</button></div>
          ${bad || solved ? `<p class="mt-why">${esc(p.why)}</p>` : ""}</li>`; }).join("")}</ol>
      ${solved ? "" : `<button class="btn sm" data-budcheck ${left === 0 ? "" : "disabled"}>${left === 0 ? "Check my plan" : `Use exactly ${c.total} ${esc(c.unit)} to check`}</button>`}`;
  } else if (c.kind === "spot") {
    st.sel = st.sel || []; st.wrongSel = st.wrongSel || [];
    area = `<ol class="spot">${c.lines.map((ln, k) => { const on = solved ? ln.bad : st.sel.includes(k);
        return `<li><button class="spot-l ${on ? "on" : ""} ${solved ? (ln.bad ? "bad" : "fine") : st.wrongSel.includes(k) ? "nope" : ""}" data-spot="${k}" aria-pressed="${on}" ${solved ? "disabled" : ""}>
          <span class="spot-who">${esc(ln.who)}</span><span class="spot-t">${esc(ln.t)}</span><span class="spot-flag" aria-hidden="true">${on ? "⚑" : ""}</span></button>
          ${solved ? `<p class="mt-why ${ln.bad ? "" : "good"}">${esc(ln.why)}</p>` : ""}</li>`; }).join("")}</ol>
      ${solved ? "" : `<p class="do-count-line">${st.sel.length} line${st.sel.length === 1 ? "" : "s"} flagged</p><button class="btn sm" data-spotcheck ${st.sel.length ? "" : "disabled"}>Check the lines I flagged</button>`}`;
  } else if (c.kind === "pause") {
    const phase = solved ? "done" : st.phase || "ready", n = phase === "ready" ? 0 : phase === "done" ? c.lines.length : st.shown || 1;
    area = `<div class="pz ${phase}"><div class="pz-tag">Target behaviour: <b>${esc(c.target)}</b></div>
      <ol class="pz-lines">${c.lines.slice(0, n).map((ln, k) => `<li class="${phase === "done" && k === c.at ? "hit" : ""} ${phase === "judged" && st.p === k ? "mine" : ""}"><span class="spot-who">${esc(ln.who)}</span><span class="spot-t">${esc(ln.t)}</span>${phase !== "play" && st.p === k ? `<span class="pz-p">⏸ you paused</span>` : ""}</li>`).join("")}
        ${phase === "play" && n < c.lines.length ? `<li class="pz-dots" aria-hidden="true"><i></i><i></i><i></i></li>` : ""}</ol>
      ${phase === "ready" ? `<p class="body">The lines appear one at a time, about ${Math.round(c.secs)} seconds apart. Press Pause as soon as you see something you'd coach.</p><button class="btn" data-pzgo>Start the scenario</button>` : ""}
      ${phase === "play" ? `<button class="btn red pz-btn" data-pzstop>⏸ Pause</button>` : ""}
      ${phase === "judged" ? `<button class="btn sm ghost" data-pzgo>Watch it again</button>` : ""}</div>`;
  } else if (c.kind === "build") {
    st.pick = st.pick || {}; st.bad = st.bad || [];
    st.ord = st.ord || c.slots.map(sl => shuffled(sl.opts.length));
    const full = c.slots.every((_, k) => st.pick[k] != null);
    const line = c.slots.map((sl, k) => { const j = solved ? sl.opts.findIndex(o => o.ok) : st.pick[k]; return j != null ? `<span style="--pc:${pc(k)}">${esc(sl.opts[j].t)}</span>` : `<span class="gap" style="--pc:${pc(k)}">${esc(sl.label)}…</span>`; }).join(" ");
    area = `<blockquote class="bld-say">${line}</blockquote>
      ${c.slots.map((sl, k) => `<div class="bld-slot ${st.bad.includes(k) ? "bad" : ""}" style="--pc:${pc(k)}"><p class="bld-h"><span class="pt-n">${k + 1}</span>${esc(sl.label)}</p>
        <div class="bld-opts">${st.ord[k].map(j => { const o = sl.opts[j], on = solved ? o.ok : st.pick[k] === j;
          return `<button class="opt bld-o ${on ? "picked" : ""} ${solved ? (o.ok ? "right" : "dim") : ""}" data-bld="${k}:${j}" aria-pressed="${on}" ${solved ? "disabled" : ""}>${esc(o.t)}</button>`; }).join("")}</div>
        ${(solved || st.bad.includes(k)) && st.pick[k] != null && !sl.opts[st.pick[k]].ok ? `<p class="mt-why">${esc(sl.opts[st.pick[k]].why)}</p>` : ""}</div>`).join("")}
      ${solved ? "" : `<button class="btn sm" data-bldcheck ${full ? "" : "disabled"}>${full ? "Check my coaching line" : "Pick one for each part"}</button>`}`;
  } else if (c.kind === "reflect") {
    const key = `sa-cs0-reflect:${L.l.id}:${i}`;
    if (st.text == null) { try { st.text = localStorage.getItem(key) || ""; } catch (_) { st.text = ""; } }
    area = `<div class="rfl"><label class="rfl-l" for="rfl">Your answer <small>Only you see this. It stays on this device.</small></label>
      <textarea id="rfl" rows="5" placeholder="${esc(c.prompt)}" ${solved ? "readonly" : ""}>${esc(st.text)}</textarea>
      ${solved ? "" : `<p class="do-count-line" id="rflN">${st.text.trim().length < c.min ? `A sentence or two is enough (${c.min - st.text.trim().length} more characters)` : "Ready to save"}</p>
      <button class="btn sm" data-rflsave ${st.text.trim().length < c.min ? "disabled" : ""}>Save my reflection</button>`}</div>`;
  }
  const cprOpen = c.kind === "cpr" && st.cleared;
  const lastOk = t.length && t[t.length - 1];
  return `<p class="eyebrow" style="display:flex;align-items:center;gap:8px">Question ${before + 1} <span class="mode learn">Hands-on · ${DO_LABEL[c.kind]}</span></p>
    <h1 class="md">${esc(c.q)}</h1>
    ${area}
    ${t.length ? `<div class="feedback ${lastOk ? "ok" : "no"}" role="status"><b>${c.kind === "reflect" ? `Saved.${L.practice ? "" : ` +${triesXp(QXP, 1)} XP`} Here's what other faculty often say:` : lastOk && L.practice ? "Correct." : lastOk ? `Correct. +${triesXp(QXP, t.length)} XP${t.length > 1 ? ` <small>(try ${t.length})</small>` : ""}` : `Not quite. ${c.options ? "Pick another answer above" : "Have another go above"}${t.length < 2 && !L.practice ? " for +5 XP" : ""}.`}</b><p>${esc(last || "")}</p></div>` : ""}
    <div class="spacer"></div>
    <button class="btn" data-next ${solved || cprOpen ? "" : "disabled"}>Continue</button>`;
}
function judgeDo(i, ok, why) {
  L.tries[i] = L.tries[i] || [];
  if (L.tries[i].includes(true)) return;
  L.tries[i].push(ok);
  if (L.tries[i].length === 1) L.results[i] = ok;
  L.doWhy = L.doWhy || {}; L.doWhy[i] = why;
  L.stay = true; card();
  if (ok) { sound.right(); if (!L.practice) { pop(`+${triesXp(QXP, L.tries[i].length)} XP`); sound.xp(); } } else { setTimeout(() => wrongPop(root.querySelector(".screen .opts") ? {} : { next: "Have another go. This explanation stays on the card." }), 0); sound.wrong(); shake(".do-svg, .do-chips, .opts, .do-dial, .cpr-res, .mt-lines, .scl, .bud, .spot, .pz, .bld-say"); }
  $(".feedback")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
}
let cntTimer = null;
function wireDo(c, i) {
  const st = L.doS[i];
  if (c.kind === "order") $$("[data-chip]").forEach(b => b.onclick = () => {
    const k = +b.dataset.chip;
    if (k === st.got) { st.got++; sound.tap(); if (st.got === c.items.length) judgeDo(i, true, c.why); else { L.stay = true; card(); } }
    else { const want = st.got; st.got = 0; judgeDo(i, false, `“${c.items[k]}” isn't next: after ${want ? `“${c.items[want - 1]}”` : "arriving"} comes “${c.items[want]}”. Start again from the top.`); }
  });
  if (c.kind === "dial") {
    const r = root.querySelector(".do-dial input"), out = root.querySelector(".dial-v"), ball = root.querySelector(".do-ball"), bag = root.querySelector(".do-bag");
    if (r) r.oninput = () => { const v = +r.value, f = Math.min(1, v / 15); st.v = v; out.innerHTML = `${v} <small>${esc(c.unit)}</small>`; ball.setAttribute("cy", 176 - v * 9.4); bag.setAttribute("rx", 12 + 20 * f); bag.setAttribute("ry", 8 + 22 * f); bag.setAttribute("cy", 158 + 6 * (1 - f)); };
    const set = $("[data-set]");
    if (set) set.onclick = () => { const v = st.v ?? c.start; v >= c.okMin && v <= c.okMax ? judgeDo(i, true, c.why) : judgeDo(i, false, c.low); };
  }
  if (c.kind === "count") {
    const go = () => {
      st.phase = "watch"; st.n = 0; st.picked = []; L.stay = true; card();
      let left = c.secs; clearInterval(cntTimer);
      cntTimer = setInterval(() => { left--; const el = document.getElementById("cntT"); if (el) el.textContent = left; if (left <= 0 || !el) { clearInterval(cntTimer); if (el) { st.phase = "ask"; L.stay = true; card(); } } }, 1000);
    };
    $("[data-watch]") && ($("[data-watch]").onclick = go);
    $("[data-rewatch]") && ($("[data-rewatch]").onclick = go);
    $("[data-breath]") && ($("[data-breath]").onclick = () => { st.n = (st.n || 0) + 1; document.getElementById("cntN").textContent = st.n; sound.tap(); });
    $$("[data-copt]").forEach(b => b.onclick = () => { const k = +b.dataset.copt, o = c.options[k]; (st.picked = st.picked || []).push(k); judgeDo(i, o.ok, o.why); });
  }
  if (c.kind === "cpr") wireCpr(c, i, st);
  if (c.kind === "percuss") {
    const play = k => c.rec ? sound.clip(k) : sound.percuss(k);
    $$("[data-note]").forEach(b => b.onclick = () => { sound.ensureOn(); play(b.dataset.note); b.classList.remove("hit"); void b.offsetWidth; b.classList.add("hit"); });
    const m = $("[data-mystery]");
    if (m) m.onclick = () => { sound.ensureOn(); play(st.mystery); if (!st.heard) { st.heard = true; L.stay = true; card(); setTimeout(() => $("[data-pcpick]")?.scrollIntoView({ block: "nearest", behavior: "smooth" }), 60); } };
    $$("[data-pcpick]").forEach(b => b.onclick = () => {
      const k = b.dataset.pcpick, ok = k === st.mystery; st.picked.push(k);
      const name = c.notes.find(n => n.k === k).t;
      judgeDo(i, ok, ok ? c.why[st.mystery] : `Not ${name.toLowerCase()}. Tap the ${c.notes.length === 3 ? "three" : c.notes.length} ${c.label || "note"}s above to compare, then play the mystery ${c.label || "note"} again.`);
    });
  }
  if (c.kind === "scale") {
    $$("[data-scl]").forEach(r => r.oninput = () => { const k = +r.dataset.scl; st.v[k] = +r.value; st.bad = st.bad.filter(b => b.k !== k);
      r.parentElement.style.setProperty("--v", r.value + "%"); r.parentElement.querySelector(".scl-band")?.remove(); const li = r.closest("li"); li.classList.remove("bad"); li.querySelector(".mt-why")?.remove();
      li.querySelector(".scl-read").textContent = sclWord(+r.value, c.ends);
      const b = $("[data-sclcheck]"); if (b && c.rows.every((_, j) => st.v[j] != null)) { b.disabled = false; b.textContent = "Check my settings"; } });
    const chk = $("[data-sclcheck]");
    if (chk) chk.onclick = () => {
      st.bad = c.rows.map((r, k) => { const v = st.v[k]; return v < r.lo ? { k, why: r.low } : v > r.hi ? { k, why: r.high } : null; }).filter(Boolean);
      if (!st.bad.length) return judgeDo(i, true, c.why);
      judgeDo(i, false, `${c.rows.length - st.bad.length} of ${c.rows.length} in a good range. The shaded band shows where each one in red should sit; move it into the band and check again.`);
    };
  }
  if (c.kind === "budget") {
    $$("[data-bud]").forEach(b => b.onclick = () => { const [k, d] = b.dataset.bud.split(":").map(Number); st.v[k] = Math.max(0, st.v[k] + d * (c.step || 1)); st.bad = st.bad.filter(x => x !== k); sound.tap(); L.stay = true; card(); });
    const chk = $("[data-budcheck]");
    if (chk) chk.onclick = () => {
      st.bad = c.parts.map((p, k) => st.v[k] < p.min || st.v[k] > p.max ? k : -1).filter(k => k >= 0);
      if (!st.bad.length) return judgeDo(i, true, c.why);
      judgeDo(i, false, `Have another look at the part${st.bad.length > 1 ? "s" : ""} in red: the note under each says why.`);
    };
  }
  if (c.kind === "spot") {
    $$("[data-spot]").forEach(b => b.onclick = () => { const k = +b.dataset.spot; st.sel = st.sel.includes(k) ? st.sel.filter(x => x !== k) : [...st.sel, k]; st.wrongSel = st.wrongSel.filter(x => x !== k); sound.tap(); L.stay = true; card(); });
    const chk = $("[data-spotcheck]");
    if (chk) chk.onclick = () => {
      const bad = c.lines.map((l, k) => l.bad ? k : -1).filter(k => k >= 0);
      const found = st.sel.filter(k => c.lines[k].bad).length, extra = st.sel.filter(k => !c.lines[k].bad);
      if (found === bad.length && !extra.length) return judgeDo(i, true, c.why);
      st.wrongSel = extra; st.sel = st.sel.filter(k => c.lines[k].bad);
      judgeDo(i, false, `You found ${found} of the ${bad.length} problem lines.${extra.length ? ` ${extra.length === 1 ? "One line you flagged is" : `${extra.length} lines you flagged are`} actually fine (marked with a dashed outline), so I've unflagged ${extra.length === 1 ? "it" : "them"}.` : ""}${found < bad.length ? " Read the rest again: which lines would put an adult learner off?" : ""}`);
    };
  }
  if (c.kind === "pause") {
    if (st.phase !== "play") clearInterval(cntTimer);
    const go = $("[data-pzgo]");
    if (go) go.onclick = () => {
      st.phase = "play"; st.shown = 1; st.p = null; L.stay = true; card();
      cntTimer = setInterval(() => {
        if (!root.querySelector(".pz.play")) { clearInterval(cntTimer); return; }
        if (st.shown >= c.lines.length) { clearInterval(cntTimer); st.phase = "judged"; st.p = null; judgeDo(i, false, c.late); return; }
        st.shown++; L.stay = true; card();
      }, c.secs * 1000);
    };
    const stop = $("[data-pzstop]");
    if (stop) stop.onclick = () => {
      clearInterval(cntTimer); const p = st.p = st.shown - 1; st.phase = "judged";
      if (p >= c.at && p <= c.at + (c.slack ?? 1)) judgeDo(i, true, c.why);
      else judgeDo(i, false, p < c.at ? c.early : c.late);
    };
  }
  if (c.kind === "build") {
    $$("[data-bld]").forEach(b => b.onclick = () => { const [k, j] = b.dataset.bld.split(":").map(Number); st.pick[k] = j; st.bad = st.bad.filter(x => x !== k); sound.tap(); L.stay = true; card(); });
    const chk = $("[data-bldcheck]");
    if (chk) chk.onclick = () => {
      st.bad = c.slots.map((sl, k) => sl.opts[st.pick[k]].ok ? -1 : k).filter(k => k >= 0);
      if (!st.bad.length) return judgeDo(i, true, c.why);
      judgeDo(i, false, `${c.slots.length - st.bad.length} of ${c.slots.length} parts work. The note under each part in red says why; pick again.`);
    };
  }
  if (c.kind === "reflect") {
    const ta = root.querySelector("#rfl"), key = `sa-cs0-reflect:${L.l.id}:${i}`;
    if (ta && !ta.readOnly) ta.oninput = () => { st.text = ta.value; const n = ta.value.trim().length, b = $("[data-rflsave]"), lab = document.getElementById("rflN");
      if (b) b.disabled = n < c.min; if (lab) lab.textContent = n < c.min ? `A sentence or two is enough (${c.min - n} more characters)` : "Ready to save"; };
    const sv = $("[data-rflsave]");
    if (sv) sv.onclick = () => { try { localStorage.setItem(key, st.text); } catch (_) {} judgeDo(i, true, c.why); };
  }
  if (c.kind === "match" && c.mode === "one") {
    $$("[data-m1]").forEach(b => b.onclick = () => {
      const k = b.dataset.m1, line = c.lines[st.order[st.at]];
      if (k !== line.k) { st.miss++; st.wrong = k; sound.wrong(); L.stay = true; card(); shake(".m1-say"); wrongPop({ why: (root.querySelector(".screen .m1-no")?.textContent || "").replace(/\s*(Try another|Read it again and try another)\.\s*$/, "").trim(), next: "Read the quote again and choose another." }); return; }
      st.wrong = null; st.at++; sound.right();
      if (st.at < c.lines.length) { L.stay = true; card(); return; }
      if (st.miss && !(L.tries[i] || []).length) { L.tries[i] = [false]; L.results[i] = false; }
      judgeDo(i, true, st.miss ? `All ${["", "one", "two", "three", "four", "five", "six", "seven", "eight"][c.lines.length] || c.lines.length} matched, with ${st.miss} wrong tap${st.miss > 1 ? "s" : ""} on the way. ${c.why}` : c.why);
    });
  }
  if (MT_KINDS.includes(c.kind)) {
    $$("[data-mt]").forEach(b => b.onclick = () => { const [k, kk] = b.dataset.mt.split(":"); st.ans[+k] = kk; st.bad = st.bad.filter(x => x !== +k); sound.tap(); L.stay = true; card(); });
    const chk = $("[data-mtcheck]");
    if (chk) chk.onclick = () => {
      const wrong = c.lines.map((ln, k) => st.ans[k] === ln.k ? -1 : k).filter(k => k >= 0);
      if (!wrong.length) return judgeDo(i, true, c.why);
      st.bad = wrong; wrong.forEach(k => delete st.ans[k]);
      judgeDo(i, false, c.kind === "match" ? `${c.lines.length - wrong.length} of ${c.lines.length} right. The lines marked in red need another look: ${c.why}` : `${c.lines.length - wrong.length} of ${c.lines.length} right. The ones in red need another look; the reasons appear once they're all right.`);
    };
  }
  if (c.kind === "tap") {
    const svg = root.querySelector(".do-tap svg"); if (!svg || (L.tries[i] || []).includes(true)) return;
    svg.onclick = e => {
      const z = e.target.closest("[data-zone]")?.dataset.zone;
      if (z === "chest") {
        const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
        const m = svg.getScreenCTM(); if (!m) return;
        const { x, y } = p.matrixTransform(m.inverse());
        const [ok, why] = triangleJudge(x, y);
        L.tapAt = { ...(L.tapAt || {}), [i]: [x, y, ok] };
        judgeDo(i, ok, ok ? c.why : why);
      } else if (z === "ok") judgeDo(i, true, c.why);
      else judgeDo(i, false, ZONE_WHY[z] || c.miss);
    };
  }
}

let metroTimer = null;
function wireCpr(c, i, st) {
  clearInterval(metroTimer);
  const again = $("[data-cpragain]"); again && (again.onclick = () => { st.phase = "ready"; st.score = null; st.metro = false; L.stay = true; card(); });
  const mbtn = $("[data-cprmetro]"); mbtn && (mbtn.onclick = () => { sound.ensureOn(); st.phase = "ready"; st.score = null; st.metro = true; st.metroDone = false; L.stay = true; card(); });
  if (st.metro && (st.phase || "ready") !== "ask") {      /* the beat starts at once, so they can hear it before the first push */
    const per = 60000 / (c.bpm || 110); let n = 0;
    const beat = () => { const w = root.querySelector(".do-cpr.metro"); if (!w) { clearInterval(metroTimer); return; } sound.beep(n++ % 4 === 0); w.classList.remove("tick"); void w.offsetWidth; w.classList.add("tick"); };
    metroTimer = setInterval(beat, per); beat();
  }
  const solo = $("[data-cprsolo]"); solo && (solo.onclick = () => { st.phase = "ready"; st.score = null; st.metro = false; st.metroDone = false; st.didMetro = true; L.stay = true; card(); });
  const pad = $("[data-cpr]"); if (!pad) return;
  let ts = [], timer = null, raf = 0;
  const needle = root.querySelector(".cpr-needle"), rateEl = root.querySelector(".cpr-rate");
  const show = r => { if (needle) needle.style.transform = `rotate(${cprAng(r)}deg)`; if (rateEl) rateEl.textContent = r ? Math.round(r) : "–"; };
  const live = () => {                                     /* rate from the last few pushes; falls if you stop */
    const n = ts.length; if (n < 2) return 0;
    const k = Math.max(0, n - 5), r = 60000 * (n - 1 - k) / (ts[n - 1] - ts[k]);
    const gap = performance.now() - ts[n - 1];
    return gap > 60000 / r ? Math.min(r, 60000 / gap) : r;
  };
  const tick = () => { show(live()); raf = requestAnimationFrame(tick); };
  const finish = () => {
    clearInterval(timer); cancelAnimationFrame(raf); clearInterval(metroTimer); document.onkeydown = null;
    const sc = st.score = cprScore(ts, c.secs); st.phase = "ask";
    if (st.metro) { st.metro = false; st.metroDone = true; L.stay = true; card(); sound.right(); return; }
    if (st.didMetro) st.cleared = true;
    const okRate = sc.avg >= 100 && sc.avg <= 120, okSteady = sc.good >= 70;
    let why;
    if (okRate && okSteady) why = `Average ${Math.round(sc.avg)} a minute, ${sc.good}% of pushes in the green band. ${c.why}`;
    else if (sc.n < 10) why = "Keep pushing for the whole 30 seconds. Tap again and find a steady rhythm.";
    else if (!okRate) why = sc.avg < 100 ? `Average ${Math.round(sc.avg)} a minute: too slow. Aim for about two pushes every second.` : `Average ${Math.round(sc.avg)} a minute: too fast. The heart needs time to fill. Slow down a little.`;
    else why = `Your average was right, but only ${sc.good}% of pushes were in the green band${sc.pauses ? `, with ${sc.pauses} pause${sc.pauses > 1 ? "s" : ""}` : ""}. Aim for at least 70%: keep it even.`;
    judgeDo(i, okRate && okSteady, why);
  };
  const push = () => {
    const now = performance.now(); ts.push(now); sound.tap();
    pad.classList.remove("hit"); void pad.offsetWidth; pad.classList.add("hit");
    if (ts.length === 1) {
      st.phase = "run"; pad.querySelector("span").textContent = "Push";

      pad.insertAdjacentHTML("beforebegin", `<p class="cpr-live"><span><b id="cprT">${c.secs}</b> s left</span><span><b id="cprN">0</b> compressions</span></p>`);
      root.querySelector(".do-cpr .body")?.remove();
      const end = now + c.secs * 1000;
      timer = setInterval(() => { const left = Math.max(0, Math.ceil((end - performance.now()) / 1000)); const el = document.getElementById("cprT"); if (!el) { clearInterval(timer); cancelAnimationFrame(raf); return; } el.textContent = left; if (left <= 0) finish(); }, 200);
      tick();
    }
    const n = document.getElementById("cprN"); if (n) n.textContent = ts.length;
  };
  pad.onpointerdown = e => { e.preventDefault(); push(); };
  pad.onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) push(); } };
  pad.onclick = e => e.preventDefault();
}

function leaveLesson() {
  if (L.returnTo) return L.returnTo();
  home();
}
/* ================= debriefs ================= */
/* after the right answer: why each other option is wrong */
function whyOthers(options, picked = [], open = false) {
  const wrong = options.map((o, k) => ({ o, k })).filter(x => !x.o.ok && x.o.why);
  if (!wrong.length) return "";
  return `<details class="why-others" ${open ? "open" : ""}><summary>Why the other answers are wrong</summary>
    <ul>${wrong.map(({ o, k }) => `<li><b>${esc(o.t)}</b>${picked.includes(k) ? ` <span class="db-tag no">you picked this</span>` : ""}<p>${esc(o.why)}</p></li>`).join("")}</ul></details>`;
}
/* one row per question: what they chose first, the best answer, and why */
function debriefItem(q, options, picks, group) {
  const right = options.find(o => o.ok), first = picks.length ? options[picks[0]] : null, ok = !!(first && first.ok);
  return { group, q, ok, reached: !!first, firstT: first?.t, firstWhy: first && !first.ok ? first.why : "", rightT: right?.t, rightWhy: right?.why,
    others: options.filter(o => !o.ok && o !== first && o.why).map(o => ({ t: o.t, why: o.why })) };
}
function debrief(items, title) {
  /* steps not reached stay hidden: no answers given away before the next try */
  const hidden = items.filter(x => !x.reached).length; items = items.filter(x => x.reached);
  if (!items.length) return "";
  const right = items.filter(x => x.ok).length, review = items.filter(x => !x.ok).length;
  const row = x => `<li class="db-item ${x.ok ? "ok" : "no"}"><details ${x.ok ? "" : "open"}>
      <summary><span class="db-ic" aria-label="${x.ok ? "Right first time" : "To review"}">${x.ok ? "✓" : "✕"}</span><span class="db-q">${esc(x.q)}</span></summary>
      <div class="db-body">
        ${!x.reached ? `<p class="muted">You didn't reach this step.</p>`
          : x.ok ? `<p><b>You chose:</b> ${esc(x.rightT || "the right answer")} <span class="db-tag ok">right first time</span></p>`
          : x.firstT ? `<p><b>You first chose:</b> ${esc(x.firstT)}</p>${x.firstWhy ? `<p class="db-why no">${esc(x.firstWhy)}</p>` : ""}`
          : `<p><b>You needed another try.</b></p>`}
        ${!x.ok && x.rightT ? `<p><b>Best answer:</b> ${esc(x.rightT)}</p>` : ""}
        ${x.rightWhy ? `<p class="db-why ok">${esc(x.rightWhy)}</p>` : ""}
        ${x.others && x.others.length ? `<details class="why-others"><summary>Why the other answers are wrong</summary><ul>${x.others.map(o => `<li><b>${esc(o.t)}</b><p>${esc(o.why)}</p></li>`).join("")}</ul></details>` : ""}
      </div></details></li>`;
  const groups = [...new Set(items.map(x => x.group || ""))];
  const block = g => {
    const its = items.filter(x => (x.group || "") === g), r = its.filter(x => x.ok).length;
    return `${g ? `<h3 class="db-g"><span>${esc(g)}</span><span class="db-sc ${r === its.length ? "all" : r ? "" : "none"}">${r}/${its.length} right first time</span></h3>` : ""}<ol class="db-list">${its.map(row).join("")}</ol>`;
  };
  return `<section class="debrief" aria-label="${esc(title)}"><h2>${esc(title)}</h2>
    <p class="body">${!review ? "Everything right first time. Open any question to see why." : `<b>${right} of ${items.length}</b> right first time. ${review === 1 ? "The one to review is" : `The ${review} to review are`} open below: what you chose, the best answer and why.`}${hidden ? ` <span class="db-hid">${hidden === 1 ? "The step you didn't reach stays hidden" : `The ${hidden} steps you didn't reach stay hidden`}, so your next try is a fair test.</span>` : ""}</p>
    ${groups.map(block).join("")}</section>`;
}
/* lesson end: star any teaching card for the cheat sheet, in case they forgot on the way */
function starList(l) {
  const cards = l.cards.map((c, k) => ({ c, k })).filter(x => x.c.type === "idea" || x.c.type === "rules");
  if (!cards.length) return "";
  return `<section class="db-stars" aria-label="Add to my cheat sheet"><h3>Add cards to your cheat sheet</h3>
    <p class="note" style="margin:0 0 8px">Tap the star on any card you want to keep for revision.</p>
    <ul>${cards.map(({ c, k }) => { const key = `${l.id}:${k}`, on = store.starred(key);
      return `<li><button class="db-star ${on ? "on" : ""}" data-starlist="${esc(key)}" aria-pressed="${on}"><span class="ic">${STAR(on)}</span><span>${esc(c.headline)}</span></button></li>`; }).join("")}</ul></section>`;
}
function wireStarList() {
  $$("[data-starlist]").forEach(b => b.onclick = () => {
    const on = store.toggleStar(b.dataset.starlist);
    b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.querySelector(".ic").innerHTML = STAR(on);
    pop(on ? "Saved to your cheat sheet" : "Removed from your cheat sheet"); sound.tap(); if (on) checkBadges();
  });
}
/* the lesson's questions, as debrief rows */
function lessonDebrief(l) {
  return l.cards.map((c, k) => {
    if (!isQ(c)) return null;
    const prior = L.prior?.[k];
    if (c.type === "check") {
      let picks = L.picked[k] || [];
      if (!picks.length && prior?.first) { const j = c.options.findIndex(o => o.t === prior.first); if (j >= 0) picks = [j]; }
      const it = debriefItem(c.q, c.options, picks);
      if (!it.reached && prior) Object.assign(it, { reached: true, ok: !!prior.ok });
      return it;
    }
    const st = L.doS?.[k] || {}, ok = !!L.results[k];
    if (c.options && st.picked && st.picked.length) return debriefItem(c.q, c.options, st.picked);
    if (c.kind === "percuss" && st.mystery) {
      const nm = key => c.notes.find(n => n.k === key)?.t, first = (st.picked || [])[0];
      return { q: c.q, ok, reached: true, firstT: first ? nm(first) : null, firstWhy: "", rightT: nm(st.mystery), rightWhy: c.why[st.mystery],
        others: c.notes.filter(n => n.k !== st.mystery).map(n => ({ t: n.t, why: n.d })) };
    }
    return { q: c.q, ok, reached: !!(L.tries?.[k] || prior), firstT: null, rightT: null, rightWhy: typeof c.why === "string" ? c.why : L.doWhy?.[k] || "", others: [] };
  }).filter(Boolean);
}

function lessonDone() {
  const { l } = L;
  const checks = l.cards.map((c, k) => isQ(c) ? k : -1).filter(k => k >= 0);
  const score = checks.filter(k => L.results[k]).length;
  const total = lessonQXp() + 20;   // questions, plus 20 for finishing the lesson
  const { gain: xp, prev } = store.award("lesson:" + l.id, total);
  const answers = checks.map(k => ({ q: l.cards[k].q, first: l.cards[k].type === "do" ? (L.tries?.[k] ? (L.results[k] ? "Right first try" : "Needed another try") : L.prior?.[k]?.first ?? null) : L.picked[k] ? l.cards[k].options[L.picked[k][0]].t : L.prior?.[k]?.first ?? null, ok: !!L.results[k] }));
  store.finishLesson(l.id, { score, max: checks.length, xp, at: new Date().toISOString() },
    { score, max_score: checks.length, seconds: Math.round((Date.now() - L.start) / 1000), answers });
  const nextL = LESSONS[LESSONS.indexOf(l) + 1];
  if (!L.practice) setTimeout(() => confetti(LESSONS.every(x => store.lesson(x.id)) ? 220 : 110), 250);
  setTimeout(checkBadges, 400);
  show(`
    <div class="bar"><span class="bar-title">Part 1 · ${esc(l.title)}</span></div>
    <p class="eyebrow red">Lesson complete</p>
    <h1>${l.letter ? esc(l.letter) + " · " : ""}${esc(l.title)}</h1>
    <div class="score"><b>${score}/${checks.length}</b><span>right first time</span></div>
    <div class="stat-grid"><div class="stat"><span>XP earned</span><b>+${xp}</b></div><div class="stat"><span>Total XP</span><b>${store.xp}</b></div></div>
    ${L.practice ? `<p class="note">Replays are for practice: XP comes from your first run (you earned ${prev} XP).</p>` : ""}
    ${debrief(lessonDebrief(l), `${l.letter ? l.letter + " · " : ""}${l.title} debrief`)}
    ${starList(l)}
    ${l.refs ? `<details class="why-others refs"><summary>References</summary><ul>${l.refs.map(r => `<li><p>${esc(r)}</p></li>`).join("")}</ul></details>` : ""}
    <div class="spacer"></div>
    ${syncLine()}
    ${L.returnTo ? `<button class="btn" data-ret>Back to the sim day</button>`
      : nextL ? `<button class="btn" data-next>Next: ${esc(nextL.title)}</button><button class="btn ghost" data-home>Back to the course</button>`
      : `<button class="btn red" data-case>${CASE.room ? "Start the sim day" : "Meet the patient"}: ${esc(CASE.title)}</button><button class="btn ghost" data-home>Back to the course</button>`}
    ${guide(null, lessonTrack(l, -1, false) && { ...lessonTrack(l, -1, false), done: l.cards.map(() => true) })}`);
  const ret = L.returnTo;
  $("[data-ret]") && ($("[data-ret]").onclick = () => ret());
  $("[data-next]") && ($("[data-next]").onclick = () => lesson(nextL.id));
  $("[data-home]") && ($("[data-home]").onclick = () => home());
  $("[data-case]") && ($("[data-case]").onclick = () => caseIntro());
  wireStarList();
  wireSync();
}

/* ================= patient case ================= */
let C = null; // { step, hearts, picked:{}, start, lost:false }
let CUR = CASE;   // the patient being seen: the main case, or a practice patient
const caseKey = () => CUR.main ? "case" : "case:" + CUR.id;
const partLabel = () => CUR.main ? "Part 2" : "Practice patient";
function caseIntro(pc) {
  CUR = pc || CASE;
  show(`
    <div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">${partLabel()} · ${esc(CUR.title)}</span>${soundBtn()}</div>
    <p class="eyebrow red" style="display:flex;align-items:center;gap:8px">${CUR.room ? "Part 2 · Your first sim day" : CUR.main ? "Part 2 · The patient" : "Practice patient · optional"} <span class="mode test">${CUR.main ? "Assessment" : "Practice"}</span></p>
    <h1>${esc(CUR.intro.headline)}</h1>
    <p class="body">${esc(CUR.intro.body)}</p>
    <div class="stat-grid"><div class="stat"><span>Decisions</span><b>${CUR.steps.length}</b></div><div class="stat"><span>Hearts</span><b><span class="hearts">${ICON.heart(1).repeat(CUR.hearts)}</span></b></div></div>
    <p class="note">${CUR.main ? "Stuck? Each step has a link back to the guideline. Your score counts the answers you get right first time." : "Extra practice: it doesn't affect your certificate. XP comes from your first run, like everything else."}</p>
    <div class="spacer"></div>
    <button class="btn red" data-go>${CUR.room ? "Start the day" : "Go to the bedside"}</button>
    ${guide("assess", caseTrack(-1, () => false))}`);
  $("[data-back]").onclick = () => home();
  wireSound();
  $("[data-go]").onclick = () => { C = { practice: store.earned(caseKey()), step: 0, hearts: CUR.hearts, picked: {}, order: {}, start: Date.now(), justLost: false }; step(); };
}
function heartsHtml() {
  let h = ""; for (let k = 0; k < CUR.hearts; k++) h += `<span class="${C.justLost && k === C.hearts ? "lost" : ""}">${ICON.heart(k < C.hearts)}</span>`;
  return `<span class="hearts" aria-label="${C.hearts} of ${CUR.hearts} hearts left">${h}</span>`;
}
function liveVitals(v) {
  if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hr = root.querySelector('[data-v="HR"]'), sp = root.querySelector('[data-v="SpO2"]');
  vitalsTimer = setInterval(() => {
    if (hr) hr.textContent = v.HR[0] + Math.round((Math.random() - .5) * 4);
    if (sp) { const x = v.SpO2[0] + (Math.random() < .3 ? (Math.random() < .5 ? -1 : 1) : 0); sp.textContent = Math.min(100, x); }
  }, 1600);
}
function wave(kind, beats) {
  // one tile of a waveform, repeated; drawn in a 240 x 40 box
  let d = "", x = 0;
  const w = 240 / beats;
  for (let i = 0; i < beats; i++) {
    if (kind === "ecg") d += `M${x} 26h${w*0.3}l${w*0.05} -3 ${w*0.05} 3h${w*0.08}l${w*0.03} 4 ${w*0.04} -24 ${w*0.05} 30 ${w*0.03} -10h${w*0.12}q${w*0.06} -8 ${w*0.12} 0h${w*0.08}`;
    else if (kind === "pleth") { const X = f => (x + w * f).toFixed(1); d += `M${x} 32C${X(.08)} 32 ${X(.12)} 6 ${X(.2)} 6C${X(.3)} 6 ${X(.36)} 17 ${X(.42)} 19C${X(.46)} 20 ${X(.48)} 14 ${X(.53)} 15C${X(.63)} 17 ${X(.8)} 32 ${X(1)} 32`; }
    else d += `M${x} 30q${w*0.25} -26 ${w*0.5} 0t${w*0.5} 0`;
    x += w;
  }
  return d;
}
/* the facilitator case: a session monitor instead of a patient monitor */
function meterHtml(m) {
  if (!m) return "";
  const rows = Object.entries(m).map(([k, [v, hot]]) => `<div class="smon-row ${hot ? "hot" : ""}"><span>${esc(k)}</span><div class="smon-bar"><i style="width:${v}%"></i></div><b>${v}</b></div>`).join("");
  const any = Object.values(m).some(x => x[1]);
  return `<div class="smon ${any ? "alarming" : ""}" role="img" aria-label="Session: ${Object.entries(m).map(([k, [v]]) => `${k} ${v} out of 100`).join(", ")}">
    <div class="mon-top"><span>${esc(CUR.monitor)}</span>${any ? `<span class="mon-alarm">*** NEEDS ATTENTION</span>` : `<span class="mon-ok">On track</span>`}</div>${rows}</div>`;
}
function vitalsHtml(v) {
  if (!v) return `<div class="mon off"><div class="mon-top"><span>${esc(CUR.monitor)}</span><span>No leads attached</span></div><div class="mon-flat"><svg viewBox="0 0 240 40" preserveAspectRatio="none"><path d="M0 26h240" stroke="#2e5c3e" stroke-width="1.5" fill="none"/></svg></div></div>`;
  const hr = v.HR[0], rr = v.RR[0], sp = v.SpO2[0];
  const [sys, dia] = String(v.BP[0]).split("/").map(Number);
  const map = Math.round((sys + 2 * dia) / 3);
  const alarms = [v.SpO2[1] && "SpO₂ LOW", v.HR[1] && "HR HIGH", v.BP[1] && "NIBP LOW", v.RR[1] && "RR HIGH"].filter(Boolean);
  const beats = 4, ecgDur = (beats * 60 / hr).toFixed(2), respBeats = 1, respDur = (respBeats * 60 / rr).toFixed(2);
  const trace = (kind, n, dur, color) => `<div class="mon-wave"><svg viewBox="0 0 480 40" preserveAspectRatio="none" style="--dur:${dur}s"><g class="trk"><path d="${wave(kind, n)}" stroke="${color}"/><path d="${wave(kind, n)}" stroke="${color}" transform="translate(240 0)"/></g></svg></div>`;
  const now = new Date(), clock = now.toTimeString().slice(0, 5);
  return `<div class="mon ${alarms.length ? "alarming" : ""}" role="img" aria-label="Monitor: heart rate ${hr}, SpO2 ${sp} percent, blood pressure ${v.BP[0]}, respiratory rate ${rr}">
    <div class="mon-top"><span>${esc(CUR.monitor)}</span>${alarms.length ? `<span class="mon-alarm">*** ${alarms[0]}</span>` : `<span class="mon-ok">Adult</span>`}<span>${clock}</span></div>
    <div class="mon-row"><span class="lbl ecg">II</span>${trace("ecg", beats, ecgDur, "#39ff7a")}<div class="num ecg ${v.HR[1] ? "hot" : ""}"><span>HR <i class="beat" style="--beat:${(60 / hr).toFixed(2)}s">♥</i></span><b data-v="HR">${hr}</b></div></div>
    <div class="mon-row"><span class="lbl spo">Pleth</span>${trace("pleth", beats, ecgDur, "#3fd8ff")}<div class="num spo ${v.SpO2[1] ? "hot" : ""}"><span>SpO₂ %</span><b data-v="SpO2">${sp}</b></div></div>
    <div class="mon-row"><span class="lbl rr">Resp</span>${trace("resp", respBeats, respDur, "#ffe14d")}<div class="num rr ${v.RR[1] ? "hot" : ""}"><span>RR</span><b>${rr}</b></div></div>
    <div class="mon-foot"><div class="num bp ${v.BP[1] ? "hot" : ""}"><span>NIBP mmHg</span><b data-v="BP">${esc(v.BP[0])}</b><small>(${map})</small></div><div class="num gcs"><span>GCS</span><b>${v.GCS[0]}</b></div></div>
  </div>`;
}
function step() {
  const stay = C.stay; C.stay = false;
  const s = CUR.steps[C.step], n = CUR.steps.length;
  const picked = C.picked[C.step] || [];
  const solved = picked.some(k => s.options[k].ok);
  const last = picked.length ? s.options[picked[picked.length - 1]] : null;
  const lessonRef = LESSONS.find(l => l.id === s.lesson);
  show(`
    <div class="bar"><button class="icon-btn" aria-label="Leave the case" data-back>${ICON.back}</button>
      <span class="bar-title">${partLabel()} · ${esc(CUR.title)} · Step ${C.step + 1} of ${n}</span>${heartsHtml()}${soundBtn()}</div>
    <div class="split"><div class="lay-vis">
    ${CUR.room ? simRoom(CUR.steps[C.step]?.room ?? C.step, solved) + meterHtml(s.meters) : (CUR.main ? bedside(C.step + (solved ? 1 : 0), s.vitals ? s.vitals.RR[0] : 0) : wardBed(CUR, C.step + (solved ? 1 : 0), s.vitals ? s.vitals.RR[0] : 0)) + vitalsHtml(s.vitals)}
    </div><div class="lay-txt">
    <p class="body">${esc(s.text)}</p>
    <div style="display:grid;gap:6px"><p class="eyebrow red" style="margin:0">${esc(s.letter)}</p><h1 class="md">${esc(s.q)}</h1></div>
    <div class="mini-track"><i style="width:${(C.step / n) * 100}%"></i></div>
    <div class="opts">${(C.order[C.step] = C.order[C.step] || shuffled(s.options.length)).map(k => {
      const o = s.options[k];
      const cls = picked.includes(k) ? (o.ok ? "right" : "wrong") : solved ? "dim" : "";
      return `<button class="opt ${cls}" data-opt="${k}" ${picked.includes(k) || solved ? "disabled" : ""}>${esc(o.t)}</button>`;
    }).join("")}</div>
    ${last ? `<div class="feedback ${last.ok ? "ok" : "no"}" role="status"><b>${last.ok ? "Good call." : (CUR.worse || `${CUR.pronoun || "He"} gets worse. You lose a heart.`)}</b><p>${esc(last.why)}</p></div>` : ""}
    ${solved ? whyOthers(s.options, picked, picked.length > 1) : ""}
    <div class="spacer"></div>
    ${solved ? `<button class="btn" data-next>${C.step + 1 < n ? "Next" : (CUR.room ? "See how the day went" : `See how ${(CUR.pronoun || "He").toLowerCase()} is doing`)}</button>` : ""}
    ${lessonRef ? `<button class="center-link" data-review>Unsure? Review <u>Lesson · ${esc(lessonRef.short)}</u></button>` : ""}
    </div></div>
    ${guide("assess", caseTrack(C.step, k => k < C.step || (k === C.step && solved)))}`, null, !stay);
  C.justLost = false;
  liveVitals(s.vitals);
  const startMon = () => { if (s.vitals) sound.startMonitor(s.vitals.HR[0], s.vitals.SpO2[0], Object.values(s.vitals).some(x => x[1])); };
  const breathe = () => s.vitals && sound.patient(s.vitals.RR[0], { wheeze: /wheeze/i.test(s.text), gurgle: /gurgl/i.test(s.text) && !solved });
  startMon(); breathe(); wireSound(() => { startMon(); breathe(); });
  $("[data-back]").onclick = () => { if (confirm("Leave the case? Your progress on this attempt will be lost.")) home(); };
  $("[data-review]") && ($("[data-review]").onclick = () => lesson(s.lesson, () => step()));
  $("[data-next]") && ($("[data-next]").onclick = () => { C.step++; C.step < n ? step() : caseEnd(true); });
  $$("[data-opt]").forEach(b => b.onclick = () => {
    const k = +b.dataset.opt;
    (C.picked[C.step] = C.picked[C.step] || []).push(k);
    if (!s.options[k].ok) { C.hearts--; C.justLost = true; navigator.vibrate?.(120); }
    if (C.hearts <= 0 && canRescue()) return rescue(k);
    if (C.hearts <= 0) sound.lose();
    if (C.hearts <= 0) return caseEnd(false);
    C.stay = true; step();
    if (s.options[k].ok) { if (CUR.main) store.saveCaseStep(C.step + 1); pop(C.practice ? "Good call" : `Good call · +${triesXp(SXP, C.picked[C.step].length)} XP`); sound.right(); } else { sound.heartLost(); shake(".opts"); setTimeout(() => wrongPop({ title: "That cost a heart", next: "Choose another option. This explanation stays under the question." }), 650); pop("♥", "heart-break"); root.querySelector(".screen")?.classList.add("flash-red"); }
    $(".feedback")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
}
/* ---------- out of hearts: read the key points, then buy one heart back with XP (once per attempt) ---------- */
const HEART_COST = 50;
const rescueLesson = () => LESSONS.find(l => l.id === CUR.steps[C.step]?.lesson);
const canRescue = () => !C.rescued && (store.xp || 0) >= HEART_COST && !!rescueLesson();
function rescue(k) {
  const s = CUR.steps[C.step], o = s.options[k], l = rescueLesson();
  sound.heartLost();
  show(`<div class="bar"><span class="bar-title">${esc(CUR.title || "The case")}</span></div>
    <p class="eyebrow red">Out of hearts</p>
    <h1 class="md">That was your last heart.</h1>
    <div class="feedback no" role="status"><b>Why that choice was wrong</b><p>${esc(o.why || "")}</p></div>
    <div class="rescue">
      <p class="rescue-h">Buy one heart back</p>
      <p class="body">Read the key points from <b>${l.letter ? esc(l.letter) + " · " : ""}${esc(l.title)}</b>, the lesson this decision draws on. Then you can spend <b>${HEART_COST} XP</b> for one heart and choose again. You have ${store.xp} XP. You can do this once per attempt.</p>
      <button class="btn" data-rread>Read the key points</button>
    </div>
    <button class="btn ghost" data-rend>End the case</button>`);
  $("[data-rread]").onclick = () => rescueRead();
  $("[data-rend]").onclick = () => { sound.lose(); caseEnd(false); };
}
function rescueRead() {
  const l = rescueLesson();
  const pts = l.cards.filter(c => c.type === "idea" || c.type === "rules").map(c => {
    const items = c.type === "idea" ? c.tabs.items.map(it => [it.label + (it.title ? ": " + it.title : ""), it.body]) : c.items.map(it => [it.t, it.d]);
    return `<article class="cs-card"><h2>${esc(c.headline)}</h2>${c.lead ? `<p class="body">${esc(c.lead)}</p>` : ""}<ul>${items.map(([t, d]) => `<li><b>${esc(t)}</b> ${esc(d || "")}</li>`).join("")}</ul></article>`;
  }).join("");
  show(`<div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">Key points</span></div>
    <p class="eyebrow red">${l.letter ? esc(l.letter) + " · " : ""}${esc(l.title)}</p>
    <h1 class="md">Read these, then choose again.</h1>
    <div class="cs-list">${pts}</div>
    <div class="rescue-end" id="rescueEnd">
      <button class="btn" data-rbuy disabled>Read to the end to unlock</button>
      <button class="btn ghost" data-rend>End the case instead</button>
    </div>`);
  /* unlocks once the end has been seen and at least 8 seconds have passed */
  const buy = $("[data-rbuy]"), t0 = Date.now(); let seen = false, tm = null;
  const unlock = () => { if (!buy.isConnected) return; if (!seen) return; const left = 8000 - (Date.now() - t0); if (left > 0) { buy.textContent = `Take a moment to read (${Math.ceil(left / 1000)})`; clearTimeout(tm); tm = setTimeout(unlock, Math.min(1000, left)); return; } buy.disabled = false; buy.textContent = `Spend ${HEART_COST} XP for one heart`; };
  if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { seen = true; unlock(); io.disconnect(); } }); io.observe($("#rescueEnd")); } else { seen = true; unlock(); }
  $("[data-back]").onclick = () => rescue(C.picked[C.step][C.picked[C.step].length - 1]);
  $("[data-rend]").onclick = () => { sound.lose(); caseEnd(false); };
  buy.onclick = () => {
    if (!store.spendXp(HEART_COST)) { pop("Not enough XP"); return caseEnd(false); }
    C.hearts = 1; C.rescued = true; navDir = "fwd"; step();
    pop(`+1 ♥ · −${HEART_COST} XP`); sound.xp();
  };
}
function caseEnd(survived) {
  const n = CUR.steps.length;
  const firstOk = k => { const p = C.picked[k]; return !!(p && CUR.steps[k].options[p[0]].ok); };
  const score = CUR.steps.filter((_, k) => firstOk(k)).length;
  const hearts = Math.max(0, C.hearts);
  const seconds = Math.round((Date.now() - C.start) / 1000);
  const stepXp = CUR.steps.reduce((t, s, k) => { const p = C.picked[k]; if (!p) return t; const at = p.findIndex(o => s.options[o].ok); return t + (at < 0 ? 0 : triesXp(SXP, at + 1)); }, 0);
  const total = stepXp + 20 + (CUR.main ? 0 : PRACTICE_BONUS);   // optional patients carry a bonus
  const { gain: xp, prev } = store.award(caseKey(), total);
  const answers = CUR.steps.map((s, k) => {
    const p = C.picked[k];
    return { step: k + 1, letter: s.letter, q: s.q, first: p ? s.options[p[0]].t : null, ok: firstOk(k), tries: p ? p.length : 0 };
  });
  const rec = { score: survived ? score : 0, max: n, hearts, survived, xp, at: new Date().toISOString() }, att = { score, max_score: n, hearts, seconds, answers, survived };
  CUR.main ? store.finishCase(rec, att) : store.finishPractice(CUR.id, rec, att);
  const mins = Math.floor(seconds / 60), secs = String(seconds % 60).padStart(2, "0");
  show(`
    <div class="bar"><span class="bar-title">${partLabel()} · ${esc(CUR.title)}</span>${heartsHtml()}</div>
    <div class="split"><div class="lay-vis">${survived ? (CUR.room ? simRoom("done", true) + meterHtml(CUR.outro.meters) : (CUR.main ? bedside(8, CUR.outro.vitals.RR[0]) : wardBed(CUR, CUR.steps.length, CUR.outro.vitals.RR[0])) + vitalsHtml(CUR.outro.vitals)) : ""}</div><div class="lay-txt">
    <p class="eyebrow ${survived ? "" : "red"}">${survived ? (CUR.room ? "Session complete" : "Case complete") : "Out of hearts"}</p>
    <h1 class="md">${survived ? esc(CUR.outro.good) : esc(CUR.fail)}</h1>
    ${C.rescued ? `<p class="note">You bought one heart back for ${HEART_COST} XP during this attempt.</p>` : ""}
    <div class="score"><b>${score}/${n}</b><span>right first time</span></div>
    <div class="stat-grid">
      <div class="stat"><span>Hearts left</span><b>${hearts}/${CUR.hearts}</b></div>
      <div class="stat"><span>Time</span><b>${mins}:${secs}</b></div>
      <div class="stat"><span>XP earned</span><b>+${xp}</b></div>
      <div class="stat"><span>Total XP</span><b>${store.xp}</b></div>
    </div>
    ${C.practice ? `<p class="note">Replays are for practice: XP comes from your first run (you earned ${prev} XP).</p>` : `<p class="note">Right first time +10 · right after a retry +5 · +20 for finishing${CUR.main ? "" : ` · +${PRACTICE_BONUS} bonus for an optional patient`}.</p>`}
    ${debrief(CUR.steps.map((st, k) => debriefItem(st.q, st.options, C.picked[k] || [], CUR.room ? (st.letter || "").split(" · ")[0] : (st.letter || ""))), CUR.room ? "Debrief, decision by decision" : "Debrief, system by system")}
    ${syncLine()}
    ${CUR.main && partOneDone() && PRACTICE.length ? `<div class="more-pts after-case"><p class="eyebrow" style="margin:0">Before your certificate · optional</p>
      <p class="body" style="margin:4px 0 8px">Two more patients, each worth <b>+${PRACTICE_BONUS} bonus XP</b>. They don't change your certificate.</p>
      <div class="pt-row">${PRACTICE.map(pc => { const b = store.practiceBest(pc.id); return `<button class="pt-card" data-pcase="${pc.id}"><b>${esc(pc.title)}</b><small>${esc(pc.teaser)}</small><span class="pt-st">${b ? (b.survived ? "✓ Done · go again" : "Tried · go again") : `+${PRACTICE_BONUS} bonus XP · ${pc.steps.length} decisions`}</span></button>`; }).join("")}</div></div>` : ""}
    ${courseComplete() ? `<button class="btn red" data-cert>${store.cert ? "Open my certificate" : "Get my certificate"}</button>` : ""}
    <button class="btn ${courseComplete() ? "ghost" : "red"}" data-again>Try ${CUR.room ? "the sim day" : CUR.main ? "the case" : "this patient"} again</button>
    <button class="btn ghost" data-home>Back to the course</button></div></div>
    ${guide("assess", caseTrack(-1, k => !!(C.picked[k] && C.picked[k].some(j => CUR.steps[k].options[j].ok))))}`);
  setTimeout(checkBadges, 400);
  if (survived) { confetti(200); sound.win(); if (CUR.outro.vitals) setTimeout(() => sound.startMonitor(CUR.outro.vitals.HR[0], CUR.outro.vitals.SpO2[0], false), 900); }
  $("[data-again]").onclick = () => caseIntro(CUR);
  $$("[data-pcase]").forEach(b => b.onclick = () => caseIntro(PRACTICE.find(pc => pc.id === b.dataset.pcase)));
  $("[data-cert]") && ($("[data-cert]").onclick = () => openCertificate());
  $("[data-home]").onclick = () => home();
  wireSync();
}

/* ================= routing ================= */
const NOT_LISTED = COURSE.notListed;
let accessOk = null;
async function hasAccess() {
  if (accessOk !== null) return accessOk;
  try { const { data, error } = await sb.rpc("cs0_has_access"); accessOk = error ? true : data !== false; } catch (_) { accessOk = true; }
  return accessOk;
}
function notListed() {
  show(`<div class="bar"><span class="brand"><b>SIMple Academy</b> · ${esc(COURSE.event)}</span></div>
    <p class="eyebrow red" style="margin:0">Approved learners only</p>
    <h1 class="md">This email isn't on the CS ZERO learner list.</h1>
    <p class="body">You're signed in as <b>${esc(auth.user?.email)}</b>. CS ZERO is open to learners your faculty has approved. If they approved a different email, sign out and use that one. Otherwise, ask them to add you.</p>
    <div class="spacer"></div>
    <button class="btn" data-out>Sign out and use another email</button>`);
  $("[data-out]").onclick = async () => { await auth.signOut(); accessOk = null; pendingEmail = ""; signIn(); };
}
async function route() {
  if (!auth.user) { accessOk = null; return signIn(); }
  if (!(await hasAccess())) return notListed();
  if (!auth.profile || !auth.profile.institution || !auth.profile.institution_state || !auth.profile.consent_at) return profileScreen();
  home();
}
store.on(() => {
  // refresh the save-status line in place, without re-rendering the screen
  const el = root.querySelector(".sync");
  if (el) { const t = document.createElement("div"); t.innerHTML = syncLine(); el.replaceWith(t.firstElementChild); wireSync(); }
});
(async () => {
  root.innerHTML = `<div class="screen"><p class="body" style="margin:auto">Loading…</p></div>`;
  try { await auth.restore(); } catch (_) {}
  route();
})();
