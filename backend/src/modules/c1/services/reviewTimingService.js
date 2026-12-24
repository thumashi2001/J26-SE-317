import { callAi, httpError } from './aiClient.js';
import { toModelEvents } from './predictionService.js';

const DAY_MS = 24 * 60 * 60 * 1000;
export const SOON_DAYS = 3;

const statusFor = (reviewIn) => (reviewIn === null ? 'steady' : reviewIn <= 0 ? 'due' : reviewIn <= SOON_DAYS ? 'soon' : 'fresh');

// For every topic the student has practised: how fast they forget it (a learned memory half-life) and when to review it.
// The half-life comes from the trained half-life regression model in the Python AI service. The study plan does NOT
// depend on this, so the plan still works when the AI service is offline (this call then fails and the card is hidden).
export async function getReviewTiming(db, studentId, aiUrl, now = new Date(), ai = callAi) {
  // SOLID (Dependency Inversion): the database, AI address, clock and AI caller are parameters, so tests pass fakes.
  const state = await db.collection('mastery_state').findOne({ student_id: studentId });
  if (!state || !state.diagnostic_completed) throw httpError(409, 'Complete the diagnostic test first');

  const logged = await db.collection('learning_events').find({ student_id: studentId, type: 'quiz_answer' }).toArray();
  const { events, start } = toModelEvents(logged);
  const base = { studentId, model: 'Half-life regression', trainedOn: 'synthetic students', generatedAt: now.toISOString() };
  if (!events.length) return { ...base, topics: {} };

  const reply = await ai(aiUrl, '/twin/review-timing', { as_of_day: (now.getTime() - start) / DAY_MS, events });
  const topics = {};
  for (const [topic, r] of Object.entries(reply.topics || {})) {
    topics[topic] = {
      halfLifeDays: r.half_life_days,
      remembered: Math.round(r.retention_now * 100),
      daysSincePractice: r.days_since_practice,
      reviewInDays: r.review_in_days,
      status: statusFor(r.review_in_days),
      sessions: r.sessions,
    };
  }
  return { ...base, topics };
}
