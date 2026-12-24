import { randomUUID } from 'crypto';
import { httpError } from './aiClient.js';
import { recordEvent } from './eventService.js';
import { PRACTICE_QUESTIONS, TIPS, TOPIC_ALIASES } from '../data/practiceQuestions.js';
import { nextLevel, mixFor, pickQuestions } from './questionBuilder.js';
import { LKBS } from '../data/lkb/index.js';
import { nextItem, seedFrom } from './questionGenerator.js';
import { getBehaviour } from './behaviourService.js';

export const QUESTIONS_PER_SESSION = 7;
const OPTIONS_PER_QUESTION = 4;

const bankTopic = (topic) => TOPIC_ALIASES[topic] || topic;
const questionId = (topic, index) => `PQ-${bankTopic(topic)}-${String(index + 1).padStart(2, '0')}`;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// The practice questions live in code (data/practiceQuestions.js). They are copied into the
// practice_bank collection the first time a topic is practised, so the data also lives in the
// database like the rest of the twin. `node scripts/seedPractice.js` copies all topics at once.
export async function seedTopic(db, topic) {
  const list = PRACTICE_QUESTIONS[bankTopic(topic)] || [];
  const col = db.collection('practice_bank');
  const have = await col.countDocuments({ topic: bankTopic(topic) });
  if (have >= list.length) return list.length;
  for (const [i, q] of list.entries()) {
    await col.replaceOne(
      { question_id: questionId(topic, i) },
      {
        question_id: questionId(topic, i),
        topic: bankTopic(topic),
        question_text: q.text,
        options: q.options,
        correct: q.correct,
        explanation: q.why,
        tip: q.tip,
      },
      { upsert: true }
    );
  }
  return list.length;
}

export async function seedAll(db) {
  let total = 0;
  for (const topic of Object.keys(PRACTICE_QUESTIONS)) {
    const list = PRACTICE_QUESTIONS[topic];
    for (const [i, q] of list.entries()) {
      await db.collection('practice_bank').replaceOne(
        { question_id: questionId(topic, i) },
        {
          question_id: questionId(topic, i),
          topic,
          question_text: q.text,
          options: q.options,
          correct: q.correct,
          explanation: q.why,
          tip: q.tip,
        },
        { upsert: true }
      );
      total += 1;
    }
  }
  return total;
}

// What the browser may see. The answer key is never included.
function publicItem(item, bank) {
  const q = bank[item.question_id];
  return {
    id: item.question_id,
    text: q.question_text,
    options: item.order.map((i) => q.options[i]),
    multi: q.correct.length > 1,
    answered: !!item.answered,
    hinted: !!item.hint_used,
    hidden: item.hidden || [], // option positions removed by a 50/50 hint
  };
}

function sessionView(session, bank) {
  const answered = session.items.filter((i) => i.answered).length;
  return {
    sessionId: session.session_id,
    topic: session.topic,
    total: session.items.length,
    answered,
    correctCount: session.items.filter((i) => i.correct).length,
    done: !!session.completed,
    scoreStart: session.score_start,
    scoreNow: session.score_now,
    level: session.level || null,
    questions: session.items.map((i) => publicItem(i, bank)),
  };
}

async function loadBank(db, ids) {
  const rows = await db.collection('practice_bank').find({ question_id: { $in: ids } }).toArray();
  return Object.fromEntries(rows.map((r) => [r.question_id, r]));
}

// Topic keys (as stored in a student's twin) that have practice questions.
export function practiceTopics() {
  return [...Object.keys(PRACTICE_QUESTIONS), ...Object.keys(TOPIC_ALIASES).filter((k) => PRACTICE_QUESTIONS[TOPIC_ALIASES[k]])];
}

// ---------- generated questions (topics that have a lecture knowledge base) ----------
const TIP_OF_FORM = { classify: 'concept', describe: 'concept', odd_one_out: 'not', select_all: 'multi' };
const DAY = 24 * 3600 * 1000;

// Topic keys that build their quiz from the lecture knowledge base. Other topics use the authored question bank.
export const generatedTopics = () => Object.keys(LKBS);
const lkbFor = (topic) => LKBS[bankTopic(topic)] || null;

