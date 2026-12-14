import { COURSE, ART, LESSONS, CASE } from "./content.js";
import { auth, store } from "./store.js";
import { SCENES, bedside } from "./scenes.js";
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
const soundBtn = () => `<button class="icon-btn snd" data-sound aria-pressed="${sound.on}" aria-label="${sound.on ? "Mute sounds" : "Turn sounds on"}">${SPK(sound.on)}</button>`;
function wireSound(restart) {
  const b = root.querySelector("[data-sound]"); if (!b) return;
  b.onclick = () => { const on = sound.toggle(); b.outerHTML = soundBtn(); wireSound(restart); if (on && restart) restart(); };
}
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
const kindOf = c => c.type === "check" ? "practice" : "teach";
function lessonTrack(l, i, curDone) {
  return { kinds: l.cards.map(kindOf), i, done: l.cards.map((_, k) => k < i || (k === i && curDone)) };
}
function caseTrack(i, doneFn) {
  return { kinds: CASE.steps.map(() => "assess"), i, done: CASE.steps.map((_, k) => doneFn(k)) };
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
let vitalsTimer = null, counterRaf = 0;
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function show(html, focusSel, slide = true) {
  clearInterval(vitalsTimer); vitalsTimer = null; sound.stopMonitor();
  if (!html.includes('class="scene"')) sound.stopScene();
  let g = "";
  const m = html.indexOf('<nav class="guide');
  if (m >= 0) { g = html.slice(m, html.indexOf("</nav>", m) + 6); html = html.slice(0, m) + html.slice(m + g.length); }
  root.innerHTML = `<div class="screen ${slide ? "slide" : ""} ${g ? "has-guide" : ""}">${html}</div>${g}`;
  if (slide) window.scrollTo(0, 0);
  runCounters();
  const f = focusSel && $(focusSel);
  if (f) f.focus({ preventScroll: true });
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
    if (glu) { const p = Math.min(1, (t % 4) / 2.6); const v = 6.2 - 3 * p; glu.textContent = v.toFixed(1); glu.setAttribute("fill", v < 4 ? "#ff5a46" : "#7ee0a8"); }
    if (temp) { const p = Math.min(1, (t % 4) / 2.4); temp.textContent = (36.8 + 1.8 * p).toFixed(1) + "°C"; }
    if (gup) { const p = Math.min(1, (t % 5) / 3.4); const v = 2.6 + 3.6 * p; gup.textContent = v.toFixed(1); gup.setAttribute("fill", v < 4 ? "#ff5a46" : "#7ee0a8"); }
    counterRaf = requestAnimationFrame(tick);
  };
  if (calm()) { if (crt) crt.textContent = "4.0 s"; if (glu) glu.textContent = "3.2"; if (temp) temp.textContent = "38.6°C"; if (gup) gup.textContent = "6.2"; return; }
  counterRaf = requestAnimationFrame(tick);
}
/* swipe left to continue, like a feed */
let touchX = null, touchY = null;
root.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; }, { passive: true });
root.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY; touchX = null;
  if (dx < -70 && Math.abs(dy) < 50) { const n = root.querySelector("[data-reveal]") || root.querySelector("[data-next]:not([disabled])"); if (n) n.click(); }
}, { passive: true });
function pop(text, cls = "xp-pop") {
  if (calm()) return;
  const el = document.createElement("div"); el.className = cls; el.textContent = text; document.body.appendChild(el);
  setTimeout(() => el.remove(), 1200);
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
      <p class="eyebrow red" style="margin:0">${esc(COURSE.kicker)} at OSMECON 2026</p>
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
    <p class="footer-note">Pre-course work for SimWar 2026 at OSMECON 2026 · SIMple Academy</p>`, "#email");
  $("#f").onsubmit = async e => {
    e.preventDefault();
    const email = $("#email").value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $("#err").textContent = "Please enter a valid email address."; return; }
    const btn = $("#f .btn"); btn.disabled = true; btn.textContent = "Sending…";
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
  show(`
    <div class="bar"><span class="bar-title">Your details</span></div>
    <h1 class="md">Tell us who you are</h1>
    <p class="body">The SimWar faculty see these with your results.</p>
    <form id="f" novalidate style="display:grid;gap:14px">
      <div class="field"><label for="name">Full name</label><input id="name" autocomplete="name" required value="${esc(p.name)}"></div>
      <div class="field"><label for="roll">Roll or registration number</label><input id="roll" required value="${esc(p.roll_no)}"></div>
      <div class="field"><label for="cls">Team or class code</label><input id="cls" required autocapitalize="characters" value="${esc(p.class_code)}" placeholder="From your SimWar team or organiser"></div>
      <p class="err" id="err" role="alert">${esc(err)}</p>
      <button class="btn" type="submit">Save and start</button>
    </form>
    <p class="note">Signed in as ${esc(auth.user?.email)}.</p>`, "#name");
  $("#f").onsubmit = async e => {
    e.preventDefault();
    const name = $("#name").value.trim(), roll_no = $("#roll").value.trim(), class_code = $("#cls").value.trim();
    if (!name || !roll_no || !class_code) { $("#err").textContent = "Please fill in all three."; return; }
    const btn = $("#f .btn"); btn.disabled = true; btn.textContent = "Saving…";
    try { await auth.saveProfile({ name, roll_no, class_code }); home(); }
    catch (ex) { btn.disabled = false; btn.textContent = "Save and start"; $("#err").textContent = friendly(ex); }
  };
}

/* ================= home ================= */
/* ---------- the course map: a winding path, one illustrated stop per section ---------- */
const STOP_ART = {
  approach: `<path d="M24 7L42 39H6Z"/><path d="M24 19V28M24 33V34"/>`,
  airway: `<path d="M17 41V35H12C10 35 9 33 9 31V27L6 25L10 19C10 11 16 6 24 6C33 6 40 13 40 22C40 28 37 32 34 35V41"/><path d="M29 19C33 24 34 30 34 41" stroke-dasharray="3 3"/>`,
  breathing: `<path d="M24 5V19M24 19L19 24M24 19L29 24"/><path d="M19 13C13 13 7 22 7 32C7 38 10 42 15 42C19 42 21 39 21 35V16C21 14 20 13 19 13Z"/><path d="M29 13C35 13 41 22 41 32C41 38 38 42 33 42C29 42 27 39 27 35V16C27 14 28 13 29 13Z"/>`,
  circulation: `<path d="M24 40C14 33 6 27 6 18C6 12 10 8 15 8C19 8 22 10 24 13C26 10 29 8 33 8C38 8 42 12 42 18C42 27 34 33 24 40Z"/><path d="M10 23H18L21 17L25 29L28 23H38"/>`,
  disability: `<path d="M19 9C14 9 11 13 11 16C7 17 6 21 7 24C5 26 5 31 9 33C9 37 13 40 17 39C19 41 22 41 24 39V11C23 10 21 9 19 9Z"/><path d="M29 9C34 9 37 13 37 16C41 17 42 21 41 24C43 26 43 31 39 33C39 37 35 40 31 39C29 41 26 41 24 39V11C25 10 27 9 29 9Z"/><path d="M15 20C17 21 18 23 17 26M33 20C31 21 30 23 31 26"/>`,
  exposure: `<circle cx="20" cy="20" r="12"/><path d="M29 29L41 41"/><path d="M15 20H25M20 15V25"/>`,
  case: `<path d="M5 34V18M5 30H43V38M43 30V26C43 23 41 22 38 22H22V30"/><circle cx="14" cy="24" r="4"/><path d="M5 38V40M43 38V40"/>`,
  finish: `<path d="M12 42V6"/><path d="M12 8C18 5 22 11 28 8C32 6 35 7 38 8V24C35 23 32 22 28 24C22 27 18 21 12 24"/>`,
};
function gameMap({ lessonDone, cardsIn, nextIdx, caseNext, caseFilled, best, nCase }) {
  const markRow = (kinds, filled) => kinds.map((k, j) => `<span class="mk ${k} ${j < filled ? "done" : ""}">${SHAPE[k]}</span>`).join("");
  const passed = !!(best && best.survived);
  const stops = LESSONS.map((l, i) => {
    const got = cardsIn(l, i), done = lessonDone[i], next = i === nextIdx;
    return { id: l.id, attr: `data-lesson="${l.id}"`, badge: l.letter || "", title: l.title, sub: done ? "Done" : got ? `${got} of ${l.cards.length} cards` : `${l.cards.length} cards`,
      state: done ? "done" : next ? "next" : "todo", part: !done && got > 0, marks: markRow(l.cards.map(kindOf), got), region: 1 };
  });
  stops.push({ id: "case", attr: "data-case", badge: "", title: CASE.title, sub: best ? `Best ${best.score}/${nCase}` : `${nCase} decisions · 3 ♥`,
    state: passed ? "done" : caseNext ? "next" : "todo", part: !passed && caseFilled > 0, marks: markRow(CASE.steps.map(() => "assess"), caseFilled), region: 2 });
  stops.push({ id: "finish", attr: "", badge: "", title: "SimWar 2026", sub: passed ? "Ready for OSMECON" : "The finish", state: passed ? "done" : "todo", marks: "", region: 3 });
  const n = stops.length, GAP = innerWidth >= 1100 ? 136 : 168, W = 96 + GAP * (n - 1) + 96, H = 330;
  const P = stops.map((_, i) => [96 + i * GAP, i % 2 ? 214 : 112]);
  let d = `M${P[0][0]} ${P[0][1]}`;
  for (let i = 1; i < n; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; d += `C${x0 + GAP * .55} ${y0} ${x1 - GAP * .55} ${y1} ${x1} ${y1}`; }
  const reached = Math.max(0, stops.findIndex(s => s.state !== "done")), upto = reached < 0 ? n - 1 : reached;
  const frac = Math.min(100, (upto / (n - 1)) * 100);
  const reg = (i0, i1, cls, label) => { const x0 = P[i0][0] - 80, x1 = P[i1][0] + 80; return `<rect class="reg ${cls}" x="${x0}" y="18" width="${x1 - x0}" height="${H - 30}" rx="34"/><text class="reg-t ${cls}" x="${x0 + 22}" y="44">${label}</text>`; };
  return `<div class="gmap" tabindex="0" aria-label="Course map. Scroll sideways to see every stop.">
    <div class="gworld" style="width:${W}px;height:${H}px">
      <svg class="groad" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
        ${reg(0, LESSONS.length - 1, "p1", "PART 1 · GUIDELINES  ·  ● Teach  ◆ Practice")}
        ${reg(LESSONS.length, LESSONS.length, "p2", "PART 2 · PATIENT")}
        ${reg(n - 1, n - 1, "p3", "SIMWAR")}
        <g class="hills">${P.map(([x, y], i) => `<path d="M${x - 70} ${y + (i % 2 ? -54 : 70)}q18-14 36 0t36 0" /><circle cx="${x + (i % 2 ? 58 : -60)}" cy="${y + (i % 2 ? 46 : -44)}" r="3"/>`).join("")}</g>
        <path class="road-bed" d="${d}"/>
        <path class="road-dash" d="${d}"/>
        <path class="road-done" d="${d}" pathLength="100" style="stroke-dasharray:${frac} 100"/>
        <circle class="walker" r="5"><animateMotion dur="2.6s" repeatCount="indefinite" keyPoints="0;${(frac / 100).toFixed(3)}" keyTimes="0;1" calcMode="linear" path="${d}"/></circle>
      </svg>
      ${stops.map((st, i) => {
        const [x, y] = P[i], tag = st.attr ? "button" : "div";
        return `<${tag} class="gstop ${st.state} ${st.part ? "part" : ""} s-${st.id}" style="left:${x}px;top:${y}px" ${st.attr} aria-label="${esc(st.title)}: ${esc(st.sub)}">
          ${st.state === "next" ? `<span class="pin">${st.part ? "Continue" : "You are here"}</span>` : ""}
          <span class="medal"><svg viewBox="0 0 48 48" aria-hidden="true">${STOP_ART[st.id]}</svg>${st.badge ? `<i class="lt">${esc(st.badge)}</i>` : ""}${st.state === "done" ? `<i class="tick">✓</i>` : ""}</span>
          <span class="gl"><b>${esc(st.title)}</b><small>${esc(st.sub)}</small>${st.marks ? `<span class="st-marks">${st.marks}</span>` : ""}</span>
        </${tag}>`;
      }).join("")}
    </div>
  </div>
  <p class="gmap-hint">Swipe the map sideways · tap a stop to open it</p>`;
}
function home() {
  const p = auth.profile;
  const best = store.caseBest;
  const nCase = CASE.steps.length;
  const lessonDone = LESSONS.map(l => !!store.lesson(l.id));
  const caseFilled = Math.max(store.caseSteps, best ? (best.survived ? nCase : best.score) : 0);
  const cardsIn = (l, i) => lessonDone[i] ? l.cards.length : Math.min(l.cards.length, store.cards(l.id)?.n || 0);
  const nextIdx = lessonDone.indexOf(false);                 // first lesson not done, or -1
  const caseNext = nextIdx < 0 && !(best && best.survived);
  const cardsAll = LESSONS.reduce((n, l) => n + l.cards.length, 0) + nCase;
  const cardsDone = LESSONS.reduce((n, l, i) => n + cardsIn(l, i), 0) + caseFilled;
  const stopsDone = lessonDone.filter(Boolean).length + (best && best.survived ? 1 : 0);
  const stops = LESSONS.length + 1;
  const markRow = (kinds, filled) => kinds.map((k, j) => `<span class="mk ${k} ${j < filled ? "done" : ""}">${SHAPE[k]}</span>`).join("");
  const count = (l, k) => l.cards.filter(c => kindOf(c) === k).length;

  const stop = (l, i) => {
    const r = store.lesson(l.id), done = lessonDone[i], next = i === nextIdx, got = cardsIn(l, i), part = !done && got > 0;
    const checks = l.cards.filter(c => c.type === "check").length;
    const what = `${count(l, "teach")} teach · ${count(l, "practice")} practice`;
    return `<li class="stop ${done ? "done" : next ? "next" : "todo"} ${part ? "part" : ""}"><button data-lesson="${l.id}">
      <span class="node" aria-hidden="true">${done ? "✓" : esc(badgeFor(l))}</span>
      <span class="st"><b>${l.letter ? esc(l.letter) + " · " : ""}${esc(l.title)}</b>
        <span class="st-sub">${done ? `Done · ${r.score}/${checks} right first try` : part ? `In progress · ${got} of ${l.cards.length} cards` : what}</span>
        <span class="st-marks" aria-label="${got} of ${l.cards.length} cards done">${markRow(l.cards.map(kindOf), got)}</span></span>
      ${next ? `<span class="here">${part ? "Continue" : "Next up"}</span>` : `<span class="go">${ICON.go}</span>`}</button></li>`;
  };
  const caseStop = `<li class="stop case ${best && best.survived ? "done" : caseNext ? "next" : "todo"}"><button data-case>
      <span class="node" aria-hidden="true">${best && best.survived ? "✓" : "✱"}</span>
      <span class="st"><b>${esc(CASE.title)}</b>
        <span class="st-sub">${best ? `Best ${best.score}/${nCase} right first try · ${best.hearts} ♥ left` : `${nCase} decisions · 3 hearts${nextIdx >= 0 ? " · best after Part 1" : ""}`}</span>
        <span class="st-marks" aria-label="${caseFilled} of ${nCase} steps done">${markRow(CASE.steps.map(() => "assess"), caseFilled)}</span></span>
      ${caseNext ? `<span class="here red">${caseFilled ? "Continue" : "Next up"}</span>` : `<span class="go">${ICON.go}</span>`}</button></li>`;

  show(`
    <div class="bar"><span class="brand"><b>SIMple Academy</b> · ${esc(COURSE.event)}</span><span class="spacer"></span><span class="xp">${store.xp} XP</span></div>
    <div class="home-head">
      <p class="who">Hi ${esc(p?.name?.split(" ")[0] || "there")} · <span class="pill">${esc(p?.class_code || "")}</span></p>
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
    <div class="spacer"></div>
    ${syncLine()}
    <button class="center-link" data-out>Not ${esc(p?.name || "you")}? <u>Sign out</u></button>
    <p class="footer-note credits">Sounds: real recordings from SPRSound (SJTU, CC BY 4.0) and ESC-50 / Freesound (CC0). <a href="audio/CREDITS.md" target="_blank" rel="noopener">Credits</a></p>
    ${guide(null)}`);
  $$("[data-lesson]").forEach(b => b.onclick = () => lesson(b.dataset.lesson));
  $("[data-case]").onclick = () => caseIntro();
  const gm = $(".gmap"), here = $(".gstop.next") || $(".gstop.done:last-of-type");
  if (gm && here) gm.scrollLeft = Math.max(0, here.offsetLeft - gm.clientWidth / 2);
  $("[data-out]").onclick = async () => { await auth.signOut(); pendingEmail = ""; signIn(); };
  wireSync();
}

/* ================= lesson player ================= */
let L = null; // { l, i, results:{}, seenTabs:Set, xp, start, returnTo }
function lesson(id, returnTo = null) {
  const l = LESSONS.find(x => x.id === id);
  // pick up where the student left off (card by card), unless the lesson is already finished
  const saved = store.cards(id);
  const start = !returnTo && !store.lesson(id) && saved && saved.n > 0 && saved.n < l.cards.length ? saved.n : 0;
  const prior = start ? saved.r || {} : {};
  L = { l, i: start, results: Object.fromEntries(Object.entries(prior).map(([k, v]) => [k, !!v.ok])), prior,
        seen: new Set([0]), tab: 0, start: Date.now(), returnTo, picked: {}, order: {} };
  card();
  if (start) pop(`Welcome back · card ${start + 1} of ${l.cards.length}`, "xp-pop resume");
}
function card() {
  const { l, i } = L, c = l.cards[i];
  const pct = (i / l.cards.length) * 100;
  const checksBefore = l.cards.slice(0, i).filter(x => x.type === "check").length;
  const xp = Object.values(L.results).filter(Boolean).length * 10;
  const head = `<div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button>
      <div class="track" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="Lesson progress"><i style="width:${pct}%"></i></div>
      <span class="xp">+${xp} XP</span>${soundBtn()}</div>
    <p class="eyebrow ${l.letter ? "red" : ""}">Part 1 · ${l.letter ? esc(l.letter) + " · " : ""}${esc(l.title)}</p>`;
  let body = "";
  if (c.type === "idea") {
    L.tab = L.tab || 0; L.seen = L.seen || new Set([0]);
    const items = c.tabs.items, shown = L.seen.size;
    const scene = SCENES[`${l.id}:${L.tab}`] || ART[c.art] || "";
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
      ${last ? `<div class="feedback ${last.ok ? "ok" : "no"}" role="status"><b>${last.ok ? (picked.length === 1 ? "Correct. +10 XP" : "Correct.") : "Not quite. Try again."}</b><p>${esc(last.why)}</p></div>` : ""}
      <div class="spacer"></div>
      <button class="btn" data-next ${solved ? "" : "disabled"}>Continue</button>`;
  }
  const curDone = c.type === "check" ? (L.picked[i] || []).some(k => c.options[k].ok) : c.type === "idea" ? L.seen.size >= c.tabs.items.length : (L.rv || 1) >= c.items.length;
  show(head + body + guide(kindOf(c), lessonTrack(l, i, curDone)), null, !L.stay);
  L.fresh = -1;
  L.stay = false;
  $("[data-back]").onclick = () => leaveLesson();
  if (c.type === "idea") { const key = `${l.id}:${L.tab}`; sound.scene(key); wireSound(() => sound.scene(key)); } else { sound.stopScene(); wireSound(); }
  const next = $("[data-next]");
  if (next) next.onclick = () => {
    const rec = c.type === "check" && L.picked[i] ? { [i]: { ok: !!L.results[i], first: c.options[L.picked[i][0]].t } } : {};
    store.saveCard(l.id, i + 1, rec);
    L.i++; L.tab = 0; L.seen = new Set([0]); L.rv = 1; L.rcur = null; L.fresh = -1; L.i >= l.cards.length ? lessonDone() : card(); };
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
    if (c.options[k].ok) { sound.right(); if (L.picked[i].length === 1) { pop("+10 XP"); sound.xp(); } } else { sound.wrong(); shake(".opts"); }
    $(".feedback")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
}
function leaveLesson() {
  if (L.returnTo) return L.returnTo();
  home();
}
function lessonDone() {
  const { l } = L;
  const checks = l.cards.map((c, k) => c.type === "check" ? k : -1).filter(k => k >= 0);
  const score = checks.filter(k => L.results[k]).length;
  const first = !store.lesson(l.id);
  const xp = score * 10 + (first ? 20 : 0);
  const answers = checks.map(k => ({ q: l.cards[k].q, first: L.picked[k] ? l.cards[k].options[L.picked[k][0]].t : L.prior?.[k]?.first ?? null, ok: !!L.results[k] }));
  store.finishLesson(l.id, { score, max: checks.length, xp, at: new Date().toISOString() },
    { score, max_score: checks.length, seconds: Math.round((Date.now() - L.start) / 1000), answers });
  const nextL = LESSONS[LESSONS.indexOf(l) + 1];
  show(`
    <div class="bar"><span class="bar-title">Part 1 · ${esc(l.title)}</span></div>
    <p class="eyebrow red">Lesson complete</p>
    <h1>${l.letter ? esc(l.letter) + " · " : ""}${esc(l.title)}</h1>
    <div class="score"><b>${score}/${checks.length}</b><span>right first time</span></div>
    <div class="stat-grid"><div class="stat"><span>XP earned</span><b>+${xp}</b></div><div class="stat"><span>Total XP</span><b>${store.xp}</b></div></div>
    <div class="spacer"></div>
    ${syncLine()}
    ${L.returnTo ? `<button class="btn" data-ret>Back to Mr Rao</button>`
      : nextL ? `<button class="btn" data-next>Next: ${esc(nextL.title)}</button><button class="btn ghost" data-home>Back to the course</button>`
      : `<button class="btn red" data-case>Meet the patient: ${esc(CASE.title)}</button><button class="btn ghost" data-home>Back to the course</button>`}
    ${guide(null, lessonTrack(l, -1, false) && { ...lessonTrack(l, -1, false), done: l.cards.map(() => true) })}`);
  const ret = L.returnTo;
  $("[data-ret]") && ($("[data-ret]").onclick = () => ret());
  $("[data-next]") && ($("[data-next]").onclick = () => lesson(nextL.id));
  $("[data-home]") && ($("[data-home]").onclick = () => home());
  $("[data-case]") && ($("[data-case]").onclick = () => caseIntro());
  wireSync();
}

