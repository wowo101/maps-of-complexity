"""Throwaway (drift review, 2026-10-21): does TA/T rise in proportion to abstract coverage? Within programmes (a constant
each, a step per age bin), log(TA/T) on log a(y), a(y) the abstract share of the programme's home fields (coverage.json
weighted by its field mix, as composite.py's expected()) or of all OpenAlex works; the same rows as curve.py (+-2
years, 20 title matches or more, weight sqrt(T)). A slope of 1 means matches scale with coverage. Run from the
repository root: python3 -I WORK/importance/drift/slope.py"""
import json, math, pathlib
import numpy as np

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
drift = json.loads((HERE / "drift.json").read_text())
cov = json.loads((HERE / "coverage.json").read_text())["fields"]
fields = json.loads((ROOT / "WORK/importance/composite/fields.json").read_text())
starts = {str(p["id"]): p["start_year"] for p in json.loads((ROOT / "src/data/paradigms.json").read_text())}
REF = [str(p) for p in json.loads((ROOT / "WORK/importance/composite/scale.json").read_text())["programmes"]]
AGES = [0, 5, 10, 15, 20, 30, 40]
era = lambda y: "to1979" if y <= 1979 else "1980-1999" if y <= 1999 else "2000-2026"
ash = {int(k): v for k, v in drift["abstract_share"].items()}


def a_field(pid, y):
    mixes = fields["mix"][pid]
    mix = mixes.get(era(y)) or next((m for m in (mixes.get(e) for e in ("2000-2026", "1980-1999", "to1979")) if m), {})
    w = n = 0.0
    for z in range(y - 2, y + 3):
        for f, s in mix.items():
            if f in cov:
                w += s * cov[f]["with"].get(str(z), 0); n += s * (cov[f]["with"].get(str(z), 0) + cov[f]["without"].get(str(z), 0))
    return w / n


def a_all(pid, y):
    return sum(ash[z] for z in range(y - 2, y + 3)) / 5


for label, af, lo in (("home fields", a_field, 1950), ("all works", a_all, 1950), ("home fields, from 1975", a_field, 1975)):
    rows = []
    for pid in REF:
        v = drift["title_vs_ta"][pid]
        for y in range(lo, 2023):
            t = sum(v["title"].get(str(z), 0) for z in range(y - 2, y + 3)); ta = sum(v["title_abstract"].get(str(z), 0) for z in range(y - 2, y + 3))
            age = y - starts[pid]
            if t >= 20 and ta >= t and age >= -2:
                ai = max(i for i, a in enumerate(AGES) if max(age, 0) >= a)
                rows.append((pid, ai, math.log(ta / t), math.log(af(pid, y)), math.sqrt(t)))
    ps = sorted({r[0] for r in rows})
    X = np.zeros((len(rows), len(ps) + len(AGES) - 1 + 1)); yv = np.zeros(len(rows)); w = np.zeros(len(rows))
    for i, (pid, ai, lr, la, wt) in enumerate(rows):
        X[i, ps.index(pid)] = 1
        if ai:
            X[i, len(ps) + ai - 1] = 1
        X[i, -1] = la; yv[i] = lr; w[i] = wt
    beta, *_ = np.linalg.lstsq(X * w[:, None], yv * w, rcond=None)
    res = (yv - X @ beta) * w
    # a rough standard error of the slope (weighted, residual variance, no clustering)
    cov_b = np.linalg.inv((X * w[:, None]).T @ (X * w[:, None])) * (res @ res) / (len(rows) - X.shape[1])
    print(f"{label}: slope {beta[-1]:.2f} (se {math.sqrt(cov_b[-1, -1]):.2f}, unclustered) over {len(rows)} programme-years, {len(ps)} programmes")

# per programme: the slope of log(TA/T) on log a (home fields, no age term) against the slope the coverage model
# predicts, 1 - T/TA over the same years (TA/T = 1 + q a gives d log(TA/T) / d log a = q a / (1 + q a))
pairs = []
for pid in REF:
    v = drift["title_vs_ta"][pid]
    xs, ys, ws, tt, tat = [], [], [], 0, 0
    for y in range(1960, 2023):
        t = sum(v["title"].get(str(z), 0) for z in range(y - 2, y + 3)); ta = sum(v["title_abstract"].get(str(z), 0) for z in range(y - 2, y + 3))
        if t >= 20 and ta >= t:
            xs.append(math.log(a_field(pid, y))); ys.append(math.log(ta / t)); ws.append(math.sqrt(t)); tt += t; tat += ta
    if len(xs) >= 15 and max(xs) - min(xs) > 0.3:
        b = np.polyfit(xs, ys, 1, w=ws)[0]
        pairs.append((pid, b, 1 - tt / tat, len(xs)))
b = np.array([p[1] for p in pairs]); pr = np.array([p[2] for p in pairs])
print(f"per programme ({len(pairs)} with 15+ years): median slope {np.median(b):.2f}, median predicted {np.median(pr):.2f}, "
      f"correlation {np.corrcoef(b, pr)[0, 1]:.2f}")
for pid, bb, pp, n in sorted(pairs, key=lambda t: t[2]):
    print(f"  {pid}: slope {bb:.2f}, predicted {pp:.2f} ({n} years)")
