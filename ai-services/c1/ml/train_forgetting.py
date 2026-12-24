"""Forgetting half-life model (Component 1): how fast does THIS student forget THIS topic?

Idea (half-life regression, Settles and Meeder 2016): memory fades by half every `h` days, and `h` is learned
from the student's history instead of being fixed by hand.

    chance of a correct answer after a gap of d days
        = guess + (ability - guess) x ( keep + (1 - keep) x 2^(-d / h) )

    ability  how well the student knows the topic when fresh. Learned from the student's accuracy, the topic's
             difficulty and the history on the topic (a small logistic part of the model)
    guess    the chance of being right with no knowledge (learned, one value for everyone)
    keep     the share of knowledge that never fades (learned, one value for everyone)
    h        the half-life in days = exp(w . x), where x describes the student and the topic (learned weights w)

Each example is the FIRST answer of a practice quiz on a topic, after a gap of at least half a day, and whether
it was right. Fitted with scipy (L-BFGS-B) on training students, tuned on validation students, judged on test
students (same split as every other model).

Fair comparison: every variant below learns its own "ability" part in exactly the same way. Only the forgetting
part differs:
    learned half-life          h from the student and topic (this model)
    one shared half-life       a single h for everybody
    app rule                   the twin's fixed rule: stability 14 days x (1 + 0.6 x sessions), keeps 35%
    no forgetting              memory never fades

Run:  python train_forgetting.py     Out: models/forgetting_halflife.json, "forgetting" section of reports/results.json
"""
import json
import os
import time

import numpy as np
import pandas as pd
from scipy.optimize import minimize
from sklearn.metrics import log_loss, roc_auc_score

from features import build
from split import SEED, student_split

HERE = os.path.dirname(os.path.abspath(__file__))
D = lambda f: os.path.join(HERE, "data", f)
M = lambda f: os.path.join(HERE, "models", f)
R = lambda f: os.path.join(HERE, "reports", f)

MIN_GAP = 0.5                                   # days; shorter gaps are the same study session, not forgetting
ABILITY = ["level_c", "stu_acc_c", "topic_prior_c", "ema_c", "mod_acc_c"]
HALF = ["log_sessions", "stu_acc_c", "topic_prior_c", "stu_fast_c", "stu_hint_c"]
GUESS_BOUNDS, KEEP_BOUNDS = (0.10, 0.35), (0.0, 0.80)
RULE_BASE, RULE_GAIN, RULE_FLOOR = 14.0, 0.6, 0.35   # the app's current rule (services/forgetting/decay.py)
KEEP_SCORE = 0.8                                # "review due" = memory keeps 80% of what it was (same as the study plan)
LN2 = float(np.log(2.0))


def design(df, centres):
    """The numbers that describe each example, centred so the first weight is the typical value."""
    level = (df.succ + 1) / (df.n_prev + 2)
    cols = {
        "level_c": level - centres["level"], "stu_acc_c": df.stu_acc - centres["stu_acc"],
        "topic_prior_c": df.topic_prior - centres["topic_prior"], "ema_c": df.ema - centres["ema"],
        "mod_acc_c": df.mod_acc - centres["mod_acc"], "log_sessions": np.log1p(df.n_sessions),
        "stu_fast_c": df.stu_fast - centres["stu_fast"], "stu_hint_c": df.stu_hint - centres["stu_hint"],
    }
    x = pd.DataFrame(cols)
    return x[ABILITY].values, x[HALF].values


def unpack(p):
    na, nh = len(ABILITY), len(HALF)
    return p[0], p[1:1 + na], p[1 + na], p[2 + na:2 + na + nh], p[-2], p[-1]   # b0, b, w0, w, guess, keep


def predict(p, A, H, gap, sessions, mode):
    b0, b, w0, w, guess, keep = unpack(p)
    ability = 1.0 / (1.0 + np.exp(-(b0 + A @ b)))
    if mode == "none":
        retained, h = 1.0, np.full(len(gap), np.inf)
    elif mode == "rule":
        h = RULE_BASE * (1 + RULE_GAIN * sessions) * LN2          # same curve as the app, written as a half-life
        retained = RULE_FLOOR + (1 - RULE_FLOOR) * 2.0 ** (-gap / h)
    else:
        z = w0 + (H @ w if mode == "learned" else 0.0)
        h = np.exp(np.clip(z, np.log(0.5), np.log(365.0)))
        retained = keep + (1 - keep) * 2.0 ** (-gap / h)
    return np.clip(guess + (ability - guess) * retained, 0.02, 0.98), h


