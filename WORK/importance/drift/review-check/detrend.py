"""Review check (2026-10-21): is the within-programme calendar curve's agreement with abstract coverage more than two
rising trends? Levels, first differences, detrended residuals; and the within-year test: log(TA/T) on log home-field
coverage with year fixed effects (identified only by fields' coverage moving differently in the same year).
Run from the worktree root: python3 -I WORK/importance/drift/review-check/detrend.py"""
import json, math, pathlib, sys
import numpy as np
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "WORK/importance/drift"))
import curve, slope  # slope runs its prints at import; fine
f = curve.fit(curve.REF)
step = f["step"]; ash = {int(k): v for k, v in curve.drift["abstract_share"].items()}
ys = [y for y in range(1972, 2023) if y in step]   # the years with their own step (>= flat_before)
c = np.array([step[y] for y in ys]); la = np.array([math.log(sum(ash[z] for z in range(y-2, y+3))/5) for y in ys])
la1 = np.array([math.log(ash[y]) for y in ys])
print(f"\nunsmoothed steps, {ys[0]}-{ys[-1]}: n={len(ys)}")
print(f"levels: r(step, log a 5y) = {np.corrcoef(c, la)[0,1]:.3f}; r(step, log a 1y) = {np.corrcoef(c, la1)[0,1]:.3f}")
t = np.array(ys, float)
for deg in (1, 2):
    rc = c - np.polyval(np.polyfit(t, c, deg), t); ra = la - np.polyval(np.polyfit(t, la, deg), t); ra1 = la1 - np.polyval(np.polyfit(t, la1, deg), t)
    print(f"detrended (poly {deg}): r = {np.corrcoef(rc, ra)[0,1]:.3f} (5y a), {np.corrcoef(rc, ra1)[0,1]:.3f} (1y a)")
dc = np.diff(c); da1 = np.diff(la1)
print(f"first differences: r(dstep, dlog a 1y) = {np.corrcoef(dc, da1)[0,1]:.3f}")
# a time trend alone: r(step, year)
print(f"r(step, year) = {np.corrcoef(c, t)[0,1]:.3f}; r(log a, year) = {np.corrcoef(la, t)[0,1]:.3f}")
# regression of step on log a: slope
b = np.polyfit(la1, c, 1)[0]; print(f"slope of step on log a (1y, levels) = {b:.2f}")

# within-year test
rows = []
for pid in curve.REF:
    v = curve.drift["title_vs_ta"][pid]
    for y in range(1960, 2023):
        T = sum(v["title"].get(str(z), 0) for z in range(y-2, y+3)); TA = sum(v["title_abstract"].get(str(z), 0) for z in range(y-2, y+3))
        age = y - curve.starts[pid]
        if T >= 20 and TA >= T and age >= -2:
            ai = max(i for i, a in enumerate(curve.AGES) if max(age, 0) >= a)
            rows.append((pid, y, ai, math.log(TA/T), math.log(slope.a_field(pid, y)), math.sqrt(T)))
def wls(rows, year_fe=True, age=True, lo=1960):
    rows = [r for r in rows if r[1] >= lo]
    ps = sorted({r[0] for r in rows}); yrs = sorted({r[1] for r in rows}); yrs_fe = yrs[1:]
    k = len(ps) + (len(yrs_fe) if year_fe else 0) + (len(curve.AGES)-1 if age else 0) + 1
    X = np.zeros((len(rows), k)); yv = np.zeros(len(rows)); w = np.zeros(len(rows))
    for i, (pid, y, ai, lr, lac, wt) in enumerate(rows):
        X[i, ps.index(pid)] = 1; c0 = len(ps)
        if year_fe:
            if y in yrs_fe: X[i, c0 + yrs_fe.index(y)] = 1
            c0 += len(yrs_fe)
        if age:
            if ai: X[i, c0 + ai - 1] = 1
        X[i, -1] = lac; yv[i] = lr; w[i] = wt
    Xw = X * w[:, None]; beta, *_ = np.linalg.lstsq(Xw, yv*w, rcond=None)
    res = (yv - X @ beta) * w
    # cluster-robust se by programme
    XtX = np.linalg.pinv(Xw.T @ Xw); meat = np.zeros((k, k))
    for p in ps:
        idx = [i for i, r in enumerate(rows) if r[0] == p]; g = Xw[idx].T @ res[idx]; meat += np.outer(g, g)
    V = XtX @ meat @ XtX
    # the within-year spread of the regressor after removing programme and year effects
    return beta[-1], math.sqrt(V[-1, -1]), len(rows), len(ps)
for yfe in (False, True):
    for lo in (1960, 1975, 1990):
        b, se, n, np_ = wls(rows, yfe, True, lo)
        print(f"log(TA/T) on log home-field coverage, programme FE + age{' + YEAR FE' if yfe else ''}, from {lo}: slope {b:.2f} (cluster se {se:.2f}), {n} rows, {np_} programmes")
