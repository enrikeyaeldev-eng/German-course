// Forgiving answer matching: umlaut-blind, punctuation-blind, typo-tolerant.

export function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
    .replace(/[àáâãå]/g, 'a').replace(/[èéêë]/g, 'e').replace(/[ìíîï]/g, 'i')
    .replace(/[òóôõ]/g, 'o').replace(/[ùúû]/g, 'u').replace(/ñ/g, 'n')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function lev(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    prev = cur;
  }
  return prev[b.length];
}

export function similarity(a, b) {
  const x = norm(a), y = norm(b);
  if (!x && !y) return 1;
  if (!x || !y) return 0;
  const m = Math.max(x.length, y.length);
  return 1 - lev(x, y) / m;
}

/**
 * Grade a free-text answer against a model answer plus accepted variants.
 * Returns { verdict: 'perfect'|'close'|'miss', score, best }
 */
export function grade(answer, model, alts = []) {
  const cands = [model, ...(alts || [])].filter(Boolean);
  let best = 0, bestC = model;
  for (const c of cands) {
    const s = similarity(answer, c);
    if (s > best) { best = s; bestC = c; }
  }
  // Word-overlap safety net: catches correct answers with extra filler words.
  const aw = new Set(norm(answer).split(' ').filter(Boolean));
  for (const c of cands) {
    const cw = norm(c).split(' ').filter(Boolean);
    if (!cw.length) continue;
    const hit = cw.filter(w => aw.has(w)).length / cw.length;
    if (hit > best) { best = hit; bestC = c; }
  }
  // "Correct but incomplete" is not the same as "wrong". If everything the
  // learner said appears in the target but they said too little, treat it as
  // close and flag it, so the feedback is "say the whole thing", not "no".
  const answerWords = norm(answer).split(' ').filter(Boolean);
  const targetWords = norm(bestC).split(' ').filter(Boolean);
  const tset = new Set(targetWords);
  const precision = answerWords.length
    ? answerWords.filter(w => tset.has(w)).length / answerWords.length : 0;
  const recall = targetWords.length
    ? targetWords.filter(w => new Set(answerWords).has(w)).length / targetWords.length : 0;
  const incomplete = precision >= 0.85 && recall >= 0.3 && recall < 0.85;

  let verdict = best >= 0.88 ? 'perfect' : best >= 0.62 ? 'close' : 'miss';
  if (incomplete && verdict === 'miss') verdict = 'close';

  return {
    verdict,
    score: Math.round(best * 100),
    best: bestC,
    incomplete: incomplete && verdict !== 'perfect'
  };
}

/**
 * Grade against keyword groups (used by the Day 7 / 14 tests).
 * `must` is an array of groups; a group is satisfied if ANY of its strings appears.
 * Returns { score 0..100, hit: [bool], missing: [group] }
 */
export function gradeKeywords(answer, must = []) {
  const a = ' ' + norm(answer) + ' ';
  const hit = must.map(group => group.some(k => a.includes(' ' + norm(k)) || a.includes(norm(k))));
  const got = hit.filter(Boolean).length;
  const score = must.length ? Math.round((got / must.length) * 100) : 0;
  const missing = must.filter((_, i) => !hit[i]);
  return { score, hit, missing, got, total: must.length };
}

/** Word-level diff so the learner can see exactly what differed. */
export function wordDiff(answer, model) {
  const a = norm(answer).split(' ').filter(Boolean);
  const m = norm(model).split(' ').filter(Boolean);
  const aset = new Set(a);
  return m.map(w => ({ w, ok: aset.has(w) }));
}
