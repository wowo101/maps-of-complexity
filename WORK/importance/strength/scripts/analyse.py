"""Reach per relationship, its background from unconnected pairs, and disagreements with the hand strength.

Usage (from WORK/importance/strength): python3 -I scripts/analyse.py   (no requests)
Reads raw/full_pairs.json, biblio/series.json, and the hand values from src/data/relationships.json
as they stand when it runs. Writes results_full.csv, results_full.json, background.json and
disagreements.csv.

The choices awaiting Wolfgang are the constants below.
"""
import csv
import json
import math
import pathlib

HERE = pathlib.Path(__file__).resolve().parent.parent
BIB = HERE.parent / "biblio"
REPO = HERE.parents[2]

WINDOW = "larger"      # which reach is compared with the hand strength: "larger", "founding", "sustained" or "by_type"
BY_TYPE = {"Foundation": "founding"}  # with WINDOW "by_type"; other types use the larger
FLAG_DIFF = 2.0        # a disagreement is flagged at this many strength points
NOT_BY_CITATION = {"Critique"}  # types measured but not interpretable by citation alone
MIN_N, MIN_YEARS = 100, 10      # founding window: at least this many target works and years
SUSTAINED = (2010, 2024)
Z = 1.2816             # one-sided 90 % Wilson lower bound, used for ranking

series = json.loads((BIB / "series.json").read_text())["programmes"]
pars = {p["id"]: p for p in json.loads((REPO / "src/data/paradigms.json").read_text())}
rels = {r["id"]: r for r in json.loads((REPO / "src/data/relationships.json").read_text())}
raw = json.loads((HERE / "raw/full_pairs.json").read_text())


def pall(pid):
    return {1925 + i: v for i, v in enumerate(series[pid]["P_all"]) if v}


def ints(d):
    return {int(k): v for k, v in d.items()} if d is not None else None


def wilson_low(f, n):
    if not n:
        return 0.0
    p = f / n
    d = 1 + Z * Z / n
    return max(0.0, (p + Z * Z / (2 * n) - Z * math.sqrt(p * (1 - p) / n + Z * Z / (4 * n * n))) / d)


def window(flow, total, start):
    t = f = 0
    y = start
    while y <= SUSTAINED[1] and (t < MIN_N or y < start + MIN_YEARS):
        t += total.get(y, 0)
        f += flow.get(y, 0)
        y += 1
    return {"reach": f / t if t else None, "low": wilson_low(f, t), "flow": f, "n": t, "from": start, "to": y - 1}


def sustained(flow, total):
    ys = range(SUSTAINED[0], SUSTAINED[1] + 1)
    t = sum(total.get(y, 0) for y in ys)
    f = sum(flow.get(y, 0) for y in ys)
    return {"reach": f / t if t else None, "low": wilson_low(f, t), "flow": f, "n": t}


def onset(flow):
    for y in range(1925, SUSTAINED[1] - 1):
        if sum(flow.get(y + k, 0) for k in range(3)) >= 3:
            return y
    return None


def direction(flow, total, start, without_top=None):
    out = {"founding": window(flow, total, start), "sustained": sustained(flow, total), "onset": onset(flow)}
    if without_top is not None:
        allf = sum(v for y, v in flow.items() if y <= SUSTAINED[1])
        rest = sum(v for y, v in without_top.items() if y <= SUSTAINED[1])
        out["top_work_dependence"] = 1 - rest / allf if allf else None
        out["founding_without_top"] = window(without_top, total, start)["reach"]
        out["sustained_without_top"] = sustained(without_top, total)["reach"]
    return out


