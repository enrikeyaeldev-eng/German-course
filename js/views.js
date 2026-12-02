import * as S from './store.js';
import { DAYS, SOUNDS, OVERVIEW, RESOURCES, getDay, fill, allChunks, chunkById, PROFILE_FIELDS } from './course.js';
import { grade, gradeKeywords, wordDiff } from './match.js';
import * as U from './ui.js';
const { esc, I, audioBtns, phraseCard, answerBox, feedback, diffHTML } = U;

export const STAGES = [
  { k: 'warmup',   n: 'Warm-up',  m: 3 },
  { k: 'chunks',   n: 'Phrases',  m: 7 },
  { k: 'shadow',   n: 'Shadow',   m: 5 },
  { k: 'drill',    n: 'Drill',    m: 5 },
  { k: 'roleplay', n: 'Role-play', m: 6 }
];
// Test days have no new phrases, so `chunks` is dropped and the TEST sits in the
// middle: warm up, quick drill, take the test, then the open conversation, then record.
export const stagesFor = d => d.isTest
  ? [STAGES[0], STAGES[3], { k: 'test', n: 'TEST', m: d.test.minutes }, STAGES[4], STAGES[2]]
  : STAGES;

// live session state for the interactive stages
export let sess = null;
export function startSession(day, stage) {
  const list = stagesFor(day);
  sess = { n: day.n, stage: stage || list[0].k, i: 0, right: 0, done: 0, answered: null, cards: null, log: [] };
}
export function setStage(k) { if (sess) { sess.stage = k; sess.i = 0; sess.answered = null; sess.right = 0; sess.done = 0; sess.log = []; } }

const P = () => S.get().profile;
const F = s => fill(s, P());

// =========================================================== ONBOARDING
export function onboarding() {
  const p = P();
  return `<div class="wrap">
    <h1>Let's make this yours</h1>
    <p class="sub">Every phrase, drill and role-play in the course gets built around these answers — so you practise saying true things about yourself, not about a textbook family in Hamburg.</p>
    <div class="card">
      ${PROFILE_FIELDS.map(f => `<div class="field">
        <label for="p-${f.k}">${esc(f.label)}</label>
        <input id="p-${f.k}" value="${esc(p[f.k] || '')}" placeholder="${esc(f.ph)}" ${f.k === 'age' ? 'inputmode="numeric"' : ''}>
        <div class="hint">${esc(f.hint)}</div>
      </div>`).join('')}
      <button class="btn primary wide" data-save-profile>Build my 14-day course</button>
    </div>
    <p class="small dim center" style="margin-top:14px">You can change any of this later under <b>You</b>. Progress is saved in this browser.</p>
  </div>`;
}

// =========================================================== DASHBOARD
export function dashboard() {
  const s = S.get();
  const doneCount = Object.values(s.days).filter(d => d.completedAt).length;
  const next = S.nextDay();
  const pct = Math.round((doneCount / 14) * 100);
  const known = S.knownIds().length;
  const due = S.dueCards(S.knownIds()).length;
  const acc = s.stats.answers ? Math.round((s.stats.correct / s.stats.answers) * 100) : 0;

  return `<div class="wrap">
    ${U.noVoiceWarning()}
    <div class="hero">
      <div class="row" style="gap:15px;flex-wrap:nowrap">
        <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
        <div style="flex:1;min-width:0">
          <div class="small muted">${doneCount === 0 ? 'Ready to start' : doneCount === 14 ? 'Course complete' : `Day ${doneCount} of 14 done`}</div>
          <div style="font-size:19px;font-weight:700;letter-spacing:-.02em;margin:1px 0 9px">
            ${doneCount === 14 ? 'Alles geschafft! 🎉' : `Day ${next}: ${esc(getDay(next).title)}`}</div>
          <a class="btn primary" href="#/day/${next}">${doneCount === 0 ? 'Start Day 1' : S.isDayDone(next) ? 'Review' : 'Continue'} →</a>
        </div>
      </div>
    </div>

    <div class="stats">
      <div class="stat"><b>${known}</b><span>Phrases seen</span></div>
      <div class="stat"><b style="color:var(--green)">${S.mastered()}</b><span>Mastered</span></div>
      <div class="stat"><b style="color:${acc >= 70 ? 'var(--green)' : 'var(--gold)'}">${s.stats.answers ? acc + '%' : '—'}</b><span>Accuracy</span></div>
    </div>

    ${due ? `<a class="card" style="display:block;text-decoration:none;border-color:rgba(245,192,69,.35);background:rgba(245,192,69,.07)" href="#/review">
      <div class="row"><div style="flex:1">
        <b style="color:var(--gold)">${due} phrase${due > 1 ? 's' : ''} due for review</b>
        <div class="small muted">Spaced repetition — 2 minutes now beats 20 minutes next week.</div>
      </div><span style="color:var(--gold)">→</span></div></a>` : ''}

    <h2>The 14 days</h2>
    <div class="daygrid">
      ${OVERVIEW.map(o => {
        const done = S.isDayDone(o.n), open = S.isDayUnlocked(o.n), cur = o.n === next && !done;
        const cls = done ? 'done' : !open ? 'locked' : cur ? 'current' : '';
        return `<button class="daycard ${cls}" ${open ? `data-nav="#/day/${o.n}"` : 'disabled'}>
          <div class="n">DAY ${String(o.n).padStart(2, '0')} ${done ? `<span style="color:var(--green)">${I.check}</span>` : !open ? I.lock : ''}</div>
          <div class="t">${esc(o.t)}</div>
          <div class="s">${esc(o.s)}</div>
          ${o.flag === 'test' ? '<span class="pill gold" style="align-self:flex-start">test</span>' : ''}
          ${o.flag === 'safety net' ? '<span class="pill blue" style="align-self:flex-start">safety net</span>' : ''}
        </button>`;
      }).join('')}
    </div>

    <h2>Why this course is shaped like this</h2>
    <div class="card small" style="line-height:1.65">
      <p style="margin-top:0"><b>High-frequency first.</b> In spoken-German subtitle corpora the top 100 words cover about 61% of everyday speech, and conversational words like <i>du, ja, danke, bitte</i> are 9–74× rarer in news German. So we drill function words, verbs and set phrases — not noun lists.</p>
      <p><b>Chunks, not words.</b> You get sentence frames (<i>Ich möchte ___</i>) to swap pieces into. Retrieving one chunk costs one slot of working memory; assembling six words costs six.</p>
      <p><b>Spaced repetition.</b> The spacing effect (Ebbinghaus, 1885) is one of the most replicated findings in cognitive psychology. Every phrase you meet enters a review schedule with expanding intervals.</p>
      <p><b>Repair phrases on Day 5, not week 6.</b> What ends real beginner conversations is not bad grammar — it is freezing when you miss a word. Day 5 is your safety net and every later day recycles it.</p>
      <p style="margin-bottom:0"><b>Skipped on purpose:</b> case tables, adjective endings, der/die/das drilling. Wrong article + right sentence = understood. That is the trade this course makes.</p>
    </div>
    <p class="center" style="margin:16px 0"><a class="btn" href="#/plan">Full plan &amp; free resources</a></p>
  </div>`;
}

