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
