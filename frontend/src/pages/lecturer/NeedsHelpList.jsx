import { useMemo, useState } from 'react';
import Avatar from '../../components/ui/Avatar.jsx';
import { prettyTopic } from '../../utils/topics.js';
import './needshelp.css';

const DAY_MS = 24 * 60 * 60 * 1000;

// What a lecturer can do for each kind of reason the exam-risk model gives.
// The message is a friendly draft the lecturer can copy and send, edit freely.
const ACTIONS = {
  mastery: {
    label: 'Low scores',
    title: 'Reteach the weak topics',
    text: (p) => `Revisit ${p.topic || 'their weakest topics'} in the next session and set a short practice set on it.`,
    message: (p) => `Hi ${p.first}, I noticed ${p.topic || 'a few topics'} is still tricky. Let's go through it together. I can share a short practice set, and a quick help session this week if you would like one.`,
  },
  engagement: {
    label: 'Low practice',
    title: 'Nudge them to practise',
    text: () => 'Send a friendly reminder and suggest about 10 minutes of practice a day.',
    message: (p) => `Hi ${p.first}, it has been a while since your last practice. Even 10 minutes a day${p.topic ? ` on ${p.topic}` : ''} helps a lot. Open your learning twin and it will show you what to review first.`,
  },
  behaviour: {
    label: 'Rushed answers',
    title: 'Coach slower, careful answers',
    text: () => 'Answers look rushed, guessed or interrupted. Encourage reading each question fully and staying on the page.',
    message: (p) => `Hi ${p.first}, try taking a little more time on each question and staying on the page while you answer. It makes your results much more accurate. I am happy to help if anything is unclear.`,
  },
  general: {
    label: 'Needs a check-in',
    title: 'Check in with them',
    text: (p) => `Ask how the course is going${p.topic ? ` and offer help with ${p.topic}` : ''}.`,
    message: (p) => `Hi ${p.first}, just checking in to see how the course is going. If anything${p.topic ? `, especially ${p.topic},` : ''} feels difficult, tell me and we can sort it out together.`,
  },
};

const ICONS = {
  mastery: <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v14H5.5A1.5 1.5 0 0 0 4 19.5v-14ZM20 5.5A1.5 1.5 0 0 0 18.5 4H13v14h5.5a1.5 1.5 0 0 1 1.5 1.5v-14Z" />,
  engagement: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm.75 4.5v4.44l3.03 1.8-.76 1.28-3.77-2.24V7.5h1.5Z" />,
  behaviour: <path d="M12 5c-5 0-8.5 4.4-9.5 7 1 2.6 4.5 7 9.5 7s8.5-4.4 9.5-7c-1-2.6-4.5-7-9.5-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  general: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm1 13h-2v-2h2v2Zm0-4h-2V7h2v5Z" />,
};

const Icon = ({ kind }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">{ICONS[kind]}</svg>
);