/* ================= patient case ================= */
let C = null; // { step, hearts, picked:{}, start, lost:false }
function caseIntro() {
  show(`
    <div class="bar"><button class="icon-btn" aria-label="Back" data-back>${ICON.back}</button><span class="bar-title">Part 2 · ${esc(CASE.title)}</span>${soundBtn()}</div>
    <p class="eyebrow red" style="display:flex;align-items:center;gap:8px">Part 2 · The patient <span class="mode test">Assessment</span></p>
    <h1>${esc(CASE.intro.headline)}</h1>
    <p class="body">${esc(CASE.intro.body)}</p>
    <div class="stat-grid"><div class="stat"><span>Decisions</span><b>${CASE.steps.length}</b></div><div class="stat"><span>Hearts</span><b><span class="hearts">${ICON.heart(1).repeat(CASE.hearts)}</span></b></div></div>
    <p class="note">Stuck? Each step has a link back to the guideline. Your score counts the answers you get right first time.</p>
    <div class="spacer"></div>
    <button class="btn red" data-go>Go to the bedside</button>
    ${guide("assess", caseTrack(-1, () => false))}`);
  $("[data-back]").onclick = () => home();
  wireSound();
  $("[data-go]").onclick = () => { C = { step: 0, hearts: CASE.hearts, picked: {}, order: {}, start: Date.now(), justLost: false }; step(); };
}
function heartsHtml() {
  let h = ""; for (let k = 0; k < CASE.hearts; k++) h += `<span class="${C.justLost && k === C.hearts ? "lost" : ""}">${ICON.heart(k < C.hearts)}</span>`;
  return `<span class="hearts" aria-label="${C.hearts} of ${CASE.hearts} hearts left">${h}</span>`;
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
function vitalsHtml(v) {
  if (!v) return `<div class="mon off"><div class="mon-top"><span>Bed 4 · Mr Rao, 68</span><span>No leads attached</span></div><div class="mon-flat"><svg viewBox="0 0 240 40" preserveAspectRatio="none"><path d="M0 26h240" stroke="#2e5c3e" stroke-width="1.5" fill="none"/></svg></div></div>`;
  const hr = v.HR[0], rr = v.RR[0], sp = v.SpO2[0];
  const [sys, dia] = String(v.BP[0]).split("/").map(Number);
  const map = Math.round((sys + 2 * dia) / 3);
  const alarms = [v.SpO2[1] && "SpO₂ LOW", v.HR[1] && "HR HIGH", v.BP[1] && "NIBP LOW", v.RR[1] && "RR HIGH"].filter(Boolean);
  const beats = 4, ecgDur = (beats * 60 / hr).toFixed(2), respBeats = 1, respDur = (respBeats * 60 / rr).toFixed(2);
  const trace = (kind, n, dur, color) => `<div class="mon-wave"><svg viewBox="0 0 480 40" preserveAspectRatio="none" style="--dur:${dur}s"><g class="trk"><path d="${wave(kind, n)}" stroke="${color}"/><path d="${wave(kind, n)}" stroke="${color}" transform="translate(240 0)"/></g></svg></div>`;
  const now = new Date(), clock = now.toTimeString().slice(0, 5);
  return `<div class="mon ${alarms.length ? "alarming" : ""}" role="img" aria-label="Monitor: heart rate ${hr}, SpO2 ${sp} percent, blood pressure ${v.BP[0]}, respiratory rate ${rr}">
    <div class="mon-top"><span>Bed 4 · Mr Rao, 68</span>${alarms.length ? `<span class="mon-alarm">*** ${alarms[0]}</span>` : `<span class="mon-ok">Adult</span>`}<span>${clock}</span></div>
    <div class="mon-row"><span class="lbl ecg">II</span>${trace("ecg", beats, ecgDur, "#39ff7a")}<div class="num ecg ${v.HR[1] ? "hot" : ""}"><span>HR <i class="beat" style="--beat:${(60 / hr).toFixed(2)}s">♥</i></span><b data-v="HR">${hr}</b></div></div>
    <div class="mon-row"><span class="lbl spo">Pleth</span>${trace("pleth", beats, ecgDur, "#3fd8ff")}<div class="num spo ${v.SpO2[1] ? "hot" : ""}"><span>SpO₂ %</span><b data-v="SpO2">${sp}</b></div></div>
    <div class="mon-row"><span class="lbl rr">Resp</span>${trace("resp", respBeats, respDur, "#ffe14d")}<div class="num rr ${v.RR[1] ? "hot" : ""}"><span>RR</span><b>${rr}</b></div></div>
    <div class="mon-foot"><div class="num bp ${v.BP[1] ? "hot" : ""}"><span>NIBP mmHg</span><b data-v="BP">${esc(v.BP[0])}</b><small>(${map})</small></div><div class="num gcs"><span>GCS</span><b>${v.GCS[0]}</b></div></div>
  </div>`;
}
function step() {
  const stay = C.stay; C.stay = false;
  const s = CASE.steps[C.step], n = CASE.steps.length;
  const picked = C.picked[C.step] || [];
  const solved = picked.some(k => s.options[k].ok);
  const last = picked.length ? s.options[picked[picked.length - 1]] : null;
  const lessonRef = LESSONS.find(l => l.id === s.lesson);
  show(`
    <div class="bar"><button class="icon-btn" aria-label="Leave the case" data-back>${ICON.back}</button>
      <span class="bar-title">Part 2 · ${esc(CASE.title)} · Step ${C.step + 1} of ${n}</span>${heartsHtml()}${soundBtn()}</div>
    <div class="split"><div class="lay-vis">
    ${bedside(C.step + (solved ? 1 : 0), s.vitals ? s.vitals.RR[0] : 0)}
    ${vitalsHtml(s.vitals)}
    </div><div class="lay-txt">
    <p class="body">${esc(s.text)}</p>
    <div style="display:grid;gap:6px"><p class="eyebrow red" style="margin:0">${esc(s.letter)}</p><h1 class="md">${esc(s.q)}</h1></div>
    <div class="mini-track"><i style="width:${(C.step / n) * 100}%"></i></div>
    <div class="opts">${(C.order[C.step] = C.order[C.step] || shuffled(s.options.length)).map(k => {
      const o = s.options[k];
      const cls = picked.includes(k) ? (o.ok ? "right" : "wrong") : solved ? "dim" : "";
      return `<button class="opt ${cls}" data-opt="${k}" ${picked.includes(k) || solved ? "disabled" : ""}>${esc(o.t)}</button>`;
    }).join("")}</div>
    ${last ? `<div class="feedback ${last.ok ? "ok" : "no"}" role="status"><b>${last.ok ? "Good call." : "He gets worse. You lose a heart."}</b><p>${esc(last.why)}</p></div>` : ""}
    <div class="spacer"></div>
    ${solved ? `<button class="btn" data-next>${C.step + 1 < n ? "Next" : "See how he is doing"}</button>` : ""}
    ${lessonRef ? `<button class="center-link" data-review>Unsure? Review <u>Guidelines · ${esc(lessonRef.short)}</u></button>` : ""}
    </div></div>
    ${guide("assess", caseTrack(C.step, k => k < C.step || (k === C.step && solved)))}`, null, !stay);
  C.justLost = false;
  liveVitals(s.vitals);
  const startMon = () => { if (s.vitals) sound.startMonitor(s.vitals.HR[0], s.vitals.SpO2[0], Object.values(s.vitals).some(x => x[1])); };
  const breathe = () => s.vitals && sound.patient(s.vitals.RR[0], { wheeze: /wheeze/i.test(s.text) });
  startMon(); breathe(); wireSound(() => { startMon(); breathe(); });
  $("[data-back]").onclick = () => { if (confirm("Leave the case? Your progress on this attempt will be lost.")) home(); };
  $("[data-review]") && ($("[data-review]").onclick = () => lesson(s.lesson, () => step()));
  $("[data-next]") && ($("[data-next]").onclick = () => { C.step++; C.step < n ? step() : caseEnd(true); });
  $$("[data-opt]").forEach(b => b.onclick = () => {
    const k = +b.dataset.opt;
    (C.picked[C.step] = C.picked[C.step] || []).push(k);
    if (!s.options[k].ok) { C.hearts--; C.justLost = true; navigator.vibrate?.(120); }
    if (C.hearts <= 0) sound.lose();
    if (C.hearts <= 0) return caseEnd(false);
    C.stay = true; step();
    if (s.options[k].ok) { store.saveCaseStep(C.step + 1); pop("Good call"); sound.right(); } else { sound.heartLost(); shake(".opts"); pop("♥", "heart-break"); root.querySelector(".screen")?.classList.add("flash-red"); }
    $(".feedback")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
}
function caseEnd(survived) {
  const n = CASE.steps.length;
  const firstOk = k => { const p = C.picked[k]; return !!(p && CASE.steps[k].options[p[0]].ok); };
  const score = CASE.steps.filter((_, k) => firstOk(k)).length;
  const hearts = Math.max(0, C.hearts);
  const seconds = Math.round((Date.now() - C.start) / 1000);
  const xp = survived ? score * 15 + hearts * 10 : score * 5;
  const answers = CASE.steps.map((s, k) => {
    const p = C.picked[k];
    return { step: k + 1, letter: s.letter, q: s.q, first: p ? s.options[p[0]].t : null, ok: firstOk(k), tries: p ? p.length : 0 };
  });
  store.finishCase({ score: survived ? score : 0, max: n, hearts, survived, xp, at: new Date().toISOString() },
    { score, max_score: n, hearts, seconds, answers, survived });
  const mins = Math.floor(seconds / 60), secs = String(seconds % 60).padStart(2, "0");
  show(`
    <div class="bar"><span class="bar-title">Part 2 · ${esc(CASE.title)}</span>${heartsHtml()}</div>
    <div class="split"><div class="lay-vis">${survived ? bedside(8, CASE.outro.vitals.RR[0]) + vitalsHtml(CASE.outro.vitals) : ""}</div><div class="lay-txt">
    <p class="eyebrow ${survived ? "" : "red"}">${survived ? "Case complete" : "Out of hearts"}</p>
    <h1 class="md">${survived ? esc(CASE.outro.good) : "Mr Rao deteriorated. The outreach team takes over."}</h1>
    <div class="score"><b>${score}/${n}</b><span>right first time</span></div>
    <div class="stat-grid">
      <div class="stat"><span>Hearts left</span><b>${hearts}/${CASE.hearts}</b></div>
      <div class="stat"><span>Time</span><b>${mins}:${secs}</b></div>
      <div class="stat"><span>XP earned</span><b>+${xp}</b></div>
      <div class="stat"><span>Total XP</span><b>${store.xp}</b></div>
    </div>
    <h2>Your decisions</h2>
    <ul class="answers">${answers.map(a => `<li><span class="mk ${a.ok ? "y" : "n"}" aria-label="${a.ok ? "Right first time" : "Not first time"}">${a.ok ? "✓" : "✕"}</span><div>${esc(a.letter)}: ${esc(a.q)}<small>${a.first ? "You chose: " + esc(a.first) : "Not reached"}</small></div></li>`).join("")}</ul>
    ${syncLine()}
    <button class="btn red" data-again>Try the case again</button>
    <button class="btn ghost" data-home>Back to the course</button></div></div>
    ${guide("assess", caseTrack(-1, k => !!(C.picked[k] && C.picked[k].some(j => CASE.steps[k].options[j].ok))))}`);
  if (survived) { sound.win(); setTimeout(() => sound.startMonitor(CASE.outro.vitals.HR[0], CASE.outro.vitals.SpO2[0], false), 900); }
  $("[data-again]").onclick = () => caseIntro();
  $("[data-home]").onclick = () => home();
  wireSync();
}

/* ================= routing ================= */
function route() {
  if (!auth.user) return signIn();
  if (!auth.profile) return profileScreen();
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