def pair(r, start):
    a, b = r["a"], r["b"]
    pa, pb = pall(a), pall(b)
    flow, bna = ints(r["flow"]), ints(r["b_not_a"])
    if flow is None or bna is None:
        return None
    yrs = [y for y in pb if y <= SUSTAINED[1]]
    over = sum(max(0, pb[y] - bna.get(y, 0)) for y in yrs) / sum(pb[y] for y in yrs)
    cb, cc = ints(r["cites_b"]), ints(r["cocite"])
    out = {"a": a, "b": b, "source": pars[int(a)]["name"], "target": pars[int(b)]["name"],
           "forward": direction(flow, pb, start, ints(r.get("flow_without_top"))),
           "overlap": over,
           "cocite_share": (sum(v for y, v in cc.items() if y <= SUSTAINED[1]) / sum(v for y, v in cb.items() if y <= SUSTAINED[1])) if cb and cc else None,
           "top_work": (r.get("top_work") or {}).get("title"), "bridge": r.get("bridge")}
    if r.get("reverse") is not None:
        out["reverse"] = direction(ints(r["reverse"]), pa, pars[int(a)]["start_year"])
    return out


def chosen(d, rtype=None):
    """The (reach, lower bound, which) compared with the hand strength."""
    f, s = d["forward"]["founding"], d["forward"]["sustained"]
    rule = BY_TYPE.get(rtype, "larger") if WINDOW == "by_type" else WINDOW
    if rule == "founding" or (rule == "larger" and (f["low"] or 0) >= (s["low"] or 0)):
        return f["reach"] or 0.0, f["low"], "founding"
    return s["reach"] or 0.0, s["low"], "sustained"


def pct(x, dist):
    """Percentile of x within dist, ties counted half."""
    return 100 * (sum(v < x for v in dist) + 0.5 * sum(v == x for v in dist)) / len(dist)


def quantile(sorted_vals, q):
    i = q * (len(sorted_vals) - 1)
    lo = math.floor(i)
    hi = min(lo + 1, len(sorted_vals) - 1)
    return sorted_vals[lo] + (sorted_vals[hi] - sorted_vals[lo]) * (i - lo)


# measurements
relrows = []
for r in raw["relationships"]:
    rel = rels.get(r["rel"])
    if rel is None or str(rel["source_id"]) != r["a"] or str(rel["target_id"]) != r["b"]:
        continue  # the relationship was removed or rewired since the fetch
    d = pair(r, max(rel["year"], pars[rel["target_id"]]["start_year"]))
    if d is None:
        continue
    d.update(rel=rel["id"], type=rel["type"], strength=rel["strength"], year=rel["year"])
    relrows.append(d)
nullrows = [d for d in (pair(r, pars[int(r["b"])]["start_year"]) for r in raw["nulls"]) if d]
for d, r in zip(nullrows, raw["nulls"]):
    d["template"] = r.get("template")
    d["connected_now"] = any({str(x["source_id"]), str(x["target_id"])} == {d["a"], d["b"]} for x in rels.values())
background = [d for d in nullrows if not d["connected_now"]]

# background distribution
bg = {}
for key in ("founding", "sustained"):
    vals = sorted(d["forward"][key]["reach"] or 0.0 for d in background)
    bg[key] = {q: quantile(vals, p) for q, p in (("min", 0), ("p10", .1), ("p25", .25), ("median", .5), ("p75", .75), ("p90", .9), ("max", 1))}
bg_chosen = sorted(chosen(d)[0] for d in background)
bg_low = sorted(chosen(d)[1] for d in background)
bg["chosen_rule"] = WINDOW
bg["chosen"] = {q: quantile(bg_chosen, p) for q, p in (("min", 0), ("p10", .1), ("p25", .25), ("median", .5), ("p75", .75), ("p90", .9), ("max", 1))}
bg["overlap"] = {"median": quantile(sorted(d["overlap"] for d in background), .5), "p90": quantile(sorted(d["overlap"] for d in background), .9)}

