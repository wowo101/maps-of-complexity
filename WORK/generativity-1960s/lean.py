"""Is step 1's early lean correction (one factor, 0.917, for every year before 1990) too small before about 1965?
From the cached bars alone (biblio/top_bar.json):
 1. the early check by measured year: where a subfield-year before 1990 has its own bar (400+ articles with references)
    and its field's, step 1's estimate (field bar x the subfield's ratio k1) over the measured bar, weighted by the
    judged works that read the subfield-year, as top_bar.py's validate() does pooled;
 2. the lean each year would need, applied to the judged works on step-1 bars (articles read in English; typed and
    language-read works keep their bars), and their pass weights before and after;
 3. the era and early-decade shares rebuilt as top_bar.py's apply() builds them, and the composite, ends.py and
    dates.py rerun in memory on them (inputs.run with the files overridden): the 1960s genRel and the rules' years.
Nothing is written but lean.json beside this script."""
import json, math, pathlib, sys, collections
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import inputs

ROOT = inputs.ROOT
B = ROOT / "WORK/importance/biblio"
tb = json.loads((B / "top_bar.json").read_text())
BARS, K1, LEAN0, THIN = tb["bars"], {s: r["field"] for s, r in tb["ratios"].items()}, tb["early_lean"], tb["thin"]
YREF = tb["years"]["ref"]
works = tb["works"]

def neighbours(y):
    if y <= YREF[0]: return [YREF[0]]
    if y >= YREF[-1]: return [YREF[-1]]
    lo = max(z for z in YREF if z <= y); hi = min(z for z in YREF if z >= y)
    return [lo] if lo == hi else [lo, hi]

def wmedian(rows):
    rows = sorted(r for r in rows if r[1] > 0); tot = sum(w for _, w in rows); acc = 0
    for v, w in rows:
        acc += w
        if acc >= tot / 2: return v

readers = collections.Counter((w["subfield"], z) for w in works.values() for z in neighbours(w["year"]))
ok = lambda x: x and x[0] is not None and x[1] is not None and x[0] >= THIN

# 1. the early check by year
by_year, pooled = {}, []
for s, row in BARS.items():
    for y, r in row.items():
        y = int(y)
        if y >= 1990 or not ok(r.get("ref")) or not ok(r.get("field")): continue
        e = math.log(r["field"][1] * K1[s] / r["ref"][1])
        by_year.setdefault(y, []).append((e, readers[(s, y)], s))
        pooled.append((e, readers[(s, y)]))
