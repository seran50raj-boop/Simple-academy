/* CS ZERO · The language of simulation — course content.
   A bare-bones first step before CS ONE: the shared words of healthcare simulation, taught from the wider
   simulation literature (Gaba; INACSL and ASPE standards; Rudolph, Dieckmann, Hamstra and others), all in our own words.
   The SSH Healthcare Simulation Dictionary is listed as one reference among several; nothing is copied from it.
   CS ZERO is free, for ever, and is not part of any paid package.
   Part 1: four lessons (ways to simulate; who's in the room; how a session runs; what it's for).
   Part 2: your first day in a sim centre, naming what you see. Part 3: describe a simulation you know, in the right words. */

const DICT = "Lioce L (Ed.), Lopreiato J (Founding Ed.), et al. Healthcare Simulation Dictionary, 3rd edition. Rockville, MD: Agency for Healthcare Research and Quality, 2025. A project of the Society for Simulation in Healthcare.";

export const COURSE = {
  objectives: ["Name the main simulation modalities and settings, and choose one to fit a learning objective", "Identify the roles in a simulation and say what each person is there for", "Describe the phases of a session and what makes it safe to learn", "Tell formative, summative and systems-testing simulation apart, and match realism to the goal", "Describe a simulation you know using the correct terms"],
  id: "cs-zero",
  event: "CS ZERO",
  kicker: "Critical Sim Zero",
  title: "The language of simulation",
  subtitle: "The shared words of healthcare simulation: the ways we simulate, who's in the room, how a session runs and what it's for.",
  eventDate: null,
  brand: "CS ZERO",
  certLine: "<b>CS ZERO · The language of simulation</b><br>Modalities · Roles · Session structure · Purpose",
  micro: "SIMPLE ACADEMY · SIMDIA · CS ZERO · THE LANGUAGE OF SIMULATION · ",
  caseName: "the sim day",
  notListed: "This email isn't on the CS ZERO learner list. Use the email your faculty approved, or ask them to add you.",
  audience: "approved CS ZERO learners",
  roles: ["Faculty / consultant", "Postgraduate / resident", "Intern", "Nurse educator", "Nurse", "Paramedic / EMT", "Medical student", "Other"],
  roleLabel: "Your role",
  boardOptIn: true,
  source: "Explanations are our own, drawn from the simulation literature cited in each lesson. Free, for ever.",
};

export const ART = {};

