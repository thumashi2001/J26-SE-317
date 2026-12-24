import { useState } from 'react';
import { prettyTopic } from '../../utils/topics.js';
import Avatar from '../ui/Avatar.jsx';
import useCountUp from '../../hooks/useCountUp.js';
import './c1card.css';

const RISK = [
  { key: 'Low', text: 'Low risk', cls: 'low' },
  { key: 'Medium', text: 'Medium risk', cls: 'mid' },
  { key: 'High', text: 'High risk', cls: 'high' },
];

// Component 1 (Cognitive Digital Twin) summary for the administrator. Totals only, no student names or IDs.
// Other components: copy this file for your own card and add it to the admin dashboard.
const SEM = { Y3S1: 'Y3S1', Y3S2: 'Y3S2' };
const when = (iso) => new Date(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const SHOWN = 8;

function Tile({ icon, tone, value, suffix = '', of, label, none }) {
  const n = useCountUp(typeof value === 'number' ? value : null);
  return (
    <div className={`c1a-tile ${tone}`}>
      <span className="ico" aria-hidden="true">{icon}</span>
      <strong>{typeof value === 'number' ? `${Math.round(n)}${suffix}` : none}{of != null && <small> of {of}</small>}</strong>
      <span className="lbl">{label}</span>
    </div>
  );
}

// One row of the model comparison. 0.5 on the track is a coin flip, 1 is perfect.
function ScoreBar({ label, value, tone }) {
  return (
    <div className={`mm-row ${tone}`}>
      <span className="mm-lbl">{label}</span>
      <div className="mm-track" aria-hidden="true"><i style={{ '--w': `${Math.max(2, Math.min(100, value * 100))}%` }} /><b /></div>
      <span className="mm-val">{value}</span>
    </div>
  );
}

export default function C1Card({ data, error, active = null }) {
  const [all, setAll] = useState(false);
  if (error) return <div className="panel c1a"><h3>Cognitive Digital Twin</h3><p className="error" role="alert">{error}</p></div>;
  if (!data) return <div className="panel c1a skeleton" style={{ minHeight: 220 }} />;

  const riskTotal = RISK.reduce((a, r) => a + (data.risk[r.key] || 0), 0);
  const m = data.model;
  const others = data.otherModels || [];
  return (
    <section className="panel c1a" aria-labelledby="c1a-title">
      <div className="c1a-head">
        <h3 id="c1a-title">Cognitive Digital Twin</h3>
        <span className={`c1a-chip ${data.aiService}`}>AI service {data.aiService}</span>
      </div>

      <div className="c1a-tiles">
        <Tile icon={'\u{1F9ED}'} tone="t1" value={data.diagnosticDone} of={data.students} label="took the diagnostic" />
        <Tile icon={'\u{26A1}'} tone="t2" value={data.activeThisWeek} label="active this week" />
        <Tile icon={'\u{270D}\u{FE0F}'} tone="t3" value={data.answers.total} label={`practice answers (${data.answers.thisWeek} this week)`} />
        <Tile icon={'\u{1F4C8}'} tone="t4" value={data.averageLevel ? data.averageLevel.score : null} suffix="%" none="None yet" label={data.averageLevel ? `average level, ${data.averageLevel.label}` : 'no diagnostics yet'} />
      </div>

      <div className="c1a-active">
        <h4>Active this week ({active ? active.length : data.activeThisWeek})</h4>
        {active && active.length === 0 && <p className="muted small">No student has practised in the last 7 days.</p>}
        {active && active.length > 0 && (
          <>
            <ol className="c1a-people">
              {(all ? active : active.slice(0, SHOWN)).map((p, i) => (
                <li key={`${p.name}-${i}`}>
                  <span className="no">{i + 1}</span>
                  <Avatar name={p.name} src={p.avatar} size={36} />
                  <span className="who"><strong>{p.name}</strong>{p.semester && <em>{SEM[p.semester] || p.semester}</em>}</span>
                  <span className="num">{p.answersThisWeek} {p.answersThisWeek === 1 ? 'answer' : 'answers'}</span>
                  <span className="last">last on {when(p.lastActive)}</span>
                </li>
              ))}
            </ol>
            {active.length > SHOWN && (
              <button type="button" className="c1a-more" onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${active.length}`}</button>
            )}
          </>
        )}
      </div>

      <div className="c1a-cols">
        <div>
          <h4>Risk of falling behind</h4>
          {riskTotal === 0 ? <p className="muted small">No students with a diagnostic yet.</p> : (
            <>
              <div className="c1a-risk" role="img" aria-label={RISK.map((r) => `${data.risk[r.key]} ${r.text}`).join(', ')}>
                {RISK.map((r) => data.risk[r.key] > 0 && <span key={r.key} className={r.cls} style={{ flex: data.risk[r.key] }} />)}
              </div>
              <ul className="c1a-legend">
                {RISK.map((r) => <li key={r.key}><i className={r.cls} />{r.text}: <strong>{data.risk[r.key]}</strong></li>)}
              </ul>
            </>
          )}
        </div>
        <div>
          <h4>Weakest topics across students</h4>
          {data.weakestTopics.length === 0 ? <p className="muted small">Nothing to show yet.</p> : (
            <ul className="c1a-weak">
              {data.weakestTopics.map((t) => (
                <li key={t.topic}>
                  <span>{prettyTopic(t.topic)}</span>
                  <div className="bar" aria-hidden="true"><i style={{ width: `${Math.max(3, t.average)}%` }} /></div>
                  <b>{t.average}%</b>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="c1a-model">
        <div className="mm-copy">
          <span className="mm-tag"><i /> Trained model in use</span>
          {m ? (
            <>
              <h4>{m.name}</h4>
              <p>Predicts the chance that a student answers the next question correctly. Scores are AUC on students the model had not seen, where 0.5 is a coin flip. Trained on {m.trainedOn}.</p>
            </>
          ) : (
            <p>Training report not found on this server.</p>
          )}
        </div>
        {m && (
          <div className="mm-bars">
            <div className="mm-big"><strong>{m.score}</strong><span>AUC</span></div>
            <ScoreBar label={m.name} value={Number(m.score)} tone="hi" />
            <ScoreBar label="Rule-based twin" value={Number(m.ruleBasedScore)} tone="lo" />
            <ScoreBar label="Coin flip" value={0.5} tone="base" />
          </div>
        )}
      </div>

      {others.length > 0 && (
        <div className="c1a-others">
          <h4>Other trained models in use</h4>
          <ul>
            {others.map((o) => (
              <li key={o.name}>
                <div className="o-head"><strong>{o.name}</strong><span>{o.job}</span></div>
                <div className="o-score"><b>{o.score}</b><small>{o.measure}</small></div>
                <div className="o-base"><span>{o.baselineName}</span><b>{o.baseline}</b></div>
                <div className="o-where">Shown in: {o.where}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
