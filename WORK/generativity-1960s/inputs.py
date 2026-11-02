"""Run composite.py in memory (every file write disabled) and print, per programme and year, what Gt is built
from: flagged top-decile matches, canon works among them, the core share, the abstract-drift factor, the home
fields' works, and Gt itself; plus the canon years. Checks first that the in-memory index equals the committed
index.json, so the numbers are the ones the site draws.
    python3 -I WORK/generativity-1960s/inputs.py [ids...]"""
import json, pathlib, runpy, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
COMP = ROOT / "WORK/importance/composite/composite.py"


def run():
    writes = []
    orig = pathlib.Path.write_text
    pathlib.Path.write_text = lambda self, *a, **k: writes.append(str(self))
    argv = sys.argv
    sys.argv = [str(COMP)]
    try:
        g = runpy.run_path(str(COMP), run_name="composite_inmemory")
    finally:
        pathlib.Path.write_text = orig
        sys.argv = argv
    committed = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
    assert json.loads(json.dumps(g["out"])) == committed, "in-memory index differs from the committed index.json"
    return g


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