// What the twin knows about each concept: right and wrong counts and the last time it was asked,
// read from this student's earlier finished answers in this topic.
function conceptHistory(past) {
  const evidence = {}, lastSeen = {};
  for (const s of past) {
    for (const i of s.items) {
      if (!i.concept || !i.answered) continue;
      const e = (evidence[i.concept] ||= { right: 0, wrong: 0 });
      if (i.correct) e.right++; else e.wrong++;
      lastSeen[i.concept] = Math.max(lastSeen[i.concept] || 0, new Date(s.started_at).getTime());
    }
  }
  return { evidence, lastSeen };
}

// Behaviour flags from how the student has been answering (see behaviourService) and from hint use.
async function behaviourFlags(db, studentId, past) {
  let pattern = 'Not enough yet';
  try { pattern = (await getBehaviour(db, studentId)).pattern; } catch { /* behaviour is optional */ }
  const recent = past.flatMap((s) => s.items).filter((i) => i.answered).slice(-10);
  const hintShare = recent.length >= 5 ? recent.filter((i) => i.hint_used).length / recent.length : 0;
  return { guessing: pattern === 'Guessing' || pattern === 'Rushing', hintHeavy: hintShare >= 0.4, pattern };
}

// Build the questions of one quiz from the knowledge base and store them like bank questions, so the hint,
// answer and feedback code works the same for generated and authored questions.
async function generateSession(db, lkb, { sessionId, level, past, studentId, count }) {
  const { evidence, lastSeen } = conceptHistory(past);
  const behaviour = await behaviourFlags(db, studentId, past);
  const due = Object.keys(lastSeen).filter((id) => Date.now() - lastSeen[id] > 7 * DAY);
  const levels = shuffle(Object.entries(mixFor(level, count)).flatMap(([lv, n]) => Array(n).fill(lv)));
  let state = { level, evidence, due, behaviour, recent: [] };
  const items = [], usedTexts = new Set(), usedConcepts = [];
  for (let k = 0; k < count; k++) {
    // Try another seed if the same question text is already in this quiz (small knowledge bases repeat wording).
    let item;
    for (let attempt = 0; attempt < 25; attempt++) {
      item = nextItem(lkb, { ...state, level: levels[k], last: null, recent: usedConcepts }, seedFrom(`${sessionId}:${k}:${attempt}`));
      if (!usedTexts.has(item.text)) break;
    }
    usedTexts.add(item.text);
    usedConcepts.push(item.concept);
    const id = `GQ-${sessionId.slice(0, 8)}-${k + 1}`;
    await db.collection('practice_bank').replaceOne(
      { question_id: id },
      {
        question_id: id, topic: lkb.topic, question_text: item.text, options: item.options, correct: item.correct,
        explanation: item.why, tip: TIP_OF_FORM[item.form], generated: true, concept: item.concept, form: item.form,
        level: item.level, source: item.source, seed: item.seed, reason: item.reason, behaviour: behaviour.pattern,
      },
      { upsert: true }
    );
    items.push({ question_id: id, difficulty: item.level, concept: item.concept, form: item.form, reason: item.reason, generated: true });
  }
  return { items, behaviour };
}

const REASON_TEXT = {
  weak: 'You got this idea wrong before.',
  review: 'It is time to review this idea.',
  coverage: 'This covers an idea you have not practised much.',
  remedial: 'A fresh look at an idea you missed.',
};
export const reasonText = (r) => REASON_TEXT[r] || null;

