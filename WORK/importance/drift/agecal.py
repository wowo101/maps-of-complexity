"""Throwaway (drift review, 2026-10-21): how much of the rise of title-and-abstract over title-only matches is
calendar time (the abstract drift) and how much the programme's age (a term moving from titles to abstracts as a
programme matures)? Least squares on log(TA/T) per programme and five-year bin, with a fixed effect per programme,
a step per calendar bin and a step per age bin (age = bin's middle year - start), bins with 20 title matches or more.
Run from the repository root: python3 -I WORK/importance/drift/agecal.py"""
import json, math, pathlib
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[3]
drift = json.loads((ROOT / "WORK/importance/drift/drift.json").read_text())
par = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
BINS = list(range(1950, 2025, 5))
AGES = [0, 5, 10, 15, 20, 30, 40, 200]  # age bins: [0,5), [5,10), ... [40, )
rows = []
for pid, p in par.items():
    v = drift["title_vs_ta"][pid]
    for b in BINS:
        t = sum(v["title"].get(str(y), 0) for y in range(b, b + 5))
        ta = sum(v["title_abstract"].get(str(y), 0) for y in range(b, b + 5))
        age = b + 2 - p["start_year"]
        if t >= 20 and ta >= t and age >= -2:
            ai = max(i for i, a in enumerate(AGES[:-1]) if max(age, 0) >= a)
            rows.append((pid, b, ai, math.log(ta / t), t))
pids = sorted({r[0] for r in rows})


def fit(use_cal, use_age):
    cols = len(pids) + (len(BINS) - 1 if use_cal else 0) + (len(AGES) - 2 if use_age else 0)
    X = np.zeros((len(rows), cols)); yv = np.zeros(len(rows)); w = np.zeros(len(rows))
    for i, (pid, b, ai, lr, t) in enumerate(rows):
        X[i, pids.index(pid)] = 1
        c = len(pids)
        if use_cal:
            if b != 2000:  # 2000-04 is the reference bin
                X[i, c + [x for x in BINS if x != 2000].index(b)] = 1
            c += len(BINS) - 1
        if use_age and ai > 0:
            X[i, c + ai - 1] = 1
        yv[i] = lr; w[i] = math.sqrt(t)
    beta, *_ = np.linalg.lstsq(X * w[:, None], yv * w, rcond=None)
    res = yv - X @ beta
    r2 = 1 - np.sum(w ** 2 * res ** 2) / np.sum(w ** 2 * (yv - np.average(yv, weights=w ** 2)) ** 2)
    c = len(pids)
    cal = {}
    if use_cal:
        cal = {b: 0.0 if b == 2000 else float(beta[c + [x for x in BINS if x != 2000].index(b)]) for b in BINS}
        c += len(BINS) - 1
    age = {}
    if use_age:
        age = {AGES[i]: 0.0 if i == 0 else float(beta[c + i - 1]) for i in range(len(AGES) - 1)}
    return cal, age, r2


ash = {int(k): v for k, v in drift["abstract_share"].items()}
print(f"{len(rows)} programme-bins over {len(pids)} programmes")
for uc, ua in ((True, False), (True, True), (False, True)):
    cal, age, r2 = fit(uc, ua)
    print(f"\ncalendar {uc}, age {ua}: weighted R2 {r2:.3f}")
    if cal:
        print("calendar bin: TA/T relative to 2000-04 (and OpenAlex abstract share)")
        print("  " + "  ".join(f"{b}: {math.exp(x):.2f} ({sum(ash[y] for y in range(b, b + 5)) / 5:.2f})" for b, x in cal.items()))
    if age:
        print("age bin: TA/T relative to age 0-4")
        print("  " + "  ".join(f"{a}+: {math.exp(x):.2f}" for a, x in age.items()))
