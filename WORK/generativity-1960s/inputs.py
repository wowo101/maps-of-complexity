"""Run composite.py in memory (every file write disabled) and print, per programme and year, what Gt is built
from: flagged top-decile matches, canon works among them, the core share, the abstract-drift factor, the home
fields' works, and Gt itself; plus the canon years. Checks first that the in-memory index equals the committed
index.json, so the numbers are the ones the site draws.
    python3 -I WORK/generativity-1960s/inputs.py [ids...]

run(overrides) replaces what a file read returns ({path: text}, for composite.py, ends.py and dates.py alike), so a
counterfactual input runs through the whole pipeline without touching the file; rules(g) reads the start, peak and end
rules off a run as ends.py and dates.py do off index.json."""
import json, pathlib, runpy, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
COMP = ROOT / "WORK/importance/composite/composite.py"


def run(overrides=None):
    writes = []
    over = {str(pathlib.Path(k).resolve()): v for k, v in (overrides or {}).items()}
    orig_w, orig_r = pathlib.Path.write_text, pathlib.Path.read_text
    pathlib.Path.write_text = lambda self, *a, **k: writes.append(str(self))
    pathlib.Path.read_text = lambda self, *a, **k: over.get(str(self.resolve())) or orig_r(self, *a, **k)
    argv = sys.argv
    sys.argv = [str(COMP)]
    for m in ("ends", "dates"):  # fresh modules, so they read the overridden files too
        sys.modules.pop(m, None)
    try:
        g = runpy.run_path(str(COMP), run_name="composite_inmemory")
    finally:
        pathlib.Path.write_text, pathlib.Path.read_text = orig_w, orig_r
        sys.argv = argv
    if not overrides:
        committed = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
        assert json.loads(json.dumps(g["out"])) == committed, "in-memory index differs from the committed index.json"
    return g


def rules(g):
    """Per programme id: the start, peak and end years the rules give the record (dates.choose_start, choose_peak,
    ends.choose), the measured emergence, peak and end D, and the record's own years."""
    ends, dates = g["ends"], g["dates"]
    out = {}
    for pid, p in g["paradigms"].items():
        lc = g["index"][pid]["derived"]["lifecycle"]
        m, e = lc["dating"], lc["end"]
        out[pid] = {"start": dates.choose_start(m, p["start_year"]), "peak": dates.choose_peak(m, (p["peak_start"], p["peak_end"])),
                    "end": ends.choose(e, p["end_year"]), "record": [p["start_year"], p["peak_start"], p["peak_end"], p["end_year"]],
                    "emergence": m["emergence"]["measured"], "emergence_range": m["emergence"]["range"],
                    "peak_measured": [m["peak_start"]["measured"], m["peak_end"]["measured"]],
                    "peak_range": [m["peak_start"]["range"], m["peak_end"]["range"]], "D": e["D"], "verdict": e["verdict"]}
    return out


def mean_genrel(g):
    """The mean genRel of the programmes active (start <= year <= end) in 1955, over 1960-65, and in 1970."""
    P, Y = g["paradigms"], g["YEARS"]
    act = lambda p, y: P[p]["start_year"] <= y <= (P[p]["end_year"] or 9999)
    m = lambda y: sum(g["index"][p]["gen_rel"][Y.index(y)] for p in P if act(p, y)) / sum(1 for p in P if act(p, y))
    return m(1955), sum(m(y) for y in range(1960, 1966)) / 6, m(1970)


if __name__ == "__main__":
    g = run()
    YEARS, paradigms, gi, raw = g["YEARS"], g["paradigms"], g["gen_inputs"], g["raw"]
    series, sy0, at = g["series"], g["sy0"], g["at"]
    ids = [int(a) for a in sys.argv[1:]] or [22, 1, 4, 14, 38, 6, 26, 52, 44]
    for pid in ids:
        s = series["programmes"][str(pid)]
        tc = [g["early_core"](pid, y) if g["early_core"](pid, y) is not None else g["t_core"](pid, y) for y in YEARS]
        print(f"\n{pid} {paradigms[pid]['name']} (start {paradigms[pid]['start_year']})")
        print(" year  P_all top10 canon  core  drift  home_works  Gt_raw(per M)")
        for y in range(1948, 1981, 2):
            i = YEARS.index(y)
            gt = gi[pid]["top"][i] * tc[i] * gi[pid]["drift"][i] / gi[pid]["ex"][i] * 1e6
            print(f" {y} {at(s['P_all'], sy0, y):6.0f} {at(s['P_top10'], sy0, y):5.0f} {at(s['P_top10'], sy0, y) - gi[pid]['top'][i]:5.0f}"
                  f" {tc[i]:5.2f} {gi[pid]['drift'][i]:6.2f} {gi[pid]['ex'][i]:11.0f} {gt:8.3f}")
