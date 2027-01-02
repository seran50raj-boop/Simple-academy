/* CS ZERO scenes: small animated line drawings, 320 x 180, same style as CS ONE and CS TWO.
   Each idea card shows a strip of the terms on top, with the current one lit, and a drawing of it below. */
const INK = "#16171a", RED = "#d9402e", GREEN = "#1f7a4d", SKIN = "#f6e3d6", BLUE = "#2563c9", AMBER = "#c26a0a", TEAL = "#0e8a7d", PURPLE = "#8a5ae8", SOFT = "#f1f2f4", GREY = "#8a8f99";
const svg = (label, body) => `<svg class="scene-svg" viewBox="0 0 320 180" role="img" aria-label="${label}">${body}</svg>`;
const T = (x, y, s, { size = 13, fill = INK, a = "start", w = 400 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Jost,sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}">${s}</text>`;
const q = (i, body) => `<g class="q" style="--i:${i}">${body}</g>`;
const person = (x, y, c = INK, k = 1, extra = "") => `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="0" cy="-26" r="9" fill="${SKIN}" stroke="${INK}" stroke-width="2"/><path d="M-15 12C-15 -6 -9 -14 0 -14S15 -6 15 12Z" fill="${c}"/>${extra}</g>`;
const chip = (x, y, w, text, { fill = SOFT, color = INK, stroke = "none", size = 12 } = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${fill}" stroke="${stroke}" stroke-width="2"/>${T(x + w / 2, y + 17.5, text, { a: "middle", size, fill: color, w: 500 })}`;
const cap = s => T(160, 172, s, { a: "middle", size: 12.5, fill: "#5c6068" });
const bubble = (x, y, s, c = INK) => `<g><rect x="${x}" y="${y}" width="${s.length * 6.2 + 18}" height="24" rx="12" fill="#fff" stroke="#d9dbe0" stroke-width="1.6"/>${T(x + 9, y + 16, s, { size: 11.5, fill: c })}</g>`;

/* a strip of terms across the top, the current one lit */
const strip = (labels, k, col) => {
  const gap = 4, w = (312 - gap * (labels.length - 1)) / labels.length;
  return labels.map((t, i) => `<rect x="${4 + i * (w + gap)}" y="6" width="${w}" height="22" rx="11" fill="${i === k ? col : SOFT}"/>${T(4 + i * (w + gap) + w / 2, 21, t, { a: "middle", size: t.length > 12 ? 8 : labels.length > 4 ? 9.5 : 10.5, fill: i === k ? "#fff" : GREY, w: 500 })}`).join("");
};

/* ---------- small drawings ---------- */
const monitor = (x, y, alarm = false) => `<rect x="${x}" y="${y}" width="56" height="40" rx="6" fill="#0f1720" stroke="${alarm ? RED : "#3a4452"}" stroke-width="2" class="${alarm ? "c-blink" : ""}"/>
  <path class="c-dash" d="M${x + 4} ${y + 24}h10l3-8 4 14 3-6h28" fill="none" stroke="${alarm ? "#ff6b5a" : "#39ff7a"}" stroke-width="1.6" stroke-dasharray="40 6"/>`;
const bed = (x, y) => `<rect x="${x}" y="${y}" width="120" height="12" rx="5" fill="#cfd5de"/><path d="M${x + 8} ${y + 12}v22M${x + 112} ${y + 12}v22" stroke="#9aa1ab" stroke-width="3"/>`;
const lying = (x, y, c = "#7fb3e0") => `<rect x="${x}" y="${y}" width="92" height="14" rx="7" fill="${c}"/><circle cx="${x + 2}" cy="${y + 3}" r="10" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>`;
const manikinScene = () => `${bed(90, 118)}${lying(104, 104)}${monitor(222, 52)}<path d="M250 92v20" stroke="#9aa1ab" stroke-width="2"/>
  ${q(0, `<g class="c-pulse"><circle cx="112" cy="102" r="4" fill="${RED}"/></g>`)}`;
const armScene = () => `<rect x="70" y="128" width="190" height="8" rx="3" fill="#cfd5de"/><path d="M96 136v12M234 136v12" stroke="#9aa1ab" stroke-width="3"/>
  <path d="M96 128c0-10 6-16 16-16h92c10 0 16-4 24-4h14c8 0 12 5 12 10s-4 10-12 10z" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
  <path d="M242 110c6-1 10 2 10 6M246 108c6 0 9 4 8 8" stroke="${INK}" stroke-width="1.4" fill="none"/>
  <path d="M110 118c30-4 60-4 96-2" stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <g class="c-float"><path d="M160 116l-20-34" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><rect x="128" y="62" width="14" height="22" rx="3" fill="${AMBER}" transform="rotate(-30 135 73)"/><circle cx="158" cy="113" r="2.5" fill="${RED}"/></g>
  ${person(44, 148, PURPLE, .95)}${T(176, 152, "Model arm", { a: "middle", size: 10, fill: GREY })}`;
const talkScene = (rel = "") => `${person(110, 132, TEAL, 1.15)}${person(214, 132, "#7a5a38", 1.15)}
  ${q(0, `<path d="M128 60h52a10 10 0 0 1 10 10v8a10 10 0 0 1-10 10h-40l-10 8v-8a10 10 0 0 1-10-10v-8a10 10 0 0 1 10-10z" fill="#fff" stroke="#d9dbe0" stroke-width="1.6"/>${T(158, 79, "I'm sorry…", { a: "middle", size: 11 })}`)}${rel}`;
const hybridScene = () => `${person(206, 134, "#7a5a38", 1.15, `<rect x="10" y="-6" width="26" height="12" rx="3" fill="#f2c9c0" stroke="${INK}" stroke-width="1.6"/><path d="M15 0h16" stroke="${RED}" stroke-width="1.6" stroke-dasharray="3 2"/>`)}
  ${person(116, 134, TEAL, 1.15)}<g class="c-float"><path d="M136 112l70 8" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>
  ${bubble(178, 42, "Will it scar?", "#7a5a38")}`;
const screenScene = () => `<rect x="96" y="44" width="128" height="86" rx="8" fill="#0f1720"/><rect x="104" y="52" width="112" height="70" rx="4" fill="#1b2633"/>
  ${lying(122, 82, "#5b7ea6")}<path class="c-dash" d="M150 112h12l3-6 4 10 3-5h30" fill="none" stroke="#39ff7a" stroke-width="1.4" stroke-dasharray="30 6"/>
  <rect x="142" y="130" width="36" height="8" rx="2" fill="#3a4452"/>
  <g transform="translate(266 126)">${person(0, 0, BLUE, .95, `<rect x="-11" y="-30" width="22" height="9" rx="4" fill="${PURPLE}"/><path d="M-11 -26h-3M11 -26h3" stroke="${PURPLE}" stroke-width="2"/>`)}</g>${T(266, 150, "VR headset", { a: "middle", size: 10, fill: GREY })}`;

/* ---------- lesson 1 · ways to simulate ---------- */
const MOD = ["Manikin", "Task trainer", "Sim participant", "Hybrid", "Screen"];
const mod = k => svg(`Modalities: ${MOD[k]}`, strip(MOD, k, PURPLE) + [manikinScene, armScene, talkScene, hybridScene, screenScene][k]() +
  cap(["A whole-body model of the patient", "Part of the body, for one skill", "A trained person portraying a role", "A person and a model, joined", "On a screen or a headset"][k]));
const PLACE = ["Centre", "In situ", "Telesim", "Online"];
const place = k => {
  let b;
  if (k === 0) b = `<rect x="60" y="50" width="200" height="94" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="200" y="58" width="52" height="30" rx="3" fill="#e4ecf6" stroke="${INK}" stroke-width="1.4"/>${T(226, 78, "Control", { a: "middle", size: 9.5, fill: BLUE })}
    ${bed(76, 112)}${lying(88, 98)}${q(0, `<circle class="c-blink" cx="74" cy="60" r="4" fill="${RED}"/>${T(82, 64, "REC", { size: 9, fill: RED })}`)}`;
  else if (k === 1) b = `<rect x="20" y="40" width="96" height="26" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${T(68, 58, "RESUS 2 · ED", { a: "middle", size: 10.5, w: 500 })}
    ${bed(110, 118)}${lying(124, 104)}${monitor(238, 54, true)}${person(80, 140, TEAL, .82)}${person(52, 140, BLUE, .82)}
    ${q(1, `<rect x="160" y="54" width="70" height="20" rx="4" fill="#fff4e0" stroke="${AMBER}" stroke-width="1.4"/>${T(195, 68, "Kit missing!", { a: "middle", size: 9.5, fill: AMBER, w: 500 })}`)}`;
  else if (k === 2) b = `<rect x="28" y="56" width="96" height="64" rx="6" fill="#0f1720"/>${person(76, 112, PURPLE, .9)}<rect x="196" y="56" width="96" height="64" rx="6" fill="#0f1720"/>${lying(214, 86, "#5b7ea6")}
    <path class="c-dash" d="M126 88h68" stroke="${TEAL}" stroke-width="2.4" stroke-dasharray="6 5"/>${T(76, 136, "Faculty", { a: "middle", size: 10.5, fill: GREY })}${T(244, 136, "District hospital", { a: "middle", size: 10.5, fill: GREY })}`;
  else b = `<rect x="98" y="60" width="124" height="74" rx="6" fill="#0f1720"/><rect x="104" y="66" width="112" height="62" rx="3" fill="#1b2633"/>${T(160, 92, "Virtual patient", { a: "middle", size: 11, fill: "#fff" })}
    ${q(0, chip(122, 100, 76, "Next step →", { fill: TEAL, color: "#fff", size: 10.5 }))}<path d="M84 134h152l10 8H74z" fill="#cfd5de"/>`;
  return svg(`Where simulation happens: ${PLACE[k]}`, strip(PLACE, k, TEAL) + b + cap(["Controlled, repeatable, often recorded", "The real place, the real kit, the real team", "Faculty and learners linked by video", "Cases learners do in their own time"][k]));
};

/* ---------- lesson 2 · who's in the room ---------- */
const ROLE = ["Learner", "Facilitator", "Sim participant", "Embedded", "Operator"];
const room = k => {
  const lit = i => i === k ? `<circle class="c-pulse" r="22" fill="none" stroke="${AMBER}" stroke-width="2.4"/>` : "";
  const at = (x, y, i, body) => `<g>${body}<g transform="translate(${x} ${y - 10})">${lit(i)}</g></g>`;
  const glass = `<rect x="248" y="38" width="66" height="76" rx="4" fill="#e4ecf6" stroke="${INK}" stroke-width="1.6"/>${T(281, 52, "Control", { a: "middle", size: 9, fill: BLUE })}`;
  const body = `${glass}${bed(112, 80)}${lying(126, 66)}${monitor(56, 36)}
    ${at(112, 146, 0, person(112, 146, TEAL, .8))}${at(150, 146, 0, person(150, 146, TEAL, .8))}
    ${at(40, 146, 1, person(40, 146, PURPLE, .84, `<rect x="8" y="-10" width="11" height="14" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.3"/>`))}
    ${k === 2 ? at(190, 146, 2, person(190, 146, "#7a5a38", .8)) : ""}
    ${at(226, 146, 3, person(226, 146, "#8fb8ee", .8, `<path d="M-7 -36h14v5h-14z" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`))}
    ${at(281, 100, 4, person(281, 100, BLUE, .7))}
`;
  return svg(`Roles in a simulation: ${ROLE[k]}`, strip(ROLE, k, AMBER) + body + cap([
    "The learners: the session is for them", "Guides the session and leads the debrief", "A trained person portraying the patient or a relative",
    "A ‘nurse’ in the scenario, working for the faculty", "Runs the manikin from the control room"][k]));
};
const observers = () => svg("Observers, each with a job", `${bed(150, 110)}${lying(164, 96)}${person(140, 134, TEAL, .8)}${person(282, 134, TEAL, .8)}
  ${[30, 64, 98].map((x, i) => `${person(x, 152, [BLUE, GREEN, AMBER][i], .7)}${q(i, `<rect x="${x + 6}" y="114" width="12" height="15" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.3"/><path d="M${x + 9} 119h6M${x + 9} 123h6" stroke="${INK}" stroke-width="1.1"/>`)}`).join("")}
  ${bubble(14, 30, "Times · talk · leader", GREY)}${cap("Each observer watches for something specific")}`);

/* ---------- lesson 3 · how a session runs ---------- */
const FLOW = ["Prebriefing", "Briefing", "Scenario", "Debriefing"];
const flow = k => {
  const xs = [42, 122, 202, 282];
  const line = `<path d="M42 64H282" stroke="#d9dbe0" stroke-width="4" stroke-linecap="round"/><path d="M42 64H${xs[k]}" stroke="${BLUE}" stroke-width="4" stroke-linecap="round"/>`;
  const dots = xs.map((x, i) => `<circle cx="${x}" cy="64" r="${i === k ? 10 : 7}" fill="${i <= k ? BLUE : "#fff"}" stroke="${BLUE}" stroke-width="2"/>`).join("");
  const pic = [
    `${person(130, 152, PURPLE, .9)}${[180, 210, 240].map((x, i) => person(x, 154, [TEAL, GREEN, AMBER][i], .78)).join("")}${bubble(60, 86, "Ground rules · it's safe here", PURPLE)}`,
    `<rect x="110" y="92" width="100" height="62" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>${T(160, 110, "58 M · chest pain", { a: "middle", size: 10.5, w: 500 })}<path d="M122 122h76M122 134h60M122 146h68" stroke="#cfd5de" stroke-width="3"/>`,
    `${bed(100, 130)}${lying(114, 116)}${monitor(226, 84, true)}${person(84, 156, TEAL, .76)}${person(240, 160, GREEN, .76)}`,
    `${[96, 136, 176, 216].map((x, i) => person(x, 156, [TEAL, GREEN, AMBER, BLUE][i], .78)).join("")}${person(256, 152, PURPLE, .88)}${bubble(70, 84, "What were you thinking when…?", BLUE)}`,
  ][k];
  return svg(`Session phases: ${FLOW[k]}`, strip(FLOW, k, BLUE) + line + dots + pic);
};
const SAFE = ["Contract", "Safety", "Assumption", "Confidential"];
const safe = k => {
  const pic = [
    `${person(70, 146, PURPLE, 1.05)}${person(250, 146, TEAL, 1.05)}<g class="c-pulse"><rect x="128" y="88" width="64" height="58" rx="5" fill="#fff" stroke="${INK}" stroke-width="2"/>${T(160, 104, "We agree", { a: "middle", size: 10, w: 500 })}<path d="M138 116l4 4 7-8M138 132l4 4 7-8" fill="none" stroke="${GREEN}" stroke-width="2.2" stroke-linecap="round"/><path d="M154 118h28M154 134h28" stroke="#cfd5de" stroke-width="3"/></g><path d="M92 120h34M194 120h34" stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"/>
      ${q(0, chip(30, 46, 120, "As real as we can", { fill: "#f2ecfd", color: PURPLE, size: 10.5 }))}${q(1, chip(170, 46, 120, "Treat it as real", { fill: "#e3f4f1", color: TEAL, size: 10.5 }))}`,
    `<path d="M160 44l40 14v26c0 26-18 42-40 52-22-10-40-26-40-52V58z" fill="#e3f4f1" stroke="${TEAL}" stroke-width="2.4"/><path class="c-pulse" d="M144 92l12 12 22-24" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    `${[110, 160, 210].map((x, i) => person(x, 146, [TEAL, GREEN, AMBER][i], .9)).join("")}${q(0, chip(70, 48, 180, "Able · want to get better", { fill: "#fff4dc", color: AMBER, size: 10.5 }))}`,
    `<rect x="132" y="70" width="56" height="48" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M144 70v-12a16 16 0 0 1 32 0v12" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="160" cy="92" r="5" fill="${INK}"/><path d="M160 96v10" stroke="${INK}" stroke-width="3"/>`,
  ][k];
  return svg(`Making it safe: ${SAFE[k]}`, strip(SAFE, k, TEAL) + pic + cap(["Faculty make it real; learners treat it as real", "Safe to speak up and to get it wrong", "The people here are able and want to get better", "Who sees it, and what stays in the room"][k]));
};

/* ---------- lesson 4 · what it's for ---------- */
const AIM = ["Formative", "Summative", "High-stakes", "The system"];
const aim = k => {
  const pic = [
    `<path class="c-dash" d="M160 48a40 40 0 1 1-38 28" fill="none" stroke="${GREEN}" stroke-width="3" stroke-dasharray="8 6"/><path d="M116 70l6 8 8-6" fill="none" stroke="${GREEN}" stroke-width="3"/>${T(160, 96, "Try · feedback", { a: "middle", size: 11, fill: GREEN, w: 500 })}${T(160, 110, "· try again", { a: "middle", size: 11, fill: GREEN, w: 500 })}`,
    `<rect x="112" y="46" width="96" height="104" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M126 70h68M126 86h68M126 102h40" stroke="#cfd5de" stroke-width="3"/>
      ${q(0, `<g transform="rotate(-12 170 128)"><rect x="140" y="114" width="64" height="26" rx="4" fill="none" stroke="${RED}" stroke-width="2.4"/>${T(172, 132, "PASS", { a: "middle", size: 13, fill: RED, w: 500 })}</g>`)}`,
    `<rect x="96" y="54" width="128" height="88" rx="6" fill="#fff8e8" stroke="${AMBER}" stroke-width="2"/>${T(160, 82, "LICENCE TO", { a: "middle", size: 11, fill: AMBER, w: 500 })}${T(160, 98, "PRACTISE", { a: "middle", size: 11, fill: AMBER, w: 500 })}<circle class="c-pulse" cx="160" cy="122" r="10" fill="${AMBER}"/>`,
    `${bed(40, 122)}${lying(54, 108)}<rect x="196" y="40" width="104" height="112" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="230" y="34" width="36" height="12" rx="3" fill="#cfd5de"/>
      ${[["Oxygen", 1], ["Defib", 1], ["Door", 0], ["Blood", 0]].map(([t, ok], i) => q(i, `${T(210, 68 + i * 22, t, { size: 11 })}${ok ? `<path d="M274 ${63 + i * 22}l4 4 8-9" fill="none" stroke="${GREEN}" stroke-width="2.4" stroke-linecap="round"/>` : `<path d="M274 ${60 + i * 22}l10 10M284 ${60 + i * 22}l-10 10" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>`}`)).join("")}`,
  ][k];
  return svg(`Purpose: ${AIM[k]}`, strip(AIM, k, GREEN) + pic + cap(["For learning: nothing rides on it", "For a decision about the learner", "A big consequence, like a licence", "Testing the place and the process"][k]));
};
const REAL = ["Physical", "Conceptual", "Emotional", "Fit the goal"];
const real = k => {
  const pic = [
    `${bed(100, 124)}${lying(114, 110)}${monitor(230, 70)}`,
    `<path d="M70 140V50M70 140H260" stroke="${INK}" stroke-width="2"/><path class="c-dash" d="M74 64C130 64 150 80 200 118S240 132 256 132" fill="none" stroke="${BLUE}" stroke-width="3" stroke-dasharray="10 6"/><path class="c-dash" d="M74 120C130 120 160 100 200 74S240 60 256 58" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="10 6"/>${T(262, 136, "BP", { size: 11, fill: BLUE, w: 500 })}${T(262, 60, "HR", { size: 11, fill: RED, w: 500 })}`,
    `${person(120, 146, TEAL, 1)}${person(200, 146, "#7a5a38", 1)}<g class="c-pulse"><path d="M160 92c-12-12-30 4-14 16l14 12 14-12c16-12-2-28-14-16z" fill="${RED}"/></g>${bubble(180, 50, "Is he going to die?", "#7a5a38")}`,
    `<rect x="10" y="38" width="146" height="118" rx="8" fill="#eef8f1"/><rect x="164" y="38" width="146" height="118" rx="8" fill="#fdf0ee"/>
      <rect x="40" y="90" width="50" height="30" rx="3" fill="#d9b88a" stroke="${INK}" stroke-width="1.6"/>${T(65, 109, "Box", { a: "middle", size: 10 })}${person(118, 128, TEAL, .7)}
      ${chip(24, 46, 118, "Call for help ✓", { fill: "#fff", color: GREEN, size: 10.5 })}${T(83, 150, "Simple, and it works", { a: "middle", size: 10, fill: GREEN, w: 500 })}
      ${bed(176, 112)}${lying(190, 98)}${T(244, 90, "₹₹₹ manikin", { a: "middle", size: 10, fill: GREY, w: 500 })}
      ${chip(176, 46, 118, "BP rises in a bleed?", { fill: "#fff", color: RED, size: 10 })}${T(237, 150, "Costly, but doesn't add up", { a: "middle", size: 10, fill: RED, w: 500 })}`,
  ][k];
  return svg(`Realism: ${REAL[k]}`, strip(REAL, k, AMBER) + pic + cap(["Does it look and feel real?", "Does it behave like the real body?", "Does it feel like it matters?", "Enough realism for the objective"][k]));
};

const MORE = ["Objectives", "Cues", "Moulage", "Pause", "Debriefs"];
const more = k => {
  const pic = [
    `<rect x="82" y="40" width="156" height="112" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="142" y="34" width="36" height="12" rx="3" fill="#cfd5de"/>${T(160, 64, "By the end, learners can…", { a: "middle", size: 9.5, w: 500 })}
      ${["recognise shock", "give a bolus in 5 min", "call for help early"].map((t, i) => q(i, `<circle cx="100" cy="${84 + i * 20}" r="3" fill="${BLUE}"/>${T(108, 88 + i * 20, t, { size: 10 })}`)).join("")}`,
    `${bed(40, 122)}${lying(54, 108)}${monitor(190, 46, true)}${person(150, 152, "#8fb8ee", .8, `<path d="M-7 -36h14v5h-14z" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`)}${bubble(178, 104, "His lips look blue", BLUE)}`,
    `<path d="M70 118c0-10 6-14 16-14h140c10 0 16 4 16 14s-6 14-16 14H86c-10 0-16-4-16-14z" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <g class="c-pulse"><ellipse cx="150" cy="118" rx="18" ry="6" fill="#b8323a"/><path d="M136 118h28" stroke="#6e1a20" stroke-width="1.4"/></g><ellipse cx="200" cy="114" rx="12" ry="5" fill="#8a6bb8" opacity=".55"/>
      <g class="c-float"><path d="M236 52l-24 40" stroke="#7a5a38" stroke-width="5" stroke-linecap="round"/><path d="M212 92l-6 10 10-4z" fill="${RED}"/></g>${T(160, 150, "Wound and bruise, made up", { a: "middle", size: 10, fill: GREY })}`,
    `${bed(30, 126)}${lying(44, 112)}${person(170, 154, TEAL, .76)}<circle cx="246" cy="84" r="30" fill="#e4ecf6" stroke="${BLUE}" stroke-width="2.4"/><path d="M236 70v28M256 70v28" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>
      <g class="c-float"><path d="M210 124a40 40 0 0 0 70-10" fill="none" stroke="${PURPLE}" stroke-width="2.4"/><path d="M204 118l6 8 8-5" fill="none" stroke="${PURPLE}" stroke-width="2.4"/></g>${T(246, 150, "Pause · rewind", { a: "middle", size: 10, fill: PURPLE, w: 500 })}`,
    `<circle cx="62" cy="96" r="34" fill="#eef0fe"/>${[40, 62, 84].map(x => person(x, 116, TEAL, .55)).join("")}${person(62, 88, PURPLE, .55)}${T(62, 150, "Faculty-led", { a: "middle", size: 10, fill: GREY })}
      <circle cx="160" cy="96" r="34" fill="#e3f4f1"/>${person(146, 116, GREEN, .6)}${person(174, 116, AMBER, .6)}<rect x="152" y="70" width="16" height="20" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.3"/>${T(160, 150, "Peer or self", { a: "middle", size: 10, fill: GREY })}
      <circle cx="258" cy="96" r="34" fill="#fff4dc"/><rect x="236" y="78" width="44" height="30" rx="4" fill="#0f1720"/><path d="M254 86v14l12-7z" fill="#fff"/>${T(258, 150, "With video", { a: "middle", size: 10, fill: GREY })}`,
  ][k];
  return svg(`More words: ${MORE[k]}`, strip(MORE, k, PURPLE) + pic + (k === 4 ? "" : cap(["What learners should be able to do", "Information that keeps the case on track", "Make-up and props for real-looking bodies", "Stop, teach, rewind, go again", ""][k])));
};

export const SCENES = {};
[0, 1, 2, 3, 4].forEach(k => { SCENES[`mod:${k}`] = mod(k); SCENES[`room:${k}`] = room(k); SCENES[`more:${k}`] = more(k); });
[0, 1, 2, 3].forEach(k => { SCENES[`place:${k}`] = place(k); SCENES[`flow:${k}`] = flow(k); SCENES[`safe:${k}`] = safe(k); SCENES[`aim:${k}`] = aim(k); SCENES[`real:${k}`] = real(k); });
/* key-point (rules) cards */
SCENES["modes:r0"] = mod(0); SCENES["modes:r1"] = mod(1); SCENES["modes:r2"] = mod(2); SCENES["modes:r3"] = place(1);
SCENES["people:r0"] = room(0); SCENES["people:r1"] = room(1); SCENES["people:r2"] = room(3); SCENES["people:r3"] = observers();
SCENES["session:r0"] = flow(0); SCENES["session:r1"] = flow(1); SCENES["session:r2"] = flow(2); SCENES["session:r3"] = flow(3);
SCENES["purpose:r0"] = aim(0); SCENES["purpose:r1"] = aim(1); SCENES["purpose:r2"] = aim(3); SCENES["purpose:r3"] = real(3);

/* ---------- Part 2 · your first sim day: you and the coordinator, and what you're looking at ---------- */
export function simRoom(step, solved) {
  const you = (x, y) => `<g>${person(x, y, PURPLE, 1)}${T(x, y + 24, "You", { a: "middle", size: 10.5, w: 500, fill: PURPLE })}</g>`;
  const coord = (x, y) => person(x, y, "#3b4bb8", 1, `<rect x="8" y="-12" width="11" height="15" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.3"/>`);
  const say = (s, c = GREY) => bubble(10, 34, s, c);
  const clock = t => `<rect x="236" y="8" width="76" height="22" rx="11" fill="${SOFT}"/>${T(274, 23, t, { a: "middle", size: 11, w: 500, fill: GREY })}`;
  const frame = `<rect x="0" y="0" width="320" height="180" fill="#f6f7f9"/><rect x="0" y="146" width="320" height="34" fill="#eceef2"/>`;
  const tag = (t, ok) => solved ? bubble(10, 34, t, ok || GREEN) : "";
  let body;
  if (step === "trainer") body = `${clock("8:00 am")}<rect x="180" y="44" width="120" height="22" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.4"/>${T(240, 59, "IO skills · 8 am", { a: "middle", size: 10, w: 500 })}<rect x="120" y="112" width="190" height="8" rx="3" fill="#cfd5de"/>${[140, 200, 260].map((x, i) => `<path d="M${x - 22} 104h30l6 -2c6 0 8 4 8 8h-44z" fill="${SKIN}" stroke="${INK}" stroke-width="1.4"/><path d="M${x + 14} 102v-8c0-3 4-3 4 0v8" fill="${SKIN}" stroke="${INK}" stroke-width="1.4"/>${person(x, 140, [TEAL, GREEN, AMBER][i], .72)}`).join("")}
    ${you(40, 140)}${coord(84, 140)}${solved ? tag("Task trainers") : say("What are they using?")}`;
  else if (step === "sp") body = `${clock("9:30 am")}<rect x="228" y="40" width="80" height="22" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.4"/>${T(268, 55, "Quiet room", { a: "middle", size: 10, w: 500 })}
    ${person(196, 140, "#7a5a38", .95)}${person(270, 140, TEAL, .95)}<g><rect x="198" y="76" width="88" height="24" rx="12" fill="#fff" stroke="#d9dbe0" stroke-width="1.6"/>${T(242, 92, "I'm so sorry…", { a: "middle", size: 10.5, fill: TEAL })}</g>${you(40, 140)}${coord(90, 140)}
    ${solved ? tag("Simulated participant") : say("The volunteer is a…?")}`;
  else if (step === "hybrid") body = `${clock("10:30 am")}${person(206, 140, "#7a5a38", 1, `<rect x="9" y="-8" width="30" height="13" rx="3" fill="#f2c9c0" stroke="${INK}" stroke-width="1.4"/><path d="M14 -2h20" stroke="${RED}" stroke-width="1.6" stroke-dasharray="3 2"/>`)}${person(280, 140, TEAL, .95)}
    <g class="c-float"><path d="M266 120l-24 8" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g><g><rect x="176" y="62" width="90" height="24" rx="12" fill="#fff" stroke="#d9dbe0" stroke-width="1.6"/>${T(221, 78, "Will it scar?", { a: "middle", size: 10.5, fill: "#7a5a38" })}</g>${you(40, 140)}${coord(90, 140)}
    ${solved ? tag("Hybrid") : say("What's this set-up?")}`;
  else if (step === "plan") body = `${clock("11:00 am")}<rect x="150" y="64" width="150" height="76" rx="6" fill="#fff" stroke="${INK}" stroke-width="1.8"/>${T(225, 82, "Session request", { a: "middle", size: 11, w: 500 })}
    ${["4 interns", "Breaking bad news", "20 minutes · Tuesday"].map((t, i) => `${T(164, 102 + i * 14, "• " + t, { size: 10.5 })}`).join("")}
    ${you(40, 140)}${coord(90, 140)}${solved ? tag("Simulated participant, quiet room") : say("What would you set up?")}`;
  else if (step === "trolley") body = `${clock("3:30 pm")}<rect x="130" y="72" width="80" height="22" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.4"/>${T(170, 87, "ED · Resus 1", { a: "middle", size: 10, w: 500 })}
    <rect x="242" y="84" width="56" height="50" rx="6" fill="none" stroke="${RED}" stroke-width="2.2" stroke-dasharray="6 5"/>${T(270, 114, "?", { a: "middle", size: 22, fill: RED, w: 500 })}${T(270, 146, "Sepsis trolley", { a: "middle", size: 9.5, fill: RED })}
    ${person(196, 140, "#8fb8ee", .9, `<path d="M-7 -36h14v5h-14z" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`)}${you(40, 140)}${coord(90, 140)}${solved ? tag("In situ: test the system") : say("Can simulation help?")}`;
  else if (step === "embedded") body = `${clock("11:30 am")}${bed(170, 112)}${lying(184, 98)}${person(160, 142, "#8fb8ee", .82, `<path d="M-7 -36h14v5h-14z" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`)}${person(296, 142, TEAL, .78)}
    <g><rect x="128" y="62" width="120" height="24" rx="12" fill="#fff" stroke="#d9dbe0" stroke-width="1.6"/>${T(188, 78, "Antibiotics are late", { a: "middle", size: 10.5, fill: BLUE })}</g>
    ${you(40, 140)}${coord(90, 140)}${solved ? tag("Embedded participant") : say("What's her role?")}`;
  else if (step === "prebrief") body = `${clock("2:00 pm")}<rect x="182" y="40" width="128" height="62" rx="5" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${["Ground rules", "Confidential", "Meet the manikin"].map((t, i) => `${T(192, 58 + i * 16, "• " + t, { size: 10.5 })}`).join("")}${[176, 210, 244, 278].map((x, i) => person(x, 142, [TEAL, GREEN, AMBER, BLUE][i], .76)).join("")}${person(140, 138, "#3b4bb8", .86)}
    ${you(40, 140)}${solved ? tag("Prebriefing") : say("What's this part called?")}`;
  else if (step === "contract") body = `${clock("2:10 pm")}${person(150, 138, "#3b4bb8", .9)}${person(230, 140, TEAL, .9)}${chip(92, 70, 104, "As real as we can", { fill: "#eef0fe", color: "#3b4bb8", size: 10 })}${chip(204, 70, 106, "Treat it as real", { fill: "#e3f4f1", color: TEAL, size: 10 })}
    ${you(40, 140)}${solved ? tag("The fiction contract") : say("What's she setting up?")}`;
  else if (step === "debrief") body = `${clock("3:00 pm")}<g><rect x="150" y="62" width="160" height="24" rx="12" fill="#fff" stroke="#d9dbe0" stroke-width="1.6"/>${T(230, 78, "What was on your mind when…?", { a: "middle", size: 10, fill: BLUE })}</g>${[150, 186, 222, 258].map((x, i) => person(x, 142, [TEAL, GREEN, AMBER, BLUE][i], .76)).join("")}${person(292, 138, "#3b4bb8", .86)}
    ${you(40, 140)}${solved ? tag("Debriefing", BLUE) : say("Feedback or debriefing?")}`;
  else if (step === "summative") body = `${clock("4:30 pm")}<rect x="150" y="96" width="150" height="8" rx="3" fill="#cfd5de"/>${person(250, 92, "#7a5a38", 1)}
    <rect x="180" y="68" width="40" height="26" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.4"/>${T(200, 85, solved ? "Separate" : "Nights?", { a: "middle", size: 9, fill: solved ? GREEN : RED, w: 500 })}
    ${you(40, 140)}${coord(96, 140)}${solved ? tag("Summative: announce it") : say("What would that make it?")}`;
  else body = `${clock("5:00 pm")}${you(110, 140)}${coord(170, 140)}<g class="c-pulse" style="transform-origin:250px 70px"><circle cx="250" cy="70" r="20" fill="${GREEN}"/><path d="M241 70l7 7 12-13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>${bubble(10, 34, "You speak simulation now", GREEN)}`;
  return `<div class="simroom">${svg(typeof step === "string" && step !== "done" ? "Your first sim day: what are you seeing?" : "End of your first sim day", frame + body)}</div>`;
}

export const bedside = () => "";
export const wardBed = () => "";
