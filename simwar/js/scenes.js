/* Large looping scenes, one per lesson tab: the picture teaches the point.
   Each is an SVG (viewBox 320x180) animated with CSS classes from scenes.css. */
const INK = "#16171a", RED = "#d9402e", SOFT = "#f3c2bb", GREEN = "#1f7a4d", SKIN = "#f6e3d6";
const svg = (label, body) => `<svg class="scene-svg" viewBox="0 0 320 180" role="img" aria-label="${label}">${body}</svg>`;

/* side profile of a head with the airway, reused by the airway scenes */
/* side-on cut through the head, facing right: the airway runs from the mouth to the back of the throat,
   then down the front of the neck. "inside" is drawn in head coordinates (mirrored), "outside" as is. */
const head = (inside = "", outside = "") => `<g transform="translate(190 0) scale(-1 1)">
  <path d="M92 30c-30 0-50 22-50 50 0 10 4 16 2 24l-10 16h14v14c0 7 5 11 11 11h16v24h80V86c0-32-28-56-63-56z" fill="${SKIN}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M60 112C74 108 90 108 100 116" fill="none" stroke="${RIB}" stroke-width="2" stroke-linecap="round"/>
  <path d="M50 127C68 126 90 122 100 131C107 138 103 152 100 170" fill="none" stroke="${SOFT}" stroke-width="10" stroke-linecap="round"/>
  <path d="M118 128C120 142 120 156 120 170" fill="none" stroke="${RIB}" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  ${inside}</g>${outside}`;


/* a real front-view thorax: neck, shoulders, collarbones, sternum, chest muscles, ribs, costal margins.
   Drawn around x = 0, y = 0..180; place it with translate/scale. */
const RIB = "#d9b39f";
const torso = (x, y = 0, k = 1, cls = "") => `<g transform="translate(${x} ${y}) scale(${k})"><g class="torso ${cls}">
  <path d="M-15 2C-15 14-16 23-19 31C-34 37-58 38-70 47C-81 56-83 71-79 87L-77 93C-71 112-67 133-63 150C-61 160-62 170-64 180H64C62 170 61 160 63 150C67 133 71 112 77 93L79 87C83 71 81 56 70 47C58 38 34 37 19 31C16 23 15 14 15 2Z" fill="${SKIN}"/><path d="M-15 2C-15 14-16 23-19 31C-34 37-58 38-70 47C-81 56-83 71-79 87L-77 93C-71 112-67 133-63 150C-61 160-62 170-64 180H64C62 170 61 160 63 150C67 133 71 112 77 93L79 87C83 71 81 56 70 47C58 38 34 37 19 31C16 23 15 14 15 2" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
  <g fill="none" stroke="${RIB}" stroke-width="1.5" stroke-linecap="round">
    <path d="M-10 60C-28 60-48 62-64 70M10 60C28 60 48 62 64 70"/>
    <path d="M-10 102C-26 104-46 108-62 116M10 102C26 104 46 108 62 116"/>
    <path d="M-8 116C-24 120-42 126-58 134M8 116C24 120 42 126 58 134" opacity=".7"/>
    <path d="M0 112V168" opacity=".6"/>
  </g>
  <g fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round">
    <path d="M-6 40C-22 42-40 37-60 46M6 40C22 42 40 37 60 46"/>
    <path d="M-6 40Q0 44 6 40"/>
    <path d="M0 45V100M-4 100L0 108L4 100"/>
    <path d="M-5 88C-22 93-46 91-63 76M5 88C22 93 46 91 63 76"/>
    <path d="M-77 93C-70 88-66 80-66 68M77 93C70 88 66 80 66 68" opacity=".7"/>
    <path d="M0 108C-16 116-38 127-56 133M0 108C16 116 38 127 56 133"/>
  </g>
  <circle cx="-34" cy="83" r="2.4" fill="#b98a78"/><circle cx="34" cy="83" r="2.4" fill="#b98a78"/>
  <ellipse cx="0" cy="160" rx="2.2" ry="3.4" fill="none" stroke="${INK}" stroke-width="1.5"/>
</g></g>`;

export const SCENES = {
  /* ---------- the approach ---------- */
  "approach:0": svg("Scanning the scene for danger, then a green tick", `
    <rect x="30" y="120" width="260" height="8" rx="4" fill="#eceef1"/>
    <path d="M200 120l18-32 18 32z" fill="#ffd36b" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M218 100v8M218 113v1" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <g class="s-scan"><circle cx="0" cy="0" r="26" fill="none" stroke="${INK}" stroke-width="3"/><path d="M18 18l18 18" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>
    <g class="s-tick"><circle cx="270" cy="54" r="22" fill="${GREEN}"/><path d="M260 54l7 7 13-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g class="s-glove"><path d="M70 150v-40c0-6 8-6 8 0v24-34c0-6 8-6 8 0v34-38c0-6 8-6 8 0v38-32c0-6 8-6 8 0v44c0 14-8 22-20 22h-4c-8 0-14-6-16-14l-8-16c-3-6 4-10 8-5z" fill="#cfe4ff" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></g>`),
  "approach:1": svg("Speech bubbles: are you all right, and a reply", `
    <circle cx="70" cy="92" r="20" fill="${SKIN}" stroke="${INK}" stroke-width="2.4"/><path d="M50 150c0-22 40-22 40 0" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <rect x="196" y="132" width="110" height="26" rx="10" fill="#eceef1"/><circle cx="232" cy="118" r="15" fill="${SKIN}" stroke="${INK}" stroke-width="2.4"/>
    <g class="s-bub b1"><path d="M96 34h108a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12h-80l-14 12v-12h-14a12 12 0 0 1-12-12V46a12 12 0 0 1 12-12z" fill="${INK}"/><text x="150" y="61" text-anchor="middle" font-family="Jost,sans-serif" font-size="15" fill="#fff">Are you all right?</text></g>
    <g class="s-bub b2"><path d="M228 66h74a10 10 0 0 1 10 10v12a10 10 0 0 1-10 10h-56l-10 9v-9h-8a10 10 0 0 1-10-10V76a10 10 0 0 1 10-10z" fill="${GREEN}"/><text x="265" y="87" text-anchor="middle" font-family="Jost,sans-serif" font-size="12" fill="#fff">I can't breathe…</text></g>
    <g class="s-tags"><text x="160" y="172" text-anchor="middle" font-family="Jost,sans-serif" font-size="12" fill="${GREEN}">Talking: airway open · breathing · brain perfused</text></g>`),
  "approach:2": svg("A phone ringing to call for help", `
    <rect x="128" y="40" width="64" height="112" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.6"/><rect x="138" y="54" width="44" height="72" rx="4" fill="#fdf1ef"/>
    <text x="160" y="86" text-anchor="middle" font-family="Jost,sans-serif" font-size="13" font-weight="500" fill="${RED}">CODE</text><text x="160" y="104" text-anchor="middle" font-family="Jost,sans-serif" font-size="13" font-weight="500" fill="${RED}">BLUE</text>
    <g class="s-ring"><path d="M106 70c-8 10-8 30 0 40M92 60c-14 16-14 44 0 60M214 70c8 10 8 30 0 40M228 60c14 16 14 44 0 60" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/></g>
    <g class="s-team"><circle cx="40" cy="120" r="10" fill="${INK}"/><circle cx="64" cy="120" r="10" fill="${INK}" opacity=".7"/><circle cx="256" cy="120" r="10" fill="${INK}" opacity=".7"/><circle cx="280" cy="120" r="10" fill="${INK}"/></g>`),

  /* ---------- A: airway ---------- */
  "airway:0": svg("Patient lying on his back, side view. Snoring: the head is flexed and the tongue falls back against the throat. Then head tilt and chin lift: the forehead is pushed back, the chin lifted, and the tongue comes off the airway", `
    <path d="M100 99H160V134H100Z" fill="#f3d3bf" stroke="#22252b" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M100 120C120 118 140 118 160 120" fill="none" stroke="#cfe8fb" stroke-width="9" stroke-linecap="round"/>
    <path d="M152 134V104C170 92 200 88 236 92C262 94 290 96 316 98V134Z" fill="#f3d3bf" stroke="#22252b" stroke-width="2.4" stroke-linejoin="round"/>
    <g class="s-block"><g transform="translate(88 112) rotate(7 -32 22)"><path d="M-36 22C-48 10-48-14-30-27C-20-35-6-37 4-35L10-37C13-40 15-45 17-50L22-42L25-40C27-40 28-38 27-36C29-36 31-36 31-34C34-33 37-31 39-27C41-23 39-19 34-18C28-14 22-6 18 4L14 22Z" fill="#f3d3bf" stroke="#22252b" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M-8-8C-2-10 2-4-2 2C-5 6-10 4-10 0" fill="none" stroke="#22252b" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M3-30C6-28 9-28 11-30" fill="none" stroke="#22252b" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M28-34C24-24 18-14 12-4C8 6 10 14 20 16" fill="none" stroke="#cfe8fb" stroke-width="9" stroke-linecap="round"/><path d="M10 -14C14 -8 16 -2 14 4" fill="none" stroke="#e5484d" stroke-width="11" stroke-linecap="round"/></g></g>
    <g class="s-fix"><g transform="translate(88 112) rotate(-16 -32 22)"><path d="M-36 22C-48 10-48-14-30-27C-20-35-6-37 4-35L10-37C13-40 15-45 17-50L22-42L25-40C27-40 28-38 27-36C29-36 31-36 31-34C34-33 37-31 39-27C41-23 39-19 34-18C28-14 22-6 18 4L14 22Z" fill="#f3d3bf" stroke="#22252b" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M-8-8C-2-10 2-4-2 2C-5 6-10 4-10 0" fill="none" stroke="#22252b" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M3-30C6-28 9-28 11-30" fill="none" stroke="#22252b" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M28-34C24-24 18-14 12-4C8 6 10 14 20 16" fill="none" stroke="#cfe8fb" stroke-width="9" stroke-linecap="round"/><path d="M18 -24C22 -20 24 -16 24 -12" fill="none" stroke="#e5484d" stroke-width="11" stroke-linecap="round"/></g></g>
    <rect x="6" y="134" width="308" height="14" rx="6" fill="#e6e8ec"/>
    <g class="s-block"><g class="s-z"><text x="150" y="58" font-family="Jost,sans-serif" font-size="26" fill="#22252b">z</text><text x="170" y="42" font-family="Jost,sans-serif" font-size="20" fill="#22252b">z</text><text x="186" y="28" font-family="Jost,sans-serif" font-size="15" fill="#22252b">z</text></g>
    <text x="14" y="172" font-family="Jost,sans-serif" font-size="13" fill="#e5484d">Tongue falls back: snoring</text></g>
    <g class="s-fix">
    <path d="M48 32C50 40 52 46 54 52" stroke="#1f9d68" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M47 46l7 8 5-10" fill="none" stroke="#1f9d68" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M116 100C115 94 114 88 112 80" stroke="#1f9d68" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M106 86l6-7 7 6" fill="none" stroke="#1f9d68" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="62" y="34" font-family="Jost,sans-serif" font-size="12" fill="#1f9d68">Forehead back</text>
    <text x="124" y="80" font-family="Jost,sans-serif" font-size="12" fill="#1f9d68">Chin up</text>
    <text x="14" y="172" font-family="Jost,sans-serif" font-size="13" fill="#1f9d68">Head tilt · chin lift: airway open</text></g>`),
  "airway:1": svg("Gurgling: bubbles of fluid in the airway, cleared with suction under direct vision", head(`
    <g class="s-clear"><g class="s-bubbles"><circle cx="100" cy="160" r="5" fill="#9fd6ff" stroke="${INK}" stroke-width="1.5"/><circle cx="103" cy="146" r="6" fill="#9fd6ff" stroke="${INK}" stroke-width="1.5"/><circle cx="98" cy="134" r="4" fill="#9fd6ff" stroke="${INK}" stroke-width="1.5"/><circle cx="84" cy="128" r="5" fill="#9fd6ff" stroke="${INK}" stroke-width="1.5"/></g></g>`, `
    <g class="s-suction"><path d="M310 30C286 30 268 42 252 62L204 110L150 127" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M310 30C286 30 268 42 252 62L204 110L150 127" fill="none" stroke="#e7f2fa" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M296 31C276 34 264 44 252 60" fill="none" stroke="#5a6b80" stroke-width="5" stroke-linecap="round"/><text x="196" y="160" font-family="Jost,sans-serif" font-size="14" fill="${GREEN}">Suction under vision</text></g>`)),
  "airway:2": svg("Stridor: the upper airway narrows and a high-pitched noise appears", head(`
    <path class="s-narrow" d="M104 138C104 146 102 154 100 162" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`, `
    <path class="s-squeal" d="M190 70l8-10 8 10 8-10 8 10 8-10 8 10 8-10 8 10 8-10 8 10" fill="none" stroke="${RED}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" pathLength="100"/>
    <text x="312" y="150" text-anchor="end" font-family="Jost,sans-serif" font-size="14" fill="${RED}">Call senior help early</text>`)),
  "airway:3": svg("Silence with a see-saw: chest sucks in while the abdomen pushes out", `
    <rect x="18" y="140" width="292" height="8" rx="4" fill="#e6e8ec"/>
    <g class="s-chest"><path d="M70 141V124C82 108 106 100 132 99C150 98 164 101 180 109V141Z" fill="${SKIN}"/><path d="M70 124C82 108 106 100 132 99C150 98 164 101 180 109" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/></g>
    <g class="s-belly"><path d="M174 141V108C200 104 232 110 256 127V141Z" fill="${SKIN}"/><path d="M178 108C202 104 232 110 256 127" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/></g>
    <path d="M250 141V127C272 127 292 128 306 131V141Z" fill="${SKIN}"/><path d="M252 127C272 127 292 128 306 131V140" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M60 132L72 126" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M30 120C30 106 40 98 52 98L54 92L58 99C66 102 72 110 72 120C72 128 68 134 62 140H38C33 134 30 128 30 120Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M44 108Q48 106 50 109" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M110 130C140 134 164 132 186 126" fill="none" stroke="${RIB}" stroke-width="1.6" stroke-linecap="round"/>
    <g class="s-arrA" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M122 62V86M115 79L122 86L129 79"/></g>
    <g class="s-arrB" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M218 94V68M211 75L218 68L225 75"/></g>
    <text x="122" y="54" text-anchor="middle" font-family="Jost,sans-serif" font-size="12" fill="${INK}">chest sucks in</text>
    <text x="232" y="58" text-anchor="middle" font-family="Jost,sans-serif" font-size="12" fill="${INK}">abdomen pushes out</text>
    <g class="s-flash"><text x="160" y="26" text-anchor="middle" font-family="Jost,sans-serif" font-size="18" font-weight="500" fill="${RED}">No air moving</text></g>
    <text x="160" y="168" text-anchor="middle" font-family="Jost,sans-serif" font-size="12" fill="${INK}">See-saw breathing: complete obstruction</text>`),

  /* ---------- B: breathing ---------- */
  "breathing:0": svg("Look: the chest rising and falling fast", `
    ${torso(112, 0, 1, "s-breathe")}
    <g class="s-expand" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M26 96H12M18 90L12 96L18 102"/><path d="M198 96H212M206 90L212 96L206 102"/></g>
    <rect x="222" y="54" width="84" height="64" rx="14" fill="${INK}"/><text x="264" y="78" text-anchor="middle" font-family="Jost,sans-serif" font-size="11" fill="#b8bcc6">RR / min</text>
    <text class="s-count" x="264" y="106" text-anchor="middle" font-family="Jost,sans-serif" font-size="30" fill="#ff7a66">30</text>
    <text x="264" y="140" text-anchor="middle" font-family="Jost,sans-serif" font-size="12" fill="${INK}">Normal 12–20</text>
    <text x="264" y="156" text-anchor="middle" font-family="Jost,sans-serif" font-size="12" fill="${RED}">Fast = early warning</text>`),
  "breathing:1": svg("Listen: stethoscope moving over the chest, wheeze trace", `
    ${torso(104, 0, 1, "s-breathe slow")}
    <g class="s-steth"><path d="M74 102C74 60 150 28 206 52" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="74" cy="104" r="10" fill="#cfd3da" stroke="${INK}" stroke-width="2.4"/><circle cx="74" cy="104" r="4" fill="#9aa1ab"/></g>
    <path class="s-wheeze" d="M214 92q6-14 12 0t12 0 12 0 12 0 12 0 12 0 12 0" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round" pathLength="100"/>
    <text x="222" y="126" font-family="Jost,sans-serif" font-size="13" fill="${RED}">wheeze</text>
    <text x="222" y="144" font-family="Jost,sans-serif" font-size="12" fill="${INK}">Both sides,</text><text x="222" y="160" font-family="Jost,sans-serif" font-size="12" fill="${INK}">front and back</text>`),
  "breathing:2": svg("Feel: percussion over the chest, dull versus resonant", `
    ${torso(104, 0, 1)}
    <circle class="s-ripple" cx="138" cy="112" r="9" fill="none" stroke="${RED}" stroke-width="2"/>
    <g class="s-tap"><rect x="118" y="106" width="42" height="11" rx="5.5" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M140 62V102" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>
    <text x="226" y="62" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Dull:</text><text x="226" y="78" font-family="Jost,sans-serif" font-size="13" fill="${INK}">fluid</text><text x="226" y="106" font-family="Jost,sans-serif" font-size="13" fill="${RED}">Hyper-resonant:</text><text x="226" y="122" font-family="Jost,sans-serif" font-size="13" fill="${RED}">pneumothorax</text>`),

  /* ---------- C: circulation ---------- */
  "circulation:0": svg("Look: skin turning pale and mottled", `
    <path d="M120 160v-60c0-10 14-10 14 0v20-40c0-10 14-10 14 0v40-46c0-10 14-10 14 0v46-38c0-10 14-10 14 0v54c0 22-14 34-32 34h-8c-12 0-20-8-24-18z" class="s-pale" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <g class="s-mottle"><circle cx="150" cy="130" r="5" fill="#b9a3c8"/><circle cx="168" cy="140" r="4" fill="#b9a3c8"/><circle cx="140" cy="146" r="4" fill="#b9a3c8"/><circle cx="176" cy="122" r="3" fill="#b9a3c8"/></g>
    <g class="s-drip"><path d="M240 60c-10 16-14 24-14 30a14 14 0 0 0 28 0c0-6-4-14-14-30z" fill="${RED}"/></g>
    <text x="214" y="130" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Pale · sweaty</text><text x="214" y="146" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Any bleeding?</text>`),
  "circulation:1": svg("Feel: press a fingertip, colour takes four seconds to return", `
    <rect class="s-nail" x="96" y="60" width="70" height="90" rx="30" stroke="${INK}" stroke-width="2.4"/>
    <g class="s-press"><path d="M110 10h42v36c0 8-6 12-12 12h-18c-6 0-12-4-12-12z" fill="#fff" stroke="${INK}" stroke-width="2.4"/></g>
    <rect x="200" y="60" width="96" height="70" rx="14" fill="${INK}"/><text x="248" y="82" text-anchor="middle" font-family="Jost,sans-serif" font-size="11" fill="#b8bcc6">refill time</text>
    <text class="s-crt" x="248" y="116" text-anchor="middle" font-family="Jost,sans-serif" font-size="28" fill="#ff7a66"></text>
    <text x="200" y="152" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Over 2 s is slow</text>`),
  "circulation:2": svg("Measure: heart rate climbs first, blood pressure falls late", `
    <path d="M30 150h270M30 30v120" stroke="#cfd3da" stroke-width="2"/>
    <path class="s-hr" d="M30 110C90 106 130 80 170 60S260 40 300 36" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round" pathLength="100"/>
    <path class="s-bp" d="M30 70C110 70 180 72 220 84S270 120 300 132" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" pathLength="100"/>
    <text x="236" y="30" font-family="Jost,sans-serif" font-size="13" fill="${RED}">Heart rate ↑</text><text x="236" y="146" font-family="Jost,sans-serif" font-size="13" fill="${INK}">BP ↓ (late)</text>`),

  /* ---------- D: disability ---------- */
  "disability:0": svg("AVPU: Alert, Voice, Pain, Unresponsive lighting up in turn", `
    ${["A", "V", "P", "U"].map((l, i) => `<g class="s-avpu a${i}"><rect x="${32 + i * 68}" y="54" width="56" height="64" rx="16"/><text x="${60 + i * 68}" y="97" text-anchor="middle" font-family="Jost,sans-serif" font-size="30">${l}</text></g>`).join("")}
    <text class="s-warn" x="160" y="152" text-anchor="middle" font-family="Jost,sans-serif" font-size="15" fill="${RED}">P or U: the airway may be at risk</text>`),
  "disability:1": svg("Pupils: a torch shines and the pupil constricts", `
    <path d="M40 90c26-38 60-54 100-54s74 16 100 54c-26 38-60 54-100 54S66 128 40 90z" fill="#fff" stroke="${INK}" stroke-width="2.4"/>
    <circle cx="140" cy="90" r="34" fill="#7aa6c9" stroke="${INK}" stroke-width="2.4"/><circle class="s-pupil" cx="140" cy="90" r="18" fill="${INK}"/>
    <g class="s-torch"><rect x="250" y="120" width="56" height="16" rx="6" fill="${INK}" transform="rotate(-25 278 128)"/><path d="M250 118 176 96 186 120z" fill="#fff3b0" opacity=".85"/></g>`),
  "disability:2": svg("Glucose: the meter counts down below 70 milligrams per decilitre", `
    <rect x="98" y="34" width="124" height="120" rx="22" fill="${INK}"/><rect x="114" y="50" width="92" height="56" rx="8" fill="#20252c"/>
    <text class="s-glu" x="160" y="90" text-anchor="middle" font-family="Jost,sans-serif" font-size="30" fill="#ff7a66"></text>
    <text x="160" y="132" text-anchor="middle" font-family="Jost,sans-serif" font-size="12" fill="#b8bcc6">mg/dL</text>
    <g class="s-drop"><path d="M60 70c-8 12-10 18-10 22a10 10 0 0 0 20 0c0-4-2-10-10-22z" fill="${RED}"/></g>
    <text x="236" y="96" font-family="Jost,sans-serif" font-size="15" fill="${RED}">Below 70?</text><text x="236" y="114" font-family="Jost,sans-serif" font-size="15" fill="${RED}">Treat it.</text>`),
  "disability:3": svg("Drugs: the drug chart, then pinpoint pupils from opioids", `
    <rect x="40" y="30" width="120" height="130" rx="10" fill="#fff" stroke="${INK}" stroke-width="2.4"/>
    <path d="M56 56h88M56 76h70M56 96h80M56 116h60" stroke="#cfd3da" stroke-width="4" stroke-linecap="round"/>
    <path class="s-hl" d="M56 96h80" stroke="${RED}" stroke-width="10" stroke-linecap="round" opacity=".35"/>
    <path d="M190 90c18-24 38-34 60-34s42 10 60 34c-18 24-38 34-60 34s-42-10-60-34z" fill="#fff" stroke="${INK}" stroke-width="2.4" transform="translate(-14 0)"/>
    <circle cx="236" cy="90" r="20" fill="#7aa6c9" stroke="${INK}" stroke-width="2"/><circle class="s-pin" cx="236" cy="90" r="10" fill="${INK}"/>
    <text x="180" y="146" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Opioids?</text><text x="180" y="162" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Consider naloxone</text>`),

  /* ---------- E: exposure ---------- */
  "exposure:0": svg("Expose: a scan line moves head to toe", `
    <circle cx="160" cy="34" r="14" fill="${SKIN}" stroke="${INK}" stroke-width="2.4"/>
    <path d="M160 48v58m0-46-26 30m26-30 26 30M160 106l-18 54m18-54 18 54" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <rect class="s-sheet" x="120" y="96" width="80" height="70" rx="10" fill="#cfe4ff" opacity=".9"/>
    <path class="s-line" d="M110 20h100" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
    <text x="218" y="90" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Front and back.</text><text x="218" y="106" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Cover again</text><text x="218" y="122" font-family="Jost,sans-serif" font-size="13" fill="${INK}">after.</text>`),
  "exposure:1": svg("Temperature: the thermometer climbs to fever", `
    <path d="M150 30v96" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M150 30v96" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
    <circle cx="150" cy="140" r="18" fill="${RED}" stroke="${INK}" stroke-width="2.4"/>
    <path class="s-merc" d="M150 132V40" stroke="${RED}" stroke-width="8" stroke-linecap="round" pathLength="100"/>
    <text class="s-temp" x="190" y="74" font-family="Jost,sans-serif" font-size="30" fill="${RED}"></text>
    <text x="190" y="98" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Fever: think infection</text>`),
  "exposure:2": svg("Look for clues: a magnifier finds a rash and a swollen calf", `
    <circle cx="110" cy="30" r="12" fill="${SKIN}" stroke="${INK}" stroke-width="2.4"/>
    <path d="M110 42v54m0-42-22 26m22-26 22 26M110 96l-16 60m16-60 16 60" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <g class="s-rash"><circle cx="104" cy="66" r="3" fill="${RED}"/><circle cx="114" cy="72" r="3" fill="${RED}"/><circle cx="108" cy="78" r="3" fill="${RED}"/></g>
    <ellipse class="s-calf" cx="124" cy="138" rx="7" ry="14" fill="${RED}" opacity=".35"/>
    <g class="s-glass"><circle cx="0" cy="0" r="22" fill="#ffffff" fill-opacity=".35" stroke="${INK}" stroke-width="3"/><path d="M16 16l18 18" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>
    <text x="200" y="70" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Rash · bleeding</text><text x="200" y="88" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Swollen calf</text><text x="200" y="106" font-family="Jost,sans-serif" font-size="13" fill="${INK}">Drains · lines</text>`),
};