# calibration: rank of the lower bound among interpretable relationships -> quantile of their hand strengths
interp = [d for d in relrows if d["type"] not in NOT_BY_CITATION]
lows = sorted(chosen(d, d["type"])[1] for d in interp)
hands = sorted(d["strength"] for d in interp)
for d in relrows:
    reach, low, which = chosen(d, d["type"])
    q = (sum(v < low for v in lows) + 0.5 * max(0, sum(v == low for v in lows) - 1)) / max(1, len(lows) - 1)
    q = min(1.0, q)
    d["chosen"] = {"window": which, "reach": reach, "low": low,
                   "background_percentile": pct(low, bg_low),
                   "relationship_percentile": 100 * q,
                   "measured_strength": round(quantile(hands, q), 1)}
    d["diff"] = round(d["chosen"]["measured_strength"] - d["strength"], 1)
    flags = []
    if d.get("bridge"):
        flags.append("bridging works from the target's canon counted for the source: " + "; ".join(t[:40] for t in d["bridge"]))
    if d["type"] in NOT_BY_CITATION:
        flags.append("critique: not interpretable by citation alone")
    if which == "founding" and d["forward"]["founding"]["flow"] < 5:
        flags.append("founding window rests on fewer than 5 citing works")
    if d["forward"]["founding"]["from"] < 1980:
        flags.append("founding window before 1980 (thin coverage)")
    if d["overlap"] >= 0.25:
        flags.append(f"vocabulary overlap {d['overlap']:.0%}")
    dep = d["forward"].get("top_work_dependence")
    if dep is not None and dep >= 0.5:
        flags.append(f"{dep:.0%} of citing works cite only {d['top_work'][:40]}")
    if d["chosen"]["background_percentile"] <= 75:
        flags.append("inside the background (<= 75th percentile)")
    rv = (d.get("reverse") or {}).get("sustained") or {}
    if (rv.get("low") or 0) >= 2 * (d["forward"]["sustained"]["low"] or 0) and (rv.get("reach") or 0) >= bg["sustained"]["p90"]:
        flags.append(f"reverse direction cited more ({rv['reach']:.1%} against {d['forward']['sustained']['reach'] or 0:.1%})")
    if d["forward"]["founding"]["n"] < 200 and d["forward"]["sustained"]["n"] < 200:
        flags.append("target corpus under 200 works")
    d["flags"] = flags

fields = ["rel", "source", "target", "type", "year", "strength", "measured_strength", "diff", "window",
          "founding_reach", "founding_flow", "founding_n", "founding_from", "founding_to",
          "sustained_reach", "sustained_flow", "sustained_n", "background_percentile", "relationship_percentile",
          "reverse_founding", "reverse_sustained", "overlap", "cocite_share", "top_work_dependence",
          "sustained_without_top", "onset", "flags"]


def row(d):
    f, s = d["forward"]["founding"], d["forward"]["sustained"]
    rv = d.get("reverse") or {}
    return {"rel": d["rel"], "source": d["source"], "target": d["target"], "type": d["type"], "year": d["year"],
            "strength": d["strength"], "measured_strength": d["chosen"]["measured_strength"], "diff": d["diff"],
            "window": d["chosen"]["window"], "founding_reach": round(f["reach"] or 0, 5), "founding_flow": f["flow"],
            "founding_n": f["n"], "founding_from": f["from"], "founding_to": f["to"],
            "sustained_reach": round(s["reach"] or 0, 5), "sustained_flow": s["flow"], "sustained_n": s["n"],
            "background_percentile": round(d["chosen"]["background_percentile"]),
            "relationship_percentile": round(d["chosen"]["relationship_percentile"]),
            "reverse_founding": round((rv.get("founding") or {}).get("reach") or 0, 5),
            "reverse_sustained": round((rv.get("sustained") or {}).get("reach") or 0, 5),
            "overlap": round(d["overlap"], 3), "cocite_share": round(d["cocite_share"] or 0, 4),
            "top_work_dependence": None if d["forward"].get("top_work_dependence") is None else round(d["forward"]["top_work_dependence"], 3),
            "sustained_without_top": None if d["forward"].get("sustained_without_top") is None else round(d["forward"]["sustained_without_top"], 5),
            "onset": d["forward"]["onset"], "flags": "; ".join(d["flags"])}


with (HERE / "results_full.csv").open("w", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=fields)
    w.writeheader()
    for d in sorted(relrows, key=lambda d: d["rel"]):
        w.writerow(row(d))
ranked = sorted(relrows, key=lambda d: (d["type"] in NOT_BY_CITATION, -abs(d["diff"]), d["rel"]))
with (HERE / "disagreements.csv").open("w", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=fields)
    w.writeheader()
    for d in ranked:
        if abs(d["diff"]) >= FLAG_DIFF:
            w.writerow(row(d))
