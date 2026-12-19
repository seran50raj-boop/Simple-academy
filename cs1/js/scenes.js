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


/* ---------- rebuilt course: new scenes ---------- */
const bub = (x, y, w, s, { c = INK, fill = "#fff", stroke = "#d9dbe0", tail = "l", size = 12 } = {}) => `<g><rect x="${x}" y="${y}" width="${w}" height="30" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>${tail === "l" ? `<path d="M${x + 16} ${y + 30}l-6 10 16-10" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>` : tail === "r" ? `<path d="M${x + w - 16} ${y + 30}l6 10-16-10" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>` : ""}${T(x + w / 2, y + 19.5, s, { a: "middle", size, fill: c })}</g>`;
const crit = k => {
  if (k === 0) return hist(3);
  if (k === 1) return svg("A staircase from teacher-directed to self-directed, a learner climbing it", `${defs}
    ${[0, 1, 2, 3].map(i => `<rect x="${40 + i * 62}" y="${124 - i * 24}" width="62" height="${24 + i * 24}" fill="${["#e4ecf6", "#e9e4fb", "#e3f4f1", "#dff3e8"][i]}" stroke="#cfd3da"/>${T(71 + i * 62, 142 - i * 24, ["Dependent", "Interested", "Involved", "Self-directed"][i], { a: "middle", size: 10.5, fill: "#5c6068" })}`).join("")}
    <g class="c-climb">${person(71, 110, TEAL, .8)}</g>
    ${q(0, chip(196, 18, 110, "Match the support", { fill: "#efe7ff", color: PURPLE, size: 11.5 }))}
    ${cap("Grow: support to match readiness, then hand over")}`);
  if (k === 2) return svg("A senior stands tall; juniors hesitate to answer a choice", `
    ${person(70, 130, "#7a5a38", 1.45)}${person(170, 136, TEAL, .82)}${person(206, 136, AMBER, .82)}${person(242, 136, BLUE, .82)}
    ${q(0, bub(112, 22, 150, "Case A or case B?", { c: PURPLE }))}
    ${q(1, `<g>${T(206, 86, "…", { a: "middle", size: 26, fill: "#9aa1ab" })}</g>`)}
    ${q(2, chip(150, 150, 150, "Make choice low-stakes", { fill: "#e3f4f1", color: TEAL, size: 11.5 }))}
    ${cap("")}`);
  return svg("A novice follows steps; an expert wants a harder problem", `
    ${person(84, 136, TEAL, 1)}${person(234, 136, PURPLE, 1)}
    ${q(0, `<g>${[0, 1, 2].map(i => chip(30, 12 + i * 28, 108, `Step ${i + 1}`, { fill: "#e3f4f1", color: TEAL, size: 11.5 })).join("")}</g>`)}
    ${q(1, `<g>${[0, 1, 2].map(i => `<g opacity=".35">${chip(182, 12 + i * 28, 108, `Step ${i + 1}`, { size: 11.5 })}</g>`).join("")}<path d="M180 18L292 94" stroke="${RED}" stroke-width="3"/></g>`)}
    ${q(2, chip(176, 150, 130, "A harder case, please", { fill: "#efe7ff", color: PURPLE, size: 11.5 }))}
    ${cap("")}`);
};
const schon = k => {
  if (k === 0) return svg("Mid-scenario, a doctor thinks: this isn't working, reassess", `
    <rect x="186" y="104" width="110" height="14" rx="5" fill="#cfd5de"/><rect x="196" y="92" width="86" height="14" rx="7" fill="#7fb3e0"/><circle cx="202" cy="94" r="9" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
    ${person(120, 136, TEAL, 1.1)}
    ${q(0, `<g><circle cx="112" cy="70" r="5" fill="#fff" stroke="#d9dbe0" stroke-width="1.6"/><circle cx="102" cy="58" r="7" fill="#fff" stroke="#d9dbe0" stroke-width="1.6"/>${bub(20, 16, 150, "Not working. Reassess.", { tail: "", c: TEAL })}</g>`)}
    <g transform="translate(262 34)"><circle r="18" fill="#fff" stroke="${INK}" stroke-width="2"/><path class="c-hand" d="M0 0V-12" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"/></g>
    ${cap("Reflection in action: while it's happening")}`);
  if (k === 1) return svg("Afterwards, a group sits in a circle and looks back", `${defs}
    ${[0, 1, 2, 3, 4].map(i => { const a = Math.PI * (1.05 + i * .225), x = 160 + Math.cos(a) * 110, y = 128 + Math.sin(a) * 28; return person(x, y, [TEAL, AMBER, BLUE, GREEN, PURPLE][i], .8); }).join("")}
    ${q(0, `<g class="c-spin" style="transform-origin:160px 60px"><path d="M138 50a24 24 0 1 1 4 22" fill="none" stroke="${BLUE}" stroke-width="3"/><path d="M134 42l2 12 11-5" fill="none" stroke="${BLUE}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`)}
    ${cap("Reflection on action: the debrief")}`);
  return svg("An action above the waterline, the frame beneath it", `
    <path d="M0 78H320" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6 5"/>
    <path d="M160 34l34 44H126z" fill="#fff" stroke="${INK}" stroke-width="2"/>
    <path d="M126 78h68l34 74H92z" fill="#e4ecf6" stroke="${BLUE}" stroke-width="2"/>
    ${q(0, T(160, 66, "Action", { a: "middle", size: 12.5, w: 500 }))}
    ${q(1, `<g>${T(160, 112, "Frame", { a: "middle", size: 15, w: 500, fill: BLUE })}${T(160, 132, "“He looked stable”", { a: "middle", size: 11.5, fill: "#5c6068" })}</g>`)}
    ${cap("Change the frame, and the action changes")}`);
};
const DEB = [["Reactions", AMBER], ["Analysis", BLUE], ["Summary", GREEN]];
const deb = k => {
  if (k === 3) return svg("Advocacy then inquiry: I saw, I was worried, I'm curious", `
    ${person(60, 140, PURPLE, 1.1)}${person(260, 140, TEAL, 1.1)}
    ${q(0, bub(86, 22, 170, "I saw… I was worried…", { c: PURPLE }))}
    ${q(1, bub(86, 70, 170, "I'm curious how you saw it", { c: TEAL }))}
    ${cap("Advocacy, then inquiry")}`);
  const W = [50, 150, 60], X = [20, 76, 232];
  return svg(`Debrief phases: ${DEB[k][0]}`, `
    ${DEB.map(([n, c], i) => `<g class="${i === k ? "c-pulse" : ""}" style="transform-origin:${X[i] + W[i] / 2}px 80px"><rect x="${X[i]}" y="62" width="${W[i]}" height="36" rx="10" fill="${i === k ? c : "#e6e8ec"}"/>${T(X[i] + W[i] / 2, 85, n, { a: "middle", size: i === 1 ? 13 : 11, fill: i === k ? "#fff" : "#8a8f99", w: 500 })}</g>`).join("")}
    ${T(20, 50, "Short", { size: 11, fill: "#9aa1ab" })}${T(151, 50, "Most of the time", { a: "middle", size: 11, fill: "#9aa1ab" })}${T(292, 50, "Short", { a: "end", size: 11, fill: "#9aa1ab" })}
    ${q(0, chip(70, 122, 180, ["“How are you feeling?”", "“How did it look to you?”", "“What will you take away?”"][k], { fill: "#f4f1fd", color: DEB[k][1], size: 11.5 }))}
    ${cap("")}`);
};
const CONT = ["Expectations", "Fiction contract", "Orientation", "Basic assumption", "Confidentiality"];
const cont = k => svg(`The safe container: ${CONT[k]}`, `
  <rect x="86" y="44" width="148" height="104" rx="26" fill="#f4f1fd" stroke="${PURPLE}" stroke-width="2.4" stroke-dasharray="${k === 4 ? "0" : "0"}"/>
  ${person(132, 132, TEAL, .85)}${person(170, 132, AMBER, .85)}${person(208, 132, BLUE, .85)}
  ${CONT.map((n, i) => { const pos = [[4, 8], [212, 8], [30, 152], [172, 152], [108, 8]][i]; const on = i === k;
    return `<g class="${on ? "c-pulse" : ""}" style="transform-origin:${pos[0] + 50}px ${pos[1] + 13}px">${chip(pos[0], pos[1], i === 1 ? 104 : i === 3 ? 118 : 100, n, { fill: on ? PURPLE : "#fff", color: on ? "#fff" : "#8a8f99", stroke: on ? PURPLE : "#e3e5e9", size: 11 })}</g>`; }).join("")}`);
const psy = k => {
  if (k === 0) return svg("A learner speaks up: I'm not sure. The others nod.", `
    ${person(80, 138, TEAL, 1.05)}${person(170, 140, AMBER, .9)}${person(220, 140, BLUE, .9)}${person(270, 140, GREEN, .9)}
    ${q(0, bub(40, 24, 170, "I wasn't sure what to do", { c: TEAL }))}
    ${q(1, `<g class="c-nod">${T(220, 92, "✓", { a: "middle", size: 20, fill: GREEN })}</g>`)}
    ${cap("Safe to speak up, ask, admit an error, or disagree")}`);
  if (k === 1) return svg("A two by two: safety and standards; learning happens when both are high", `
    <path d="M70 30V150H290" fill="none" stroke="${INK}" stroke-width="2"/>
    ${T(64, 36, "High", { a: "end", size: 10, fill: "#8a8f99" })}${T(64, 148, "Low", { a: "end", size: 10, fill: "#8a8f99" })}
    <g transform="translate(26 90) rotate(-90)">${T(0, 0, "Safety", { a: "middle", size: 11.5, w: 500 })}</g>${T(180, 170, "Standards", { a: "middle", size: 11.5, w: 500 })}
    <rect x="76" y="36" width="104" height="54" fill="#fff4dc"/>${T(128, 67, "Comfort", { a: "middle", size: 12, fill: AMBER })}
    <rect x="76" y="92" width="104" height="54" fill="#f1f2f4"/>${T(128, 123, "Apathy", { a: "middle", size: 12, fill: "#8a8f99" })}
    <rect x="182" y="92" width="104" height="54" fill="#fdecea"/>${T(234, 123, "Anxiety", { a: "middle", size: 12, fill: RED })}
    <g class="c-pulse" style="transform-origin:234px 63px"><rect x="182" y="36" width="104" height="54" fill="${GREEN}"/>${T(234, 67, "Learning", { a: "middle", size: 13, fill: "#fff", w: 500 })}</g>`);
  if (k === 2) return svg("One sarcastic laugh cracks the shield", `
    <path d="M160 28l58 18v40c0 34-26 56-58 66-32-10-58-32-58-66V46z" fill="#e3f4f1" stroke="${TEAL}" stroke-width="2.4"/>
    ${q(1, `<path class="c-draw" d="M168 40l-14 30 16 14-12 30 8 18" fill="none" stroke="${RED}" stroke-width="3" stroke-linejoin="round"/>`)}
    ${q(0, bub(214, 20, 84, "Ha! Really?", { c: RED, tail: "" }))}
    ${cap("One moment can break it: protect it all the way through")}`);
  return svg("Rank stays at the door", `
    <rect x="34" y="36" width="62" height="116" rx="4" fill="#f1f2f4" stroke="${INK}" stroke-width="2"/><circle cx="84" cy="98" r="3" fill="${INK}"/>
    ${q(0, `<g>${chip(28, 4, 76, "Rank", { fill: "#fdecea", color: RED, size: 11.5 })}</g>`)}
    ${person(160, 138, "#7a5a38", .95)}${person(206, 138, TEAL, .95)}${person(252, 138, AMBER, .95)}
    ${q(1, bub(140, 26, 150, "Every view counts", { c: PURPLE }))}
    ${cap("")}`);
};
const fict = k => {
  if (k === 0) return svg("A learner says it's not real; the facilitator acknowledges and refocuses", `
    ${person(70, 140, TEAL, 1)}${person(250, 140, PURPLE, 1.05)}
    ${q(0, bub(24, 20, 150, "It's not realistic!", { c: TEAL }))}
    ${q(1, bub(130, 72, 176, "You're right. If it were…", { c: PURPLE, tail: "r" }))}
    ${cap("Acknowledge, restate, refocus")}`);
  if (k === 1) return svg("An upset learner steps out; the facilitator follows up", `
    <rect x="230" y="30" width="62" height="120" rx="4" fill="#f1f2f4" stroke="${INK}" stroke-width="2"/><circle cx="242" cy="94" r="3" fill="${INK}"/>
    ${person(120, 140, TEAL, 1)}${person(176, 140, PURPLE, 1)}
    ${q(0, `<g class="c-pulse" style="transform-origin:148px 50px"><path d="M148 64c-12-8-18-14-18-22a8 8 0 0 1 18-4 8 8 0 0 1 18 4c0 8-6 14-18 22z" fill="${RED}"/></g>`)}
    ${q(1, chip(30, 154, 150, "A private word, later too", { fill: "#e3f4f1", color: TEAL, size: 11 }))}
    ${cap("")}`);
  return svg("A guideline argument parked in a P bay", `
    <rect x="40" y="40" width="100" height="100" rx="14" fill="${BLUE}"/>${T(90, 112, "P", { a: "middle", size: 64, fill: "#fff", w: 600 })}
    ${q(0, chip(160, 56, 140, "Guideline debate", { fill: "#e4ecf6", color: BLUE, size: 11.5 }))}
    ${q(1, chip(160, 100, 140, "Back to the goal", { fill: "#e3f4f1", color: TEAL, size: 11.5 }))}
    ${cap("Park it, then return to the objective")}`);
};
const dp = k => {
  if (k === 0) return rsafe(1);
  if (k === 1) return rcdp(2);
  if (k === 2) return rcdp(3);
  if (k === 3) return andr(2);
  return svg("The evidence: strong on short-term skills, less clear for patients", `
    <path d="M60 30V146H280" fill="none" stroke="${INK}" stroke-width="2"/>
    ${q(0, `<g><rect class="c-growv" x="84" y="54" width="40" height="92" rx="4" fill="${GREEN}"/>${T(104, 162, "Skills", { a: "middle", size: 11 })}</g>`)}
    ${q(1, `<g><rect class="c-growv" x="150" y="84" width="40" height="62" rx="4" fill="${TEAL}" opacity=".75"/>${T(170, 162, "Retention", { a: "middle", size: 11 })}</g>`)}
    ${q(2, `<g><rect x="216" y="108" width="40" height="38" rx="4" fill="none" stroke="#9aa1ab" stroke-width="2" stroke-dasharray="5 4"/>${T(236, 100, "?", { a: "middle", size: 20, fill: "#9aa1ab" })}${T(236, 162, "Patients", { a: "middle", size: 11 })}</g>`)}`);
};
const styles2 = () => svg("The cycle sits inside the group and its feelings", `${defs}
  <circle cx="160" cy="86" r="70" fill="#fdf3ea"/>
  <circle cx="160" cy="86" r="40" fill="none" stroke="#cfd3da" stroke-width="6"/>
  ${KO.map(([n, c], i) => { const a = (i / 4) * Math.PI * 2 - Math.PI / 2; return `<circle cx="${160 + Math.cos(a) * 40}" cy="${86 + Math.sin(a) * 40}" r="9" fill="${c}"/>`; }).join("")}
  ${q(0, chip(14, 16, 82, "Emotion", { fill: "#fdecea", color: RED, size: 11.5 }))}${q(1, chip(224, 16, 82, "The group", { fill: "#e4ecf6", color: BLUE, size: 11.5 }))}${q(2, chip(120, 150, 80, "Context", { fill: "#fff4dc", color: AMBER, size: 11.5 }))}`);
[0, 1, 2, 3].forEach(k => { SCENES[`crit:${k}`] = crit(k); SCENES[`psy:${k}`] = psy(k); SCENES[`deb:${k}`] = deb(k); });
[0, 1, 2].forEach(k => { SCENES[`schon:${k}`] = schon(k); SCENES[`fict:${k}`] = fict(k); });
[0, 1, 2, 3, 4].forEach(k => { SCENES[`cont:${k}`] = cont(k); SCENES[`dp:${k}`] = dp(k); });
SCENES["styles:2"] = styles2();
SCENES["adults:r0"] = andr(0); SCENES["adults:r1"] = andr(1); SCENES["adults:r2"] = andr(2);
SCENES["experience:r0"] = deb(0); SCENES["experience:r1"] = deb(3); SCENES["experience:r2"] = deb(1); SCENES["experience:r3"] = kolb(3);
SCENES["safety:r0"] = cont(0); SCENES["safety:r1"] = cont(1); SCENES["safety:r2"] = cont(3); SCENES["safety:r3"] = psy(3);
SCENES["rcdp:r0"] = rcdp(4);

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
  const board = (hl) => `<rect x="150" y="22" width="150" height="92" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>
    ${T(225, 40, "90 minutes", { a: "middle", size: 11.5, w: 500 })}
    <rect x="160" y="50" width="62" height="50" rx="6" fill="${hl ? "#e4ecf6" : SOFT}"/>${T(191, 70, "Run +", { a: "middle", size: 10.5, fill: BLUE })}${T(191, 84, "debrief", { a: "middle", size: 10.5, fill: BLUE })}
    <rect x="228" y="50" width="62" height="50" rx="6" fill="${hl ? "#fdecea" : SOFT}"/>${T(259, 78, "RCDP", { a: "middle", size: 11, fill: RED })}`;
  if (step === 0) body = `${board(solved)}${you(92, 138)}${solved ? bubble(20, 30, "Method fits the goal", PURPLE) : bubble(14, 40, "Which method?", "#8a8f99")}`;
  else if (step === 1) body = `${chairs([40, 74, 108, 142, 176, 210], 128)}${row([40, 74, 108, 142, 176, 210], 130)}
    ${solved ? "" : `<g class="c-blink"><rect x="62" y="96" width="10" height="16" rx="2" fill="#3a4452"/><rect x="164" y="96" width="10" height="16" rx="2" fill="#3a4452"/></g>`}
    ${you(276, 128)}${solved ? bubble(150, 30, "Not assessed. Here's why…", TEAL) : bubble(70, 40, "Is this assessed?")}`;
  else if (step === 2) body = `${[0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI * (1.08 + i * 0.168), x = 160 + Math.cos(a) * 118, y = 122 + Math.sin(a) * 30; return person(x, y, C[i], .8); }).join("")}
    ${you(160, 136)}${solved ? bubble(150, 26, "We agree: treat it as real", GREEN) : bubble(150, 30, "It's never realistic…", "#8a8f99")}`;
  else if (step === 3) body = `${bed(false)}${row([110, 146], 136)}${person(74, 132, "#7a5a38", 1)}${person(180, 136, C[3], .82, solved ? `<path d="M0 -8l2.4 4.9 5.4.8-3.9 3.8.9 5.4L0 4.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" fill="#fff"/>` : "")}
    ${you(24, 140)}${solved ? bubble(110, 26, "An intern leads this run", PURPLE) : bubble(40, 40, "I'll show them how")}`;
  else if (step === 4) body = `${bed(true)}${row([150, 178], 140)}${person(214, 140, C[2], .82)}${person(246, 140, C[3], .82)}${person(124, 140, C[4], .82)}
    ${you(36, 140)}${solved ? bubble(110, 20, "Nurse: “BP 80 over 40, doctor”", GREEN) : bubble(110, 26, "(looks at you for help)", "#8a8f99")}`;
  else if (step === 5) body = `${chairs([60, 104, 148, 192, 236], 126)}${row([60, 104, 148, 192, 236], 128)}${person(290, 128, "#7a5a38", 1)}
    ${you(20, 128)}${solved ? bubble(70, 30, "First, how is everyone?", BLUE) : bubble(150, 40, "Tell them what they did wrong")}`;
  else if (step === 6) body = `${chairs([60, 104, 148, 192, 236, 280], 126)}${row([60, 104, 192, 236, 280], 128)}${person(148, 134, C[2], .82)}
    ${you(20, 128)}${solved ? bubble(60, 26, "I saw… I'm curious…", BLUE) : bubble(120, 40, "(defensive)", "#8a8f99")}`;
  else if (step === 7) body = `${bed(false)}${row([150, 178, 214, 246], 140)}${you(36, 140)}
    <g class="c-pulse" style="transform-origin:100px 56px"><circle cx="100" cy="56" r="22" fill="${RED}"/><path d="M93 46v20M107 46v20" stroke="#fff" stroke-width="5"/></g>
    ${solved ? bubble(130, 22, "Name the person. Rewind.", PURPLE) : bubble(130, 30, "Someone get fluids…")}`;
  else if (step === 8) body = `${bed(false)}${row([178, 214, 246], 140)}${person(150, 144, C[0], .82)}${you(36, 140)}
    ${solved ? bubble(90, 24, "Better already: one thing next", GREEN) : bubble(110, 30, "I keep getting it wrong…", "#8a8f99")}`;
  else body = `${bed(false)}${row([60, 96, 132, 168], 140)}${you(24, 140)}
    <g class="c-pulse" style="transform-origin:220px 40px"><circle cx="220" cy="40" r="18" fill="${GREEN}"/><path d="M212 40l6 6 11-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return `<div class="simroom">${svg("The sim lab: you are facilitating a session for six interns", room + body)}</div>`;
}

/* SimWar's patient drawings aren't used in CS ONE. */
export const bedside = () => "";
export const wardBed = () => "";