// =========================================================== DAY
export function dayView(n) {
  const d = getDay(n);
  if (!d) return `<div class="wrap"><div class="empty">Day not found. <a href="#/">Back</a></div></div>`;
  if (!S.isDayUnlocked(n)) return `<div class="wrap"><div class="empty">
    ${I.lock}<p>Finish Day ${n - 1} first — the warm-up in each day depends on it.</p>
    <a class="btn" href="#/day/${n - 1}">Go to Day ${n - 1}</a></div></div>`;

  if (!sess || sess.n !== n) startSession(d);
  const list = stagesFor(d);
  const idx = Math.max(0, list.findIndex(x => x.k === sess.stage));
  const ds = S.dayState(n);
  const totalMin = list.reduce((a, b) => a + b.m, 0);

  const body = {
    warmup: () => warmupStage(d),
    chunks: () => chunksStage(d),
    shadow: () => shadowStage(d),
    drill: () => drillStage(d),
    roleplay: () => roleplayStage(d),
    test: () => testStage(d),
    summary: () => summaryStage(d)
  }[sess.stage] || (() => chunksStage(d));

  return `<div class="wrap">
    <div class="row" style="margin-top:14px">
      <button class="icon-btn" data-nav="#/">${I.back}</button>
      <div style="flex:1;min-width:0">
        <div class="small muted">DAY ${n} OF 14 · about ${totalMin} min${d.isTest ? ' · TEST DAY' : ''}</div>
        <div style="font-weight:700;font-size:17px;letter-spacing:-.02em">${esc(d.title)}</div>
      </div>
      ${ds.completedAt ? '<span class="pill green">done</span>' : ''}
    </div>
    <div class="steps">
      ${list.map((st, i) => `<button class="step ${st.k === sess.stage ? 'active' : ''} ${i < idx ? 'done' : ''}" data-stage="${st.k}">
        ${i < idx ? I.check : ''} ${esc(st.n)}</button>`).join('')}
      <button class="step ${sess.stage === 'summary' ? 'active' : ''}" data-stage="summary">${I.star} Finish</button>
    </div>
    <div class="bar"><i style="width:${Math.round(((idx + (sess.stage === 'summary' ? 1 : 0)) / list.length) * 100)}%"></i></div>
    ${body()}
  </div>`;
}

function stageNav(d, cur) {
  const list = stagesFor(d);
  const i = list.findIndex(x => x.k === cur);
  const nxt = i >= 0 && i < list.length - 1 ? list[i + 1].k : 'summary';
  return `<div class="row" style="margin:20px 0 8px">
    ${i > 0 ? `<button class="btn" data-stage="${list[i - 1].k}">← Back</button>` : ''}
    <div class="spacer" style="flex:1"></div>
    <button class="btn primary" data-stage="${nxt}">${nxt === 'summary' ? 'Finish day' : 'Next: ' + list[i + 1].n} →</button>
  </div>`;
}