/* The case patient seen from above on a trauma trolley, head to the left (so his right side is at the bottom).
   Each hemithorax rises at his breathing rate; kit appears as each step is solved. */
const TV = (label, body) => `<svg class="scene-svg" viewBox="0 0 320 120" role="img" aria-label="${label}">${body}</svg>`;
const limb = (d, w, skin) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${skin}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export function bedside(step, rr) {
  const period = rr ? (60 / rr).toFixed(2) : 3;
  const shock = step >= 4 && step <= 5, skin = shock ? "#efe6e1" : SKIN;
  const hands = step >= 1 && step < 3, blocks = step >= 3, bloodMouth = step <= 1, mask = step >= 2;
  const tension = step === 2, needle = step === 3, drain = step >= 4, lines = step >= 5, warm = step >= 8;
  const half = (cls, d) => `<g class="${cls}"><path d="${d}" fill="${skin}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></g>`;
  return `<div class="bedside topview ${tension ? "tension" : ""}" style="--rr:${period}s">${TV("Arjun seen from above on a trauma trolley", `
    <rect x="14" y="14" width="300" height="92" rx="14" fill="#e3e7ed"/>
    <rect x="20" y="20" width="288" height="80" rx="10" fill="#f4f6f9" stroke="#cfd5de" stroke-width="1.2"/>
    <path d="M24 16h280M24 104h280" stroke="#b9c0ca" stroke-width="3" stroke-linecap="round"/>
    ${limb("M84 40C102 32 124 28 150 28L166 30", 9, skin)}
    ${limb(lines ? "M84 80C102 88 124 92 150 92L166 90" : "M84 80C102 88 124 92 150 92L166 90", 9, skin)}
    <ellipse cx="170" cy="30" rx="6" ry="5" fill="${skin}" stroke="${INK}" stroke-width="1.6"/><ellipse cx="170" cy="90" rx="6" ry="5" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>
    ${limb("M176 50L292 46", 15, skin)}${limb("M176 70L292 74", 15, skin)}
    <path d="M296 38c6 0 8 4 8 8s-2 8-8 8M296 66c6 0 8 4 8 8s-2 8-8 8" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>
    <path d="M150 38C170 36 184 38 186 44V76C184 82 170 84 150 82Z" fill="#7d8aa1" stroke="${INK}" stroke-width="1.8"/>
    ${half("tv-l", "M80 60V44C80 38 86 36 96 36H128C138 36 146 40 148 46V60Z")}
    ${half("tv-r", "M80 60V76C80 82 86 84 96 84H128C138 84 146 80 148 74V60Z")}
    <path d="M128 40C140 44 152 46 152 60C152 74 140 76 128 80" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>
    <path d="M86 60H126" stroke="${RIB}" stroke-width="1.6" stroke-linecap="round"/>
    <g fill="none" stroke="${RIB}" stroke-width="1.2" stroke-linecap="round" opacity=".9"><path d="M96 42C98 50 98 54 96 58M108 41C110 49 110 54 108 58M96 78C98 70 98 66 96 62M108 79C110 71 110 66 108 62"/></g>
    ${step >= 1 ? `<g class="br-in"><circle cx="92" cy="46" r="3" fill="#fff" stroke="${INK}" stroke-width="1.2"/><circle cx="92" cy="74" r="3" fill="#fff" stroke="${INK}" stroke-width="1.2"/><circle cx="138" cy="74" r="3" fill="#fff" stroke="${INK}" stroke-width="1.2"/><path d="M92 43C88 30 80 22 70 18M92 71C84 60 80 40 72 18" fill="none" stroke="#c94b4b" stroke-width="1" opacity=".7"/></g>` : ""}
    <rect x="62" y="46" width="14" height="28" rx="5" fill="#e8dcae" stroke="${INK}" stroke-width="1.6"/><path d="M66 50v20M71 50v20" stroke="#c9b77c" stroke-width="1.2"/>
    <ellipse cx="46" cy="60" rx="17" ry="15" fill="${skin}" stroke="${INK}" stroke-width="2"/>
    <path d="M31 52C30 58 30 62 31 68C34 74 38 75 40 74C36 68 36 52 40 46C38 45 34 46 31 52Z" fill="#3a2c26"/>
    <path d="M50 54h4M50 66h4" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/><path d="M56 58q4 2 0 4" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
    ${bloodMouth ? `<path d="M59 56C63 58 63 63 59 65C61 62 61 59 59 56Z" fill="${RED}"/><circle cx="64" cy="66" r="1.6" fill="${RED}"/>` : `<path d="M59 57v6" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>`}
    ${step === 1 ? `<g class="br-in"><path d="M2 30C20 30 40 40 58 58" fill="none" stroke="#cfd5de" stroke-width="5" stroke-linecap="round"/><path d="M2 30C20 30 40 40 58 58" fill="none" stroke="#9aa6b4" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 4"/></g>` : ""}
    ${hands ? `<g class="br-in"><path d="M0 38H22C28 38 30 42 30 46" fill="none" stroke="#5a7fb5" stroke-width="9" stroke-linecap="round"/><path d="M0 82H22C28 82 30 78 30 74" fill="none" stroke="#5a7fb5" stroke-width="9" stroke-linecap="round"/><path d="M26 42C32 40 38 44 36 50M26 78C32 80 38 76 36 70" fill="${skin}" stroke="${INK}" stroke-width="1.6"/></g>` : ""}
    ${blocks ? `<g class="br-in"><rect x="34" y="34" width="26" height="9" rx="3" fill="#f2a33a" stroke="${INK}" stroke-width="1.4"/><rect x="34" y="77" width="26" height="9" rx="3" fill="#f2a33a" stroke="${INK}" stroke-width="1.4"/><path d="M28 60h-6" stroke="#f2a33a" stroke-width="4"/></g>` : ""}
    ${mask ? `<g class="br-in"><ellipse cx="54" cy="60" rx="9" ry="11" fill="#e9f6ff" fill-opacity=".85" stroke="${INK}" stroke-width="1.6"/><path d="M62 64C70 70 70 96 76 108" fill="none" stroke="#7fbce8" stroke-width="2.4"/><ellipse cx="72" cy="100" rx="6" ry="8" fill="#e9f6ff" stroke="#7fbce8" stroke-width="1.6"/></g>` : ""}
    ${needle ? `<g class="br-in"><path d="M120 84L122 96" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><rect x="118" y="95" width="8" height="5" rx="1.5" fill="#f5d24b" stroke="${INK}" stroke-width="1.2"/><g class="tv-hiss"><path d="M114 104q4-3 8 0M124 106q4-3 8 0M118 112q4-3 8 0" fill="none" stroke="#9aa3ad" stroke-width="1.6" stroke-linecap="round"/></g></g>` : ""}
    ${drain ? `<g class="br-in"><path d="M118 84C118 98 112 106 100 112L92 120" fill="none" stroke="#f0f3f7" stroke-width="5" stroke-linecap="round"/><path d="M118 84C118 98 112 106 100 112L92 120" fill="none" stroke="#c94b4b" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="2 3" opacity=".7"/><rect x="113" y="82" width="10" height="5" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.2"/></g>` : ""}
    ${lines ? `<g class="br-in"><path d="M134 30C150 16 190 10 214 4" fill="none" stroke="#8b1e1e" stroke-width="2"/><path d="M134 90C150 104 190 110 214 116" fill="none" stroke="#7fbce8" stroke-width="2"/><rect x="130" y="26" width="9" height="6" rx="1.5" fill="#fff" stroke="${INK}" stroke-width="1.2"/><rect x="130" y="88" width="9" height="6" rx="1.5" fill="#fff" stroke="${INK}" stroke-width="1.2"/><g transform="translate(214 0)"><rect x="0" y="-6" width="34" height="16" rx="4" fill="#8b1e1e" stroke="${INK}" stroke-width="1.4"/><text x="17" y="6" text-anchor="middle" font-family="Jost,sans-serif" font-size="7" fill="#fff">BLOOD</text></g><path class="br-drip" d="M214 8v4" stroke="#8b1e1e" stroke-width="2" stroke-linecap="round"/></g>` : ""}
    ${step >= 7 && !warm ? `<g class="br-in"><ellipse cx="262" cy="47" rx="7" ry="4.5" fill="${RED}" opacity=".8"/></g>` : ""}${warm ? `<g class="br-in"><path d="M152 24H300C306 24 308 28 308 34V86C308 92 306 96 300 96H152C148 80 148 40 152 24Z" fill="#f29b3a" stroke="${INK}" stroke-width="1.6"/><path d="M170 26C176 50 176 70 170 94M200 25C206 50 206 70 200 95M230 25C236 50 236 70 230 95M260 25C266 50 266 70 260 95" fill="none" stroke="#d97f1e" stroke-width="1.4"/></g>` : ""}
    ${tension ? `<g class="br-in"><path d="M104 104h28" stroke="${RED}" stroke-width="2" stroke-linecap="round"/><text x="136" y="108" font-family="Jost,sans-serif" font-size="8.5" fill="${RED}">R chest not moving</text></g>` : ""}
    <text x="22" y="11" font-family="Jost,sans-serif" font-size="9.5" fill="${warm ? GREEN : RED}">${warm ? "Ready for theatre" : step === 0 ? "Just arrived" : "Trauma bay · RR " + (rr || "?")}</text>`)}</div>`;
}

