/* CS TWO · Building a simulation programme — course content.
   Part 1: four lessons (pitching the challenge; learning from others; motivation and games; assessment and outcomes).
   Part 2: one facilitator case: you set up a simulation programme for a department. Part 3: your own programme plan (capstone).
   Follows CS ONE. Written for experienced clinicians and faculty: questions test judgement, wrong options are things good teachers really do. */

export const COURSE = {
  objectives: ["Pitch a scenario's challenge using cognitive load, the zone of proximal development and stress", "Use observation and the team around learners to widen what they learn", "Design for motivation, and use game elements without backfiring", "Choose assessments that test what matters, and evaluate a programme's effect", "Plan a simulation programme for a department"],
  id: "cs-two",
  event: "CS TWO",
  kicker: "Critical Sim Two",
  title: "Building a simulation programme",
  subtitle: "How to pitch the challenge, use the whole group, keep people coming back, and show that it works.",
  eventDate: null,
  /* words the app uses about this course */
  brand: "CS TWO",
  certLine: "<b>CS TWO · Building a simulation programme</b><br>Cognitive load · Social learning · Motivation · Assessment",
  micro: "SIMPLE ACADEMY · SIMDIA · CS TWO · BUILDING A SIMULATION PROGRAMME · ",
  caseName: "the programme",
  notListed: "This email isn't on the CS TWO learner list. Use the email your faculty approved, or ask them to add you.",
  audience: "approved CS TWO learners",
  roles: ["Faculty / consultant", "Postgraduate / resident", "Intern", "Nurse educator", "Nurse", "Paramedic / EMT", "Medical student", "Other"],
  roleLabel: "Your role",
  boardOptIn: true,
};

/* Small line icons for the course map and lesson headers. */
export const ART = {};

