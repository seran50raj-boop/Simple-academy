/* Large looping scenes, one per lesson tab: the picture teaches the point.
   Each is an SVG (viewBox 320x180) animated with CSS classes from scenes.css. */
const INK = "#16171a", RED = "#d9402e", SOFT = "#f3c2bb", GREEN = "#1f7a4d", SKIN = "#f6e3d6";
const svg = (label, body) => `<svg class="scene-svg" viewBox="0 0 320 180" role="img" aria-label="${label}">${body}</svg>`;

/* side profile of a head with the airway, reused by the airway scenes */
const head = (extra = "") => `
  <path d="M92 30c-30 0-50 22-50 50 0 10 4 16 2 24l-10 16h14v14c0 7 5 11 11 11h16v24h80V86c0-32-28-56-63-56z" fill="${SKIN}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M118 96c12 10 14 26 14 40v34" fill="none" stroke="${SOFT}" stroke-width="10" stroke-linecap="round"/>
  ${extra}`;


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
    <rect x="180" y="118" width="110" height="34" rx="10" fill="#eceef1"/><circle cx="210" cy="104" r="16" fill="${SKIN}" stroke="${INK}" stroke-width="2.4"/>
    <g class="s-bub b1"><path d="M96 34h108a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12h-80l-14 12v-12h-14a12 12 0 0 1-12-12V46a12 12 0 0 1 12-12z" fill="${INK}"/><text x="150" y="61" text-anchor="middle" font-family="Jost,sans-serif" font-size="15" fill="#fff">Are you all right?</text></g>
    <g class="s-bub b2"><path d="M214 60h70a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10h-50l-12 10v-10h-8a10 10 0 0 1-10-10V70a10 10 0 0 1 10-10z" fill="${GREEN}"/><text x="249" y="82" text-anchor="middle" font-family="Jost,sans-serif" font-size="13" fill="#fff">I can't breathe…</text></g>
    <g class="s-tags"><text x="160" y="172" text-anchor="middle" font-family="Jost,sans-serif" font-size="12" fill="${GREEN}">Talking: airway open · breathing · brain perfused</text></g>`),
  "approach:2": svg("A phone ringing to call for help", `
    <rect x="128" y="40" width="64" height="112" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.6"/><rect x="138" y="54" width="44" height="72" rx="4" fill="#fdf1ef"/>
    <text x="160" y="86" text-anchor="middle" font-family="Jost,sans-serif" font-size="13" font-weight="500" fill="${RED}">CODE</text><text x="160" y="104" text-anchor="middle" font-family="Jost,sans-serif" font-size="13" font-weight="500" fill="${RED}">BLUE</text>
    <g class="s-ring"><path d="M106 70c-8 10-8 30 0 40M92 60c-14 16-14 44 0 60M214 70c8 10 8 30 0 40M228 60c14 16 14 44 0 60" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/></g>
    <g class="s-team"><circle cx="40" cy="120" r="10" fill="${INK}"/><circle cx="64" cy="120" r="10" fill="${INK}" opacity=".7"/><circle cx="256" cy="120" r="10" fill="${INK}" opacity=".7"/><circle cx="280" cy="120" r="10" fill="${INK}"/></g>`),

  /* ---------- A: airway ---------- */
  "airway:0": svg("Snoring: the tongue falls back and partly blocks the airway", head(`
    <path class="s-tongue" d="M66 120c10-14 34-18 48-10" fill="none" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>
    <g class="s-z"><text x="200" y="70" font-family="Jost,sans-serif" font-size="30" fill="${INK}">z</text><text x="222" y="52" font-family="Jost,sans-serif" font-size="24" fill="${INK}">z</text><text x="240" y="38" font-family="Jost,sans-serif" font-size="18" fill="${INK}">z</text></g>
    <g class="s-fix"><text x="200" y="150" font-family="Jost,sans-serif" font-size="14" fill="${GREEN}">Head tilt · chin lift</text></g>`)),
  "airway:1": svg("Gurgling: bubbles of fluid in the airway", head(`
    <g class="s-bubbles"><circle cx="128" cy="160" r="5" fill="#9fd6ff" stroke="${INK}" stroke-width="1.5"/><circle cx="132" cy="140" r="7" fill="#9fd6ff" stroke="${INK}" stroke-width="1.5"/><circle cx="124" cy="120" r="4" fill="#9fd6ff" stroke="${INK}" stroke-width="1.5"/><circle cx="130" cy="104" r="6" fill="#9fd6ff" stroke="${INK}" stroke-width="1.5"/></g>
    <g class="s-suction"><path d="M250 30v60c0 10-10 14-24 14h-50" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><text x="196" y="150" font-family="Jost,sans-serif" font-size="14" fill="${GREEN}">Suction under vision</text></g>`)),
  "airway:2": svg("Stridor: the upper airway narrows and a high-pitched noise appears", head(`
    <path class="s-narrow" d="M114 96c8 8 10 20 10 32" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
    <path class="s-squeal" d="M180 70l8-10 8 10 8-10 8 10 8-10 8 10 8-10 8 10 8-10 8 10" fill="none" stroke="${RED}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" pathLength="100"/>
    <text x="186" y="150" font-family="Jost,sans-serif" font-size="14" fill="${RED}">Call senior help early</text>`)),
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
    ${torso(104, 0, 1, "s-breathe")}
    <g class="s-expand" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 96H2M8 90L2 96L8 102"/><path d="M194 96H206M200 90L206 96L200 102"/></g>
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
  "disability:2": svg("Glucose: the meter counts down below four", `
    <rect x="98" y="34" width="124" height="120" rx="22" fill="${INK}"/><rect x="114" y="50" width="92" height="56" rx="8" fill="#20252c"/>
    <text class="s-glu" x="160" y="90" text-anchor="middle" font-family="Jost,sans-serif" font-size="30" fill="#ff7a66"></text>
    <text x="160" y="132" text-anchor="middle" font-family="Jost,sans-serif" font-size="12" fill="#b8bcc6">mmol/L</text>
    <g class="s-drop"><path d="M60 70c-8 12-10 18-10 22a10 10 0 0 0 20 0c0-4-2-10-10-22z" fill="${RED}"/></g>
    <text x="236" y="96" font-family="Jost,sans-serif" font-size="15" fill="${RED}">Below 4?</text><text x="236" y="114" font-family="Jost,sans-serif" font-size="15" fill="${RED}">Treat it.</text>`),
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

/* Mr Rao at the bedside. Chest moves at his breathing rate; kit appears as the team treats him. */
export function bedside(step, rr) {
  const period = rr ? (60 / rr).toFixed(2) : 3;
  const mask = step >= 3, iv = step >= 5, abx = step >= 6, calm = step >= 8;
  return `<div class="bedside" style="--rr:${period}s">${svg("Mr Rao sitting up in bed, breathing fast", `
    <rect x="20" y="132" width="280" height="14" rx="7" fill="#e6e8ec"/><path d="M40 146v22M280 146v22" stroke="#c9ccd2" stroke-width="6" stroke-linecap="round"/>
    <path d="M60 132c0-40 30-58 60-58h20" fill="#eef1f6" stroke="${INK}" stroke-width="2" opacity=".6"/>
    <rect x="150" y="104" width="140" height="30" rx="12" fill="#dfe8f6"/>
    <path d="M117 66V82H131V66" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
    <g class="br-chest">
      <path d="M100 82C86 84 78 92 76 104L72 132H176L172 104C170 92 162 84 148 82C142 86 134 88 124 88C114 88 106 86 100 82Z" fill="#a9c0dd" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M108 84L124 100L140 84C134 87 129 88 124 88C119 88 114 87 108 84Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M86 102C83 114 84 124 88 132M162 102C165 114 164 124 160 132" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <g fill="#7f99bd"><circle cx="104" cy="108" r="1.6"/><circle cx="118" cy="116" r="1.6"/><circle cx="134" cy="108" r="1.6"/><circle cx="146" cy="118" r="1.6"/><circle cx="110" cy="124" r="1.6"/><circle cx="140" cy="126" r="1.6"/><circle cx="126" cy="128" r="1.6"/></g>
    </g>
    ${calm ? "" : `<path class="br-scm" d="M119 70L114 82M129 70L134 82" fill="none" stroke="${RIB}" stroke-width="1.6" stroke-linecap="round"/>`}
    <circle cx="124" cy="58" r="18" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
    ${mask ? `<g class="br-in"><path d="M128 60c10-2 16 4 16 10s-6 10-14 8" fill="#e9f6ff" stroke="${INK}" stroke-width="2"/><path d="M144 70c20 4 30 20 40 60" fill="none" stroke="#7fbce8" stroke-width="3"/></g>` : `<g class="br-breath"><path d="M146 60q8-4 14 0M150 70q8-4 14 0" fill="none" stroke="#9aa3ad" stroke-width="2" stroke-linecap="round"/></g>`}
    ${iv ? `<g class="br-in"><path d="M250 20v60" stroke="#c9ccd2" stroke-width="3"/><rect x="236" y="20" width="28" height="38" rx="6" fill="#e9f6ff" stroke="${INK}" stroke-width="2"/><path class="br-drip" d="M250 62v6" stroke="#7fbce8" stroke-width="3" stroke-linecap="round"/><path d="M250 70c0 20-60 20-90 40" fill="none" stroke="#7fbce8" stroke-width="2"/></g>` : ""}
    ${abx ? `<g class="br-in"><rect x="270" y="26" width="22" height="30" rx="5" fill="#fff3d6" stroke="${INK}" stroke-width="2"/><text x="281" y="46" text-anchor="middle" font-family="Jost,sans-serif" font-size="9" fill="${INK}">Abx</text></g>` : ""}
    <text x="20" y="22" font-family="Jost,sans-serif" font-size="12" fill="${calm ? GREEN : RED}">${calm ? "Settling" : "Breathless · RR " + (rr || "?")}</text>`)}</div>`;
}

/* ---------- pictures for every "rules" step (key  lesson:rN) ---------- */
const T = (x, y, s, { size = 13, fill = INK, a = "start", w = 400, cls = "" } = {}) =>
  `<text class="${cls}" x="${x}" y="${y}" text-anchor="${a}" font-family="Jost,sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}">${s}</text>`;
const q = (i, body) => `<g class="q" style="--i:${i}">${body}</g>`;   // appears in turn
const BLUE = "#2563c9", AMBER = "#c26a0a", O2 = "#3fa7e0";
const face = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -30C-17 -30 -28 -17 -28 0C-28 10 -24 18 -18 23V34H8V26C14 26 18 22 18 16V10L24 8L18 -2C18 -20 12 -30 0 -30Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></g>`;
const person = (x, y, c = INK, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="0" cy="-26" r="9" fill="${SKIN}" stroke="${INK}" stroke-width="2"/><path d="M-15 12C-15 -6 -9 -14 0 -14S15 -6 15 12Z" fill="${c}"/></g>`;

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
    ${person(160, 112, RED, 1.25)}${T(160, 166, "Leader", { a: "middle", size: 11, fill: RED, w: 500 })}
    ${q(0, person(46, 120, BLUE) + T(46, 166, "Airway", { a: "middle", size: 11 }))}
    ${q(1, person(102, 120, "#7b4bd1") + T(102, 166, "Access", { a: "middle", size: 11 }))}
    ${q(2, person(218, 120, AMBER) + T(218, 166, "Drugs", { a: "middle", size: 11 }))}
    ${q(3, person(274, 120, "#0e7c86") + `<rect x="284" y="98" width="16" height="22" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` + T(274, 166, "Scribe", { a: "middle", size: 11 }))}`),

  /* Airway: look, listen, feel, treat */
  "airway:r0": svg("Look: an eye scans the chest, abdomen and neck", `
    ${torso(204, 10, .86)}
    <g class="s-look"><path d="M18 90C38 64 82 64 102 90C82 116 38 116 18 90Z" fill="#fff" stroke="${INK}" stroke-width="2.4"/><circle class="s-iris" cx="60" cy="90" r="13" fill="#7aa6c9"/><circle class="s-iris" cx="60" cy="90" r="6" fill="${INK}"/></g>
    <path class="s-gaze" d="M106 90L150 70M106 90L150 120" stroke="${BLUE}" stroke-width="2" stroke-dasharray="4 5" fill="none"/>
    ${T(12, 150, "See-saw?", { size: 12 })}${T(12, 166, "Neck muscles?", { size: 12 })}`),
  "airway:r1": svg("Listen: an ear close to the mouth hears noisy breathing", `
    ${face(104, 96, 1.6)}
    <g transform="translate(232 92)"><path d="M-12 -26C8 -32 22 -18 20 0C18 14 6 14 4 26C2 34 -10 34 -12 26" fill="${SKIN}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><path d="M-2 -12C6 -12 10 -4 6 4" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>
    ${[0, 1, 2].map(i => `<path class="s-wavein" style="animation-delay:${i * .4}s" d="M${148 + i * 16} 74C${156 + i * 16} 84 ${156 + i * 16} 102 ${148 + i * 16} 112" fill="none" stroke="${BLUE}" stroke-width="3" stroke-linecap="round"/>`).join("")}
    ${T(160, 160, "Air moving? Snoring, gurgling, stridor?", { a: "middle", size: 12 })}`),
  "airway:r2": svg("Feel: breath on your cheek", `
    ${face(96, 96, 1.6)}
    <path d="M250 40C220 40 200 64 200 96C200 128 220 150 250 150" fill="${SKIN}" stroke="${INK}" stroke-width="2.4"/>
    ${[0, 1, 2].map(i => `<path class="s-puff" style="animation-delay:${i * .35}s" d="M140 ${86 + i * 10}C156 ${80 + i * 10} 168 ${92 + i * 10} 192 ${86 + i * 10}" fill="none" stroke="${O2}" stroke-width="3" stroke-linecap="round"/>`).join("")}
    ${T(250, 170, "your cheek", { a: "middle", size: 12 })}`),
  "airway:r3": svg("Treat: high-flow oxygen through a reservoir mask at 15 litres a minute", `
    ${face(96, 92, 1.6)}
    <path d="M118 68C138 64 150 78 150 96C150 112 138 124 120 120Z" fill="#e9f6ff" stroke="${INK}" stroke-width="2.2" opacity=".95"/>
    <path d="M150 96C170 96 180 104 186 118" fill="none" stroke="${O2}" stroke-width="4"/>
    <g class="s-bag" style="transform-origin:196px 128px"><path d="M180 122C180 110 212 110 212 122V150C212 162 180 162 180 150Z" fill="#d6efff" stroke="${INK}" stroke-width="2"/></g>
    <path d="M212 130C240 130 250 110 260 80" fill="none" stroke="${O2}" stroke-width="3"/>
    <rect x="244" y="40" width="40" height="44" rx="8" fill="#fff" stroke="${INK}" stroke-width="2.2"/>${T(264, 60, "O₂", { a: "middle", size: 12 })}${T(264, 76, "15 L", { a: "middle", size: 12, fill: O2, w: 500 })}
    ${T(30, 30, "Open · suction · adjunct · oxygen", { size: 12 })}`),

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
    ${T(14, 150, "Decompress", { fill: RED, w: 500 })}${T(14, 166, "immediately", { fill: RED, w: 500 })}`),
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
    <text class="s-glu-up" x="95" y="84" text-anchor="middle" font-family="Jost,sans-serif" font-size="28" fill="#ff7a66"></text>${T(95, 124, "mmol/L", { a: "middle", size: 12, fill: "#b8bcc6" })}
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