export async function startSession(db, studentId, topic) {
  const state = await db.collection('mastery_state').findOne({ student_id: studentId });
  if (!state || !state.diagnostic_completed) throw httpError(409, 'Complete the diagnostic test first');
  const entry = state.mastery[topic];
  if (!entry) throw httpError(404, `Unknown topic: ${topic}`);

  let lkb = lkbFor(topic);
  // The authored bank is always seeded, so a topic can fall back to it if generating ever fails.
  const bankCount = await seedTopic(db, topic);
  if (!lkb && bankCount === 0) throw httpError(404, 'There are no practice questions for this topic yet');
  const count = lkb ? QUESTIONS_PER_SESSION : bankCount;

  const past = await db.collection('practice_sessions').find({ student_id: studentId, topic }).toArray();

  // Carry on with an unfinished session instead of starting a new one.
  // If two open sessions ever exist (for example a double click), keep the newest and close the rest.
  const opens = past.filter((s) => !s.completed).sort((a, b) => new Date(b.started_at) - new Date(a.started_at));
  for (const stale of opens.slice(1)) {
    stale.completed = true;
    stale.abandoned = true;
    await db.collection('practice_sessions').replaceOne({ session_id: stale.session_id }, stale);
  }
  const open = opens[0];
  if (open) {
    const bank = await loadBank(db, open.items.map((i) => i.question_id));
    return sessionView(open, bank);
  }

  // Level: from the twin's score for the topic, moved one step by the result of the last finished quiz.
  const finished = past.filter((s) => s.completed && !s.abandoned).sort((a, b) => new Date(b.started_at) - new Date(a.started_at));
  const lastRatio = finished[0] ? finished[0].items.filter((i) => i.correct).length / finished[0].items.length : undefined;
  const level = nextLevel(entry.score, lastRatio);
  const sessionId = randomUUID();

  let items, mix;
  if (lkb) {
    // Questions are built now from the lecture knowledge base, for this student.
    try {
      const gen = await generateSession(db, lkb, { sessionId, level, past, studentId, count });
      mix = mixFor(level, count);
      items = gen.items.map((g) => ({ ...g, order: shuffle([0, 1, 2, 3]), answered: false }));
    } catch (err) {
      // Never leave a student without a quiz: use the authored bank instead.
      console.warn(`C1 question generation failed for ${topic}, using the authored bank: ${err.message}`);
      lkb = null;
    }
  }
  if (!lkb) {
    // Authored bank: pick the questions this student has seen least recently, then match them to his level.
    const lastSeen = {};
    for (const s of past) for (const i of s.items) lastSeen[i.question_id] = Math.max(lastSeen[i.question_id] || 0, new Date(s.started_at).getTime());
    if (bankCount === 0) throw httpError(404, 'There are no practice questions for this topic yet');
    const written = PRACTICE_QUESTIONS[bankTopic(topic)] || [];
    const pool = written.map((q, i) => ({ id: questionId(topic, i), q, lastSeen: lastSeen[questionId(topic, i)] || 0 }));
    mix = mixFor(level, Math.min(QUESTIONS_PER_SESSION, bankCount));
    items = shuffle(pickQuestions(pool, mix)).map((c) => ({
      question_id: c.id,
      difficulty: c.difficulty,
      order: shuffle([0, 1, 2, 3].slice(0, OPTIONS_PER_QUESTION)), // order the options are shown in
      answered: false,
    }));
  }

  const session = {
    session_id: sessionId,
    student_id: studentId,
    topic,
    started_at: new Date(),
    score_start: entry.score,
    score_now: entry.score,
    level,
    mix,
    generated: !!lkb,
    completed: false,
    items,
  };
  await db.collection('practice_sessions').insertOne(session);
  const bank = await loadBank(db, session.items.map((i) => i.question_id));
  return sessionView(session, bank);
}

// 50/50 hint: removes two wrong options. Only for single-answer questions, once per question.
// The answer then counts less toward the twin (hint_used halves the gain).
export async function useHint(db, studentId, input) {
  const { sessionId, questionId: qid } = input;
  const session = await db.collection('practice_sessions').findOne({ session_id: sessionId, student_id: studentId });
  if (!session) throw httpError(404, 'Practice session not found');
  const item = session.items.find((i) => i.question_id === qid);
  if (!item) throw httpError(404, 'That question is not part of this session');
  if (item.answered) throw httpError(409, 'This question is already answered');
  const bank = await loadBank(db, [qid]);
  const q = bank[qid];
  if (!q) throw httpError(404, 'Question not found');
  if (q.correct.length !== 1) throw httpError(400, 'Hints are only available for single-answer questions');
  if (!item.hint_used) {
    const wrongShown = item.order.map((orig, d) => (q.correct.includes(orig) ? -1 : d)).filter((d) => d >= 0);
    item.hidden = shuffle(wrongShown).slice(0, 2).sort();
    item.hint_used = true;
    await db.collection('practice_sessions').replaceOne({ session_id: sessionId }, session);
  }
  return { hidden: item.hidden };
}

