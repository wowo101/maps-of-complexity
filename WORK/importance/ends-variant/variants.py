"""Throwaway: the end rule (composite/ends.py) with a pluggable core share. Research only (2026-10-22).

Variants of the yearly core share the rate X(y) multiplies the top-decile count by (after the start's tenth
year; before it every variant keeps the composite's early-tail shares, as ends.core_curve does):
  current  ends.core_curve: a logistic in year fitted to every judged top-decile work (reimplemented, must
           reproduce ends.measure exactly);
  A        the logistic, but in an era where its mean over the era's judged works lies outside the era's
           Clopper-Pearson interval (two-sided, LEVEL) for k = the summed weights of n judged works, the era's
           judged share, flat over the era's years;
  A2       as A, with the era curve (B) in a flagged era instead of the flat share;
  B        the era curve the composite's T uses: each era's judged share at its midpoint, linear between
           midpoints, flat beyond (composite.era_curve on t_core_bar, the early-tail decades' shares where they
           apply); resamples move each era's share by its bootstrap difference, as dates.py does;
  C        B's base, with each era's share in a resample drawn from its Jeffreys posterior Beta(k+.5, n-k+.5)
           (so an era of 0 of n keeps an upper tail the bootstrap cannot give it).
Every variant consumes the random draws of ends.measure in the same order (the bootstrap of the judged works,
then the Poisson counts), so the Poisson counts are the same draws in every variant; C's Beta draws come from a
second generator seeded per programme.
"""
import json, math, pathlib, random, sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "WORK/importance/composite"))
import ends  # noqa: E402
from scipy.stats import beta as _beta  # noqa: E402

B_ = ROOT / "WORK/importance/biblio"
NOISE = json.loads((B_ / "noise.json").read_text())
EARLY = json.loads((B_ / "early.json").read_text())["programmes"]
ERA_MID = {"to1979": 1968, "1980-1999": 1990, "2000-2011": 2006, "2012-2024": 2018}
LEVEL = 0.90


def era_of(y):
    return "to1979" if y < 1980 else "1980-1999" if y < 2000 else "2000-2011" if y < 2012 else "2012-2024"


def judged_eras(pid):
    """ends.judged with each work's era (by its year); asserted equal to ends.judged."""
    pts = [(y, v, era_of(y)) for y, v in ends.judged(pid)]
    return pts


