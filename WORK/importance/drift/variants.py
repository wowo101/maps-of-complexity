"""Throwaway (drift review, 2026-10-21; written against composite.py as on main at 9ffb6611, whose title-ratio factor
is `cur` and whose _gref and _global the variants h2 to shrink read; on the drift-review branch `cur` is the
coverage factor and those variants no longer run): runs composite.py with its abstract-drift factor replaced by a variant and
writes the index to WORK/importance/drift/variants/<name>/index.json, leaving composite/ untouched. The pin
(scale.json) is read as in the real run. Run from the repository root:
    python3 -I WORK/importance/drift/variants.py <name> [<name> ...]     (or: all; cur first)
    env DRIFT_RESCALE=1 python3 -I WORK/importance/drift/variants.py <name> ...   (to variants/<name>-rescaled/)
Variants (each a drift_factor(pid, y)):
  cur        the factor as composite.py has it (a check: must equal composite/index.json)
  off        no abstract-drift correction (factor 1)
  h2, h8     the programme's ratio summed over +-2 or +-8 years instead of +-4
  min10, min30   the programme's own ratio only where 10 or 30 title matches lie within +-4 years (else the fallback)
  cal9010, cal0524   the calibration window 1990-2010 or 2005-2024 instead of 2000-2020
  global     every programme takes the pinned median ratio over programmes (the fallback) in every year
  shrink     the programme's log ratio pulled towards the median's by n/(n + 50), n its title matches within +-4 years
  coverage   abstract coverage alone: TA/T = 1 + q a(y), a(y) OpenAlex's share of works with an abstract,
             q per programme from its 2000-2020 ratio; factor (1 + q a_ref) / (1 + q a(y)), a_ref the 2000-2020 mean
  calendar   one curve for every programme, fitted within programmes net of their age (curve.py, calendar.json;
             DRIFT_CALENDAR names another file under drift/)
"""
import json, math, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
COMP = HERE.parent / "composite/composite.py"
NAMES = ["cur", "calendar", "off", "h2", "h8", "min10", "min30", "cal9010", "cal0524", "global", "shrink", "coverage"]

VARIANTS = r'''
import os as _os
_V = _os.environ["DRIFT_VARIANT"]
_orig_drift_factor = drift_factor
def _S(series, y, h):
    return sum(series.get(str(z), 0) for z in range(y - h, y + h + 1))
def _own(pid, y, h=4, lo=2000, hi=2020, nmin=3):
    v = drift["title_vs_ta"][str(pid)]
    t = sum(v["title"].get(str(z), 0) for z in range(lo, hi + 1)); ta = sum(v["title_abstract"].get(str(z), 0) for z in range(lo, hi + 1))
    calib = ta / t if t >= 10 else 1 / _gref
    st, sta = _S(v["title"], y, h), _S(v["title_abstract"], y, h)
    if sta and st >= nmin:
        return calib * st / sta
    return (_global.get(y) or _gref) / _gref
_ash = {int(k): v for k, v in drift["abstract_share"].items()}
_aref = sum(_ash[y] for y in range(2000, 2021)) / 21
def _coverage(pid, y):
    v = drift["title_vs_ta"][str(pid)]
    t = sum(v["title"].get(str(z), 0) for z in range(2000, 2021)); ta = sum(v["title_abstract"].get(str(z), 0) for z in range(2000, 2021))
    ratio = ta / t if t >= 10 else 1 / _gref
    q = max(0.0, (ratio - 1) / _aref)
    a = _ash.get(min(max(y, 1925), 2024))
    return (1 + q * _aref) / (1 + q * a)
def _shrink(pid, y, k=50):
    v = drift["title_vs_ta"][str(pid)]
    t = sum(v["title"].get(str(z), 0) for z in range(2000, 2021)); ta = sum(v["title_abstract"].get(str(z), 0) for z in range(2000, 2021))
    calib = ta / t if t >= 10 else 1 / _gref
    g = (_global.get(y) or _gref) / _gref
    st, sta = _S(v["title"], y, 4), _S(v["title_abstract"], y, 4)
    if not sta or not st:
        return g
    w = st / (st + k)
    return math.exp(w * math.log(calib * st / sta) + (1 - w) * math.log(g))
_cal = None
def _calendar(pid, y):
    global _cal
    if _cal is None:
        _cal = json.loads((W / "drift" / _os.environ.get("DRIFT_CALENDAR", "calendar.json")).read_text())["factor"]
    return _cal[str(y)]
def _share(pid, y):
    a = lambda z: sum(_ash[min(max(x, 1925), 2025)] for x in range(z - 2, z + 3)) / 5
    return sum(a(z) for z in range(2000, 2021)) / 21 / a(y)
_fcov = json.loads((W / "drift/coverage.json").read_text())["fields"] if (W / "drift/coverage.json").exists() else None
_fc_cache = {}
def _fieldcov(pid, y):
    if pid not in _fc_cache:
        mixes = fields["mix"][str(pid)]
        def a1(z):
            mix = mixes.get(era(z)) or next((m for m in (mixes.get(e) for e in ("2000-2026", "1980-1999", "to1979")) if m), {})
            w = sum(s * _fcov[f]["with"].get(str(z), 0) for f, s in mix.items() if f in _fcov)
            n = sum(s * (_fcov[f]["with"].get(str(z), 0) + _fcov[f]["without"].get(str(z), 0)) for f, s in mix.items() if f in _fcov)
            return w / n if n else None
        raw_a = {z: a1(z) for z in range(1921, 2031)}
        sm = {}
        for z in YEARS:
            xs = [raw_a[x] for x in range(z - 2, z + 3) if raw_a.get(x) is not None]
            sm[z] = sum(xs) / len(xs)
        ref = sum(sm[z] for z in range(2000, 2021)) / 21
        _fc_cache[pid] = {z: ref / sm[z] for z in YEARS}
    return _fc_cache[pid][y]
def _fieldq(pid, y):
    if ("q", pid) not in _fc_cache:
        _fieldcov(pid, 2000)
        inv = _fc_cache[pid]  # ref / a(y)
        v = drift["title_vs_ta"][str(pid)]
        t = sum(v["title"].get(str(z), 0) for z in range(2000, 2021)); ta = sum(v["title_abstract"].get(str(z), 0) for z in range(2000, 2021))
        R = ta / t if t >= 10 else 1 / _gref
        # with a_ref = 1 (a measured relative to its 2000-2020 mean): TA/T = 1 + q a, q = R - 1 at a = 1
        q = max(0.0, R - 1)
        _fc_cache[("q", pid)] = {z: (1 + q) / (1 + q / inv[z]) for z in YEARS}
    return _fc_cache[("q", pid)][y]
drift_factor = {
    "cur": _orig_drift_factor,
    "fieldq": _fieldq,
    "fieldb": lambda pid, y: _fieldcov(pid, y) ** 0.8,
    "calendar": _calendar,
    "share": _share,
    "fieldcov": _fieldcov,
    "off": lambda pid, y: 1.0,
    "h2": lambda pid, y: _own(pid, y, h=2),
    "h8": lambda pid, y: _own(pid, y, h=8),
    "min10": lambda pid, y: _own(pid, y, nmin=10),
    "min30": lambda pid, y: _own(pid, y, nmin=30),
    "cal9010": lambda pid, y: _own(pid, y, lo=1990, hi=2010),
    "cal0524": lambda pid, y: _own(pid, y, lo=2005, hi=2024),
    "global": lambda pid, y: (_global.get(y) or _gref) / _gref,
    "shrink": _shrink,
    "coverage": _coverage,
}[_V]
'''