print(f"pooled early check (reproduces top_bar.json's early_lean {LEAN0}): {math.exp(wmedian(pooled)):.3f}")
print("year  subfield-years  works reading them  step-1 estimate / measured (work-weighted median; unweighted)")
lean = {}
for y in sorted(by_year):
    rows = by_year[y]; w = sum(r[1] for r in rows)
    wm = wmedian([(e, n) for e, n, _ in rows]); um = sorted(e for e, _, _ in rows)[len(rows) // 2]
    lean[y] = math.exp(wm) if wm is not None else math.exp(um)
    print(f"{y}  {len(rows):14}  {w:18}  {math.exp(wm) if wm is not None else float('nan'):.3f}; {math.exp(um):.3f}")

# 2. the judged works on step-1 bars, re-read with the lean of their own years
def lean_at(y):
    return lean.get(y, LEAN0) if y < 1990 else 1.0
def bar_of(w, L):
    """The work's article bar from the compiled bars, with the step-1 years' bars re-leaned by L(year)."""
    got = []
    for z in neighbours(w["year"]):
        x = BARS[w["subfield"]].get(str(z))
        if not x or x["bar"] is None: continue
        b = x["bar"] * (LEAN0 / L(z) if x["source"] == "field" and z < 1990 else 1.0)
        got.append((z, b))
    if not got: return None
    if len(got) == 1: return got[0][1]
    (y0, b0), (y1, b1) = got; f = (w["year"] - y0) / (y1 - y0)
    return math.exp((1 - f) * math.log(b0) + f * math.log(b1))
pw = lambda c, b: min(1.0, max(0.0, c + 1 - b))
plain = {i: w for i, w in works.items() if w["bar"] is not None and "lang" not in w and "bar_articles" not in w}
# check: with the lean as compiled, the recomputed pass equals the stored one
bad = [i for i, w in plain.items() if abs(pw(w["cites"], bar_of(w, lambda z: LEAN0)) - w["pass"]) > 0.006]
print(f"\nre-read check: {len(plain)} plain works, {len(bad)} whose recomputed pass departs from the stored by > 0.006")
new_pass = {i: (round(pw(w["cites"], bar_of(w, lean_at)), 3) if i in plain else w["pass"]) for i, w in works.items()}
for a, b in ((1950, 1957), (1958, 1966), (1967, 1975)):
    for kind, sel in (("estimated", lambda w: w["source"] != "subfield"), ("measured", lambda w: w["source"] == "subfield")):
        ids = [i for i, w in works.items() if a <= w["year"] <= b and sel(w) and w["pass"] is not None]
        if ids:
            print(f"{a}-{b} {kind:9} {len(ids):3} works: pass {sum(works[i]['pass'] for i in ids) / len(ids):.3f} -> {sum(new_pass[i] for i in ids) / len(ids):.3f}")

# 3. the shares rebuilt (shares.py, as top_bar.py's apply()), checked against the committed files with the passes unchanged
from shares import rebuild
same_n, same_e = rebuild({i: w["pass"] for i, w in works.items()})
cn, ce = json.loads((B / "noise.json").read_text()), json.loads((B / "early.json").read_text())
diff = sum(1 for pid, p in cn["programmes"].items() for e, x in p["eras"].items() for k in ("top_pass", "t_core_bar")
           if x.get(k) != same_n["programmes"][pid]["eras"][e].get(k))
diff += sum(1 for pid, p in ce["programmes"].items() for d, x in p["decades"].items() if x.get("top10")
            for k in ("top_pass", "core_share_bar") if x["top10"].get(k) != same_e["programmes"][pid]["decades"][d]["top10"].get(k))
print(f"rebuild check: {diff} era or decade shares differ from the committed files with the passes unchanged")
noise, early = rebuild(new_pass)
moved = [(pid, e, x["t_core_bar"], noise["programmes"][pid]["eras"][e]["t_core_bar"]) for pid, p in cn["programmes"].items()
         for e, x in p["eras"].items() if x.get("t_core_bar") != noise["programmes"][pid]["eras"][e].get("t_core_bar")]
print(f"{len(moved)} era shares t_core_bar move; to1979 among the 1960s programmes:",
      [(pid, a, b) for pid, e, a, b in moved if e == "to1979" and pid in ("22", "1", "4", "14", "38", "6", "26", "52", "44")])

mean_genrel = inputs.mean_genrel
base = inputs.run()
alt = inputs.run({B / "noise.json": json.dumps(noise), B / "early.json": json.dumps(early)})
print("\nmean genRel of the active programmes  1955, 1960-65, 1970")
for name, g in (("as compiled (lean 0.917)", base), ("lean by year", alt)):
    a, b, c = mean_genrel(g); print(f"  {name:28} {a:.3f} {b:.3f} {c:.3f}  dip {b / ((a + c) / 2):.2f}")
rb, ra = inputs.rules(base), inputs.rules(alt)
print("rule years that change (start, peak, end):")
for pid in sorted(rb, key=lambda p: base["paradigms"][p]["start_year"]):
    for k in ("start", "peak", "end"):
        if rb[pid][k] != ra[pid][k]:
            print(f"  {base['paradigms'][pid]['name']}: {k} {rb[pid][k]} -> {ra[pid][k]}")
    for k in ("emergence", "peak_measured", "D"):
        if rb[pid][k] != ra[pid][k]:
            print(f"    measured {k} {rb[pid][k]} -> {ra[pid][k]}")
(pathlib.Path(__file__).parent / "lean.json").write_text(json.dumps({"lean_by_year": lean, "pooled": LEAN0}, indent=1))

# 4. the factor on the 1958-66 estimated works' bars at which their mean pass would equal the measured works' (0.500)
est = [w for w in works.values() if 1958 <= w["year"] <= 1966 and w["source"] != "subfield" and w["pass"] is not None]
target = sum(w["pass"] for w in works.values() if 1958 <= w["year"] <= 1966 and w["source"] == "subfield") / \
    sum(1 for w in works.values() if 1958 <= w["year"] <= 1966 and w["source"] == "subfield")
mp = lambda f: sum(pw(w["cites"], w["bar"] * f) for w in est) / len(est)
lo, hi = 0.01, 1.0
for _ in range(60):
    mid = (lo + hi) / 2
    lo, hi = (mid, hi) if mp(mid) >= target else (lo, mid)
print(f"\n1958-66 estimated works: their bars x {lo:.2f} would bring their mean pass to the measured works' {target:.3f}")
print("their fields:", collections.Counter(tb["subfields"][w["subfield"]]["field_name"] for w in est).most_common(6))
print("measured works' fields:", collections.Counter(tb["subfields"][w["subfield"]]["field_name"] for w in works.values()
      if 1958 <= w["year"] <= 1966 and w["source"] == "subfield").most_common(6))
print("estimated works: median cites / bar", sorted(w["cites"] / w["bar"] for w in est)[len(est) // 2],
      "; share with cites under half their bar", round(sum(w["cites"] < w["bar"] / 2 for w in est) / len(est), 2))