// ---- warm-up -------------------------------------------------------------
function warmupCards(d) {
  if (sess.cards) return sess.cards;
  const earlier = allChunks().filter(c => c.day < d.n).map(c => c.id);
  const t = S.today();
  const due = earlier.filter(id => { const c = S.get().srs[id]; return c && c.due <= t; });
  const weak = S.weakest(20).map(w => w.id).filter(id => earlier.includes(id) && !due.includes(id));
  // Prefer due cards, then weak ones, then anything from day -1 / -3 / -7.
  const spaced = [d.n - 1, d.n - 3, d.n - 7]
    .filter(x => x >= 1)
    .flatMap(x => allChunks().filter(c => c.day === x).slice(0, 3).map(c => c.id));
  const seen = new Set();
  const pick = [...due, ...weak, ...spaced].filter(id => id && !seen.has(id) && (seen.add(id), true)).slice(0, 6);
  sess.cards = pick.map(id => chunkById(id)).filter(Boolean);
  return sess.cards;
}

function warmupStage(d) {
  if (d.n === 1) return `<div class="card"><h3 style="margin-top:0">Nothing to review yet</h3>
    <p class="small muted">This is day one, so there is no earlier material. From tomorrow this slot pulls back phrases from the previous day, three days ago and a week ago — expanding intervals, which is what makes them stick.</p>
    <p class="small"><b>Instead, 60 seconds on the four sounds of today:</b></p>
    ${(d.sounds || []).map(k => SOUNDS[k] ? `<div class="ex" data-say="${esc(SOUNDS[k].ex[0])}" style="margin:3px 4px 0 0">${I.play} ${esc(SOUNDS[k].sym)} → ${esc(SOUNDS[k].ex[0])}</div>` : '').join('')}
    </div>${stageNav(d, 'warmup')}`;

  const cards = warmupCards(d);
  if (!cards.length) return `<div class="card"><p class="muted">No review items yet — come back after a couple more days.</p></div>${stageNav(d, 'warmup')}`;

  if (sess.i >= cards.length) {
    return `<div class="card center">
      <div class="grade" style="color:var(--green)">${sess.right}/${cards.length}</div>
      <p class="muted small">Warm-up done. Everything you missed is back in the review deck at level 0.</p>
    </div>${stageNav(d, 'warmup')}`;
  }
  const c = cards[sess.i];
  const revealed = sess.answered === 'revealed';
  return `<div class="prompt">
      <div class="q">Recall ${sess.i + 1} of ${cards.length} · from Day ${c.day}</div>
      <div class="target"><span class="es-txt">${esc(F(c.es))}</span></div>
    </div>
    ${revealed ? `<div class="phrase"><div class="phrase-head"><div>
        <div class="de">${esc(F(c.de))}</div></div>${audioBtns(F(c.de))}</div>
        ${c.tip ? `<div class="tip"><b>Say it:</b> ${esc(F(c.tip))}</div>` : ''}</div>
      <div class="row" style="margin-top:11px">
        <button class="btn" style="flex:1;color:var(--red)" data-wu="0" data-pid="${esc(c.id)}">Missed it</button>
        <button class="btn primary" style="flex:1" data-wu="1" data-pid="${esc(c.id)}">Got it ${I.check}</button>
      </div>`
    : `<p class="small muted">Say the German out loud — then reveal.</p>
       <button class="btn primary wide" data-wu-reveal>Reveal</button>`}
    ${stageNav(d, 'warmup')}`;
}

// ---- chunks --------------------------------------------------------------
function chunksStage(d) {
  const p = P();
  return `
    ${d.why ? `<div class="card" style="border-color:rgba(245,192,69,.3);background:rgba(245,192,69,.06)">
      <b style="color:var(--gold)">Why today matters</b><p class="small" style="margin:5px 0 0">${esc(d.why)}</p></div>` : ''}
    <div class="card" style="margin-top:${d.why ? 10 : 0}px"><b>Today's goal</b>
      <p class="small muted" style="margin:4px 0 0">${esc(d.goal)}</p></div>
    ${(d.grammar || []).length ? `<h3>Grammar — only what you need</h3>
      ${d.grammar.map(g => `<div class="grammar"><div class="gt">${esc(g.t)}</div><div class="gd">${esc(g.d)}</div></div>`).join('')}` : ''}
    ${(d.sounds || []).length ? `<h3>Sounds today (vs. Spanish)</h3>
      ${d.sounds.map(k => SOUNDS[k] ? soundCard(SOUNDS[k], true) : '').join('')}` : ''}
    ${d.chunks.length ? `<h3>${d.chunks.length} new phrases — tap to hear</h3>
      ${d.chunks.map(c => phraseCard(c, p, fill)).join('')}` : ''}
    ${stageNav(d, 'chunks')}`;
}

function soundCard(s, compact) {
  return `<div class="sound">
    <div class="sy">${esc(s.sym)}</div>
    <div class="nm">${esc(s.name)}</div>
    <div class="es-note">${esc(s.es)}</div>
    <div class="howto">${esc(s.how)}</div>
    <div class="exs">${s.ex.map(e => `<button class="ex" data-say="${esc(e)}">${I.play} ${esc(e)}</button>`).join('')}</div>
  </div>`;
}

