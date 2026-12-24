"""Exam-risk model (Component 1): will this student score below 40 in the exam?

The question is asked at several points in the semester (after week 1, 2, 3, ...), using only the answers
given up to that day. The answer is checked against the student's true exam score in the simulator.

Models compared (every one judged on students it never saw, same split as train_compare.py):
  Rule baseline        1 - overall accuracy               (what the app used before: no learning)
  Logistic regression  scaled features                    (simple, readable weights)
  Random forest        the model we ship                  (many decision trees voting; tuned on validation students)
  Gradient boosting    reference only, not shipped        (shows whether another tree method would do better)

Feature groups (risk_features.py): mastery, engagement/forgetting, behaviour. The ablation and the group
importance below show how much each group adds, so the "behaviour" part of the model is measured, not assumed.

Run:  python train_risk.py          (needs data/*.csv from generate_synthetic.py)
Out:  models/risk_rf.joblib, and the "risk" section of reports/results.json
"""
import itertools
import json
import os
import time

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score, brier_score_loss, log_loss, precision_score, recall_score, roc_auc_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

from risk_features import FEATURES, GROUPS, risk_features
from split import SEED, student_split

HERE = os.path.dirname(os.path.abspath(__file__))
D = lambda f: os.path.join(HERE, "data", f)
M = lambda f: os.path.join(HERE, "models", f)
R = lambda f: os.path.join(HERE, "reports", f)

AT_RISK_BELOW = 40.0      # exam score under 40 counts as at risk
SNAPSHOT_EVERY = 7        # ask the question after every 7 days of activity
LOW_BELOW, HIGH_FROM = 0.25, 0.50   # same cut-offs the app already uses for Low / Medium / High


