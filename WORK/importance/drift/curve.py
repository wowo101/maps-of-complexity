"""The abstract drift as one curve over calendar years, estimated within programmes (drift review, 2026-10-21).

log(TA/T) per programme and year (title-and-abstract over title-only matches, each summed over +-2 years) is fitted
by weighted least squares with a constant per programme (its own naming habit), a step per age bin (a term moving from
titles into abstracts as its programme matures, which is real use, not drift) and a step per calendar year from 1950
to 2024 (the database: abstracts on more records, and longer). Only programme-years with 20 title matches or more in
the window enter, weighted by the square root of that count. The calendar steps, smoothed over +-4 years and flat
before 1950, are the drift curve c(y); composite.py's factor for every programme is c_ref / c(y), c_ref the curve's
mean over 2000-2020, so the level of 2000-2020 is kept as it was calibrated.

The fit is pinned like the scales: it reads only the reference programmes of composite/scale.json, so adding a
programme moves no other programme's factor. Run from the repository root:
    python3 -I WORK/importance/drift/curve.py [--loo] [--out=FILE]
writes WORK/importance/drift/calendar.json (or FILE); --loo also prints, per reference programme, how far leaving it
out of the fit moves the factor in any year from 1950 to 2024."""
import json, math, pathlib, sys
import numpy as np

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
drift = json.loads((HERE / "drift.json").read_text())
pin = json.loads((ROOT / "WORK/importance/composite/scale.json").read_text())
starts = {str(p["id"]): p["start_year"] for p in json.loads((ROOT / "src/data/paradigms.json").read_text())}
REF = [str(p) for p in pin["programmes"]]
arg = lambda k, d: next((type(d)(a.split("=", 1)[1]) for a in sys.argv if a.startswith(f"--{k}=")), d)
Y0, Y1, H, NMIN, SMOOTH, MINP = 1950, 2024, arg("h", 2), arg("nmin", 20), 4, arg("minp", 5)
YEARS = list(range(Y0, Y1 + 1))
AGES = [0, 5, 10, 15, 20, 30, 40]  # age bins [0, 5), [5, 10), ... [40, ); age 0 is the reference
REF_YEAR = 2000  # the calendar step fixed at 0 (any year serves: the factor is a ratio)


def rows_of(pids):
    rows = []
    for pid in pids:
        v = drift["title_vs_ta"][pid]
        for y in YEARS:
            t = sum(v["title"].get(str(z), 0) for z in range(y - H, y + H + 1))
            ta = sum(v["title_abstract"].get(str(z), 0) for z in range(y - H, y + H + 1))
            age = y - starts[pid]
            if t >= NMIN and ta >= t and age >= -H:
                ai = max(i for i, a in enumerate(AGES) if max(age, 0) >= a)
                rows.append((pid, y, ai, math.log(ta / t), math.sqrt(t)))
    return rows


def fit(pids):
    rows = rows_of(pids)
    # years with fewer than MINP programmes share one step, that of the first year with MINP (OpenAlex's abstract
    # share is flat, 0.26-0.33, from 1925 to 1970, where only two to four programmes have the matches to enter)
    per = {}
    for r in rows:
        per.setdefault(r[1], set()).add(r[0])
    flat = min(y for y in YEARS if len(per.get(y, ())) >= MINP)
    rows = [(pid, max(y, flat), ai, lr, wt) for pid, y, ai, lr, wt in rows]
    ps = sorted({r[0] for r in rows})
    cal = [y for y in YEARS if y != REF_YEAR]
    seen = {r[1] for r in rows}
    ncol = len(ps) + len(cal) + len(AGES) - 1
    X = np.zeros((len(rows), ncol)); yv = np.zeros(len(rows)); w = np.zeros(len(rows))
    for i, (pid, y, ai, lr, wt) in enumerate(rows):
        X[i, ps.index(pid)] = 1
        if y != REF_YEAR:
            X[i, len(ps) + cal.index(y)] = 1
        if ai:
            X[i, len(ps) + len(cal) + ai - 1] = 1
        yv[i], w[i] = lr, wt
    beta, *_ = np.linalg.lstsq(X * w[:, None], yv * w, rcond=None)
    step = {y: 0.0 if y == REF_YEAR else float(beta[len(ps) + cal.index(y)]) for y in YEARS if y in seen or y == REF_YEAR}
    age = {AGES[i]: 0.0 if i == 0 else float(beta[len(ps) + len(cal) + i - 1]) for i in range(len(AGES))}
    # smoothed over +-SMOOTH years (triangular), flat beyond the fitted years
    ys = sorted(step)
    sm = {}
    for y in range(1925, 2027):
        yy = min(max(y, ys[0]), ys[-1])
        num = den = 0.0
        for d in range(-SMOOTH, SMOOTH + 1):
            z = yy + d
            if z in step:
                k = SMOOTH + 1 - abs(d); num += k * step[z]; den += k
        sm[y] = num / den
    ref = sum(math.exp(sm[y]) for y in range(2000, 2021)) / 21
    factor = {y: ref / math.exp(sm[y]) for y in range(1925, 2027)}
    return {"rows": len(rows), "programmes": len(ps), "flat_before": flat, "step": step, "age": age, "curve": {y: math.exp(sm[y]) for y in sm}, "factor": factor}


if __name__ == "__main__":
    out = next((pathlib.Path(a.split("=", 1)[1]) for a in sys.argv if a.startswith("--out=")), HERE / "calendar.json")
    f = fit(REF)
    note = ("The abstract-drift factor per calendar year, common to every programme (WORK/importance/drift/curve.py): "
            "the calendar steps of log(TA/T) fitted within the reference programmes of composite/scale.json, net of a "
            "constant per programme and a step per age bin, smoothed over +-4 years; factor = mean curve 2000-2020 / curve(y).")
    out.write_text("{\n" + f' "note": {json.dumps(note)},\n "programmes": {json.dumps(sorted(int(p) for p in REF))},\n'
                   f' "fit": {json.dumps({"rows": f["rows"], "programmes": f["programmes"], "min_title": NMIN, "window": H, "smooth": SMOOTH, "min_programmes": MINP, "flat_before": f["flat_before"]})},\n'
                   f' "age": {json.dumps({str(k): round(math.exp(v), 4) for k, v in f["age"].items()})},\n'
                   f' "factor": {{{", ".join(f"{json.dumps(str(y))}: {round(v, 5)}" for y, v in f["factor"].items())}}}\n' + "}\n")
    print(f"{f['rows']} programme-years over {f['programmes']} programmes; one step before {f['flat_before']}")
    print("factor: " + "  ".join(f"{y}: {f['factor'][y]:.2f}" for y in range(1930, 2025, 5)) + f"  2024: {f['factor'][2024]:.2f}")
    print("age (TA/T over age 0-4): " + "  ".join(f"{a}+: {math.exp(v):.2f}" for a, v in f["age"].items()))
    if "--loo" in sys.argv:
        worst = []
        for p in REF:
            g = fit([q for q in REF if q != p])
            d = max(abs(g["factor"][y] / f["factor"][y] - 1) for y in range(1950, 2025))
            worst.append((d, p))
        worst.sort(reverse=True)
        print("leave one out, largest change of the factor 1950-2024: " + ", ".join(f"{p} {d:.1%}" for d, p in worst[:8]))
