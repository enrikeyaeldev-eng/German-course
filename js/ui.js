import * as S from './store.js';
import { fill } from './course.js';
import { speak, stopSpeaking, listen, sttSupported, hasGermanVoice, MIC_ERRORS, germanVoices } from './speech.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const I = {
  play: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>',
  slow: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M6 5v14M11 5v14"/><path d="M16 8l5 4-5 4"/></svg>',
  mic: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg>',
  home: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  cards: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/></svg>',
  book: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 17h16"/></svg>',
  wave: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12h2.5M7 7v10M11 3v18M15 8v8M19 11v2M21.5 12H22"/></svg>',
  gear: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-2.87 1.2v.17a2 2 0 0 1-4 0v-.09a1.7 1.7 0 0 0-2.93-1.17l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.54-1H3a2 2 0 0 1 0-4h.17A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6V3a2 2 0 0 1 4 0v.17a1.7 1.7 0 0 0 2.87 1.2l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.09a1.7 1.7 0 0 0 1.54 1.01H21a2 2 0 0 1 0 4h-.17a1.7 1.7 0 0 0-1.43 1z"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg>',
  lock: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  fire: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2s4 4.5 4 8a4 4 0 0 1-8 0c0-1 .4-2 .4-2S6 11 6 14.5A6 6 0 0 0 18 15c0-5-6-8-6-13z"/></svg>',
  back: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M14 6l-6 6 6 6"/></svg>',
  x: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  star: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9z"/></svg>'
};

let toastT;
export function toast(msg, ms = 2400) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const d = document.createElement('div');
  d.className = 'toast';
  d.textContent = msg;
  document.body.appendChild(d);
  clearTimeout(toastT);
  toastT = setTimeout(() => d.remove(), ms);
}

// ---- audio ---------------------------------------------------------------
export function sayDe(text, slow = false) {
  const st = S.get().settings;
  const base = Number(st.rate) || 0.85;
  speak(text, { rate: slow ? Math.max(0.5, base - 0.3) : base, voiceURI: st.voiceURI });
}

export function audioBtns(text, { slow = true } = {}) {
  const t = esc(text);
  return `<div class="audio-row">
    <button class="icon-btn" data-say="${t}" title="Hear it" aria-label="Hear it">${I.play}</button>
    ${slow ? `<button class="icon-btn" data-say="${t}" data-slow="1" title="Hear it slowly" aria-label="Hear it slowly">${I.slow}</button>` : ''}
  </div>`;
}

export function noVoiceWarning() {
  if (hasGermanVoice() || !window.speechSynthesis) return '';
  return `<div class="card" style="border-color:rgba(251,113,133,.3);background:rgba(251,113,133,.07)">
    <b style="color:var(--red)">No German voice installed</b>
    <p class="small muted" style="margin:6px 0 0">Your device has no German text-to-speech voice, so the play buttons will be silent.
    On Android/Chrome install a German voice in system settings; on Windows add German under Language &amp; region.
    Meanwhile use the Forvo links in each day for real native audio.</p></div>`;
}

// ---- phrase card ---------------------------------------------------------
export function phraseCard(c, profile, fill) {
  const de = fill(c.de, profile);
  const showEs = S.get().settings.showEs;
  const srs = c.id ? S.srsFor(c.id) : null;
  const box = srs && srs.seen ? `<span class="pill ${srs.box >= 4 ? 'green' : 'blue'}" title="Spaced-repetition level">L${srs.box}</span>` : '';
  return `<div class="phrase" data-pid="${esc(c.id || '')}">
    <div class="phrase-head">
      <div>
        <div class="de">${esc(de)}</div>
        ${showEs ? `<div class="es">${esc(fill(c.es, profile))}</div>` : ''}
        ${c.lit ? `<div class="lit">lit. &ldquo;${esc(fill(c.lit, profile))}&rdquo;</div>` : ''}
      </div>
      ${audioBtns(de)}
    </div>
    ${c.tip ? `<div class="tip"><b>Say it:</b> ${esc(fill(c.tip, profile))}</div>` : ''}
    ${box ? `<div style="margin-top:9px">${box}</div>` : ''}
  </div>`;
}