def snapshots(ev, stu, split):
    """One row per (student, day): the features known on that day, and whether the student later scored under 40."""
    exam = stu.set_index("student_id").exam_true_score
    rows = []
    for sid, g in ev.groupby("student_id"):
        events = g[["day", "topic", "correct", "hint_used", "time_sec", "tab_leaves"]].to_dict("records")
        last = float(g.day.max())
        days = list(range(SNAPSHOT_EVERY, int(last) + 1, SNAPSHOT_EVERY))
        if not days or days[-1] < last - 1:
            days.append(int(last))
        for s in days:
            f = risk_features(events, s)
            f.update(student_id=sid, snapshot_day=s, week=min(int(s // 7), 6),
                     at_risk=int(exam[sid] < AT_RISK_BELOW),
                     split="train" if sid in split["train"] else "val" if sid in split["val"] else "test")
            rows.append(f)
    return pd.DataFrame(rows)


def platt(p_val, y_val):
    """Maps the forest's raw votes to honest probabilities (fitted on validation students)."""
    z = np.log(np.clip(p_val, 1e-3, 1 - 1e-3) / (1 - np.clip(p_val, 1e-3, 1 - 1e-3))).reshape(-1, 1)
    return LogisticRegression(C=1e6).fit(z, y_val)


def apply_platt(cal, p):
    z = np.log(np.clip(p, 1e-3, 1 - 1e-3) / (1 - np.clip(p, 1e-3, 1 - 1e-3))).reshape(-1, 1)
    return cal.predict_proba(z)[:, 1]


def scores(y, p):
    out = dict(auc=float(roc_auc_score(y, p)), ap=float(average_precision_score(y, p)))
    pc = np.clip(p, 1e-4, 1 - 1e-4)
    out.update(logloss=float(log_loss(y, pc)), brier=float(brier_score_loss(y, pc)))
    return out


def new_rf(cfg, cols_n=None):
    return RandomForestClassifier(n_estimators=300, max_depth=cfg["max_depth"], min_samples_leaf=cfg["leaf"],
                                  max_features=cfg["max_features"], n_jobs=2, random_state=SEED)


def main():
    t0 = time.time()
    ev = pd.read_csv(D("synthetic_events.csv"))
    stu = pd.read_csv(D("synthetic_students.csv"))
    split = student_split(stu.student_id)
    snap = snapshots(ev, stu, split)
    print(f"snapshots built: {len(snap)} rows in {time.time() - t0:.0f}s")
    tr, va, te = (snap[snap.split == k] for k in ("train", "val", "test"))
    info = {k: dict(rows=int(len(v)), students=int(v.student_id.nunique()), at_risk_students=int(v.drop_duplicates("student_id").at_risk.sum()))
            for k, v in (("train", tr), ("val", va), ("test", te))}
    print(info)
    y_tr, y_va, y_te = tr.at_risk.values, va.at_risk.values, te.at_risk.values

    # ---- 1. rule baseline (no learning)
    rule = {"auc": float(roc_auc_score(y_te, 1 - te.acc_overall))}

    # ---- 2. logistic regression (tune C on validation)
    best_lr = None
    for C in (0.03, 0.1, 0.3, 1.0, 3.0):
        m = make_pipeline(StandardScaler(), LogisticRegression(C=C, max_iter=2000)).fit(tr[FEATURES], y_tr)
        ll = log_loss(y_va, m.predict_proba(va[FEATURES])[:, 1])
        if best_lr is None or ll < best_lr[0]:
            best_lr = (ll, C, m)
    lr = best_lr[2]
    p_lr = lr.predict_proba(te[FEATURES])[:, 1]

    # ---- 3. random forest (small grid, chosen by validation log loss)
    grid = [dict(max_depth=d, leaf=l, max_features=f) for d, l, f in itertools.product((3, 5, 8, None), (5, 15, 30), ("sqrt", 0.5))]
    best = None
    for cfg in grid:
        m = new_rf(cfg).fit(tr[FEATURES], y_tr)
        ll = log_loss(y_va, np.clip(m.predict_proba(va[FEATURES])[:, 1], 1e-3, 1 - 1e-3))
        if best is None or ll < best[0]:
            best = (ll, cfg, m)
    cfg, rf = best[1], best[2]
    print("random forest settings:", cfg, f"(validation log loss {best[0]:.4f})")
    cal = platt(rf.predict_proba(va[FEATURES])[:, 1], y_va)
    p_raw = rf.predict_proba(te[FEATURES])[:, 1]
    p_rf = apply_platt(cal, p_raw)

    # ---- 4. gradient boosting, reference only
    gb = HistGradientBoostingClassifier(learning_rate=0.05, max_leaf_nodes=8, max_iter=300, early_stopping=True,
                                        validation_fraction=0.15, random_state=SEED).fit(tr[FEATURES], y_tr)
    p_gb = gb.predict_proba(te[FEATURES])[:, 1]

    results = {
        "rule_baseline": rule,
        "logistic": scores(y_te, p_lr),
        "random_forest": scores(y_te, p_rf),
        "random_forest_uncalibrated": scores(y_te, p_raw),
        "gradient_boosting_reference": scores(y_te, p_gb),
    }

    # ---- 5. how early can the model see it? (test students, by week of the semester)
    by_week = {}
    for w, g in te.assign(p=p_rf, p_rule=1 - te.acc_overall).groupby("week"):
        if g.at_risk.nunique() == 2:
            by_week[int(w)] = dict(rf_auc=float(roc_auc_score(g.at_risk, g.p)), rule_auc=float(roc_auc_score(g.at_risk, g.p_rule)),
                                   students=int(g.student_id.nunique()))

    # ---- 6. do the groups matter? (same forest settings, fewer feature groups)
    ablation = {}
    sets = {"mastery only": GROUPS["mastery"],
            "mastery + engagement": GROUPS["mastery"] + GROUPS["engagement"],
            "all three groups (shipped)": FEATURES}
    p_nobeh = None
    for name, cols in sets.items():
        m = new_rf(cfg).fit(tr[cols], y_tr)
        pp = m.predict_proba(te[cols])[:, 1]
        ablation[name] = float(roc_auc_score(y_te, pp))
        if name == "mastery + engagement":
            p_nobeh = pp

    # ---- 7. group importance: shuffle one whole group and see how much AUC is lost (test students)
    rng = np.random.default_rng(SEED)
    base_auc = roc_auc_score(y_te, p_raw)
    importance = {}
    for g, cols in GROUPS.items():
        drops = []
        for _ in range(10):
            X = te[FEATURES].copy()
            X[cols] = X[cols].values[rng.permutation(len(X))]
            drops.append(base_auc - roc_auc_score(y_te, rf.predict_proba(X)[:, 1]))
        importance[g] = float(np.mean(drops))

    # ---- 7b. how sure are we? resample the 120 test STUDENTS 500 times (each keeps all of their rows)
    sid_te = te.student_id.values
    uniq = np.unique(sid_te)
    rows_of = {u: np.where(sid_te == u)[0] for u in uniq}
    brng = np.random.default_rng(SEED)
    comp = {"rf": p_raw, "logistic": p_lr, "rule": 1 - te.acc_overall.values, "rf_no_behaviour": p_nobeh}
    draws = {k: [] for k in comp}
    for _ in range(500):
        idx = np.concatenate([rows_of[u] for u in brng.choice(uniq, len(uniq))])
        if len(np.unique(y_te[idx])) < 2:
            continue
        for k, p in comp.items():
            draws[k].append(roc_auc_score(y_te[idx], p[idx]))
    d = {k: np.array(v) for k, v in draws.items()}
    ci = lambda a: [float(np.percentile(a, 2.5)), float(np.percentile(a, 97.5))]
    confidence = {
        "auc_95": {k: ci(v) for k, v in d.items()},
        "rf_minus_logistic_95": ci(d["rf"] - d["logistic"]),
        "rf_minus_rule_95": ci(d["rf"] - d["rule"]),
        "behaviour_adds_95": ci(d["rf"] - d["rf_no_behaviour"]),
    }

    # ---- 8. Low / Medium / High with the app's existing cut-offs
    level = np.where(p_rf >= HIGH_FROM, "High", np.where(p_rf >= LOW_BELOW, "Medium", "Low"))
    levels = {k: dict(students=int((level == k).sum()), at_risk_share=float(y_te[level == k].mean()) if (level == k).any() else None)
              for k in ("Low", "Medium", "High")}
    high = p_rf >= HIGH_FROM
    extra = dict(
        precision_at_high=float(precision_score(y_te, high, zero_division=0)),
        recall_at_high=float(recall_score(y_te, high, zero_division=0)),
        recall_at_medium_or_high=float(recall_score(y_te, p_rf >= LOW_BELOW, zero_division=0)),
    )

    # ---- save the model with everything the app needs to use it
    medians = tr[FEATURES].median().to_dict()
    bundle = dict(model=rf, calibrator=cal, features=FEATURES, groups=GROUPS, medians=medians,
                  thresholds=dict(low_below=LOW_BELOW, high_from=HIGH_FROM), at_risk_below=AT_RISK_BELOW, settings=cfg)
    os.makedirs(M(""), exist_ok=True)
    joblib.dump(bundle, M("risk_rf.joblib"), compress=3)

    report = dict(
        task="predict a final exam score under 40 from the answers given so far",
        at_risk_below=AT_RISK_BELOW, snapshot_every_days=SNAPSHOT_EVERY, data=info, seed=SEED,
        random_forest_settings=cfg, models=results, by_week=by_week, ablation=ablation, group_importance_auc_drop=importance,
        levels_on_test=levels, at_high=extra, confidence=confidence, logistic_C=best_lr[1],
        note="Trained and tested on simulated students. The simulator decides who fails, so these scores show the pipeline works, not how real students would behave.",
    )
    path = R("results.json")
    full = json.load(open(path)) if os.path.exists(path) else {}
    full["risk"] = report
    json.dump(full, open(path, "w"), indent=1)

    print("\nTEST students (never seen in training)")
    for k, v in results.items():
        print(f"  {k:30s}", {a: round(b, 4) for a, b in v.items()})
    print("  rule baseline AUC", round(rule["auc"], 4))
    print("by week:", {w: (round(v['rf_auc'], 3), round(v['rule_auc'], 3)) for w, v in by_week.items()})
    print("ablation:", {k: round(v, 4) for k, v in ablation.items()})
    print("group importance (AUC lost when shuffled):", {k: round(v, 4) for k, v in importance.items()})
    print("95% intervals:", {k: [round(x, 3) for x in v] if isinstance(v, list) else {a: [round(x, 3) for x in b] for a, b in v.items()} for k, v in confidence.items()})
    print("levels on test:", levels, extra)
    print(f"saved models/risk_rf.joblib  ({time.time() - t0:.0f}s)")


if __name__ == "__main__":
    main()
