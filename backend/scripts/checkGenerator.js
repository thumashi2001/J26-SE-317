// Run: node scripts/checkGenerator.js
// Checks the question generator on every knowledge base: each fact points to a real bank question that mentions it,
// every generated question is valid, the same seed gives the same question, and difficulty and behaviour really
// change what is built. A wrong answer leads to a remedial question.
import assert from 'node:assert';
import { LKBS } from '../src/modules/c1/data/lkb/index.js';
import { TOPICS } from '../src/modules/c1/data/content/index.js';
import { generateItem, nextItem, recordAnswer, validate, formsFor, makeRng } from '../src/modules/c1/services/questionGenerator.js';

const W = (s) => new Set(String(s).toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter((w) => w.length > 3));
// Names with no word longer than 3 letters (GET, PUT, TLS) are looked for as exact text.
const ov = (a, b) => { const A = W(a), B = W(b); if (!A.size) return String(b).toLowerCase().includes(String(a).toLowerCase()) ? 1 : 0; let n = 0; for (const w of A) if (B.has(w)) n++; return n / A.size; };
const report = [];

for (const lkb of Object.values(LKBS)) {
  const bank = TOPICS[lkb.topic];
  assert.ok(bank, `${lkb.topic}: not a topic in the bank`);
  assert.strictEqual(bank.module_code, lkb.module, `${lkb.topic}: module code`);
  const qOf = (tok) => (tok[0] === 'p' ? bank.practice : bank.diagnostic)[Number(tok.slice(1))];
  const keys = Object.keys(lkb.categories);
  const ids = new Set();

  // 1. the knowledge base: known categories, unique ids, every fact traceable to a bank question that mentions it
  for (const c of lkb.concepts) {
    assert.ok(!ids.has(c.id), `${lkb.topic}: duplicate id ${c.id}`); ids.add(c.id);
    assert.ok(keys.includes(c.category), `${lkb.topic}/${c.id}: unknown category`);
    assert.ok(c.src, `${c.id}: no source`);
    for (const tok of c.src.split(',')) {
      const q = qOf(tok);
      assert.ok(q, `${lkb.topic}/${c.id}: source ${tok} does not exist`);
      assert.ok(ov(c.name, `${q.text} ${q.options.join(' ')} ${q.why}`) >= 0.5, `${lkb.topic}/${c.id}: name not found in bank question ${tok}`);
    }
    for (const k of c.confusedWith) assert.ok(keys.includes(k), `${c.id}: bad confusedWith`);
    assert.ok(formsFor(lkb, c).length > 0, `${lkb.topic}/${c.id}: no form can be built`);
  }
  // two concepts with the same description would make a describe question ambiguous
  const descs = lkb.concepts.filter((c) => c.desc).map((c) => c.desc);
  assert.strictEqual(new Set(descs).size, descs.length, `${lkb.topic}: two concepts share a description`);
  // "a" before a vowel sound and "an" before a consonant sound, for every group label
  for (const k of keys) {
    const { article, label } = lkb.categories[k];
    if (!['a', 'an'].includes(article)) continue; // phrases such as "one of the"
    const first = label.split(' ')[0];
    if (/^[A-Z]{2,}|^[A-Z][a-z]*[A-Z]/.test(first)) continue; // acronyms such as SQL or SOLID, and JUnit: pronunciation decides, so not checked
    const vowel = /^[aeiou]/i.test(first) && !/^(use|usa|uni|one|eu)/i.test(first);
    const ok = (article === 'an') === vowel;
    assert.ok(ok, `${lkb.topic}/${k}: article "${article}" does not fit "${label}"`);
  }
  for (const k of keys) for (const f of ['name', 'label', 'plural', 'article']) assert.ok(lkb.categories[k][f], `${lkb.topic}/${k}: missing ${f}`);

  // 2. generated questions: valid, none copied from the bank, deterministic
  // a question counts as copied only if the stem and the same four options appear in a bank question
  const key = (text, options) => text + '|' + [...options].sort().join('|');
  const bankKeys = new Set([...bank.practice, ...(bank.diagnostic || [])].map((q) => key(q.text, q.options)));
  let n = 0, longest = 0, built = 0;
  for (let seed = 1; seed <= 1500; seed++) {
    const rng = makeRng(seed);
    const level = ['Easy', 'Medium', 'Hard'][seed % 3];
    const concept = lkb.concepts[seed % lkb.concepts.length];
    const can = formsFor(lkb, concept);
    const form = can[seed % can.length];
    const q = generateItem({ lkb, concept, form, level, rng });
    assert.deepStrictEqual(validate(q), [], `${lkb.topic} seed ${seed}`);
    assert.ok(!bankKeys.has(key(q.text, q.options)), `copied a bank question: ${q.text}`);
    assert.deepStrictEqual(q, generateItem({ lkb, concept, form, level, rng: makeRng(seed) }), 'same seed must give the same question');
    built++;
    if (form !== 'select_all') {
      n++;
      const lens = q.options.map((o) => o.length), mx = Math.max(...lens);
      if (lens[q.correct[0]] === mx && lens.filter((l) => l === mx).length === 1) longest++;
    }
  }
  const pLongest = longest / n;
  assert.ok(pLongest < 0.5, `${lkb.topic}: correct option is the longest too often: ${pLongest}`);

  // 3. difficulty changes the distractors: Easy uses other categories, Hard uses look-alikes (same category)
  const catOf = (name) => lkb.concepts.find((c) => c.name === name)?.category;
  let checked = 0;
  for (const c of lkb.concepts.filter((x) => x.desc && lkb.concepts.filter((y) => y.category === x.category).length >= 4)) {
    for (let s = 1; s <= 40; s++) {
      const e = generateItem({ lkb, concept: c, form: 'describe', level: 'Easy', rng: makeRng(s) });
      const h = generateItem({ lkb, concept: c, form: 'describe', level: 'Hard', rng: makeRng(s) });
      assert.ok(e.options.every((o, i) => i === e.correct[0] || catOf(o) !== c.category), `${c.id}: Easy distractors must come from other categories`);
      // concepts named in the description cannot be wrong options, so Hard needs 3 other group members that remain
      const usable = lkb.concepts.filter((y) => y.category === c.category && y.id !== c.id && !(' ' + c.desc.toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ').includes(' ' + y.name.toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' '));
      if (usable.length >= 3) assert.ok(h.options.every((o) => catOf(o) === c.category), `${c.id}: Hard distractors must be look-alikes`);
    }
    checked++;
  }

  // 4. behaviour and remedial rules
  const base = { level: 'Medium', evidence: {}, due: [], recent: [] };
  const share = (state, f) => { let m = 0; for (let s = 1; s <= 400; s++) if (f.includes(nextItem(lkb, state, s).form)) m++; return m / 400; };
  const guessShare = share({ ...base, behaviour: { guessing: true } }, ['select_all', 'odd_one_out']);
  const plainShare = share(base, ['select_all', 'odd_one_out']);
  assert.ok(guessShare >= plainShare, `${lkb.topic}: guessing should not reduce guess-resistant forms`);
  for (let s = 1; s <= 120; s++) {
    const it = nextItem(lkb, { ...base, level: 'Hard', behaviour: { hintHeavy: true } }, s);
    assert.strictEqual(it.level, 'Easy', 'hint heavy students get the easy level');
    const first = nextItem(lkb, base, s);
    const next = nextItem(lkb, recordAnswer(base, first, false), s + 1000);
    assert.strictEqual(next.concept, first.concept, 'remedial question stays on the concept');
    assert.strictEqual(next.reason, 'remedial');
  }
  // weak concepts are asked more than mastered ones
  const weakC = lkb.concepts.find((c) => formsFor(lkb, c).length), strongC = lkb.concepts.filter((c) => formsFor(lkb, c).length).slice(-1)[0];
  const st = { ...base, evidence: { [weakC.id]: { right: 0, wrong: 5 }, [strongC.id]: { right: 6, wrong: 0 } } };
  const cnt = {};
  for (let s = 1; s <= 1000; s++) { const c = nextItem(lkb, st, s).concept; cnt[c] = (cnt[c] || 0) + 1; }
  assert.ok((cnt[weakC.id] || 0) > (cnt[strongC.id] || 0) * 3, `${lkb.topic}: weak concept should be asked much more often than a mastered one`);

  report.push(`${lkb.module} ${lkb.topic}: ${lkb.concepts.length} concepts, ${keys.length} groups, ${built} questions built, correct option longest ${(pLongest * 100).toFixed(0)}%`);
}
console.log('Generator checks passed.\n' + report.join('\n'));