# --- the composite's era curve and early-tail override, replicated (checked against the era_core passed in) ---
def early_core(pid, y):
    e = EARLY.get(str(pid), {})
    if e and y > e["window_end"]:
        return None
    d = e.get("decades", {}).get(str(y // 10 * 10))
    d = d if d and (d.get("mode") == "all" and d.get("judged", 0) >= 1 or d.get("judged", 0) >= 3) else None
    if d is None:
        return None
    t = d.get("top10")
    t = t if t and t.get("judged", 0) >= (1 if d.get("mode") == "all" else 3) else None
    return None if t is None else t["core_share_bar"] or 0.0


def era_curve(pid, y, shift=None):
    mv = lambda e, v: min(1.0, max(0.0, v + shift.get(e, 0.0))) if shift else v
    pts = sorted((ERA_MID[e], mv(e, x["t_core_bar"])) for e, x in NOISE["programmes"][str(pid)]["eras"].items()
                 if x.get("t_core_bar") is not None and e in ERA_MID)
    if not pts:
        return 1.0
    if y <= pts[0][0]: return pts[0][1]
    if y >= pts[-1][0]: return pts[-1][1]
    for (a, va), (b, vb) in zip(pts, pts[1:]):
        if a <= y <= b: return va + (vb - va) * (y - a) / (b - a)


def era_core_of(pid, Y, shift=None):
    return [early_core(pid, y) if early_core(pid, y) is not None else era_curve(pid, y, shift) for y in Y]


# --- the era test ---
def cp(k, n, level=LEVEL):
    a = (1 - level) / 2
    lo = 0.0 if k <= 0 else float(_beta.ppf(a, k, n - k + 1))
    hi = 1.0 if k >= n else float(_beta.ppf(1 - a, k + 1, n - k))
    return lo, hi


def era_table(pts, ab, level=LEVEL):
    """Per era: n, k, judged share, the logistic's mean over the era's works, the CP interval, flagged."""
    a, b = ab
    out = {}
    for e in ERA_MID:
        w = [(y, v) for y, v, ee in pts if ee == e]
        if not w:
            continue
        n, k = len(w), sum(v for _, v in w)
        m = sum(1 / (1 + math.exp(-(a + b * (y - 2000) / 10))) for y, _ in w) / n
        lo, hi = cp(k, n, level)
        out[e] = {"n": n, "k": round(k, 3), "share": k / n, "logistic": m, "lo": lo, "hi": hi, "flag": not (lo <= m <= hi)}
    return out


def logi(ab, y):
    return 1 / (1 + math.exp(-(ab[0] + ab[1] * (y - 2000) / 10)))


def core_for(variant, pid, Y, start, era_core, pts, base_pts, rng2=None, level=LEVEL):
    """The core share by year under a variant, for the judged works pts (the base set or a bootstrap)."""
    early = lambda i, y: y < start + 10
    if variant == "current":
        return ends.core_curve(Y, start, era_core, [(y, v) for y, v, _ in pts])
    if not pts:
        return era_core
    if variant in ("A", "A2"):
        ab = ends.logistic([(y, v) for y, v, _ in pts])
        tab = era_table(pts, ab, level)
        if variant == "A2":
            ec = era_core_of(pid, Y, shift_of(pts, base_pts))
        out = []
        for i, y in enumerate(Y):
            e = tab.get(era_of(y))
            if early(i, y):
                out.append(era_core[i])
            elif e and e["flag"]:
                out.append(e["share"] if variant == "A" else ec[i])
            else:
                out.append(logi(ab, y))
        return out
    if variant == "B":
        shift = shift_of(pts, base_pts)
        ec = era_core_of(pid, Y, shift) if shift else era_core
        return [era_core[i] if early(i, y) else ec[i] for i, y in enumerate(Y)]
    if variant == "C":
        if rng2 is None:
            return [era_core[i] if early(i, y) else era_core[i] for i, y in enumerate(Y)]
        shift = {}
        for e in ERA_MID:
            w = [v for _, v, ee in base_pts if ee == e]
            if w:
                n, k = len(w), sum(w)
                shift[e] = rng2.betavariate(k + 0.5, n - k + 0.5) - k / n
        ec = era_core_of(pid, Y, shift)
        return [era_core[i] if early(i, y) else ec[i] for i, y in enumerate(Y)]
    raise ValueError(variant)


def shift_of(pts, base_pts):
    """Each era's bootstrap mean less its base mean (0 where the draw holds none of the era)."""
    shift = {}
    for e in ERA_MID:
        w0 = [v for _, v, ee in base_pts if ee == e]
        w = [v for _, v, ee in pts if ee == e]
        if w0 and w:
            shift[e] = sum(w) / len(w) - sum(w0) / len(w0)
    return shift


NIL = []


def rule(Y, LAST, top, core, drift, ex, pid=None):
    """ends.rule, or status nil where the core rate is nil in every year (a resample can draw that)."""
    try:
        return ends.rule(Y, LAST, top, core, drift, ex)
    except ZeroDivisionError:
        NIL.append(pid)
        return {"status": "nil", "D": None, "height": [None, None], "kH": 0.0, "last_rel": 0.0, "run": 0}


def measure(variant, pid, Y, LAST, start, top, era_core, drift, ex, level=LEVEL):
    """ends.measure with the variant's core share; the same draws in the same order."""
    pts = judged_eras(pid)
    flat = [(y, v) for y, v, _ in pts]
    assert flat == ends.judged(pid)
    base = rule(Y, LAST, top, core_for(variant, pid, Y, start, era_core, pts, pts, level=level), drift, ex, pid)
    rng = random.Random(f"{ends.SEED}-{pid}")
    rng2 = random.Random(f"{ends.SEED}-{pid}-beta") if variant == "C" else None
    sts, Ds = [], []
    for _ in range(ends.REPS):
        boot = [rng.choice(pts) for _ in pts] if pts else []
        drawn = [ends.poisson(t, rng) for t in top]
        r = rule(Y, LAST, drawn, core_for(variant, pid, Y, start, era_core, boot, pts, rng2, level), drift, ex, pid)
        sts.append(r["status"])
        if r["status"] == "ended":
            Ds.append(r["D"])
    conf = sts.count(base["status"]) / ends.REPS
    verdict = "thin" if base["kH"] < ends.THIN else "unsettled" if conf < ends.CONF else base["status"]
    d_range = [ends.pct(Ds, 0.1), ends.pct(Ds, 0.9)] if Ds else None
    rng_ = [d_range[0] - ends.TOL, d_range[1] + ends.TOL] if d_range else None
    D = base["D"]
    if base["status"] == "ended" or (base["status"] != "ongoing" and D is not None):
        nearest = 5 * round(D / 5)
        measured = min(max(nearest, rng_[0]), rng_[1]) if rng_ else nearest
    else:
        measured = None
    res = {"status": base["status"], "verdict": verdict, "confidence": round(conf, 2), "p_ended": round(sts.count("ended") / ends.REPS, 2),
           "D": D, "D_range": d_range, "range": rng_, "measured_end": measured, "height": base["height"],
           "works_at_height": round(base["kH"], 1), "last_rel": round(base["last_rel"], 3), "years_below": base["run"]}
    ab = ends.logistic(flat) if flat else (0.0, 0.0)
    diag = {"eras": era_table(pts, ab, level) if pts else {}, "logistic": ab,
            "core2020": {"current": logi(ab, 2020) if pts else None, "era": era_core[Y.index(2020)]}}
    return res, diag
