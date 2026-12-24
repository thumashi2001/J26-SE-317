"""The student split used by every experiment in ml/ (60% train, 20% validation, 20% test, SEED 7).

It is the same split as train_compare.py, so the exam-risk and forgetting models are tested on exactly the
students the gradient boosting model was tested on. Nobody appears in two parts.
"""
import numpy as np

SEED = 7


def student_split(student_ids, seed=SEED):
    ids = np.array(sorted(student_ids))
    rng = np.random.default_rng(seed)
    rng.shuffle(ids)
    n = len(ids)
    return {"train": set(ids[: int(.6 * n)]), "val": set(ids[int(.6 * n): int(.8 * n)]), "test": set(ids[int(.8 * n):])}
