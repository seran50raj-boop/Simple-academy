/* Sign-in (Supabase email code) and progress that follows the student between devices.
   Progress is kept in this browser first, then saved to the cloud whenever there is a connection. */
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

export const CONFIG = {
  supabaseUrl: "https://dauedpcbdekbktxeaxch.supabase.co",
  supabaseKey: "sb_publishable_kwfQax8qHqof1DsQ30fpHQ_-GNr6lSb",
  course: "cs-zero",
};

export const sb = createClient(CONFIG.supabaseUrl, CONFIG.supabaseKey, {
  auth: { persistSession: true, autoRefreshToken: true, storageKey: "sa-ps2-auth" },
});

const blank = () => ({ v: 3, lessons: {}, cards: {}, bestXp: {}, stars: {}, daily: null, seen: [], practice: {}, caseSteps: 0, caseBest: null, caseRuns: 0, xp: 0, queue: [], updated: 0 });
const keyFor = uid => `sa-cs0-progress-${uid}`;

let user = null;      // supabase auth user
let profile = null;   // row in ps2_students
let data = blank();
const listeners = new Set();
let syncState = "idle"; // idle | saving | ok | offline | error

function emit() { listeners.forEach(fn => { try { fn(); } catch (_) {} }); }
function readLocal(uid) {
  try { const raw = JSON.parse(localStorage.getItem(keyFor(uid)) || "null"); if (raw && raw.v === 3) return { ...blank(), ...raw }; } catch (_) {}
  return blank();
}
function writeLocal() { if (user) try { localStorage.setItem(keyFor(user.id), JSON.stringify(data)); } catch (_) {} }

/* Merge two progress records, keeping the best of each. */
function better(a, b) {
  if (!a) return b; if (!b) return a;
  if (b.score !== a.score) return b.score > a.score ? b : a;
  return (b.hearts ?? 0) > (a.hearts ?? 0) ? b : a;
}
function merge(local, remote) {
  const out = blank();
  const ids = new Set([...Object.keys(local.lessons || {}), ...Object.keys(remote.lessons || {})]);
  ids.forEach(id => { out.lessons[id] = better(local.lessons?.[id], remote.lessons?.[id]); });
  out.caseBest = better(local.caseBest, remote.caseBest);
  // card-by-card progress: keep whichever device got further in each lesson
  const cids = new Set([...Object.keys(local.cards || {}), ...Object.keys(remote.cards || {})]);
  cids.forEach(id => {
    const a = local.cards?.[id], b = remote.cards?.[id];
    out.cards[id] = !a ? b : !b ? a : (b.n > a.n ? { n: b.n, r: { ...a.r, ...b.r } } : { n: a.n, r: { ...b.r, ...a.r } });
  });
  out.caseSteps = Math.max(local.caseSteps || 0, remote.caseSteps || 0);
  out.pre = local.pre || remote.pre || null; out.post = local.post || remote.post || null;
  out.capstone = local.capstone || remote.capstone || null;
  out.bestXp = { ...(remote.bestXp || {}) };
  Object.entries(local.bestXp || {}).forEach(([k, v]) => { if (!(k in out.bestXp)) out.bestXp[k] = v; });
  out.caseRuns = Math.max(local.caseRuns || 0, remote.caseRuns || 0);
  // starred cards: the latest change wins (a removal is kept as { off: true } so it does not come back)
  const sk = new Set([...Object.keys(local.stars || {}), ...Object.keys(remote.stars || {})]);
  sk.forEach(k => { const a = local.stars?.[k], b = remote.stars?.[k]; out.stars[k] = !a ? b : !b ? a : ((b.at || 0) > (a.at || 0) ? b : a); });
  const da = local.daily, db = remote.daily;
  out.daily = !da ? db || null : !db ? da : ((db.last || "") > (da.last || "") ? { ...db, best: Math.max(db.best || 0, da.best || 0) } : { ...da, best: Math.max(db.best || 0, da.best || 0) });
  out.seen = [...new Set([...(local.seen || []), ...(remote.seen || [])])];
  const pk = new Set([...Object.keys(local.practice || {}), ...Object.keys(remote.practice || {})]);
  pk.forEach(id => { out.practice[id] = better(local.practice?.[id], remote.practice?.[id]); });
  // XP: earned (largest copy) minus spent (largest copy), so a heart bought on one phone isn't undone by another
  out.xpSpent = Math.max(local.xpSpent || 0, remote.xpSpent || 0);
  out.xp = Math.max(0, Math.max((local.xp || 0) + (local.xpSpent || 0), (remote.xp || 0) + (remote.xpSpent || 0)) - out.xpSpent);
  // first time the certificate was saved or printed (kept so faculty can see it)
  const cs = [local.certSaved, remote.certSaved].filter(Boolean).sort();
  if (cs.length) out.certSaved = cs[0];
  out.queue = local.queue || [];
  out.updated = Math.max(local.updated || 0, remote.updated || 0);
  return out;
}

