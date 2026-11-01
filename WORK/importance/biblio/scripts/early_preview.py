"""Preview of what early.json does to each programme's generative emergence, without touching the composite.

Usage: python3 -I scripts/early_preview.py      (reads ../composite/index.json and fields.json; writes nothing)
Rebuilds G as composite.py does (0.7 top-decile share of the home fields times the interpolated t_core, 0.3 the
canon's own years, scaled with index.json's scales, smoothed over +-4 years) and the emergence year (first year G
holds 10 % of its maximum for five years, before the clamp to the seed). Then replaces t_core in the early-tail
window (to start + 9) by the early-tail share per decade: core only (A), and core plus precursor (B), each taken
over the decade's judged top-decile works where at least three were judged, otherwise over all judged works.
Prints the emergence year before, under A and under B, the canon's share of G at the emergence year, and the year the\ntop-decile part alone first holds 10 % of G's maximum for five years (before, A, B).
"""
import json, math, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, ROOT

COMP = ROOT.parent / "composite"
index = json.loads((COMP / "index.json").read_text())
fields = json.loads((COMP / "fields.json").read_text())
series = load("series.json")["programmes"]
noise = load("noise.json")["programmes"]
early = load("early.json")["programmes"]
canon = load("canon.json")
Y0, LAST = 1925, 2024
YEARS = list(range(Y0, 2027))
ERA_MID = {"to1979": 1968, "1980-1999": 1990, "2000-2011": 2006, "2012-2024": 2018}
SG, SC = index["scale"]["Gt"], index["scale"]["Gc"]


def era(y):
    return "to1979" if y <= 1979 else "1980-1999" if y <= 1999 else "2000-2026"


def expected(pid, y):
    mixes = fields["mix"][pid]
    mix = mixes.get(era(y)) or next((m for m in (mixes.get(e) for e in ("2000-2026", "1980-1999", "to1979")) if m), {})
    return sum(share * fields["size"].get(f, {}).get(str(y), 0) for f, share in mix.items())


def t_core(pid, y):
    pts = sorted((ERA_MID[e], x["t_core"]) for e, x in noise[pid]["eras"].items() if x.get("t_core") is not None and e in ERA_MID)
    if not pts:
        return 1.0
    if y <= pts[0][0]:
        return pts[0][1]
    if y >= pts[-1][0]:
        return pts[-1][1]
    for (a, va), (b, vb) in zip(pts, pts[1:]):
        if a <= y <= b:
            return va + (vb - va) * (y - a) / (b - a)


def smooth(xs, half):
    out = []
    for i in range(len(xs)):
        if xs[i] is None:
            out.append(None); continue
        num = den = 0.0
        for d in range(-half, half + 1):
            j = i + d
            if 0 <= j < len(xs) and xs[j] is not None:
                w = half + 1 - abs(d); num += w * xs[j]; den += w
        out.append(num / den)
    return out


def early_share(pid, y, with_precursors):
    e = early[pid]
    if y > e["window_end"]:
        return None
    d = e["decades"].get(str(y // 10 * 10))
    if not d:
        return None
    src = d["top10"] if d.get("top10") and d["top10"]["judged"] >= 3 else d
    n = sum(src[k] for k in ("precursor", "core", "application", "offtopic"))
    if not n:
        return None
    return (src["core"] + (src["precursor"] if with_precursors else 0)) / n


def emergence(pid, mode):
    s = series[pid]
    gt, gc = [], []
    cy = [w["year"] for w in canon.get(pid, {}).get("works", []) if w.get("year")]
    for y in YEARS:
        ex = expected(pid, y) or 1
        f = t_core(pid, y)
        if mode:
            sh = early_share(pid, y, mode == "B")
            if sh is not None:
                f = sh
        gt.append(s["P_top10"][y - Y0] * f / ex * 1e6)
        gc.append(sum(math.exp(-((y - c) ** 2) / 18) for c in cy if y >= c))
    gt = smooth(gt, 2)
    pt = smooth([0.7 * a / SG if y <= LAST else None for a, y in zip(gt, YEARS)], 4)
    pc = smooth([0.3 * b / SC if y <= LAST else None for b, y in zip(gc, YEARS)], 4)
    g = [None if a is None else a + b for a, b in zip(pt, pc)]
    gv = g[: LAST - Y0 + 1]
    m = max(v for v in gv if v is not None) or 1e-9
    first = lambda arr, mx: next((y for i, y in enumerate(YEARS[: LAST - Y0 + 1]) if all(arr[j] is not None and arr[j] >= 0.1 * mx for j in range(i, min(len(gv), i + 5)))), None)
    em = first(gv, m)
    ci = pc[em - Y0] / g[em - Y0] if em is not None and g[em - Y0] else None
    return em, ci, first(pt[: LAST - Y0 + 1], m)


if __name__ == "__main__":
    out = {}
    for pid in early:
        b, cb, tb = emergence(pid, None)
        a, _, ta = emergence(pid, "A")
        p, _, tp = emergence(pid, "B")
        out[pid] = {"before": b, "core_only": a, "core_and_precursor": p, "canon_share_at_emergence": None if cb is None else round(cb, 2),
                    "top_decile_part_alone": [tb, ta, tp]}
        print(f"{pid:>2} {early[pid]['name'][:30]:30} seed {early[pid]['start']} emergence {b} -> A {a}, B {p}; canon share at emergence {out[pid]['canon_share_at_emergence']}; top-decile part alone {tb} -> {ta} / {tp}")
