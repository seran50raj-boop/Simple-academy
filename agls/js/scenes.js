/* AGLS scenes: small animated flow-chart drawings, 320 x 180, in the SimWar / CS ONE line style.
   No characters: icons, chips, arrows, meters and checklists. Each lesson tab has its own picture. */
import { CASE } from "./content.js";

const INK = "#16171a", RED = "#d9402e", GREEN = "#1f7a4d", SKIN = "#f6e3d6", BLUE = "#2563c9", AMBER = "#c26a0a", TEAL = "#0e8a7d", PURPLE = "#6a3be4", SOFT = "#f1f2f4", GREY = "#8a8f99", RIB = "#e2c2b0";
const TINT = { [RED]: "#fdecea", [GREEN]: "#e3f4ea", [BLUE]: "#e4ecf6", [AMBER]: "#fff4dc", [TEAL]: "#e3f4f1", [PURPLE]: "#efe7ff", [INK]: SOFT, [GREY]: SOFT };
const C = { r: RED, g: GREEN, b: BLUE, a: AMBER, t: TEAL, p: PURPLE, k: INK, x: GREY };
const svg = (label, body) => `<svg class="scene-svg" viewBox="0 0 320 180" role="img" aria-label="${esc(label)}">${defs}${body}</svg>`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const T = (x, y, s, { size = 13, fill = INK, a = "start", w = 400, cls = "" } = {}) =>
  `<text class="${cls}" x="${x}" y="${y}" text-anchor="${a}" font-family="Jost,sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}">${esc(s)}</text>`;
const q = (i, body) => `<g class="q" style="--i:${i}">${body}</g>`;
const tw = (s, size = 12) => Math.round(String(s).length * size * 0.56 + 22);
const fit = (s, maxW, base) => Math.max(8.5, Math.min(base, maxW / (String(s).length * 0.56)));
const chip = (x, y, text, { c = INK, solid = false, size = 12, w } = {}) => {
  const W = w || tw(text, size);
  return `<rect x="${x}" y="${y}" width="${W}" height="26" rx="13" fill="${solid ? c : TINT[c] || SOFT}" stroke="${solid ? "none" : "none"}"/>${T(x + W / 2, y + 17.5, text, { a: "middle", size, fill: solid ? "#fff" : c, w: 500 })}`;
};
const arrow = (d, c = INK, cls = "") => `<path class="${cls}" d="${d}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#ag-ah)"/>`;
const defs = `<defs><marker id="ag-ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5 0 10z" fill="context-stroke"/></marker></defs>`;
const cap = s => s ? T(160, 172, s, { a: "middle", size: fit(s, 308, 12), fill: "#5c6068" }) : "";