const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
const letters = (idxs) => idxs.map((i) => 'ABCD'[i]);

export async function answerQuestion(db, studentId, input, aiUrl) {
  const { sessionId, questionId: qid } = input;
  const session = await db.collection('practice_sessions').findOne({ session_id: sessionId, student_id: studentId });
  if (!session) throw httpError(404, 'Practice session not found');
  const item = session.items.find((i) => i.question_id === qid);
  if (!item) throw httpError(404, 'That question is not part of this session');
  if (item.answered) throw httpError(409, 'This question is already answered');

  const selected = Array.isArray(input.selected) ? input.selected : [];
  const valid =
    selected.length >= 1 &&
    selected.length <= OPTIONS_PER_QUESTION &&
    new Set(selected).size === selected.length &&
    selected.every((n) => Number.isInteger(n) && n >= 0 && n < OPTIONS_PER_QUESTION);
  if (!valid) throw httpError(400, 'Choose at least one answer');
  if (selected.some((d) => (item.hidden || []).includes(d))) throw httpError(400, 'That option was removed by the hint');

  const bank = await loadBank(db, [qid]);
  const q = bank[qid];
  if (!q) throw httpError(404, 'Question not found');

  // The browser sends positions as shown. Map them back to the original option numbers.
  const picked = selected.map((d) => item.order[d]);
  const isCorrect = sameSet(picked, q.correct);
  const found = picked.filter((p) => q.correct.includes(p)).length;
  const wrongPicked = picked.length - found;
  const correctDisplay = item.order.map((orig, d) => (q.correct.includes(orig) ? d : -1)).filter((d) => d >= 0);

  const timeSec = Math.min(600, Math.max(1, Math.round(Number(input.timeSec) || 30)));
  // How many times the student left the quiz tab for a while during this question, and for how long.
  const tabLeaves = Math.min(50, Math.max(0, Math.round(Number(input.tabLeaves) || 0)));
  const awaySec = Math.min(3600, Math.max(0, Math.round(Number(input.awaySec) || 0)));
  const result = await recordEvent(
    db,
    {
      studentId,
      topic: session.topic,
      correct: isCorrect,
      hintUsed: !!item.hint_used,
      timeSec,
      tabLeaves,
      awaySec,
      questionId: qid,
      sessionId,
      newSession: !session.items.some((i) => i.answered), // only the first answer starts a practice session
    },
    aiUrl
  );

  item.answered = true;
  item.selected = selected;
  item.correct = isCorrect;
  item.found = found;
  item.time_sec = timeSec;
  item.tab_leaves = tabLeaves;
  item.away_sec = awaySec;
  session.score_now = result.scoreAfter;
  if (session.items.every((i) => i.answered)) {
    session.completed = true;
    session.completed_at = new Date();
  }
  await db.collection('practice_sessions').replaceOne({ session_id: sessionId }, session);

  return {
    correct: isCorrect,
    found,
    totalCorrect: q.correct.length,
    wrongPicked,
    correctIndexes: correctDisplay,
    correctLetters: letters(correctDisplay),
    explanation: q.explanation,
    tip: TIPS[q.tip] || TIPS.concept,
    generated: !!q.generated,
    source: q.generated ? q.source : null,
    reason: q.generated ? reasonText(q.reason) : null,
    afterForgetting: result.afterForgetting,
    scoreAfter: result.scoreAfter,
    gainWeight: result.gainWeight,
    hintUsed: !!item.hint_used,
    tabLeaves,
    session: {
      answered: session.items.filter((i) => i.answered).length,
      total: session.items.length,
      correctCount: session.items.filter((i) => i.correct).length,
      done: session.completed,
      scoreStart: session.score_start,
      scoreNow: session.score_now,
    },
  };
}
