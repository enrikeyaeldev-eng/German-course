import { DAYS_1_4 } from './days-1-4.js';
import { DAYS_5_7 } from './days-5-7.js';
import { DAYS_8_11 } from './days-8-11.js';
import { DAYS_12_14 } from './days-12-14.js';
import { SOUNDS } from './sounds.js';

export { SOUNDS };
export const DAYS = [...DAYS_1_4, ...DAYS_5_7, ...DAYS_8_11, ...DAYS_12_14];

export const OVERVIEW = [
  { n: 1,  t: 'Greetings & first contact', s: 'Hallo, how are you, my name is, goodbye' },
  { n: 2,  t: 'You in five sentences',     s: 'Where you are from, live, languages, age' },
  { n: 3,  t: 'Work & tech',               s: 'Your job, your company, computers' },
  { n: 4,  t: 'Café & restaurant',         s: 'Ordering, prices, paying, numbers' },
  { n: 5,  t: 'Repair & misunderstanding', s: 'Slower, repeat, what does X mean', flag: 'safety net' },
  { n: 6,  t: 'Small talk & hobbies',      s: 'Likes, weekends, reacting' },
  { n: 7,  t: 'TEST 1',                    s: '10-min conversation, graded + fix-list', flag: 'test' },
  { n: 8,  t: 'Directions',                s: 'Where is, how do I get to, left/right' },
  { n: 9,  t: 'Transport & travel',        s: 'Tickets, platforms, times, delays' },
  { n: 10, t: 'Shopping',                  s: 'Sizes, too expensive, I will take it' },
  { n: 11, t: 'Family & friends',          s: 'Partner, siblings, inviting someone' },
  { n: 12, t: 'Past & future, cheaply',    s: 'Two patterns, six memorised chunks' },
  { n: 13, t: 'Phone, plans & problems',   s: 'Arranging, running late, apologising' },
  { n: 14, t: 'TEST 2 — final',            s: '15-min conversation + 30-day plan', flag: 'test' }
];

export const RESOURCES = [
  { name: 'Easy German', kind: 'YouTube + podcast', url: 'https://www.youtube.com/@EasyGerman',
    why: 'Street interviews with real people at real speed, with German subtitles. The most-recommended beginner channel in every roundup I checked. Your main immersion source.', free: 'Free; paid tier only for interactive transcripts.' },
  { name: 'Slow German mit Annik Rubens', kind: 'Podcast', url: 'https://slowgerman.com/',
    why: 'Deliberately slow, very clean pronunciation. Best shadowing source for week 1 when full speed is still a wall.', free: 'Free.' },
  { name: 'DW Learn German — Nicos Weg', kind: 'Free A1 video course', url: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
    why: 'Germany\'s public broadcaster. A genuinely structured free A1 course with video, exercises and transcripts. Use it if you want extra reps beyond this course.', free: 'Completely free, no signup needed.' },
  { name: 'Coffee Break German', kind: 'Podcast', url: 'https://coffeebreaklanguages.com/coffeebreakgerman/',
    why: '15-20 minute beginner episodes. Good for passive listening on a commute rather than active study.', free: 'Free episodes; paid bonus material.' },
  { name: 'Forvo', kind: 'Pronunciation dictionary', url: 'https://forvo.com/languages/de/',
    why: 'Any single word, pronounced by real native speakers. Use it the second a sound confuses you. The shadowing links in each day point here.', free: 'Free.' }
];

// -- profile token substitution --------------------------------------------
const FALLBACK = {
  name: 'Yael', country: 'Mexiko', city: 'Berlin', age: '30',
  job: 'Softwareentwickler', company: 'meiner Firma', partner: 'meine Freundin'
};

export function fill(str, profile) {
  if (!str) return str;
  return String(str).replace(/\{\{(\w+)\}\}/g, (_, k) => {
    const v = profile && profile[k];
    return (v && String(v).trim()) || FALLBACK[k] || k;
  });
}

export function getDay(n) { return DAYS.find(d => d.n === Number(n)); }

/** Every chunk in the course, with its day number attached. */
export function allChunks() {
  const out = [];
  for (const d of DAYS) for (const c of d.chunks) out.push({ ...c, day: d.n });
  return out;
}

export function chunkById(id) { return allChunks().find(c => c.id === id); }

export const PROFILE_FIELDS = [
  { k: 'name',    label: 'Your name',          ph: 'Yael',               hint: 'Used in every introduction phrase.' },
  { k: 'country', label: 'Country you are from', ph: 'Mexiko',           hint: 'In German: Mexiko, Spanien, Argentinien, Kolumbien, Peru, Chile, Venezuela…' },
  { k: 'city',    label: 'City you live in',   ph: 'Berlin',             hint: 'Wherever you live now.' },
  { k: 'age',     label: 'Your age',           ph: '30',                 hint: 'Just the number.' },
  { k: 'job',     label: 'Your job (in German)', ph: 'Softwareentwickler', hint: 'Softwareentwickler, Programmierer, Designer, Ingenieur, Student…' },
  { k: 'company', label: 'Where you work',     ph: 'Siemens',            hint: 'Company name, or leave blank.' }
];
