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
      { type: "idea", scene: "eii",
        headline: "Evaluate, identify, intervene. Then evaluate again.",
        lead: "At every letter, A to E, you go round the same steps. Keep going round until that letter is safe, then move on.",
        tabs: { prompt: "The cycle at every letter", items: [
          { label: "Evaluate", title: "Look, listen, feel, measure.", body: "Gather what you need for this letter: what you see and hear, what you find on examination, and the numbers (SpO₂, heart rate, BP, glucose)." },
          { label: "Identify", title: "Name the problem.", body: "Put it into words: “stridor, upper airway narrowing” or “no problem in B”. Ask yourself: could this kill the patient in the next few minutes?" },
          { label: "Intervene", title: "Act on it now.", body: "Oxygen, suction, a nebuliser, a fluid bolus, glucose, calling for help." },
          { label: "Evaluate again", title: "Check that it worked.", body: "Every intervention is a test. Recheck the same signs straight away: has SpO₂ risen, has the noise gone, has the BP come up? If not, identify why and intervene again, or call for help. Never assume a treatment has worked. And re-evaluate whenever the patient changes." },
        ] } },
      { type: "rules", headline: "Four rules that keep you safe",
        items: [
          { t: "Intervene as you find", d: "Fix each problem before you move to the next letter." },
          { t: "Evaluate again after every action", d: "Did the oxygen work? Did the fluid help? Go round the cycle again." },
          { t: "Call for help early", d: "Recognise when you are out of your depth, and say so." },
          { t: "Use the team", d: "One person leads the ABCDE; others carry out tasks and record times." },
        ] },
      { type: "check", q: "You find a problem in B (Breathing). When do you treat it?",
        options: [
          { t: "Now, before moving on to C", ok: true, why: "Treat each problem as you find it. A breathing problem left untreated will undo everything that comes after." },
          { t: "After you have finished A to E", ok: false, why: "Waiting wastes minutes. The ABCDE approach is ‘treat as you find’." },
          { t: "Only once a senior arrives", ok: false, why: "Call for help, but start treatment yourself in the meantime." },
        ] },
      { type: "check", q: "SpO₂ is 86% on room air. You start oxygen through a reservoir mask. What do you do next?",
        options: [
          { t: "Evaluate B again: recheck SpO₂, rate and effort", ok: true, why: "Evaluate, identify, intervene, then evaluate again. You only know the oxygen has worked when you have checked." },
          { t: "Move straight on to C", ok: false, why: "Not yet. Go back to Evaluate first: if SpO₂ is still low, there is still a B problem to identify and treat." },
          { t: "Finish A to E, then come back to the oxygen", ok: false, why: "Waiting hides a treatment that is not working. Check the effect of every action straight away." },
        ] },
      { type: "do", kind: "order", q: "Put the approach in order. Tap the steps from first to last.",
        items: ["Check it is safe", "Speak to the patient", "Call for help", "Airway", "Breathing", "Circulation", "Disability", "Exposure"],
        why: "Safe, speak, shout, then A to E. The same order every time means nothing gets missed." },
      { type: "idea", scene: "bls",
        headline: "Not responding, not breathing normally? Start CPR.",
        lead: "If the patient is in cardiac arrest, ABCDE stops and basic life support starts. Every minute without compressions lowers the chance of survival.",
        tabs: { prompt: "Basic life support", items: [
          { label: "Check", title: "Response, breathing and pulse.", body: "Tap and shout. Check breathing and the carotid pulse together, for no more than 10 seconds. Occasional gasps are not normal breathing." },
          { label: "Call", title: "Arrest team and a defibrillator.", body: "Shout for help, call the cardiac arrest team, and send someone for the defibrillator (AED). Attach it as soon as it arrives." },
          { label: "Compress", title: "Hard, fast, and without stopping.", body: "Heel of the hand on the lower half of the sternum. Push 5–6 cm deep at 100–120 a minute and let the chest come all the way back up. 30 compressions to 2 breaths. Keep pauses under 10 seconds." },
        ] } },
      { type: "check", q: "An unresponsive patient makes an occasional gasp. You cannot feel a pulse in 10 seconds. What do you do?",
        options: [
          { t: "Call for help and start chest compressions now", ok: true, why: "Occasional gasps (agonal breathing) are a sign of cardiac arrest, not breathing. No pulse and no normal breathing means CPR straight away." },
          { t: "Give oxygen and check again in a minute", ok: false, why: "Gasping is not normal breathing. A minute without compressions costs brain and heart. Start CPR now." },
          { t: "Start the ABCDE at A", ok: false, why: "ABCDE is for a patient with a pulse. In cardiac arrest, start basic life support." },
        ] },
      { type: "do", kind: "cpr", secs: 30, q: "Do 30 seconds of chest compressions. Tap the pad at 100–120 a minute and keep it steady.",
        why: "That is the rate that keeps blood moving. Too slow and the brain gets too little; too fast and the heart has no time to fill between pushes." },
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
      { type: "rules", headline: "Look, listen, then treat",
        items: [
          { t: "Look", d: "Chest and abdomen moving? See-saw breathing? Using neck muscles?" },
          { t: "Listen", d: "Is there air moving at the mouth and nose? Any noises?" },
          { t: "Treat", d: "Open the airway, suction, consider an airway adjunct, and give high-flow oxygen (15 L/min through a reservoir mask)." },
          { t: "Call for help", d: "Stridor, silence, or an airway you cannot keep open: call senior and anaesthetic help now." },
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
          { label: "Feel", title: "Palpate and percuss.", body: "Palpate: is the trachea central, is chest expansion equal on both sides, and is there tenderness or surgical emphysema (a crackling feel under the skin)? Percuss both sides: dull suggests fluid or consolidation; hyper-resonant suggests a pneumothorax." },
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
  id: "mr-rao", main: true, pronoun: "He", monitor: "Trauma bay · Arjun, 24", fail: "Arjun deteriorated. The trauma team leader takes over.", title: "Arjun, 24", teaser: "Arjun, 24, came off his motorbike.",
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

/* Extra practice patients: optional, never needed for the certificate.
   "kit" on a step is what appears at the bedside once that step is solved; "look" is how the patient looks at the start.
   Clinical basis: Resuscitation Council UK anaphylaxis guideline (2021); JBDS-IP hypoglycaemia guideline. */
export const PRACTICE = [
  {
    id: "meera", title: "Meera, 19", pronoun: "She", monitor: "Day ward · Meera, 19", look: ["hives", "lips"],
    teaser: "Itchy and short of breath after an IV antibiotic.",
    fail: "Meera deteriorated. The medical emergency team takes over.",
    intro: { headline: "11 a.m. The day ward.", body: "Meera, 19, started IV co-amoxiclav for a skin infection five minutes ago. She is itchy, her lips are swelling and she says her throat feels tight. Work through A to E. Each wrong choice costs her a heart." },
    hearts: 3,
    steps: [
      { letter: "Approach", lesson: "approach", vitals: null, kit: ["stop"],
        text: "You arrive at the bedside. The antibiotic is still running into her drip.",
        q: "What do you do first?",
        options: [
          { t: "Stop the antibiotic, call for help, and start A to E", ok: true, why: "Remove the trigger straight away, shout for help, then assess and treat from A." },
          { t: "Slow the infusion down and watch her", ok: false, why: "Any more of the drug makes the reaction worse. Stop it completely." },
          { t: "Give an antihistamine tablet and come back later", ok: false, why: "Antihistamines are not the treatment for anaphylaxis, and she must not be left alone." },
        ] },
      { letter: "A · Airway", lesson: "airway", kit: ["adrenaline"],
        vitals: { HR: [132, 1], SpO2: [91, 1], BP: ["84/48", 1], RR: [30, 1], GCS: [15, 0] },
        text: "Her voice is hoarse and her tongue is swelling. You hear a soft stridor.",
        q: "This is anaphylaxis. What do you give now?",
        options: [
          { t: "IM adrenaline 0.5 mg (0.5 mL of 1 mg/mL) into the outer thigh", ok: true, why: "IM adrenaline is the first and most important treatment. Note the time: you may need to repeat it in 5 minutes." },
          { t: "IV adrenaline 1 mg as a fast push", ok: false, why: "That is the cardiac arrest dose. Given IV to a patient with a pulse, it can cause dangerous arrhythmias." },
          { t: "IV chlorphenamine first", ok: false, why: "Antihistamines do not treat airway swelling or low blood pressure. Adrenaline comes first." },
        ] },
      { letter: "B · Breathing", lesson: "breathing", kit: ["mask"],
        vitals: { HR: [130, 1], SpO2: [90, 1], BP: ["82/46", 1], RR: [30, 1], GCS: [15, 0] },
        text: "She is wheezy all over and her saturation is 90% on air.",
        q: "What do you give in B?",
        options: [
          { t: "High-flow oxygen, 15 L/min through a reservoir mask", ok: true, why: "Give high-flow oxygen. Add a nebulised bronchodilator if wheeze continues after adrenaline." },
          { t: "Oxygen to aim for 88–92%", ok: false, why: "That target is for people at risk of CO₂ retention. Meera needs 94–98%." },
          { t: "No oxygen: the adrenaline will fix it", ok: false, why: "Treat what you find. She is hypoxic now, so give oxygen now." },
        ] },
      { letter: "C · Circulation", lesson: "circulation", kit: ["iv", "legs"],
        vitals: { HR: [128, 1], SpO2: [95, 0], BP: ["80/44", 1], RR: [26, 1], GCS: [15, 0] },
        text: "She feels faint. Her hands are cold and her BP is 80/44.",
        q: "How do you position her, and what fluid do you give?",
        options: [
          { t: "Lie her flat with her legs raised, and give a 500 mL crystalloid bolus", ok: true, why: "Lying flat helps the blood reach her heart. Anaphylaxis can need 500–1000 mL of fluid, given in boluses." },
          { t: "Sit her up in a chair so she can breathe", ok: false, why: "Standing or sitting up suddenly with a very low BP can cause cardiac arrest. Keep her lying down." },
          { t: "No fluids: adrenaline is enough", ok: false, why: "Fluid leaks out of her blood vessels in anaphylaxis. She needs a bolus as well." },
        ] },
      { letter: "C · Circulation", lesson: "circulation", kit: ["adrenaline2"],
        vitals: { HR: [122, 1], SpO2: [96, 0], BP: ["86/50", 1], RR: [24, 1], GCS: [15, 0] },
        text: "Five minutes after the first dose, she is still wheezy and her BP is 86/50.",
        q: "What do you do now?",
        options: [
          { t: "Give a second dose of IM adrenaline 0.5 mg", ok: true, why: "Repeat IM adrenaline every 5 minutes if she is not improving. After two doses, get expert help for an adrenaline infusion." },
          { t: "Give IV hydrocortisone and wait", ok: false, why: "Steroids are not part of emergency treatment for anaphylaxis. Repeat the adrenaline." },
          { t: "Wait 30 minutes for the first dose to work", ok: false, why: "IM adrenaline works within minutes. No improvement after 5 minutes means give another dose." },
        ] },
      { letter: "D · Disability", lesson: "disability",
        vitals: { HR: [108, 1], SpO2: [97, 0], BP: ["104/64", 0], RR: [20, 0], GCS: [15, 0] },
        text: "She is improving. She is alert and her pupils are equal and react.",
        q: "What quick test must you still do in D?",
        options: [
          { t: "A capillary blood glucose", ok: true, why: "Don't ever forget glucose. Hers is 5.4 mmol/L." },
          { t: "A CT scan of her head", ok: false, why: "Nothing points to a brain problem. A glucose check is the quick essential test." },
          { t: "Nothing: she is alert, so D is fine", ok: false, why: "Alert is good, but check the glucose every time." },
        ] },
      { letter: "E · Exposure", lesson: "exposure", kit: ["band"],
        vitals: { HR: [102, 1], SpO2: [97, 0], BP: ["108/66", 0], RR: [18, 0], GCS: [15, 0] },
        text: "Hives cover her chest and arms. Her drug chart says ‘no known allergies’.",
        q: "What do you do before you leave her?",
        options: [
          { t: "Record the allergy on her chart and band, keep her monitored, and refer her to allergy clinic", ok: true, why: "Reactions can come back hours later. Record it everywhere so she never gets this drug again." },
          { t: "Restart the antibiotic at a slower rate", ok: false, why: "Never give the drug again. Choose a different antibiotic." },
          { t: "Send her home once the rash fades", ok: false, why: "She needs a period of monitoring first, because the reaction can return." },
        ] },
    ],
    outro: { good: "Meera is settled: BP 112/70, SpO₂ 98% and her lips are going down. Her allergy is on her chart and band, and she is referred to the allergy clinic.",
      vitals: { HR: [96, 0], SpO2: [98, 0], BP: ["112/70", 0], RR: [18, 0], GCS: [15, 0] } },
  },
  {
    id: "iyer", title: "Mr Iyer, 64", pronoun: "He", monitor: "Ward 6 · Mr Iyer, 64", look: ["sweat"],
    teaser: "Sweaty and hard to wake on the morning round.",
    fail: "Mr Iyer deteriorated. The medical emergency team takes over.",
    intro: { headline: "6 a.m. Ward 6.", body: "Mr Iyer, 64, has type 2 diabetes treated with insulin. The nurse says he is sweaty and hard to wake. Work through A to E. Each wrong choice costs him a heart." },
    hearts: 3,
    steps: [
      { letter: "Approach", lesson: "approach", vitals: null,
        text: "He groans when you call his name but does not open his eyes.",
        q: "What do you do first?",
        options: [
          { t: "Check it is safe, speak to him, call for help and start A to E", ok: true, why: "Safe, speak, shout. A drowsy patient needs a full A to E straight away." },
          { t: "Let him sleep and check again on the morning round", ok: false, why: "Being hard to wake is not sleep. Assess him now." },
          { t: "Look up his blood results first", ok: false, why: "Results can wait. Assess the patient in front of you." },
        ] },
      { letter: "A · Airway", lesson: "airway", kit: ["tilt"],
        vitals: { HR: [104, 1], SpO2: [95, 0], BP: ["142/84", 0], RR: [16, 0], GCS: [10, 1] },
        text: "He is snoring. There is no suggestion that he has fallen.",
        q: "What do you do in A?",
        options: [
          { t: "Head tilt and chin lift to open his airway", ok: true, why: "Snoring means his tongue is partly blocking the airway. Open it, then keep reassessing." },
          { t: "Give oxygen and move on", ok: false, why: "Oxygen cannot get past a blocked airway. Open the airway first." },
          { t: "Nothing: snoring means he is breathing", ok: false, why: "Snoring is partial obstruction. Fix it before moving on." },
        ] },
      { letter: "B · Breathing", lesson: "breathing", kit: ["leads"],
        vitals: { HR: [104, 1], SpO2: [96, 0], BP: ["142/84", 0], RR: [16, 0], GCS: [10, 1] },
        text: "With his airway open: breathing rate 16, SpO₂ 96% on air, and his chest is clear.",
        q: "What does he need in B?",
        options: [
          { t: "Nothing more for now: his breathing is normal, so keep reassessing", ok: true, why: "His rate and saturation are normal. Not every letter needs a treatment: move on and come back." },
          { t: "15 L/min oxygen to aim for 100%", ok: false, why: "His SpO₂ is already 96% on air. Extra oxygen isn't needed." },
          { t: "A nebulised bronchodilator", ok: false, why: "His chest is clear: there is no wheeze to treat." },
        ] },
      { letter: "C · Circulation", lesson: "circulation", kit: ["iv"],
        vitals: { HR: [104, 1], SpO2: [96, 0], BP: ["142/84", 0], RR: [16, 0], GCS: [10, 1] },
        text: "He is clammy, with a fast, strong pulse. Capillary refill is 2 seconds.",
        q: "What do you do in C?",
        options: [
          { t: "Put in a cannula and send bloods, including a lab glucose", ok: true, why: "He isn't shocked, but he will need IV access for treatment, and bloods help find the cause." },
          { t: "Give 2 litres of fluid quickly", ok: false, why: "He isn't shocked: his BP and refill are normal. Large fluid volumes aren't needed." },
          { t: "Nothing: his BP is fine", ok: false, why: "His BP is fine, but he is very unwell. Get IV access now; you are likely to need it." },
        ] },
      { letter: "D · Disability", lesson: "disability", kit: ["glucose"],
        vitals: { HR: [102, 1], SpO2: [96, 0], BP: ["140/82", 0], RR: [16, 0], GCS: [10, 1] },
        text: "He responds only to voice and can't swallow safely. Pupils are equal. Capillary glucose: 2.1 mmol/L.",
        q: "How do you treat his low glucose?",
        options: [
          { t: "IV 10% glucose, 150–200 mL over 15 minutes", ok: true, why: "He can't swallow safely, so give glucose IV. If there were no IV access, IM glucagon 1 mg is the alternative." },
          { t: "A sugary drink or glucose gel by mouth", ok: false, why: "He can't swallow safely and could choke or aspirate. Use the IV route." },
          { t: "Wait for the lab glucose to confirm it", ok: false, why: "A capillary glucose of 2.1 is enough to act on. Treat now." },
        ] },
      { letter: "D · Disability", lesson: "disability", kit: ["toast"],
        vitals: { HR: [90, 0], SpO2: [97, 0], BP: ["136/80", 0], RR: [15, 0], GCS: [15, 0] },
        text: "Fifteen minutes later he is awake and talking. His glucose is 5.8 mmol/L and he is hungry.",
        q: "What now?",
        options: [
          { t: "Give a longer-acting carbohydrate, recheck his glucose and review his diabetes medicines", ok: true, why: "Food with starch, like toast, stops it dropping again. Then find out why it happened." },
          { t: "Nothing more: his glucose is normal now", ok: false, why: "It can drop again as the glucose wears off. Give food and keep checking." },
          { t: "Stop all his diabetes medicines for good", ok: false, why: "Review the doses with the team. Stopping everything would make his glucose run high." },
        ] },
      { letter: "E · Exposure", lesson: "exposure",
        vitals: { HR: [88, 0], SpO2: [97, 0], BP: ["134/80", 0], RR: [15, 0], GCS: [15, 0] },
        text: "No injuries or rashes. His chart shows he had his evening insulin but missed dinner.",
        q: "What do you do next?",
        options: [
          { t: "Reassess from A, then hand over to your senior with an SBAR", ok: true, why: "Reassess, then escalate clearly: what happened, what you did and what he needs next." },
          { t: "Give his usual insulin dose now", ok: false, why: "He has just been dangerously low. His insulin plan needs review first." },
          { t: "Leave a note for the day team", ok: false, why: "Hand over directly, so his insulin is reviewed before the next dose." },
        ] },
    ],
    outro: { good: "Mr Iyer is sitting up eating breakfast. His glucose is 7.2 mmol/L and his insulin plan is being reviewed.",
      vitals: { HR: [86, 0], SpO2: [97, 0], BP: ["132/78", 0], RR: [14, 0], GCS: [15, 0] } },
  },
];
