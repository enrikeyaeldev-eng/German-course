// German text-to-speech and speech recognition, both from the browser. No API keys.
let voices = [];
let ready = false;

export const ttsSupported = typeof speechSynthesis !== 'undefined';
const SR = typeof window !== 'undefined'
  ? (window.SpeechRecognition || window.webkitSpeechRecognition)
  : null;
export const sttSupported = !!SR;

function loadVoices() {
  if (!ttsSupported) return;
  voices = speechSynthesis.getVoices() || [];
  ready = voices.length > 0;
}
if (ttsSupported) {
  loadVoices();
  speechSynthesis.addEventListener('voiceschanged', loadVoices);
}

export function germanVoices() {
  if (!ready) loadVoices();
  return voices.filter(v => /^de(-|_|$)/i.test(v.lang));
}

export function pickVoice(preferredURI) {
  const de = germanVoices();
  if (!de.length) return null;
  if (preferredURI) {
    const found = de.find(v => v.voiceURI === preferredURI);
    if (found) return found;
  }
  // Prefer a de-DE voice, prefer a local one (no network latency, works offline).
  return de.find(v => v.lang.replace('_', '-') === 'de-DE' && v.localService)
      || de.find(v => v.lang.replace('_', '-') === 'de-DE')
      || de.find(v => v.localService)
      || de[0];
}

let current = null;

export function speak(text, { rate = 0.85, voiceURI = '', onend } = {}) {
  if (!ttsSupported || !text) { onend && onend(); return null; }
  try { speechSynthesis.cancel(); } catch {}
  const u = new SpeechSynthesisUtterance(String(text));
  const v = pickVoice(voiceURI);
  if (v) u.voice = v;
  u.lang = (v && v.lang) || 'de-DE';
  u.rate = Math.max(0.5, Math.min(1.2, rate));
  u.pitch = 1;
  if (onend) u.addEventListener('end', onend);
  u.addEventListener('error', () => onend && onend());
  current = u;
  speechSynthesis.speak(u);
  return u;
}

export function stopSpeaking() {
  if (!ttsSupported) return;
  try { speechSynthesis.cancel(); } catch {}
  current = null;
}

export function hasGermanVoice() { return germanVoices().length > 0; }

/**
 * Listen for German speech once.
 * Resolves with { transcript, confidence } or rejects with a reason string.
 */
export function listen({ onPartial, timeout = 12000 } = {}) {
  return new Promise((resolve, reject) => {
    if (!SR) return reject('unsupported');
    let rec;
    try { rec = new SR(); } catch { return reject('unsupported'); }
    rec.lang = 'de-DE';
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = false;

    let settled = false;
    let bestInterim = '';
    const done = (fn, arg) => { if (settled) return; settled = true; clearTimeout(timer); try { rec.stop(); } catch {} fn(arg); };
    const timer = setTimeout(() => {
      if (bestInterim) done(resolve, { transcript: bestInterim, confidence: 0.5 });
      else done(reject, 'timeout');
    }, timeout);

    rec.addEventListener('result', e => {
      let finalT = '', interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalT += r[0].transcript;
        else interim += r[0].transcript;
      }
      if (interim) { bestInterim = interim; onPartial && onPartial(interim); }
      if (finalT) done(resolve, { transcript: finalT.trim(), confidence: e.results[0][0].confidence ?? 0.8 });
    });
    rec.addEventListener('error', e => {
      const map = { 'not-allowed': 'denied', 'service-not-allowed': 'denied', 'no-speech': 'nospeech', 'audio-capture': 'nomic' };
      done(reject, map[e.error] || e.error || 'error');
    });
    rec.addEventListener('end', () => {
      if (bestInterim) done(resolve, { transcript: bestInterim, confidence: 0.5 });
      else done(reject, 'nospeech');
    });

    try { rec.start(); } catch { done(reject, 'error'); }
    return rec;
  });
}

export const MIC_ERRORS = {
  unsupported: 'Your browser cannot do speech recognition. Chrome or Edge on desktop works best — or just type your answer.',
  denied: 'Microphone permission was blocked. Allow it in your browser address bar, then try again.',
  nospeech: 'I did not hear anything. Tap and speak a bit louder.',
  nomic: 'No microphone found.',
  timeout: 'Stopped listening. Tap and try again.',
  network: 'Speech recognition needs a connection and could not reach the service.',
  error: 'Something went wrong with the microphone. You can always type instead.'
};