export const LESSONS = [
  /* ================= 1 · Ways to simulate ================= */
  {
    id: "modes", letter: "1", title: "Ways to simulate", short: "Modalities",
    objectives: ["Name five simulation modalities and what each is best for", "Tell centre-based, in situ and telesimulation apart", "Choose a modality to fit a learning objective"],
    refs: ["Gaba DM. The future vision of simulation in health care. Qual Saf Health Care, 2004.", "Lewis KL et al. The Association of Standardized Patient Educators (ASPE) Standards of Best Practice. Adv Simul, 2017.", "Patterson MD et al. In situ simulation: detection of safety threats and teamwork training in a high risk emergency department. BMJ Qual Saf, 2013.", "INACSL Standards Committee. Healthcare Simulation Standards of Best Practice. Clin Simul Nurs, 2021.", DICT],
    testOut: [
      { q: "Interns practise lumbar punctures on a plastic model of the lower back. What is that model called?",
        options: [
          { t: "A task trainer", ok: true, why: "A task trainer models part of the body so learners can practise one skill, here a lumbar puncture." },
          { t: "A full-body manikin", ok: false, why: "A manikin is a whole-body model. A lower back for one procedure is a task trainer." },
          { t: "A hybrid simulation", ok: false, why: "Hybrid means joining two modalities, such as an actor wearing a task trainer. This is one model on its own." },
        ] },
      { q: "A trained actor plays an anxious mother whose child has a fever, and a resident practises explaining the plan. What's the modality?",
        options: [
          { t: "A simulated participant", ok: true, why: "A person trained to portray a patient or relative is a simulated participant." },
          { t: "Role play between colleagues", ok: false, why: "Close, but the actor is trained to portray the role consistently. That's the simulated participant modality." },
          { t: "A screen-based simulation", ok: false, why: "Nothing here is on a screen: it's a live person." },
        ] },
      { q: "You run a cardiac arrest scenario in your real ED resus bay, with the team on shift. What is that called?",
        options: [
          { t: "In situ simulation", ok: true, why: "In situ means in the real place of work, with the real equipment and usually the real team." },
          { t: "Centre-based simulation", ok: false, why: "Centre-based means a dedicated sim centre or lab, away from the clinical area." },
          { t: "Telesimulation", ok: false, why: "Telesimulation links learners and faculty at different places over a video connection." },
        ] },
    ],
    cards: [
      { type: "idea", scene: "mod",
        headline: "Five ways to make it real.",
        lead: "Simulation educators call these modalities: the kind of simulation you use. Pick the one that fits what learners need to practise, not the most expensive one in the building.",
        tabs: { prompt: "The main modalities", items: [
          { label: "Manikin", title: "A whole-body model of a patient.", body: "From a simple CPR torso to a computer-driven manikin that breathes, talks and has a pulse. Simulation papers usually spell it ‘manikin’. Best for whole-patient care: assessment, resuscitation, teamwork." },
          { label: "Task trainer", title: "Part of the body, for one skill.", body: "An IV arm, an airway head, a lumbar puncture back, a suture pad. It lets a learner repeat one procedure until it's smooth, without a whole patient in the way." },
          { label: "Simulated participant", title: "A trained person in a role.", body: "An actor, volunteer or colleague trained to portray a patient, relative or staff member. You'll also hear ‘standardised patient’. The term covers embedded participants too (lesson 2). Best for history, examination, communication and breaking bad news." },
          { label: "Hybrid", title: "Two modalities joined together.", body: "A simulated participant wearing a task trainer, so a learner can talk to a real person while cannulating a model arm strapped to them. It keeps the human contact and the hands-on skill together." },
          { label: "Screen-based", title: "On a computer, tablet or headset.", body: "Virtual patients, serious games and virtual or augmented reality. Easy to repeat and to reach many learners, though hands-on skills still need something to touch. Many frameworks count virtual reality as a modality of its own." },
        ] } },
      { type: "do", kind: "match", mode: "one", unit: "Session", ask: "Which modality is this?",
        q: "Name the modality for each session.",
        keys: [["M", "Manikin", "A whole-body model", "a whole-body model: breathing, pulse, a patient to assess and treat"], ["T", "Task trainer", "Part of the body, one skill", "a model of part of the body, for practising one procedure"], ["S", "Simulated participant", "A trained person in a role", "a live, trained person portraying a role"], ["H", "Hybrid", "Two joined together", "two modalities together, usually a person wearing a model"]],
        lines: [
          { k: "T", t: "Nurses practise IV cannulation on a model arm.", cue: "One procedure on part of the body." },
          { k: "S", t: "A trained volunteer plays a patient who has just been told he has cancer.", cue: "A live person playing a role." },
          { k: "M", t: "A team manages a septic patient whose blood pressure falls on the monitor.", cue: "A whole patient with changing vital signs." },
          { k: "H", t: "An actor with a suture pad strapped to her arm chats while the learner closes the wound.", cue: "A person and a model at the same time." },
        ],
        why: "Choose the modality from the objective: one skill, a task trainer; a conversation, a simulated participant; a whole deteriorating patient, a manikin; a skill done while talking to the patient, hybrid." },
      { type: "idea", scene: "place",
        headline: "Where you simulate matters too.",
        lead: "The same scenario can run in a sim centre, on the ward or over a video link. Each place teaches something different.",
        tabs: { prompt: "Where simulation happens", items: [
          { label: "Centre-based", title: "A dedicated sim centre or lab.", body: "Controlled, repeatable, often with recording and a control room. Good for first exposures, where you want calm and fewer surprises. In India, medical colleges are required to have a skills lab under the NMC's competency-based curriculum." },
          { label: "In situ", title: "In the real place of work.", body: "In the real resus bay or ward, with the real kit and usually the real team. Good for teamwork, and it often finds hidden problems: missing equipment, a door that won't open, a pathway nobody knows. Don't confuse it with on-site: a sim room inside your hospital, but away from the clinical area." },
          { label: "Telesimulation", title: "Learners and faculty in different places.", body: "Connected by video. One centre can run sessions for district hospitals that have no faculty of their own." },
          { label: "Distance and online", title: "Simulation reached remotely.", body: "Screen-based cases and virtual patients that learners do on their own time. Useful practice between face-to-face sessions." },
        ] } },
      { type: "check", q: "Your district hospital's new massive transfusion pathway keeps stalling, and you suspect the problem is where things are kept and who phones whom. Which fits best?",
        options: [
          { t: "An in situ drill in your own ED, with the team on shift", ok: true, why: "In situ tests the real place and the real team, which is exactly where the hold-ups are." },
          { t: "A centre-based scenario in the sim lab, on your best manikin", ok: false, why: "The sim centre is a different room with different kit, so it can't show you what's wrong in your ED." },
          { t: "A screen-based virtual patient for each nurse to do alone", ok: false, why: "Good for individual knowledge, but it can't find problems in the real place or the team's phone calls." },
        ] },
      { type: "rules", headline: "Choosing a modality",
        items: [
          { t: "Start from the objective", d: "What must learners practise? Then pick the modality." },
          { t: "One skill: a task trainer", d: "Repeat a procedure until it's smooth." },
          { t: "A conversation: a person", d: "A simulated participant, or hybrid if hands-on too." },
          { t: "The system: go in situ", d: "The real place shows the real problems." },
        ] },
    ],
  },

  /* ================= 2 · Who's in the room ================= */
  {
    id: "people", letter: "2", title: "Who's in the room", short: "Roles",
    objectives: ["Name the roles in a simulation, from learner to operator", "Explain what simulated and embedded participants are for", "Spot when an embedded participant is doing the learners' thinking"],
    refs: ["Dieckmann P, Gaba D, Rall M. Deepening the theoretical foundations of patient simulation as social practice. Simul Healthc, 2007.", "Nestel D, McNaughton N, Smith C, Schlegel C, Tierney T. Values and value in simulated participant methodology: a global perspective on contemporary practices. Med Teach, 2018.", "O'Regan S et al. Observer roles that optimise learning in healthcare simulation education: a systematic review. Adv Simul, 2016.", "INACSL Standards Committee. Healthcare Simulation Standards of Best Practice. Clin Simul Nurs, 2021.", DICT],
    testOut: [
      { q: "In a scenario, a nurse who is really a member of faculty plays the ward nurse and quietly prompts the team when they get stuck. What's her role called?",
        options: [
          { t: "An embedded participant", ok: true, why: "Someone placed inside the scenario in a role, to help it run or to steer it, is an embedded participant. Older papers say ‘confederate’." },
          { t: "A learner in the scenario", ok: false, why: "She isn't there to learn: she's part of the scenario, working for the faculty." },
          { t: "The simulation operator", ok: false, why: "The operator runs the manikin or software, usually from outside the room." },
        ] },
      { q: "Who guides learners through the session and leads the debrief?",
        options: [
          { t: "The facilitator", ok: true, why: "The facilitator helps learning happen: sets the session up, keeps it safe and leads the debrief." },
          { t: "The simulated participant", ok: false, why: "They portray a role inside the scenario. They may give feedback, but the facilitator leads the debrief." },
          { t: "The observer", ok: false, why: "Observers watch and learn, and can contribute, but they don't lead the session." },
        ] },
      { q: "Two of eight learners are in the scenario. What are the other six?",
        options: [
          { t: "Observers", ok: true, why: "Observers learn too, especially when each has a specific thing to watch for, and they bring what they saw to the debrief." },
          { t: "Embedded participants", ok: false, why: "Embedded participants are inside the scenario playing a role. Watching from outside makes you an observer." },
          { t: "Co-facilitators", ok: false, why: "Watching doesn't make them faculty. They're still learners." },
        ] },
    ],
    cards: [
      { type: "idea", scene: "room",
        headline: "Everyone in the room has a name.",
        lead: "Using the same names for each role keeps planning and debriefing clear: who's learning, who's helping the scenario run, and who's watching.",
        tabs: { prompt: "The people in a simulation", items: [
          { label: "Learner", title: "The person the session is for.", body: "Also called the participant. Learners are inside the scenario, making the decisions, or watching it as observers." },
          { label: "Facilitator", title: "The person who makes learning happen.", body: "Plans the session, runs the prebriefing, keeps the room safe, and leads the debrief. A facilitator guides; they don't lecture." },
          { label: "Simulated participant", title: "A trained person portraying a role.", body: "A patient, relative or colleague. It's the umbrella term for anyone trained to portray a role. They follow a script and character brief, stay consistent from one learner to the next, and may give feedback from the patient's or relative's point of view." },
          { label: "Embedded participant", title: "A simulated participant inside the scenario, working for the faculty.", body: "A ‘nurse’ or ‘doctor’ placed in the scenario to make it run, to give information, or to add a planned challenge. Older papers call this a confederate." },
          { label: "Operator", title: "The person running the technology.", body: "Changes the manikin's vital signs, plays sounds and records the session, usually from a control room. Sometimes the facilitator does this too." },
        ] } },
      { type: "do", kind: "match", mode: "one", unit: "Person", ask: "What's this person's role?",
        q: "Name each person's role in today's scenario.",
        keys: [["L", "Learner", "The session is for them", "the person making the decisions so they can learn"], ["F", "Facilitator", "Guides and debriefs", "the faculty member guiding the session and leading the debrief"], ["E", "Embedded participant", "Plays a role for faculty", "someone inside the scenario, in a role, helping the faculty run it"], ["O", "Operator", "Runs the technology", "the person controlling the manikin and monitor"]],
        lines: [
          { k: "O", t: "Behind the glass, Ravi drops the SpO₂ to 84% at minute three.", cue: "Changing the manikin's numbers from the control room." },
          { k: "E", t: "‘Staff nurse Priya’ hands over the patient and mentions the antibiotics are late.", cue: "A role inside the scenario that feeds in planned information." },
          { k: "L", t: "Dr Anu, an intern, decides to give a fluid bolus.", cue: "The one making the clinical decisions." },
          { k: "F", t: "Dr Meera opens the debrief: ‘How's everyone feeling?’", cue: "Leading the debrief." },
        ],
        why: "Learners decide, the facilitator guides and debriefs, embedded participants work inside the scenario for the faculty, and the operator runs the technology." },
      { type: "check", q: "A simulated participant playing a grieving daughter is asked to give feedback after the session. What's the most useful way?",
        options: [
          { t: "From the patient's side: how the doctor's words felt to receive", ok: true, why: "That's what a simulated participant offers that no one else can: the patient's or relative's side. Programmes differ on whether SPs say it in role or step out of role first; either way, plan it and keep it kind." },
          { t: "By marking the doctor's clinical management against a checklist", ok: false, why: "That's for the facilitator. Her expertise is how it felt to be on the receiving end." },
          { t: "By staying silent, so the scenario's realism isn't broken", ok: false, why: "The scenario is over. Her view is valuable, as long as it's planned and given with care." },
        ] },
      { type: "check", q: "In the scenario, the embedded nurse keeps solving problems for the team, so the learners never have to decide. What's gone wrong?",
        options: [
          { t: "She's doing the learners' thinking for them, which removes their practice", ok: true, why: "An embedded participant can prompt when learners are stuck, as planned. Doing the work removes the learning." },
          { t: "Nothing, because the patient improved and the case ran on time", ok: false, why: "The patient isn't real. What matters is whether the learners practised deciding." },
          { t: "She should have left the room once the handover was done", ok: false, why: "The role was useful. The fix is a clearer brief on when and how much to help." },
        ] },
      { type: "rules", headline: "Know who's who",
        items: [
          { t: "Learners decide", d: "Keep the decisions theirs, inside the scenario or watching it." },
          { t: "Facilitators guide", d: "Set it up, keep it safe, lead the debrief." },
          { t: "Embedded participants support", d: "Brief them on how much to help." },
          { t: "Observers get a job", d: "Something specific to watch, to bring to the debrief." },
        ] },
    ],
  },

  /* ================= 3 · How a session runs ================= */
  {
    id: "session", letter: "3", title: "How a session runs", short: "Session structure",
    objectives: ["Put prebriefing, briefing, scenario and debriefing in order", "Explain the fiction contract and psychological safety", "Tell debriefing from feedback", "Use the terms objectives, cues, moulage and pause and discuss"],
    refs: ["Dieckmann P, Gaba D, Rall M. Deepening the theoretical foundations of patient simulation as social practice. Simul Healthc, 2007. (The origin of the ‘fiction contract’.)", "Rudolph JW, Raemer DB, Simon R. Establishing a safe container for learning in simulation: the role of the presimulation briefing. Simul Healthc, 2014.", "Edmondson A. Psychological safety and learning behavior in work teams. Adm Sci Q, 1999.", "Rudolph JW, Simon R, Dufresne RL, Raemer DB. There's no such thing as ‘nonjudgmental’ debriefing: a theory and method for debriefing with good judgment. Simul Healthc, 2006. (The Basic Assumption® is a registered trademark of the Center for Medical Simulation, Boston.)", "Eppich W, Cheng A. Promoting Excellence and Reflective Learning in Simulation (PEARLS). Simul Healthc, 2015.", "INACSL Standards Committee. Healthcare Simulation Standards of Best Practice. Clin Simul Nurs, 2021.", DICT],
    testOut: [
      { q: "Before the scenario, the facilitator shows learners the manikin, explains the ground rules and agrees that everyone will treat it as real. What is this?",
        options: [
          { t: "Prebriefing", ok: true, why: "Prebriefing is the set-up before the scenario: orientation, ground rules, objectives and the agreement to treat it as real." },
          { t: "Debriefing", ok: false, why: "Debriefing comes after the scenario." },
          { t: "Feedback", ok: false, why: "Feedback is information about performance. Nothing has been performed yet." },
        ] },
      { q: "What's the main difference between debriefing and feedback?",
        options: [
          { t: "A debrief is a two-way reflection; feedback is information given to the learner", ok: true, why: "Feedback can be part of a debrief, but debriefing is the wider, two-way reflection." },
          { t: "They are the same thing, and the two words can be used either way", ok: false, why: "They overlap, but feedback is one-way information; debriefing is a guided, two-way reflection." },
          { t: "Feedback is the longer, more detailed version of a debrief", ok: false, why: "Length isn't the difference. The difference is telling versus reflecting together." },
        ] },
      { q: "What is the ‘fiction contract’?",
        options: [
          { t: "A two-way agreement: faculty make it real, learners treat it as real", ok: true, why: "Both sides commit: faculty to realism and honesty about the limits, learners to engage as if it were real." },
          { t: "A signed form promising the session will stay confidential", ok: false, why: "Confidentiality is usually agreed in the prebriefing too, but it's a separate thing." },
          { t: "A promise from faculty that nothing will go wrong in the case", ok: false, why: "Things are meant to go wrong in a scenario. The contract is about engaging with it as real." },
        ] },
    ],
    cards: [
      { type: "idea", scene: "flow",
        headline: "Before, during, after.",
        lead: "Most sessions follow the same shape. Knowing the name of each phase helps you plan time for it, especially the parts that are easy to cut.",
        tabs: { prompt: "The phases of a session", items: [
          { label: "Prebriefing", title: "Setting up before the scenario.", body: "Welcome, introductions, objectives, ground rules, confidentiality and an orientation to the room, the manikin and the kit. It's where you build the trust the rest depends on." },
          { label: "Briefing", title: "The information for this case.", body: "Just before the scenario: who the patient is, where you are, what you've been told, and what roles people have. Short and specific. Some centres, and the INACSL standards, count this as the last part of prebriefing." },
          { label: "Scenario", title: "The simulated case itself.", body: "The planned story the learners work through: a patient, a problem, and changes that unfold as they act. It's written to serve the objectives." },
          { label: "Debriefing", title: "Reflecting together afterwards.", body: "A guided conversation where learners look back at what happened, why, and what they'll do next time. Most of the learning happens here." },
        ] } },
      { type: "do", kind: "order", q: "Put the parts of today's session in order.",
        items: ["Introductions, ground rules, the fiction contract and a tour of the manikin and kit", "‘You're the ED team. A 58-year-old man arrives with chest pain…’", "The team assesses and treats the patient", "A guided conversation about what happened and what to do next time"],
        why: "Prebriefing first (centres differ on whether the tour or the ground rules come first), then the briefing for the case, the scenario, and the debriefing. Cutting the prebriefing to save time usually costs the debrief." },
      { type: "idea", scene: "safe",
        headline: "Three ideas that make it safe to learn.",
        lead: "People only take risks and talk honestly about mistakes when they feel safe to. These three ideas, set up in the prebriefing, make that possible.",
        tabs: { prompt: "Making it safe", items: [
          { label: "Fiction contract", title: "A two-way agreement about realism.", body: "Faculty make the scenario as real as they can and say honestly where it falls short; learners agree to treat it as real anyway. Naming it helps when a manikin can't sweat or blush." },
          { label: "Psychological safety", title: "Feeling safe to speak up and make mistakes.", body: "The shared sense that no one will be shamed for an error or a question. Without it, learners play safe and say little in the debrief. In teams with a steep hierarchy, as in many Indian hospitals, juniors may stay quiet in front of seniors even in a sim, so say out loud that every voice counts." },
          { label: "Basic assumption", title: "Assume good intent.", body: "Many centres open with a statement of good faith, best known as the Center for Medical Simulation's Basic Assumption®: the people in the room are able, care about their work and want to get better. It sets the tone for a curious, not critical, debrief." },
          { label: "Confidentiality", title: "What happens here stays here.", body: "Learners need to know who will see their performance, and that the debrief isn't gossip on the ward tomorrow. If it's recorded, say who watches and when it's deleted." },
        ] } },
      { type: "do", kind: "tf", q: "Debriefing or feedback? True or false for each statement, then check.",
        keys: [["T", "True"], ["F", "False"]],
        lines: [
          { k: "T", t: "Feedback can be one part of a debrief.", why: "True. A debrief often includes feedback, inside a wider reflection." },
          { k: "F", t: "A debrief is the facilitator listing what went wrong.", why: "False. That's one-way feedback. A debrief is a guided, two-way conversation." },
          { k: "T", t: "Many debriefs start by letting people say how they feel.", why: "True. Many debriefing models open with reactions: clearing the emotions first helps people think clearly about what happened." },
          { k: "F", t: "If time is short, the debrief is the part to cut.", why: "False. Most of the learning happens in the debrief. Cut scenario time instead." },
        ],
        why: "Feedback tells; debriefing reflects. Give feedback inside a debrief, and protect debriefing time." },
      { type: "check", q: "A learner says, ‘This is silly, a real patient would be sweating.’ What's the best reply?",
        options: [
          { t: "‘You're right, it can't sweat. What would you expect to see?’", ok: true, why: "It respects the fiction contract: admit the limit honestly, and invite them back into the case." },
          { t: "‘Please just pretend it's real and carry on with the case.’", ok: false, why: "Dismissive. It breaks trust instead of honouring both sides of the agreement." },
          { t: "Pause the scenario to explain how the manikin works", ok: false, why: "That pulls everyone out of the case. A one-line acknowledgement is usually enough." },
        ] },
      { type: "idea", scene: "more",
        headline: "Five more words you'll hear in the room.",
        lead: "These come up in almost every session, from planning the scenario to the last minute of the debrief.",
        tabs: { prompt: "Words behind a scenario", items: [
          { label: "Learning objectives", title: "What learners should be able to do by the end.", body: "Written before the scenario, with a verb you could watch: ‘recognise shock and give a fluid bolus within five minutes’. Everything else, from modality to debrief, is chosen to serve them." },
          { label: "Cues", title: "Information fed in to keep the scenario on track.", body: "A monitor alarm, a lab result, a relative's question, a ‘nurse’ saying ‘his lips look blue’. Planned cues help learners notice what the objectives need them to notice." },
          { label: "Moulage", title: "Make-up and props that make a body look real.", body: "Wounds, rashes, bruises, sweat, blood. A little moulage can do more for realism than an expensive manikin." },
          { label: "Pause and discuss", title: "Stopping mid-scenario to teach.", body: "The facilitator pauses, gives feedback or a quick lesson, then rewinds and the team tries again. It's the heart of rapid cycle deliberate practice, which you'll meet in CS ONE." },
          { label: "Debriefing approaches", title: "Not every debrief is led by faculty.", body: "Facilitator-led after the scenario is the most common, but there's also peer and self-debriefing, often with a checklist or video, and debriefing within the scenario, as in pause and discuss." },
        ] } },
      { type: "check", q: "Mid-scenario, the facilitator says: ‘Stop. Let's look at that compression depth, then rewind thirty seconds.’ What is she doing?",
        options: [
          { t: "Pause and discuss, debriefing within the scenario", ok: true, why: "She stops the case to teach, then the team tries again straight away. That's pause and discuss, the engine of rapid cycle deliberate practice." },
          { t: "Breaking the fiction contract, so the case is lost", ok: false, why: "Pausing is planned and agreed in the prebriefing, so it doesn't break the contract. The team goes straight back in." },
          { t: "Giving a summative mark for compression depth", ok: false, why: "Nothing is being decided about the learner. It's coaching, in the moment." },
        ] },
      { type: "rules", headline: "Run it in the right order",
        items: [
          { t: "Prebriefing first", d: "Ground rules, the fiction contract, the room and kit." },
          { t: "Brief the case", d: "Who, where, what they know, who does what." },
          { t: "Let the scenario run", d: "Written to serve the objectives." },
          { t: "Protect the debrief", d: "That's where most of the learning happens." },
        ] },
    ],
  },

  /* ================= 4 · What it's for ================= */
  {
    id: "purpose", letter: "4", title: "What it's for", short: "Purpose",
    objectives: ["Tell formative, summative and high-stakes simulation apart", "Recognise when simulation is testing a system, not people", "Match physical, conceptual and emotional realism to the goal"],
    refs: ["Rudolph JW, Simon R, Raemer DB. Which reality matters? Questions on the path to high engagement in healthcare simulation. Simul Healthc, 2007.", "Hamstra SJ et al. Reconsidering fidelity in simulation-based training. Acad Med, 2014.", "Patterson MD et al. In situ simulation: detection of safety threats and teamwork training in a high risk emergency department. BMJ Qual Saf, 2013.", "Gaba DM. The future vision of simulation in health care. Qual Saf Health Care, 2004.", "INACSL Standards Committee. Healthcare Simulation Standards of Best Practice. Clin Simul Nurs, 2021.", DICT],
    testOut: [
      { q: "A weekly simulation where interns practise, get feedback and aren't graded is…",
        options: [
          { t: "Formative", ok: true, why: "Formative means for learning: practice and feedback, with no decision riding on it." },
          { t: "Summative", ok: false, why: "Summative leads to a decision, such as a pass or a sign-off." },
          { t: "High-stakes", ok: false, why: "High-stakes means a big consequence, like licensing. Nothing rides on a weekly practice session." },
        ] },
      { q: "A department runs a scenario in its new resus room before opening, to find problems with the layout and equipment. What purpose is that?",
        options: [
          { t: "Testing the system, to find latent safety threats", ok: true, why: "Here simulation tests the place and the processes, not the people: it looks for latent safety threats, hidden problems waiting to hurt a patient." },
          { t: "A summative assessment of the staff who work there", ok: false, why: "No one is being graded: it's the room and the processes under test." },
          { t: "A skills session for the new theatre team", ok: false, why: "Learning may happen, but the main aim is finding the system's problems before patients do." },
        ] },
      { q: "Which kind of realism matters most for learning a team skill?",
        options: [
          { t: "Whether the task works as it would and learners engage with it", ok: true, why: "A cheap set-up that learners take seriously can teach as well as an expensive one. Engagement and a believable task matter most." },
          { t: "Having the most lifelike and expensive manikin available", ok: false, why: "It can help, but on its own it doesn't make learning happen." },
          { t: "Using real drugs and real equipment in the scenario", ok: false, why: "Realistic kit helps some objectives, but it's not what makes a team skill stick." },
        ] },
    ],
    cards: [
      { type: "idea", scene: "aim",
        headline: "Before you plan, ask what it's for.",
        lead: "The same scenario can be used to teach, to judge, or to test a system. Saying which one, out loud, changes how you run it and how learners feel about it.",
        tabs: { prompt: "What simulation is used for", items: [
          { label: "Formative", title: "For learning.", body: "Practice with feedback, and no decision riding on it. Mistakes are expected and welcome. Most simulation should be formative." },
          { label: "Summative", title: "For a decision.", body: "The result counts: a pass, a grade, a sign-off. It needs clear standards and trained assessors, and learners must know in advance." },
          { label: "High-stakes", title: "A big consequence.", body: "A summative assessment with serious consequences, such as qualifying, licensing or a job. It needs the strongest evidence that the test is fair and consistent." },
          { label: "Testing the system", title: "The place and processes, not the people.", body: "Running scenarios to find hidden problems before patients meet them: a new unit, a new pathway, missing kit. The usual names are systems testing or finding latent safety threats. (‘Systems integration’ means something bigger: simulation built into a hospital's safety and quality work.)" },
        ] } },
      { type: "do", kind: "match", mode: "one", unit: "Session", ask: "What's this session for?",
        q: "Name the purpose of each session.",
        keys: [["F", "Formative", "For learning", "practice and feedback, nothing riding on it"], ["S", "Summative", "For a decision", "the result decides something, such as a pass or a sign-off"], ["Y", "Testing the system", "The place, not the people", "finding problems in the place, kit or process"]],
        lines: [
          { k: "S", t: "Final-year students must pass this OSCE station to sit their exams.", cue: "A pass is needed to go on." },
          { k: "F", t: "Interns run the same sepsis case three times, with coaching between runs.", cue: "Practice and coaching, nothing decided." },
          { k: "Y", t: "Before the new maternity theatre opens, the team runs a postpartum haemorrhage drill there.", cue: "It's the new theatre being tested." },
          { k: "F", t: "Nurses do a monthly mock code and talk through what to try next time.", cue: "Practice with reflection." },
        ],
        why: "Ask what happens with the result. Nothing: formative. A decision about the learner: summative. A fix to the place or the process: testing the system." },
      { type: "idea", scene: "real",
        headline: "Realism comes in more than one kind.",
        lead: "People often judge a simulation by how lifelike the equipment is. But learners can be fully engaged by a simple set-up, and bored by an expensive one. You'll see this idea called ‘fidelity’ in many papers.",
        tabs: { prompt: "Kinds of realism", items: [
          { label: "Physical", title: "Does it look and feel real?", body: "Rudolph, Simon and Raemer call this physical realism: the manikin, the monitor, the room, the sounds. It helps, especially for hands-on skills, but it's only one part." },
          { label: "Conceptual", title: "Does it make sense clinically?", body: "They call it semantical realism. If the patient is bleeding, does the blood pressure fall and the heart rate rise? A case that follows real physiology is believable even on cheap kit." },
          { label: "Emotional", title: "Does it feel like the real thing?", body: "Their word is phenomenal realism: time pressure, a worried relative, a team that must work together. When learners care what happens, they engage." },
          { label: "Match it to the goal", title: "Enough realism for the objective.", body: "A cardboard box can teach a team to call for help. An expensive manikin can't fix a scenario that doesn't make clinical sense. What matters most is what Hamstra and colleagues call functional task alignment: the task works the way the real one does, even if the kit looks simple." },
        ] } },
      { type: "check", q: "Your head of department wants the monthly practice sessions to decide who's ready for night duty. What's the best reply?",
        options: [
          { t: "Keep practice formative; set up a separate, announced assessment", ok: true, why: "Mixing the two harms both: learners stop taking risks in practice, and the judgement isn't fair." },
          { t: "Agree, and start scoring the practice sessions quietly", ok: false, why: "Grading without telling learners breaks trust and makes the sessions unsafe to learn in." },
          { t: "Refuse, since simulation should never be used to assess", ok: false, why: "Too absolute. Summative simulation is fine when it's separate, announced and well designed." },
        ] },
      { type: "rules", headline: "Say what it's for",
        items: [
          { t: "Mostly formative", d: "Practice and feedback, mistakes welcome." },
          { t: "Summative is announced", d: "Separate from practice, with clear standards." },
          { t: "Sometimes it's the system", d: "Test the place before patients do." },
          { t: "Realism to fit the goal", d: "Engagement matters more than expensive kit." },
        ] },
    ],
  },
];

