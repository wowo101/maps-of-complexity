"""Variants of the own-coverage drift factor (own-coverage.md): runs composite.py with its factor changed, writing
index.json and report.md to WORK/importance/drift/ownvariants/<name>/ (composite/ untouched; never --pin), and
summary.json there: the tripwire's departures from the pin and the factor per programme in selected years.
  main      the factor as composite.py has it (the matches outside the title scaled, prior 50 title matches, pool
            window 200)
  prior0    no prior: each year's own share, pooled over neighbouring years instead (the narrowest window, never past
            2024, holding 50 title matches), the pooled curve only where +-10 years do not
  prior200  a prior of 200 title matches (the pooled curve weighs more)
  pool      the pooled curve alone (the programme's level times the reference set's calendar curve)
  x1.1 x0.9 the factor times 1.1 or 0.9 in every year
  pow1.1 pow0.9  the factor raised to 1.1 or 0.9 (the correction's size, in log, 10 % larger or smaller)
  proportional  every match scaled by the coverage, title matches too: f = c_ref / c(y)
  none      no abstract-drift correction
A name ending in @live (main@live) runs on the live scales over the programmes on the map, as a re-pin would,
without writing scale.json.
Run from the repository root: python3 -I WORK/importance/drift/ownvariants.py <name>..."""
import json, os, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
COMP = HERE.parent / "composite/composite.py"
PATCH = r'''
_V = __import__("os").environ["OWN_VARIANT"]
_base_factor = drift_factor
_vf = {}
def _own_years(pid, need=50, hmax=10):
    A, T = _cnt[pid]; k = own_level(pid, _pool); c = {}
    for y in _CY:
        for h in range(hmax + 1):
            zs = [z for z in range(y - h, y + h + 1) if Y0 <= z <= LAST]
            t = sum(T[z] for z in zs)
            if t >= need: break
        c[y] = sum(A[z] for z in zs) / t if t >= need else k * _pool[y]
    return c
def _norm(c):
    ref = sum(c[z] for z in range(2000, 2021)) / 21
    return {z: ref / c[min(z, LAST)] for z in YEARS}
def _form(p, c):
    ref = sum(c[z] for z in range(2000, 2021)) / 21; tau = title_share(p)
    return {z: 1 / (tau + (1 - tau) * c[min(z, LAST)] / ref) for z in YEARS}
def drift_factor(pid, y):
    if pid in _vf: return _vf[pid][y]
    p = str(pid)
    if _V in ("main", "prior200", "pool"):
        f = {z: _base_factor(pid, z) for z in YEARS}
    elif _V == "prior0":
        f = _form(p, _own_years(p))
    elif _V.startswith("x"):
        f = {z: _base_factor(pid, z) * float(_V[1:]) for z in YEARS}
    elif _V.startswith("pow"):
        f = {z: _base_factor(pid, z) ** float(_V[3:]) for z in YEARS}
    elif _V == "proportional":
        f = _norm(own_coverage(p))
    elif _V == "none":
        f = {z: 1.0 for z in YEARS}
    else:
        raise SystemExit(f"unknown variant {_V}")
    _vf[pid] = f
    return f[y]
'''
ANCHOR = "# References: canon uptake counts citing works"
for name in sys.argv[1:]:
    base, live = name.removesuffix("@live"), name.endswith("@live")
    src = COMP.read_text()
    assert src.count(ANCHOR) == 1
    src = src.replace(ANCHOR, PATCH + ANCHOR)
    if base == "prior200":
        src = src.replace("DRIFT_PRIOR = 50 ", "DRIFT_PRIOR = 200 ", 1)
    if base == "pool":
        src = src.replace("DRIFT_PRIOR = 50 ", "DRIFT_PRIOR = 1e12 ", 1)
    out = HERE / "ownvariants" / name; out.mkdir(parents=True, exist_ok=True)
    for f in ("index.json", "report.md"):
        old = f'(W / "composite/{f}").write_text'; assert src.count(old) == 1, f
        src = src.replace(old, f'(pathlib.Path({str(out)!r}) / "{f}").write_text')
    os.environ["OWN_VARIANT"] = base
    sys.argv = [str(COMP)] + (["--live"] if live else [])
    g = {"__name__": "__main__", "__file__": str(COMP)}
    exec(compile(src, str(COMP), "exec"), g)
    yrs = (1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020, 2024)
    summary = {"variant": name, "departures": g["departures"](g["ref_pin"]),
               "factor": {str(pid): {str(y): round(g["drift_factor"](pid, y), 3) for y in yrs} for pid in g["paradigms"]}}
    (out / "summary.json").write_text(json.dumps(summary, indent=1) + "\n")
    print(name, "tripwire:", {k: f"{v:+.1%}" for k, v in summary["departures"].items()})