/* A practice patient on a ward bed, seen from above, head to the left (his or her right side at the bottom).
   "look" is how they look at the start; each solved step adds its "kit" to the bedside. */
export function wardBed(pc, step, rr) {
  const period = rr ? (60 / rr).toFixed(2) : 3.5, done = step >= pc.steps.length;
  const kit = new Set(pc.steps.slice(0, step).flatMap(x => x.kit || []));
  const look = new Set(pc.look || []), skin = SKIN;
  const hives = look.has("hives"), lips = look.has("lips") && !done, sweat = look.has("sweat") && !kit.has("toast");
  const raised = kit.has("legs");
  const half = (cls, d) => `<g class="${cls}"><path d="${d}" fill="${skin}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></g>`;
  const legY = raised ? [44, 76] : [48, 72];
  return `<div class="bedside topview ward" style="--rr:${period}s">${TV(`${pc.title} seen from above in a ward bed`, `
    <rect x="10" y="12" width="304" height="96" rx="10" fill="#dfe6ee"/>
    <rect x="16" y="18" width="292" height="84" rx="8" fill="#fbfcfe" stroke="#cfd5de" stroke-width="1.2"/>
    <rect x="20" y="36" width="34" height="48" rx="10" fill="#eef2f7" stroke="#d5dbe4" stroke-width="1.2"/>
    ${raised ? `<rect x="226" y="34" width="50" height="52" rx="12" fill="#eef2f7" stroke="#cfd5de" stroke-width="1.2"/>` : ""}
    <path d="M156 22H300C305 22 306 26 306 30V90C306 94 305 98 300 98H156Z" fill="#cfe0f0" stroke="${INK}" stroke-width="1.4"/>
    <path d="M180 24C186 48 186 72 180 96M214 24C220 48 220 72 214 96M248 24C254 48 254 72 248 96" fill="none" stroke="#b6cde4" stroke-width="1.2"/>
    ${limb("M84 40C102 32 124 28 150 28L166 30", 9, skin)}${limb("M84 80C102 88 124 92 150 92L166 90", 9, skin)}
    <ellipse cx="170" cy="30" rx="6" ry="5" fill="${skin}" stroke="${INK}" stroke-width="1.6"/><ellipse cx="170" cy="90" rx="6" ry="5" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>
    <path d="M300 ${legY[0] - 8}c6 0 8 4 8 8s-2 8-8 8M300 ${legY[1] - 8}c6 0 8 4 8 8s-2 8-8 8" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>
    ${half("tv-l", "M80 60V44C80 38 86 36 96 36H128C138 36 146 40 148 46V60Z")}
    ${half("tv-r", "M80 60V76C80 82 86 84 96 84H128C138 84 146 80 148 74V60Z")}
    <path d="M128 40C140 44 152 46 152 60C152 74 140 76 128 80" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>
    <path d="M150 40C160 38 166 40 166 46V74C166 80 160 82 150 80" fill="#9fb7d4" stroke="${INK}" stroke-width="1.4"/>
    <path d="M86 60H126" stroke="${RIB}" stroke-width="1.6" stroke-linecap="round"/>
    ${hives ? `<g class="hives" fill="#e0574a" opacity="${done ? .25 : .55}"><ellipse cx="100" cy="46" rx="5" ry="3.5"/><ellipse cx="118" cy="52" rx="6" ry="4"/><ellipse cx="96" cy="72" rx="5" ry="4"/><ellipse cx="124" cy="74" rx="4" ry="3"/><ellipse cx="138" cy="62" rx="5" ry="3.5"/><ellipse cx="112" cy="31" rx="4" ry="3"/><ellipse cx="130" cy="90" rx="5" ry="3"/><ellipse cx="148" cy="28" rx="4" ry="3"/></g>` : ""}
    <ellipse cx="44" cy="60" rx="17" ry="15" fill="${skin}" stroke="${INK}" stroke-width="2"/>
    <path d="M29 52C28 58 28 62 29 68C32 74 36 75 38 74C34 68 34 52 38 46C36 45 32 46 29 52Z" fill="#2f2622"/>
    <path d="M48 54h4M48 66h4" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/><path d="M54 58q4 2 0 4" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
    ${lips ? `<path d="M57 55C62 56 63 64 57 65C59 62 59 58 57 55Z" fill="#d9574a" stroke="${INK}" stroke-width="1"/>` : `<path d="M57 57v6" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>`}
    ${sweat ? `<g class="sweat" fill="#8cc6ee" stroke="#4d8fc2" stroke-width=".8"><path d="M34 42c2 3 3 5 0 6-3-1-2-3 0-6z"/><path d="M52 44c2 3 3 5 0 6-3-1-2-3 0-6z"/><path d="M110 36c2 3 3 5 0 6-3-1-2-3 0-6z"/><path d="M98 80c2 3 3 5 0 6-3-1-2-3 0-6z"/></g>` : ""}
    ${kit.has("tilt") && !kit.has("toast") ? `<g class="br-in"><path d="M8 50C18 48 24 50 30 54" fill="none" stroke="#5a7fb5" stroke-width="8" stroke-linecap="round"/><path d="M26 50C32 48 36 52 34 56" fill="${skin}" stroke="${INK}" stroke-width="1.4"/><path d="M58 72C62 76 62 82 58 86" fill="none" stroke="#5a7fb5" stroke-width="7" stroke-linecap="round"/></g>` : ""}
    ${kit.has("mask") ? `<g class="br-in"><ellipse cx="52" cy="60" rx="9" ry="11" fill="#e9f6ff" fill-opacity=".85" stroke="${INK}" stroke-width="1.6"/><path d="M60 64C68 70 68 96 74 108" fill="none" stroke="#7fbce8" stroke-width="2.4"/></g>` : ""}
    ${kit.has("leads") || kit.has("mask") ? `<g class="br-in"><circle cx="92" cy="46" r="3" fill="#fff" stroke="${INK}" stroke-width="1.2"/><circle cx="92" cy="74" r="3" fill="#fff" stroke="${INK}" stroke-width="1.2"/><circle cx="138" cy="74" r="3" fill="#fff" stroke="${INK}" stroke-width="1.2"/><path d="M92 43C88 30 80 22 70 14M92 71C84 60 80 40 72 14" fill="none" stroke="#c94b4b" stroke-width="1" opacity=".7"/></g>` : ""}
    ${pc.id === "meera" ? `<g><path d="M134 30C150 16 190 10 214 4" fill="none" stroke="${kit.has("stop") ? "#bfc5cc" : "#d9a13a"}" stroke-width="2" ${kit.has("stop") ? 'stroke-dasharray="3 3"' : ""}/><rect x="130" y="26" width="9" height="6" rx="1.5" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
      <g transform="translate(214 -2)"><rect x="0" y="-4" width="42" height="14" rx="4" fill="${kit.has("stop") ? "#e4e7eb" : "#f6d38b"}" stroke="${INK}" stroke-width="1.2"/><text x="21" y="6" text-anchor="middle" font-family="Jost,sans-serif" font-size="6.5" fill="${INK}">ANTIBIOTIC</text></g>
      ${kit.has("stop") ? `<path class="br-in" d="M170 6l10 10M180 6l-10 10" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>` : ""}</g>` : ""}
    ${kit.has("iv") ? `<g class="br-in"><path d="M134 90C150 104 190 110 214 116" fill="none" stroke="${kit.has("glucose") ? "#f2a33a" : "#7fbce8"}" stroke-width="2"/><rect x="130" y="88" width="9" height="6" rx="1.5" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
      <g transform="translate(214 110)"><rect x="0" y="0" width="${kit.has("glucose") ? 56 : 42}" height="14" rx="4" fill="${kit.has("glucose") ? "#fde3b8" : "#e3f1fb"}" stroke="${INK}" stroke-width="1.2"/><text x="${kit.has("glucose") ? 28 : 21}" y="10" text-anchor="middle" font-family="Jost,sans-serif" font-size="6.5" fill="${INK}">${kit.has("glucose") ? "10% GLUCOSE" : "SALINE"}</text></g></g>` : ""}
    ${kit.has("adrenaline") ? `<g class="br-in"><rect x="214" y="${legY[0] - 13}" width="26" height="7" rx="3" fill="#f2c14b" stroke="${INK}" stroke-width="1.2"/><path d="M227 ${legY[0] - 6}v4" stroke="${INK}" stroke-width="1.6"/><text x="246" y="${legY[0] - 8}" font-family="Jost,sans-serif" font-size="7" fill="${INK}">IM 0.5 mg${kit.has("adrenaline2") ? " ×2" : ""}</text></g>` : ""}
    ${kit.has("band") ? `<g class="br-in"><rect x="160" y="84" width="8" height="12" rx="2" fill="${RED}" stroke="${INK}" stroke-width="1"/><text x="172" y="112" font-family="Jost,sans-serif" font-size="7" fill="${RED}">ALLERGY</text></g>` : ""}
    ${kit.has("toast") ? `<g class="br-in"><circle cx="200" cy="18" r="11" fill="#fff" stroke="${INK}" stroke-width="1.4"/><rect x="193" y="12" width="14" height="12" rx="3" fill="#e0a85c" stroke="${INK}" stroke-width="1"/></g>` : ""}
    <text x="22" y="11" font-family="Jost,sans-serif" font-size="9.5" fill="${done ? GREEN : RED}">${done ? "Settled" : step === 0 ? "Just arrived" : `${pc.monitor.split(" · ")[0]} · RR ${rr || "?"}`}</text>`)}</div>`;
}

/* ---------- pictures for every "rules" step (key  lesson:rN) ---------- */
const T = (x, y, s, { size = 13, fill = INK, a = "start", w = 400, cls = "" } = {}) =>
  `<text class="${cls}" x="${x}" y="${y}" text-anchor="${a}" font-family="Jost,sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}">${s}</text>`;
