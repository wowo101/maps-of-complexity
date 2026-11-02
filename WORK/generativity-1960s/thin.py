"""Core top-decile works a year (flagged count, canon works out, times the core share; before the drift factor and
the home fields) per programme active in 1958-65, against ends.py's thin floor, and the canon part's share of G there."""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import inputs
g = inputs.run()
YEARS, paradigms, gi, index, scale, smooth = g["YEARS"], g["paradigms"], g["gen_inputs"], g["index"], g["scale"], g["smooth"]
ends = g["ends"]
floor = next((getattr(ends, n) for n in ("THIN", "THIN_FLOOR", "FLOOR") if hasattr(ends, n)), None)
core = lambda p, y: g["early_core"](p, y) if g["early_core"](p, y) is not None else g["t_core"](p, y)
yrs = range(1958, 1966)
print("thin floor in ends.py:", floor)
print("programme                               core top-decile works a year 1958-65   canon part of G 1958-65")
for p in sorted(paradigms, key=lambda p: paradigms[p]["start_year"]):
    act = [y for y in yrs if paradigms[p]["start_year"] <= y <= (paradigms[p]["end_year"] or 9999)]
    if not act: continue
    w = sum(gi[p]["top"][YEARS.index(y)] * core(p, y) for y in act) / len(act)
    t = smooth([0.7 * x for x in index[p]["Gt"]], 4); c = smooth([0.3 * x for x in index[p]["Gc"]], 4)
    cs = sum(c[YEARS.index(y)] for y in act) / max(1e-12, sum(t[YEARS.index(y)] + c[YEARS.index(y)] for y in act))
    print(f"{paradigms[p]['name'][:38]:38} {w:8.2f} ({len(act)} years)                       {cs:.2f}")