nulls_out = [{"a": d["a"], "b": d["b"], "pair": f"{d['source']} -> {d['target']}", "template": d["template"],
              "connected_now": d["connected_now"], "founding": d["forward"]["founding"], "sustained": d["forward"]["sustained"],
              "chosen": chosen(d)[0], "chosen_low": chosen(d)[1], "overlap": d["overlap"],
              "top_work_dependence": d["forward"].get("top_work_dependence")} for d in nullrows]
(HERE / "background.json").write_text(json.dumps({"distribution": bg, "n": len(background), "pairs": sorted(nulls_out, key=lambda x: -x["chosen_low"])}, indent=1, ensure_ascii=False))
(HERE / "results_full.json").write_text(json.dumps({"settings": {"window": WINDOW, "by_type": BY_TYPE, "flag_diff": FLAG_DIFF, "not_by_citation": sorted(NOT_BY_CITATION), "founding_min_n": MIN_N, "founding_min_years": MIN_YEARS, "sustained": SUSTAINED, "wilson_z": Z},
                                                    "relationships": sorted(relrows, key=lambda d: d["rel"])}, indent=1, ensure_ascii=False))

# summary for the README
def spearman(x, y):
    def rank(v):
        s = sorted(range(len(v)), key=lambda i: v[i]); r = [0.0] * len(v); i = 0
        while i < len(s):
            j = i
            while j + 1 < len(s) and v[s[j + 1]] == v[s[i]]:
                j += 1
            for k in range(i, j + 1):
                r[s[k]] = (i + j) / 2
            i = j + 1
        return r
    rx, ry = rank(x), rank(y)
    mx, my = sum(rx) / len(rx), sum(ry) / len(ry)
    return sum((a - mx) * (b - my) for a, b in zip(rx, ry)) / math.sqrt(sum((a - mx) ** 2 for a in rx) * sum((b - my) ** 2 for b in ry))


print(f"{len(relrows)} relationships ({len(interp)} interpretable), {len(background)} background pairs ({len(nullrows) - len(background)} now connected)")
print("background:", json.dumps({k: {q: round(v, 4) for q, v in bg[k].items()} for k in ("founding", "sustained", "chosen")}), "overlap", bg["overlap"])
for k, fn in (("founding", lambda d: d["forward"]["founding"]["low"]), ("sustained", lambda d: d["forward"]["sustained"]["low"]), ("chosen", lambda d: d["chosen"]["low"])):
    print(f"spearman hand vs {k} (lower bound), interpretable: {spearman([d['strength'] for d in interp], [fn(d) for d in interp]):.2f}")
by_s = {}
for d in interp:
    by_s.setdefault(d["strength"], []).append(d["chosen"]["background_percentile"])
print("median background percentile by hand strength:", {s: (len(v), round(sorted(v)[len(v) // 2])) for s, v in sorted(by_s.items())})
by_t = {}
for d in relrows:
    by_t.setdefault(d["type"], []).append(d["chosen"]["background_percentile"])
print("by type:", {t: (len(v), round(sorted(v)[len(v) // 2])) for t, v in sorted(by_t.items())})
above = {}
for d in interp:
    above.setdefault(d["strength"], []).append(d["chosen"]["reach"] > bg["chosen"]["p90"])
print("share above background p90 by hand strength:", {k: f"{sum(v)}/{len(v)}" for k, v in sorted(above.items())})
from itertools import combinations
for key, name in (("b", "target"), ("a", "source")):
    c = dd = 0
    for x, y in combinations(interp, 2):
        if x[key] == y[key] and x["strength"] != y["strength"]:
            t = (x["strength"] - y["strength"]) * (x["chosen"]["low"] - y["chosen"]["low"])
            c += t > 0
            dd += t < 0
    print(f"same {name}: concordant {c}, discordant {dd}")
print("inside background (<=75th pct):", sum(d["chosen"]["background_percentile"] <= 75 for d in interp), "of", len(interp))
print("flagged |diff| >=", FLAG_DIFF, ":", sum(abs(d["diff"]) >= FLAG_DIFF for d in interp), "interpretable,", sum(abs(d["diff"]) >= FLAG_DIFF for d in relrows if d["type"] in NOT_BY_CITATION), "critiques")