const q = (i, body) => `<g class="q" style="--i:${i}">${body}</g>`;   // appears in turn
const BLUE = "#2563c9", AMBER = "#c26a0a", O2 = "#3fa7e0";
const face = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -30C-17 -30 -28 -17 -28 0C-28 10 -24 18 -18 23V34H8V26C14 26 18 22 18 16V10L24 8L18 -2C18 -20 12 -30 0 -30Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></g>`;
/* a small white role sign on the shirt */
const ROLE = {
  leader: `<path d="M0 -8l2.4 4.9 5.4.8-3.9 3.8.9 5.4L0 4.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" fill="#fff"/>`,
  airway: `<path d="M0 -8v5M0 -3c-2 0-3 1-4 3M0 -3c2 0 3 1 4 3" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><path d="M-2 -5c-5 0-8 5-8 10 0 2 1 3 3 3 3 0 5-2 5-4zM2 -5c5 0 8 5 8 10 0 2-1 3-3 3-3 0-5-2-5-4z" fill="#fff"/>`,
  access: `<g transform="rotate(-40)"><rect x="-7" y="-2.6" width="11" height="5.2" rx="1" fill="#fff"/><path d="M4 0h4M-7 -4v8M-10 0h3" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><path d="M8 0h3" stroke="#fff" stroke-width="0.9" stroke-linecap="round"/></g>`,
  drugs: `<g transform="rotate(-35)"><rect x="-8" y="-3.6" width="16" height="7.2" rx="3.6" fill="#fff"/><path d="M0 -3.6v7.2" stroke="currentColor" stroke-width="1.4"/></g>`,
  scribe: `<circle cx="0" cy="0" r="6.5" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M0 -3.6V0l2.6 1.8" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>`,
};
const person = (x, y, c = INK, k = 1, role = "") => `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="0" cy="-26" r="9" fill="${SKIN}" stroke="${INK}" stroke-width="2"/><path d="M-15 12C-15 -6 -9 -14 0 -14S15 -6 15 12Z" fill="${c}"/>${role ? `<g transform="translate(0 0)" style="color:${c}">${ROLE[role]}</g>` : ""}</g>`;