/* ---------------- auth ---------------- */
export const auth = {
  get user() { return user; },
  get profile() { return profile; },
  async sendCode(email) {
    const { error } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
    if (error) throw error;
  },
  async verify(email, token) {
    const { data: d, error } = await sb.auth.verifyOtp({ email, token, type: "email" });
    if (error) throw error;
    await adopt(d.user);
  },
  async restore() {
    const { data: d } = await sb.auth.getSession();
    if (d?.session?.user) await adopt(d.session.user);
    return user;
  },
  async setBoard(on) {
    const { error } = await sb.from("cs0_students").update({ show_on_board: !!on }).eq("id", user.id);
    if (error) throw error;
    profile = { ...(profile || {}), show_on_board: !!on }; emit();
  },
  async saveProfile({ name, phone, dob, institution, institution_state, year_of_study, workshop_day, show_on_board = false }) {
    const row = { id: user.id, email: user.email, name, phone, dob, institution, institution_state, year_of_study, workshop_day, show_on_board,
      consent_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    const { error } = await sb.from("cs0_students").upsert(row);
    if (error) throw error;
    profile = { ...(profile || {}), ...row }; emit();
  },
  async signOut() {
    try { await sb.auth.signOut(); } catch (_) {}
    user = null; profile = null; data = blank(); emit();
  },
};

async function adopt(u) {
  user = u;
  data = readLocal(u.id);
  try {
    const { data: p } = await sb.from("cs0_students").select("*").eq("id", u.id).maybeSingle();
    profile = p || null;
  } catch (_) { profile = profile || null; }
  await pull();
  emit();
}

/* ---------------- progress ---------------- */
async function pull() {
  if (!user) return;
  try {
    const { data: row, error } = await sb.from("cs0_progress").select("data").eq("user_id", user.id).maybeSingle();
    if (error) throw error;
    if (row?.data) data = merge(data, row.data);
    writeLocal();
    await push();
  } catch (_) { syncState = navigator.onLine ? "error" : "offline"; }
}

let pushing = null;
async function push() {
  if (!user) return;
  if (pushing) return pushing;
  pushing = (async () => {
    syncState = "saving"; emit();
    try {
      const snapshot = { ...data, queue: [] };
      const { error } = await sb.from("cs0_progress").upsert({ user_id: user.id, data: snapshot, updated_at: new Date().toISOString() });
      if (error) throw error;
      while (data.queue.length) {
        const row = data.queue[0];
        const { error: e2 } = await sb.from("cs0_attempts").insert({ ...row, user_id: user.id });
        if (e2) throw e2;
        data.queue.shift(); writeLocal();
      }
      syncState = "ok";
    } catch (e) {
      syncState = navigator.onLine ? "error" : "offline";
    }
    pushing = null; emit();
  })();
  return pushing;
}
window.addEventListener("online", () => push());
/* card saves are frequent: send them to the cloud a moment later, in one go */
let soonTimer = null;
function soon() { clearTimeout(soonTimer); soonTimer = setTimeout(() => push(), 1500); }

export const store = {
  on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  get sync() { return syncState; },
  get pending() { return data.queue.length; },
  get xp() { return data.xp; },
  /* XP for a lesson or the case is earned on the first full run only; replays are practice */
  bestXp(key) { return (data.bestXp || {})[key] || 0; },
  earned(key) { return key in (data.bestXp || {}); },

  /* starred cards for the personal cheat sheet */
  starred(key) { const v = (data.stars || {})[key]; return !!(v && !v.off); },
  get stars() { return Object.entries(data.stars || {}).filter(([, v]) => v && !v.off).sort((a, b) => a[1].at - b[1].at).map(([k]) => k); },
  toggleStar(key) {
    data.stars = data.stars || {};
    const on = !this.starred(key);
    data.stars[key] = on ? { at: Date.now() } : { off: true, at: Date.now() };
    data.updated = Date.now(); writeLocal(); emit(); soon();
    return on;
  },

  /* daily refresher: one short round a day keeps the streak going */
  get daily() { return data.daily || { last: "", streak: 0, best: 0, rounds: 0 }; },
  finishDaily(today, yesterday, score) {
    const d = this.daily;
    if (d.last === today) return d;
    const streak = d.last === yesterday ? d.streak + 1 : 1;
    data.daily = { last: today, streak, best: Math.max(d.best || 0, streak), rounds: (d.rounds || 0) + 1, lastScore: score };
    data.updated = Date.now(); writeLocal(); emit(); soon();
    return data.daily;
  },

  /* badges the student has already been told about */
  seenBadge(id) { return (data.seen || []).includes(id); },
  markBadges(ids) { if (!ids.length) return; data.seen = [...new Set([...(data.seen || []), ...ids])]; writeLocal(); soon(); },
  award(key, total) {
    data.bestXp = data.bestXp || {};
    if (key in data.bestXp) return { gain: 0, prev: data.bestXp[key] };
    data.bestXp[key] = total;
    return { gain: total, prev: 0 };
  },
  addXp(n) { data.xp += n || 0; data.updated = Date.now(); writeLocal(); emit(); soon(); },
  lesson(id) { return data.lessons[id] || null; },
  get caseBest() { return data.caseBest; },
  get caseRuns() { return data.caseRuns; },

  finishLesson(id, rec, attempt) {
    data.lessons[id] = better(data.lessons[id], rec);
    data.xp += rec.xp || 0;
    data.updated = Date.now();
    data.queue.push({ course: CONFIG.course, kind: "lesson", item_id: id, ...attempt });
    writeLocal(); emit(); return push();
  },
  finishCase(rec, attempt) {
    data.caseBest = better(data.caseBest, rec);
    data.caseRuns = (data.caseRuns || 0) + 1;
    data.xp += rec.xp || 0;
    data.updated = Date.now();
    data.queue.push({ course: CONFIG.course, kind: "case", item_id: "simday", ...attempt });
    writeLocal(); emit(); return push();
  },
  /* extra practice patients: kept apart from the main case and the certificate */
  practiceBest(id) { return (data.practice || {})[id] || null; },
  finishPractice(id, rec, attempt) {
    data.practice = data.practice || {};
    data.practice[id] = better(data.practice[id], rec);
    data.xp += rec.xp || 0;
    data.updated = Date.now();
    data.queue.push({ course: CONFIG.course, kind: "practice", item_id: id, ...attempt });
    writeLocal(); emit(); return push();
  },
  /* card by card: how far a student got in a lesson, and their first answers so far */
  cards(id) { return data.cards?.[id] || null; },
  get caseSteps() { return data.caseSteps || 0; },
  saveCard(id, n, results) {
    const old = data.cards[id] || { n: 0, r: {} };
    data.cards[id] = { n: Math.max(old.n, n), r: { ...old.r, ...results } };
    data.updated = Date.now(); writeLocal(); emit(); soon();
  },
  saveCaseStep(n) {
    if (n <= (data.caseSteps || 0)) return;
    data.caseSteps = n; data.updated = Date.now(); writeLocal(); emit(); soon();
  },
  /* spend XP (a heart bought back in a case); false if there isn't enough */
  spendXp(n) {
    if ((data.xp || 0) < n) return false;
    data.xp -= n; data.xpSpent = (data.xpSpent || 0) + n; data.updated = Date.now();
    writeLocal(); emit(); soon(); return true;
  },
  retry: () => push(),

  /* end of course: feedback survey, then a certificate signed by the server */
  async saveSurvey(answers) {
    const { error } = await sb.from("cs0_surveys").upsert({ user_id: user.id, course: CONFIG.course, answers, created_at: new Date().toISOString() });
    if (error) throw error;
    data.surveyDone = true; writeLocal();
  },
  get surveyDone() { return !!data.surveyDone; },
  /* the before-and-after check: kept with progress, so it follows the learner to any device */
  get pre() { return data.pre || null; },
  get post() { return data.post || null; },
  setCheck(which, rec) { data[which] = { ...rec, at: new Date().toISOString() }; data.updated = Date.now(); writeLocal(); emit(); soon(); },
  /* Part 3: the learner's own teaching plan, saved where course faculty can read it */
  get capstone() { return data.capstone || null; },
  async loadCapstone() {
    const { data: row } = await sb.from("cs0_capstones").select("data").eq("user_id", user.id).maybeSingle();
    if (row?.data && !data.capstone) { data.capstone = { at: new Date().toISOString() }; writeLocal(); emit(); }
    return row?.data || null;
  },
  async saveCapstone(plan) {
    const { error } = await sb.from("cs0_capstones").upsert({ user_id: user.id, course: CONFIG.course, data: plan, updated_at: new Date().toISOString() });
    if (error) throw error;
    data.capstone = { at: new Date().toISOString() }; data.updated = Date.now(); writeLocal(); emit(); soon();
  },
  async certificate() {
    const { data: c, error } = await sb.rpc("cs0_issue_certificate", { p_course: CONFIG.course });
    if (error) throw error;
    data.cert = c; writeLocal(); emit();
    return c;
  },
  get cert() { return data.cert || null; },
  /* the student pressed "Save as PDF or print" on the certificate */
  markCertSaved() {
    if (data.certSaved) return;
    data.certSaved = new Date().toISOString(); data.updated = Date.now(); writeLocal(); push();
  },
};