# the reference programmes' means of P and Gt under this variant (live44.json); with DRIFT_RESCALE=1 the pinned P and
# Gt are multiplied by this variant's means over the current factor's (variants/cur/live44.json): a re-pin of the
# drift's share alone, on the pin's own programmes (scale.json is never written)
SCALE = r'''
_live44 = {}
for _k in ("P", "Gt"):
    _vals = [raw[_p][_k][YEARS.index(_y)] for _p in pin["programmes"] if _p in raw for _y in range(1970, 2016)]
    _act = [_x for _x in _vals if _x > 0]
    _live44[_k] = sum(_act) / len(_act)
(pathlib.Path(OUT) / "live44.json").write_text(json.dumps(_live44))
if _os.environ.get("DRIFT_RESCALE") == "1":
    _cur44 = json.loads((pathlib.Path(OUT).parent / "cur/live44.json").read_text())
    scale = dict(scale)
    for _k in ("P", "Gt"):
        scale[_k] = pin["scale"][_k] * _live44[_k] / _cur44[_k]
'''


def run(name):
    import os
    src = COMP.read_text()
    anchor = "_ref1990 = refs_at(1990)\n"
    assert src.count(anchor) == 1
    src = src.replace(anchor, anchor + VARIANTS)
    out = HERE / "variants" / (name + ("-rescaled" if os.environ.get("DRIFT_RESCALE") == "1" else ""))
    out.mkdir(parents=True, exist_ok=True)
    for f in ("index.json", "report.md"):
        old = f'(W / "composite/{f}").write_text'
        assert src.count(old) == 1, f
        src = src.replace(old, f'(pathlib.Path({str(out)!r}) / "{f}").write_text')
    line = 'scale = {k: pin["scale"][k] for k in KEYS} if pin else live\n'
    assert src.count(line) == 1
    src = src.replace(line, line + SCALE.replace("OUT", repr(str(out))))
    os.environ["DRIFT_VARIANT"] = name
    sys.argv = [str(COMP)]
    g = {"__name__": "__main__", "__file__": str(COMP)}
    exec(compile(src, str(COMP), "exec"), g)


if __name__ == "__main__":
    names = NAMES if sys.argv[1:] == ["all"] else sys.argv[1:]
    import subprocess
    if len(names) > 1:
        for n in names:
            subprocess.run([sys.executable, "-I", __file__, n], check=True)
    else:
        run(names[0])
