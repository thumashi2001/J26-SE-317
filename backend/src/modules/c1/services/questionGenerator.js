// Knowledge-conditioned question generator for Component 1.
//
// What it does: it builds a NEW multiple-choice question from the Lecture Knowledge Base (data/lkb/*.js),
// and the question depends on the student's twin: which concept (weak, due for review, just answered wrong),
// how hard (twin level) and what shape (behaviour). The facts come only from the lecture slides, so a
// generated question cannot say something the lectures do not say. No paid service, no network, no randomness
// except a seeded generator, so every question can be reproduced from its seed.
//
// The method is template based automatic item generation: four item models (templates) are filled with facts
// from the knowledge base. Pure functions. See docs/c1-question-generation.md for the method and its limits.
//
// A knowledge base (lkb) has this shape (see data/lkb/sa_tactics.js):
//   topic, module, lectures
//   nounAny         word used when a hard question names no category, for example "tactic"
//   classifyStem    optional, for example 'Which quality attribute does the tactic "{name}" support?'
//   categories      { key: { name, label, plural, article, noOdd? } }   the groups the concepts fall into.
//                   noOdd: true keeps a group out of "which is NOT ..." questions (a double negative such as "not a poor candidate")
//   concepts        [{ id, name, category, group, desc, src, confusedWith }]
import { PRIOR_P } from '../data/questionMeta.js';

export const FORMS = ['classify', 'describe', 'odd_one_out', 'select_all'];
const BLOOM_OF_FORM = { classify: 'Remember', describe: 'Understand', odd_one_out: 'Analyse', select_all: 'Understand' };
const LEVELS = ['Easy', 'Medium', 'Hard'];

