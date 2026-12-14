/* Primary Survey v2 — course content.
   Part 1: guidelines (approach + A to E). Part 2: one patient, Arjun (trauma).
   Clinical basis: Resuscitation Council UK ABCDE approach; BTS oxygen targets;
   Surviving Sepsis / NICE sepsis timing. Written for undergraduate MBBS students. */

export const COURSE = {
  id: "primary-survey-v2",
  event: "OSMECON 2026 SimWar",
  kicker: "SimWar 2026 · Pre-course",
  title: "The Primary Survey",
  subtitle: "A quick, safe way to assess any sick patient: A, B, C, D, E.",
  eventDate: null,   // SimWar day as "YYYY-MM-DD" to show a countdown, e.g. "2027-01-23"
};

/* Line drawings: simple strokes, ink with one red accent. */
export const ART = {
  approach: `<svg class="art art-approach" viewBox="0 0 112 112" role="img" aria-label="A clinician calling out to a patient in bed"><circle cx="30" cy="26" r="9" fill="none" stroke="#16171a" stroke-width="2.2"/><path d="M30 35v26m0-18 14 8M30 61l-8 22m8-22 8 22" fill="none" stroke="#16171a" stroke-width="2.2" stroke-linecap="round"/><path d="M52 80h52M56 80v12m44-12v12M60 72h30a8 8 0 0 1 8 8" fill="none" stroke="#16171a" stroke-width="2.2" stroke-linecap="round"/><circle class="a-breathe" cx="66" cy="66" r="6" fill="none" stroke="#16171a" stroke-width="2.2"/><path class="a-wave w1" d="M46 44c6-6 14-6 20 0" fill="none" stroke="#d9402e" stroke-width="2.6" stroke-linecap="round"/><path class="a-wave w2" d="M48 36c8-8 20-8 28 0" fill="none" stroke="#d9402e" stroke-width="2.6" stroke-linecap="round"/><path class="a-wave w3" d="M50 28c10-10 26-10 36 0" fill="none" stroke="#d9402e" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  airway: `<svg class="art art-airway" viewBox="0 0 112 124" role="img" aria-label="Air flowing down the airway to the lungs"><path d="M38 16c-14 0-22 10-22 22 0 5 2 8 1 12l-5 8h7v6c0 3 2 5 5 5h7v10h34V44c0-16-12-28-27-28z" fill="none" stroke="#16171a" stroke-width="2.2" stroke-linejoin="round"/><path d="M52 50c6 6 6 14 6 20v32M58 102c-6 4-16 6-24 4M58 102c6 4 16 6 24 4" fill="none" stroke="#f3c2bb" stroke-width="3" stroke-linecap="round"/><path class="a-flow" pathLength="160" d="M52 50c6 6 6 14 6 20v32c-6 4-16 6-24 4M58 102c6 4 16 6 24 4" fill="none" stroke="#d9402e" stroke-width="3" stroke-linecap="round"/><circle class="a-lung l1" cx="30" cy="106" r="8" fill="none" stroke="#16171a" stroke-width="2"/><circle class="a-lung l2" cx="86" cy="106" r="8" fill="none" stroke="#16171a" stroke-width="2"/></svg>`,
  breathing: `<svg class="art art-breathing" viewBox="0 0 112 112" role="img" aria-label="Two lungs breathing in and out"><path d="M56 14v40" stroke="#16171a" stroke-width="2.4" stroke-linecap="round"/><g class="a-lungs"><path d="M56 54c-6 2-10 6-12 12M56 54c6 2 10 6 12 12" fill="none" stroke="#16171a" stroke-width="2.2" stroke-linecap="round"/><path d="M46 34C30 34 18 56 18 80c0 10 6 16 14 16 10 0 16-6 16-16V40c0-4-1-6-2-6z" fill="none" stroke="#16171a" stroke-width="2.2" stroke-linejoin="round"/><path d="M66 34c16 0 28 22 28 46 0 10-6 16-14 16-10 0-16-6-16-16V40c0-4 1-6 2-6z" fill="none" stroke="#16171a" stroke-width="2.2" stroke-linejoin="round"/><path class="a-air" pathLength="88" d="M26 66c6-4 12-4 18 0M24 80c6-4 14-4 20 0M68 66c6-4 12-4 18 0M68 80c6-4 14-4 20 0" fill="none" stroke="#d9402e" stroke-width="2.4" stroke-linecap="round"/></g></svg>`,
  circulation: `<svg class="art art-circulation" viewBox="0 0 112 112" role="img" aria-label="A beating heart with a pulse line running through it"><path class="a-heart" d="M56 94S20 72 20 44a18 18 0 0 1 36-6 18 18 0 0 1 36 6c0 28-36 50-36 50z" fill="none" stroke="#16171a" stroke-width="2.2" stroke-linejoin="round"/><path d="M8 58h28l6-12 8 24 8-30 6 18h40" fill="none" stroke="#f3c2bb" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path class="a-trace" pathLength="240" d="M8 58h28l6-12 8 24 8-30 6 18h40" fill="none" stroke="#d9402e" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  disability: `<svg class="art art-disability" viewBox="0 0 112 112" role="img" aria-label="A pupil reacting to a pen torch"><path d="M10 52c12-18 28-26 46-26s34 8 46 26c-12 18-28 26-46 26S22 70 10 52z" fill="none" stroke="#16171a" stroke-width="2.2" stroke-linejoin="round"/><circle cx="56" cy="52" r="14" fill="none" stroke="#16171a" stroke-width="2.2"/><circle class="a-pupil" cx="56" cy="52" r="7" fill="#d9402e"/><path d="M70 96l20-12M86 80l8 14" fill="none" stroke="#16171a" stroke-width="2.2" stroke-linecap="round"/><path class="a-beam" d="M66 90 58 76" stroke="#d9402e" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  exposure: `<svg class="art art-exposure" viewBox="0 0 112 112" role="img" aria-label="A body outline and a thermometer rising"><circle cx="46" cy="18" r="9" fill="none" stroke="#16171a" stroke-width="2.2"/><path d="M46 27v34m0-28-16 18m16-18 16 18M46 61l-10 34m10-34 10 34" fill="none" stroke="#16171a" stroke-width="2.2" stroke-linecap="round"/><path d="M86 24v46" stroke="#16171a" stroke-width="2.2" stroke-linecap="round"/><circle cx="86" cy="78" r="8" fill="none" stroke="#16171a" stroke-width="2.2"/><path class="a-mercury" d="M86 78V44" stroke="#d9402e" stroke-width="3" stroke-linecap="round"/><circle cx="86" cy="78" r="4" fill="#d9402e"/><path class="a-scan" d="M24 10h44" stroke="#d9402e" stroke-width="2" stroke-linecap="round" opacity=".7"/></svg>`,
};

export const LESSONS = [
  {
    id: "approach", letter: "", title: "The approach", short: "Approach",
    cards: [
      { type: "idea", art: "approach",
        headline: "Same order, every patient, every time.",
        lead: "Find and treat whatever will kill first. A blocked airway kills faster than a low blood pressure, so A comes before C.",
        tabs: { prompt: "Before you touch the patient", items: [
          { label: "Safe", title: "Make sure it is safe.", body: "Check the scene for hazards and put on gloves and any other protection you need." },
          { label: "Speak", title: "Ask: “Are you all right?”", body: "A normal reply tells you a lot at once: the airway is open, they are breathing, and the brain is being perfused." },
          { label: "Shout", title: "Call for help early.", body: "If they do not respond and are not breathing normally, call the cardiac arrest team and start CPR. You can always stand help down later." },
        ] } },
      { type: "rules", headline: "Four rules that keep you safe",
        items: [
          { t: "Treat as you find", d: "Fix each problem before you move to the next letter." },
          { t: "Reassess after every action", d: "Did the oxygen work? Did the fluid help? Go back and check." },
          { t: "Call for help early", d: "Recognise when you are out of your depth, and say so." },
          { t: "Use the team", d: "One person leads the ABCDE; others carry out tasks and record times." },
        ] },
      { type: "check", q: "You find a problem in B (Breathing). When do you treat it?",
        options: [
          { t: "Now, before moving on to C", ok: true, why: "Treat each problem as you find it. A breathing problem left untreated will undo everything that comes after." },
          { t: "After you have finished A to E", ok: false, why: "Waiting wastes minutes. The ABCDE approach is ‘treat as you find’." },
          { t: "Only once a senior arrives", ok: false, why: "Call for help, but start treatment yourself in the meantime." },
        ] },
      { type: "do", kind: "order", q: "Put the approach in order. Tap the steps from first to last.",
        items: ["Check it is safe", "Speak to the patient", "Call for help", "Airway", "Breathing", "Circulation", "Disability", "Exposure"],
        why: "Safe, speak, shout, then A to E. The same order every time means nothing gets missed." },
    ] },

  {
    id: "airway", letter: "A", title: "Airway", short: "Airway",
    cards: [
      { type: "idea", art: "airway",
        headline: "A blocked airway can kill within minutes.",
        lead: "The airway is a passage. Block it, and nothing else you do will matter.",
        tabs: { prompt: "What does each sound mean?", items: [
          { label: "Snoring", title: "The tongue is falling back.", body: "Open the airway with a head tilt and chin lift, or a jaw thrust after trauma. An oropharyngeal or nasopharyngeal airway can help keep it open." },
          { label: "Gurgling", title: "There is fluid in the airway.", body: "Secretions, vomit or blood. Suction under direct vision, and turn the patient if you need to." },
          { label: "Stridor", title: "The upper airway is narrowed.", body: "A high-pitched noise, usually on breathing in. Sit them up, give oxygen and call senior and anaesthetic help early." },
          { label: "Silence", title: "Silence can mean complete obstruction.", body: "If the chest and abdomen move in a see-saw pattern but no air moves, act immediately and call for help." },
        ] } },
      { type: "rules", headline: "Look, listen, feel, then treat",
        items: [
          { t: "Look", d: "Chest and abdomen moving? See-saw breathing? Using neck muscles?" },
          { t: "Listen", d: "Is there air moving at the mouth and nose? Any noises?" },
          { t: "Feel", d: "Feel for air on your cheek." },
          { t: "Treat", d: "Open the airway, suction, consider an airway adjunct, and give high-flow oxygen (15 L/min through a reservoir mask)." },
        ] },
      { type: "check", q: "An unresponsive patient is snoring. There is no suspicion of trauma. What do you do first?",
        options: [
          { t: "Head tilt and chin lift", ok: true, why: "Snoring means the tongue is partly blocking the airway. Opening the airway comes first." },
          { t: "Give 15 L/min oxygen", ok: false, why: "Oxygen cannot reach the lungs through a blocked airway. Open the airway first, then give oxygen." },
          { t: "Move on to B — he is breathing", ok: false, why: "Snoring is a sign of partial obstruction. Fix A before you move on." },
        ] },
      { type: "check", q: "A patient answers you in full sentences. What does that tell you about A?",
        options: [
          { t: "The airway is open for now; keep reassessing", ok: true, why: "Talking means air is moving past the voice box. Airways can deteriorate, so keep checking." },
          { t: "Nothing; you still need an airway adjunct", ok: false, why: "A conscious, talking patient does not need an adjunct and will not tolerate one." },
          { t: "The patient must be hypoxic", ok: false, why: "Talking tells you about the airway, not the oxygen level. Check SpO₂ in B." },
        ] },
      { type: "do", kind: "dial", q: "Set the oxygen flow for a reservoir (non-rebreather) mask.",
        min: 0, max: 15, start: 4, okMin: 15, okMax: 15, unit: "L/min",
        low: "Too low. Below 15 L/min the reservoir bag empties and the patient breathes in room air around the mask.",
        why: "15 L/min keeps the reservoir bag full, so the patient breathes in close to 100% oxygen." },
    ] },

  {
    id: "breathing", letter: "B", title: "Breathing", short: "Breathing",
    cards: [
      { type: "idea", art: "breathing",
        headline: "Count the breaths. Rate is the first sign to change.",
        lead: "A fast breathing rate is one of the earliest warnings that a patient is getting sicker, and one of the most often missed.",
        tabs: { prompt: "Look, listen, feel", items: [
          { label: "Look", title: "Rate, effort and colour.", body: "Normal rate is 12–20 a minute. Look for accessory muscle use, uneven chest movement and cyanosis. Check SpO₂." },
          { label: "Listen", title: "Breath sounds.", body: "Listen on both sides: wheeze, crackles, bronchial breathing, or a silent chest, which is a danger sign in asthma." },
          { label: "Feel", title: "Trachea and percussion.", body: "Is the trachea central? Percuss: dull suggests fluid or consolidation; hyper-resonant suggests a pneumothorax." },
        ] } },
      { type: "rules", headline: "Treat what you find",
        items: [
          { t: "Oxygen to a target", d: "Aim for SpO₂ 94–98%. If at risk of CO₂ retention (for example COPD), aim for 88–92%." },
          { t: "Wheeze", d: "Give a nebulised bronchodilator." },
          { t: "Tension pneumothorax", d: "Absent breath sounds, hyper-resonance, deviated trachea and falling BP: decompress immediately." },
          { t: "Not breathing enough", d: "Support breathing with a bag-valve-mask and call for help." },
        ] },
      { type: "check", q: "A patient with COPD is at risk of CO₂ retention. What oxygen saturation do you aim for?",
        options: [
          { t: "88–92%", ok: true, why: "In patients at risk of hypercapnic respiratory failure, too much oxygen can worsen CO₂ retention." },
          { t: "94–98%", ok: false, why: "That is the target for most acutely ill patients, but not for those at risk of CO₂ retention." },
          { t: "100%", ok: false, why: "Aiming for 100% can be harmful, especially in COPD." },
        ] },
      { type: "check", q: "Absent breath sounds on the left, hyper-resonant to percussion, trachea pushed to the right, BP falling. What is it?",
        options: [
          { t: "Tension pneumothorax: decompress now", ok: true, why: "This is a clinical diagnosis. Do not wait for an X-ray." },
          { t: "Left lower lobe pneumonia", ok: false, why: "Pneumonia is dull to percussion and does not push the trachea away." },
          { t: "Pleural effusion", ok: false, why: "An effusion is stony dull to percussion, not hyper-resonant." },
        ] },
      { type: "do", kind: "count", q: "Count his breathing rate. Tap the button each time his chest rises.",
        rate: 28, secs: 15,
        options: [
          { t: "About 12 a minute: normal", ok: false, why: "Count again: there were 7 breaths in 15 seconds. 7 × 4 = 28 a minute." },
          { t: "About 20 a minute: normal", ok: false, why: "There were 7 breaths in 15 seconds, which is 28 a minute. That is fast." },
          { t: "About 28 a minute: too fast", ok: true, why: "7 breaths in 15 seconds × 4 = 28. Above 20 is a warning sign: find out why." },
          { t: "About 40 a minute", ok: false, why: "Not quite that fast: 7 breaths in 15 seconds is 28 a minute." },
        ] },
      { type: "do", kind: "tap", art: "triangle", q: "A chest drain goes in the ‘safe triangle’. Tap where it goes on his right side.",
        miss: "Not quite. Aim for the side of the chest, level with the nipple, just in front of the armpit.",
        why: "The safe triangle: below the armpit, in front of the back muscle, behind the chest muscle, at or above the nipple line (5th space)." },
    ] },

  {
    id: "circulation", letter: "C", title: "Circulation", short: "Circulation",
    cards: [
      { type: "idea", art: "circulation",
        headline: "Shock is easy to miss until it is late.",
        lead: "Blood pressure can stay normal while the body compensates. Look for the early signs.",
        tabs: { prompt: "Look, feel, measure", items: [
          { label: "Look", title: "Colour and bleeding.", body: "Pale, mottled or sweaty skin. Look for obvious bleeding." },
          { label: "Feel", title: "Hands, capillary refill, pulse.", body: "Cool peripheries are a warning. Press on a fingertip for 5 seconds: refill over 2 seconds is slow. Feel the pulse rate and volume." },
          { label: "Measure", title: "Heart rate, BP, ECG, urine.", body: "A rising heart rate often comes before a falling blood pressure. Get an ECG and check urine output." },
        ] } },
      { type: "rules", headline: "Treat what you find",
        items: [
          { t: "Access and bloods", d: "Two wide-bore cannulas. Bloods including lactate, and cultures if infection is possible." },
          { t: "Fluid bolus", d: "500 mL warmed crystalloid over less than 15 minutes (consider 250 mL if heart failure is possible). Reassess after each bolus." },
          { t: "Stop the bleeding", d: "Direct pressure, and call for help early." },
          { t: "Find the cause", d: "Sepsis, bleeding, the heart, anaphylaxis: treat the cause as well as the numbers." },
        ] },
      { type: "check", q: "Cool hands, capillary refill 4 seconds, heart rate 115, BP 108/70. Is this patient shocked?",
        options: [
          { t: "Yes: compensated shock", ok: true, why: "The BP has not fallen yet, but the cool hands, slow refill and fast heart rate show poor perfusion." },
          { t: "No: the blood pressure is normal", ok: false, why: "A normal BP does not rule out shock. It often falls late." },
          { t: "Only if lactate is raised", ok: false, why: "Lactate helps, but you can recognise shock clinically and start treatment now." },
        ] },
      { type: "check", q: "What is a typical first fluid bolus for an adult in shock?",
        options: [
          { t: "500 mL crystalloid over less than 15 minutes, then reassess", ok: true, why: "Give a bolus, then reassess. Repeat if needed and if the patient responds." },
          { t: "2 litres as fast as possible", ok: false, why: "Large volumes without reassessment can cause fluid overload." },
          { t: "100 mL an hour", ok: false, why: "That is a maintenance rate, far too slow for shock." },
        ] },
    ] },

  {
    id: "disability", letter: "D", title: "Disability", short: "Disability",
    cards: [
      { type: "idea", art: "disability",
        headline: "Don't ever forget glucose.",
        lead: "A low blood sugar can look like almost anything, from confusion to a stroke, and it is quick to fix.",
        tabs: { prompt: "What to check", items: [
          { label: "AVPU", title: "Alert, Voice, Pain, Unresponsive.", body: "A patient who responds only to pain (P) or not at all (U) may not be able to protect their airway. Call for help." },
          { label: "Pupils", title: "Size, equality, reaction.", body: "Unequal or unreactive pupils can point to a problem in the brain. Pinpoint pupils suggest opioids." },
          { label: "Glucose", title: "Check a capillary glucose.", body: "Treat if it is below 4 mmol/L." },
          { label: "Drugs", title: "Look at the drug chart.", body: "Opioids and sedatives are common causes of drowsiness. Consider naloxone for opioid toxicity." },
        ] } },
      { type: "rules", headline: "Treat what you find",
        items: [
          { t: "ABC first", d: "A low level of consciousness is often caused by low oxygen or low blood pressure." },
          { t: "Hypoglycaemia", d: "Oral glucose if they can swallow safely; IV glucose (for example 10%) or IM glucagon if not." },
          { t: "Protect the airway", d: "If consciousness is reduced, position the patient and call for help." },
        ] },
      { type: "check", q: "A patient responds only to pain. Why does that matter?",
        options: [
          { t: "Their airway may be at risk, so call for help", ok: true, why: "‘P’ on AVPU roughly matches a GCS of 8 or less. The airway may not be protected." },
          { t: "It doesn't: they are still responding", ok: false, why: "Responding only to pain is a serious drop in consciousness." },
          { t: "They need a CT head before anything else", ok: false, why: "Treat A, B and C, check glucose and get help first." },
        ] },
      { type: "check", q: "Below what capillary glucose level do you treat hypoglycaemia?",
        options: [
          { t: "4 mmol/L", ok: true, why: "‘Four is the floor.’ Treat below 4 mmol/L." },
          { t: "7 mmol/L", ok: false, why: "7 mmol/L is a normal level." },
          { t: "2 mmol/L", ok: false, why: "Waiting until 2 mmol/L is too late." },
        ] },
      { type: "do", kind: "tap", art: "pupils", q: "After a head injury, one pupil is abnormal. Tap it.",
        miss: "Tap one of the pupils: the black centre of each eye.",
        why: "A large pupil on one side can mean pressure building inside the head. Call for senior help urgently." },
    ] },

  {
    id: "exposure", letter: "E", title: "Exposure", short: "Exposure",
    cards: [
      { type: "idea", art: "exposure",
        headline: "Look everywhere. Then cover them up.",
        lead: "Full exposure finds the rash, the bleed or the swollen leg. Respect dignity and keep the patient warm.",
        tabs: { prompt: "What to do", items: [
          { label: "Expose", title: "Head to toe, front and back.", body: "Explain what you are doing, keep privacy, and only uncover what you need at each moment." },
          { label: "Temperature", title: "Measure it.", body: "Fever suggests infection. A low temperature matters too, especially after trauma or in older patients." },
          { label: "Look for", title: "Clues to the cause.", body: "Rashes, bleeding, wounds, a swollen calf, drains and lines, pressure areas." },
        ] } },
      { type: "rules", headline: "When you finish E",
        items: [
          { t: "Reassess", d: "Go back to A and check that your treatments worked." },
          { t: "Gather more", d: "Take a fuller history, review the notes, charts and drug chart." },
          { t: "Hand over", d: "Call your senior with a clear SBAR: Situation, Background, Assessment, Recommendation." },
        ] },
      { type: "check", q: "You have finished E. What do you do next?",
        options: [
          { t: "Reassess from A", ok: true, why: "Sick patients change quickly. Reassess, then escalate with a clear handover." },
          { t: "Write your notes first", ok: false, why: "Notes matter, but reassessment and escalation come first in a sick patient." },
          { t: "Nothing more if you found the cause", ok: false, why: "Always reassess. Your treatment may not have worked, or something new may have appeared." },
        ] },
    ] },
];

/* Part 2: one patient. Vitals shown are the readings at the start of each step.
   A reading is drawn in red when abnormal for this patient. */
export const CASE = {
  id: "mr-rao", title: "Arjun, 24", teaser: "Arjun, 24, came off his motorbike.",
  intro: {
    headline: "9 p.m. The trauma bay.",
    body: "Arjun, 24, came off his motorbike at speed. The ambulance crew bring him in with a collar on. He is pale and breathing fast. Work through A to E. Each wrong choice costs him a heart.",
  },
  hearts: 3,
  steps: [
    { letter: "Approach", lesson: "approach",
      vitals: null,
      text: "The crew wheel him in. He groans when you call his name. There is blood around his mouth.",
      q: "What do you do first?",
      options: [
        { t: "Gloves on, speak to him, have someone hold his head still, and call the trauma team", ok: true, why: "Safe, speak, shout. Assume a neck injury: keep his head and neck still until it is cleared." },
        { t: "Take off the collar to look at his neck", ok: false, why: "Keep the neck still. A collar comes off only with someone holding the head, and not yet." },
        { t: "Send him straight to CT to find his injuries", ok: false, why: "An unstable patient does not go to the scanner. Do the primary survey first." },
      ] },
    { letter: "A · Airway", lesson: "airway",
      vitals: { HR: [128, 1], SpO2: [89, 1], BP: ["94/60", 1], RR: [30, 1], GCS: [13, 1] },
      text: "You hear gurgling. There is blood in his mouth.",
      q: "How do you open and clear his airway?",
      options: [
        { t: "Jaw thrust while a colleague keeps his neck still, and suction the blood", ok: true, why: "Jaw thrust opens the airway without moving the neck. Suction clears the blood you can see." },
        { t: "Head tilt and chin lift", ok: false, why: "That moves the neck. In trauma, use a jaw thrust with the head held still." },
        { t: "Sweep his mouth blindly with your fingers", ok: false, why: "Blind sweeps push material further in. Suction under direct vision." },
      ] },
    { letter: "B · Breathing", lesson: "breathing",
      vitals: { HR: [134, 1], SpO2: [84, 1], BP: ["86/54", 1], RR: [36, 1], GCS: [13, 1] },
      text: "His airway is clear. His right chest hardly moves, breath sounds are absent on the right, his trachea is pushed to the left and his neck veins are full.",
      q: "What is happening, and what do you do?",
      options: [
        { t: "Tension pneumothorax: decompress the right chest now, in the 4th or 5th space, mid-axillary line", ok: true, why: "This is a clinical diagnosis. Decompress straight away, then a chest drain will follow." },
        { t: "Get a chest X-ray to confirm it first", ok: false, why: "He could arrest while you wait. Tension pneumothorax is treated on clinical signs." },
        { t: "Give 15 L oxygen and move on to C", ok: false, why: "Oxygen alone will not release the trapped air. Treat what you find in B before moving on." },
      ] },
    { letter: "B · Breathing", lesson: "breathing",
      vitals: { HR: [126, 1], SpO2: [95, 0], BP: ["92/58", 1], RR: [26, 1], GCS: [13, 1] },
      text: "Air hisses out. His right chest now moves and his SpO₂ rises to 95% on 15 L/min.",
      q: "What else does he need in B?",
      options: [
        { t: "A chest drain on the right, keep high-flow oxygen, then reassess B", ok: true, why: "The needle buys time. A chest drain is the definitive treatment." },
        { t: "Lower his oxygen to aim for 88–92%", ok: false, why: "That target is for people at risk of CO₂ retention. A young trauma patient needs 94–98%." },
        { t: "Nothing more: the needle has fixed it", ok: false, why: "Needles block or slip. He needs a chest drain." },
      ] },
    { letter: "C · Circulation", lesson: "circulation",
      vitals: { HR: [128, 1], SpO2: [96, 0], BP: ["88/56", 1], RR: [26, 1], GCS: [13, 1] },
      text: "He is pale and cold. Capillary refill is 4 seconds. His abdomen is tender on the left.",
      q: "He is in shock from bleeding. What do you do?",
      options: [
        { t: "Two large cannulas, cross-match, start blood through the major haemorrhage protocol, and give tranexamic acid", ok: true, why: "Replace blood with blood. Tranexamic acid helps clotting when given within 3 hours of injury." },
        { t: "Give 2 litres of saline as fast as possible", ok: false, why: "Large volumes of saline dilute clotting factors and cool him. Give blood." },
        { t: "Take him to CT to find the bleeding", ok: false, why: "He is too unstable for the scanner. Resuscitate and call the surgeons." },
      ] },
    { letter: "C · Circulation", lesson: "circulation",
      vitals: { HR: [116, 1], SpO2: [96, 0], BP: ["96/60", 1], RR: [24, 1], GCS: [13, 1] },
      text: "After two units his BP is 96/60. A bedside ultrasound (FAST) shows free fluid around his spleen.",
      q: "What does he need now?",
      options: [
        { t: "Call the surgeons now: he is bleeding inside his abdomen and needs the bleeding stopped", ok: true, why: "Blood buys time. Only stopping the bleeding fixes it, often in theatre." },
        { t: "Keep giving blood and watch him on the ward", ok: false, why: "He is still bleeding. He needs a surgeon, not a ward bed." },
        { t: "Repeat the ultrasound in an hour", ok: false, why: "The answer is already clear. Delay costs blood." },
      ] },
    { letter: "D · Disability", lesson: "disability",
      vitals: { HR: [112, 1], SpO2: [97, 0], BP: ["100/62", 1], RR: [22, 1], GCS: [13, 1] },
      text: "He opens his eyes when you speak and is confused. His pupils are equal and react to light.",
      q: "What quick test must you do in D?",
      options: [
        { t: "A capillary blood glucose", ok: true, why: "Don't ever forget glucose. His is 6.8 mmol/L. His head will need a CT once he is stable." },
        { t: "Stop the survey and take him for a head CT now", ok: false, why: "Finish A to E first. He is not yet stable enough for the scanner." },
        { t: "Sedate him so that he lies still", ok: false, why: "Sedation hides his level of consciousness and can stop him breathing." },
      ] },
    { letter: "E · Exposure", lesson: "exposure",
      vitals: { HR: [108, 1], SpO2: [97, 0], BP: ["102/64", 1], RR: [22, 1], GCS: [13, 1] },
      text: "You log-roll him with his neck held still. He has an open wound on his left shin. His temperature is 35.4 °C.",
      q: "What do you do next?",
      options: [
        { t: "Cover and warm him, splint the leg, then reassess from A and hand over to the trauma lead", ok: true, why: "Cold makes bleeding worse. Keep him warm, then reassess and hand over." },
        { t: "Leave him uncovered so the surgeons can see everything", ok: false, why: "A cold trauma patient clots badly and bleeds more. Expose, then cover." },
        { t: "Clean and stitch the shin wound now", ok: false, why: "That can wait. Cover it, splint it and give antibiotics later." },
      ] },
  ],
  outro: {
    good: "The surgeons take Arjun to theatre. Before he leaves he is warmer, his chest drain is working and his BP is 104/66.",
    vitals: { HR: [104, 1], SpO2: [97, 0], BP: ["104/66", 0], RR: [22, 1], GCS: [14, 1] },
  },
};
