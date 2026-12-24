// Checks how the half-life model's reply is shown to the student. Run: node scripts/checkReviewTiming.js
import assert from 'node:assert';
import { getReviewTiming } from '../src/modules/c1/services/reviewTimingService.js';

const T0 = new Date('2026-10-01T10:00:00Z').getTime();
const at = (days) => new Date(T0 + days * 86400000);
const logged = [
  { topic: 'code_quality_solid', timestamp: at(0), correct: true, time_sec: 30, session_id: 'a' },
  { topic: 'code_quality_solid', timestamp: at(0.001), correct: false, time_sec: 12, session_id: 'a' },
];
const dbWith = (events, diagnostic = true) => ({
  collection: (name) => ({
    findOne: async () => ({ diagnostic_completed: diagnostic }),
    find: () => ({ toArray: async () => (name === 'learning_events' ? events : []) }),
  }),
});
const calls = [];
const fake = async (url, path, body) => {
  calls.push([path, body]);
  return { topics: {
    code_quality_solid: { half_life_days: 5.2, retention_now: 0.546, days_since_practice: 5, review_in_days: 0, sessions: 1 },
    af_mongodb: { half_life_days: 20, retention_now: 0.9, days_since_practice: 1, review_in_days: 2.5, sessions: 3 },
    af_javascript_node: { half_life_days: 40, retention_now: 0.95, days_since_practice: 1, review_in_days: 9, sessions: 4 },
    never_fades: { half_life_days: 9, retention_now: 0.9, days_since_practice: 1, review_in_days: null, sessions: 2 },
  } };
};

const out = await getReviewTiming(dbWith(logged), 'S1', 'http://x', at(5), fake);
assert.strictEqual(calls[0][0], '/twin/review-timing');
assert.ok(Math.abs(calls[0][1].as_of_day - 5) < 1e-9);
assert.strictEqual(out.topics.code_quality_solid.status, 'due');
assert.strictEqual(out.topics.code_quality_solid.remembered, 55);
assert.strictEqual(out.topics.af_mongodb.status, 'soon');
assert.strictEqual(out.topics.af_javascript_node.status, 'fresh');
assert.strictEqual(out.topics.never_fades.status, 'steady');
assert.strictEqual(out.model, 'Half-life regression');

assert.deepStrictEqual((await getReviewTiming(dbWith([]), 'S1', 'http://x', at(5), fake)).topics, {}); // nothing practised yet
await assert.rejects(() => getReviewTiming(dbWith(logged, false), 'S1', 'http://x', at(5), fake), /diagnostic/i);
console.log('Review timing checks passed.');
