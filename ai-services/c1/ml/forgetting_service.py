"""Serves the forgetting half-life model to the app.

The backend sends one student's answer history. For every topic the student has practised this returns:
  half_life_days   how many days until the student's memory of the topic has faded by half (learned, per student and topic)
  retention_now    how much of the topic is still remembered now (1 = all of it)
  review_in_days   days until the memory has faded to 80% of what it was at the last practice (0 = review now)
The 80% rule is the same "review due" rule the study plan already uses, so the two can be compared directly.
If the model file is missing the function returns an empty result and the study plan keeps using its own rule.
"""
import json
import math
import os

import numpy as np
import pandas as pd

from .features import build

_PARAMS = None
_COLUMNS = ["day", "topic", "module", "source", "session_id", "q_in_session", "question_type",
            "correct", "time_sec", "hint_used", "tab_leaves"]


def _model():
    global _PARAMS
    if _PARAMS is None:
        path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "models", "forgetting_halflife.json")
        with open(path) as f:
            _PARAMS = json.load(f)
    return _PARAMS


def half_life(model, feats):
    """feats: dict of the raw numbers for one student and topic. Returns (ability, half-life days, keep, guess)."""
    p = np.array(model["params"], dtype=float)
    na, nh = len(model["ability"]), len(model["half"])
    b0, b, w0, w, guess, keep = p[0], p[1:1 + na], p[1 + na], p[2 + na:2 + na + nh], p[-2], p[-1]
    c = model["centres"]
    level = (feats["succ"] + 1) / (feats["n_prev"] + 2)
    a_x = {"level_c": level - c["level"], "stu_acc_c": feats["stu_acc"] - c["stu_acc"], "topic_prior_c": feats["topic_prior"] - c["topic_prior"],
           "ema_c": feats["ema"] - c["ema"], "mod_acc_c": feats["mod_acc"] - c["mod_acc"]}
    h_x = {"log_sessions": math.log1p(feats["n_sessions"]), "stu_acc_c": a_x["stu_acc_c"], "topic_prior_c": a_x["topic_prior_c"],
           "stu_fast_c": feats["stu_fast"] - c["stu_fast"], "stu_hint_c": feats["stu_hint"] - c["stu_hint"]}
    ability = 1.0 / (1.0 + math.exp(-(b0 + sum(wi * a_x[n] for wi, n in zip(b, model["ability"])))))
    h = math.exp(min(max(w0 + sum(wi * h_x[n] for wi, n in zip(w, model["half"])), math.log(0.5)), math.log(365.0)))
    return ability, h, float(keep), float(guess)


def review_timing(events: list, as_of_day: float) -> dict:
    """events: the same list the gradient boosting service takes. Returns {topic: {...}} for practised topics."""
    if not events:
        return {}
    model = _model()
    df = pd.DataFrame(events)
    for c in _COLUMNS:
        if c not in df.columns:
            raise ValueError(f"event field missing: {c}")
    df = df.sort_values("day", kind="stable").reset_index(drop=True)
    df["event_id"] = np.arange(len(df))
    df["student_id"] = "me"
    for c in ("correct", "hint_used", "tab_leaves"):
        df[c] = df[c].astype(int)
    day_now = max(float(as_of_day), float(df.day.max()))
    rows = build(df, {"me": day_now})
    q = rows[rows.is_query == 1]
    out = {}
    for r in q.itertuples(index=False):
        feats = r._asdict()
        feats["topic_prior"] = model["topic_prior"].get(r.topic, model["prior_default"])
        _, h, keep, _ = half_life(model, feats)
        gap = float(r.days_since)
        retention = keep + (1 - keep) * 2.0 ** (-gap / h)
        target = model["keep_score"]
        due = -h * math.log2((target - keep) / (1 - keep)) if target > keep else None   # None: never fades to 80%
        out[r.topic] = {
            "half_life_days": round(h, 1),
            "retention_now": round(float(retention), 3),
            "days_since_practice": round(gap, 1),
            "review_in_days": None if due is None else round(max(due - gap, 0.0), 1),
            "sessions": int(r.n_sessions),
        }
    return out