export const LESSONS = [
  /* ================= 1 · How adults learn ================= */
  {
    id: "challenge", letter: "1", title: "Pitching the challenge", short: "Cognitive load",
    objectives: ["Explain why working memory limits what learners can take in", "Pitch a scenario just beyond what learners can do alone", "Set stress high enough to engage, not so high it swamps"],
    refs: ["Sweller J, van Merriënboer JJG, Paas F. Cognitive architecture and instructional design: 20 years later. Educ Psychol Rev, 2019.", "Fraser KL, Ayres P, Sweller J. Cognitive load theory for the design of medical simulations. Simul Healthc, 2015.", "Vygotsky LS. Mind in Society. Harvard University Press, 1978.", "Bjork EL, Bjork RA. Making things hard on yourself, but in a good way: desirable difficulties. 2011.", "LeBlanc VR. The effects of acute stress on performance: implications for health professions education. Acad Med, 2009."],
    testOut: [
      { q: "First-year residents freeze in a complex trauma scenario, and the debrief goes nowhere. What's the most likely cause?",
        options: [
          { t: "The scenario asked them to handle too many new things at once, so there was little capacity left for learning", ok: true, why: "Cognitive overload: when working memory is full, people survive the scenario rather than learn from it." },
          { t: "They weren't motivated enough, so the stakes should have been higher", ok: false, why: "Raising the stakes adds stress and load. Freezing usually means too much, not too little." },
          { t: "The debrief was too short to recover the learning", ok: false, why: "A longer debrief can't rebuild what they couldn't take in during the scenario." },
        ] },
      { q: "What's the best description of Vygotsky's zone of proximal development?",
        options: [
          { t: "What a learner can't yet do alone, but can do with the right support", ok: true, why: "That's where teaching pays off most: just beyond current ability, with scaffolding that fades." },
          { t: "The level at which a learner feels completely comfortable", ok: false, why: "Comfort is below the zone: little new learning happens there." },
          { t: "The hardest scenario a learner can survive", ok: false, why: "Surviving isn't learning. Beyond the zone, even with help, learners are overwhelmed." },
        ] },
      { q: "A colleague adds a fire alarm and a failing defibrillator to a first ALS scenario for interns, to make it ‘realistic’. What's the problem?",
        options: [
          { t: "Each distraction adds load that doesn't serve today's objective; add them later, once the algorithm is automatic", ok: true, why: "Add difficulty once the basics hold. Early on, extra load crowds out the learning." },
          { t: "None: real arrests are chaotic, so the stress is good practice", ok: false, why: "Stress inoculation has its place, with learners who already have the basics." },
          { t: "The fire alarm is unrealistic, but the failing defibrillator is fine", ok: false, why: "Both add load unrelated to learning the algorithm for the first time." },
        ] },
    ],
    cards: [
      { type: "idea", scene: "clt",
        headline: "Working memory is the bottleneck.",
        lead: "Cognitive load theory starts from one fact: we can only juggle a few new things at once. A scenario that fills working memory leaves nothing over for learning.",
        tabs: { prompt: "Four ideas from cognitive load theory", items: [
          { label: "Working memory", title: "A small desk, not a warehouse.", body: "New information has to be held and processed in working memory, which manages only a handful of new elements at a time. Experts escape the limit because practice has bundled the elements into chunks." },
          { label: "Intrinsic", title: "The load of the task itself.", body: "Managing septic shock is complex for an intern and simpler for a consultant. Intrinsic load depends on the task and on the learner's expertise, so the same scenario can be easy for one group and crushing for another." },
          { label: "Extraneous", title: "Load from poor design.", body: "Hunting for the drug, a mannequin voice no one can hear, unclear roles, a distraction that serves no objective. All of it uses capacity and teaches nothing. This is the load you can remove." },
          { label: "For learning", title: "Effort that builds understanding.", body: "The capacity left over goes on making sense of the case and linking it to what they know. Cut extraneous load, pitch intrinsic load right, and more effort goes here." },
        ] } },
      { type: "check", q: "Your first sepsis scenario for new interns went badly: most of the time went on finding equipment and working out the mannequin. What's the best change?",
        options: [
          { t: "A thorough orientation to the room and mannequin before the scenario, and equipment laid out where it would be on the ward", ok: true, why: "That removes extraneous load, so their effort goes on the sepsis decisions you want them to practise." },
          { t: "Make the scenario longer, so there's time left for the clinical decisions", ok: false, why: "More time spent struggling with the set-up is still load that teaches nothing." },
          { t: "Make it harder, so they learn to cope with confusion", ok: false, why: "Confusion about the set-up isn't the kind of difficulty that builds clinical skill." },
        ] },
      { type: "do", kind: "spot", q: "Here's a colleague's scenario plan for interns. The objective is to recognise and treat anaphylaxis in the first five minutes. Tap every line that adds load without serving that objective.",
        lines: [
          { who: "Plan", t: "Objective: recognise anaphylaxis and give IM adrenaline within 5 minutes.", bad: false, why: "Good: one clear, observable objective to design around." },
          { who: "Plan", t: "The adrenaline is in a locked drawer; the key is with a nurse in another room.", bad: true, why: "Hunting for a key uses capacity and teaches nothing about anaphylaxis." },
          { who: "Plan", t: "The monitor shows HR, BP and SpO₂ clearly from the start.", bad: false, why: "Good: clear information lets them spend effort on interpreting it." },
          { who: "Plan", t: "A relative shouts questions throughout the scenario.", bad: true, why: "A distraction that doesn't serve today's objective. Save it for a later session on communication." },
          { who: "Plan", t: "The patient's voice is pre-recorded and hard to hear.", bad: true, why: "Straining to hear is pure extraneous load. Fix the set-up, or have a confederate speak." },
          { who: "Plan", t: "One nurse confederate carries out clear orders.", bad: false, why: "Good: it lets the learners focus on the decisions, not on the logistics." },
        ],
        why: "Three lines add load without serving the objective: the locked drawer, the shouting relative and the muffled voice. Strip those first; add complications only when the basics hold." },
      { type: "idea", scene: "zpd",
        headline: "Pitch it just beyond what they can do alone.",
        lead: "Vygotsky described a zone where learners can succeed with help but not yet alone. Good simulation lives there, and the help fades as they grow.",
        tabs: { prompt: "Pitching and scaffolding", items: [
          { label: "The zone", title: "Between ‘can do’ and ‘can't yet do, even with help’.", body: "Below the zone, learners are bored and learn little. Above it, even with help, they're overwhelmed. Aim just beyond their current ability." },
          { label: "Scaffolding", title: "Support that holds them up while they climb.", body: "A cue card, a nurse confederate who prompts, a pause to coach, a simpler first version of the case. It lets them succeed at something they couldn't manage alone." },
          { label: "Fading", title: "Then take the support away.", body: "Each run, remove a little: fewer prompts, no cue card, a complication added. Support left in place too long becomes a crutch. RCDP is scaffolding and fading in action." },
          { label: "Read the room", title: "Adjust as you go.", body: "Boredom and overwhelm both look like disengagement. Watch for which one it is, and turn the difficulty up or down to match." },
        ] } },
      { type: "do", kind: "order", q: "You'll run the same anaphylaxis scenario four times across a course. Put the versions in order, from most support to least.",
        items: ["Faculty demonstrate it with a running commentary", "Learners run it with a nurse who prompts each step", "Learners run it with a cue card but no prompts", "Learners run it unaided, with a complication added"],
        why: "Demonstrate, prompt, cue, then unaided with a twist. Each run removes some support, so the challenge stays just beyond what they can do alone." },
      { type: "idea", scene: "stress",
        headline: "Stress: enough to engage, not enough to swamp.",
        lead: "A little pressure sharpens attention. Too much narrows it and stops learning. Difficulty that feels hard can still be the right kind.",
        tabs: { prompt: "Stress and difficulty", items: [
          { label: "Some helps", title: "Moderate challenge focuses attention.", body: "A ticking clock or a deteriorating patient makes learners lean in. The familiar ‘inverted U’ is a simplification, but the core idea holds: some arousal helps, too much hurts." },
          { label: "Too much", title: "High stress narrows attention and blocks memory.", body: "Under heavy stress, people fixate, miss cues and remember less of what happened, which also weakens the debrief. Novices reach that point sooner than experts." },
          { label: "Desirable difficulty", title: "Hard in a useful way.", body: "Bjork showed that spacing, mixing and having to recall make learning last, even though they feel harder at the time. That's different from piling on distractions." },
          { label: "Turn the dial", title: "Add pressure once the basics hold.", body: "Start with the core task. When it's reliable, add time pressure, a complication or a distraction, one at a time." },
        ] } },
      { type: "check", q: "A colleague says, ‘If it isn't stressful, they won't remember it.’ For a group meeting the ALS algorithm for the first time, what's the best reply?",
        options: [
          { t: "Some pressure helps, but for a first exposure too much stress blocks learning; build the algorithm first, then add pressure in later sessions", ok: true, why: "It respects the truth in their view and matches stress to the learners' stage." },
          { t: "Agree: high stress makes scenarios memorable, so turn it up from the start", ok: false, why: "Memorable isn't the same as learned. Under heavy stress novices remember the fear, not the algorithm." },
          { t: "Disagree: stress has no place in simulation", ok: false, why: "Too absolute. Graded pressure is valuable once learners have the basics." },
        ] },
      { type: "rules", headline: "Pitch it right",
        items: [
          { t: "Design from the objective", d: "Strip out anything that adds load without serving it." },
          { t: "Know their starting point", d: "The same scenario is easy for one group and crushing for another." },
          { t: "Scaffold, then fade", d: "Support them just beyond what they can do alone, then remove it." },
          { t: "Add pressure once the basics hold", d: "One complication at a time." },
        ] },
    ],
  },

  /* ================= Learning from others ================= */
  {
    id: "others", letter: "2", title: "Learning from others", short: "Social learning",
    objectives: ["Explain how people learn by watching others", "Use observers and the workplace community in your sessions"],
    refs: ["Bandura A. Self-efficacy: The Exercise of Control. Freeman, 1997.", "O'Regan S et al. Observer roles that optimise learning in healthcare simulation education: a systematic review. Adv Simul, 2016.", "Lave J, Wenger E. Situated Learning: Legitimate Peripheral Participation. Cambridge University Press, 1991.", "Patterson MD et al. In situ simulation: detection of safety threats and teamwork training. BMJ Qual Saf, 2013.", "Mezirow J. Transformative Dimensions of Adult Learning. Jossey-Bass, 1991."],
    testOut: [
      { q: "Only two of eight learners can be in the scenario. What gets the most learning from the other six?",
        options: [
          { t: "Give each observer a specific job, such as timing key actions or watching communication, and let them open part of the debrief", ok: true, why: "Observers with a structured role learn far more than passive watchers." },
          { t: "Let them watch on the screen and note anything they notice", ok: false, why: "Unfocused watching drifts. A specific task keeps attention on what matters." },
          { t: "Send them to a skills station so no one sits idle", ok: false, why: "You'd lose a valuable chance to learn by observing, and the shared debrief." },
        ] },
      { q: "According to Bandura, which source builds self-efficacy most strongly?",
        options: [
          { t: "Succeeding at the task yourself", ok: true, why: "Mastery experiences are the strongest source of confidence." },
          { t: "Being told by a senior that you can do it", ok: false, why: "Verbal persuasion helps, but it's weaker than actually succeeding." },
          { t: "Reading about how others have done it", ok: false, why: "Seeing a peer succeed helps (vicarious experience); reading about it helps less." },
        ] },
      { q: "When is in situ simulation (in the real unit, with the real team) the better choice?",
        options: [
          { t: "When you suspect the problem lies in the system: equipment, layout or how the team works together", ok: true, why: "In situ simulation tests the real environment and often finds hidden safety threats." },
          { t: "When learners are meeting a skill for the very first time", ok: false, why: "A first exposure usually works better in a controlled lab, with less load and more safety." },
          { t: "When you want a perfectly controlled, repeatable environment", ok: false, why: "That's the strength of the lab, not of in situ simulation." },
        ] },
    ],
    cards: [
      { type: "idea", scene: "soc",
        headline: "People learn by watching, too.",
        lead: "Albert Bandura showed that much of what we learn comes from watching others, and that confidence is built in predictable ways. Both matter in a sim lab where most people are watching at any moment.",
        tabs: { prompt: "Social learning", items: [
          { label: "Observation", title: "Attention, memory, practice, motivation.", body: "To learn from watching, people must notice the right things, remember them, have a chance to do them, and want to. A structured observer role helps with all four." },
          { label: "Modelling", title: "Credible models work best.", body: "Learners copy people they see as similar to themselves. A peer leading well can teach more than a polished consultant." },
          { label: "Self-efficacy", title: "Believing you can do it.", body: "Confidence predicts whether people try, persist and perform under pressure. It grows from success, from seeing peers succeed, from encouragement, and from how they read their own body under stress." },
          { label: "Observers learn", title: "If they have a job.", body: "Reviews suggest observers can learn as much as participants when they have a specific task, such as a checklist or a behaviour to track, and a role in the debrief." },
        ] } },
      { type: "check", q: "Six interns, three in the scenario. What should the other three do?",
        options: [
          { t: "Each takes a specific job (one times key actions, one watches closed-loop talk, one watches the leader) and they open the analysis with what they saw", ok: true, why: "A structured role turns watching into learning, and gives the debrief real data." },
          { t: "Watch quietly from the back so they don't distract the team", ok: false, why: "Passive watching drifts, and you lose their observations in the debrief." },
          { t: "Practise cannulation at a skills station so no time is wasted", ok: false, why: "Busy, but they miss the shared experience the debrief is built on." },
        ] },
      { type: "do", kind: "match", mode: "one", unit: "Moment", ask: "Which source of confidence is this?",
        q: "Bandura described four sources of self-efficacy. Which one is each moment?",
        keys: [["M", "Mastery", "Succeeding yourself"], ["V", "Vicarious", "Seeing someone like you succeed"], ["P", "Persuasion", "Being told you can"], ["S", "Body state", "How you read your own nerves"]],
        lines: [
          { k: "M", t: "She finally secures the airway on her third run." },
          { k: "V", t: "He watches a fellow intern, not a consultant, lead the arrest well." },
          { k: "P", t: "“You're ready to lead this one,” the facilitator tells her." },
          { k: "S", t: "His heart is racing, and he tells himself it's readiness, not panic." },
        ],
        why: "Succeeding yourself is the strongest source; seeing a peer succeed comes next; encouragement and reframing nerves help too. A good simulation programme uses all four." },
      { type: "idea", scene: "sit",
        headline: "Learning happens in a place, with people.",
        lead: "Some theories look beyond the individual: at the setting, the team and the moments that change what people believe.",
        tabs: { prompt: "Context and change", items: [
          { label: "Situated", title: "Knowledge is tied to where it's used.", body: "Lave and Wenger argued that we learn through taking part in real practice. Skills learned in one setting don't always carry over to another, which is why realism of the task and the team matters." },
          { label: "Community", title: "Newcomers learn from the edge inwards.", body: "In a community of practice, newcomers start with small, real tasks and move towards full participation. Simulation can give them a safe way in." },
          { label: "In situ", title: "Simulate in the real place.", body: "Running scenarios in the actual unit, with the on-duty team, tests the system as well as the people. It often uncovers hidden safety threats: missing kit, confusing layouts, unclear roles." },
          { label: "Transformation", title: "Sometimes a debrief changes a belief.", body: "Mezirow described transformative learning: a disorienting experience, followed by critical reflection, that changes someone's assumptions. When it happens in a debrief, slow down and make room for it." },
        ] } },
      { type: "check", q: "Your emergency department keeps delaying the first dose of antibiotics, and you suspect it's partly about where things are kept. Which simulation fits best?",
        options: [
          { t: "An in situ scenario in the real resuscitation bay with the on-duty team, then a debrief that records the system problems found", ok: true, why: "The problem may be in the system, so test the system. In situ simulation is good at finding hidden threats." },
          { t: "A lab scenario with a perfectly stocked trolley, so they practise the ideal", ok: false, why: "It would hide exactly the problems you suspect." },
          { t: "A lecture on the sepsis guideline for all staff", ok: false, why: "Knowledge may not be the problem. It won't reveal what's going wrong in the department." },
        ] },
      { type: "check", q: "In a debrief, a senior nurse says, ‘I've always waited for the doctor to ask before I mention a falling BP. Today I saw what that cost.’ What do you do?",
        options: [
          { t: "Slow down: acknowledge it, and invite her to explore what she'd assumed and what she'll do differently now", ok: true, why: "A disorienting moment plus reflection is where lasting change happens. Give it room." },
          { t: "Thank her and move on, to keep the debrief on time", ok: false, why: "You'd pass over the most valuable moment of the session." },
          { t: "Reassure her it wasn't her fault, and change the subject", ok: false, why: "Kind, but it closes down the reflection that could change her practice." },
        ] },
      { type: "rules", headline: "Make the most of everyone in the room",
        items: [
          { t: "Give observers a job", d: "A specific task, and a role in the debrief." },
          { t: "Build confidence through success", d: "Let them succeed, and let them see peers succeed." },
          { t: "Use the real place when the system is the problem", d: "In situ simulation tests the system as well as the people." },
          { t: "Make room for the moment that changes someone", d: "Slow down when reflection starts to shift a belief." },
        ] },
    ],
  },

  /* ================= 3 · The safe container ================= */
  {
    id: "motivation", letter: "3", title: "Motivation and games", short: "Motivation",
    objectives: ["Name the three needs that keep people learning", "Choose game elements that help, and avoid the ones that backfire"],
    refs: ["Ryan RM, Deci EL. Self-determination theory and the facilitation of intrinsic motivation. Am Psychol, 2000.", "ten Cate OTJ, Kusurkar RA, Williams GC. How self-determination theory can assist our understanding of teaching and learning in medical education. AMEE Guide 59. Med Teach, 2011.", "van Gaalen AEJ et al. Gamification of health professions education: a systematic review. Adv Health Sci Educ, 2021.", "Hanus MD, Fox J. Assessing the effects of gamification in the classroom. Computers & Education, 2015."],
    testOut: [
      { q: "Self-determination theory names three basic needs. Which set is it?",
        options: [
          { t: "Autonomy, competence and relatedness", ok: true, why: "Meet all three and motivation is more lasting and better quality." },
          { t: "Reward, punishment and feedback", ok: false, why: "Those are behavioural tools, not the three needs." },
          { t: "Challenge, novelty and fun", ok: false, why: "They can help, but they aren't the needs the theory describes." },
        ] },
      { q: "Which game element is most likely to backfire with a mixed-ability group?",
        options: [
          { t: "A public individual leaderboard", ok: true, why: "It motivates the top few and can discourage everyone else." },
          { t: "A visible progress bar for each learner", ok: false, why: "Visible progress supports the need for competence." },
          { t: "A team challenge to beat the unit's own previous time", ok: false, why: "Shared goals build relatedness and keep the focus on the skill." },
        ] },
      { q: "A learner says, ‘I only came for the certificate.’ What does self-determination theory suggest?",
        options: [
          { t: "Accept it, then show why the skill matters to them and give real choices, so motivation can become more their own", ok: true, why: "External motivation can become internalised when people understand the reason and feel some ownership." },
          { t: "Tell them that's the wrong reason to learn", ok: false, why: "It threatens relatedness and doesn't change their motivation." },
          { t: "Add more rewards, since rewards always increase motivation", ok: false, why: "Rewards can undermine interest in a task people already value." },
        ] },
    ],
    cards: [
      { type: "idea", scene: "sdt",
        headline: "Three needs that keep people learning.",
        lead: "Self-determination theory says people are most motivated, and learn more deeply, when three basic needs are met.",
        tabs: { prompt: "Self-determination theory", items: [
          { label: "Autonomy", title: "A sense of choice and ownership.", body: "Not the absence of structure: it's understanding why, and having a real say where it's possible. Explaining the reason for a rule supports autonomy; ‘because I said so’ undermines it." },
          { label: "Competence", title: "Feeling yourself get better.", body: "The right level of challenge and useful feedback. People keep going when they can see their own progress." },
          { label: "Relatedness", title: "Belonging and respect.", body: "Feeling valued by peers and faculty. In simulation it's closely tied to psychological safety." },
          { label: "Quality", title: "Not how much motivation, but what kind.", body: "Motivation runs from external (marks, fear) to internalised (‘this matters to me’). The more internalised, the more lasting the learning. Meeting the three needs moves people along it." },
        ] } },
      { type: "do", kind: "match", mode: "one", unit: "Move", ask: "Which need does this support most?",
        q: "Which of the three needs does each facilitator move support most?",
        keys: [["A", "Autonomy", "Choice and ownership"], ["C", "Competence", "Seeing yourself improve"], ["R", "Relatedness", "Belonging and respect"]],
        lines: [
          { k: "A", t: "Letting the team choose which of two cases to run first." },
          { k: "C", t: "Showing them their time to first shock fell from 3 minutes to 90 seconds." },
          { k: "R", t: "Learning everyone's name and debriefing as colleagues." },
          { k: "A", t: "Explaining why the rule exists, instead of just enforcing it." },
        ],
        why: "Choice and understanding the reason support autonomy; visible progress supports competence; respect and belonging support relatedness." },
      { type: "idea", scene: "game",
        headline: "Game elements: what helps, and what backfires.",
        lead: "Gamification means using game elements outside games. Reviews show it can raise engagement, but the design decides whether it serves learning.",
        tabs: { prompt: "Common game elements", items: [
          { label: "Progress", title: "Make progress visible.", body: "Points, levels and progress bars show learners they're improving, which supports competence." },
          { label: "Leaderboards", title: "Handle with care.", body: "Public rankings motivate the top few and can discourage everyone else. Private ranks, team boards or ‘beat your own score’ are safer." },
          { label: "Badges", title: "Good markers, weak goals.", body: "Badges can celebrate milestones. When collecting them becomes the goal, attention moves from the skill to the badge." },
          { label: "Teams", title: "Collaborate to compete.", body: "Team challenges and escape rooms build relatedness and practise teamwork. Pitting individuals against each other can cost psychological safety." },
          { label: "The rule", title: "Game the learning, not the score.", body: "Reward what you want them to learn: correct first answers, reliable performance. If people can win without learning, the design is wrong." },
        ] } },
      { type: "check", q: "You want to gamify a monthly resuscitation drill for ward nurses. What's the best first choice?",
        options: [
          { t: "A team challenge: beat your own unit's last time to first shock, shown on the ward board", ok: true, why: "Shared goals, visible progress and the right behaviour rewarded: relatedness and competence together." },
          { t: "A public leaderboard of every nurse's individual score", ok: false, why: "It motivates a few and can embarrass the rest, especially in a hierarchical unit." },
          { t: "Badges for attending each drill", ok: false, why: "It rewards turning up, not improving the skill." },
        ] },
      { type: "do", kind: "tf", q: "True or false? Tap one answer for each statement, then check.",
        keys: [["T", "True"], ["F", "False"]],
        lines: [
          { k: "F", t: "Rewards always increase motivation.", why: "False. Rewards for something people already enjoy can reduce their interest in it." },
          { k: "F", t: "Supporting autonomy means letting learners do whatever they want.", why: "False. It means choice inside clear standards, and explaining why." },
          { k: "T", t: "Seeing their own progress supports learners' need for competence.", why: "True. Visible improvement keeps people going." },
          { k: "T", t: "Public rankings can lower engagement for people near the bottom.", why: "True. That's why private ranks and team goals are safer." },
        ],
        why: "Rewards aren't automatically good, autonomy isn't a free-for-all, and the way progress is shown matters as much as showing it." },
      { type: "rules", headline: "Design for lasting motivation",
        items: [
          { t: "Offer real choices, and explain why", d: "Autonomy inside clear standards." },
          { t: "Make progress visible", d: "Let them see themselves improve." },
          { t: "Build belonging", d: "Respect, names, and teams rather than rankings." },
          { t: "Game the learning, not the score", d: "Reward what you want them to learn." },
        ] },
    ],
  },

  /* ================= Assessment and outcomes ================= */
  {
    id: "assessment", letter: "4", title: "Assessment and outcomes", short: "Assessment",
    objectives: ["Match an assessment to what you actually want to test", "Evaluate a programme at four levels of evidence", "Keep formative and summative assessment apart"],
    refs: ["Miller GE. The assessment of clinical skills/competence/performance. Acad Med, 1990.", "Kirkpatrick DL, Kirkpatrick JD. Evaluating Training Programs, 3rd ed. Berrett-Koehler, 2006.", "INACSL Standards Committee. Healthcare Simulation Standards of Best Practice: Evaluation of Learning and Performance. Clin Simul Nurs, 2021.", "McGaghie WC et al. Translational educational research: a necessity for effective health-care improvement. Chest, 2012.", "Ilgen JS et al. A systematic review of validity evidence for checklists versus global rating scales in simulation-based assessment. Med Educ, 2015."],
    testOut: [
      { q: "Where does simulation sit on Miller's pyramid?",
        options: [
          { t: "Shows how: performing in a simulated setting", ok: true, why: "Simulation lets learners show how they'd perform; ‘does’ is performance in real practice." },
          { t: "Knows: factual knowledge", ok: false, why: "That's tested by written exams." },
          { t: "Does: everyday performance with real patients", ok: false, why: "That needs workplace-based assessment." },
        ] },
      { q: "Which evidence that a simulation programme ‘works’ is strongest?",
        options: [
          { t: "An audit showing patient care improved after the programme began", ok: true, why: "That's Kirkpatrick's highest level: results for patients." },
          { t: "95% of participants rated the sessions ‘excellent’", ok: false, why: "Satisfaction is the lowest level: reaction." },
          { t: "Quiz scores rose from before to after the session", ok: false, why: "Learning, level 2: useful, but it doesn't show changed practice." },
        ] },
      { q: "Halfway through a formative session, you're asked to start scoring the learners for a sign-off. What's right?",
        options: [
          { t: "Keep this session formative as promised, and offer a separate, announced assessment", ok: true, why: "Changing the rules mid-session breaks the safe container, and the scores wouldn't be valid anyway." },
          { t: "Start scoring quietly: it's the same scenario", ok: false, why: "It breaks the promise you made in the prebrief." },
          { t: "Tell them now and carry on", ok: false, why: "The session changes character halfway: neither good learning nor fair assessment." },
        ] },
    ],
    cards: [
      { type: "idea", scene: "miller",
        headline: "What are you actually testing?",
        lead: "Miller's pyramid sorts assessment into four levels. Each needs a different method, and simulation fills one particular gap.",
        tabs: { prompt: "Miller's pyramid", items: [
          { label: "Knows", title: "Facts.", body: "The dose of adrenaline in anaphylaxis. Tested by written questions." },
          { label: "Knows how", title: "Applying knowledge on paper.", body: "Talking through how they'd manage a case. Tested by case-based questions and vivas." },
          { label: "Shows how", title: "Performing in a controlled setting.", body: "Managing a simulated anaphylaxis with a mannequin and a team. This is simulation's level, and OSCEs'." },
          { label: "Does", title: "Everyday performance with real patients.", body: "What they actually do on the ward. Tested by workplace-based assessment. Simulation can't fully stand in for it." },
        ] } },
      { type: "do", kind: "match", mode: "one", unit: "Assessment", ask: "Which level of Miller's pyramid is this?",
        q: "Four ways to assess anaphylaxis care. Which level of Miller's pyramid does each test?",
        keys: [["K", "Knows", "Facts"], ["KH", "Knows how", "Applying knowledge on paper"], ["SH", "Shows how", "Performing in a controlled setting"], ["D", "Does", "Real practice"]],
        lines: [
          { k: "K", t: "A multiple-choice question on the IM adrenaline dose." },
          { k: "KH", t: "Talking through how they'd manage a case on a card." },
          { k: "SH", t: "Managing a simulated anaphylaxis with a mannequin." },
          { k: "D", t: "A supervisor watching them treat a real reaction on the ward." },
        ],
        why: "Facts, applying them on paper, performing in simulation, and real practice. Choose the method that matches the level you need to know about." },
      { type: "idea", scene: "kirk",
        headline: "Does your programme work? Four levels of evidence.",
        lead: "Kirkpatrick's model sorts the evaluation of a training programme into four levels. Most simulation evaluations stop at the first two.",
        tabs: { prompt: "Kirkpatrick's four levels", items: [
          { label: "1 · Reaction", title: "Did they like it?", body: "Satisfaction forms. Easy to collect, and they say little about learning." },
          { label: "2 · Learning", title: "Did they learn?", body: "Knowledge or skill tests before and after. Better, but it doesn't show they'll use it." },
          { label: "3 · Behaviour", title: "Do they do it differently?", body: "Changed practice at work: observed performance, audits of what people actually do." },
          { label: "4 · Results", title: "Are patients better off?", body: "Fewer complications, faster treatment, safer systems. Hardest to show, and most convincing." },
          { label: "Aim higher", title: "Link simulation to practice.", body: "Translational research traces the chain from the sim lab to patient outcomes. Even one audit of real practice adds a lot to a set of feedback forms." },
        ] } },
      { type: "check", q: "Your head of department asks whether your monthly sepsis simulations ‘work’. Which evidence is strongest?",
        options: [
          { t: "A ward audit showing time to antibiotics fell after the programme began", ok: true, why: "Results for patients: Kirkpatrick's level 4." },
          { t: "95% of participants rated the sessions ‘excellent’", ok: false, why: "Reaction, level 1: nice to have, weak as evidence." },
          { t: "Scores on a post-session quiz rose compared with the pre-session quiz", ok: false, why: "Learning, level 2: it doesn't show that practice changed." },
        ] },
      { type: "idea", scene: "form",
        headline: "Formative and summative: keep them apart.",
        lead: "The same scenario can be used for learning or for judgement, but not both at once.",
        tabs: { prompt: "Two purposes, two designs", items: [
          { label: "Formative", title: "Assessment for learning.", body: "Low stakes, rich feedback, mistakes welcome. This is what the safe container protects." },
          { label: "Summative", title: "Assessment of learning.", body: "Decisions about progression or sign-off. It needs a clear standard, a tool with evidence behind it, trained raters, and learners who know they're being assessed." },
          { label: "Don't mix", title: "Changing the rules breaks trust.", body: "If you promised a formative session, keep it formative. Turning it into an assessment afterwards damages the safe container for every future session." },
          { label: "Tools", title: "Checklists or global ratings?", body: "Checklists suit step-by-step procedures. Global rating scales capture expert performance in complex scenarios better. Many assessments use both." },
        ] } },
      { type: "check", q: "Your head of department asks you to use your formative sim sessions to decide which interns are ready for night duty. What's the best response?",
        options: [
          { t: "Keep these sessions formative, and propose a separate, announced summative station with a clear standard, a tested tool and trained raters", ok: true, why: "It meets the department's need without breaking the promise you made to the learners." },
          { t: "Agree, and quietly score them during the usual sessions", ok: false, why: "It breaks the safe container, and secret scores from a session designed for learning aren't valid." },
          { t: "Agree, but tell the interns only after the session", ok: false, why: "Learners who discover afterwards that they were assessed won't trust the next session." },
        ] },
      { type: "rules", headline: "Measure what matters",
        items: [
          { t: "Know the level you're testing", d: "Knows, knows how, shows how, or does." },
          { t: "Keep formative and summative apart", d: "And tell learners which one it is." },
          { t: "Match the tool to the task", d: "Checklists for procedures, global ratings for complex performance." },
          { t: "Aim for behaviour and results", d: "Satisfaction forms are a start, not the evidence." },
        ] },
    ],
  },
];

