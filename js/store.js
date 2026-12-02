// Progress + spaced repetition. Persisted to localStorage, exportable as JSON.
const KEY = 'dk14.v1';

// Leitner boxes -> days until the phrase comes back. Expanding intervals.
export const INTERVALS = [0, 1, 2, 4, 8, 16, 32];

const BLANK = () => ({
  v: 1,
  createdAt: new Date().toISOString(),
  profile: { name: '', country: '', city: '', age: '', job: '', company: '' },
  onboarded: false,
  days: {},      // n -> { stages:{}, completedAt, drill:{right,total}, roleplay:{right,total} }
  srs: {},       // phraseId -> { box, due, seen, right, wrong, lastSeen }
  tests: {},     // 7|14 -> { score, tasks:[{i,score,skill}], at }
  errors: {},    // phraseId or skill -> count, used to build the fix-list
  streak: { count: 0, best: 0, last: null },
  stats: { sessions: 0, answers: 0, correct: 0, spoken: 0 },
  settings: { rate: 0.85, voiceURI: '', showEs: true, autoplay: true }
});

let state = load();
const subs = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return BLANK();
    const parsed = JSON.parse(raw);
    return { ...BLANK(), ...parsed, settings: { ...BLANK().settings, ...(parsed.settings || {}) } };
  } catch { return BLANK(); }
}

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { console.warn('Could not save progress:', e); }
}

export function get() { return state; }
export function subscribe(fn) { subs.add(fn); return () => subs.delete(fn); }
function emit() { persist(); subs.forEach(f => { try { f(state); } catch (e) { console.error(e); } }); }

export function update(fn) { fn(state); emit(); }

// -- dates -----------------------------------------------------------------
export const today = () => new Date().toISOString().slice(0, 10);
function addDays(iso, n) {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// -- streak ----------------------------------------------------------------
export function touchStreak() {
  const t = today();
  const s = state.streak;
  if (s.last === t) return;
  const yesterday = addDays(t, -1);
  s.count = s.last === yesterday ? s.count + 1 : 1;
  s.best = Math.max(s.best || 0, s.count);
  s.last = t;
  state.stats.sessions++;
  emit();
}

// -- SRS -------------------------------------------------------------------
export function srsFor(id) {
  return state.srs[id] || { box: 0, due: today(), seen: 0, right: 0, wrong: 0, lastSeen: null };
}

/** Record a review. right=true promotes the card, false sends it back to box 0. */
export function review(id, right) {
  const c = srsFor(id);
  c.seen++;
  c.lastSeen = new Date().toISOString();
  if (right) { c.right++; c.box = Math.min(c.box + 1, INTERVALS.length - 1); }
  else { c.wrong++; c.box = 0; state.errors[id] = (state.errors[id] || 0) + 1; }
  c.due = addDays(today(), INTERVALS[c.box]);
  state.srs[id] = c;
  state.stats.answers++;
  if (right) state.stats.correct++;
  emit();
}

/** Seed a phrase into the SRS the first time it is taught. */
export function introduce(ids) {
  let touched = false;
  for (const id of ids) {
    if (!state.srs[id]) {
      state.srs[id] = { box: 0, due: addDays(today(), 1), seen: 0, right: 0, wrong: 0, lastSeen: null };
      touched = true;
    }
  }
  if (touched) emit();
}

export function dueCards(allIds) {
  const t = today();
  return allIds.filter(id => state.srs[id] && state.srs[id].due <= t);
}

export function knownIds() { return Object.keys(state.srs); }

/** Weakest cards first — used to build the warm-up and the fix-list. */
export function weakest(limit = 10) {
  return Object.entries(state.srs)
    .map(([id, c]) => ({ id, ...c, rate: c.seen ? c.right / c.seen : 0 }))
    .filter(c => c.seen > 0)
    .sort((a, b) => (a.rate - b.rate) || (b.wrong - a.wrong))
    .slice(0, limit);
}

export function mastered() {
  return Object.values(state.srs).filter(c => c.box >= 4).length;
}

// -- day progress ----------------------------------------------------------
export function dayState(n) {
  return state.days[n] || { stages: {}, completedAt: null, drill: null, roleplay: null };
}

export function setStage(n, stage, value = true) {
  const d = dayState(n);
  d.stages[stage] = value;
  state.days[n] = d;
  touchStreak();
  emit();
}

export function completeDay(n) {
  const d = dayState(n);
  d.completedAt = new Date().toISOString();
  state.days[n] = d;
  touchStreak();
  emit();
}

export function isDayDone(n) { return !!dayState(n).completedAt; }

/** Day 1 is always open; after that you need the previous day finished. */
export function isDayUnlocked(n) {
  if (n <= 1) return true;
  if (isDayDone(n)) return true;
  return isDayDone(n - 1);
}

export function nextDay() {
  for (let n = 1; n <= 14; n++) if (!isDayDone(n)) return n;
  return 14;
}

export function recordScore(n, kind, right, total) {
  const d = dayState(n);
  d[kind] = { right, total, at: new Date().toISOString() };
  state.days[n] = d;
  emit();
}

export function saveTest(n, payload) {
  state.tests[n] = { ...payload, at: new Date().toISOString() };
  emit();
}

export function noteSkillError(skill) {
  if (!skill) return;
  state.errors['skill:' + skill] = (state.errors['skill:' + skill] || 0) + 1;
  emit();
}

export function skillErrors() {
  return Object.entries(state.errors)
    .filter(([k]) => k.startsWith('skill:'))
    .map(([k, v]) => ({ skill: k.slice(6), count: v }))
    .sort((a, b) => b.count - a.count);
}

export function setProfile(p) { state.profile = { ...state.profile, ...p }; state.onboarded = true; emit(); }
export function setSetting(k, v) { state.settings[k] = v; emit(); }
export function bumpSpoken() { state.stats.spoken++; emit(); }

// -- backup ----------------------------------------------------------------
export function exportJSON() { return JSON.stringify(state, null, 2); }

export function importJSON(text) {
  const parsed = JSON.parse(text);
  if (!parsed || typeof parsed !== 'object' || !('srs' in parsed)) {
    throw new Error('That file does not look like a Deutsch 14 backup.');
  }
  state = { ...BLANK(), ...parsed, settings: { ...BLANK().settings, ...(parsed.settings || {}) } };
  emit();
}

export function reset() { state = BLANK(); emit(); }