/* ================= Part 2 · your first day in a sim centre ================= */
export const CASE = {
  id: "simday", main: true, room: true,
  pronoun: "The day", worse: "That's not the right word. You lose a heart.", monitor: "Sim centre · your first day",
  fail: "You've run out of hearts. The centre's coordinator walks you through the rest of the day.",
  title: "Your first sim day", teaser: "Shadow the sim centre for a day and name what you see: modalities, roles, phases and purposes.",
  intro: {
    headline: "Your first day at the sim centre.",
    body: "You've joined your hospital's simulation team. Today you'll shadow the centre's coordinator from the first session to the last. At each step she'll ask you what you're seeing. Get the word wrong and you lose a heart.",
  },
  hearts: 3,
  steps: [
    { letter: "Modalities · Task trainer", lesson: "modes", room: "trainer",
      meters: { Words: [10, 0], Confidence: [14, 0], "Day done": [10, 0] },
      text: "8 am. Six interns sit at a table, each with a plastic shin bone. They're practising inserting an intraosseous needle, again and again.",
      q: "‘What are they using?’ asks the coordinator.",
      options: [
        { t: "Task trainers", ok: true, why: "A model of part of the body, here a shin, for practising one procedure is a task trainer." },
        { t: "Manikins", ok: false, why: "A manikin is a whole-body patient. These are parts of a body for one skill." },
        { t: "Hybrid simulation", ok: false, why: "Hybrid joins two modalities, such as a person and a model. Here it's models alone." },
      ] },
    { letter: "Modalities · Simulated participant", lesson: "modes", room: "sp",
      meters: { Words: [19, 0], Confidence: [23, 0], "Day done": [19, 0] },
      text: "9.30 am. In a quiet room, a trained volunteer plays a man whose wife has just died in the ED. A resident is practising how to tell him.",
      q: "‘And the volunteer is a…?’",
      options: [
        { t: "A simulated participant", ok: true, why: "A trained person portraying a role is a simulated participant." },
        { t: "An embedded participant", ok: false, why: "Close: embedded participants are simulated participants too, but they're placed in the scenario to help run it. He's the person the learner is there to talk to." },
        { t: "An observer", ok: false, why: "He isn't watching: he's playing the relative." },
      ] },
    { letter: "Modalities · Hybrid", lesson: "modes", room: "hybrid",
      meters: { Words: [28, 0], Confidence: [32, 0], "Day done": [28, 0] },
      text: "10.30 am. An actor with a suture pad strapped to her forearm chats nervously while a student closes the ‘wound’.",
      q: "‘What do we call this set-up?’",
      options: [
        { t: "Hybrid simulation", ok: true, why: "A simulated participant and a task trainer joined, so the student practises the skill and the conversation at once." },
        { t: "A task trainer", ok: false, why: "There is a task trainer, but the live person makes it hybrid." },
        { t: "Screen-based simulation", ok: false, why: "Nothing here is on a screen." },
      ] },
    { letter: "Modalities · Choosing one", lesson: "modes", room: "plan",
      meters: { Words: [38, 0], Confidence: [42, 0], "Day done": [38, 0] },
      text: "11 am. The coordinator hands you a request: four interns need to practise breaking bad news, in twenty minutes, next Tuesday.",
      q: "‘You plan it. What would you set up?’",
      options: [
        { t: "A simulated participant in a quiet room", ok: true, why: "The objective is a conversation, so a trained person to talk to is the right modality, and a quiet room matches where bad news is really given." },
        { t: "A manikin scenario in the resus room", ok: false, why: "A manikin can't react the way a grieving relative does. The objective is the conversation, not resuscitation." },
        { t: "A screen-based virtual patient on a laptop", ok: false, why: "Useful practice on their own, but breaking bad news needs a live person who reacts." },
      ] },
    { letter: "Roles · Embedded participant", lesson: "people", room: "embedded",
      meters: { Words: [48, 0], Confidence: [52, 0], "Day done": [48, 0] },
      text: "11.30 am. In the manikin room, a ‘staff nurse’ hands over a breathless patient. She's really a facilitator, and she's been told to mention the late antibiotics if no one asks.",
      q: "‘What's her role?’",
      options: [
        { t: "An embedded participant", ok: true, why: "She's inside the scenario, working for the faculty, to feed in planned information. Older papers call this a confederate." },
        { t: "A learner in the team", ok: false, why: "She isn't there to learn. She's helping the faculty run the case." },
        { t: "The simulation operator", ok: false, why: "The operator runs the manikin from the control room. She's in the scenario." },
      ] },
    { letter: "Session · Prebriefing", lesson: "session", room: "prebrief",
      meters: { Words: [57, 0], Confidence: [61, 0], "Day done": [57, 0] },
      text: "2 pm. Before the afternoon scenario, the facilitator sets ground rules, says what's confidential, shows the team the manikin and agrees they'll treat it as real.",
      q: "‘What's this part called?’",
      options: [
        { t: "Prebriefing", ok: true, why: "The set-up before the scenario: ground rules, orientation and the fiction contract." },
        { t: "Debriefing", ok: false, why: "Debriefing comes after the scenario." },
        { t: "The briefing for the case", ok: false, why: "The case briefing comes next: who the patient is and where they are. This is the wider set-up." },
      ] },
    { letter: "Session · Fiction contract", lesson: "session", room: "contract",
      meters: { Words: [66, 0], Confidence: [70, 0], "Day done": [66, 0] },
      text: "2.10 pm. The facilitator says: ‘The manikin can't sweat or go pale, so I'll tell you. In return, please treat it as a real patient.’",
      q: "‘What's she setting up?’",
      options: [
        { t: "The fiction contract", ok: true, why: "A two-way agreement, named out loud: faculty are honest about the limits, learners agree to engage as if it's real." },
        { t: "The confidentiality rules", ok: false, why: "She covered that earlier. This is about how real the scenario will be." },
        { t: "Early feedback", ok: false, why: "Nothing has happened yet to give feedback on." },
      ] },
    { letter: "Session · Debriefing", lesson: "session", room: "debrief",
      meters: { Words: [76, 0], Confidence: [80, 0], "Day done": [76, 0] },
      text: "3 pm. The scenario is over. For twenty minutes the facilitator asks open questions, and the team works out why the antibiotics were late and what they'll do next time.",
      q: "‘Feedback or debriefing?’",
      options: [
        { t: "Debriefing", ok: true, why: "A guided, two-way reflection on what happened and what to do next. The team does the thinking; feedback may be part of it." },
        { t: "Feedback", ok: false, why: "She's asking, not telling. That makes it a debrief." },
        { t: "Summative assessment", ok: false, why: "No one is being graded. It's a conversation for learning." },
      ] },
    { letter: "Purpose · Testing the system", lesson: "purpose", room: "trolley",
      meters: { Words: [86, 0], Confidence: [90, 0], "Day done": [86, 0] },
      text: "3.30 pm. The ED nurse in charge stops by: the new sepsis trolley keeps going missing during real emergencies.",
      q: "‘Can simulation help with that?’",
      options: [
        { t: "Yes: an in situ drill to test the system", ok: true, why: "Run a sepsis case in the real ED with the team on shift and watch where the trolley goes. It tests the place and the process, and finds latent safety threats." },
        { t: "Yes: a summative assessment of the nurses", ok: false, why: "The problem is the system, not the nurses. Grading them won't find where the trolley goes." },
        { t: "No: simulation is only for teaching skills", ok: false, why: "Simulation is also used to test places and processes, often in situ, before patients meet the problem." },
      ] },
    { letter: "Purpose · Summative", lesson: "purpose", room: "summative",
      meters: { Words: [95, 0], Confidence: [95, 0], "Day done": [95, 0] },
      text: "4.30 pm. The head of department asks whether tomorrow's sessions could be used to decide which interns are safe for night duty.",
      q: "‘What would that make the sessions, and what do we need?’",
      options: [
        { t: "Summative, so it needs a separate, announced assessment", ok: true, why: "A decision about the learner makes it summative. It needs clear standards and must be announced, and the practice sessions stay formative." },
        { t: "Still formative, because it's only one decision", ok: false, why: "Any decision about the learner makes it summative." },
        { t: "Testing the system, because it's about rota safety", ok: false, why: "It's the interns being judged, not the place or the rota." },
      ] },
  ],
  outro: {
    good: "By five o'clock you can name every modality, role and phase in the building. The coordinator puts you on next week's rota as a facilitator in training.",
    meters: { Words: [100, 0], Confidence: [100, 0], "Day done": [100, 0] },
  },
};