const shortDate = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const daysAgo = (iso) => Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / DAY_MS));
const agoText = (d) => (d === 0 ? 'today' : d === 1 ? 'yesterday' : `${d} days ago`);

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function PersonCard({ p, rank }) {
  const [copied, setCopied] = useState('');
  const high = p.risk === 'High';
  const kind = ACTIONS[p.reasonKey] ? p.reasonKey : 'general';
  const act = ACTIONS[kind];
  const topic = p.weakest ? prettyTopic(p.weakest) : '';
  const ctx = { first: (p.name || 'there').split(' ')[0], topic };
  const idle = p.lastActive ? daysAgo(p.lastActive) : null;

  const copy = async (what, text) => {
    const ok = await copyText(text);
    setCopied(ok ? what : 'blocked');
    setTimeout(() => setCopied(''), 2200);
  };
  const subject = 'Checking in on your learning';
  const mailto = p.email ? `mailto:${p.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(act.message(ctx))}` : null;

  return (
    <li className={`nh-card ${high ? 'high' : 'mid'}`}>
      <div className="nh-top">
        <span className="nh-av"><Avatar name={p.name} size={44} /><b>{rank}</b></span>
        <div className="nh-id">
          <strong title={p.name}>{p.name}</strong>
          <span>{p.semester && <em className="nh-sem">{p.semester}</em>}</span>
          {p.email && <a className="nh-mail" href={`mailto:${p.email}`} title={p.email}>{p.email}</a>}
        </div>
        <span className={`nh-pill ${high ? 'high' : 'mid'}`}>{high ? 'High risk' : 'Medium risk'}</span>
      </div>

      <div className="nh-meter" role="img" aria-label={`Current level ${p.level} percent`}>
        <div className="nh-meter-row"><span>Current level</span><b>{p.level}%</b></div>
        <div className="nh-track"><i style={{ width: `${Math.max(3, p.level)}%` }} /></div>
      </div>

      <dl className="nh-facts">
        <div>
          <dt>Weakest topic</dt>
          <dd>{topic || 'Not enough data yet'}</dd>
        </div>
        <div>
          <dt>Last active</dt>
          <dd>{p.lastActive ? <>{shortDate(p.lastActive)} <small className={idle >= 14 ? 'old' : ''}>({agoText(idle)})</small></> : 'No practice yet'}</dd>
        </div>
      </dl>

      <div className={`nh-why ${kind}`} title="The biggest driver of this student's risk, from the exam-risk model">
        <Icon kind={kind} />
        <span><b>Why flagged:</b> {p.reason || act.label}</span>
      </div>

      <div className="nh-act">
        <div>
          <strong>{act.title}</strong>
          <p>{act.text(ctx)}</p>
        </div>
        <div className="nh-btns" aria-live="polite">
          {mailto && <a className="nh-copy solid" href={mailto}>Email student</a>}
          <button type="button" className="nh-copy" onClick={() => copy('msg', act.message(ctx))}>{copied === 'msg' ? 'Message copied' : 'Copy message'}</button>
          {p.email && <button type="button" className="nh-copy" onClick={() => copy('mail', p.email)}>{copied === 'mail' ? 'Email copied' : 'Copy email'}</button>}
          {copied === 'blocked' && <small className="nh-warn">Copy was blocked by the browser</small>}
        </div>
      </div>
    </li>
  );
}

// Students the exam-risk model flags, with the reason and a suggested lecturer action for each.
export default function NeedsHelpList({ people }) {
  const [filter, setFilter] = useState('all');
  const high = people.filter((p) => p.risk === 'High').length;
  const mid = people.length - high;

  const shown = useMemo(
    () => people.filter((p) => filter === 'all' || (filter === 'high' ? p.risk === 'High' : p.risk !== 'High')),
    [people, filter],
  );

  const tabs = [
    { key: 'all', text: 'All', n: people.length },
    { key: 'high', text: 'High', n: high },
    { key: 'mid', text: 'Medium', n: mid },
  ];

  return (
    <div className="ci-attn nh">
      <div className="nh-head">
        <div>
          <h4>Students who may need help ({people.length})</h4>
          <p className="muted small">Flagged by the exam-risk model. Each card shows why, and what you can do.</p>
        </div>
        {people.length > 0 && (
          <div className="nh-tabs" role="tablist" aria-label="Filter by risk">
            {tabs.map((t) => (
              <button key={t.key} type="button" role="tab" aria-selected={filter === t.key} className={filter === t.key ? 'on' : ''} onClick={() => setFilter(t.key)}>
                {t.text} <span>{t.n}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {people.length === 0 && <p className="muted small">No student is marked at risk right now.</p>}

      <ul className="nh-grid">
        {shown.map((p, i) => <PersonCard key={`${p.name}-${i}`} p={p} rank={people.indexOf(p) + 1} />)}
      </ul>
    </div>
  );
}
