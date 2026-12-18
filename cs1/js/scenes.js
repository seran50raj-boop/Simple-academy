/* CS ONE scenes: small animated line drawings, 320 x 180, same style as the SimWar course. */
const INK = "#16171a", RED = "#d9402e", GREEN = "#1f7a4d", SKIN = "#f6e3d6", BLUE = "#2563c9", AMBER = "#c26a0a", TEAL = "#0e8a7d", PURPLE = "#6a3be4", SOFT = "#f1f2f4";
const svg = (label, body) => `<svg class="scene-svg" viewBox="0 0 320 180" role="img" aria-label="${label}">${body}</svg>`;
const T = (x, y, s, { size = 13, fill = INK, a = "start", w = 400, cls = "" } = {}) =>
  `<text class="${cls}" x="${x}" y="${y}" text-anchor="${a}" font-family="Jost,sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}">${s}</text>`;
const q = (i, body) => `<g class="q" style="--i:${i}">${body}</g>`;
const person = (x, y, c = INK, k = 1, extra = "") => `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="0" cy="-26" r="9" fill="${SKIN}" stroke="${INK}" stroke-width="2"/><path d="M-15 12C-15 -6 -9 -14 0 -14S15 -6 15 12Z" fill="${c}"/>${extra}</g>`;
const chip = (x, y, w, text, { fill = SOFT, color = INK, stroke = "none", size = 12 } = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${fill}" stroke="${stroke}" stroke-width="2"/>${T(x + w / 2, y + 17.5, text, { a: "middle", size, fill: color, w: 500 })}`;
const arrow = (d, c = INK, cls = "") => `<path class="${cls}" d="${d}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#cs-ah)"/>`;
const defs = `<defs><marker id="cs-ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5 0 10z" fill="context-stroke"/></marker></defs>`;
const cap = s => T(160, 172, s, { a: "middle", size: 12.5, fill: "#5c6068" });

export const SCENES = {};

/* ---------- lesson 1: how adults learn ---------- */
const andr = k => {
  if (k === 0) return svg("The learner at the centre, with the course route bending around them", `${defs}
    <circle class="c-pulse" cx="160" cy="82" r="46" fill="#e3f4f1"/>
    ${person(160, 96, TEAL, 1.3)}
    <path class="c-dash" d="M20 150C60 150 84 140 104 118A58 58 0 1 1 216 118C236 140 260 150 300 150" fill="none" stroke="${PURPLE}" stroke-width="2.4" stroke-dasharray="6 6"/>
    ${q(0, chip(18, 20, 76, "Syllabus", { fill: "#fff", stroke: "#d9dbe0", color: "#8a8f99" }))}
    ${q(1, chip(232, 22, 76, "Learner", { fill: TEAL, color: "#fff" }))}
    ${cap("Start with the learner; let the route bend around them")}`);
  if (k === 1) return svg("A learner bringing past cases and habits into the new course", `${defs}
    ${person(110, 112, TEAL, 1.3)}
    ${q(0, `<g class="c-float">${chip(170, 26, 92, "Past cases", { fill: "#fff4dc", color: AMBER })}</g>`)}
    ${q(1, `<g class="c-float" style="animation-delay:-1s">${chip(196, 62, 82, "Habits", { fill: "#efe7ff", color: PURPLE })}</g>`)}
    ${q(2, `<g class="c-float" style="animation-delay:-2s">${chip(176, 98, 112, "Mental models", { fill: "#e4ecf6", color: BLUE })}</g>`)}
    ${arrow("M168 40C140 42 130 56 124 66", AMBER)}${arrow("M194 76C160 76 140 78 130 80", PURPLE)}${arrow("M176 112C150 110 140 100 132 94", BLUE)}
    ${cap("Experience is a resource: build on it, test it")}`);
  if (k === 2) return svg("Two different paths leading to the same fixed standard", `${defs}
    <path d="M30 50C110 50 120 120 250 90" fill="none" stroke="#cfd3da" stroke-width="10" stroke-linecap="round"/>
    <path d="M30 140C120 150 160 60 250 90" fill="none" stroke="#cfd3da" stroke-width="10" stroke-linecap="round"/>
    <circle class="c-walk1" r="7" fill="${TEAL}"><animateMotion dur="5s" repeatCount="indefinite" path="M30 50C110 50 120 120 250 90"/></circle>
    <circle class="c-walk2" r="7" fill="${PURPLE}"><animateMotion dur="6.5s" repeatCount="indefinite" path="M30 140C120 150 160 60 250 90"/></circle>
    <path d="M262 50V120" stroke="${INK}" stroke-width="3"/><path d="M262 52h34l-8 10 8 10h-34z" fill="${GREEN}"/>
    ${T(270, 138, "Standard", { a: "middle", size: 12, w: 500 })}${T(30, 36, "Route A", { size: 11, fill: TEAL })}${T(30, 164, "Route B", { size: 11, fill: PURPLE })}
    ${cap("")}`);
  return svg("An educator coaching a learner", `${defs}
    ${person(110, 118, BLUE, 1.35)}${person(210, 122, TEAL, 1.2)}
    ${q(0, `<g><rect x="128" y="22" width="130" height="40" rx="14" fill="#fff" stroke="#d9dbe0" stroke-width="2"/><path d="M140 62l-6 12 18-12" fill="#fff" stroke="#d9dbe0" stroke-width="2"/>${T(193, 47, "Try it like this…", { a: "middle", size: 13 })}</g>`)}
    ${q(1, `<g class="c-pulse"><circle cx="246" cy="74" r="12" fill="${GREEN}"/><path d="M240 74l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`)}
    ${cap("You still explain, demonstrate, coach and give feedback")}`);
};
const hist = k => {
  const line = `<path d="M30 110H290" stroke="#cfd3da" stroke-width="4" stroke-linecap="round"/>`;
  if (k === 0) return svg("The word: adult plus leading makes andragogy", `
    ${q(0, chip(30, 60, 90, "aner: adult", { fill: "#e3f4f1", color: TEAL, size: 13 }))}
    ${q(1, T(136, 79, "+", { size: 22, a: "middle" }))}
    ${q(1, chip(150, 60, 100, "agogos: leading", { fill: "#efe7ff", color: PURPLE, size: 13 }))}
    ${q(2, `<g>${T(160, 132, "Andragogy", { a: "middle", size: 30, w: 300 })}</g>`)}
    ${cap("Leading adults in learning")}`);
  if (k === 1) return svg("A timeline with 1833 marked: Kapp first uses the word", `${line}
    ${q(0, `<g><circle cx="80" cy="110" r="9" fill="${AMBER}"/>${T(80, 92, "1833", { a: "middle", size: 18, w: 500 })}${T(80, 136, "Kapp", { a: "middle", size: 13 })}</g>`)}
    <circle cx="230" cy="110" r="6" fill="#cfd3da"/>${T(230, 136, "Knowles", { a: "middle", size: 12, fill: "#9aa1ab" })}
    ${cap("Alexander Kapp, a German teacher, used the word first")}`);
  if (k === 2) return svg("A timeline with the 1960s to 1980s marked: Knowles's modern model", `${line}
    <circle cx="80" cy="110" r="6" fill="#cfd3da"/>${T(80, 136, "Kapp", { a: "middle", size: 12, fill: "#9aa1ab" })}
    <rect class="c-grow" x="190" y="102" width="80" height="16" rx="8" fill="${PURPLE}"/>
    ${q(0, `<g>${T(230, 90, "1960s–80s", { a: "middle", size: 16, w: 500 })}${T(230, 140, "Knowles", { a: "middle", size: 14, w: 500 })}</g>`)}
    ${q(1, `<g>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${196 + i * 13.6}" cy="158" r="4" fill="${PURPLE}" opacity=".6"/>`).join("")}</g>`)}
    ${cap("")}`);
  return svg("A lens over a group of learners: assumptions, not rules", `
    ${person(100, 128, TEAL, .9)}${person(150, 132, AMBER, .9)}${person(200, 128, PURPLE, .9)}${person(246, 134, BLUE, .9)}
    <g class="c-sweep"><circle cx="150" cy="96" r="38" fill="rgba(255,255,255,.35)" stroke="${INK}" stroke-width="3"/><path d="M178 122l26 24" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>
    ${q(0, chip(18, 20, 108, "A lens", { fill: "#e3f4f1", color: TEAL }))}${q(1, `<g>${chip(196, 20, 108, "Not a law", { fill: "#fdecea", color: RED })}<path d="M204 33h92" stroke="${RED}" stroke-width="2"/></g>`)}
    ${cap("Adults differ: use the ideas to decide, not to label")}`);
};
const spec = k => {
  const pos = [60, 160, 260, 160][k];
  return svg("A sliding scale from educator-led to learner-led", `
    <rect x="40" y="76" width="240" height="14" rx="7" fill="#e6e8ec"/>
    <rect x="40" y="76" width="240" height="14" rx="7" fill="url(#cs-g)"/>
    <defs><linearGradient id="cs-g"><stop offset="0" stop-color="${BLUE}" stop-opacity=".55"/><stop offset="1" stop-color="${TEAL}" stop-opacity=".55"/></linearGradient></defs>
    ${T(40, 64, "Educator-led", { size: 12, fill: BLUE, w: 500 })}${T(280, 64, "Learner-led", { a: "end", size: 12, fill: TEAL, w: 500 })}
    <g class="${k === 3 ? "c-slide" : ""}" style="${k === 3 ? "" : `transform:translateX(${pos - 160}px)`}"><circle cx="160" cy="83" r="15" fill="#fff" stroke="${INK}" stroke-width="3"/></g>
    ${k === 0 ? q(0, `<g>${chip(30, 112, 120, "Safety rules", { fill: "#e4ecf6", color: BLUE })}${chip(160, 112, 132, "The standard", { fill: "#e4ecf6", color: BLUE })}</g>`) : ""}
    ${k === 1 ? q(0, `<g>${chip(40, 112, 110, "Focus today", { fill: "#efe7ff", color: PURPLE })}${chip(164, 112, 116, "When to repeat", { fill: "#efe7ff", color: PURPLE })}</g>`) : ""}
    ${k === 2 ? q(0, `<g>${chip(30, 112, 120, "Which case first", { fill: "#e3f4f1", color: TEAL })}${chip(160, 112, 132, "What to practise", { fill: "#e3f4f1", color: TEAL })}</g>`) : ""}
    ${k === 3 ? q(0, T(160, 132, "More structure early → more choice as skill grows", { a: "middle", size: 12.5 })) : ""}
    ${cap("")}`);
};

/* ---------- lesson 2: Knowles's six assumptions ---------- */
const KN = [
  ["Need to know", "Why?", RED, `<text x="0" y="9" text-anchor="middle" font-family="Jost,sans-serif" font-size="28" font-weight="500" fill="#fff">?</text>`],
  ["Self-concept", "Choice", PURPLE, `<path d="M-10 6V-6l10 -6 10 6V6" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="2" r="3" fill="#fff"/>`],
  ["Experience", "What I bring", AMBER, `<rect x="-11" y="-8" width="22" height="18" rx="4" fill="none" stroke="#fff" stroke-width="3"/><path d="M-5 -8v-4h10v4" fill="none" stroke="#fff" stroke-width="3"/>`],
  ["Readiness", "Why now?", BLUE, `<circle cx="0" cy="0" r="11" fill="none" stroke="#fff" stroke-width="3"/><path d="M0 -6v7l5 3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`],
  ["Orientation", "Real problems", TEAL, `<path d="M-10 -10h9v5a3 3 0 0 0 6 0v-5h5v9h-5a3 3 0 0 0 0 6h5v5h-20z" fill="#fff"/>`],
  ["Motivation", "Worth it", GREEN, `<path d="M0 -12c6 6 9 10 9 15a9 9 0 0 1-18 0c0-4 2-6 4-8 0 3 2 4 3 4 0-4-1-7 2-11z" fill="#fff"/>`],
];
const kn = k => svg(`Knowles's six assumptions: ${KN[k][0]}`, `
  ${KN.map(([n], i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2, x = 160 + Math.cos(a) * 62, y = 86 + Math.sin(a) * 56, on = i === k;
    return `<g class="${on ? "c-pulse" : ""}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${on ? 21 : 15}" fill="${on ? KN[i][2] : "#e6e8ec"}"/>${on ? "" : T(x, y + 4.5, String(i + 1), { a: "middle", size: 13, fill: "#8a8f99", w: 500 })}${on ? `<g transform="translate(${x} ${y})">${KN[i][3]}</g>` : ""}</g>`; }).join("")}
  <circle cx="160" cy="86" r="24" fill="#fff" stroke="#e6e8ec" stroke-width="2"/>${T(160, 91, "Adult", { a: "middle", size: 12.5, w: 500 })}
  ${T(16, 30, `${k + 1} · ${KN[k][0]}`, { size: 15, w: 500, fill: KN[k][2] })}${T(16, 48, KN[k][1], { size: 12.5, fill: "#5c6068" })}
  ${cap("")}`);

/* ---------- lesson 3: Kolb ---------- */
const KO = [["Experience", RED], ["Reflect", BLUE], ["Concept", PURPLE], ["Experiment", TEAL]];
const kolb = (k, { all = false, entries = false } = {}) => svg("Kolb's learning cycle: experience, reflect, concept, experiment", `${defs}
  <circle cx="160" cy="88" r="56" fill="none" stroke="#e6e8ec" stroke-width="8"/>
  ${k === 4 || all ? `<circle r="7" fill="${INK}"><animateMotion dur="4s" repeatCount="indefinite" path="M160 32A56 56 0 1 1 159.9 32"/></circle>` : ""}
  ${KO.map(([n, c], i) => { const a = (i / 4) * Math.PI * 2 - Math.PI / 2, x = 160 + Math.cos(a) * 56, y = 88 + Math.sin(a) * 56, on = all || i === k || k === 4;
    const tx = x + (i === 1 ? 26 : i === 3 ? -26 : 0), ty = y + (i === 0 ? -24 : i === 2 ? 34 : 5);
    return `<g class="${i === k ? "c-pulse" : ""}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${i === k ? 17 : 12}" fill="${on ? c : "#cfd3da"}"/>${T(x, y + 4.5, String(i + 1), { a: "middle", size: 12, fill: "#fff", w: 500 })}</g>${T(tx, ty, n, { a: i === 1 ? "start" : i === 3 ? "end" : "middle", size: 12.5, w: i === k ? 500 : 400, fill: on ? c : "#9aa1ab" })}`; }).join("")}
  ${entries ? [0, 1, 2, 3].map(i => { const a = (i / 4) * Math.PI * 2 - Math.PI / 2 + .45, x = 160 + Math.cos(a) * 100, y = 88 + Math.sin(a) * 86, x2 = 160 + Math.cos(a) * 66, y2 = 88 + Math.sin(a) * 60; return q(i, arrow(`M${x} ${y}L${x2} ${y2}`, AMBER)); }).join("") : ""}
  ${k === 4 ? T(160, 93, "Again", { a: "middle", size: 14, w: 500 }) : ""}
  ${cap("")}`);
const styles = k => {
  if (k === 0) return kolb(-1, { all: true });
  if (k === 1) return svg("Labels like visual or practical learner, crossed out", `
    ${chip(40, 52, 104, "“Visual”", { fill: "#e4ecf6", color: BLUE, size: 13 })}${chip(176, 52, 104, "“Practical”", { fill: "#fff4dc", color: AMBER, size: 13 })}
    ${person(92, 136, BLUE, .9)}${person(228, 136, AMBER, .9)}
    ${q(1, `<g class="c-draw"><path d="M30 40L290 150M290 40L30 150" stroke="${RED}" stroke-width="5" stroke-linecap="round" opacity=".85"/></g>`)}
    ${cap("Fixed learning styles: not supported by good evidence")}`);
  return kolb(-1, { all: true, entries: true });
};

/* ---------- lesson 4: RCDP ---------- */
const RC = [["Practise", TEAL, `<path d="M-6 -9l15 9-15 9z" fill="#fff"/>`], ["Pause", RED, `<path d="M-6 -9v18M6 -9v18" stroke="#fff" stroke-width="5"/>`],
  ["Coach", PURPLE, `<path d="M-11 -8h22v13h-12l-6 6v-6h-4z" fill="#fff"/>`], ["Rewind", AMBER, `<path d="M2 -9l-12 9 12 9zM12 -9l-12 9 12 9z" fill="#fff"/>`],
  ["Progress", GREEN, `<path d="M0 -11l9 10h-5v10h-8v-10h-5z" fill="#fff"/>`]];
const rcdp = k => svg(`Rapid cycle deliberate practice: ${RC[k][0]}`, `${defs}
  <path d="M60 60H260M260 60C290 60 290 120 260 120H60M60 120C30 120 30 60 60 60" fill="none" stroke="#e6e8ec" stroke-width="6"/>
  <circle r="6" fill="${INK}" opacity=".7"><animateMotion dur="5s" repeatCount="indefinite" path="M60 60H260C290 60 290 120 260 120H60C30 120 30 60 60 60"/></circle>
  ${RC.map(([n, c, ic], i) => { const x = [70, 135, 200, 250, 110][i], y = i < 3 ? 60 : 120, on = i === k;
    const X = i === 3 ? 250 : i === 4 ? 110 : x, Y = y;
    return `<g class="${on ? "c-pulse" : ""}" style="transform-origin:${X}px ${Y}px"><circle cx="${X}" cy="${Y}" r="${on ? 20 : 14}" fill="${on ? c : "#cfd3da"}"/>${on ? `<g transform="translate(${X} ${Y})">${ic}</g>` : ""}</g>${T(X, Y + (i < 3 ? -26 : 36), n, { a: "middle", size: 12.5, w: on ? 500 : 400, fill: on ? c : "#9aa1ab" })}`; }).join("")}
  ${k === 2 ? q(0, `<g><rect x="168" y="138" width="142" height="26" rx="13" fill="#efe7ff"/>${T(239, 155, "“Name the leader first”", { a: "middle", size: 11.5, fill: PURPLE })}</g>`) : ""}
  ${cap("")}`);
const rsafe = k => {
  if (k === 0) return svg("A prebrief: we will pause often, it is coaching, not marking", `
    ${person(80, 120, PURPLE, 1.2)}${person(190, 128, TEAL, .9)}${person(232, 128, AMBER, .9)}${person(274, 128, BLUE, .9)}
    ${q(0, `<g><rect x="108" y="18" width="190" height="56" rx="14" fill="#fff" stroke="#d9dbe0" stroke-width="2"/>${T(203, 42, "We'll pause often.", { a: "middle", size: 13, w: 500 })}${T(203, 61, "Everyone gets paused: it's coaching.", { a: "middle", size: 11.5, fill: "#5c6068" })}<path d="M120 74l-10 14 22-14" fill="#fff" stroke="#d9dbe0" stroke-width="2"/></g>`)}
    ${cap("Set the rules of pausing before you start")}`);
  if (k === 1) return svg("A target with one arrow in the centre: one behaviour at a time", `
    ${[48, 34, 20, 8].map((r, i) => `<circle cx="160" cy="86" r="${r}" fill="${i % 2 ? "#fff" : "#fdecea"}" stroke="${RED}" stroke-width="2"/>`).join("")}
    <g class="c-hit"><path d="M250 30L166 82" stroke="${INK}" stroke-width="3"/><path d="M250 30l-10 2 4 7z" fill="${INK}"/></g>
    ${cap("One observable behaviour per cycle")}`);
  if (k === 2) return svg("Three successful attempts in a row, then step up", `${defs}
    ${[0, 1, 2].map(i => q(i, `<g><circle cx="${70 + i * 56}" cy="96" r="18" fill="${GREEN}"/><path d="M${62 + i * 56} 96l6 6 11-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`)).join("")}
    ${q(3, `<g>${arrow("M228 110L270 60", GREEN)}${T(272, 52, "Next", { a: "middle", size: 12, w: 500, fill: GREEN })}</g>`)}
    ${cap("Progress when it's reliable, not after one success")}`);
  return svg("A balance: rapid cycle practice on one side, a full run and debrief on the other", `
    <path d="M160 40V140M110 150h100" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <g class="c-tilt" style="transform-origin:160px 52px"><path d="M70 52H250" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M70 52l-22 40h44zM250 52l-22 40h44z" fill="none" stroke="#9aa1ab" stroke-width="1.6"/>
      ${chip(32, 92, 76, "RCDP", { fill: "#fdecea", color: RED })}${chip(198, 92, 104, "Run + debrief", { fill: "#e4ecf6", color: BLUE })}</g>
    ${cap("Choose the method that fits the learning goal")}`);
};

/* register lesson scenes */
[0, 1, 2, 3].forEach(k => { SCENES[`andr:${k}`] = andr(k); SCENES[`hist:${k}`] = hist(k); SCENES[`spec:${k}`] = spec(k); SCENES[`rsafe:${k}`] = rsafe(k); });
[0, 1, 2, 3, 4, 5].forEach(k => { SCENES[`kn:${k}`] = kn(k); SCENES[`knowles:r${k}`] = kn(k); });
[0, 1, 2, 3, 4].forEach(k => { SCENES[`kolb:${k}`] = kolb(k); SCENES[`rcdp:${k}`] = rcdp(k); });
[0, 1, 2].forEach(k => { SCENES[`styles:${k}`] = styles(k); });
SCENES["andragogy:r0"] = andr(0); SCENES["andragogy:r1"] = andr(1); SCENES["andragogy:r2"] = andr(2);
SCENES["rcdp:r0"] = rsafe(0); SCENES["rcdp:r1"] = rsafe(1); SCENES["rcdp:r2"] = rcdp(1); SCENES["rcdp:r3"] = rsafe(2);

/* ---------- the facilitator case: a sim lab, seen from the side ---------- */
export function simRoom(step, solved) {
  const done = step >= 8;
  const C = [TEAL, AMBER, BLUE, GREEN, "#c2367a", "#7a5a38"];
  const room = `<rect x="0" y="0" width="320" height="180" fill="#f6f7f9"/><rect x="0" y="134" width="320" height="46" fill="#eceef2"/>`;
  const bed = (alarm) => `<g><rect x="196" y="96" width="104" height="14" rx="5" fill="#cfd5de"/><path d="M204 110v24M292 110v24" stroke="#9aa1ab" stroke-width="3"/>
    <rect x="206" y="84" width="82" height="14" rx="7" fill="#7fb3e0"/><circle cx="212" cy="86" r="9" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
    <rect x="252" y="30" width="52" height="38" rx="6" fill="#0f1720" stroke="${alarm ? RED : "#3a4452"}" stroke-width="2" class="${alarm ? "c-blink" : ""}"/>
    <path d="M256 54h10l3-8 4 14 3-6h22" fill="none" stroke="${alarm ? "#ff6b5a" : "#39ff7a"}" stroke-width="1.6"/><path d="M278 68v16" stroke="#9aa1ab" stroke-width="2"/></g>`;
  const you = (x, y, extra = "") => `<g>${person(x, y, PURPLE, 1.05)}<rect x="${x + 8}" y="${y - 12}" width="12" height="16" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.4"/>${T(x, y + 26, "You", { a: "middle", size: 10.5, w: 500, fill: PURPLE })}${extra}</g>`;
  const row = (xs, y, k = .82) => xs.map((x, i) => person(x, y, C[i % 6], k)).join("");
  const bubble = (x0, y, s, c = INK) => { const w = s.length * 6.4 + 18, x = Math.max(8, Math.min(x0, 312 - w)); return `<g class="q" style="--i:0"><rect x="${x}" y="${y}" width="${s.length * 6.4 + 18}" height="24" rx="12" fill="#fff" stroke="#d9dbe0" stroke-width="1.6"/>${T(x + 9, y + 16, s, { size: 11.5, fill: c })}</g>`; };
  const chairs = (xs, y) => xs.map(x => `<rect x="${x - 12}" y="${y + 10}" width="24" height="6" rx="3" fill="#cfd5de"/>`).join("");
  let body;
  if (step === 0) body = `${chairs([40, 74, 108, 142, 176, 210], 128)}${row([40, 74, 108, 142, 176, 210], 130)}
    <g class="c-blink"><rect x="62" y="96" width="10" height="16" rx="2" fill="#3a4452"/><rect x="164" y="96" width="10" height="16" rx="2" fill="#3a4452"/></g>
    ${you(276, 128)}${solved ? bubble(150, 30, "Why this matters…", TEAL) : bubble(70, 40, "Is this assessed?")}`;
  else if (step === 1) body = `${[0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI * (1.08 + i * 0.168), x = 160 + Math.cos(a) * 118, y = 122 + Math.sin(a) * 30; return person(x, y, C[i], .8); }).join("")}
    ${you(160, 136)}${solved ? bubble(178, 26, "Mistakes are expected here", GREEN) : bubble(190, 30, "(nervous)", "#8a8f99")}`;
  else if (step === 2) body = `${bed(false)}${row([74, 110, 146], 136)}${person(180, 136, C[3], .82, `<path d="M0 -8l2.4 4.9 5.4.8-3.9 3.8.9 5.4L0 4.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" fill="#fff"/>`)}
    ${person(56, 84, C[4], .7)}${T(56, 52, "observer", { a: "middle", size: 9.5, fill: "#8a8f99" })}${you(24, 140)}${solved ? bubble(110, 30, "Your choice of role", PURPLE) : ""}`;
  else if (step === 3 || step === 5) body = `${bed(!solved || step === 3)}${row([150, 178], 140)}${person(214, 140, C[2], .82)}${person(246, 140, C[3], .82)}${person(124, 140, C[4], .82)}
    ${you(36, 140)}${step === 3 ? (solved ? bubble(14, 54, "Let it run, take notes", PURPLE) : bubble(120, 26, "Two voices at once!", RED)) : (solved ? bubble(110, 26, "“I'll give it now.” “Given.”", GREEN) : "")}`;
  else if (step === 4) body = `${chairs([60, 104, 148, 192, 236, 280], 126)}${row([60, 104, 192, 236, 280], 128)}${person(148, 134, C[2], .82)}
    ${you(20, 128)}${solved ? bubble(70, 30, "What did you notice?", BLUE) : bubble(120, 40, "(deflated)", "#8a8f99")}`;
  else if (step === 6) body = `${bed(false)}${row([150, 178, 214, 246], 140)}${you(36, 140)}
    <g class="c-pulse" style="transform-origin:100px 56px"><circle cx="100" cy="56" r="22" fill="${RED}"/><path d="M93 46v20M107 46v20" stroke="#fff" stroke-width="5"/></g>
    ${solved ? bubble(130, 22, "Name the leader first. Rewind.", PURPLE) : ""}`;
  else if (step === 7) body = `${bed(false)}${row([178, 214, 246], 140)}${person(150, 144, C[0], .82)}${you(36, 140)}
    ${solved ? bubble(90, 24, "Much better: one thing to fix", GREEN) : bubble(110, 30, "I keep getting it wrong…", "#8a8f99")}`;
  else body = `${bed(false)}${row([60, 96, 132, 168], 140)}${you(24, 140)}
    <g class="c-pulse" style="transform-origin:220px 40px"><circle cx="220" cy="40" r="18" fill="${GREEN}"/><path d="M212 40l6 6 11-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return `<div class="simroom">${svg("The sim lab: you are facilitating a session for six interns", room + body)}</div>`;
}

/* SimWar's patient drawings aren't used in CS ONE. */
export const bedside = () => "";
export const wardBed = () => "";
