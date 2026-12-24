// Run: node scripts/generateDemo.js
// Shows generated questions for three different students and one short adaptive loop (topic SE3030 tactics).
import lkb from '../src/modules/c1/data/lkb/sa_tactics.js';
import { nextItem, recordAnswer } from '../src/modules/c1/services/questionGenerator.js';

const L = 'ABCD';
const show = (q, i) => {
  console.log(`  Q${i + 1} [${q.form}, ${q.bloom}, ${q.level}] reason: ${q.reason}`);
  console.log(`     ${q.text}`);
  q.options.forEach((o, k) => console.log(`       ${q.correct.includes(k) ? '*' : ' '} ${L[k]}. ${o}`));
  console.log(`     why: ${q.why}`);
  console.log(`     source: ${q.source.join('; ')}`);
};
const quiz = (title, state, seed0) => {
  console.log(`\n=== ${title} ===`);
  let st = state;
  for (let i = 0; i < 4; i++) {
    const q = nextItem(lkb, st, seed0 + i);
    show(q, i);
    st = recordAnswer(st, q, true);
  }
};

quiz('Weak student (twin level Easy)', { level: 'Easy', evidence: { ping_echo: { right: 0, wrong: 6 }, heartbeat: { right: 0, wrong: 5 }, encrypt: { right: 6, wrong: 0 } }, due: [], recent: [] }, 11);
quiz('Strong student (twin level Hard)', { level: 'Hard', evidence: {}, due: ['removal_from_surface'], recent: [] }, 21);
quiz('Medium student who guesses and rushes', { level: 'Medium', evidence: {}, due: [], recent: [], behaviour: { guessing: true } }, 31);

console.log('\n=== Adaptive loop: a wrong answer, then the next question ===');
let st = { level: 'Medium', evidence: {}, due: [], recent: [] };
const a = nextItem(lkb, st, 41); show(a, 0);
st = recordAnswer(st, a, false);
console.log('  (student answers wrongly)');
const b = nextItem(lkb, st, 42); show(b, 1);