// ---- shadowing -----------------------------------------------------------
function shadowStage(d) {
  return `<div class="card"><b>Shadowing — 5 minutes, out loud</b>
      <p class="small muted" style="margin:5px 0 0">Shadowing means speaking <i>along with</i> the native audio, not after it — copying rhythm, stress and melody rather than words.
      Practitioners rate it highly for accent; I found no controlled studies, so treat it as a pronunciation tool rather than the engine of the course. Five minutes is enough.</p></div>
    ${d.shadow.map(s => `<div class="shadow-item">
      <div style="font-weight:650">${esc(s.label)}</div>
      <p class="small muted" style="margin:5px 0 9px">${esc(s.what)}</p>
      <a class="btn sm" href="${esc(s.url)}" target="_blank" rel="noopener">Open ↗</a>
    </div>`).join('')}
    <div class="card"><b>Then: 3× out loud</b>
      <p class="small muted" style="margin:5px 0 0">Pick the three phrases from today you found hardest and say each three times at full speed. Speed over perfection — that is the bet this course makes.</p></div>
    ${stageNav(d, 'shadow')}`;
}

// ---- drill ---------------------------------------------------------------
function drillStage(d) {
  const items = d.drill;
  if (sess.i >= items.length) {
    const pc = Math.round((sess.right / items.length) * 100);
    return `<div class="card center">
      <div class="grade" style="color:${pc >= 70 ? 'var(--green)' : 'var(--gold)'}">${sess.right}/${items.length}</div>
      <p class="muted small">${pc >= 85 ? 'Excellent. Move on.' : pc >= 60 ? 'Good enough to move on — the misses are back in your review deck.' : 'Worth running this drill again before the role-play.'}</p>
      <button class="btn sm" data-stage="drill" data-restart="1">Run it again</button>
    </div>${stageNav(d, 'drill')}`;
  }
  const it = items[sess.i];
  const isReview = /^\[REPASO/.test(it.es);
  return `<div class="prompt">
      <div class="q">Drill ${sess.i + 1} of ${items.length} ${isReview ? '· <span style="color:var(--blue)">spaced review</span>' : ''}</div>
      <div class="target"><span class="es-txt">${esc(F(it.es).replace(/^\[REPASO[^\]]*\]\s*/, ''))}</span></div>
    </div>
    <p class="small muted">Say it in German out loud, then type or dictate it.</p>
    ${answerBox('drill-a')}
    <div id="drill-fb"></div>
    ${stageNav(d, 'drill')}`;
}

// ---- roleplay ------------------------------------------------------------
function roleplayStage(d) {
  const rp = d.roleplay;
  const turns = rp.turns;
  const upto = sess.i;

  const chat = [];
  for (let k = 0; k <= Math.min(upto, turns.length - 1); k++) {
    const t = turns[k];
    if (t.who === 'de') {
      chat.push(`<div class="msg them"><div class="who">Partner</div>
        <div class="de-line">${esc(F(t.de))}</div>
        ${S.get().settings.showEs ? `<div class="es-line">${esc(F(t.es))}</div>` : ''}
        ${t.note ? `<div class="note">${esc(t.note)}</div>` : ''}
        <div style="margin-top:9px">${audioBtns(F(t.de))}</div></div>`);
    } else if (k < upto) {
      const logged = sess.log.find(l => l.k === k);
      chat.push(`<div class="msg me"><div class="who">You ${logged ? `· ${logged.score}%` : ''}</div>
        <div class="de-line">${esc(logged ? logged.answer : F(t.model))}</div>
        ${logged && logged.verdict !== 'perfect' ? `<div class="es-line">Model: ${esc(F(t.model))}</div>` : ''}</div>`);
    }
  }

  if (upto >= turns.length) return rolePlayDone(d);
  const cur = turns[upto];
  if (cur.who === 'de') {
    return `<div class="scene"><div class="ttl">${esc(rp.title)}</div>
        <p class="small muted" style="margin:0">${esc(F(rp.setting))}</p></div>
      <div class="chat">${chat.join('')}</div>
      <button class="btn primary wide" data-rp-next>Continue →</button>
      ${stageNav(d, 'roleplay')}`;
  }
  return `<div class="scene"><div class="ttl">${esc(rp.title)}</div>
      <p class="small muted" style="margin:0">${esc(F(rp.setting))}</p></div>
    <div class="chat">${chat.join('')}</div>
    <div class="task"><div class="lbl">Your turn — full sentence</div>${esc(F(cur.task))}</div>
    ${answerBox('rp-a', { placeholder: 'Answer in German…' })}
    <div id="rp-fb"></div>
    ${stageNav(d, 'roleplay')}`;
}

function rolePlayDone(d) {
  const log = sess.log;
  const total = log.length || 1;
  const right = log.filter(l => l.verdict === 'perfect').length;
  const pc = Math.round((right / total) * 100);
  const bad = log.filter(l => l.verdict !== 'perfect');
  return `<div class="card center">
      <div class="grade" style="color:${pc >= 70 ? 'var(--green)' : 'var(--gold)'}">${right}/${total}</div>
      <p class="muted small">turns on the first try</p></div>
    ${bad.length ? `<h3>Corrections — gently</h3>
      ${bad.map(l => `<div class="card">
        <div class="small muted">You said</div>
        <div style="font-size:15px">${esc(l.answer || '(nothing)')}</div>
        <div class="small muted" style="margin-top:8px">Better</div>
        <div class="row" style="gap:8px"><div style="flex:1;font-size:16px;font-weight:600">${esc(l.model)}</div>${audioBtns(l.model)}</div>
        ${l.diff ? `<div style="margin-top:8px" class="small">${diffHTML(l.diff)}</div>` : ''}
      </div>`).join('')}`
    : `<div class="card" style="border-color:rgba(74,222,128,.3)"><b style="color:var(--green)">Nothing to correct.</b>
        <p class="small muted" style="margin:5px 0 0">Every turn landed on the first attempt. Run it once more out loud at speed.</p></div>`}
    <button class="btn wide" data-stage="roleplay" data-restart="1" style="margin-top:11px">Replay the scene</button>
    ${stageNav(d, 'roleplay')}`;
}

// ---- test (day 7 / 14) ---------------------------------------------------
function testStage(d) {
  const t = d.test;
  const tasks = t.tasks;
  if (sess.i >= tasks.length) return testResults(d);
  const it = tasks[sess.i];
  return `<div class="card" style="border-color:rgba(245,192,69,.35);background:rgba(245,192,69,.06)">
      <div class="row"><span class="pill gold">${esc(t.label)}</span><span class="pill">${t.minutes} min</span></div>
      <p class="small" style="margin:8px 0 0">${esc(t.intro)}</p></div>
    ${(d.grammar || []).map(g => `<div class="grammar" style="margin-top:10px"><div class="gt">${esc(g.t)}</div><div class="gd">${esc(g.d)}</div></div>`).join('')}
    <div class="prompt" style="margin-top:11px">
      <div class="q">Task ${sess.i + 1} of ${tasks.length}</div>
      <div class="target">${esc(F(it.prompt))}</div>
    </div>
    <p class="small muted">Speak it out loud <b>first</b>. No model answer until you commit.</p>
    ${answerBox('test-a', { placeholder: 'Your German…' })}
    <div id="test-fb"></div>
    ${stageNav(d, 'test')}`;
}

function testResults(d) {
  const t = d.test;
  const log = sess.log;
  const total = log.reduce((a, l) => a + l.score, 0) / (log.length || 1);
  const score = Math.round(total);
  const letter = score >= 90 ? 'A' : score >= 78 ? 'B' : score >= 65 ? 'C' : score >= 50 ? 'D' : 'E';
  const col = score >= 78 ? 'var(--green)' : score >= 60 ? 'var(--gold)' : 'var(--red)';
  const weak = log.filter(l => l.score < 100).sort((a, b) => a.score - b.score);

  S.saveTest(d.n, { score, letter, tasks: log.map(l => ({ i: l.k, score: l.score, skill: l.skill })) });
  weak.filter(w => w.score < 60).forEach(w => S.noteSkillError(w.skill));

  const verdict = score >= 90
    ? 'You are ahead of schedule. Your bottleneck now is listening speed, not production — spend your extra minutes on Easy German at 1.25×.'
    : score >= 78
    ? 'Solidly on track. You can hold the conversation this course promised. Tighten the weak items below and keep going.'
    : score >= 65
    ? 'Functional but patchy. You will be understood; you will also stall. Do the fix-list below before the next day — it is 10 minutes well spent.'
    : score >= 50
    ? 'The core is there but not yet automatic. Re-run the drills for the days listed below rather than pushing forward — moving on now just builds on sand.'
    : 'Too thin to move on. Redo the listed days from the start. This is not a setback: it is the course working, by telling you now instead of on Day 14.';

  return `<div class="card center" style="border-color:${col}">
      <div class="small muted">${esc(t.label)}</div>
      <div class="grade" style="color:${col}">${score}<span style="font-size:22px">%</span></div>
      <div style="font-size:15px;font-weight:700;color:${col}">Grade ${letter}</div>
    </div>
    <div class="card"><b>Verdict</b><p class="small" style="margin:5px 0 0">${esc(verdict)}</p></div>

    <h3>Per task</h3>
    <table class="score"><tr><th>Skill</th><th style="text-align:right">Score</th></tr>
      ${log.map(l => `<tr><td>${esc(l.skill)}<div class="small dim">${esc(F(t.tasks[l.k].prompt)).slice(0, 62)}…</div></td>
        <td class="num" style="color:${l.score >= 80 ? 'var(--green)' : l.score >= 50 ? 'var(--gold)' : 'var(--red)'}">${l.score}%</td></tr>`).join('')}
    </table>

    ${weak.length ? `<h3>Your fix-list — in priority order</h3>
      ${weak.slice(0, 6).map(w => `<div class="card">
        <div class="row"><span class="pill ${w.score < 50 ? 'red' : 'gold'}">${w.score}%</span><b style="font-size:14px">${esc(w.skill)}</b></div>
        <div class="small muted" style="margin-top:6px">Task: ${esc(F(t.tasks[w.k].prompt))}</div>
        <div class="small" style="margin-top:6px">You said: <i>${esc(w.answer || '(nothing)')}</i></div>
        <div class="row" style="margin-top:7px;gap:8px"><div style="flex:1;font-weight:600">${esc(F(t.tasks[w.k].model))}</div>${audioBtns(F(t.tasks[w.k].model))}</div>
        ${w.missing && w.missing.length ? `<div class="small" style="margin-top:7px;color:var(--red)">Missing: ${w.missing.map(g => esc(g[0])).join(', ')}</div>` : ''}
      </div>`).join('')}`
    : `<div class="card" style="border-color:rgba(74,222,128,.3)"><b style="color:var(--green)">Full marks across the board.</b></div>`}

    ${d.n === 14 ? thirtyDayPlan() : ''}
    <button class="btn wide" data-stage="test" data-restart="1" style="margin-top:11px">Retake the test</button>
    ${stageNav(d, 'test')}`;
}

function thirtyDayPlan() {
  const errs = S.skillErrors().slice(0, 4);
  return `<h2>${I.star} Your next 30 days</h2>
    <div class="card small" style="line-height:1.65">
      <p style="margin-top:0"><b>Week 1-2 — automate what you have.</b> 15 min/day in the Review tab until every phrase sits at level 4+. Do not add new material yet; make the existing 230 phrases instant.</p>
      <p><b>Week 3 — add listening volume.</b> 20 min/day of Easy German with German subtitles, then the same episode without. This is the single biggest gap at your level: your mouth is now ahead of your ears.</p>
      <p><b>Week 4 — find a human.</b> Everything above has a ceiling without a real person. A weekly language exchange or an hour of cheap tutoring will do more than another month of apps.</p>
      <p><b>Then, and only then, grammar.</b> Now cases (der/die/das, akkusativ/dativ) are worth your time, because you have sentences to attach them to. Doing it in the other order is why most beginners quit.</p>
      ${errs.length ? `<p style="margin-bottom:0"><b>Your specific weak spots, from your own test data:</b> ${errs.map(e => esc(e.skill)).join(' · ')}</p>` : ''}
    </div>`;
}

// ---- summary -------------------------------------------------------------
function summaryStage(d) {
  const ds = S.dayState(d.n);
  const done = !!ds.completedAt;
  const nextN = Math.min(14, d.n + 1);
  return `<div class="card center">
      <div style="font-size:40px;line-height:1">${done ? '✅' : '🎯'}</div>
      <h2 style="justify-content:center;margin:9px 0 3px">Day ${d.n} ${done ? 'complete' : 'ready to close'}</h2>
      <p class="small muted" style="margin:0">${esc(d.goal)}</p>
    </div>
    ${ds.drill ? `<div class="card"><div class="row"><div style="flex:1"><b>Drill</b></div>
      <span class="pill ${ds.drill.right / ds.drill.total >= .7 ? 'green' : 'gold'}">${ds.drill.right}/${ds.drill.total}</span></div></div>` : ''}
    ${ds.roleplay ? `<div class="card"><div class="row"><div style="flex:1"><b>Role-play</b></div>
      <span class="pill ${ds.roleplay.right / ds.roleplay.total >= .7 ? 'green' : 'gold'}">${ds.roleplay.right}/${ds.roleplay.total}</span></div></div>` : ''}
    ${S.get().tests[d.n] ? `<div class="card"><div class="row"><div style="flex:1"><b>Test score</b></div>
      <span class="pill gold">${S.get().tests[d.n].score}% · ${S.get().tests[d.n].letter}</span></div></div>` : ''}
    <div class="card"><b>Before you close the laptop</b>
      <p class="small muted" style="margin:5px 0 0">Say today's three hardest phrases out loud one more time. Thirty seconds now is worth five minutes tomorrow.</p></div>
    ${!done ? `<button class="btn primary wide" data-complete="${d.n}" style="margin-top:12px">Mark Day ${d.n} complete</button>` : `
      <div class="row" style="margin-top:12px">
        <button class="btn" style="flex:1" data-nav="#/">All days</button>
        ${d.n < 14 ? `<button class="btn primary" style="flex:1" data-nav="#/day/${nextN}">Day ${nextN} →</button>` : `<button class="btn primary" style="flex:1" data-nav="#/review">Keep reviewing</button>`}
      </div>`}`;
}

// =========================================================== REVIEW
export function reviewView() {
  const ids = S.knownIds();
  const due = S.dueCards(ids);
  if (!sess || sess.n !== 'review') { sess = { n: 'review', stage: 'review', i: 0, right: 0, answered: null, cards: due.map(id => chunkById(id)).filter(Boolean), log: [] }; }
  const cards = sess.cards || [];

  if (!ids.length) return `<div class="wrap"><h1>Review</h1>
    <div class="empty">No phrases yet. Start Day 1 and they will appear here on a spaced schedule.
    <div style="margin-top:14px"><a class="btn primary" href="#/day/1">Start Day 1</a></div></div></div>`;

  if (!cards.length) return `<div class="wrap"><h1>Review</h1>
    <div class="card center"><div style="font-size:34px">☕</div>
      <b>Nothing due right now</b>
      <p class="small muted">That is the spacing effect working — cards come back exactly when you are about to forget them.
      ${ids.length} phrases are scheduled; ${S.mastered()} are at level 4+.</p>
      <button class="btn sm" data-cram="1">Practise anyway (${Math.min(10, ids.length)} random)</button>
    </div></div>`;

  if (sess.i >= cards.length) return `<div class="wrap"><h1>Review</h1>
    <div class="card center"><div class="grade" style="color:var(--green)">${sess.right}/${cards.length}</div>
      <p class="muted small">Deck cleared. Misses are back at level 0 and return tomorrow.</p>
      <a class="btn primary" href="#/">Back to days</a></div></div>`;

  const c = cards[sess.i];
  const revealed = sess.answered === 'revealed';
  return `<div class="wrap">
    <div class="row" style="margin-top:14px"><div style="flex:1">
      <div class="small muted">SPACED REVIEW · ${sess.i + 1} of ${cards.length}</div>
      <div style="font-weight:700;font-size:17px">From Day ${c.day}</div></div>
      <span class="pill">L${S.srsFor(c.id).box}</span></div>
    <div class="bar" style="margin:12px 0 16px"><i style="width:${Math.round((sess.i / cards.length) * 100)}%"></i></div>
    <div class="prompt"><div class="q">Say it in German</div>
      <div class="target"><span class="es-txt">${esc(F(c.es))}</span></div></div>
    ${revealed ? `<div class="phrase"><div class="phrase-head"><div><div class="de">${esc(F(c.de))}</div></div>${audioBtns(F(c.de))}</div>
        ${c.tip ? `<div class="tip"><b>Say it:</b> ${esc(F(c.tip))}</div>` : ''}</div>
      <div class="row" style="margin-top:11px">
        <button class="btn" style="flex:1;color:var(--red)" data-rv="0" data-pid="${esc(c.id)}">Missed it</button>
        <button class="btn primary" style="flex:1" data-rv="1" data-pid="${esc(c.id)}">Got it ${I.check}</button></div>`
    : `<p class="small muted">Out loud, then reveal.</p><button class="btn primary wide" data-rv-reveal>Reveal</button>`}
  </div>`;
}

// =========================================================== PHRASEBOOK
export function phrasebookView(q = '') {
  const p = P();
  const all = allChunks();
  const known = new Set(S.knownIds());
  const needle = q.trim().toLowerCase();
  const list = all.filter(c => !needle ||
    F(c.de).toLowerCase().includes(needle) || F(c.es).toLowerCase().includes(needle));
  const byDay = {};
  list.forEach(c => { (byDay[c.day] = byDay[c.day] || []).push(c); });

  return `<div class="wrap">
    <h1>Phrasebook</h1>
    <p class="sub">All ${all.length} phrases in the course. ${known.size} unlocked so far. Tap any phrase to hear it.</p>
    <div class="field"><input id="pb-q" placeholder="Search German or Spanish…" value="${esc(q)}"></div>
    ${!list.length ? '<div class="empty">Nothing matches that.</div>' :
      Object.keys(byDay).sort((a, b) => a - b).map(n => `
        <h3>Day ${n} · ${esc(getDay(n).theme)}</h3>
        ${byDay[n].map(c => known.has(c.id) ? phraseCard(c, p, fill) : `
          <div class="phrase" style="opacity:.5">
            <div class="phrase-head"><div>
              <div class="de">${esc(F(c.de))}</div>
              <div class="es">${esc(F(c.es))}</div></div>
              <span class="pill">${I.lock} Day ${n}</span></div></div>`).join('')}
      `).join('')}
  </div>`;
}

// =========================================================== SOUNDS
export function soundsView() {
  const keys = Object.keys(SOUNDS);
  return `<div class="wrap">
    <h1>Spanish → German sounds</h1>
    <p class="sub">The ${keys.length} sound differences that matter, in the order they will trip you up. Tap any example to hear it.
    Three sounds do not exist in Spanish at all (ü, ö, the <i>ich</i>-hiss) — and two are free gifts (the <i>ach</i>-sound is Spanish <b>j</b>, and <b>ä</b> is Spanish <b>e</b>).</p>
    ${U.noVoiceWarning()}
    <div class="card" style="border-color:rgba(251,113,133,.3)"><b style="color:var(--red)">The four that cause the most confusion</b>
      <p class="small" style="margin:6px 0 0">
      <b>j</b> = Spanish <b>y</b>, never the j of <i>jamón</i> · <b>w</b> = buzzing v · <b>z</b> = ts ·
      <b>ie</b> = long "ii" but <b>ei</b> = "ai"</p></div>
    ${keys.map(k => soundCard(SOUNDS[k])).join('')}
  </div>`;
}

// =========================================================== PLAN
export function planView() {
  return `<div class="wrap">
    <h1>The whole plan</h1>
    <p class="sub">Fourteen days, 20–30 minutes each. Speaking and listening first; grammar only where it buys you a sentence.</p>
    <h3>Every day has the same five-part shape</h3>
    <div class="card">
      ${STAGES.map((s, i) => `<div class="row" style="padding:7px 0;${i ? 'border-top:1px solid var(--line)' : ''}">
        <span class="pill gold">${s.m} min</span><b style="flex:1">${s.n}</b>
        <span class="small muted" style="flex:2;text-align:right">${esc(['Spaced recall from day −1, −3 and −7', 'New sentence frames + Spanish-referenced pronunciation', 'Copy native audio out loud', 'Rapid substitution, auto-graded', 'I speak German; you answer in full sentences'][i])}</span>
      </div>`).join('')}
    </div>
    <h3>The 14 days</h3>
    ${OVERVIEW.map(o => `<div class="card" style="padding:12px">
      <div class="row"><span class="pill ${o.flag === 'test' ? 'gold' : o.flag ? 'blue' : ''}">Day ${o.n}</span>
      <b style="flex:1">${esc(o.t)}</b>${S.isDayDone(o.n) ? `<span style="color:var(--green)">${I.check}</span>` : ''}</div>
      <div class="small muted" style="margin-top:4px">${esc(o.s)}</div></div>`).join('')}
    <h2>Free resources I picked</h2>
    <p class="sub">All genuinely free. Most lists come from companies selling German courses, so treat their rankings as opinion — but Easy German and Slow German came up independently in nearly every source.</p>
    ${RESOURCES.map(r => `<div class="res">
      <div class="row"><div class="rn" style="flex:1">${esc(r.name)}</div><span class="pill">${esc(r.kind)}</span></div>
      <p class="small muted" style="margin:7px 0">${esc(r.why)}</p>
      <div class="row"><span class="pill green">${esc(r.free)}</span>
        <a class="btn sm" href="${esc(r.url)}" target="_blank" rel="noopener">Open ↗</a></div>
    </div>`).join('')}
    <h2>What this course deliberately skips</h2>
    <div class="card small" style="line-height:1.65">
      <p style="margin-top:0">Case tables, adjective endings, der/die/das memorisation, the full perfect tense, the genitive, passive voice, subjunctive.</p>
      <p style="margin-bottom:0">All of it matters eventually. None of it helps you order a coffee on Saturday. "Ich möchte ein Kaffee" is grammatically wrong and perfectly understood — and after 14 days, being understood is the only metric that counts. Grammar becomes worth your time in month two, when you have sentences to attach it to.</p>
    </div>
  </div>`;
}

// =========================================================== SETTINGS
export function settingsView() {
  const s = S.get(), p = s.profile;
  const doneCount = Object.values(s.days).filter(d => d.completedAt).length;
  return `<div class="wrap">
    <h1>You</h1>
    <div class="stats">
      <div class="stat"><b>${doneCount}</b><span>Days done</span></div>
      <div class="stat"><b>${s.streak.count || 0}</b><span>Streak</span></div>
      <div class="stat"><b>${s.streak.best || 0}</b><span>Best</span></div>
    </div>
    <h3>Your details</h3>
    <div class="card">
      ${PROFILE_FIELDS.map(f => `<div class="field">
        <label for="s-${f.k}">${esc(f.label)}</label>
        <input id="s-${f.k}" data-pf="${f.k}" value="${esc(p[f.k] || '')}" placeholder="${esc(f.ph)}">
      </div>`).join('')}
      <button class="btn primary wide" data-save-profile2>Save</button>
    </div>
    <h3>Audio</h3>
    <div class="card">
      <div class="field"><label for="s-voice">German voice</label>
        <select id="s-voice" data-voice>${U.voiceOptions(s.settings.voiceURI)}</select>
        <div class="hint">Comes from your device, not from the internet. "(offline)" voices work with no connection.</div></div>
      <div class="field"><label for="s-rate">Speaking rate — ${Number(s.settings.rate).toFixed(2)}×</label>
        <input id="s-rate" type="range" min="0.5" max="1.1" step="0.05" value="${s.settings.rate}" data-rate>
        <div class="hint">0.85× is a good learning speed. The slow button always goes 0.3 below this.</div></div>
      <button class="btn sm" data-say="Guten Tag! Ich lerne Deutsch und ich spreche ein bisschen Deutsch.">${I.play} Test the voice</button>
    </div>
    <h3>Display</h3>
    <div class="card"><label class="row" style="cursor:pointer">
      <input type="checkbox" ${s.settings.showEs ? 'checked' : ''} data-showes style="width:18px;height:18px">
      <span style="flex:1">Show Spanish translations</span></label>
      <div class="hint" style="margin-top:6px">Turn this off from around Day 8 to force yourself to work from German alone.</div></div>
    <h3>Your progress data</h3>
    <div class="card">
      <p class="small muted" style="margin-top:0">Progress lives in <b>this browser only</b> — it is not sent anywhere and does not sync to your phone.
      Download a backup before clearing browser data, or to move to another device.</p>
      <div class="row">
        <button class="btn sm" data-export>Download backup</button>
        <button class="btn sm" data-import>Restore backup</button>
        <input type="file" id="import-file" accept=".json,application/json" style="display:none">
      </div>
    </div>
    <div class="card" style="border-color:rgba(251,113,133,.25);margin-top:10px">
      <b style="color:var(--red)">Start over</b>
      <p class="small muted" style="margin:5px 0 9px">Erases all progress, scores and review schedules. Cannot be undone.</p>
      <button class="btn sm danger" data-reset>Reset everything</button>
    </div>
    <p class="center small dim" style="margin:20px 0">Deutsch in 14 · built for a Spanish-speaking absolute beginner · ${allChunks().length} phrases</p>
  </div>`;
}