// ---- answer box (type or speak) -----------------------------------------
export function answerBox(id, { placeholder = 'Type your German answer…' } = {}) {
  return `<div class="answer-box">
    <textarea class="answer" id="${id}" placeholder="${esc(placeholder)}" autocomplete="off"
      autocorrect="off" autocapitalize="sentences" spellcheck="false"></textarea>
    <div class="answer-tools">
      <button class="btn primary" data-check="${id}">Check</button>
      ${sttSupported ? `<button class="btn" data-mic="${id}">${I.mic} Speak</button>` : ''}
      <button class="btn ghost" data-reveal="${id}">Show answer</button>
    </div>
    ${!sttSupported ? `<div class="small dim" style="margin-top:7px">Mic grading needs Chrome or Edge. Say it out loud anyway, then type it.</div>` : ''}
  </div>`;
}

/** Wire the mic button of an answer box. Fills the textarea with what was heard. */
export async function runMic(btn, ta) {
  if (!sttSupported) { toast(MIC_ERRORS.unsupported, 4200); return; }
  const original = btn.innerHTML;
  btn.classList.add('rec');
  btn.innerHTML = `${I.mic} Listening…`;
  btn.disabled = true;
  try {
    stopSpeaking();
    const { transcript } = await listen({
      onPartial: p => { ta.value = p; }
    });
    ta.value = transcript;
    S.bumpSpoken();
    btn.classList.remove('rec');
    btn.innerHTML = original;
    btn.disabled = false;
    return transcript;
  } catch (reason) {
    btn.classList.remove('rec');
    btn.innerHTML = original;
    btn.disabled = false;
    toast(MIC_ERRORS[reason] || MIC_ERRORS.error, 4200);
    return null;
  }
}

// ---- feedback ------------------------------------------------------------
export function feedback(res, modelText, heard) {
  const titles = {
    perfect: `${I.check} Richtig!`,
    close: res.incomplete ? '⚑ Right, but say the whole thing' : '⚑ Close',
    miss: `${I.x} Not yet`
  };
  const notes = {
    perfect: 'Say it out loud once more, at speed, before moving on.',
    close: res.incomplete
      ? 'Everything you said was correct — there was just more to it. Full sentences are the whole point of this course, so say the complete version aloud now.'
      : 'You are nearly there. Compare word by word, then say the full version out loud.',
    miss: 'Read the model answer out loud three times, then come back to it in the review deck.'
  };
  return `<div class="fb ${res.verdict}">
    <div class="hd">${titles[res.verdict]} <span class="pill">${res.score}% match</span></div>
    <div class="small">${notes[res.verdict]}</div>
    ${res.verdict !== 'perfect' ? `<div class="model">${esc(modelText)}</div>${audioBtns(modelText)}` : ''}
    ${heard ? `<div class="heard">I heard: &ldquo;${esc(heard)}&rdquo;</div>` : ''}
  </div>`;
}

export function diffHTML(parts) {
  return `<div class="diff">${parts.map(p => `<span class="${p.ok ? '' : 'bad'}">${esc(p.w)}</span>`).join(' ')}</div>`;
}

// ---- chrome --------------------------------------------------------------
export function topBar() {
  const s = S.get();
  const st = s.streak.count || 0;
  return `<header class="top"><div class="top-in">
    <div class="brand"><span class="flag"></span> Deutsch in 14</div>
    <div class="spacer"></div>
    ${st ? `<div class="streak">${I.fire} ${st}-day streak</div>` : ''}
  </div></header>`;
}

export function bottomNav(route, dueCount) {
  const items = [
    ['#/', I.home, 'Days'],
    ['#/review', I.cards, 'Review', dueCount],
    ['#/phrasebook', I.book, 'Phrases'],
    ['#/sounds', I.wave, 'Sounds'],
    ['#/settings', I.gear, 'You']
  ];
  return `<nav class="bot"><div class="bot-in">
    ${items.map(([h, ic, lb, bd]) => {
      const on = h === '#/' ? (route === '/' || route.startsWith('/day')) : route.startsWith(h.slice(1));
      return `<a class="nav-b ${on ? 'on' : ''}" href="${h}">${ic}<span>${lb}</span>${bd ? `<span class="bdg">${bd}</span>` : ''}</a>`;
    }).join('')}
  </div></nav>`;
}

export function voiceOptions(selected) {
  const vs = germanVoices();
  if (!vs.length) return '<option value="">No German voice found</option>';
  return `<option value="">Automatic (best available)</option>` + vs.map(v =>
    `<option value="${esc(v.voiceURI)}" ${v.voiceURI === selected ? 'selected' : ''}>${esc(v.name)} — ${esc(v.lang)}${v.localService ? ' (offline)' : ''}</option>`
  ).join('');
}