def fit(A, H, gap, sessions, y, mode, l2):
    na, nh = len(ABILITY), len(HALF)
    bounds = [(-6, 6)] + [(-8, 8)] * na + [(np.log(1.0), np.log(120.0))] + [(-3, 3)] * nh + [GUESS_BOUNDS, KEEP_BOUNDS]
    x0 = np.array([-0.3] + [0.0] * na + [np.log(8.0)] + [0.0] * nh + [0.2, 0.3])
    if mode == "rule":
        bounds[-1] = (RULE_FLOOR, RULE_FLOOR)                       # not used, kept fixed
    if mode in ("none", "rule", "shared"):
        for i in range(2 + na, 2 + na + nh):
            bounds[i] = (0.0, 0.0)
        if mode != "shared":
            bounds[1 + na] = (np.log(8.0), np.log(8.0))             # not used

    def loss(p):
        pr, _ = predict(p, A, H, gap, sessions, mode)
        reg = l2 * (np.sum(p[1:1 + na] ** 2) + np.sum(p[2 + na:2 + na + nh] ** 2)) / len(y)
        return -np.mean(y * np.log(pr) + (1 - y) * np.log(1 - pr)) + reg

    return minimize(loss, x0, method="L-BFGS-B", bounds=bounds).x


def main():
    t0 = time.time()
    ev = pd.read_csv(D("synthetic_events.csv"))
    stu = pd.read_csv(D("synthetic_students.csv"))
    rows = build(ev, {s: 60.0 for s in stu.student_id})
    rows = rows[(rows.is_query == 0) & (rows.source == "quiz") & (rows.q_in_session == 0) & (rows.days_since >= MIN_GAP) & (rows.days_since < 59)]
    split = student_split(stu.student_id)
    rows = rows.assign(split=rows.student_id.map(lambda s: "train" if s in split["train"] else "val" if s in split["val"] else "test"))
    ev_tr = ev[ev.student_id.isin(split["train"])]
    prior = ev_tr.groupby("topic").correct.mean()             # topic difficulty, from training students only
    rows["topic_prior"] = rows.topic.map(prior).fillna(ev_tr.correct.mean())
    tr, va, te = (rows[rows.split == k] for k in ("train", "val", "test"))
    print(f"examples: train {len(tr)}, val {len(va)}, test {len(te)} ({time.time() - t0:.0f}s)")

    centres = dict(level=float(((tr.succ + 1) / (tr.n_prev + 2)).mean()), stu_acc=float(tr.stu_acc.mean()), topic_prior=float(tr.topic_prior.mean()),
                   ema=float(tr.ema.mean()), mod_acc=float(tr.mod_acc.mean()), stu_fast=float(tr.stu_fast.mean()), stu_hint=float(tr.stu_hint.mean()))
    parts = {}
    for name, d in (("tr", tr), ("va", va), ("te", te)):
        A, H = design(d, centres)
        parts[name] = (A, H, d.days_since.values, d.n_sessions.values, d.correct.values)

    def run(mode, l2):
        p = fit(*parts["tr"][:4], parts["tr"][4], mode, l2)
        pv = predict(p, *parts["va"][:4], mode)[0]
        return p, log_loss(parts["va"][4], pv)

    fitted = {}
    for mode in ("learned", "shared", "rule", "none"):
        best = None
        for l2 in (0.5, 5.0, 50.0):
            p, ll = run(mode, l2)
            if best is None or ll < best[0]:
                best = (ll, l2, p)
        fitted[mode] = best
        print(f"  {mode:8s} penalty {best[1]:>5} validation log loss {best[0]:.4f}")

    yte = parts["te"][4]
    preds = {m: predict(fitted[m][2], *parts["te"][:4], m) for m in fitted}
    sc = lambda p: dict(logloss=float(log_loss(yte, p)), auc=float(roc_auc_score(yte, p)), brier=float(np.mean((p - yte) ** 2)))
    models = {"learned_half_life": sc(preds["learned"][0]), "one_shared_half_life": sc(preds["shared"][0]),
              "app_rule_fixed_stability": sc(preds["rule"][0]), "no_forgetting": sc(preds["none"][0])}

    # bootstrap over test students: is the learned half-life really better?
    sid = te.student_id.values
    uniq = np.unique(sid)
    rows_of = {u: np.where(sid == u)[0] for u in uniq}
    brng = np.random.default_rng(SEED)
    ll = lambda y, p: -(y * np.log(p) + (1 - y) * np.log(1 - p))
    gain = {k: [] for k in ("rule", "none", "shared")}
    for _ in range(500):
        idx = np.concatenate([rows_of[u] for u in brng.choice(uniq, len(uniq))])
        base = ll(yte[idx], preds["learned"][0][idx]).mean()
        for k in gain:
            gain[k].append(ll(yte[idx], preds[k][0][idx]).mean() - base)
    ci = lambda a: [float(np.percentile(a, 2.5)), float(np.percentile(a, 97.5))]

    # where does learning the half-life help? split the test examples by how long the student stayed away
    gap_te = te.days_since.values
    by_gap = {}
    for name, lo, hi in (("under 3 days", 0, 3), ("3 to 10 days", 3, 10), ("10 days or more", 10, 99)):
        m = (gap_te >= lo) & (gap_te < hi)
        by_gap[name] = dict(examples=int(m.sum()), **{k: float(log_loss(yte[m], preds[k][0][m], labels=[0, 1])) for k in ("learned", "rule", "none")})

    p = fitted["learned"][2]
    b0, b, w0, w, guess, keep = unpack(p)
    h_te = pd.Series(preds["learned"][1])
    stab_rule = pd.Series(preds["rule"][1])
    by_sess = {int(k): float(v) for k, v in h_te.groupby(te.n_sessions.clip(upper=5).values).median().items()}
    learned = dict(
        typical_half_life_days=float(np.exp(w0)),
        half_life_percentiles_days={"p10": float(h_te.quantile(.1)), "p50": float(h_te.median()), "p90": float(h_te.quantile(.9))},
        app_rule_half_life_median_days=float(stab_rule.median()),
        guess=float(guess), keep=float(keep),
        half_life_weights={n: round(float(v), 3) for n, v in zip(HALF, w)},
        ability_weights={n: round(float(v), 3) for n, v in zip(ABILITY, b)},
    )

    out = dict(params=[float(v) for v in p], ability=ABILITY, half=HALF, centres=centres, topic_prior={k: float(v) for k, v in prior.items()},
               prior_default=float(ev_tr.correct.mean()), keep_score=KEEP_SCORE, min_gap_days=MIN_GAP, trained_on="synthetic students")
    json.dump(out, open(M("forgetting_halflife.json"), "w"), indent=1)

    report = dict(
        task="predict whether the first answer of a quiz is right, after a gap, using a learned memory half-life",
        examples=dict(train=len(tr), val=len(va), test=len(te), test_students=int(te.student_id.nunique())),
        models=models,
        log_loss_gain_of_learned_95={"over_app_rule": ci(gain["rule"]), "over_no_forgetting": ci(gain["none"]), "over_one_shared_half_life": ci(gain["shared"])},
        learned=learned, median_half_life_by_sessions=by_sess, log_loss_by_gap=by_gap, seed=SEED,
        note="Simulated students. The simulator forgets with a power-law curve while this model uses a half-life, so it is a different shape on purpose.",
    )
    path = R("results.json")
    full = json.load(open(path))
    full["forgetting"] = report
    json.dump(full, open(path, "w"), indent=1)

    print("\nTEST (students never seen in training)")
    for k, v in models.items():
        print(f"  {k:26s}", {a: round(b_, 4) for a, b_ in v.items()})
    print("log loss gain of learned (95%):", {k: [round(x, 4) for x in v] for k, v in report["log_loss_gain_of_learned_95"].items()})
    print("learned:", {k: (round(v, 3) if isinstance(v, float) else v) for k, v in learned.items()})
    print("log loss by gap:", {k: {a: round(b_, 4) if isinstance(b_, float) else b_ for a, b_ in v.items()} for k, v in by_gap.items()})
    print("median half-life by sessions:", {k: round(v, 1) for k, v in by_sess.items()}, "| app rule median", round(float(stab_rule.median()), 1))
    print(f"saved models/forgetting_halflife.json ({time.time() - t0:.0f}s)")


if __name__ == "__main__":
    main()