/* ================= Part 2 · the facilitator case ================= */
export const CASE = {
  id: "programme", main: true, room: true,
  pronoun: "The programme", worse: "The programme slips. You lose a heart.", monitor: "ED · intern simulation programme",
  fail: "The programme has gone off track. A colleague steps in to help you get it back on course.",
  title: "Your programme", teaser: "Design the sessions, pitch the challenge, use the whole group, keep them coming back, and show it works.",
  intro: {
    headline: "Monday morning. Your department's new programme.",
    body: "Your head of department has asked you to run a regular simulation programme for this year's interns. Over the next six months you'll design sessions, set the level, decide who does what, and report on whether it works. Every decision is yours. Poor calls cost the programme a heart.",
  },
  hearts: 3,
  steps: [
    { letter: "Cognitive load · Scenario design", lesson: "challenge", room: "design",
      meters: { Engagement: [40, 0], Safety: [50, 0], Learning: [10, 0] },
      text: "First on the list: the scenario for the new interns. A colleague's draft has a septic patient, a distressed relative who shouts throughout, a monitor that fails at minute 3, and a pharmacy delay.",
      q: "For new interns, what do you do with the draft?",
      options: [
        { t: "Strip it to what serves the objectives: the septic patient with clear deterioration cues. Save the relative and the equipment failure for later sessions", ok: true, why: "Every extra element uses working memory. For novices, cut what doesn't serve the objective." },
        { t: "Keep everything: real wards are chaotic, and stress makes it memorable", ok: false, why: "For novices the extra load crowds out learning. They'll remember the chaos, not the sepsis bundle." },
        { t: "Keep everything, but give them twice as long", ok: false, why: "More time doesn't reduce the load: the distractions still compete for the same working memory." },
      ] },
    { letter: "Zone of proximal development · Raising the bar", lesson: "challenge", room: "scaffold",
      meters: { Engagement: [50, 0], Safety: [55, 0], Learning: [20, 0] },
      text: "A month later the same interns manage the septic patient well, but only with the cue card and a nurse who prompts them.",
      q: "How do you pitch the next session?",
      options: [
        { t: "Same core case with the cue card gone and the nurse prompting less, plus one new complication they can reasonably manage", ok: true, why: "One step beyond what they can do alone, with the scaffolds fading: that's where learning happens." },
        { t: "Jump to a multi-casualty scenario with a ventilated patient: they're ready for a real test", ok: false, why: "Too far beyond their current ability. They'll flounder, and frustration replaces learning." },
        { t: "Repeat the session exactly as before so they build confidence", ok: false, why: "With the prompts still in place they never learn to manage without them." },
      ] },
    { letter: "Stress · Pitching the pressure", lesson: "challenge", room: "stress",
      meters: { Engagement: [55, 0], Safety: [55, 0], Learning: [30, 0] },
      text: "A senior colleague wants to add a screaming relative, a countdown clock and a consultant who shouts, to toughen them up.",
      q: "What do you do with the pressure?",
      options: [
        { t: "Add pressure that fits the objective, such as a deteriorating patient and a time-critical decision, enough to feel real, then talk about how it felt in the debrief", ok: true, why: "Moderate, relevant stress helps learning and transfer. Too much shuts thinking down." },
        { t: "Add all of it: the more stressful the session, the stronger they'll be", ok: false, why: "High stress narrows attention and blocks learning. They'll survive the session, not learn from it." },
        { t: "Keep the room calm and slow so nobody feels anxious", ok: false, why: "No pressure at all doesn't prepare them for the real resus room." },
      ] },
    { letter: "Social learning · Observers", lesson: "others", room: "observe",
      meters: { Engagement: [65, 0], Safety: [65, 0], Learning: [40, 0] },
      text: "Twelve interns are booked, but only four can be in the scenario at once.",
      q: "What do the other eight do?",
      options: [
        { t: "Give each a job: some time key actions, some watch closed-loop talk, some watch the leader. They open the analysis with what they saw, and swap roles next run", ok: true, why: "Observers with a structured role learn far more, and the debrief gets real data." },
        { t: "Watch quietly from the back so they don't distract the team", ok: false, why: "Passive watching drifts, and you lose their observations." },
        { t: "Send them to practise cannulation so no time is wasted", ok: false, why: "Busy, but they miss the shared experience the debrief is built on." },
      ] },
    { letter: "Situated learning · In situ", lesson: "others", room: "insitu",
      meters: { Engagement: [70, 0], Safety: [70, 0], Learning: [55, 0] },
      text: "The ED consultant suggests running some sessions in the real resus bay instead of the sim lab.",
      q: "How do you go about it?",
      options: [
        { t: "Agree: book a short slot at a quiet time, use a manikin and a stop rule if a real patient arrives, and log any system problems the team finds, such as missing kit", ok: true, why: "In situ teaches the team in its own space and finds hazards a lab can't. A stop rule keeps real patients safe." },
        { t: "Run it during the busiest hour so it's as real as possible", ok: false, why: "Real patients come first. A session at peak time puts them and the team at risk." },
        { t: "Keep everything in the sim lab: in situ is too messy to control", ok: false, why: "You lose the team's real environment and the safety problems only it can show." },
      ] },
    { letter: "Motivation · The leaderboard", lesson: "motivation", room: "board",
      meters: { Engagement: [75, 0], Safety: [70, 0], Learning: [65, 0] },
      text: "The head of department wants to post a ranking of interns by score on the notice board to motivate them.",
      q: "What do you suggest?",
      options: [
        { t: "Make any ranking opt-in, and show each intern their own progress and team goals instead, so they compete with their own last score", ok: true, why: "It supports competence and relatedness without shaming whoever is at the bottom." },
        { t: "Post the full ranking: healthy competition drives effort", ok: false, why: "A public ranking motivates the top few and pushes the bottom few to avoid sessions." },
        { t: "No feedback on scores at all, so nobody feels judged", ok: false, why: "Without feedback there's no sense of progress, and competence is part of motivation." },
      ] },
    { letter: "Assessment · The sign-off", lesson: "assessment", room: "signoff",
      meters: { Engagement: [80, 0], Safety: [70, 0], Learning: [80, 0] },
      text: "Then the head of department asks you to mark which interns are safe for night duty, based on the sessions so far.",
      q: "How do you respond?",
      options: [
        { t: "Explain that the sessions were formative, as you promised the interns, and offer a separate, announced assessment with a clear standard and a tested tool", ok: true, why: "You keep your promise and the safe container, and still meet the department's need properly." },
        { t: "Give your impressions informally: it's only for internal use", ok: false, why: "Informal judgements from learning sessions still break the promise, and they aren't a valid assessment." },
        { t: "Score them from memory using the sepsis bundle checklist", ok: false, why: "A checklist filled in from memory, for sessions designed for learning, isn't valid, and it breaks trust." },
      ] },
    { letter: "Evaluation · Does it work?", lesson: "assessment", room: "kirk",
      meters: { Engagement: [85, 0], Safety: [80, 0], Learning: [90, 0] },
      text: "Six months on, the dean asks whether the programme is worth the money.",
      q: "What evidence do you bring?",
      options: [
        { t: "Feedback and quiz scores, plus what changed on the ward, such as an audit of time to antibiotics, and patient outcomes where you can measure them, with honesty about what else changed", ok: true, why: "Reaction and learning are a start. Behaviour and results show the programme works." },
        { t: "The feedback forms: 95% rated it excellent", ok: false, why: "Satisfaction is the lowest level of evidence. Liking a session isn't the same as changing practice." },
        { t: "Pre and post quiz scores showing knowledge went up", ok: false, why: "Knowledge gains don't show that anyone does anything differently with real patients." },
      ] },
  ],
  outro: {
    good: "By the end of the year, time to antibiotics on the ward has dropped, three missing-kit problems in resus have been fixed, and the interns ask for more sessions. The dean funds another year.",
    meters: { Engagement: [90, 0], Safety: [90, 0], Learning: [90, 0] },
  },
};

