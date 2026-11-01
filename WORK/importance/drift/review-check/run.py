"""Review check: runs the branch's composite.py with its drift factor optionally replaced, writing index.json and
report.md to WORK/importance/drift/review-check/out/<name>/ (composite/ untouched; never --pin).
  asis     the factor as on the branch (must reproduce composite/index.json)
  cut2024  coverage read only to 2024 (the last settled year) in the +-2 smoothing
  onemix   the 2000-2026 field mix in every year (no step at the era boundaries)
  cutmix   both
  flatYYYY the home-field factor held at its value of YYYY from then on
  own4     the four programmes of owncov.json on their own title-matched works' abstract coverage
Run from the worktree root: python3 -I WORK/importance/drift/review-check/run.py <name>"""
import os, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
COMP = HERE.parents[1] / "composite/composite.py"
PATCH = r'''
import sys as _s, os as _o
_s.path.insert(0, _o.environ["RC_HERE"])
import factor as _rc
_V = _o.environ["RC_VARIANT"]
_rcf = {}
def drift_factor(pid, y, _orig=drift_factor):
    if _V == "asis": return _orig(pid, y)  # "rep" replicates it through factor.py
    if pid not in _rcf and _V.startswith("flat"):
        _rcf[pid] = _rc.flat_factor(str(pid), int(_V[4:]))
    if pid not in _rcf and _V == "own4":
        _rcf[pid] = _rc.own_factor(str(pid))
    if pid not in _rcf:
        _rcf[pid] = _rc.factor(str(pid), cut=2024 if _V in ("cut2024", "cutmix") else None, fixedmix=2010 if _V in ("onemix", "cutmix") else None)
    return _rcf[pid][y]
'''
name = sys.argv[1]
src = COMP.read_text()
anchor = "# References: canon uptake counts citing works"
assert src.count(anchor) == 1
src = src.replace(anchor, PATCH + anchor)
out = HERE / "out" / name; out.mkdir(parents=True, exist_ok=True)
for f in ("index.json", "report.md"):
    old = f'(W / "composite/{f}").write_text'; assert src.count(old) == 1, f
    src = src.replace(old, f'(pathlib.Path({str(out)!r}) / "{f}").write_text')
assert "trajectories.html\").write_text" not in src
os.environ["RC_VARIANT"] = name; os.environ["RC_HERE"] = str(HERE)
sys.argv = [str(COMP)]
exec(compile(src, str(COMP), "exec"), {"__name__": "__main__", "__file__": str(COMP)})
