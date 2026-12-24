"""Features for the exam-risk model (Component 1).

One student's answer history up to a chosen day becomes ONE row of 17 numbers in three groups.
The same function is used for training (train_risk.py) and in the app (services/risk/predictor.py),
so the model always sees exactly what it was trained on. Only answers up to `as_of_day` are used.

Group 1  MASTERY      how much the student knows
Group 2  ENGAGEMENT   how regularly and how recently the student practises (this is where forgetting shows up)
Group 3  BEHAVIOUR    how the student answers: fast guesses, hints, slow answers, leaving the tab

Each event is a dict with: day, topic, correct, hint_used, time_sec and (optional) tab_leaves.
"""
import math

import numpy as np

FLOOR, TAU = 0.35, 14.0          # the twin's forgetting rule (services/forgetting/decay.py)
FAST_SEC, SLOW_SEC, USUAL_SEC = 8.0, 120.0, 32.0

MASTERY = ["acc_overall", "acc_recent", "trend", "decayed_mastery", "weak_topic_share", "topics_covered"]
ENGAGEMENT = ["n_answers", "active_days", "days_since_active", "answers_per_active_day", "span_days"]
BEHAVIOUR = ["fast_share", "guess_share", "slow_share", "hint_rate", "time_ratio", "leave_share"]
FEATURES = MASTERY + ENGAGEMENT + BEHAVIOUR
GROUPS = {"mastery": MASTERY, "engagement": ENGAGEMENT, "behaviour": BEHAVIOUR}

# What a student with no answers looks like (used when nothing has been practised yet)
EMPTY = {f: 0.0 for f in FEATURES}
EMPTY.update(acc_overall=0.5, acc_recent=0.5)


def _smooth(correct, n):
    return (correct + 1.0) / (n + 2.0)


def risk_features(events, as_of_day):
    """events: list of dicts. Returns {feature: value} using only events with day <= as_of_day."""
    ev = [e for e in events if float(e["day"]) <= as_of_day]
    if not ev:
        return dict(EMPTY, days_since_active=float(as_of_day))
    ev.sort(key=lambda e: float(e["day"]))
    n = len(ev)
    ok = np.array([1.0 if e["correct"] else 0.0 for e in ev])
    days = np.array([float(e["day"]) for e in ev])
    secs = np.array([float(e.get("time_sec") or USUAL_SEC) for e in ev])
    hints = np.array([1.0 if e.get("hint_used") else 0.0 for e in ev])
    leaves = np.array([1.0 if (e.get("tab_leaves") or 0) > 0 else 0.0 for e in ev])
    fast = secs < FAST_SEC

    # --- mastery
    half = n // 2
    trend = 0.0
    if n >= 10:
        trend = float(ok[half:].mean() - ok[:half].mean())
    by_topic = {}
    for e, c, d in zip(ev, ok, days):
        t = by_topic.setdefault(e["topic"], [0.0, 0, d])
        t[0] += c
        t[1] += 1
        t[2] = max(t[2], d)
    faded, weak = [], 0
    for c, k, last in by_topic.values():
        acc = _smooth(c, k)
        faded.append(acc * (FLOOR + (1 - FLOOR) * math.exp(-max(as_of_day - last, 0.0) / TAU)))
        weak += acc < 0.5

    # --- engagement
    active = len(set(int(d) for d in days))
    return {
        "acc_overall": _smooth(ok.sum(), n),
        "acc_recent": _smooth(ok[-20:].sum(), len(ok[-20:])),
        "trend": trend,
        "decayed_mastery": float(np.mean(faded)),
        "weak_topic_share": weak / len(by_topic),
        "topics_covered": float(len(by_topic)),
        "n_answers": float(n),
        "active_days": float(active),
        "days_since_active": float(max(as_of_day - days.max(), 0.0)),
        "answers_per_active_day": n / active,
        "span_days": float(days.max() - days.min()),
        "fast_share": float(fast.mean()),
        "guess_share": float((fast & (ok == 0)).mean()),
        "slow_share": float((secs > SLOW_SEC).mean()),
        "hint_rate": float(hints.mean()),
        "time_ratio": float(np.mean(np.log(np.maximum(secs, 1.0) / USUAL_SEC))),
        "leave_share": float(leaves.mean()),
    }