Object.assign(SCENES, {
  /* The approach: four rules */
  "approach:r0": svg("Treat as you find: fix A before moving to B, then C, D and E", `
    ${["A", "B", "C", "D", "E"].map((l, i) => `<g><rect x="${22 + i * 58}" y="62" width="46" height="52" rx="12" fill="#f1f2f4"/>${T(45 + i * 58, 97, l, { size: 24, a: "middle", w: 500 })}</g>${q(i, `<rect x="${22 + i * 58}" y="62" width="46" height="52" rx="12" fill="none" stroke="${GREEN}" stroke-width="3"/><circle cx="${62 + i * 58}" cy="64" r="10" fill="${GREEN}"/><path d="M${57 + i * 58} 64l4 4 6-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`)}`).join("")}
    ${T(160, 148, "Fix each problem before the next letter", { a: "middle" })}`),
  "approach:r1": svg("Reassess after every action: treat, check, treat again", `
    <g class="s-spin" style="transform-origin:160px 90px"><path d="M160 34A56 56 0 0 1 214 76" fill="none" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/><path d="M206 70l9 8 4-12" fill="none" stroke="${BLUE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M160 146A56 56 0 0 1 106 104" fill="none" stroke="${AMBER}" stroke-width="5" stroke-linecap="round"/><path d="M114 110l-9-8-4 12" fill="none" stroke="${AMBER}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
    <rect x="58" y="48" width="74" height="30" rx="15" fill="${INK}"/>${T(95, 68, "Treat", { a: "middle", fill: "#fff" })}
    <rect x="188" y="102" width="86" height="30" rx="15" fill="${GREEN}"/>${T(231, 122, "Reassess", { a: "middle", fill: "#fff" })}
    ${T(160, 95, "Did it work?", { a: "middle", size: 12, fill: "#6b7280" })}`),
  "approach:r2": svg("Call for help early: a raised hand and a phone call", `
    ${person(96, 128, "#9fb7d6", 1.6)}
    <g class="s-wave" style="transform-origin:118px 96px"><path d="M118 96L130 60" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="131" cy="56" r="7" fill="${SKIN}" stroke="${INK}" stroke-width="2"/></g>
    <g class="s-bub b1"><path d="M150 40h120a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12h-96l-12 10v-10h-12a12 12 0 0 1-12-12V52a12 12 0 0 1 12-12z" fill="${INK}"/>${T(210, 66, "I need help here", { a: "middle", fill: "#fff", size: 14 })}</g>
    <g class="s-ring"><path d="M246 116c6 6 6 20 0 26M258 108c10 10 10 32 0 42" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/></g>
    <rect x="214" y="106" width="24" height="44" rx="6" fill="#fff" stroke="${INK}" stroke-width="2.4"/>`),
  "approach:r3": svg("Use the team: one leader, others take tasks and record times", `
    <rect x="30" y="136" width="260" height="10" rx="5" fill="#e6e8ec"/>
    ${T(160, 30, "One leader runs ABCDE · others take tasks", { a: "middle", size: 12 })}
    ${person(160, 112, RED, 1.25, "leader")}${T(160, 166, "Leader", { a: "middle", size: 11, fill: RED, w: 500 })}
    ${q(0, person(46, 120, BLUE, 1, "airway") + T(46, 166, "Airway", { a: "middle", size: 11 }))}
    ${q(1, person(102, 120, "#7b4bd1", 1, "access") + T(102, 166, "Access", { a: "middle", size: 11 }))}
    ${q(2, person(218, 120, AMBER, 1, "drugs") + T(218, 166, "Drugs", { a: "middle", size: 11 }))}
    ${q(3, person(274, 120, "#0e7c86", 1, "scribe") + `<rect x="284" y="98" width="16" height="22" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` + T(274, 166, "Scribe", { a: "middle", size: 11 }))}`),

  /* Airway: look, listen, treat, call for help */
  "airway:r0": svg("Look: an eye scans the chest, abdomen and neck", `
    ${torso(204, 10, .86)}
    <g class="s-look"><path d="M18 90C38 64 82 64 102 90C82 116 38 116 18 90Z" fill="#fff" stroke="${INK}" stroke-width="2.4"/><circle class="s-iris" cx="60" cy="90" r="13" fill="#7aa6c9"/><circle class="s-iris" cx="60" cy="90" r="6" fill="${INK}"/></g>
    <path class="s-gaze" d="M106 90L150 70M106 90L150 120" stroke="${BLUE}" stroke-width="2" stroke-dasharray="4 5" fill="none"/>
    ${T(12, 150, "See-saw?", { size: 12 })}${T(12, 166, "Neck muscles?", { size: 12 })}`),
  "airway:r1": svg("Listen: an ear close to the mouth hears noisy breathing", `
    ${face(104, 86, 1.5)}
    <g transform="translate(232 92)"><path d="M-12 -26C8 -32 22 -18 20 0C18 14 6 14 4 26C2 34 -10 34 -12 26" fill="${SKIN}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><path d="M-2 -12C6 -12 10 -4 6 4" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>
    ${[0, 1, 2].map(i => `<path class="s-wavein" style="animation-delay:${i * .4}s" d="M${148 + i * 16} 74C${156 + i * 16} 84 ${156 + i * 16} 102 ${148 + i * 16} 112" fill="none" stroke="${BLUE}" stroke-width="3" stroke-linecap="round"/>`).join("")}
    ${T(160, 168, "Air moving? Snoring, gurgling, stridor?", { a: "middle", size: 12 })}`),
  "airway:r2": svg("Treat: high-flow oxygen through a reservoir mask at 15 litres a minute", `
    ${face(96, 92, 1.6)}
    <path d="M118 68C138 64 150 78 150 96C150 112 138 124 120 120Z" fill="#e9f6ff" stroke="${INK}" stroke-width="2.2" opacity=".95"/>
    <path d="M150 96C170 96 180 104 186 118" fill="none" stroke="${O2}" stroke-width="4"/>
    <g class="s-bag" style="transform-origin:196px 128px"><path d="M180 122C180 110 212 110 212 122V150C212 162 180 162 180 150Z" fill="#d6efff" stroke="${INK}" stroke-width="2"/></g>
    <path d="M212 130C240 130 250 110 260 80" fill="none" stroke="${O2}" stroke-width="3"/>
    <rect x="244" y="40" width="40" height="44" rx="8" fill="#fff" stroke="${INK}" stroke-width="2.2"/>${T(264, 60, "O₂", { a: "middle", size: 12 })}${T(264, 76, "15 L", { a: "middle", size: 12, fill: O2, w: 500 })}
    ${T(30, 30, "Open · suction · adjunct · oxygen", { size: 12 })}`),

  "airway:r3": svg("Call for help: a phone calling the anaesthetist", `
    <rect x="128" y="34" width="64" height="112" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.6"/><rect x="138" y="48" width="44" height="72" rx="4" fill="#fdf1ef"/>
    ${T(160, 80, "SENIOR", { a: "middle", size: 10, fill: RED, w: 500 })}${T(160, 96, "HELP", { a: "middle", size: 13, fill: RED, w: 500 })}
    <g class="s-ring"><path d="M106 64c-8 10-8 30 0 40M92 54c-14 16-14 44 0 60M214 64c8 10 8 30 0 40M228 54c14 16 14 44 0 60" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/></g>
    ${T(160, 170, "Stridor · silence · can't keep it open", { a: "middle", size: 12 })}`),

  /* Breathing: treat what you find */
  "breathing:r0": svg("Oxygen to a target: the SpO2 gauge settles in the 94 to 98 band, or 88 to 92 in COPD", `
    <path d="M60 140A100 100 0 0 1 260 140" fill="none" stroke="#eceef1" stroke-width="22"/>
    <path d="M60 140A100 100 0 0 1 260 140" fill="none" stroke="#f3c2bb" stroke-width="22" pathLength="100" stroke-dasharray="45 100"/>
    <path d="M60 140A100 100 0 0 1 260 140" fill="none" stroke="${AMBER}" stroke-width="22" pathLength="100" stroke-dasharray="0 58 14 100" opacity=".85"/>
    <path d="M60 140A100 100 0 0 1 260 140" fill="none" stroke="${GREEN}" stroke-width="22" pathLength="100" stroke-dasharray="0 80 16 100"/>
    <g class="s-needle" style="transform-origin:160px 140px"><path d="M160 140L160 58" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="160" cy="140" r="8" fill="${INK}"/></g>
    ${T(228, 44, "94–98%", { fill: GREEN, w: 500 })}${T(60, 44, "88–92% COPD", { fill: AMBER, w: 500, size: 12 })}${T(160, 172, "SpO₂ target", { a: "middle", size: 12 })}`),
  "breathing:r1": svg("Wheeze: a nebuliser mask with mist rising", `
    ${face(110, 96, 1.6)}
    <path d="M132 72C152 68 164 82 164 100C164 116 152 128 134 124Z" fill="#e9f6ff" stroke="${INK}" stroke-width="2.2"/>
    <rect x="160" y="112" width="26" height="34" rx="8" fill="#fff" stroke="${INK}" stroke-width="2.2"/><path d="M164 132h18" stroke="${O2}" stroke-width="6" stroke-linecap="round"/>
    ${[0, 1, 2, 3].map(i => `<circle class="s-mist" style="animation-delay:${i * .5}s" cx="${170 + i * 6}" cy="108" r="${5 + i}" fill="#cfeaff"/>`).join("")}
    ${T(214, 84, "Nebulised", { size: 13 })}${T(214, 100, "bronchodilator", { size: 13 })}`),
  "breathing:r2": svg("Tension pneumothorax: one lung collapses, the trachea shifts; decompress now", `
    ${torso(150, 4, .92)}
    <path d="M110 70C96 76 92 110 104 128C112 134 124 130 128 118V78C126 70 118 66 110 70Z" fill="#f9d9d3" stroke="${RED}" stroke-width="2"/>
    <path class="s-collapse" d="M190 76C204 84 208 110 196 124C188 130 178 126 176 114V84C178 76 184 72 190 76Z" fill="#f9d9d3" stroke="${RED}" stroke-width="2"/>
    <path class="s-shove" d="M150 30C150 44 146 56 140 66" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <g class="s-push" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"><path d="M236 98H218M224 92L217 98L224 104"/></g>
    ${q(0, `<path d="M262 60L222 84" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M256 50L278 37L285 48L263 61Z" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`)}
    ${T(14, 24, "Decompress", { fill: RED, w: 500 })}${T(14, 40, "immediately", { fill: RED, w: 500 })}`),
  "breathing:r3": svg("Not breathing enough: squeeze a bag-valve-mask and call for help", `
    ${face(96, 100, 1.6)}
    <path d="M118 76C138 72 150 86 150 104C150 120 138 132 120 128Z" fill="#e9f6ff" stroke="${INK}" stroke-width="2.2"/>
    <rect x="150" y="96" width="22" height="16" rx="4" fill="#cfd3da" stroke="${INK}" stroke-width="2"/>
    <g class="s-squeeze" style="transform-origin:172px 104px"><ellipse cx="220" cy="104" rx="48" ry="26" fill="#ffd9a8" stroke="${INK}" stroke-width="2.2"/></g>
    <path d="M268 104h18" stroke="${INK}" stroke-width="3"/><circle cx="292" cy="104" r="6" fill="#fff" stroke="${INK}" stroke-width="2"/>
    ${T(220, 160, "Squeeze · watch the chest rise", { a: "middle", size: 12 })}`),

  /* Circulation: treat what you find */
  "circulation:r0": svg("Access and bloods: two wide-bore cannulas and blood tubes filling", `
    <path d="M20 120C80 106 180 100 300 104V132C180 128 80 134 20 146Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
    ${[0, 1].map(i => `<g transform="translate(${100 + i * 110} 104)"><rect x="-10" y="-22" width="20" height="14" rx="3" fill="${i ? "#9b9ea4" : "#f0a33a"}"/><path d="M0 -8V6" stroke="${INK}" stroke-width="2.4"/></g>`).join("")}
    ${["#7a4fd6", "#c2367a", "#0e7c86", "#e0a100"].map((c, i) => `<g transform="translate(${226 + i * 18} 20)"><rect x="-6" y="0" width="12" height="54" rx="6" fill="#fff" stroke="${INK}" stroke-width="1.8"/><rect x="-6" y="-6" width="12" height="9" rx="2" fill="${c}"/><rect class="s-fill" style="animation-delay:${i * .4}s" x="-4" y="18" width="8" height="34" rx="4" fill="${RED}"/></g>`).join("")}
    ${T(20, 36, "Two wide-bore", { w: 500 })}${T(20, 52, "cannulas", { w: 500 })}${T(20, 72, "Lactate · cultures", { size: 12, fill: "#6b7280" })}`),
  "circulation:r1": svg("Fluid bolus: 500 mL runs in over less than 15 minutes, then reassess", `
    <path d="M150 10V24" stroke="#c9ccd2" stroke-width="3"/>
    <rect x="118" y="24" width="64" height="86" rx="12" fill="#eef7ff" stroke="${INK}" stroke-width="2.4"/>
    <rect class="s-drain" x="124" y="40" width="52" height="64" rx="7" fill="#9fd0f2"/>
    ${T(150, 70, "500", { a: "middle", w: 500 })}${T(150, 86, "mL", { a: "middle", size: 11 })}
    <path d="M150 110V124" stroke="${INK}" stroke-width="3"/><path class="s-drop" d="M150 128c-3 5-4 7-4 9a4 4 0 0 0 8 0c0-2-1-4-4-9z" fill="#5fb5ec"/>
    <path d="M150 146C150 160 120 166 90 160" fill="none" stroke="#9fd0f2" stroke-width="3"/>
    <circle cx="246" cy="78" r="34" fill="#fff" stroke="${INK}" stroke-width="2.4"/><path class="s-hand" style="transform-origin:246px 78px" d="M246 78V52" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>${T(246, 136, "< 15 min", { a: "middle", w: 500 })}${T(246, 152, "then reassess", { a: "middle", size: 12 })}`),
  "circulation:r2": svg("Stop the bleeding: firm direct pressure on the wound", `
    <path d="M20 118C90 104 220 104 300 112V148C220 140 90 140 20 152Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
    <ellipse cx="160" cy="118" rx="20" ry="6" fill="${RED}"/>
    <g class="s-bleed"><path d="M176 122c6 10 8 16 8 20" stroke="${RED}" stroke-width="5" stroke-linecap="round"/></g>
    <g class="s-press2"><rect x="128" y="94" width="64" height="20" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M134 94V40c0-8 12-8 12 0v20-30c0-8 12-8 12 0v30-34c0-8 12-8 12 0v34-26c0-8 12-8 12 0v42" fill="#cfe4ff" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></g>
    ${T(214, 52, "Press hard", { w: 500 })}${T(214, 68, "and call for help", { size: 12 })}`),
  "circulation:r3": svg("Find the cause: sepsis, bleeding, the heart, anaphylaxis", `
    ${[["Sepsis", 70, 52, `<path d="M-6 -12v16a8 8 0 1 0 12 0v-16a6 6 0 0 0-12 0z" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="0" cy="8" r="4" fill="${RED}"/>`],
       ["Bleeding", 250, 52, `<path d="M0 -14c-8 12-10 16-10 20a10 10 0 0 0 20 0c0-4-2-8-10-20z" fill="${RED}"/>`],
       ["Heart", 70, 128, `<path d="M0 12c-10-7-16-11-16-18a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 7-6 11-16 18z" fill="${RED}"/>`],
       ["Anaphylaxis", 250, 128, `<circle cx="0" cy="0" r="11" fill="#ffd36b" stroke="${INK}" stroke-width="2"/><path d="M-11 0h22M-6 -9v18M6 -9v18" stroke="${INK}" stroke-width="1.6"/>`]]
      .map(([t, x, y, ic], i) => q(i, `<circle cx="${x}" cy="${y}" r="26" fill="#f6f7f9"/><g transform="translate(${x} ${y})">${ic}</g>${T(x, y + 44, t, { a: "middle", size: 12 })}`)).join("")}
    <g class="s-glass2"><circle cx="160" cy="90" r="22" fill="#fff" fill-opacity=".5" stroke="${INK}" stroke-width="3"/><path d="M176 106l14 14" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>`),

  /* Disability: treat what you find */
  "disability:r0": svg("ABC first: oxygen and blood pressure feed the brain", `
    ${["A", "B", "C"].map((l, i) => `<rect x="${24 + i * 54}" y="66" width="44" height="48" rx="12" fill="${INK}"/>${T(46 + i * 54, 98, l, { a: "middle", size: 22, fill: "#fff", w: 500 })}`).join("")}
    <path class="s-flow2" d="M184 90H226" stroke="${RED}" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round"/>
    <g transform="translate(236 56) scale(1.4)">${`<path d="M19 9C14 9 11 13 11 16C7 17 6 21 7 24C5 26 5 31 9 33C9 37 13 40 17 39C19 41 22 41 24 39V11C23 10 21 9 19 9Z" fill="#f9d9e6" stroke="${INK}" stroke-width="1.8"/><path d="M29 9C34 9 37 13 37 16C41 17 42 21 41 24C43 26 43 31 39 33C39 37 35 40 31 39C29 41 26 41 24 39V11C25 10 27 9 29 9Z" fill="#f9d9e6" stroke="${INK}" stroke-width="1.8"/>`}</g>
    ${T(160, 150, "Low O₂ or low BP can drop the GCS", { a: "middle", size: 12 })}`),
  "disability:r1": svg("Hypoglycaemia: give glucose and watch the number climb", `
    <rect x="40" y="34" width="110" height="112" rx="22" fill="${INK}"/><rect x="54" y="48" width="82" height="52" rx="8" fill="#20252c"/>
    <text class="s-glu-up" x="95" y="84" text-anchor="middle" font-family="Jost,sans-serif" font-size="28" fill="#ff7a66"></text>${T(95, 124, "mg/dL", { a: "middle", size: 12, fill: "#b8bcc6" })}
    <path class="s-flow2" d="M160 90H196" stroke="${GREEN}" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round"/>
    <rect x="206" y="52" width="40" height="76" rx="8" fill="#fff" stroke="${INK}" stroke-width="2.2"/><rect x="210" y="70" width="32" height="54" rx="5" fill="#fff3b0"/>${T(226, 98, "10%", { a: "middle", size: 12 })}
    ${T(226, 146, "Oral if safe", { a: "middle", size: 12 })}${T(160, 170, "otherwise IV glucose or IM glucagon", { a: "middle", size: 12 })}`),
  "disability:r2": svg("Protect the airway: turn the patient into the recovery position", `
    <rect x="20" y="140" width="280" height="8" rx="4" fill="#e6e8ec"/>
    <g class="s-roll" style="transform-origin:160px 140px">
      <circle cx="80" cy="113" r="16" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M86 116C110 96 170 94 214 104C230 108 236 120 232 132L226 140H90Z" fill="#a9c0dd" stroke="${INK}" stroke-width="2.2"/>
      <path d="M214 104L252 96L266 132" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M110 110L100 138" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/></g>
    <path class="s-flow2" d="M64 92C54 82 46 82 38 90" fill="none" stroke="${O2}" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/>
    ${T(160, 40, "Recovery position · call for help", { a: "middle" })}`),

  /* Exposure: when you finish E */
  "exposure:r0": svg("Reassess: loop back from E to A", `
    ${["A", "B", "C", "D", "E"].map((l, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5, x = 160 + 62 * Math.cos(a), y = 92 + 62 * Math.sin(a); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="18" fill="${INK}"/>${T(x, y + 7, l, { a: "middle", size: 18, fill: "#fff", w: 500 })}`; }).join("")}
    <g class="s-orbit" style="transform-origin:160px 92px"><circle cx="160" cy="30" r="7" fill="${GREEN}"/></g>
    ${T(160, 98, "Again", { a: "middle", size: 14, fill: GREEN, w: 500 })}`),
  "exposure:r1": svg("Gather more: history, notes, observation charts and the drug chart", `
    <rect x="70" y="20" width="120" height="146" rx="10" fill="#fff" stroke="${INK}" stroke-width="2.4"/><rect x="104" y="12" width="52" height="16" rx="5" fill="#cfd3da" stroke="${INK}" stroke-width="2"/>
    ${["History", "Notes", "Obs chart", "Drug chart"].map((t, i) => q(i, `<path d="M86 ${52 + i * 28}l5 5 9-10" fill="none" stroke="${GREEN}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>${T(108, 60 + i * 28, t, { size: 13 })}`)).join("")}
    <path class="s-hl" d="M210 64h70M210 84h50M210 104h62" stroke="#cfd3da" stroke-width="5" stroke-linecap="round"/>`),
  "exposure:r2": svg("Hand over: a clear SBAR to your senior", `
    ${[["S", "Situation", BLUE], ["B", "Background", AMBER], ["A", "Assessment", "#7b4bd1"], ["R", "Recommendation", GREEN]].map(([l, t, c], i) =>
      q(i, `<rect x="24" y="${18 + i * 38}" width="196" height="30" rx="10" fill="${c}" opacity=".12"/><rect x="24" y="${18 + i * 38}" width="30" height="30" rx="10" fill="${c}"/>${T(39, 39 + i * 38, l, { a: "middle", fill: "#fff", w: 500 })}${T(64, 38 + i * 38, t, { size: 13 })}`)).join("")}
    <rect x="248" y="56" width="40" height="72" rx="9" fill="#fff" stroke="${INK}" stroke-width="2.4"/>
    <g class="s-ring"><path d="M298 74c6 6 6 18 0 24M308 66c10 10 10 30 0 40" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/></g>`),
});

/* Evaluate, identify, intervene: one cycle, the current step lit */
const eii = k => svg(["Evaluate", "Identify", "Intervene", "Evaluate again"][k] + ": one step of the evaluate, identify, intervene cycle", `
  <circle cx="160" cy="92" r="58" fill="none" stroke="#e6e8ec" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>
  ${[["Evaluate", 160, 34, "M135 40C116 46 104 58 100 76"], ["Identify", 228, 132, "M190 34C210 40 222 54 226 72"], ["Intervene", 92, 132, "M200 150C180 160 140 160 120 150"]].map(([t, x, y], j) => {
    const on = j === (k === 3 ? 0 : k), col = on ? GREEN : "#9aa0a8";
    return `<g class="${on ? "s-pulse" : ""}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${on ? 30 : 24}" fill="${on ? "#e6f5ee" : "#f1f2f4"}" stroke="${col}" stroke-width="${on ? 3 : 2}"/>
      <text x="${x}" y="${y + 4}" text-anchor="middle" font-family="Jost,sans-serif" font-size="${on ? 12.5 : 11}" font-weight="${on ? 500 : 400}" fill="${on ? INK : "#5c6068"}">${t}</text></g>`; }).join("")}
  <g fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M188 46C204 60 214 78 218 100"/><path d="M211 94l7 8 4-10"/>
    <path d="M198 140C178 150 144 150 124 140"/><path d="M131 135l-8 5 8 5"/>
    <g${k === 3 ? ` stroke="${GREEN}" stroke-width="3.4" class="s-pulse" style="transform-origin:100px 72px"` : ""}><path d="M78 104C76 82 100 52 130 44"/><path d="M122 40l9 4-5 8"/></g></g>
  <text x="160" y="96" text-anchor="middle" font-family="Jost,sans-serif" font-size="11" font-weight="${k === 3 ? 500 : 400}" fill="${k === 3 ? GREEN : "#5c6068"}">then again</text>
  ${T(14, 172, ["Look · listen · feel · measure", "Could this kill soon?", "Act now, then recheck", "Did it work? If not, round again"][k], { size: 12, fill: GREEN, w: 500 })}`);
Object.assign(SCENES, { "eii:0": eii(0), "eii:1": eii(1), "eii:2": eii(2), "eii:3": eii(3) });

/* Basic life support */
const lying = `<rect x="14" y="140" width="292" height="8" rx="4" fill="#e6e8ec"/>
  <path d="M70 140V120C70 112 76 108 84 108H250C262 108 270 116 270 126V140Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="50" cy="122" r="17" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>`;
Object.assign(SCENES, {
  "bls:0": svg("Check: tap and shout, then look for normal breathing and feel the carotid pulse for no more than 10 seconds", `${lying}
    <g class="s-tick"><path d="M58 104C66 96 80 96 88 102" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><path d="M84 96l6 6-8 3" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>
    <circle cx="246" cy="52" r="30" fill="#fff" stroke="${INK}" stroke-width="2.4"/><path d="M246 52V32" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <path class="s-sweep" d="M246 22A30 30 0 0 1 276 52" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
    ${T(246, 98, "10 s at most", { a: "middle", size: 12, fill: RED, w: 500 })}
    ${T(20, 46, "Response?", { size: 12 })}${T(20, 64, "Breathing normally?", { size: 12 })}${T(20, 82, "Carotid pulse?", { size: 12 })}`),
  "bls:1": svg("Call: the cardiac arrest team, and bring the defibrillator", `
    <rect x="58" y="34" width="60" height="104" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.6"/><rect x="67" y="47" width="42" height="66" rx="4" fill="#fdf1ef"/>
    ${T(88, 78, "CODE", { a: "middle", size: 12, fill: RED, w: 500 })}${T(88, 94, "BLUE", { a: "middle", size: 12, fill: RED, w: 500 })}
    <g class="s-ring"><path d="M40 62c-8 10-8 30 0 40M136 62c8 10 8 30 0 40" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/></g>
    <g class="s-team"><rect x="176" y="54" width="96" height="78" rx="12" fill="${GREEN}" stroke="${INK}" stroke-width="2.4"/><path d="M224 70l-12 22h12l-6 22 18-28h-12l6-16z" fill="#fff"/>${T(224, 150, "Defibrillator (AED)", { a: "middle", size: 12 })}</g>`),

});

/* ---------- signs of life: two kinds of patient ---------- */
const sol = k => svg(k ? "Signs of life: assess with ABCDE" : "No signs of life: start CPR", `
  <g transform="translate(10 66)"><circle cx="18" cy="28" r="10" fill="${SKIN}" stroke="${INK}" stroke-width="2"/><path d="M28 30h52c6 0 8 4 8 8v4H28z" fill="#a9c0dd" stroke="${INK}" stroke-width="2"/><rect x="0" y="42" width="96" height="5" rx="2.5" fill="#e6e8ec"/></g>
  <path d="M112 84l26-22 26 22-26 22z" fill="#fff" stroke="${INK}" stroke-width="2.2"/>${T(138, 88, "?", { a: "middle", size: 16, w: 500 })}
  ${T(138, 124, "Signs of life?", { a: "middle", size: 11.5, w: 500 })}
  <path d="M164 84C180 84 182 50 200 50" fill="none" stroke="${k ? "#c4c8cf" : RED}" stroke-width="${k ? 2 : 3.2}"/>
  <path d="M164 84C180 84 182 128 200 128" fill="none" stroke="${k ? GREEN : "#c4c8cf"}" stroke-width="${k ? 3.2 : 2}"/>
  <g class="${k ? "" : "s-pulse"}" style="transform-origin:252px 50px"><rect x="200" y="30" width="108" height="40" rx="12" fill="${k ? "#f4f5f7" : "#fdecea"}" stroke="${k ? "#c4c8cf" : RED}" stroke-width="2"/>
    ${T(254, 47, "No", { a: "middle", size: 10.5, fill: k ? "#8a8f99" : RED, w: 500 })}${T(254, 62, "CPR · BLS", { a: "middle", size: 13, fill: k ? "#8a8f99" : INK, w: 500 })}</g>
  <g class="${k ? "s-pulse" : ""}" style="transform-origin:252px 128px"><rect x="200" y="108" width="108" height="40" rx="12" fill="${k ? "#e6f5ee" : "#f4f5f7"}" stroke="${k ? GREEN : "#c4c8cf"}" stroke-width="2"/>
    ${T(254, 125, "Yes", { a: "middle", size: 10.5, fill: k ? GREEN : "#8a8f99", w: 500 })}${T(254, 140, "A B C D E", { a: "middle", size: 13, fill: k ? INK : "#8a8f99", w: 500 })}</g>
  ${T(14, 172, k ? "Responds · breathes · moves · has a pulse" : "No response · no normal breathing · no pulse", { size: 11.5, fill: k ? GREEN : RED, w: 500 })}`);
Object.assign(SCENES, { "sol:0": sol(0), "sol:1": sol(1) });

/* ---------- x: exsanguinating haemorrhage first (xABCDE) ---------- */
const LEG = `<path d="M20 118C60 108 130 106 190 110C220 112 250 114 270 112L300 108L304 132L270 136C240 140 200 142 150 142C100 142 50 140 20 138Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
Object.assign(SCENES, {
  "xh:0": svg("Catastrophic haemorrhage: bright red blood spurting from a thigh wound and pooling fast", `
    <rect x="10" y="150" width="300" height="6" rx="3" fill="#e6e8ec"/>${LEG}
    <path d="M134 112c4-2 10-2 14 0" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
    <g class="s-spurt"><path d="M140 110C136 80 150 60 168 58" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round"/><path d="M142 110C146 86 166 74 186 78" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/></g>
    <ellipse class="s-pool" cx="160" cy="152" rx="70" ry="5" fill="${RED}" opacity=".75"/>
    ${T(14, 30, "Spurting or pouring blood", { size: 13, fill: RED, w: 500 })}${T(14, 48, "Can kill in 2–3 minutes", { size: 12 })}`),
  "xh:1": svg("Where catastrophic bleeding happens: limbs, the junctions (neck, armpit, groin) and the scalp", `
    <g transform="translate(110 14)"><circle cx="50" cy="16" r="13" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <path d="M36 34h28l14 10-8 46-6-30v84H52V104h-4v40H36V60l-6 30-8-46z" fill="${SKIN}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      ${[[50, 4, 0], [50, 32, 1], [32, 44, 2], [68, 44, 2], [42, 96, 3], [58, 96, 3], [22, 80, 4], [78, 80, 4], [43, 124, 4], [57, 124, 4]].map(([x, y, i]) => `<g class="q" style="--i:${i}"><circle cx="${x}" cy="${y}" r="5" fill="${RED}"/><circle class="s-pulse" style="transform-origin:${x}px ${y}px" cx="${x}" cy="${y}" r="8" fill="none" stroke="${RED}" stroke-width="1.5" opacity=".6"/></g>`).join("")}</g>
    ${T(14, 36, "Scalp", { size: 12 })}${T(14, 54, "Neck", { size: 12 })}${T(14, 72, "Armpits", { size: 12 })}${T(14, 112, "Groin", { size: 12 })}
    ${T(306, 96, "Limbs", { a: "end", size: 12 })}${T(306, 114, "(arms, thighs)", { a: "end", size: 11, fill: "#8a8f99" })}
    ${T(306, 160, "Not internal: that is C", { a: "end", size: 11, fill: "#8a8f99" })}`),
  "xh:2": svg("Stop it: firm direct pressure, then a tourniquet high and tight on the limb with the time written, or pack a junctional wound", `
    <rect x="10" y="150" width="300" height="6" rx="3" fill="#e6e8ec"/>${LEG}
    <path d="M134 112c4-2 10-2 14 0" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
    <g class="q" style="--i:0"><path d="M118 92c10 6 28 6 38 0l-2 22h-34z" fill="#cfe4ff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>${T(137, 84, "Press", { a: "middle", size: 11 })}</g>
    <g class="q" style="--i:1"><rect x="64" y="104" width="16" height="42" rx="4" fill="#20252c"/><rect x="58" y="96" width="28" height="7" rx="3" fill="#20252c"/>
      <rect x="44" y="60" width="54" height="22" rx="6" fill="#fff" stroke="${INK}" stroke-width="1.8"/>${T(71, 75, "T 14:05", { a: "middle", size: 11, w: 500 })}
      ${T(14, 48, "Tourniquet: high and tight", { size: 12 })}</g>
    <g class="q" style="--i:2">${T(306, 30, "x done → A B C D E", { a: "end", size: 13, fill: GREEN, w: 500 })}</g>
    ${T(14, 30, "Bleeding stopped?", { size: 13, fill: RED, w: 500 })}`),
});

/* ---------- BLS compressions: straight arms, the chest goes down 5–6 cm and all the way back up, blood reaches the brain ---------- */
SCENES["bls:2"] = svg("Chest compressions seen from the side: straight arms, interlocked hands on the lower half of the breastbone, the chest goes down 5 to 6 centimetres and comes all the way back up, and each push sends blood from the heart to the brain", `
  <g class="s-push">
    <path d="M132 40C128 52 130 60 134 66H166C170 60 172 52 168 40C162 36 138 36 132 40Z" fill="#c9d6e8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="150" cy="22" r="13" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
    <path d="M136 44L146 102M164 44L154 102" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
    <path d="M136 44L141 72M164 44L159 72" stroke="#5c7fae" stroke-width="8.5" stroke-linecap="round"/>
    <path d="M141 72L146 102M159 72L154 102" stroke="${SKIN}" stroke-width="8.5" stroke-linecap="round"/>
    <ellipse cx="150" cy="110" rx="17" ry="7" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
    <path d="M136 108c4-6 24-6 28 0" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <path d="M140 106v4M146 105v5M152 105v5M158 106v4" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/></g>
  <circle cx="44" cy="128" r="17" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
  <ellipse class="s-brain" cx="40" cy="123" rx="10" ry="7" fill="#f6a6b8"/>
  <path d="M60 158V132C72 126 88 122 102 120V134H198V120C232 120 270 124 306 128V158Z" fill="#a9c0dd" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <g class="s-chest"><path d="M100 120C120 116 180 116 200 120V138H100Z" fill="#a9c0dd"/><path d="M100 120C120 116 180 116 200 120" fill="none" stroke="${INK}" stroke-width="2"/></g>
  <path class="s-heartsq" d="M150 154c-10-4-16-10-16-16a6 6 0 0 1 11-3 6 6 0 0 1 11 3c0 6-6 12-6 16z" fill="${RED}" style="transform-origin:150px 154px"/>
  <path d="M140 144C118 144 80 142 56 130" fill="none" stroke="${SOFT}" stroke-width="4" stroke-linecap="round"/>
  <path class="s-bflow" d="M140 144C118 144 80 142 56 130" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 22"/>
  <rect x="10" y="158" width="300" height="6" rx="3" fill="#e6e8ec"/>
  <path d="M212 88v16M207 93l5-5 5 5M207 99l5 5 5-5" fill="none" stroke="${RED}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  ${T(222, 94, "5–6 cm down", { size: 11.5, fill: RED, w: 500 })}${T(222, 108, "all the way up", { size: 11.5, fill: GREEN, w: 500 })}
  ${T(14, 26, "100–120 a minute", { size: 13, w: 500 })}${T(14, 44, "Straight arms", { size: 12 })}${T(14, 60, "30:2 · pauses < 10 s", { size: 12 })}
  ${T(14, 100, "Blood to the brain", { size: 11.5, fill: RED, w: 500 })}`);

/* ---------- recovery position, seen from above ---------- */
SCENES["disability:r2"] = svg("Recovery position seen from above. The patient lies on his left side facing you: lower arm out in front at a right angle with the palm up, the back of the upper hand under his cheek, the upper leg bent at the hip and knee so the knee rests on the floor in front, the head tilted back with the mouth angled down", `
  <rect x="4" y="4" width="312" height="172" rx="14" fill="#eef0f3"/>
  ${T(14, 20, "Seen from above · he faces you", { size: 10.5, fill: "#8a8f99" })}
  ${limb("M96 92L118 128L76 140", 11, "#a9c0dd")}<ellipse cx="68" cy="140" rx="9" ry="6" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/><path d="M64 138h8" stroke="#c9a493" stroke-width="1.2"/>
  <path d="M188 70C222 70 262 72 296 74C302 76 302 86 296 88C262 90 222 92 190 94Z" fill="#5c6f8a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M296 74c8 0 12 4 12 7s-4 7-12 7z" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
  <path d="M84 58C100 50 150 48 176 54C196 58 206 70 204 84C202 98 192 106 176 108C150 112 108 110 90 104C78 98 74 66 84 58Z" fill="#a9c0dd" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M182 94C198 104 214 124 226 142L268 140L270 154L218 158C204 140 188 118 176 104Z" fill="#5c6f8a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M268 140c8-2 14 2 14 7s-6 9-14 7z" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
  <circle cx="222" cy="146" r="3" fill="#3e4d63"/>
  <path d="M60 60C46 62 38 74 40 88C42 100 52 108 64 108C70 108 74 106 78 102L82 66C76 60 68 58 60 60Z" fill="${SKIN}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M60 60C50 62 44 70 44 78C52 70 66 66 80 66" fill="#3a2c26"/>
  <path d="M48 98l-6 6M52 104c-2 3-6 5-9 5" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
  ${limb("M100 100L104 124L62 116", 10, "#a9c0dd")}<ellipse cx="54" cy="112" rx="9" ry="5.5" fill="${SKIN}" stroke="${INK}" stroke-width="1.6" transform="rotate(-20 54 112)"/>
  <path class="s-flow2" d="M38 108c-6 4-10 10-10 16" fill="none" stroke="${O2}" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round"/>
  ${q(0, `<circle cx="34" cy="128" r="9" fill="${GREEN}"/>${T(34, 132, "1", { a: "middle", size: 11, fill: "#fff", w: 500 })}`)}
  ${q(1, `<circle cx="94" cy="154" r="9" fill="${GREEN}"/>${T(94, 158, "2", { a: "middle", size: 11, fill: "#fff", w: 500 })}`)}
  ${q(2, `<circle cx="214" cy="126" r="9" fill="${GREEN}"/>${T(214, 130, "3", { a: "middle", size: 11, fill: "#fff", w: 500 })}`)}
  ${q(3, `<circle cx="30" cy="70" r="9" fill="${GREEN}"/>${T(30, 74, "4", { a: "middle", size: 11, fill: "#fff", w: 500 })}`)}
  ${q(0, T(204, 18, "1 Hand under cheek", { size: 10 }))}${q(1, T(204, 31, "2 Arm out, palm up", { size: 10 }))}
  ${q(2, T(204, 44, "3 Top knee bent", { size: 10 }))}${q(3, T(204, 57, "4 Head back, mouth down", { size: 10 }))}`);

/* ---------- log roll, seen from the side of the trolley ----------
   The team stands behind the trolley; the leader holds the head. On the count the patient turns towards them as one unit,
   so from this side you see his back and spine. */
const SCRUB = { lead: RED, a: "#2f6fb5", b: "#2f6fb5", c: "#2f6fb5", exam: "#1f7a4d" };
const lrLimb = (d, c, w = 9) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 2.4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const lrHand = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5.5" ry="4.2" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>`;
const helperBody = (x, c) => `
  <path d="M${x - 16} 92C${x - 16} 66 ${x - 10} 54 ${x} 54S${x + 16} 66 ${x + 16} 92Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="${x}" cy="40" r="11" fill="${SKIN}" stroke="${INK}" stroke-width="2"/><path d="M${x - 11} 37c2-9 20-9 22 0" fill="#3a2c26"/>`;
const helperArms = (x, c, ax, ay, bx, by) => `${lrLimb(`M${x - 10} 62Q${(x + ax) / 2 - 4} ${ay - 22} ${ax} ${ay}`, c)}${lrLimb(`M${x + 10} 62Q${(x + bx) / 2 + 4} ${by - 22} ${bx} ${by}`, c)}${lrHand(ax, ay)}${lrHand(bx, by)}`;
const trolley = `<rect x="34" y="122" width="262" height="10" rx="4" fill="#cfd4db" stroke="${INK}" stroke-width="1.6"/>
  <path d="M60 132v12M270 132v12" stroke="#8a919b" stroke-width="4"/><circle cx="60" cy="148" r="4.5" fill="#5c6068"/><circle cx="270" cy="148" r="4.5" fill="#5c6068"/>`;
/* lying on his back: his left side towards us */
const supine = `
  <circle cx="66" cy="110" r="13" fill="${SKIN}" stroke="${INK}" stroke-width="2"/><path d="M62 97c-2-4 2-8 8-6" fill="none" stroke="${INK}" stroke-width="1.6"/>
  <path d="M74 99l6-3" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M78 104C90 98 104 96 120 96C150 96 176 98 192 102L192 122H78Z" fill="#a9c0dd" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M190 104C220 104 260 106 284 108L284 122H190Z" fill="#5c6f8a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M284 106c4-6 8-10 10-8s-2 10-2 24h-8z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
/* turned on his side, facing the team: his back towards us */
const rolled = `
  <circle cx="66" cy="100" r="14" fill="#3a2c26" stroke="${INK}" stroke-width="2"/><path d="M58 110c4 4 12 4 16 0" fill="none" stroke="${SKIN}" stroke-width="3" stroke-linecap="round"/>
  <path d="M78 96C84 76 100 70 120 70C150 70 178 74 190 82C198 92 198 112 192 122H80C76 114 76 104 78 96Z" fill="#a9c0dd" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M188 84C214 86 254 90 284 94L284 122H190C196 110 196 94 188 84Z" fill="#5c6f8a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M196 108C230 108 260 108 284 108" fill="none" stroke="#3e4d63" stroke-width="1.6"/>
  <path d="M96 84c8 6 10 12 8 18M128 80c-6 6-8 14-4 20" fill="none" stroke="#7f97b8" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M190 84c-6 12-6 26 0 38" fill="none" stroke="#3e4d63" stroke-width="1.6"/>
  <path d="M84 98C112 96 150 96 186 98" fill="none" stroke="${RED}" stroke-width="2.2" stroke-dasharray="2 5" stroke-linecap="round"/>
  <path d="M284 96c6 0 10 4 10 13s-4 13-10 13z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>`;
const leader = (hy) => `
  <path d="M6 100C6 74 12 62 22 62S38 74 38 100Z" fill="${SCRUB.lead}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="24" cy="48" r="11" fill="${SKIN}" stroke="${INK}" stroke-width="2"/><path d="M13 45c2-9 20-9 22 0" fill="#3a2c26"/>
  ${lrLimb(`M30 70L50 ${hy - 14}L56 ${hy - 6}`, SCRUB.lead)}${lrLimb(`M34 74L58 ${hy + 6}L62 ${hy + 10}`, SCRUB.lead)}${lrHand(58, hy - 6)}${lrHand(63, hy + 10)}`;
/* arms cross: 1 shoulder + hip, 2 waist + thigh, 3 thigh + lower leg */
const team = (y) => helperBody(118, SCRUB.a) + helperBody(182, SCRUB.b) + helperBody(246, SCRUB.c) +
  helperArms(182, "#3d7fc4", 152, y, 222, y + 4) + helperArms(118, SCRUB.a, 94, y, 178, y + 2) + helperArms(246, "#245b94", 206, y + 4, 272, y + 6);
const examiner = `<g class="lr-exam">
  <path d="M120 180C120 160 128 150 142 150S164 160 164 180Z" fill="${SCRUB.exam}" stroke="${INK}" stroke-width="2"/>
  <circle cx="142" cy="140" r="11" fill="#3a2c26" stroke="${INK}" stroke-width="2"/>
  <g class="lr-sweep">${lrLimb("M156 156L150 128L132 102", SCRUB.exam)}${lrHand(130, 100)}</g></g>`;
const logroll = k => {
  const lab = ["The team: leader at the head, three at the side", "“Ready, brace, roll”: one unit, spine in line", "Look at the whole back", "“Ready, brace, roll back”"][k];
  const desc = ["Side view of a patient on a trolley. The leader stands at the head holding it in line; three helpers behind the trolley have their hands on his shoulder, hip and leg; a fifth person waits to examine the back.",
    "On the leader's count the team turns the patient towards them as one unit, so from this side you see his back.",
    "With the patient on his side, the fifth person runs a hand down the spine and looks over the whole back.",
    "On the leader's count the team rolls the patient back onto his back as one unit."][k];
  const anim = k === 1 ? "lr-roll" : k === 3 ? "lr-back" : "";
  return svg(desc, `
    ${trolley}
    ${k === 0 ? `<g>${team(100)}</g>${supine}${leader(108)}` : k === 2 ? `<g>${team(74)}</g>${rolled}${leader(98)}${examiner}` : `
      <g class="${anim} lr-a">${team(100)}</g><g class="${anim} lr-b">${team(74)}</g>
      <g class="${anim} lr-a">${supine}</g><g class="${anim} lr-b">${rolled}</g>
      <g class="${anim} lr-a">${leader(108)}</g><g class="${anim} lr-b">${leader(98)}</g>`}
    ${k === 0 ? `${T(110, 16, "1 Shoulder + hip", { a: "middle", size: 9.5 })}${T(188, 16, "2 Waist + thigh", { a: "middle", size: 9.5 })}${T(262, 16, "3 Thigh + leg", { a: "middle", size: 9.5 })}${T(306, 30, "Arms cross: one unit", { a: "end", size: 9.5, fill: GREEN, w: 500 })}${T(6, 172, "Leader: head and neck, gives the count", { size: 11, fill: RED, w: 500 })}` : ""}
    ${k === 2 ? `${T(6, 162, "Spine: tender? a step?", { size: 10.5, fill: RED })}${T(6, 175, "Wounds, bruises, burns", { size: 10.5 })}` : ""}
    ${k === 1 || k === 3 ? T(306, 172, k === 1 ? "Head, neck and spine stay in line" : "Back flat together, then cover him", { a: "end", size: 11, fill: GREEN, w: 500 }) : ""}
    ${k ? T(6, 172, lab, { size: 12, fill: k === 2 ? RED : INK, w: 500 }).replace('y="172"', k === 1 || k === 3 ? 'y="16"' : 'y="16"') : ""}`);
};
Object.assign(SCENES, { "logroll:0": logroll(0), "logroll:1": logroll(1), "logroll:2": logroll(2), "logroll:3": logroll(3) });

/* ---------- C: the heart as a pump. Shock from a problem before, at, after or around the pump ---------- */
const pump = k => {
  const lowTank = k === 1, weak = k === 2, wide = k === 3, squeeze = k === 4;
  const speed = k === 0 ? 1.2 : 3.2, pw = wide ? 14 : 8;
  const flow = (d, w = 8) => `<path d="${d}" fill="none" stroke="#f3c2bb" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path class="s-pflow" style="animation-duration:${speed}s" d="${d}" fill="none" stroke="${RED}" stroke-width="${Math.max(3, w - 4)}" stroke-linecap="round" stroke-dasharray="6 14"/>`;
  const on = j => j === k ? RED : INK;
  return svg(["The circulation as a pump: a tank of blood, the pump, the pipes and the tissues", "Before the pump: not enough blood coming in, from bleeding or dehydration", "At the pump: the pump itself fails, from a heart attack or an arrhythmia", "After the pump: the pipes are too wide and leaky, from sepsis or anaphylaxis", "Around the pump: something squeezes or blocks the pump, from tamponade, tension pneumothorax or a big clot in the lung"][k], `
    ${flow("M84 120H126", 8)}${flow(`M194 96H${wide ? 246 : 240}V64H284`, pw)}${flow("M300 92V150H52V138", 8)}
    <rect x="20" y="58" width="64" height="80" rx="10" fill="#fff" stroke="${on(1)}" stroke-width="${k === 1 ? 3 : 2}"/>
    <rect class="${lowTank ? "s-drain2" : ""}" x="24" y="${lowTank ? 112 : 72}" width="56" height="${lowTank ? 22 : 62}" rx="6" fill="${RED}" opacity=".8"/>
    ${lowTank ? `<path class="s-drip2" d="M52 144c-3 5-4 7-4 9a4 4 0 0 0 8 0c0-2-1-4-4-9z" fill="${RED}"/>` : ""}
    ${T(52, 50, "Tank · veins", { a: "middle", size: 11, fill: on(1) })}
    ${squeeze ? `<circle class="s-squeeze2" cx="160" cy="104" r="46" fill="#f8d9b8" stroke="${AMBER}" stroke-width="3" opacity=".9" style="transform-origin:160px 104px"/>` : ""}
    <g class="${weak ? "s-pumpweak" : squeeze ? "s-pumpsq" : "s-pumpok"}" style="transform-origin:160px 104px">
      <path d="M160 140c-26-12-38-28-38-44a19 19 0 0 1 38-6 19 19 0 0 1 38 6c0 16-12 32-38 44z" fill="${weak ? "#e9a39a" : RED}" stroke="${on(2)}" stroke-width="${k === 2 ? 3 : 2}"/>
      ${weak ? `<path d="M150 92l8 10-6 8 10 10" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` : ""}</g>
    ${T(160, 172, squeeze ? "Pump · squeezed" : "Pump", { a: "middle", size: 11, fill: k === 2 || k === 4 ? RED : INK })}
    <rect x="276" y="48" width="38" height="44" rx="8" fill="#fff" stroke="${on(3)}" stroke-width="${k === 3 ? 3 : 2}"/>${T(295, 74, "tissue", { a: "middle", size: 10 })}
    ${wide ? `<g class="s-leak">${[200, 222, 246].map(x => `<path d="M${x} ${x > 240 ? 76 : 106}c-2 4-3 6-3 7a3 3 0 0 0 6 0c0-1-1-3-3-7z" fill="${RED}"/>`).join("")}</g>` : ""}
    ${T(250, 46, "Pipes · arteries", { a: "middle", size: 10.5, fill: on(3) })}
    ${T(14, 18, ["Tank → pump → pipes → tissue → back", "Before the pump: hypovolaemic", "At the pump: cardiogenic", "After the pump: distributive", "Around the pump: obstructive"][k], { size: 12.5, fill: k ? RED : INK, w: 500 })}`);
};
Object.assign(SCENES, { "pump:0": pump(0), "pump:1": pump(1), "pump:2": pump(2), "pump:3": pump(3), "pump:4": pump(4) });

/* ---------- B: V/Q mismatch, two air sacs and the blood flowing under them ---------- */
const vq = k => {
  const V = "#2f5fa8", Q = "#c33a2c";            /* deoxygenated / oxygenated */
  const L = 95, R = 225;
  /* sac: x, state ("open" | "blocked") ; vessel: x, state ("flow" | "blue" | "none" | "narrow" | "wide") */
  const sac = (x, st) => st === "poor"
    ? `<g><circle cx="${x}" cy="62" r="25" fill="#eef4f8" stroke="${INK}" stroke-width="2"/>
        <g class="vq-o2">${[[-6, -4], [8, 6]].map(([dx, dy], i) => `<circle cx="${x + dx}" cy="${62 + dy}" r="3.2" fill="${O2}" style="animation-delay:${i * -1}s"/>`).join("")}</g>
        ${T(x, 58, "a little air", { a: "middle", size: 10, fill: "#5c6068" })}</g>`
    : st === "blocked"
    ? `<g><circle cx="${x}" cy="62" r="24" fill="#eadfd3" stroke="${INK}" stroke-width="2"/>
        <path d="M${x - 23.6} 66q6-5 11.8 0t11.8 0 11.8 0 11.8 0A24 24 0 0 1 ${x - 23.6} 66z" fill="#d9c3a8" opacity=".9"/>
        <path class="vq-x" d="M${x - 7} 26l14 12M${x + 7} 26l-14 12" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
        ${T(x, 56, "fluid", { a: "middle", size: 10.5, fill: "#7a5a38" })}</g>`
    : `<g><circle cx="${x}" cy="62" r="28" fill="#e3f1fb" stroke="${INK}" stroke-width="2"/>
        <g class="vq-o2">${[[-10, -8], [8, -12], [0, 6], [12, 8], [-12, 10]].map(([dx, dy], i) => `<circle cx="${x + dx}" cy="${62 + dy}" r="3.6" fill="${O2}" style="animation-delay:${i * -0.5}s"/>`).join("")}</g></g>`;
  const vessel = (x, st) => {
    const w = st === "narrow" ? 6 : st === "wide" || st === "wideblue" ? 18 : 14, y = 104;
    const band = `<rect x="${x - 58}" y="${y - w / 2}" width="116" height="${w}" rx="${w / 2}" fill="#f6d2cc" stroke="#e0a59c" stroke-width="1"/>`;
    if (st === "none") return band + `<g class="vq-clot"><ellipse cx="${x - 40}" cy="${y}" rx="11" ry="9" fill="#7a1d14"/><path d="M${x - 50} ${y - 6}l-6-4M${x - 48} ${y + 7}l-6 4" stroke="#7a1d14" stroke-width="2" stroke-linecap="round"/></g>
      ${T(x - 24, y + 4, "clot", { size: 10.5, fill: "#7a1d14", w: 500 })}`;
    const n = st === "narrow" ? 2 : st === "wide" || st === "wideblue" ? 6 : 4, dur = st === "narrow" ? 5 : 3;
    const cls = st === "blue" || st === "wideblue" || st === "narrow" ? "vq-cell stay" : "vq-cell";
    return band + `<g>${Array.from({ length: n }, (_, i) => `<circle class="${cls}" cx="${x - 52}" cy="${y}" r="${st === "narrow" ? 3 : 5}" style="animation-duration:${dur}s;animation-delay:${(-i * dur / n).toFixed(2)}s"/>`).join("")}</g>`;
  };
  const airway = (blockL, narrowL) => `<path d="M160 25V29M160 29Q${L} 29 ${L} 36M160 29Q${R} 29 ${R} 36" fill="none" stroke="#b8d7ee" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="vq-air"><circle cx="160" cy="26" r="3" fill="${O2}"/></g>${narrowL ? `<path d="M${L - 5} 30h10" stroke="#e9eef3" stroke-width="5"/><rect x="${L - 7}" y="29" width="3" height="8" rx="1" fill="#c9a36a"/><rect x="${L + 4}" y="29" width="3" height="8" rx="1" fill="#c9a36a"/>` : ""}${blockL ? `<rect x="${L - 6}" y="28" width="12" height="9" rx="3" fill="#c9a36a" stroke="${INK}" stroke-width="1.4"/>` : ""}`;
  const mark = v => v === 1 ? "✓" : v === 0 ? "✗" : v;
  const tag = (x, air, blood, txt, col) => `${T(x, 134, `Air ${mark(air)} · Blood ${mark(blood)}`, { a: "middle", size: 11, w: 500, fill: col || INK })}${txt ? T(x, 148, txt, { a: "middle", size: 10.5, fill: col || "#5c6068" }) : ""}`;
  const co2 = `<g class="s-co2up">${[232, 246, 260, 274].map((x, i) => `<circle cx="${x}" cy="${146 + (i % 2) * 7}" r="4" fill="#7a7f8a"/>`).join("")}${T(282, 154, "CO₂ ↑", { size: 11, fill: "#5c6068", w: 500 })}</g>`;
  const head = ["Air and blood meet: V/Q ≈ 1", "Low V/Q: blood, but no air", "High V/Q: air, but no blood", "The squeeze sends blood to the air", "High O₂ undoes the squeeze"][k];
  const foot = ["Blue cells in, red cells out", "Blue blood slips through: SpO₂ falls", "Wasted breaths: dead space", "Less blood to the bad sac, more to the good", "More blood past sacs that clear CO₂ poorly: CO₂ rises"][k];
  const body = [
    airway(false) + sac(L, "open") + sac(R, "open") + vessel(L, "flow") + vessel(R, "flow") + tag(L, 1, 1, "matched", GREEN) + tag(R, 1, 1, "matched", GREEN),
    airway(true) + sac(L, "blocked") + sac(R, "open") + vessel(L, "blue") + vessel(R, "flow") + tag(L, 0, 1, "low V/Q (shunt)", RED) + tag(R, 1, 1, "matched", GREEN),
    airway(false) + sac(L, "open") + sac(R, "open") + vessel(L, "flow") + vessel(R, "none") + tag(L, 1, 1, "matched", GREEN) + tag(R, 1, 0, "high V/Q (dead space)", RED),
    airway(true) + sac(L, "blocked") + sac(R, "open") + vessel(L, "narrow") + vessel(R, "wide") + tag(L, 0, "↓", "vessel squeezed", AMBER) + tag(R, 1, 1, "gets more blood", GREEN)
      + `<path class="vq-squeeze" d="M${L - 30} 90l6 8M${L - 30} 118l6-8M${L + 30} 90l-6 8M${L + 30} 118l-6-8" stroke="${AMBER}" stroke-width="2.4" stroke-linecap="round"/>`,
    airway(false, true) + sac(L, "poor") + sac(R, "open") + vessel(L, "wideblue") + vessel(R, "flow") + tag(L, "↓", "↑", "O₂ relaxes the squeeze", RED) + tag(R, 1, 1, "", GREEN) + co2,
  ][k];
  return svg(`V/Q mismatch. ${head}. ${foot}.`, `${body}${T(14, 18, head, { size: 12.5, fill: k ? RED : INK, w: 500 })}${T(14, 174, foot, { size: 11.5 })}`);
};
Object.assign(SCENES, { "vq:0": vq(0), "vq:1": vq(1), "vq:2": vq(2), "vq:3": vq(3), "vq:4": vq(4) });

/* ---------- B: why too much oxygen raises CO2 in COPD ---------- */
const alv = (x, open, cls = "") => `<g class="${cls}"><circle cx="${x}" cy="62" r="${open ? 30 : 22}" fill="${open ? "#e3f1fb" : "#f1e6e6"}" stroke="${INK}" stroke-width="2"/></g>`;
Object.assign(SCENES, {
  "copd:0": svg("Ventilation and perfusion: oxygen opens up blood vessels next to poorly ventilated air sacs, so blood bypasses the good air sacs and carbon dioxide is not cleared", `
    ${alv(90, true)}${alv(230, false)}${T(90, 66, "good air", { a: "middle", size: 11 })}${T(230, 66, "poor air", { a: "middle", size: 11 })}
    <path d="M20 128H300" stroke="#f3c2bb" stroke-width="10" stroke-linecap="round"/>
    <path d="M90 92V122" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>
    <path class="s-vopen" d="M230 86V122" stroke="${RED}" stroke-width="3" stroke-linecap="round" style="transform-origin:230px 104px"/>
    <g class="s-co2up">${[200, 214, 228, 242, 256].map((x, i) => `<circle cx="${x}" cy="${142 + (i % 2) * 8}" r="4" fill="#7a7f8a"/>`).join("")}${T(266, 152, "CO₂", { size: 11, fill: "#5c6068" })}</g>
    ${T(14, 18, "High O₂ opens vessels by the poor air sacs", { size: 12.5, fill: RED, w: 500 })}${T(14, 172, "Blood passes air sacs that can't clear CO₂", { size: 11.5 })}`),
  "copd:1": svg("Haldane effect: as oxygen binds haemoglobin, carbon dioxide is pushed off into the blood", `
    <circle cx="160" cy="92" r="44" fill="${SOFT}" stroke="${RED}" stroke-width="2.4"/>${T(160, 97, "Hb", { a: "middle", size: 18, w: 500, fill: RED })}
    <g class="s-o2in">${[[100, 46], [220, 46], [96, 130], [224, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${O2}"/>${T(x, y + 4, "O₂", { a: "middle", size: 8.5, fill: "#fff", w: 500 })}`).join("")}</g>
    <g class="s-co2out">${[[160, 48], [204, 92], [116, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#7a7f8a"/>${T(x, y + 4, "CO₂", { a: "middle", size: 7.5, fill: "#fff", w: 500 })}`).join("")}</g>
    ${T(14, 18, "O₂ pushes CO₂ off haemoglobin", { size: 12.5, fill: RED, w: 500 })}${T(14, 172, "More CO₂ dissolved in the blood", { size: 11.5 })}`),
  "copd:2": svg("Rising carbon dioxide: drowsiness, a flapping tremor, a warm bounding pulse, then respiratory acidosis and arrest", `
    <rect x="200" y="40" width="96" height="78" rx="12" fill="#20252c"/>${T(248, 62, "PaCO₂", { a: "middle", size: 11, fill: "#b8bcc6" })}
    <text class="s-co2n" x="248" y="94" text-anchor="middle" font-family="Jost,sans-serif" font-size="24" fill="#ff7a66">↑</text>${T(248, 110, "pH ↓", { a: "middle", size: 11, fill: "#ff7a66" })}
    <circle cx="96" cy="86" r="34" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
    <path class="s-droop" d="M80 82c4 3 8 3 12 0M102 82c4 3 8 3 12 0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M86 102c6 2 14 2 20 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    <g class="s-z">${T(132, 56, "z", { size: 16 })}${T(144, 44, "z", { size: 12 })}</g>
    ${T(14, 18, "CO₂ narcosis", { size: 12.5, fill: RED, w: 500 })}${T(14, 150, "Drowsy · flapping tremor · bounding pulse", { size: 11.5 })}${T(14, 168, "Then acidosis and respiratory arrest", { size: 11.5 })}`),
  "copd:3": svg("Target saturation 88 to 92 percent with a controlled Venturi mask, then check a blood gas", `
    <path d="M70 60c20-14 50-14 70 0l-6 50c-16 10-42 10-58 0z" fill="#e3f1fb" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="92" y="110" width="26" height="22" rx="5" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="92" y="132" width="26" height="12" rx="3" fill="#2563c9"/>${T(105, 162, "28%", { a: "middle", size: 12, w: 500, fill: BLUE })}
    <rect x="186" y="54" width="110" height="70" rx="12" fill="#20252c"/>${T(241, 76, "SpO₂ target", { a: "middle", size: 11, fill: "#b8bcc6" })}${T(241, 106, "88–92%", { a: "middle", size: 22, fill: "#7ee0a8", w: 500 })}
    ${T(14, 18, "Controlled oxygen, not none", { size: 12.5, fill: GREEN, w: 500 })}${T(186, 146, "Check a blood gas", { size: 11.5 })}`),
});

/* ---------- D: the brain needs pressure and oxygen ---------- */
Object.assign(SCENES, {
  "brain:0": svg("Cerebral perfusion pressure equals mean arterial pressure minus intracranial pressure: as pressure inside the skull rises, blood flow to the brain falls", `
    <ellipse cx="96" cy="92" rx="66" ry="58" fill="#fff" stroke="${INK}" stroke-width="3"/>
    <path class="s-icp" d="M96 92m-50 0a50 44 0 1 0 100 0a50 44 0 1 0-100 0" fill="#f9d9e6" stroke="#c2367a" stroke-width="2" style="transform-origin:96px 92px"/>
    <path d="M96 170V146" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><path class="s-bin" d="M96 172V140" stroke="#fff" stroke-width="3" stroke-dasharray="4 8" stroke-linecap="round"/>
    ${T(196, 66, "CPP = MAP − ICP", { size: 15, w: 500 })}
    ${T(196, 92, "Low BP → less flow", { size: 12, fill: RED })}${T(196, 110, "Swelling → less flow", { size: 12, fill: RED })}
    ${T(196, 140, "Keep BP up, O₂ up", { size: 12.5, fill: GREEN, w: 500 })}
    ${T(14, 18, "The brain needs pressure", { size: 12.5, w: 500 })}`),
  "brain:1": svg("Secondary brain injury: hypoxia, low blood pressure, low or high glucose, high carbon dioxide and fever all damage the injured brain further", `
    ${[["Low O₂", 0], ["Low BP", 1], ["Glucose < 70 or > 180", 2], ["High CO₂", 3], ["Fever", 4]].map(([t, i]) => q(i, `<rect x="${i % 2 ? 166 : 14}" y="${34 + Math.floor(i / 2) * 44}" width="140" height="34" rx="10" fill="#fdecea" stroke="${RED}" stroke-width="1.6"/>${T((i % 2 ? 166 : 14) + 70, 56 + Math.floor(i / 2) * 44, t, { a: "middle", size: 12, w: 500 })}`)).join("")}
    ${T(14, 20, "Second hits you can prevent", { size: 12.5, fill: RED, w: 500 })}`),
  "brain:2": svg("A blown pupil after head injury: a growing clot pushes the brain down onto the third cranial nerve, and the pupil on the same side becomes large and unreactive", `
    <path d="M30 96C30 52 64 26 110 26S190 52 190 96c0 26-12 42-26 52H56C42 138 30 122 30 96z" fill="#fff" stroke="${INK}" stroke-width="3"/>
    <path d="M44 96C44 62 72 40 110 40S176 62 176 96c0 20-8 34-20 42H64C52 130 44 116 44 96z" fill="#f9d9e6" stroke="#c2367a" stroke-width="1.6"/>
    <path class="s-clot" d="M46 80C50 58 66 44 84 40C72 56 64 74 62 96z" fill="${RED}" style="transform-origin:50px 70px"/>
    <path class="s-shift" d="M110 40V134" stroke="#c2367a" stroke-width="2" stroke-dasharray="4 4" style="transform-origin:110px 134px"/>
    <path d="M80 140l6 12" stroke="#d6a400" stroke-width="3" stroke-linecap="round"/>${T(60, 172, "3rd nerve squeezed", { size: 10.5 })}
    <path d="M214 92c14-20 30-28 46-28s32 8 46 28c-14 20-30 28-46 28s-32-8-46-28z" fill="#fff" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="260" cy="92" r="18" fill="#7aa6c9"/><circle class="s-blow" cx="260" cy="92" r="7" fill="${INK}" style="transform-origin:260px 92px"/>
    ${T(260, 140, "Same side: big, fixed", { a: "middle", size: 11, fill: RED, w: 500 })}
    ${T(14, 18, "Clot on the left → left pupil blows", { size: 12.5, fill: RED, w: 500 })}`),
});

/* ---------- C: in trauma, blood on the floor and four more ----------
   The patient seen from above on a trolley. The place being taught fills with blood while a blood bag drains
   and the monitor slides from normal to shocked. */
const F4 = [
  { n: "On the floor", cap: "Wounds, scalp, the back", sign: "Look under him: log roll", left: "3.5", hr: 118, bp: "96/60" },
  { n: "Chest", cap: "1.5–2 L each side", sign: "Dull, quiet: drain it", left: "3.0", hr: 124, bp: "90/58" },
  { n: "Abdomen", cap: "Can hold your whole volume", sign: "Distended, FAST positive", left: "2.5", hr: 134, bp: "78/46" },
  { n: "Pelvis", cap: "Several litres", sign: "Binder at the trochanters", left: "2.8", hr: 128, bp: "84/50" },
  { n: "Long bones", cap: "1–1.5 L per femur", sign: "Traction splint", left: "3.8", hr: 112, bp: "100/64" },
];
const floor4 = k => {
  const f = F4[k], on = j => j === k;
  const BONE = "#d9cbb5";
  return svg(`Blood in trauma: ${f.n}. ${f.cap}. The five places are on the floor, the chest, the abdomen, the pelvis and the long bones`, `
    <defs>
      <clipPath id="f4lungs"><ellipse cx="88" cy="60" rx="11" ry="19"/><ellipse cx="112" cy="60" rx="11" ry="19"/></clipPath>
      <clipPath id="f4abd"><ellipse cx="100" cy="92" rx="18" ry="12"/></clipPath>
      <clipPath id="f4pel"><ellipse cx="100" cy="117" rx="17" ry="8"/></clipPath>
    </defs>
    ${on(0) ? `<ellipse class="f4-spread" cx="100" cy="150" rx="70" ry="22" fill="${RED}" opacity=".8"/><ellipse class="f4-spread d2" cx="56" cy="96" rx="20" ry="12" fill="${RED}" opacity=".8"/>` : ""}
    <rect x="60" y="4" width="80" height="172" rx="12" fill="#dfe3e8" stroke="#b9c0c9" stroke-width="1.6"/>
    ${on(4) ? `<ellipse class="f4-swell" cx="88" cy="142" rx="11" ry="20" fill="#e9b3a6"/>` : ""}
    ${limb("M74 40L66 104", 9, SKIN)}${limb("M126 40L134 104", 9, SKIN)}
    ${limb("M89 122L87 168", 14, "#5c6f8a")}${limb("M111 122L113 168", 14, "#5c6f8a")}
    <path d="M74 36Q100 30 126 36L130 70Q126 96 124 108L128 120Q100 128 72 120L76 108Q74 96 70 70Z" fill="${SKIN}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="100" cy="20" r="11" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
    <g fill="none" stroke="#c9a493" stroke-width="1.4" opacity=".9"><ellipse cx="88" cy="60" rx="11" ry="19"/><ellipse cx="112" cy="60" rx="11" ry="19"/><ellipse cx="100" cy="92" rx="18" ry="12"/></g>
    <ellipse cx="100" cy="117" rx="17" ry="8" fill="none" stroke="${BONE}" stroke-width="3"/>
    <path d="M88 126L87 162M112 126L113 162" stroke="${BONE}" stroke-width="3.4" stroke-linecap="round"/>
    ${on(1) ? `<g clip-path="url(#f4lungs)"><rect class="f4-fill" x="76" y="41" width="48" height="38" fill="${RED}" opacity=".85"/></g>` : ""}
    ${on(2) ? `<g clip-path="url(#f4abd)"><rect class="f4-fill" x="82" y="80" width="36" height="24" fill="${RED}" opacity=".85"/></g>` : ""}
    ${on(3) ? `<g clip-path="url(#f4pel)"><rect class="f4-fill" x="82" y="109" width="36" height="16" fill="${RED}" opacity=".85"/></g><path class="f4-crack" d="M106 110l3 4-3 3 3 4" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
    ${on(4) ? `<ellipse class="f4-fill2" cx="88" cy="143" rx="7" ry="13" fill="${RED}" opacity=".75"/><path class="f4-crack" d="M84 140l6 3-6 3 5 2" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
    ${on(0) ? `<path d="M62 98l6 2" stroke="${RED}" stroke-width="4" stroke-linecap="round"/><g class="f4-drip"><path d="M58 104c-2 4-3 5-3 7a3 3 0 0 0 6 0c0-2-1-3-3-7z" fill="${RED}"/></g>` : ""}
    ${F4.map((x, j) => `<g transform="translate(${178 + j * 27} 8)"><circle r="10" cx="10" cy="10" fill="${on(j) ? RED : "#e3e6ea"}"/>${T(10, 14, j + 1, { a: "middle", size: 11, fill: on(j) ? "#fff" : "#8a8f99", w: 500 })}</g>`).join("")}
    ${T(178, 50, f.n, { size: 18, fill: RED, w: 500 })}${T(178, 68, f.cap, { size: 11.5 })}${T(178, 84, f.sign, { size: 11.5, fill: GREEN, w: 500 })}
    <g transform="translate(178 98)">
      <path d="M4 6h22v54c0 6-4 8-11 8S4 66 4 60z" fill="#fff" stroke="${INK}" stroke-width="1.8"/><rect x="11" y="0" width="8" height="7" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.5"/>
      <rect class="f4-drain" x="6" y="8" width="18" height="58" rx="3" fill="${RED}" style="--lvl:${(+f.left / 5).toFixed(2)}"/>
      ${T(15, 80, "5.0 → " + f.left + " L", { a: "middle", size: 9.5 })}</g>
    <g transform="translate(220 100)"><rect width="94" height="66" rx="8" fill="#16181d"/>
      ${T(8, 16, "HR", { size: 9, fill: "#8fd19e" })}${T(8, 32, "BP", { size: 9, fill: "#ff8f80" })}
      <g class="f4-early">${T(86, 18, "82", { a: "end", size: 15, fill: "#8fd19e", w: 500 })}${T(86, 34, "124/80", { a: "end", size: 13, fill: "#ff8f80", w: 500 })}</g>
      <g class="f4-late">${T(86, 18, f.hr, { a: "end", size: 15, fill: "#8fd19e", w: 500 })}${T(86, 34, f.bp, { a: "end", size: 13, fill: "#ff8f80", w: 500 })}</g>
      <path class="f4-ecg" d="M6 52h14l3-5 3 10 4-14 3 9h12l3-5 3 10 4-14 3 9h12l3-5 3 10 4-14 3 9h6" fill="none" stroke="#8fd19e" stroke-width="1.4" stroke-linejoin="round"/></g>`);
};
Object.assign(SCENES, { "floor4:0": floor4(0), "floor4:1": floor4(1), "floor4:2": floor4(2), "floor4:3": floor4(3), "floor4:4": floor4(4) });