/* ================= Part 3 · a simulation you know, in the right words ================= */
export const CAPSTONE = {
  title: "Your sim, in the right words",
  intro: "Think of a simulation you've taken part in, run or watched, even a CPR class. Describe it using the words from this course. It's saved to your account and your course faculty can see it.",
  fields: [
    { k: "what", label: "What was it, and what modality did it use?", hint: "For example: a BLS class on CPR manikins, or an OSCE with a simulated participant", min: 15 },
    { k: "place", label: "Where did it happen?", choice: ["In a sim centre or lab", "In situ, in the real clinical area", "Online or over video", "Somewhere else, such as a classroom"] },
    { k: "people", label: "Who was in the room, by role?", hint: "Learners, facilitator, simulated or embedded participants, operator, observers", min: 15 },
    { k: "flow", label: "How did the session run?", hint: "Was there a prebriefing? A debriefing, or just feedback?", min: 15 },
    { k: "purpose", label: "What was it for?", choice: ["Formative: for learning", "Summative: for a decision", "Testing a system", "I'm not sure"] },
  ],
  check: [
    "Did you name the modality, not just the equipment?",
    "Did you give each person their role, not just their job title?",
    "Did you say whether there was a prebriefing and a debriefing?",
    "Did you say what the session was for?",
  ],
};