// ---------- seeded random numbers (mulberry32) ----------
export function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// A number from a text, so a session id and a position give a repeatable seed.
export function seedFrom(text) {
  let h = 2166136261;
  for (const ch of String(text)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
// Is `name` written in `text` as whole words? ("repeatable read" is not in "unrepeatable reads")
const mentions = (text, name) => new RegExp(`(^|[^a-z0-9])${String(name).toLowerCase().replace(/[.*+?^\${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`).test(String(text).toLowerCase());
const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const words = (s) => new Set(String(s).toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter((w) => w.length > 3));
function overlap(a, b) {
  const A = words(a), B = words(b);
  if (!A.size || !B.size) return 0;
  let n = 0;
  for (const w of A) if (B.has(w)) n++;
  return n / Math.min(A.size, B.size);
}
const cat = (lkb, c) => lkb.categories[c.category];
const members = (lkb, key) => lkb.concepts.filter((c) => c.category === key);
const groupNote = (c) => (c.group && c.group !== c.name.toLowerCase() ? ` (${c.group})` : '');
const isA = (lkb, c) => `${cat(lkb, c).article} ${cat(lkb, c).label}`;
const isPlural = (lkb, c) => (lkb.pluralIds || []).includes(c.id);
// "X is a tactic" or, for a plural name, "X are tactics"
const beA = (lkb, c) => (isPlural(lkb, c) ? `are ${cat(lkb, c).plural}` : `is ${isA(lkb, c)}`);
// "A, B and C"
const andList = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`);

// How look-alike is concept `d` to the correct concept `t`? Higher = harder distractor.
// Same category is the strongest signal, then same group, then similar wording and length.
function closeness(t, d) {
  const lenGap = Math.abs(t.name.length - d.name.length) / Math.max(t.name.length, d.name.length);
  return (t.category === d.category ? 1 : 0) + (t.group && t.group === d.group ? 0.5 : 0) + 0.4 * overlap(t.name, d.name) - 0.3 * lenGap;
}

// Order concepts by how close their name length is to the target (with a little noise), so the right answer is not
// the longest or shortest option by accident.
function byLength(rng, target, list) {
  return list.map((d) => ({ d, k: Math.abs(d.name.length - target.name.length) / target.name.length + rng() * 0.35 })).sort((x, y) => x.k - y.k).map((x) => x.d);
}

// Distractor concepts: Hard takes the closest look-alikes, Easy takes concepts from other categories.
function distractConcepts(rng, lkb, target, level, n, exclude = []) {
  const pool = lkb.concepts.filter((d) => d.id !== target.id && !exclude.includes(d.id));
  const same = pool.filter((d) => d.category === target.category);
  const other = pool.filter((d) => d.category !== target.category);
  const rank = (list) => list.map((d) => ({ d, k: closeness(target, d) + rng() * 0.05 })).sort((x, y) => y.k - x.k).map((x) => x.d);
  let ordered;
  if (level === 'Hard') ordered = [...rank(same), ...rank(other)];
  else if (level === 'Medium') ordered = [...rank(same).slice(0, 2), ...rank(other)];
  else ordered = [...byLength(rng, target, other), ...byLength(rng, target, same)];
  const out = [];
  for (const d of ordered) if (!out.find((x) => x.name === d.name)) out.push(d);
  return out.slice(0, n);
}

// ---------- the four item models (templates) ----------
function formClassify(rng, lkb, target, level) {
  // Which group does the concept belong to? Hard puts the look-alike group that the bank itself offered among the choices.
  const keys = Object.keys(lkb.categories);
  const wrong = keys.filter((k) => k !== target.category);
  const lookalike = wrong.filter((k) => target.confusedWith.includes(k));
  const rest = shuffle(rng, wrong.filter((k) => !lookalike.includes(k)));
  const picks = level === 'Hard' ? [...lookalike, ...rest] : level === 'Medium' ? [...lookalike.slice(0, 1), ...rest, ...lookalike.slice(1)] : [...rest, ...lookalike];
  const chosen = shuffle(rng, [target.category, ...picks.slice(0, 3)]);
  return {
    text: lkb.classifyStem.replace('{name}', target.name),
    options: chosen.map((k) => lkb.categories[k].name), correct: [chosen.indexOf(target.category)],
    why: `${target.name} ${beA(lkb, target)}${groupNote(target)}.`,
    used: [target.id],
  };
}

function formDescribe(rng, lkb, target, level) {
  // Which concept is described? Easy names the category and offers other categories, Medium names it and offers
  // the same category, Hard names nothing and offers the closest look-alikes.
  // A concept whose name is already written in the description cannot be a wrong option (it would be a giveaway).
  const named = lkb.concepts.filter((x) => x.id !== target.id && mentions(target.desc, x.name)).map((x) => x.id);
  const d = distractConcepts(rng, lkb, target, level, 3, named);
  const options = shuffle(rng, [target, ...d]);
  const noun = level === 'Hard' ? (lkb.nounAny || 'one') : cat(lkb, target).label;
  return {
    text: `Which ${noun} is described here? ${target.desc}`,
    options: options.map((o) => o.name), correct: [options.indexOf(target)],
    why: `${target.desc} ${isPlural(lkb, target) ? 'These are' : 'This is'} ${target.name} (${cat(lkb, target).label}${target.group && target.group !== target.name.toLowerCase() ? ', ' + target.group : ''}).`,
    used: [target.id, ...d.map((x) => x.id)],
  };
}

// Groups that can serve as "the other three" in a "which is NOT" question: at least 3 members whose names are not
// written in the question itself.
const oddMates = (lkb, key) => members(lkb, key).filter((m) => !mentions(`Which of these is NOT ${lkb.categories[key].article} ${lkb.categories[key].label}?`, m.name));
const oddKeys = (lkb, target) => Object.keys(lkb.categories).filter((k) => k !== target.category && !lkb.categories[k].noOdd && oddMates(lkb, k).length >= 3);

function formOddOneOut(rng, lkb, target, level) {
  // Which one is NOT <a category member>? The odd one is `target`; the other three belong to one other category.
  const eligible = oddKeys(lkb, target);
  const hard = target.confusedWith.find((k) => eligible.includes(k));
  const key = level === 'Hard' && hard ? hard : pick(rng, eligible);
  const mates = byLength(rng, target, oddMates(lkb, key)).slice(0, 3);
  const options = shuffle(rng, [target, ...mates]);
  const c = lkb.categories[key];
  return {
    text: `Which of these is NOT ${c.article} ${c.label}?`,
    options: options.map((o) => o.name), correct: [options.indexOf(target)],
    why: `${target.name} ${beA(lkb, target)}. The other three are ${c.plural}.`,
    used: [target.id, ...mates.map((m) => m.id)],
  };
}

// Members of the target's group that may appear as options: not written in the question itself.
const selectAllPool = (lkb, target) => {
  const stem = `Which of these are ${cat(lkb, target).plural}? Select all that apply.`;
  return members(lkb, target.category).filter((m) => !mentions(stem, m.name));
};

function formSelectAll(rng, lkb, target, level) {
  // Which of these are <category members>? (select all that apply). Two or three right, the rest from look-alikes.
  const mates = shuffle(rng, selectAllPool(lkb, target).filter((c) => c.id !== target.id));
  const nRight = Math.min(level === 'Hard' ? 3 : 2, mates.length + 1);
  const right = [target, ...mates.slice(0, nRight - 1)];
  const stemText = `Which of these are ${cat(lkb, target).plural}? Select all that apply.`;
  const wrongPool = distractConcepts(rng, lkb, target, level === 'Easy' ? 'Easy' : 'Hard', 60, right.map((r) => r.id)).filter((d) => d.category !== target.category && !mentions(stemText, d.name));
  const wrong = wrongPool.slice(0, 4 - right.length);
  const options = shuffle(rng, [...right, ...wrong]);
  const c = cat(lkb, target);
  return {
    text: `Which of these are ${c.plural}? Select all that apply.`,
    options: options.map((o) => o.name), correct: options.map((o, i) => (o.category === target.category ? i : -1)).filter((i) => i >= 0),
    why: `${andList(right.map((r) => r.name))} ${right.length > 1 || isPlural(lkb, target) ? `are ${c.plural}` : `is ${isA(lkb, target)}`}. ${wrong.map((w) => `${w.name} ${beA(lkb, w)}`).join('. ')}.`,
    used: [...right, ...wrong].map((x) => x.id),
  };
}

const BUILD = { classify: formClassify, describe: formDescribe, odd_one_out: formOddOneOut, select_all: formSelectAll };

// Which forms can be built for this concept in this knowledge base?
export function formsFor(lkb, c) {
  const keys = Object.keys(lkb.categories);
  const out = [];
  if (lkb.classifyStem && keys.length >= 4) out.push('classify');
  if (c.desc) out.push('describe');
  if (oddKeys(lkb, c).length) out.push('odd_one_out');
  const own = members(lkb, c.category).length;
  const others = lkb.concepts.length - own;
  if (own >= 3 && others >= 2 && selectAllPool(lkb, c).some((m) => m.id === c.id) && selectAllPool(lkb, c).length >= 2) out.push('select_all');
  return out;
}

// ---------- validators: a generated question that fails any of these is rejected and rebuilt ----------
export function validate(q) {
  const errors = [];
  if (q.options.length !== 4) errors.push('needs 4 options');
  if (new Set(q.options.map((o) => o.toLowerCase())).size !== q.options.length) errors.push('duplicate options');
  if (!q.correct.length || q.correct.some((i) => i < 0 || i >= q.options.length)) errors.push('bad answer index');
  if (q.form !== 'select_all' && q.correct.length !== 1) errors.push('one right answer needed');
  if (q.form === 'select_all' && (q.correct.length < 2 || q.correct.length > 3)) errors.push('select all needs 2 or 3 right');
  if (/all of the above|none of the above/i.test(q.options.join(' '))) errors.push('forbidden option');
  if (/\u2014|\u2013/.test(q.text + q.options.join('') + q.why)) errors.push('dash character');
  if (!q.source || !q.source.length) errors.push('no lecture source');
  // An option that is spelled out in the question itself is a giveaway (or a confusing wrong answer).
  const stem = q.text.toLowerCase();
  if (q.form !== 'classify' && q.options.some((o) => o.length > 3 && mentions(stem, o))) errors.push('option appears in the question');
  return errors;
}

// ---------- generate one question ----------
// ctx: { lkb, concept, form, level, rng }
export function generateItem({ lkb, concept, form, level, rng }) {
  let fallback = null; // a valid question that has only a length giveaway, used if nothing better turns up
  for (let tries = 0; tries < 40; tries++) {
    const built = BUILD[form](rng, lkb, concept, level);
    const q = {
      form, level, bloom: BLOOM_OF_FORM[form], prior_p: PRIOR_P[level],
      topic: lkb.topic, concept: concept.id, ...built,
      source: [`${lkb.module} ${lkb.lectures}`, ...concept.src.split(',').map((s) => `bank ${lkb.topic} ${s}`)],
    };
    if (validate(q).length) continue;
    // Guard against a test-wise giveaway: if the right answer is the one longest option, mostly rebuild with other distractors.
    const lens = q.options.map((o) => o.length), mx = Math.max(...lens);
    const giveaway = form !== 'select_all' && lens[q.correct[0]] === mx && lens.filter((l) => l === mx).length === 1;
    if (giveaway && rng() < 0.95) { fallback = q; continue; }
    return q;
  }
  if (fallback) return fallback;
  throw new Error(`Could not build a valid ${form} question for ${concept.id}`);
}

// ---------- which concept, which form: conditioned on the twin ----------
// state: {
//   level: 'Easy'|'Medium'|'Hard'     the level wanted for this question
//   evidence: { conceptId: { right, wrong } }   concept level results so far
//   due: [conceptId]                  concepts to review (spaced review)
//   behaviour: { guessing, hintHeavy }  flags from the behaviour analysis
//   last: { concept, form, correct }  the answer just given (optional)
//   recent: [conceptId]               concepts used in this quiz so far
// }
export function nextItem(lkb, state, seed) {
  const rng = makeRng(seed);
  const ev = (id) => state.evidence?.[id] || { right: 0, wrong: 0 };
  const recent = state.recent || [];
  let reason, concept, level = state.level;

  // 1. remedial: the last answer was wrong, so the same concept again in a different, easier shape
  if (state.last && state.last.correct === false) {
    concept = lkb.concepts.find((c) => c.id === state.last.concept);
    level = LEVELS[Math.max(0, LEVELS.indexOf(level) - 1)];
    reason = 'remedial';
  }
  // 2. otherwise choose a concept. About 55% of the time a weak concept (more wrong than right), about 25% a concept
  //    due for review, the rest from the whole topic (coverage and stretch). Concepts used a moment ago are skipped.
  if (!concept) {
    const fresh = (c) => !recent.includes(c.id) && formsFor(lkb, c).length > 0;
    const weakSet = lkb.concepts.filter((c) => fresh(c) && ev(c.id).wrong > ev(c.id).right);
    const dueSet = lkb.concepts.filter((c) => fresh(c) && (state.due || []).includes(c.id));
    const wsample = (list) => {
      const w = list.map((c) => { const e = ev(c.id); const x = (e.wrong + 1) / (e.right + e.wrong + 2); return x * x; });
      let r = rng() * w.reduce((a2, b2) => a2 + b2, 0);
      for (let i = 0; i < list.length; i++) { r -= w[i]; if (r <= 0) return list[i]; }
      return list[list.length - 1];
    };
    const roll = rng();
    if (roll < 0.55 && weakSet.length) { concept = wsample(weakSet); reason = 'weak'; }
    else if (roll < 0.8 && dueSet.length) { concept = wsample(dueSet); reason = 'review'; }
    else {
      const all = lkb.concepts.filter(fresh);
      concept = wsample(all.length ? all : lkb.concepts.filter((c) => formsFor(lkb, c).length > 0));
      reason = 'coverage';
    }
  }

  // 3. which form: the level sets the usual mix, behaviour shifts it
  let mix = level === 'Easy' ? { classify: 5, describe: 5, odd_one_out: 0, select_all: 0 }
    : level === 'Medium' ? { classify: 2, describe: 4, odd_one_out: 3, select_all: 1 }
    : { classify: 0, describe: 3, odd_one_out: 3, select_all: 4 };
  if (state.behaviour?.guessing) mix = { ...mix, select_all: mix.select_all + 4, odd_one_out: mix.odd_one_out + 2, classify: 0 }; // harder to guess
  if (state.behaviour?.hintHeavy) { mix = { classify: 5, describe: 5, odd_one_out: 0, select_all: 0 }; level = 'Easy'; }
  const can = formsFor(lkb, concept);
  let forms = Object.entries(mix).filter(([f, w]) => w > 0 && can.includes(f));
  if (!forms.length) forms = can.map((f) => [f, 1]); // the preferred shapes do not exist for this concept
  if (state.last && state.last.correct === false) { const other = forms.filter(([f]) => f !== state.last.form); if (other.length) forms = other; }
  const total = forms.reduce((s, [, w]) => s + w, 0);
  let r = rng() * total, form = forms[0][0];
  for (const [f, w] of forms) { r -= w; if (r <= 0) { form = f; break; } }

  const item = generateItem({ lkb, concept, form, level, rng });
  return { ...item, reason, seed };
}

// Record an answer so the next call sees it.
export function recordAnswer(state, item, correct) {
  const e = { ...(state.evidence?.[item.concept] || { right: 0, wrong: 0 }) };
  if (correct) e.right++; else e.wrong++;
  return { ...state, evidence: { ...state.evidence, [item.concept]: e }, last: { concept: item.concept, form: item.form, correct }, recent: [...(state.recent || []), item.concept].slice(-4) };
}
