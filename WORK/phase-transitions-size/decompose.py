"""Where Phase Transitions' uptake comes from: each programme's inputs to P in a year, unsmoothed, from the
composite's own functions (run in memory through harness.py; nothing written).

    python3 -I WORK/phase-transitions-size/decompose.py [year ...]

Per programme and year: matched works N_all and flagged top-decile N_top (OpenAlex's flag, canon records included), precision, abstract-drift
factor, home-field works (ex, thousands), U (matched per million of the home fields, precision and drift applied),
the top-decile share N_top/N_all, P's top term over its all-works term, the scaled P, C and B (smoothed, as I reads
them) and I."""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from harness import run  # noqa: E402

g, idx = run()
YEARS, sy0, series = g["YEARS"], g["sy0"], g["series"]["programmes"]
at, era, scale = g["at"], g["era"], g["scale"]
years = [int(a) for a in sys.argv[1:]] or [1975, 1980, 1990, 2005]
for y in years:
    print(f"\n== {y}")
    print(f"{'id':>3} {'programme':30} {'N_all':>6} {'N_top':>5} {'prec':>5} {'drift':>5} {'ex k':>7} {'U':>8} {'top/all':>7} {'9T/A':>5} {'P':>6} {'C':>6} {'B':>6} {'I':>6}")
    rows = []
    for pid in g["paradigms"]:
        s = series[str(pid)]; i = YEARS.index(y)
        na, nt = at(s["P_all"], sy0, y), at(s["P_top10"], sy0, y)
        pr = g["early_prec"](pid, y)
        pr = pr if pr is not None else (s["precision"].get(era(y)) or 1.0)
        d = g["drift_factor"](pid, y)
        ex = g["expected"](pid, y) or g["denom"][y]
        u = na * pr * d / ex * 1e6
        tp = g["top_pass"](pid, y)
        p = idx["programmes"][str(pid)]
        rows.append((p["I"][i], pid, p["name"][:30], na, nt, pr, d, ex / 1e3, u, nt / na if na else 0, 9 * nt * tp / na if na else 0, p["P"][i], p["C"][i], p["B"][i]))
    for r in sorted(rows, reverse=True)[:14]:
        I, pid, name, na, nt, pr, d, ex, u, ts, tr, P, C, B = r
        print(f"{pid:>3} {name:30} {na:6.0f} {nt:5.0f} {pr:5.2f} {d:5.2f} {ex:7.1f} {u:8.0f} {ts:7.2f} {tr:5.2f} {P:6.2f} {C:6.2f} {B:6.2f} {I:6.2f}")