/* ---------- line icons, drawn in a 48 x 48 box centred on (x, y) ---------- */
const S = (c) => `fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
const ICONS = {
  heart: c => `<path d="M24 41s-15-9-15-20a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 11-15 20-15 20z" ${S(c)}/><path d="M12 24h7l3-5 4 9 3-4h7" ${S(c)}/>`,
  thermo: c => `<path d="M20 30V10a4 4 0 0 1 8 0v20a8 8 0 1 1-8 0z" ${S(c)}/><circle cx="24" cy="36" r="3.5" fill="${c}"/><path d="M24 33V16" ${S(c)}/>`,
  kidney: c => `<path d="M30 8c-10 0-18 8-18 17s7 15 15 15c5 0 7-4 5-7-2-3-6-3-6-8s4-6 6-8c3-3 3-9-2-9z" ${S(c)}/>`,
  brain: c => `<path d="M24 10c-3-4-12-3-12 4-5 1-6 8-2 11-2 5 2 10 7 9 1 4 7 5 7 0V10zM24 10c3-4 12-3 12 4 5 1 6 8 2 11 2 5-2 10-7 9-1 4-7 5-7 0" ${S(c)}/>`,
  pill: c => `<g transform="rotate(-40 24 24)"><rect x="10" y="17" width="28" height="14" rx="7" ${S(c)}/><path d="M24 17v14" ${S(c)}/></g>`,
  lungs: c => `<path d="M24 8v16M24 20c-3 2-5 3-7 3M24 20c3 2 5 3 7 3" ${S(c)}/><path d="M17 16c-5 0-9 10-9 18 0 4 3 6 6 5s6-4 6-8V18M31 16c5 0 9 10 9 18 0 4-3 6-6 5s-6-4-6-8V18" ${S(c)}/>`,
  bone: c => `<path d="M15 33l18-18M13 30a4 4 0 1 0-1 6 4 4 0 1 0 6-1M35 18a4 4 0 1 0 1-6 4 4 0 1 0-6 1" ${S(c)}/>`,
  eye: c => `<path d="M6 24s7-11 18-11 18 11 18 11-7 11-18 11S6 24 6 24z" ${S(c)}/><circle cx="24" cy="24" r="5" ${S(c)}/>`,
  home: c => `<path d="M8 22L24 9l16 13M12 19v19h24V19" ${S(c)}/><path d="M20 38V28h8v10" ${S(c)}/>`,
  family: c => `<circle cx="17" cy="15" r="5" ${S(c)}/><circle cx="32" cy="18" r="4" ${S(c)}/><path d="M8 40c0-8 4-13 9-13s9 5 9 13M26 40c0-6 3-10 6-10s7 4 7 10" ${S(c)}/>`,
  clock: c => `<circle cx="24" cy="24" r="16" ${S(c)}/><path d="M24 14v10l7 5" ${S(c)}/>`,
  shield: c => `<path d="M24 6l15 5v11c0 10-7 17-15 21-8-4-15-11-15-21V11z" ${S(c)}/><path d="M17 24l5 5 9-10" ${S(c)}/>`,
  phone: c => `<rect x="15" y="6" width="18" height="36" rx="4" ${S(c)}/><path d="M22 36h4" ${S(c)}/>`,
  doc: c => `<path d="M13 6h15l8 8v28H13z" ${S(c)}/><path d="M28 6v8h8M18 22h12M18 28h12M18 34h8" ${S(c)}/>`,
  syringe: c => `<g transform="rotate(-45 24 24)"><rect x="10" y="19" width="22" height="10" rx="2" ${S(c)}/><path d="M32 24h8M4 24h6M6 20v8M16 19v4M21 19v4M26 19v4" ${S(c)}/></g>`,
  drip: c => `<path d="M16 6h16v18c0 4-4 6-8 6s-8-2-8-6z" ${S(c)}/><path d="M24 30v6M24 40v2M18 14h12" ${S(c)}/>`,
  bed: c => `<path d="M6 34V14M6 28h36v6M42 28v-6c0-3-2-5-5-5H22v11" ${S(c)}/><circle cx="14" cy="22" r="4" ${S(c)}/>`,
  walker: c => `<path d="M14 10h20M16 10l-5 30M32 10l5 30M13 26h22" ${S(c)}/>`,
  ecg: c => `<path d="M4 26h9l3-8 5 16 4-22 4 18 3-4h12" ${S(c)}/>`,
  hand: c => `<path d="M16 40c-4-4-7-9-7-15v-5a3 3 0 0 1 6 0v4V10a3 3 0 0 1 6 0v12V8a3 3 0 0 1 6 0v14V11a3 3 0 0 1 6 0v17c0 7-5 12-11 12z" ${S(c)}/>`,
  bottle: c => `<path d="M19 6h10v6l4 5v23H15V17l4-5z" ${S(c)}/><path d="M15 26h18" ${S(c)}/>`,
  drop: c => `<path d="M24 6s-12 14-12 22a12 12 0 0 0 24 0c0-8-12-22-12-22z" ${S(c)}/><path d="M19 30a5 5 0 0 0 5 5" ${S(c)}/>`,
  chat: c => `<path d="M8 10h32v20H22l-8 7v-7H8z" ${S(c)}/><path d="M15 18h18M15 23h11" ${S(c)}/>`,
  warn: c => `<path d="M24 7l18 32H6z" ${S(c)}/><path d="M24 19v10M24 34v1" ${S(c)}/>`,
  check: c => `<circle cx="24" cy="24" r="17" ${S(c)}/><path d="M16 24l6 6 11-12" ${S(c)}/>`,
  scales: c => `<path d="M24 8v32M14 40h20M10 14h28M10 14l-6 12h12zM38 14l-6 12h12z" ${S(c)}/>`,
  urine: c => `<path d="M16 8h16v6l-2 2v24H18V16l-2-2z" ${S(c)}/><path d="M18 26h12" ${S(c)}/><circle cx="24" cy="32" r="2" fill="${c}"/>`,
  moon: c => `<path d="M30 8a16 16 0 1 0 10 26A14 14 0 0 1 30 8z" ${S(c)}/>`,
  stomach: c => `<path d="M18 6v8c0 4-6 6-6 14 0 8 6 14 14 14 6 0 12-4 12-10 0-6-5-8-9-8-3 0-5-2-5-5V6" ${S(c)}/>`,
  xray: c => `<rect x="7" y="7" width="34" height="34" rx="5" ${S(c)}/><path d="M24 12v24M17 17c4 2 10 2 14 0M16 24c5 2 11 2 16 0M17 31c4 2 10 2 14 0" ${S(c)}/>`,
  pray: c => `<path d="M24 8v28M24 36l-8 4M24 36l8 4M24 14c-6 4-10 10-10 16M24 14c6 4 10 10 10 16" ${S(c)}/>`,
  rupee: c => `<path d="M14 10h20M14 17h20M18 10c8 0 10 3 10 7s-4 7-10 7h-2l14 14" ${S(c)}/>`,
};
const icon = (name, x, y, c = INK, k = 1) => `<g transform="translate(${x - 24 * k} ${y - 24 * k}) scale(${k})">${(ICONS[name] || ICONS.check)(c)}</g>`;

/* ---------- motifs ---------- */
// hero: one big icon in a tinted circle, with up to three chips that appear in turn
const hero = ({ ic, c = "t", chips = [], cap: cp = "" }) => {
  const col = C[c];
  return `<circle class="c-pulse" cx="78" cy="82" r="46" fill="${TINT[col]}"/>${icon(ic, 78, 82, col, 1.45)}
    ${chips.map((s, i) => { const [txt, cc = "k"] = Array.isArray(s) ? s : [s]; const y = 82 - (chips.length - 1) * 20 + i * 40 - 13;
      const size = fit(txt, 140, 12.5), w = tw(txt, size), x = Math.min(170, 312 - w);
      const sy = 82 + (i - (chips.length - 1) / 2) * 14, ex = x - 6, mx = 130 + (ex - 130) / 2;
      return q(i, `${arrow(`M130 ${sy}C${mx} ${sy} ${mx} ${y + 13} ${ex} ${y + 13}`, C[cc] === INK ? GREY : C[cc])}${chip(x, y, txt, { c: C[cc], size })}`); }).join("")}
    ${cap(cp)}`;
};
// flow: chips joined by arrows, left to right, appearing one after another
const flow = ({ steps, cap: cp = "" }) => {
  const gap = 16, size = 11.5;
  const items = steps.map(([s, cc = "k"], i) => ({ s, cc, i, w: Math.min(tw(s, size), 296) }));
  const rows = [[]]; let used = 0;
  items.forEach(it => { const add = (rows[rows.length - 1].length ? gap : 0) + it.w;
    if (used + add > 296 && rows[rows.length - 1].length) { rows.push([it]); used = it.w; } else { rows[rows.length - 1].push(it); used += add; } });
  const H = rows.length, y0 = H === 1 ? 74 : H === 2 ? 50 : 32, dy = 48;
  let out = "", prev = null;
  rows.forEach((row, r) => {
    const total = row.reduce((a, it) => a + it.w, 0) + gap * (row.length - 1);
    let x = (320 - total) / 2; const y = y0 + r * dy;
    row.forEach((it, j) => {
      const last = it.i === items.length - 1, fs = fit(it.s, it.w - 14, size);
      let link = "";
      if (j < row.length - 1) link = arrow(`M${x + it.w + 2} ${y + 13}H${x + it.w + gap - 3}`, GREY);
      out += q(it.i, `${chip(x, y, it.s, { c: C[it.cc], solid: last, size: fs, w: it.w })}${link}`);
      if (j === 0 && r > 0 && prev) out += q(it.i, arrow(`M${prev[0]} ${prev[1] + 2}C${prev[0]} ${y - 6} ${x + it.w / 2} ${prev[1] + 6} ${x + it.w / 2} ${y - 3}`, GREY));
      if (j === row.length - 1 && r < rows.length - 1) prev = [x + it.w / 2, y + 26];
      x += it.w + gap;
    });
  });
  return out + cap(cp);
};
// compare: what you'd expect vs what you see in an older adult
const compare = ({ l, r, ic, cap: cp = "" }) => `
  <rect x="18" y="28" width="132" height="116" rx="16" fill="${SOFT}"/>${T(84, 50, l[0], { a: "middle", size: fit(l[0], 120, 12), fill: GREY, w: 500 })}
  ${icon(ic || "check", 84, 84, GREY, 1.05)}${T(84, 128, l[1], { a: "middle", size: fit(l[1], 120, 13) })}
  ${q(0, `<rect x="170" y="28" width="132" height="116" rx="16" fill="${TINT[C[r[2] || "r"]]}"/>${T(236, 50, r[0], { a: "middle", size: fit(r[0], 120, 12), fill: C[r[2] || "r"], w: 500 })}
  ${icon(r[3] || ic || "warn", 236, 84, C[r[2] || "r"], 1.05)}${T(236, 128, r[1], { a: "middle", size: fit(r[1], 120, 13), w: 500, fill: C[r[2] || "r"] })}`)}
  ${arrow("M152 86H166", GREY)}${cap(cp)}`;
// meter: a horizontal scale with coloured zones and a marker that slides to a value
const meter = ({ label, min, max, zones, at, ticks = [], cap: cp = "" }) => {
  const X = v => 30 + ((v - min) / (max - min)) * 260;
  return `${T(160, 40, label, { a: "middle", size: 13, w: 500 })}
    ${zones.map(([a, b, cc]) => `<rect x="${X(a)}" y="70" width="${X(b) - X(a)}" height="22" fill="${TINT[C[cc]]}"/><rect x="${X(a)}" y="88" width="${X(b) - X(a)}" height="4" fill="${C[cc]}"/>`).join("")}
    <rect x="30" y="70" width="260" height="22" rx="4" fill="none" stroke="#d9dbe0" stroke-width="1.5"/>
    ${ticks.map(([v, s]) => `<path d="M${X(v)} 92v6" stroke="${INK}" stroke-width="1.4"/>${T(X(v), 112, s, { a: "middle", size: 11, fill: "#5c6068" })}`).join("")}
    ${q(0, `<g><path d="M${X(at[0])} 64l-7-12h14z" fill="${C[at[2] || "k"]}"/>${T(X(at[0]), 46 + 0, "", {})}${chip(Math.min(250, Math.max(10, X(at[0]) - tw(at[1], 11.5) / 2)), 124, at[1], { c: C[at[2] || "k"], solid: true, size: 11.5 })}</g>`)}
    ${cap(cp)}`;
};
// list: a checklist that ticks itself off
const list = ({ items, ic, c = "g", cap: cp = "" }) => {
  const col = C[c], x0 = ic ? 104 : 54;
  return `${ic ? `<circle cx="56" cy="82" r="36" fill="${TINT[col]}"/>${icon(ic, 56, 82, col, 1.1)}` : ""}
    ${items.map((s, i) => { const y = 88 - (items.length - 1) * 15 + i * 30 - 8;
      return `<rect x="${x0}" y="${y - 12}" width="22" height="22" rx="6" fill="#fff" stroke="#cfd3da" stroke-width="2"/>${T(x0 + 32, y + 4, s, { size: fit(s, 312 - x0 - 32, 12.5) })}${q(i, `<path d="M${x0 + 5} ${y - 1}l5 5 8-9" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`)}`; }).join("")}
    ${cap(cp)}`;
};
// tiles: a row of letter tiles with one highlighted, and a word under it
const tiles = ({ letters, hl, word, c = "p", sub = "", cap: cp = "" }) => {
  const n = letters.length, w = Math.min(44, 260 / n - 6), gap = 6, total = n * w + (n - 1) * gap, x0 = (320 - total) / 2, col = C[c];
  return `${letters.map((l, i) => { const x = x0 + i * (w + gap), on = hl.includes(i);
      return `<rect x="${x}" y="36" width="${w}" height="${w + 8}" rx="10" fill="${on ? col : SOFT}" class="${on ? "c-pulse" : ""}"/>${T(x + w / 2, 36 + w / 2 + 12, l, { a: "middle", size: 22, w: 500, fill: on ? "#fff" : "#9aa1ab" })}`; }).join("")}
    ${q(0, T(160, 120, word, { a: "middle", size: fit(word, 296, 18), w: 400, fill: col }))}${sub ? q(1, T(160, 142, sub, { a: "middle", size: fit(sub, 300, 12.5), fill: "#5c6068" })) : ""}${cap(cp)}`;
};
// monitor: a small vital-signs panel, one number flagged
const monitor = ({ rows, cap: cp = "" }) => `<rect x="60" y="20" width="200" height="${rows.length * 30 + 16}" rx="12" fill="#0f1720"/>
  ${rows.map(([k, v, hot], i) => `${T(78, 46 + i * 30, k, { size: 12, fill: "#8fa0b3" })}${hot ? q(i, `<g class="c-blink">${T(242, 47 + i * 30, v, { a: "end", size: 18, w: 500, fill: "#ff6b5a" })}</g>`) : T(242, 47 + i * 30, v, { a: "end", size: 18, w: 500, fill: "#39ff7a" })}`).join("")}${cap(cp)}`;

const MOTIF = { hero, flow, compare, meter, list, tiles, monitor };
const draw = (label, spec) => svg(label, MOTIF[spec.m](spec));

/* ---------- one spec per tab: [scene, [tab0, tab1, …]] ---------- */
const SPEC = {
  /* lesson 1 */
  reserve: [
    { m: "meter", label: "Physiological reserve", min: 0, max: 100, zones: [[0, 30, "r"], [30, 60, "a"], [60, 100, "g"]], at: [24, "Older adult under stress", "r"], ticks: [[15, "Little"], [85, "Plenty"]], cap: "Fine at rest; little in hand when illness strikes" },
    { m: "compare", ic: "heart", l: ["Expected in shock", "HR 120"], r: ["On a beta-blocker, aged 80", "HR 80", "r"], cap: "Tachycardia may never come" },
    { m: "meter", label: "Temperature in an older adult", min: 34, max: 40, zones: [[34, 36, "b"], [36, 37.8, "g"], [37.8, 40, "r"]], at: [37.9, "37.8 °C or +1.1 °C = fever", "r"], ticks: [[36, "36"], [37.8, "37.8"], [40, "40"]], cap: "Under 36 °C with infection is a bad sign too" },
    { m: "compare", ic: "kidney", l: ["Creatinine", "1.0 mg/dL"], r: ["Woman of 85, 45 kg", "CrCl ≈ 30–35", "a"], cap: "Less muscle, less creatinine: dose on clearance" },
    { m: "compare", ic: "heart", l: ["Expected in MI", "Chest pain"], r: ["Often, in older people", "Breathless or tired", "r", "lungs"], cap: "Absent signs don't mean absent disease" },
  ],
  hidden: [
    { m: "hero", ic: "ecg", c: "r", chips: [["Breathless", "r"], ["Faint", "r"], ["Just tired", "r"]], cap: "ECG on every one of them" },
    { m: "hero", ic: "thermo", c: "a", chips: [["New confusion", "a"], ["A fall", "a"], ["Low temperature", "a"]], cap: "Sepsis without fever" },
    { m: "compare", ic: "stomach", l: ["What you feel", "Soft abdomen"], r: ["What you may find on CT", "Perforation", "r", "xray"], cap: "Worried? Image early" },
    { m: "hero", ic: "brain", c: "p", chips: [["Dizzy", "p"], ["Vomiting", "p"], ["Can't walk straight", "p"]], cap: "Think posterior stroke" },
    { m: "hero", ic: "lungs", c: "b", chips: [["Breathless", "b"], ["Fast heart rate", "b"], ["Faint", "b"]], cap: "Not just COPD or age" },
  ],
  urine: [
    { m: "meter", label: "Older women with bacteria in the urine, no infection", min: 0, max: 60, zones: [[0, 20, "a"], [20, 50, "r"]], at: [50, "Up to half in care homes", "r"], ticks: [[10, "1 in 10"], [20, "1 in 5"], [50, "1 in 2"]], cap: "Common, and not an infection" },
    { m: "list", ic: "urine", c: "a", items: ["Burning or frequency", "New incontinence", "Loin or suprapubic pain", "Sepsis, no other source"], cap: "Treat when these are present, not for confusion alone" },
    { m: "flow", steps: [["Pain · bladder", "a"], ["Drugs", "p"], ["Na · glucose · O₂", "b"], ["Chest · heart · brain", "r"]], cap: "Look everywhere before you settle on the urine" },
  ],
  gems: [
    { m: "tiles", letters: ["G", "E", "M", "S"], hl: [0], word: "Geriatric: their usual self", sub: "Walk, cook, manage money? Usual memory?" },
    { m: "tiles", letters: ["G", "E", "M", "S"], hl: [1], word: "Environment: home, and here", sub: "Stairs, food, neglect · noise and light in the ED", c: "t" },
    { m: "tiles", letters: ["G", "E", "M", "S"], hl: [2], word: "Medical: expect atypical", sub: "Every strip and bottle, including tonics", c: "r" },
    { m: "tiles", letters: ["G", "E", "M", "S"], hl: [3], word: "Social: who is around them", sub: "Carer, decisions, money, loneliness", c: "b" },
  ],
  diamond: [
    { m: "tiles", letters: ["D", "I", "A", "M", "O", "N", "D"], hl: [0, 1], word: "Diagnostics · Interventions", sub: "Read tests with age in mind · start low, go slow", c: "b" },
    { m: "tiles", letters: ["D", "I", "A", "M", "O", "N", "D"], hl: [2], word: "Advance wishes", sub: "What matters · who decides · any living will", c: "p" },
    { m: "tiles", letters: ["D", "I", "A", "M", "O", "N", "D"], hl: [3], word: "Medicines as the cause", sub: "Falls · confusion · low glucose · bleeding", c: "r" },
    { m: "tiles", letters: ["D", "I", "A", "M", "O", "N", "D"], hl: [4, 5], word: "Observation · Nursing", sub: "Short stay? Skin, fluids, food", c: "t" },
    { m: "tiles", letters: ["D", "I", "A", "M", "O", "N", "D"], hl: [6], word: "Discharge that will hold", sub: "Who's at home · teach-back · follow-up", c: "g" },
  ],
  /* lesson 2 */
  abcde: [
    { m: "tiles", letters: ["A", "B", "C", "D", "E"], hl: [0], word: "Dentures · neck · silent aspiration", c: "b" },
    { m: "meter", label: "SpO₂ target", min: 84, max: 100, zones: [[88, 92, "a"], [94, 98, "g"]], at: [90, "88–92% if they retain CO₂", "a"], ticks: [[88, "88"], [92, "92"], [94, "94"], [98, "98"]], cap: "94–98% for most; ask for NIV help early" },
    { m: "meter", label: "Shock index (heart rate ÷ systolic BP)", min: 0.4, max: 1.6, zones: [[0.4, 0.9, "g"], [0.9, 1, "a"], [1, 1.6, "r"]], at: [1.1, "Over 1: warning", "r"], ticks: [[0.5, "0.5"], [1, "1.0"], [1.5, "1.5"]], cap: "In trauma, systolic under 110 is hypotension" },
    { m: "hero", ic: "drop", c: "r", chips: [["Glucose under 70 mg/dL?", "r"], ["Their usual alertness", "p"], ["Anticoagulant?", "a"]], cap: "D: glucose, baseline, bleeding" },
    { m: "hero", ic: "thermo", c: "b", chips: [["Cold?", "b"], ["Pressure areas", "a"], ["Long lie: CK", "r"]], cap: "E: cold, skin, the long lie" },
  ],
  arrest: [
    { m: "meter", label: "Compression rate, per minute", min: 80, max: 140, zones: [[80, 100, "a"], [100, 120, "g"], [120, 140, "r"]], at: [110, "100–120 · 5–6 cm deep", "g"], ticks: [[100, "100"], [120, "120"]], cap: "Ribs may break: keep going" },
    { m: "flow", steps: [["High K⁺", "r"], ["Low glucose", "a"], ["Cold", "b"], ["Drugs", "p"]], cap: "Medicines and kidneys point to the cause" },
    { m: "meter", label: "Survival after in-hospital arrest", min: 0, max: 100, zones: [[0, 30, "r"], [30, 60, "a"], [60, 100, "g"]], at: [10, "Falls with frailty", "r"], ticks: [[10, "Very frail"], [80, "Fit"]], cap: "A reason to talk, not to decide for them" },
    { m: "flow", steps: [["What matters?", "p"], ["Explain honestly", "b"], ["Decide together", "t"], ["Record it", "g"]], cap: "Talk about CPR before it's needed" },
  ],
  lowslow: [
    { m: "flow", steps: [["250–500 mL", "b"], ["Look again", "a"], ["Repeat?", "b"], ["Vasopressor?", "r"]], cap: "Smaller boluses, reassessed" },
    { m: "compare", ic: "syringe", l: ["Usual adult dose", "Full dose"], r: ["Older adult", "Less, then wait", "a"], cap: "Slower circulation, longer effect" },
    { m: "flow", steps: [["Paracetamol", "g"], ["Small opioid dose", "a"], ["Nerve block", "t"]], cap: "Untreated pain causes delirium" },
    { m: "hero", ic: "clock", c: "r", chips: [["Antibiotics in the hour", "r"], ["STEMI: cath lab", "r"], ["Stroke: thrombolysis", "r"]], cap: "Age is no reason to delay" },
  ],
  /* lesson 3 */
  threeD: [
    { m: "hero", ic: "clock", c: "r", chips: [["Hours to days", "r"], ["Inattentive", "r"], ["Comes and goes", "r"]], cap: "Delirium is an emergency" },
    { m: "hero", ic: "brain", c: "p", chips: [["Months to years", "p"], ["Memory first", "p"], ["Attention spared early", "p"]], cap: "A sudden change isn't ‘their dementia’" },
    { m: "hero", ic: "moon", c: "b", chips: [["Low mood", "b"], ["Slowed", "b"], ["Poor effort", "b"]], cap: "Can look like hypoactive delirium" },
    { m: "compare", ic: "brain", l: ["Dementia, usually", "Steady"], r: ["“She's never like this”", "Delirium on top", "r", "warn"], cap: "The family's words are the key finding" },
  ],
  quiet: [
    { m: "hero", ic: "warn", c: "a", chips: [["Restless", "a"], ["Pulling at lines", "a"]], cap: "Easy to see; look for the cause first" },
    { m: "hero", ic: "bed", c: "r", chips: [["Quiet", "r"], ["Sleepy", "r"], ["‘Very cooperative’", "r"]], cap: "The most often missed" },
    { m: "flow", steps: [["Quiet by day", "b"], ["Agitated at night", "a"], ["Fluctuation", "r"]], cap: "Coming and going is itself a sign" },
  ],
  fourAT: [
    { m: "list", ic: "eye", c: "r", items: ["Clearly drowsy or agitated?", "Scores 4 straight away"], cap: "1 · Alertness" },
    { m: "list", ic: "doc", c: "b", items: ["Age", "Date of birth", "Place", "Current year"], cap: "2 · AMT4" },
    { m: "flow", steps: [["December", "p"], ["November", "p"], ["October", "p"], ["…seven or more?", "p"]], cap: "3 · Months backwards" },
    { m: "hero", ic: "family", c: "a", chips: [["Change in 2 weeks?", "a"], ["Still there today?", "a"]], cap: "4 · Acute change: ask family, scores 4" },
    { m: "meter", label: "4AT score", min: 0, max: 12, zones: [[0, 1, "g"], [1, 4, "a"], [4, 12, "r"]], at: [8, "4 or more: likely delirium", "r"], ticks: [[0, "0"], [1, "1"], [4, "4"], [12, "12"]], cap: "1–3: possible cognitive impairment" },
  ],
  causes: [
    { m: "flow", steps: [["Pain", "r"], ["Full bladder", "a"], ["Constipation", "b"]], cap: "Common, easy to fix, easy to miss" },
    { m: "hero", ic: "pill", c: "p", chips: [["Anticholinergics", "p"], ["Sedatives, opioids", "p"], ["Withdrawal", "p"]], cap: "New, stopped, or too much" },
    { m: "hero", ic: "lungs", c: "a", chips: [["Chest", "a"], ["Skin", "a"], ["Abdomen · urine", "a"]], cap: "Chest first, not just the urine" },
    { m: "monitor", rows: [["Sodium", "124", 1], ["Glucose mg/dL", "62", 1], ["SpO₂ %", "89", 1]], cap: "Sodium, glucose, calcium, oxygen" },
    { m: "hero", ic: "brain", c: "r", chips: [["Subdural", "r"], ["Stroke · seizure", "r"], ["MI", "r"]], cap: "Thiamine if they drink or are malnourished" },
  ],
  calm: [
    { m: "hero", ic: "family", c: "t", chips: [["Family at the bedside", "t"], ["Glasses · hearing aids", "t"], ["Clock and date", "t"]], cap: "Orient, in their own language" },
    { m: "list", ic: "walker", c: "g", items: ["Drink and eat", "Toilet", "Out of bed", "Remove tethers"], cap: "Look after the body" },
    { m: "hero", ic: "moon", c: "b", chips: [["Dim lights", "b"], ["Less noise", "b"], ["Group the checks", "b"]], cap: "Protect sleep" },
    { m: "compare", ic: "hand", l: ["Not first-line", "Restraints"], r: ["Only for danger", "Haloperidol 0.5 mg", "a", "pill"], cap: "Avoid haloperidol in Parkinson's or Lewy body" },
  ],
  capacity: [
    { m: "hero", ic: "chat", c: "b", chips: [["Simple words", "b"], ["Their language", "b"], ["In their own words?", "b"]], cap: "Understand" },
    { m: "hero", ic: "eye", c: "p", chips: [["It applies to me", "p"], ["If yes… if no…", "p"]], cap: "Appreciate" },
    { m: "hero", ic: "scales", c: "a", chips: [["Weigh it up", "a"], ["Unwise isn't incapable", "a"]], cap: "Weigh" },
    { m: "hero", ic: "hand", c: "t", chips: [["Speech", "t"], ["Writing", "t"], ["Gestures", "t"]], cap: "Communicate, by any means" },
    { m: "flow", steps: [["Best interests", "p"], ["With family", "b"], ["Record it", "g"], ["Reassess", "a"]], cap: "If not, for this decision, at this time" },
  ],
  /* lesson 4 */
  fall: [
    { m: "flow", steps: [["Faint?", "r"], ["New illness?", "a"], ["A drug?", "p"], ["A trip?", "x"]], cap: "Why did they fall?" },
    { m: "hero", ic: "clock", c: "a", chips: [["CK, kidneys", "a"], ["Pressure areas", "a"], ["Cold, dry, chest", "a"]], cap: "How long were they down?" },
    { m: "list", ic: "bone", c: "r", items: ["Head", "Neck", "Ribs", "Wrist · pelvis · hip"], cap: "What did they injure?" },
  ],
  trauma: [
    { m: "flow", steps: [["Head injury", "a"], ["On anticoagulant", "r"], ["CT within 8 h", "r"]], cap: "Subdurals can appear days later" },
    { m: "hero", ic: "bone", c: "p", chips: [["Fall from standing", "p"], ["C1–C2", "p"], ["Image if in doubt", "p"]], cap: "Older necks break easily" },
    { m: "meter", label: "Risk with each extra rib fracture", min: 0, max: 6, zones: [[0, 2, "a"], [2, 6, "r"]], at: [3, "3 or more: high risk", "r"], ticks: [[1, "1"], [3, "3"], [5, "5"]], cap: "Analgesia early, breathing exercises" },
    { m: "flow", steps: [["Short, rotated leg", "a"], ["Nerve block", "t"], ["Theatre in 36 h", "g"]], cap: "Hip fracture: block, then theatre" },
  ],
  ortho: [
    { m: "hero", ic: "bed", c: "b", chips: [["5 minutes flat", "b"], ["BP and HR", "b"]], cap: "Lie" },
    { m: "flow", steps: [["Stand, with help", "a"], ["1 minute", "b"], ["3 minutes", "b"]], cap: "Stay close: they may faint" },
    { m: "compare", ic: "heart", l: ["Lying", "138/80"], r: ["Standing, 1 min", "112/72", "r"], cap: "A drop of 20 systolic or 10 diastolic" },
    { m: "compare", ic: "ecg", l: ["BP falls, HR rises", "Expected"], r: ["BP falls, HR doesn't", "β-blocker or autonomic", "a"], cap: "Look at the heart rate too" },
  ],
  frailty: [
    { m: "meter", label: "Clinical Frailty Scale (usual self)", min: 1, max: 9, zones: [[1, 3.5, "g"], [3.5, 4.5, "a"], [4.5, 6.5, "a"], [6.5, 9, "r"]], at: [2, "1–3: fit", "g"], ticks: [[1, "1"], [3, "3"], [5, "5"], [7, "7"], [9, "9"]] },
    { m: "meter", label: "Clinical Frailty Scale (usual self)", min: 1, max: 9, zones: [[1, 3.5, "g"], [3.5, 4.5, "a"], [4.5, 6.5, "a"], [6.5, 9, "r"]], at: [4, "4: very mild frailty", "a"], ticks: [[1, "1"], [3, "3"], [5, "5"], [7, "7"], [9, "9"]] },
    { m: "meter", label: "Clinical Frailty Scale (usual self)", min: 1, max: 9, zones: [[1, 3.5, "g"], [3.5, 4.5, "a"], [4.5, 6.5, "a"], [6.5, 9, "r"]], at: [5.5, "5–6: needs help outside", "a"], ticks: [[1, "1"], [3, "3"], [5, "5"], [7, "7"], [9, "9"]] },
    { m: "meter", label: "Clinical Frailty Scale (usual self)", min: 1, max: 9, zones: [[1, 3.5, "g"], [3.5, 4.5, "a"], [4.5, 6.5, "a"], [6.5, 9, "r"]], at: [7.5, "7–8: dependent", "r"], ticks: [[1, "1"], [3, "3"], [5, "5"], [7, "7"], [9, "9"]] },
    { m: "meter", label: "Clinical Frailty Scale (usual self)", min: 1, max: 9, zones: [[1, 3.5, "g"], [3.5, 4.5, "a"], [4.5, 6.5, "a"], [6.5, 9, "r"]], at: [9, "9: terminally ill", "r"], ticks: [[1, "1"], [3, "3"], [5, "5"], [7, "7"], [9, "9"]] },
    { m: "flow", steps: [["CFS 5+", "a"], ["Start the conversation", "p"], ["Decide together", "g"]], cap: "It starts the talk; it doesn't decide the answer" },
  ],
  steadi: [
    { m: "list", ic: "chat", c: "b", items: ["Fallen in the past year?", "Unsteady?", "Worried about falling?"], cap: "Screen: any yes needs assessment" },
    { m: "meter", label: "Timed Up and Go, seconds", min: 0, max: 30, zones: [[0, 12, "g"], [12, 20, "a"], [20, 30, "r"]], at: [14, "12 s or more: higher risk", "a"], ticks: [[10, "10"], [12, "12"], [20, "20"]], cap: "Plus drugs, BP, eyes, feet and home" },
    { m: "flow", steps: [["Balance · strength", "g"], ["Fewer falls-risk drugs", "p"], ["Eyes · home", "b"]], cap: "Exercise has the best evidence" },
    { m: "compare", ic: "pill", l: ["Routine vitamin D", "Doesn't prevent falls"], r: ["Proven deficiency", "Treat on its merits", "g", "check"], cap: "The USPSTF recommends against routine use" },
  ],
  /* lesson 5 */
  cascade: [
    { m: "compare", ic: "pill", l: ["Usual dose, young adult", "Fine"], r: ["Same dose, aged 85", "Accumulates", "r"], cap: "Dose on creatinine clearance" },
    { m: "meter", label: "Regular medicines", min: 0, max: 15, zones: [[0, 5, "g"], [5, 10, "a"], [10, 15, "r"]], at: [11, "10+: high risk", "r"], ticks: [[5, "5"], [10, "10"]], cap: "Every extra drug adds risk" },
    { m: "flow", steps: [["Amlodipine", "p"], ["Ankle swelling", "a"], ["+ Furosemide", "p"], ["Fall", "r"]], cap: "A drug to treat a drug" },
    { m: "list", ic: "bottle", c: "a", items: ["Cough syrups", "Painkillers", "Sleeping tablets", "Tonics, ayurvedic, homoeopathic"], cap: "Ask for every strip and bottle" },
  ],
  beers: [
    { m: "hero", ic: "bottle", c: "r", chips: [["Chlorpheniramine", "r"], ["Amitriptyline", "r"], ["Trihexyphenidyl", "r"]], cap: "Anticholinergics: confusion, retention, falls" },
    { m: "hero", ic: "moon", c: "p", chips: [["Alprazolam", "p"], ["Clonazepam", "p"], ["Zolpidem", "p"]], cap: "Falls, fractures, confusion" },
    { m: "hero", ic: "drop", c: "r", chips: [["Glibenclamide", "r"], ["Glimepiride", "r"], ["Gliclazide", "r"]], cap: "Beers 2023: avoid all sulfonylureas" },
    { m: "hero", ic: "kidney", c: "a", chips: [["Diclofenac", "a"], ["Ibuprofen", "a"], ["Use paracetamol", "g"]], cap: "Bleeding, kidneys, heart failure" },
    { m: "flow", steps: [["Apixaban preferred", "g"], ["Don't start warfarin", "a"], ["No aspirin for prevention", "r"]], cap: "Choose anticoagulants carefully" },
    { m: "list", ic: "pill", c: "a", items: ["PPI beyond 8 weeks", "Antipsychotics in dementia", "Digoxin over 0.125 mg"], cap: "Others to review" },
  ],
  acb: [
    { m: "meter", label: "Anticholinergic burden score", min: 0, max: 6, zones: [[0, 3, "a"], [3, 6, "r"]], at: [3, "One score-3 drug = 3", "r"], ticks: [[1, "1"], [3, "3"], [5, "5"]], cap: "Amitriptyline, chlorpheniramine, oxybutynin…" },
    { m: "flow", steps: [["1", "a"], ["+ 1", "a"], ["+ 1", "a"], ["= 3", "r"]], cap: "Small scores add up" },
    { m: "list", ic: "warn", c: "r", items: ["Dry mouth, blurred vision", "Constipation, retention", "Fast heart rate", "Confusion"], cap: "Dry, blind, hot, red, mad, full" },
  ],
  hypo: [
    { m: "meter", label: "Capillary glucose, mg/dL", min: 30, max: 160, zones: [[30, 54, "r"], [54, 70, "a"], [70, 160, "g"]], at: [48, "Under 54: serious", "r"], ticks: [[54, "54"], [70, "70"], [140, "140"]], cap: "Check it in everyone confused, drowsy or fallen" },
    { m: "flow", steps: [["Can swallow? 15–20 g sugar", "g"], ["If not: 10% or 25% IV", "b"], ["Recheck in 15 min", "a"]], cap: "Avoid 50%: it damages veins" },
    { m: "flow", steps: [["Starchy food", "g"], ["10% dextrose drip", "b"], ["Glucose every 1–2 h", "a"]], cap: "Expect it to come back" },
    { m: "compare", ic: "clock", l: ["Insulin hypo", "Hours"], r: ["Sulfonylurea hypo", "A day or more", "r"], cap: "Observe 24 h; octreotide if it keeps recurring" },
  ],
  inr: [
    { m: "hero", ic: "pill", c: "r", chips: [["Metronidazole", "r"], ["Co-trimoxazole", "r"], ["Fluconazole", "r"]], cap: "Check the INR within a few days" },
    { m: "meter", label: "INR, no bleeding", min: 1, max: 12, zones: [[2, 3, "g"], [3, 10, "a"], [10, 12, "r"]], at: [10.5, "Over 10: oral vitamin K", "r"], ticks: [[2, "2"], [3, "3"], [10, "10"]], cap: "Above range: hold warfarin, recheck" },
    { m: "flow", steps: [["Hold warfarin", "a"], ["Vitamin K", "b"], ["Find the cause", "p"]], cap: "Minor bleeding" },
    { m: "flow", steps: [["4-factor PCC", "r"], ["IV vitamin K 5–10 mg", "b"], ["FFP if no PCC", "a"]], cap: "Major bleeding: reverse fast" },
  ],
  /* lesson 6 */
  abuse: [
    { m: "hero", ic: "warn", c: "r", chips: [["Inner arms, neck, torso", "r"], ["Patterned marks", "r"], ["Different ages", "r"]], cap: "Physical" },
    { m: "hero", ic: "chat", c: "p", chips: [["Fearful", "p"], ["Carer speaks for them", "p"]], cap: "Psychological" },
    { m: "hero", ic: "rupee", c: "a", chips: [["Pension taken", "a"], ["Property papers", "a"], ["Unpaid bills", "a"]], cap: "Financial" },
    { m: "hero", ic: "bed", c: "b", chips: [["Pressure sores", "b"], ["Thin, dry", "b"], ["Missed medicines", "b"]], cap: "Neglect" },
    { m: "hero", ic: "shield", c: "r", chips: [["Any non-consensual contact", "r"]], cap: "Sexual" },
  ],
  alone: [
    { m: "compare", ic: "family", l: ["With the carer", "Silent"], r: ["Seen alone", "Can speak", "g", "chat"], cap: "“We see everyone alone for part of the visit”" },
    { m: "list", ic: "chat", c: "b", items: ["Do you feel safe at home?", "Has anyone hurt you?", "Taken your money?"], cap: "Simple, direct questions" },
    { m: "hero", ic: "eye", c: "a", chips: [["Bruises · burns", "a"], ["Pressure sores", "a"], ["Does it fit the story?", "a"]], cap: "Examine fully, with consent" },
    { m: "hero", ic: "doc", c: "t", chips: [["Her exact words", "t"], ["Body map", "t"]], cap: "Record it" },
  ],
  india: [
    { m: "hero", ic: "home", c: "r", chips: [["Admit, or", "r"], ["another relative", "a"], ["a safe place", "g"]], cap: "Don't discharge into danger" },
    { m: "flow", steps: [["Injuries from assault?", "a"], ["Register an MLC", "r"], ["Inform the police", "k"]], cap: "Follow your hospital's medico-legal process" },
    { m: "hero", ic: "phone", c: "g", chips: [["Elderline", "g"], ["14567", "g"]], cap: "National helpline for senior citizens" },
    { m: "hero", ic: "scales", c: "p", chips: [["Maintenance tribunal", "p"], ["Abandonment is an offence", "p"]], cap: "Senior Citizens Act, 2007" },
  ],
  isar: [
    { m: "list", ic: "hand", c: "b", items: ["Needed help before?", "Need more help now?"], cap: "Questions 1–2" },
    { m: "hero", ic: "bed", c: "b", chips: [["A night in hospital", "b"], ["In the past 6 months?", "b"]], cap: "Question 3" },
    { m: "hero", ic: "eye", c: "b", chips: [["See well? (No = 1)", "b"], ["Serious memory problems?", "b"]], cap: "Questions 4–5" },
    { m: "meter", label: "ISAR score", min: 0, max: 6, zones: [[0, 2, "g"], [2, 6, "r"]], at: [3, "2 or more: higher risk", "r"], ticks: [[0, "0"], [2, "2"], [6, "6"]], cap: "Question 6: more than three medicines a day?" },
  ],
  boost: [
    { m: "hero", ic: "pill", c: "r", chips: [["Anticoagulants · insulin", "r"], ["10+ medicines", "r"]], cap: "Problem medicines · polypharmacy" },
    { m: "hero", ic: "brain", c: "p", chips: [["Mood", "p"], ["Memory", "p"]], cap: "Psychological" },
    { m: "hero", ic: "heart", c: "a", chips: [["Heart failure · COPD", "a"], ["Stroke · cancer", "a"]], cap: "Principal diagnosis" },
    { m: "hero", ic: "doc", c: "b", chips: [["Can they read it?", "b"], ["Their language?", "b"]], cap: "Poor health literacy" },
    { m: "hero", ic: "family", c: "t", chips: [["Who's at home?", "t"], ["Carers, home nursing", "t"]], cap: "Patient support" },
    { m: "flow", steps: [["Admitted in 6 months?", "a"], ["Surprise question?", "p"]], cap: "Prior hospitalisation · palliative care" },
  ],
  teach: [
    { m: "compare", ic: "chat", l: ["“Do you understand?”", "“Yes”"], r: ["“Tell me how you'll take it”", "Shows understanding", "g", "check"], cap: "Which one, when, how many, which stops" },
    { m: "list", ic: "warn", c: "r", items: ["Breathless lying flat", "Weight up 2 kg in 3 days", "More confused"], cap: "“What would make you come back?”" },
    { m: "hero", ic: "clock", c: "b", chips: [["Who · where · when", "b"], ["Phone number, on paper", "b"]], cap: "“When is your next appointment?”" },
  ],
  /* lesson 7 */
  who: [
    { m: "hero", ic: "clock", c: "p", chips: [["Would I be surprised", "p"], ["if they died this year?", "p"]], cap: "If not, start the conversation" },
    { m: "hero", ic: "walker", c: "a", chips: [["CFS 7+", "a"], ["Organ failure", "a"], ["Advanced cancer or dementia", "a"]], cap: "Severe frailty or advanced illness" },
    { m: "flow", steps: [["Repeated admissions", "a"], ["Weight loss", "a"], ["Less independent", "r"]], cap: "The pattern of the past year" },
    { m: "hero", ic: "chat", c: "t", chips: [["“No machines”", "t"], ["“Is she dying?”", "t"]], cap: "Invitations: take them" },
  ],
  remap: [
    { m: "tiles", letters: ["R", "E", "M", "A", "P"], hl: [0], word: "Reframe: things have changed" },
    { m: "tiles", letters: ["R", "E", "M", "A", "P"], hl: [1], word: "Expect emotion, and respond", sub: "Pause. Silence is fine.", c: "r" },
    { m: "tiles", letters: ["R", "E", "M", "A", "P"], hl: [2], word: "Map out what matters", sub: "What would she say matters most?", c: "b" },
    { m: "tiles", letters: ["R", "E", "M", "A", "P"], hl: [3], word: "Align with their values", sub: "Say back what you heard", c: "t" },
    { m: "tiles", letters: ["R", "E", "M", "A", "P"], hl: [4], word: "Propose a plan", sub: "Say what you will do, not just what you won't", c: "g" },
  ],
  law: [
    { m: "flow", steps: [["Adult with capacity", "p"], ["Two witnesses", "b"], ["Notary or gazetted officer", "g"]], cap: "Advance medical directive (2018, simplified 2023)" },
    { m: "flow", steps: [["Primary medical board", "b"], ["Secondary board", "b"], ["Family agrees", "g"]], cap: "Withholding or withdrawing life support" },
    { m: "list", ic: "doc", c: "t", items: ["The decision", "Who was involved", "Why", "Review if things change"], cap: "Record CPR decisions clearly" },
    { m: "hero", ic: "heart", c: "g", chips: [["Pain", "g"], ["Breathlessness", "g"], ["Family support", "g"]], cap: "Comfort care is always available" },
  ],
  comfort: [
    { m: "flow", steps: [["Paracetamol", "g"], ["Morphine 1–2.5 mg SC", "a"], ["Titrate", "b"]], cap: "Severe kidney failure: fentanyl instead" },
    { m: "hero", ic: "lungs", c: "b", chips: [["Morphine 1–2 mg", "b"], ["A fan on the face", "b"], ["O₂ only if it helps", "b"]], cap: "Breathlessness" },
    { m: "flow", steps: [["Pain · bladder · bowels?", "a"], ["Midazolam or haloperidol", "p"]], cap: "Terminal restlessness" },
    { m: "hero", ic: "bed", c: "t", chips: [["Reposition", "t"], ["Explain to the family", "t"], ["Glycopyrronium", "t"]], cap: "Noisy breathing" },
    { m: "hero", ic: "family", c: "p", chips: [["Stay", "p"], ["Pray, sing", "p"], ["Rituals", "p"]], cap: "The family" },
  ],
  fourM: [
    { m: "tiles", letters: ["M", "M", "M", "M"], hl: [0], word: "What Matters", sub: "Ask, record, let it guide", c: "p" },
    { m: "tiles", letters: ["M", "M", "M", "M"], hl: [1], word: "Medication", sub: "Age-friendly drugs only", c: "r" },
    { m: "tiles", letters: ["M", "M", "M", "M"], hl: [2], word: "Mentation", sub: "Delirium, dementia, depression", c: "b" },
    { m: "tiles", letters: ["M", "M", "M", "M"], hl: [3], word: "Mobility", sub: "Move safely every day", c: "g" },
  ],
};

/* pictures for each lesson's closing "rules" card (key lesson:rN) */
const RULES = {
  survey: [
    { m: "flow", steps: [["‘Weak’ · ‘fell’", "a"], ["ECG · glucose", "r"], ["Sepsis search", "r"]] },
    { m: "compare", ic: "heart", l: ["Normal for a 30-year-old", "BP 110"], r: ["Her usual: 160", "Shock?", "r"] },
    { m: "flow", steps: [["A to E", "r"], ["G · E · M · S", "p"], ["DIAMOND", "b"]] },
  ],
  resus: [
    { m: "compare", ic: "ecg", l: ["The number", "HR 80"], r: ["Against her usual", "Hidden shock", "r"] },
    { m: "flow", steps: [["Small step", "b"], ["Reassess", "a"], ["On time", "r"]] },
    { m: "meter", label: "Compressions per minute", min: 80, max: 140, zones: [[80, 100, "a"], [100, 120, "g"], [120, 140, "r"]], at: [110, "Same CPR at any age", "g"], ticks: [[100, "100"], [120, "120"]] },
  ],
  mind: [
    { m: "flow", steps: [["4AT", "p"], ["Repeat", "p"], ["Quiet counts", "r"]] },
    { m: "flow", steps: [["Pain · bladder", "a"], ["Drugs", "p"], ["Infection", "a"], ["Na · glucose · O₂", "b"]] },
    { m: "compare", ic: "pill", l: ["Pills first", "Worse"], r: ["People first", "Better", "g", "family"] },
  ],
  falls: [
    { m: "flow", steps: [["Why?", "r"], ["How long?", "a"], ["What injury?", "p"]] },
    { m: "flow", steps: [["Head injury", "a"], ["Anticoagulant", "r"], ["CT ≤ 8 h", "r"]] },
    { m: "flow", steps: [["CFS: usual self", "p"], ["Conversation", "b"], ["Exercise", "g"]] },
  ],
  meds: [
    { m: "hero", ic: "pill", c: "r", chips: [["Side effect?", "r"]] },
    { m: "list", ic: "warn", c: "r", items: ["Sulfonylureas", "Anticholinergics", "Benzodiazepines", "NSAIDs · aspirin"] },
    { m: "flow", steps: [["List", "b"], ["Weigh", "a"], ["Agree", "t"], ["Taper", "p"], ["Follow up", "g"]] },
  ],
  safety: [
    { m: "compare", ic: "family", l: ["With the carer", "Silent"], r: ["Seen alone", "Can speak", "g", "chat"] },
    { m: "hero", ic: "phone", c: "g", chips: [["Social work", "g"], ["MLC", "a"], ["Elderline 14567", "g"]] },
    { m: "flow", steps: [["ISAR", "b"], ["8Ps", "a"], ["Teach-back", "g"]] },
  ],
  eol: [
    { m: "hero", ic: "clock", c: "p", chips: [["Ask early", "p"]] },
    { m: "tiles", letters: ["R", "E", "M", "A", "P"], hl: [4], word: "Recommend clearly", c: "g" },
    { m: "tiles", letters: ["M", "M", "M", "M"], hl: [0, 1, 2, 3], word: "In every older patient", c: "p" },
  ],
};

export const SCENES = {};
Object.entries(SPEC).forEach(([name, tabs]) => tabs.forEach((sp, k) => { SCENES[`${name}:${k}`] = draw(`${name} ${k + 1}`, sp); }));
Object.entries(RULES).forEach(([lesson, tabs]) => tabs.forEach((sp, k) => { SCENES[`${lesson}:r${k}`] = draw(`${lesson} rule ${k + 1}`, sp); }));

/* AGLS has no facilitator room */
export const simRoom = () => "";

/* ---------- the older patient on a trolley or ward bed, seen from above, head to the left ----------
   "look" is how they look at the start ("grey" hair, "sweat", "lips" for cyanosis);
   each solved step adds its "kit" to the bedside. */
const TV = (label, body) => `<svg class="scene-svg" viewBox="0 0 320 120" role="img" aria-label="${esc(label)}">${body}</svg>`;
const limb = (d, w, skin) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${skin}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tag = (x, y, s, fill, color = INK) => `<g class="br-in"><rect x="${x}" y="${y}" width="${s.length * 4.6 + 12}" height="14" rx="4" fill="${fill}" stroke="${INK}" stroke-width="1.2"/><text x="${x + (s.length * 4.6 + 12) / 2}" y="${y + 10}" text-anchor="middle" font-family="Jost,sans-serif" font-size="7" fill="${color}">${esc(s)}</text></g>`;

export function wardBed(pc, step, rr) {
  const period = rr ? (60 / rr).toFixed(2) : 3.5, done = step >= pc.steps.length;
  const kit = new Set(pc.steps.slice(0, step).flatMap(x => x.kit || []));
  const look = new Set(pc.look || []), skin = SKIN;
  const hair = look.has("grey") ? "#c9ccd1" : "#2f2622";
  const lips = look.has("lips") && !kit.has("mask") && !done, sweat = look.has("sweat") && !kit.has("glucose");
  const cprNow = pc.steps[step]?.vitals?.HR?.[0] === 0;
  const half = (cls, d) => `<g class="${cls}"><path d="${d}" fill="${skin}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></g>`;
  const hipRot = pc.id === "kamala" && step >= 5;
  return `<div class="bedside topview ward" style="--rr:${cprNow ? 999 : period}s">${TV(`${pc.title} seen from above in bed`, `
    <rect x="10" y="12" width="304" height="96" rx="10" fill="#dfe6ee"/>
    <rect x="16" y="18" width="292" height="84" rx="8" fill="#fbfcfe" stroke="#cfd5de" stroke-width="1.2"/>
    <rect x="20" y="36" width="34" height="48" rx="10" fill="#eef2f7" stroke="#d5dbe4" stroke-width="1.2"/>
    <path d="M156 22H300C305 22 306 26 306 30V90C306 94 305 98 300 98H156Z" fill="#cfe0f0" stroke="${INK}" stroke-width="1.4"/>
    <path d="M180 24C186 48 186 72 180 96M214 24C220 48 220 72 214 96M248 24C254 48 254 72 248 96" fill="none" stroke="#b6cde4" stroke-width="1.2"/>
    ${limb("M84 40C102 32 124 28 150 28L166 30", 8, skin)}${limb("M84 80C102 88 124 92 150 92L166 90", 8, skin)}
    <ellipse cx="170" cy="30" rx="6" ry="5" fill="${skin}" stroke="${INK}" stroke-width="1.6"/><ellipse cx="170" cy="90" rx="6" ry="5" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>
    <path d="M300 40c6 0 8 4 8 8s-2 8-8 8" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>
    ${hipRot ? `<path d="M290 70c8 2 10 8 6 12s-10 4-12 0" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>` : `<path d="M300 64c6 0 8 4 8 8s-2 8-8 8" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>`}
    ${half("tv-l", "M80 60V44C80 38 86 36 96 36H128C138 36 146 40 148 46V60Z")}
    ${half("tv-r", "M80 60V76C80 82 86 84 96 84H128C138 84 146 80 148 74V60Z")}
    <path d="M128 40C140 44 152 46 152 60C152 74 140 76 128 80" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>
    <path d="M150 40C160 38 166 40 166 46V74C166 80 160 82 150 80" fill="#c8b6d8" stroke="${INK}" stroke-width="1.4"/>
    <path d="M86 60H126" stroke="${RIB}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M94 50q4-2 8 0M94 70q4 2 8 0M112 48q4-2 8 0M112 72q4 2 8 0" fill="none" stroke="${RIB}" stroke-width="1.1"/>
    <ellipse cx="44" cy="60" rx="17" ry="15" fill="${skin}" stroke="${INK}" stroke-width="2"/>
    <path d="M29 50C27 58 27 62 29 70C32 76 37 77 40 75C34 68 34 52 40 45C36 43 31 45 29 50Z" fill="${hair}" stroke="#a8acb2" stroke-width="1"/>
    <circle cx="27" cy="60" r="5" fill="${hair}" stroke="#a8acb2" stroke-width="1"/>
    <path d="M48 54h4M48 66h4" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/><path d="M54 58q4 2 0 4" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M38 50q3 2 6 1M38 70q3-2 6-1" fill="none" stroke="#c9a493" stroke-width="1"/>
    ${lips ? `<path d="M57 55C62 56 63 64 57 65C59 62 59 58 57 55Z" fill="#7a8ad6" stroke="${INK}" stroke-width="1"/>` : `<path d="M57 57v6" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>`}
    ${sweat ? `<g class="sweat" fill="#8cc6ee" stroke="#4d8fc2" stroke-width=".8"><path d="M34 42c2 3 3 5 0 6-3-1-2-3 0-6z"/><path d="M52 44c2 3 3 5 0 6-3-1-2-3 0-6z"/><path d="M110 36c2 3 3 5 0 6-3-1-2-3 0-6z"/></g>` : ""}
    ${kit.has("glasses") ? `<g class="br-in"><circle cx="49" cy="54" r="4" fill="none" stroke="${INK}" stroke-width="1.4"/><circle cx="49" cy="66" r="4" fill="none" stroke="${INK}" stroke-width="1.4"/><path d="M49 58v4" stroke="${INK}" stroke-width="1.2"/></g>` : ""}
    ${kit.has("mask") ? `<g class="br-in"><ellipse cx="52" cy="60" rx="9" ry="11" fill="#e9f6ff" fill-opacity=".85" stroke="${INK}" stroke-width="1.6"/><path d="M60 64C68 70 68 96 74 108" fill="none" stroke="#7fbce8" stroke-width="2.4"/></g>` : ""}
    ${kit.has("leads") ? `<g class="br-in"><circle cx="92" cy="46" r="3" fill="#fff" stroke="${INK}" stroke-width="1.2"/><circle cx="92" cy="74" r="3" fill="#fff" stroke="${INK}" stroke-width="1.2"/><circle cx="138" cy="74" r="3" fill="#fff" stroke="${INK}" stroke-width="1.2"/><path d="M92 43C88 30 80 22 70 14M92 71C84 60 80 40 72 14" fill="none" stroke="#c94b4b" stroke-width="1" opacity=".7"/></g>` : ""}
    ${kit.has("iv") || kit.has("glucose") || kit.has("abx") ? `<g class="br-in"><path d="M134 90C150 104 190 110 214 116" fill="none" stroke="#7fbce8" stroke-width="2"/><rect x="130" y="88" width="9" height="6" rx="1.5" fill="#fff" stroke="${INK}" stroke-width="1.2"/></g>
      ${tag(184, 104, kit.has("glucose") ? (kit.has("glucose2") ? "DEXTROSE ↑" : "10% DEXTROSE") : "SALINE 250 mL", kit.has("glucose") ? "#fde3b8" : "#e3f1fb")}` : ""}
    ${kit.has("abx") ? tag(184, 2, "ANTIBIOTIC", "#f6d38b") : ""}
    ${kit.has("ct") ? tag(126, 2, "CT HEAD ✓", "#e4ecf6") : ""}
    ${kit.has("block") ? `<g class="br-in"><path d="M196 78l14-10" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><circle cx="196" cy="78" r="2" fill="${TEAL}"/></g>${tag(116, 104, "NERVE BLOCK", "#e3f4f1")}` : ""}
    ${kit.has("family") ? `<g class="br-in"><circle cx="40" cy="112" r="0"/><rect x="252" y="2" width="58" height="14" rx="7" fill="#efe7ff" stroke="${INK}" stroke-width="1.2"/><text x="281" y="12" text-anchor="middle" font-family="Jost,sans-serif" font-size="7" fill="${PURPLE}">FAMILY HERE</text></g>` : ""}
    ${kit.has("stop") ? `<g class="br-in">${tag(260, 104, "MEDS ✓", "#fdecea", RED)}</g>` : ""}
    ${kit.has("talk") ? `<g class="br-in"><path d="M180 30h60v18h-36l-8 7v-7h-16z" fill="#fff" stroke="${INK}" stroke-width="1.3"/><text x="210" y="42" text-anchor="middle" font-family="Jost,sans-serif" font-size="7.5" fill="${INK}">What matters?</text></g>` : ""}
    ${kit.has("spoon") ? tag(176, 2, "HAND FEEDING", "#e3f4ea", GREEN) : ""}
    ${cprNow ? `<g class="c-pulse" style="transform-origin:112px 60px"><rect x="98" y="48" width="28" height="24" rx="8" fill="#5a7fb5" opacity=".85"/></g>${tag(176, 2, "CPR IN PROGRESS", "#fdecea", RED)}` : ""}
    <text x="22" y="11" font-family="Jost,sans-serif" font-size="9.5" fill="${done ? GREEN : RED}">${done ? "Settled" : step === 0 ? "Just arrived" : cprNow ? "No pulse" : `RR ${rr || "?"}`}</text>`)}</div>`;
}
/* the main case uses the same bed */
export const bedside = (step, rr) => wardBed(CASE, step, rr);
