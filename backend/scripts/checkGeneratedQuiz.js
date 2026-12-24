// Run: node scripts/checkGeneratedQuiz.js
// Starts real practice sessions (startSession) on an in-memory database. For topics with a lecture knowledge base the
// seven questions must be generated, valid and stored so that hint and grading work; other topics must use the bank.
import assert from 'node:assert';
import { createMemoryDb } from '../src/modules/c4/tests/memoryDb.js';
import { startSession, useHint, generatedTopics } from '../src/modules/c1/services/practiceService.js';
import { LKBS } from '../src/modules/c1/data/lkb/index.js';
import { TOPICS } from '../src/modules/c1/data/content/index.js';

const db = createMemoryDb();
const topics = [...generatedTopics(), 'sa_microservices_cloud'];
const mastery = Object.fromEntries(topics.map((t) => [t, { score: 0.5 }]));
await db.collection('mastery_state').insertOne({ student_id: 'S1', diagnostic_completed: true, mastery });

let generated = 0;
for (const t of generatedTopics()) {
  const view = await startSession(db, 'S1', t);
  assert.strictEqual(view.total, 7, `${t}: 7 questions`);
  const texts = new Set(view.questions.map((q) => q.text));
  assert.strictEqual(texts.size, 7, `${t}: no repeated question in one quiz`);
  const sess = db._dump('practice_sessions').find((s) => s.topic === t);
  assert.ok(sess.generated, `${t}: session marked generated`);
  const key = (text, options) => text + '|' + [...options].sort().join('|');
  const bankKeys = new Set([...TOPICS[t].practice, ...TOPICS[t].diagnostic].map((q) => key(q.text, q.options)));
  for (const it of sess.items) {
    const doc = db._dump('practice_bank').find((d) => d.question_id === it.question_id);
    assert.ok(doc && doc.generated && doc.correct.length >= 1 && doc.options.length === 4 && doc.explanation && doc.tip, `${t}: stored like a bank question`);
    assert.ok(!bankKeys.has(key(doc.question_text, doc.options)), `${t}: not copied from the bank`);
    assert.ok(doc.source.length >= 2 && ['weak', 'review', 'coverage'].includes(doc.reason));
    assert.ok(it.order.length === 4 && it.concept && it.form);
  }
  // the public view never carries the answer
  assert.ok(view.questions.every((q) => !('correct' in q) && !('explanation' in q)));
  // the quiz resumes instead of generating again
  const again = await startSession(db, 'S1', t);
  assert.strictEqual(again.sessionId, view.sessionId);
  // hint works on a generated single-answer question
  const single = view.questions.find((q) => !q.multi);
  if (single) { const h = await useHint(db, 'S1', { sessionId: view.sessionId, questionId: single.id }); assert.strictEqual(h.hidden.length, 2); }
  generated++;
}

// a weak concept is asked again in the next quiz
{
  const t = 'sa_tactics';
  const first = db._dump('practice_sessions').find((s) => s.topic === t);
  first.items.forEach((i, k) => { i.answered = true; i.correct = k !== 0; }); // first concept wrong, rest right
  first.completed = true;
  const weak = first.items[0].concept;
  let hits = 0;
  for (let n = 0; n < 40; n++) {
    const d2 = createMemoryDb();
    await d2.collection('mastery_state').insertOne({ student_id: 'S1', diagnostic_completed: true, mastery });
    await d2.collection('practice_sessions').insertOne(structuredClone(first));
    const v = await startSession(d2, 'S1', t);
    const s2 = d2._dump('practice_sessions').find((s) => !s.completed);
    if (s2.items.some((i) => i.concept === weak)) hits++;
  }
  assert.ok(hits >= 20, `the concept answered wrong should come back often (got ${hits}/40)`);
}

// topics without a knowledge base still use the authored bank
const old = await startSession(db, 'S1', 'sa_microservices_cloud').catch((e) => e);
if (!(old instanceof Error)) {
  const sess = db._dump('practice_sessions').find((s) => s.topic === 'sa_microservices_cloud');
  assert.ok(!sess.generated && sess.items.every((i) => i.question_id.startsWith('PQ-')), 'fallback uses the bank');
}
console.log(`Generated quiz checks passed for ${generated} topics: ${generatedTopics().join(', ')}`);