/* ================= Part 3 · your own programme plan ================= */
export const CAPSTONE = {
  title: "Your programme plan",
  intro: "Plan a short series of simulation sessions you could actually run in your department. Use what you've learned. It's saved to your account and your course faculty can see it.",
  fields: [
    { k: "topic", label: "Who is the programme for, and what is it for?", hint: "For example: monthly sessions for new ward nurses on the deteriorating patient", min: 15 },
    { k: "pitch", label: "How will the sessions get harder over time?", hint: "What will you take away or add as they improve?", min: 20 },
    { k: "observers", label: "What will people who aren't in the scenario do?", hint: "Roles, what they watch for, how they feed back", min: 15 },
    { k: "place", label: "Where will you run it?", choice: ["In the sim lab", "In situ, in the real clinical area", "A mix of both"] },
    { k: "motivation", label: "How will you keep people coming back?", hint: "Think autonomy, competence and relatedness, not just points", min: 15 },
    { k: "evidence", label: "How will you show the programme works?", hint: "Something beyond feedback forms: behaviour on the ward, or results", min: 20 },
  ],
  check: [
    "Does each session sit one step beyond what learners can already do alone?",
    "Does everyone in the room have a job, not only the people in the scenario?",
    "Is anything that's assessed kept separate from the learning sessions, and announced?",
    "Is your evidence about what people do, not only what they thought of it?",
  ],
};

export const PRACTICE = [];
