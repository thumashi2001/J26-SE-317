import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { startPractice, answerPractice, hintPractice } from '../../services/c1Api.js';
import Celebration from '../../components/Celebration.jsx';
import { prettyTopic } from '../../utils/topics.js';
import './practice.css';

const LETTERS = ['A', 'B', 'C', 'D'];
const QUIZ_SECONDS = 5 * 60; // time for the whole quiz
const WARN_AFTER = 4 * 60; // the timer turns red after 4 minutes (last minute)

const clock = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

// ["B"] -> "B", ["A","C"] -> "A and C", ["B","C","D"] -> "B, C and D"
const joinLetters = (l) => (l.length <= 1 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`);

export default function PracticePage() {
  const { topic } = useParams();
  const [state, setState] = useState({ status: 'loading' });
  const [session, setSession] = useState(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState([]);
  const [feedback, setFeedback] = useState(null); // set after the student checks an answer
  const [busy, setBusy] = useState(false);
  const [hintBusy, setHintBusy] = useState(false);
  const [error, setError] = useState('');
  const shownAt = useRef(Date.now());
  const startedFor = useRef(null);
  // Time spent away from this tab during the current question. Used only to judge how reliable the answer is.
  const away = useRef({ start: null, leaves: 0, ms: 0 });
  const answered = useRef(false);
  const [left, setLeft] = useState(QUIZ_SECONDS);
  const deadline = useRef(null);

  // Quiz clock: counts down from the moment the questions are shown.
  useEffect(() => {
    if (state.status !== 'ready') return undefined;
    const tick = () => setLeft(Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [state.status, session]);

  useEffect(() => {
    const leave = () => {
      if (!answered.current && away.current.start === null) away.current.start = Date.now();
    };
    const back = () => {
      const a = away.current;
      if (a.start === null) return;
      const ms = Date.now() - a.start;
      a.start = null;
      if (!answered.current && ms >= 2000) {
        a.leaves += 1; // short flickers under 2 seconds are ignored
        a.ms += ms;
      }
    };
    const onVisibility = () => (document.hidden ? leave() : back());
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', leave);
    window.addEventListener('focus', back);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', leave);
      window.removeEventListener('focus', back);
    };
  }, []);

  const resetAway = () => {
    away.current = { start: null, leaves: 0, ms: 0 };
    answered.current = false;
  };

  const begin = useCallback(async () => {
    setState({ status: 'loading' });
    setFeedback(null);
    setPicked([]);
    setError('');
    try {
      const s = await startPractice(topic);
      setSession(s);
      const firstOpen = s.questions.findIndex((q) => !q.answered);
      setIndex(firstOpen === -1 ? s.questions.length : firstOpen);
      shownAt.current = Date.now();
      deadline.current = Date.now() + QUIZ_SECONDS * 1000;
      setLeft(QUIZ_SECONDS);
      away.current = { start: null, leaves: 0, ms: 0 };
      answered.current = false;
      setState({ status: 'ready' });
    } catch (err) {
      setState({ status: 'error', message: err.message });
    }
  }, [topic]);

  // Start once per topic. React's development mode runs effects twice, which would start two sessions.
  useEffect(() => {
    if (startedFor.current === topic) return;
    startedFor.current = topic;
    begin();
  }, [topic, begin]);

  const back = <Link to={`/c1/topic/${topic}`} className="btn secondary back">&larr; Back to {prettyTopic(topic)}</Link>;

  if (state.status === 'loading') return <p className="muted">Getting your questions...</p>;
  if (state.status === 'error')
    return (
      <div>
        {back}
        <div className="panel">
          <h2>The quiz did not start</h2>
          <p className="error">{state.message}</p>
        </div>
      </div>
    );

  const total = session.questions.length;
  const locked = !!feedback;
  // time is up: the question on screen can still be read if it was just answered, otherwise the quiz ends
  const timeUp = left <= 0 && !locked;
  const finished = index >= total || timeUp;
  const q = finished ? null : session.questions[index];
  const answeredCount = Math.min(index, total);

  const useHint = async () => {
    setHintBusy(true);
    setError('');
    try {
      const res = await hintPractice({ sessionId: session.sessionId, questionId: q.id });
      setSession((s) => ({ ...s, questions: s.questions.map((x) => (x.id === q.id ? { ...x, hinted: true, hidden: res.hidden } : x)) }));
      setPicked((p) => p.filter((x) => !res.hidden.includes(x)));
    } catch (err) {
      setError(err.message);
    } finally {
      setHintBusy(false);
    }
  };

  const toggle = (i) => {
    if (locked || (q.hidden || []).includes(i)) return;
    if (q.multi) setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i].sort()));
    else setPicked([i]);
  };

  const check = async () => {
    setBusy(true);
    setError('');
    try {
      const timeSec = Math.max(1, Math.round((Date.now() - shownAt.current) / 1000));
      // close an open "away" period, then read the totals for this question
      if (away.current.start !== null) {
        const ms = Date.now() - away.current.start;
        away.current.start = null;
        if (ms >= 2000) {
          away.current.leaves += 1;
          away.current.ms += ms;
        }
      }
      const res = await answerPractice({
        sessionId: session.sessionId,
        questionId: q.id,
        selected: picked,
        timeSec,
        tabLeaves: away.current.leaves,
        awaySec: Math.round(away.current.ms / 1000),
      });
      answered.current = true;
      setFeedback(res);
      setSession((s) => ({ ...s, scoreNow: res.session.scoreNow, correctCount: res.session.correctCount }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const next = () => {
    setFeedback(null);
    setPicked([]);
    setIndex((i) => i + 1);
    shownAt.current = Date.now();
    resetAway();
  };

  // ---- summary
  if (finished) {
    const gained = Math.round((session.scoreNow - session.scoreStart) * 10) / 10;
    const complete = answeredCount >= total;
    const good = complete && session.correctCount / total >= 0.7; // 5 of 7 or better
    const perfect = complete && session.correctCount === total;
    return (
      <div>
        {good && <Celebration perfect={perfect} />}
        {back}
        <div className="quiz-head"><h1>{prettyTopic(topic)}</h1></div>
        <section className={'quiz-card quiz-summary' + (good ? ' celebrate' : '')} aria-live="polite">
          {good && (
            <div className="cele-banner">
              <span className="cele-emoji" aria-hidden="true">{perfect ? '\u{1F3C6}' : '\u{1F389}'}</span>
              <div>
                <strong>{perfect ? 'Perfect score!' : 'Great work!'}</strong>
                <span>{perfect ? 'You got every question right. Keep this up!' : 'You are getting stronger in this topic. Keep going!'}</span>
              </div>
            </div>
          )}
          <div className="quiz-big">{session.correctCount} of {answeredCount < total ? answeredCount : total}</div>
          <p className="muted">questions fully correct</p>
          {answeredCount < total && (
            <p className="fb-away" role="status">Time is up. You answered {answeredCount} of {total} questions. The rest were not counted. Practise again to carry on with them.</p>
          )}
          <div className="quiz-change">
            <div><span className="muted small">Topic score before</span><strong>{Math.round(session.scoreStart)}%</strong></div>
            <span className="arrow" aria-hidden="true">&rarr;</span>
            <div><span className="muted small">Topic score now</span><strong>{Math.round(session.scoreNow)}%</strong></div>
          </div>
          <p>
            {gained > 0
              ? `Your score went up by ${Math.abs(gained)} points. Practise again in a few days to keep it from fading.`
              : gained < 0
              ? 'Your score went down this time. Read the explanations again and try another session.'
              : 'Your score stayed the same this time.'}
          </p>
          <div className="quiz-actions">
            <button type="button" className="btn" onClick={begin}>Practise again</button>
            <Link className="btn secondary" to={`/c1/topic/${topic}`}>See my score chart</Link>
          </div>
        </section>
      </div>
    );
  }

  // ---- question
  const rightSet = feedback ? feedback.correctIndexes : [];
  const headline = !feedback
    ? ''
    : feedback.correct
    ? 'Correct'
    : feedback.found > 0 && q.multi
    ? `Partly right: you found ${feedback.found} of ${feedback.totalCorrect}`
    : 'Not quite';
  const tone = !feedback ? '' : feedback.correct ? 'good' : feedback.found > 0 ? 'part' : 'bad';

  return (
    <div>
      {back}
      <div className="quiz-head">
        <h1>{prettyTopic(topic)}</h1>
        {session.level && (
          <span className={`quiz-level quiz-level-${session.level.toLowerCase()}`} title="Questions are chosen for your level on this topic">
            Your level: {session.level}
          </span>
        )}
      </div>

      <div className="quiz-progress">
        <div className="quiz-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax={total} aria-valuenow={index + (locked ? 1 : 0)}>
          <span style={{ width: `${((index + (locked ? 1 : 0)) / total) * 100}%` }} />
        </div>
        <div className="quiz-progress-text">Question {index + 1} of {total}</div>
      </div>
      <div className="quiz-timer-row">
        <span className={`quiz-timer${QUIZ_SECONDS - left >= WARN_AFTER ? ' warn' : ''}`} role="timer" aria-label="Time left for this quiz">
          <span aria-hidden="true">{QUIZ_SECONDS - left >= WARN_AFTER ? '\u26A0' : '\u23F1'}</span> {clock(left)}
        </span>
        {QUIZ_SECONDS - left >= WARN_AFTER && <span className="quiz-timer-msg" role="status">Less than 1 minute left</span>}
      </div>
      <p className="quiz-note">
        This practice is for you. Answer on your own so your plan is true. We note when you leave this tab, and those answers count a little less.
      </p>

      <section
        className="quiz-card"
        aria-labelledby="q-text"
        onCopy={(e) => e.preventDefault()}
        onCut={(e) => e.preventDefault()}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        <span className="quiz-kind">{q.multi ? 'Select one or more' : 'Select one'}</span>
        <p id="q-text" className="quiz-question">{q.text}</p>

        <ul className="quiz-options">
          {q.options.map((text, i) => {
            const isPicked = picked.includes(i);
            const isRight = rightSet.includes(i);
            const removed = (q.hidden || []).includes(i);
            let cls = 'quiz-opt';
            if (removed) cls += ' removed';
            if (q.multi) cls += ' multi';
            if (locked) cls += ' locked';
            if (!locked && isPicked) cls += ' picked';
            let tag = '';
            if (removed) {
              tag = 'Removed by hint';
            } else if (locked && isRight) {
              cls += ' right';
              tag = isPicked ? 'Correct, you chose it' : 'Correct answer, you missed it';
              if (!isPicked) cls += ' missed';
            } else if (locked && isPicked) {
              cls += ' wrong';
              tag = 'Not correct';
            }
            return (
              <li key={i}>
                <label className={cls}>
                  <input
                    type={q.multi ? 'checkbox' : 'radio'}
                    name={`q-${q.id}`}
                    checked={isPicked}
                    disabled={locked || removed}
                    onChange={() => toggle(i)}
                  />
                  <span className="quiz-letter" aria-hidden="true">{LETTERS[i]}</span>
                  <span className="quiz-text"><span className="sr-only">Option {LETTERS[i]}: </span>{text}</span>
                  {tag && <span className="quiz-tag">{removed ? '\u2212 ' : isRight ? '✓ ' : '✗ '}{tag}</span>}
                </label>
              </li>
            );
          })}
        </ul>

        {!q.multi && !locked && (
          <div className="hint-row">
            {q.hinted ? (
              <span className="hint-used">&#x1F4A1; Hint used: two wrong options were removed. This answer will raise your score about half as much.</span>
            ) : (
              <>
                <button type="button" className="btn secondary hint-btn" onClick={useHint} disabled={hintBusy}>
                  <span aria-hidden="true">&#x1F4A1;</span> 50/50 hint
                </button>
                <span className="muted small">Removes two wrong options. A correct answer then raises your score about half as much.</span>
              </>
            )}
          </div>
        )}

        {error && <p className="error" role="alert">{error}</p>}

        {!locked && (
          <div className="quiz-actions">
            <button type="button" className="btn" disabled={picked.length === 0 || busy} onClick={check}>
              {busy ? 'Checking...' : 'Check answer'}
            </button>
            {picked.length === 0 && <p className="muted small">{q.multi ? 'Choose at least one answer.' : 'Choose an answer.'}</p>}
          </div>
        )}

        {locked && (
          <div className={`feedback ${tone}`} role="status" aria-live="polite">
            <h3>{headline}</h3>
            <p><strong>Correct answer: {joinLetters(feedback.correctLetters)}</strong></p>
            <div className="fb-label">Why</div>
            <p>{feedback.explanation}</p>
            <div className="fb-label">How to tackle this type of question</div>
            <p className="fb-tip">{feedback.tip}</p>
            {feedback.generated && (
              <p className="fb-away">
                Made for you from the lecture notes ({(feedback.source || []).filter((x) => !x.startsWith('bank')).join(', ')}).
                {feedback.reason ? ` ${feedback.reason}` : ''}
              </p>
            )}
            {feedback.tabLeaves > 0 && (
              <p className="fb-away">
                You left this tab {feedback.tabLeaves === 1 ? 'once' : `${feedback.tabLeaves} times`} during this question, so this answer counts a little less toward your confidence score.
              </p>
            )}
            {feedback.hintUsed && <p className="fb-away">You used the hint, so this answer counts about half toward your score.</p>}
            {feedback.correct && feedback.gainWeight < 1 && (
              <p className="fb-away">This correct answer raised your score by less than usual, because you left the tab or answered very fast.</p>
            )}
            <div className="quiz-actions">
              <button type="button" className="btn" onClick={next}>
                {index + 1 >= total ? 'See my result' : 'Next question'}
              </button>
              <span className="muted small">
                Topic score now {Math.round(feedback.scoreAfter)}%
              </span>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
