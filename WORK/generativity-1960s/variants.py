"""Counterfactual G per programme from the composite run in memory (inputs.run), each variant changing one input,
and the mean of G over its own maximum (genRel, what the river's shade draws) over the programmes active each year
(start <= year <= end, the record's years). Prints 1955, the mean of 1960-65 and 1970 per variant, writes
variants.json for the figure. Nothing is written elsewhere."""
import json, math, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import inputs

g = inputs.run()
YEARS, LAST, paradigms, gi = g["YEARS"], g["LAST"], g["paradigms"], g["gen_inputs"]
smooth, gen_top, gen_canon, gen_index, scale = g["smooth"], g["gen_top"], g["gen_canon"], g["gen_index"], g["scale"]
early_core, t_core, index = g["early_core"], g["t_core"], g["index"]
core = {p: [early_core(p, y) if early_core(p, y) is not None else t_core(p, y) for y in YEARS] for p in paradigms}
canon_years = {p: [c for c, _ in gi[p]["canon"]] for p in paradigms}
canon = g["canon"]
ancestors_10 = {p: [w["year"] for w in canon.get(str(p), {}).get("works", []) if w.get("year") and paradigms[p]["start_year"] - 10 <= w["year"] < paradigms[p]["start_year"]] for p in paradigms}

def G(p, top=None, cr=None, drift=None, ex=None, cy=None, kernel=18.0, wt=0.7, wc=0.3):
    x = gi[p]
    gt = smooth(gen_top(top or x["top"], cr or core[p], drift or x["drift"], ex or x["ex"]))
    cy = canon_years[p] if cy is None else cy
    gc = [sum(math.exp(-((y - c) ** 2) / kernel) for c in cy if y >= c) for y in YEARS]
    return smooth([wt * gt[i] / scale["Gt"] + wc * gc[i] / scale["Gc"] if y <= LAST else None for i, y in enumerate(YEARS)], 4)

i1975 = YEARS.index(1975)
cyb_split = [0.214 if y <= 1966 else 0.062 for y in YEARS]  # era_split.py: Cybernetics' to1979 sample split at 1966
VARIANTS = {
    "as measured": lambda p: G(p),
    "no abstract-drift factor": lambda p: G(p, drift=[1.0] * len(YEARS)),
    "counts, not per million (home fields held at 1975)": lambda p: G(p, ex=[gi[p]["ex"][i1975]] * len(YEARS)),
    "top-decile part alone (no canon years)": lambda p: G(p, wc=0.0),
    "canon years alone (no top-decile part)": lambda p: G(p, wt=0.0),
    "canon fading twice as slowly (sigma 6 years)": lambda p: G(p, kernel=72.0),
    "Cybernetics' core share split at 1966": lambda p: G(p, cr=cyb_split if p == 1 else None),
    "canon ancestors of the last ten years before the start counted": lambda p: G(p, cy=canon_years[p] + ancestors_10[p]),
    "one more canon work in 1962 for each programme active in 1955": lambda p: G(p, cy=canon_years[p] + ([1962] if p in (1, 4, 14, 22, 38) else [])),
    "the last three together": lambda p: G(p, kernel=72.0, cr=cyb_split if p == 1 else None, cy=canon_years[p] + ([1962] if p in (1, 4, 14, 22, 38) else [])),
}
active = lambda p, y: paradigms[p]["start_year"] <= y <= (paradigms[p]["end_year"] or 9999)
# check: the base variant reproduces the committed G
for p in paradigms:
    a, b = G(p), index[p]["G"]
    assert all((u is None and v is None) or abs(u - v) < 1e-9 for u, v in zip(a, b)), p

out = {}
print(f"{'variant':66} 1955   1960-65  1970   dip (1960-65 over the mean of 1955 and 1970)")
for name, f in VARIANTS.items():
    rel = {}
    for p in paradigms:
        s = f(p); m = max(v for v, y in zip(s, YEARS) if v is not None and y <= LAST) or 1e-9
        rel[p] = [None if v is None else v / m for v in s]
    mean = {y: sum(rel[p][YEARS.index(y)] for p in paradigms if active(p, y)) / sum(1 for p in paradigms if active(p, y)) for y in range(1945, 1991)}
    out[name] = mean
    mid = sum(mean[y] for y in range(1960, 1966)) / 6
    print(f"{name:66} {mean[1955]:.3f}  {mid:.3f}    {mean[1970]:.3f}  {mid / ((mean[1955] + mean[1970]) / 2):.2f}")
# a fixed cohort: the five programmes active in 1955, against the whole active set
coh = [p for p in paradigms if active(p, 1955)]
base = {p: [None if v is None else v / max(x for x, y in zip(index[p]["G"], YEARS) if x is not None and y <= LAST) for v in index[p]["G"]] for p in paradigms}
print("\ncohort active in 1955:", [paradigms[p]["name"] for p in coh])
print("year  cohort mean genRel  newcomers' mean genRel (n)  all active")
for y in range(1953, 1973):
    c = [base[p][YEARS.index(y)] for p in coh if active(p, y)]
    n = [base[p][YEARS.index(y)] for p in paradigms if active(p, y) and p not in coh]
    a = c + n
    print(y, f"{sum(c) / len(c):.3f}", f"{(sum(n) / len(n)) if n else float('nan'):.3f} ({len(n)})", f"{sum(a) / len(a):.3f}")
# the shade the river draws from genRel (render.ts satOf, before the tail fade): 0.15 + 0.85 genRel^gamma, mean over the active
print("\nmean shade of the active bands: gamma 1.5 (RIVER.gamma) and 1.0")
for y in (1955, 1962, 1970):
    a = [p for p in paradigms if active(p, y)]
    for gm in (1.5, 1.0):
        print(y, gm, f"{sum(0.15 + 0.85 * base[p][YEARS.index(y)] ** gm for p in a) / len(a):.3f}")
(pathlib.Path(__file__).parent / "variants.json").write_text(json.dumps(out, indent=0))
