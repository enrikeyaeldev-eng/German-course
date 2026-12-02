import * as S from './store.js';
import { getDay, fill, allChunks, chunkById } from './course.js';
import { grade, gradeKeywords, wordDiff, norm } from './match.js';
import * as U from './ui.js';
import * as V from './views.js';

const app = document.getElementById('app');
const chrome = { top: document.getElementById('topbar'), nav: document.getElementById('botnav') };
let pbQuery = '';

const P = () => S.get().profile;
const F = s => fill(s, P());

// Map a drill/role-play line back to a taught phrase so the SRS can score it.
let deIndex = null;
function chunkByDe(de) {
  if (!deIndex) {
    deIndex = new Map();
    for (const c of allChunks()) deIndex.set(norm(fill(c.de, P())), c.id);
  }
  return deIndex.get(norm(de)) || null;
}

function route() {
  const h = location.hash.replace(/^#/, '') || '/';
  return h;
}

function render() {
  const r = route();
  if (!S.get().onboarded && r !== '/settings') {
    chrome.top.innerHTML = U.topBar();
    chrome.nav.innerHTML = '';
    app.innerHTML = V.onboarding();
    window.scrollTo(0, 0);
    return;
  }
  chrome.top.innerHTML = U.topBar();
  chrome.nav.innerHTML = U.bottomNav(r, S.dueCards(S.knownIds()).length);

  let html;
  if (r.startsWith('/day/')) {
    const n = Number(r.split('/')[2]);
    html = V.dayView(n);
  } else if (r === '/review') html = V.reviewView();
  else if (r === '/phrasebook') html = V.phrasebookView(pbQuery);
  else if (r === '/sounds') html = V.soundsView();
  else if (r === '/plan') html = V.planView();
  else if (r === '/settings') html = V.settingsView();
  else html = V.dashboard();
  app.innerHTML = html;
}

function rerender(scroll = false) {
  render();
  if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ------------------------------------------------------------ click handling
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-say],[data-nav],[data-stage],[data-check],[data-mic],[data-reveal],' +
    '[data-wu-reveal],[data-wu],[data-rv-reveal],[data-rv],[data-rp-next],[data-complete],[data-cram],' +
    '[data-save-profile],[data-save-profile2],[data-export],[data-import],[data-reset]');
  if (!t) return;

  // --- audio
  if (t.hasAttribute('data-say')) {
    U.sayDe(t.getAttribute('data-say'), t.hasAttribute('data-slow'));
    return;
  }
  // --- navigation
  if (t.hasAttribute('data-nav')) { location.hash = t.getAttribute('data-nav'); return; }

  // --- stage switch
  if (t.hasAttribute('data-stage')) {
    const k = t.getAttribute('data-stage');
    const d = getDay(V.sess ? V.sess.n : 1);
    if (k === 'summary' && d) {
      // save scores as we leave the interactive stages
      if (V.sess.stage === 'drill' && V.sess.done) S.recordScore(d.n, 'drill', V.sess.right, V.sess.done);
      if (V.sess.stage === 'roleplay' && V.sess.log.length) S.recordScore(d.n, 'roleplay', V.sess.log.filter(l => l.verdict === 'perfect').length, V.sess.log.length);
    }
    if (V.sess && d && V.sess.stage === 'chunks') S.introduce(d.chunks.map(c => c.id));
    V.setStage(k);
    if (t.hasAttribute('data-restart')) V.setStage(k);
    S.setStage(d ? d.n : 1, k);
    rerender(true);
    return;
  }

  // --- warm-up / review self-grading
  if (t.hasAttribute('data-wu-reveal') || t.hasAttribute('data-rv-reveal')) {
    V.sess.answered = 'revealed'; rerender(); return;
  }
  if (t.hasAttribute('data-wu') || t.hasAttribute('data-rv')) {
    const right = t.getAttribute('data-wu') === '1' || t.getAttribute('data-rv') === '1';
    const pid = t.getAttribute('data-pid');
    if (pid) S.review(pid, right);
    if (right) V.sess.right++;
    V.sess.i++; V.sess.answered = null;
    rerender(true); return;
  }

  // --- role-play: advance past a partner line
  if (t.hasAttribute('data-rp-next')) { V.sess.i++; rerender(true); return; }

  // --- mic
  if (t.hasAttribute('data-mic')) {
    const ta = document.getElementById(t.getAttribute('data-mic'));
    if (ta) {
      const got = await U.runMic(t, ta);
      if (got) {
        const btn = document.querySelector(`[data-check="${t.getAttribute('data-mic')}"]`);
        if (btn) btn.click();
      }
    }
    return;
  }

  // --- reveal model answer without grading
  if (t.hasAttribute('data-reveal')) {
    const stage = V.sess && V.sess.stage;
    const d = getDay(V.sess.n);
    let model = '', box = '';
    if (stage === 'drill') { model = F(d.drill[V.sess.i].de); box = 'drill-fb'; }
    else if (stage === 'roleplay') { model = F(d.roleplay.turns[V.sess.i].model); box = 'rp-fb'; }
    else if (stage === 'test') { model = F(d.test.tasks[V.sess.i].model); box = 'test-fb'; }
    const el = document.getElementById(box);
    if (el) el.innerHTML = `<div class="fb close"><div class="hd">Model answer</div>
      <div class="model">${U.esc(model)}</div>${U.audioBtns(model)}
      <div class="small" style="margin-top:8px">Say it out loud three times, then type it from memory.</div></div>`;
    return;
  }

  // --- grade an answer
  if (t.hasAttribute('data-check')) {
    const ta = document.getElementById(t.getAttribute('data-check'));
    if (!ta) return;
    const ans = ta.value.trim();
    const stage = V.sess.stage;
    const d = getDay(V.sess.n);

    if (stage === 'drill') {
      const it = d.drill[V.sess.i];
      const model = F(it.de);
      const alts = (it.alts || []).map(F);
      const res = grade(ans, model, alts);
      const pid = chunkByDe(model);
      if (pid) S.review(pid, res.verdict === 'perfect');
      else { S.update(st => { st.stats.answers++; if (res.verdict === 'perfect') st.stats.correct++; }); }
      V.sess.done++;
      if (res.verdict === 'perfect') V.sess.right++;
      const fbEl = document.getElementById('drill-fb');
      fbEl.innerHTML = U.feedback(res, model, null) +
        (res.verdict !== 'perfect' ? `<div class="card small">${U.diffHTML(wordDiff(ans, model))}
          <div class="dim" style="margin-top:6px">Underlined = missing from your answer.</div></div>` : '') +
        `<button class="btn primary wide" data-advance style="margin-top:10px">${V.sess.i + 1 >= d.drill.length ? 'See score' : 'Next'} →</button>`;
      fbEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    if (stage === 'roleplay') {
      const turn = d.roleplay.turns[V.sess.i];
      const model = F(turn.model);
      const accepts = (turn.accept || []).map(F);
      const res = grade(ans, model, accepts);
      const pid = chunkByDe(model);
      if (pid) S.review(pid, res.verdict === 'perfect');
      V.sess.log.push({ k: V.sess.i, answer: ans, model, verdict: res.verdict, score: res.score, diff: res.verdict !== 'perfect' ? wordDiff(ans, model) : null });
      const fbEl = document.getElementById('rp-fb');
      fbEl.innerHTML = U.feedback(res, model, null) +
        `<button class="btn primary wide" data-advance style="margin-top:10px">Continue the conversation →</button>`;
      fbEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    if (stage === 'test') {
      const task = d.test.tasks[V.sess.i];
      const kw = gradeKeywords(ans, task.must);
      const sim = grade(ans, F(task.model), []);
      // Keyword coverage is what counts. Sentence similarity can only LIFT the score,
      // and only when it is genuinely close — otherwise an unrelated answer picks up
      // points from coincidental letter overlap, which makes the grade a lie.
      const lift = sim.verdict === 'perfect' ? 100 : sim.score >= 62 ? Math.round(sim.score * 0.85) : 0;
      const score = Math.max(kw.score, lift);
      V.sess.log.push({ k: V.sess.i, answer: ans, score, skill: task.skill, missing: kw.missing });
      const verdict = score >= 85 ? 'perfect' : score >= 50 ? 'close' : 'miss';
      const fbEl = document.getElementById('test-fb');
      fbEl.innerHTML = `<div class="fb ${verdict}">
          <div class="hd">${verdict === 'perfect' ? 'Got it' : verdict === 'close' ? 'Partly there' : 'Missed it'} <span class="pill">${score}%</span></div>
          <div class="model">${U.esc(F(task.model))}</div>${U.audioBtns(F(task.model))}
          ${kw.missing.length ? `<div class="small" style="margin-top:8px;color:var(--red)">You needed something like: ${kw.missing.map(g => U.esc(g[0])).join(' · ')}</div>` : ''}
        </div>
        <button class="btn primary wide" data-advance style="margin-top:10px">${V.sess.i + 1 >= d.test.tasks.length ? 'See my grade' : 'Next task'} →</button>`;
      fbEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
  }

  // --- day completion
  if (t.hasAttribute('data-complete')) {
    const n = Number(t.getAttribute('data-complete'));
    S.completeDay(n);
    S.introduce(getDay(n).chunks.map(c => c.id));
    U.toast(n < 14 ? `Day ${n} complete. Streak: ${S.get().streak.count} 🔥` : 'Course complete. Bravo! 🎉', 3200);
    rerender(true);
    return;
  }

  // --- cram
  if (t.hasAttribute('data-cram')) {
    const ids = S.knownIds().sort(() => Math.random() - 0.5).slice(0, 10);
    V.sess.cards = ids.map(id => chunkById(id)).filter(Boolean);
    V.sess.i = 0; V.sess.right = 0; V.sess.answered = null;
    rerender(true); return;
  }

  // --- profile
  if (t.hasAttribute('data-save-profile') || t.hasAttribute('data-save-profile2')) {
    const pre = t.hasAttribute('data-save-profile') ? 'p-' : 's-';
    const out = {};
    document.querySelectorAll(`input[id^="${pre}"]`).forEach(i => {
      const k = i.id.slice(pre.length);
      if (['name', 'country', 'city', 'age', 'job', 'company'].includes(k)) out[k] = i.value.trim();
    });
    if (!out.name) { U.toast('Give me a name to use in your phrases.'); return; }
    S.setProfile(out);
    deIndex = null;
    U.toast('Saved. Your phrases now use your details.');
    if (pre === 'p-') location.hash = '#/';
    rerender(true);
    return;
  }

  // --- backup
  if (t.hasAttribute('data-export')) {
    const blob = new Blob([S.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `deutsch14-backup-${S.today()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    U.toast('Backup downloaded.');
    return;
  }
  if (t.hasAttribute('data-import')) { document.getElementById('import-file').click(); return; }
  if (t.hasAttribute('data-reset')) {
    if (confirm('Erase all progress, scores and review schedules? This cannot be undone.')) {
      S.reset(); deIndex = null; location.hash = '#/'; rerender(true);
      U.toast('Everything reset.');
    }
    return;
  }
});

// advance buttons injected into feedback blocks
document.addEventListener('click', e => {
  const b = e.target.closest('[data-advance]');
  if (!b) return;
  V.sess.i++;
  V.sess.answered = null;
  rerender(true);
});

// ------------------------------------------------------------ inputs
document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'pb-q') {
    pbQuery = el.value;
    clearTimeout(el._t);
    el._t = setTimeout(() => {
      const pos = el.selectionStart;
      render();
      const again = document.getElementById('pb-q');
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    }, 220);
  }
  if (el.hasAttribute('data-rate')) {
    S.setSetting('rate', Number(el.value));
    const lab = el.previousElementSibling;
    if (lab) lab.textContent = `Speaking rate — ${Number(el.value).toFixed(2)}×`;
  }
});

document.addEventListener('change', e => {
  const el = e.target;
  if (el.hasAttribute('data-voice')) { S.setSetting('voiceURI', el.value); U.sayDe('Guten Tag! Ich spreche Deutsch.'); }
  if (el.hasAttribute('data-showes')) { S.setSetting('showEs', el.checked); rerender(); }
  if (el.id === 'import-file' && el.files && el.files[0]) {
    const f = el.files[0];
    const rd = new FileReader();
    rd.onload = () => {
      try { S.importJSON(String(rd.result)); deIndex = null; U.toast('Progress restored.'); location.hash = '#/'; rerender(true); }
      catch (err) { U.toast(err.message || 'That file could not be read.', 4200); }
    };
    rd.readAsText(f);
  }
});

// Enter (without shift) submits an answer box
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey && e.target.classList && e.target.classList.contains('answer')) {
    e.preventDefault();
    const btn = document.querySelector(`[data-check="${e.target.id}"]`);
    if (btn) btn.click();
  }
});

window.addEventListener('hashchange', () => {
  const r = route();
  if (!r.startsWith('/day/') && V.sess && V.sess.n !== 'review') V.startSession(getDay(1));
  rerender(true);
});

// Voices load asynchronously in most browsers; refresh the picker when they land.
if (window.speechSynthesis) {
  speechSynthesis.addEventListener('voiceschanged', () => {
    if (route() === '/settings' || route() === '/sounds') render();
  });
}

S.subscribe(() => {
  const n = chrome.nav;
  if (n && n.innerHTML) n.innerHTML = U.bottomNav(route(), S.dueCards(S.knownIds()).length);
});

render();
