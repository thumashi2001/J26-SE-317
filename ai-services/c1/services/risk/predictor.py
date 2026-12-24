"""Exam-risk prediction for Component 1.

Uses the trained random forest (ml/models/risk_rf.joblib, made by ml/train_risk.py). If that file is missing
or fails to load, it falls back to the old rule (1 - overall accuracy), so the app keeps working.

The reply also says WHY: for each feature group (mastery, engagement, behaviour) it shows how much that group
pushes this student's risk up or down compared with a typical student. That is what the lecturer sees.
"""
import sys
from pathlib import Path

import joblib
import numpy as np
import pandas as pd

C1_ROOT = Path(__file__).resolve().parents[2]
if str(C1_ROOT) not in sys.path:
    sys.path.insert(0, str(C1_ROOT))

from ml.risk_features import risk_features  # noqa: E402  (shared with the training script)

MODEL_PATH = C1_ROOT / "ml" / "models" / "risk_rf.joblib"
LOW_BELOW, HIGH_FROM = 0.25, 0.50   # probability cut-offs (also saved in the model file)

try:
    _bundle = joblib.load(MODEL_PATH)
except Exception:
    _bundle = None


def _forest_probability(rows):
    """Calibrated chance (0 to 1) of an exam score under 40, one value per row."""
    raw = _bundle["model"].predict_proba(rows[_bundle["features"]])[:, 1]
    z = np.log(np.clip(raw, 1e-3, 1 - 1e-3) / (1 - np.clip(raw, 1e-3, 1 - 1e-3))).reshape(-1, 1)
    return _bundle["calibrator"].predict_proba(z)[:, 1]


def _drivers(feats, prob):
    """Change in risk when one whole group is replaced by the typical (median) student. Positive = pushes risk up."""
    base = pd.DataFrame([feats])
    out = {}
    for g, cols in _bundle["groups"].items():
        alt = base.copy()
        for c in cols:
            alt[c] = _bundle["medians"][c]
        out[g] = round(float(prob - _forest_probability(alt)[0]), 3)
    return out


def level_for(prob):
    return "Low" if prob < LOW_BELOW else ("High" if prob >= HIGH_FROM else "Medium")


def predict_risk(events, as_of_day):
    feats = risk_features(events, as_of_day)
    if _bundle is not None:
        prob = float(_forest_probability(pd.DataFrame([feats]))[0])
        drivers = _drivers(feats, prob)
        source = "random_forest"
    else:
        prob = 1 - feats["acc_overall"]
        drivers = {}
        source = "rule_fallback"
    top = max(drivers, key=drivers.get) if drivers and max(drivers.values()) > 0.02 else None
    return {"risk_probability": round(prob, 3), "risk_level": level_for(prob), "model": source,
            "drivers": drivers, "top_driver": top,
            "features": {k: round(float(v), 3) for k, v in feats.items()}}