/* the same five questions before the course and at the end: shows what the course taught */
export const CHECK = [
  { q: "Nurses practise inserting a urinary catheter on a model pelvis. What modality is that?",
    options: [
      { t: "A task trainer", ok: true, why: "A model of part of the body, for practising one procedure." },
      { t: "A hybrid simulation", ok: false, why: "Hybrid joins two modalities, usually a person and a model. This is a model on its own." },
      { t: "A full-body manikin", ok: false, why: "A manikin is a whole-body patient. A model pelvis is part of a body." },
    ] },
  { q: "A faculty member plays the ward nurse inside the scenario and feeds in planned information. What is her role?",
    options: [
      { t: "An embedded participant", ok: true, why: "She's inside the scenario, in a role, working for the faculty." },
      { t: "The simulation operator", ok: false, why: "The operator runs the technology, usually from the control room." },
      { t: "An observer in the room", ok: false, why: "Observers watch from outside the scenario. She's in it." },
    ] },
  { q: "In which part of a session does most of the learning usually happen?",
    options: [
      { t: "The debriefing", ok: true, why: "Reflecting together afterwards is where most of the learning happens." },
      { t: "The prebriefing", ok: false, why: "The prebriefing sets up trust and the ground rules. The learning mostly comes later." },
      { t: "The case briefing", ok: false, why: "The briefing gives the case details. The learning mostly comes in the debrief." },
    ] },
  { q: "The facilitator says she'll be honest about what the manikin can't do, and learners agree to treat it as real. What is this called?",
    options: [
      { t: "The fiction contract", ok: true, why: "A two-way agreement: faculty are honest about the limits, learners engage as if it's real." },
      { t: "The basic assumption", ok: false, why: "That's the statement that everyone in the room is able and wants to get better." },
      { t: "Psychological safety", ok: false, why: "Related, but psychological safety is the feeling of being safe to speak up. The agreement itself is the fiction contract." },
    ] },
  { q: "End-of-posting simulation stations that decide whether interns pass are…",
    options: [
      { t: "Summative", ok: true, why: "A decision about the learner makes it summative." },
      { t: "Formative", ok: false, why: "Formative is for learning, with nothing riding on it." },
      { t: "Systems testing", ok: false, why: "Systems testing checks the place and the processes, not the learner." },
    ] },
];

export const PRACTICE = [];
