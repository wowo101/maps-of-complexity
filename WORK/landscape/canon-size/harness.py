"""Runs WORK/importance/composite/composite.py in-process on modified canons, writing nothing.

The source is patched in four places, plus four option hooks that default to the method in force: a hook after the inputs load (it may replace canon, c_by_work and
series), the ancestors staleness exit (ancestors are drawn marks and enter no index), and the two writes
(index.json is returned instead, report.md dropped). `run(hook, ends_fn, env)` returns the index dict exactly as
composite.py would write it. Import from the repository root with python3 -I."""
import json, pathlib, sys, copy, io, contextlib

ROOT = pathlib.Path(__file__).resolve().parents[3]
SRC = ROOT / "WORK/importance/composite/composite.py"
_text = SRC.read_text()
_patches = [
    ('drawn_ancestors = json.loads((W / "biblio/ancestors.json").read_text())["programmes"]\n',
     'drawn_ancestors = json.loads((W / "biblio/ancestors.json").read_text())["programmes"]\n'
     'canon, by_work, series = __HOOK__(canon, by_work, series)\nsy0 = series["years"][0]\n'
     'if __ENDS__ is not None: ends.measure = __ENDS__\n'),
    ('sys.exit(f"biblio/ancestors.json is stale', '(lambda *a: None)(f"biblio/ancestors.json is stale'),
    ('(W / "composite/index.json").write_text(json.dumps(out))', '__OUT__.append(json.loads(json.dumps(out)))'),
    ('(W / "composite/report.md").write_text(', '(lambda s: None)('),
    # option hooks: a factor on C per programme, a weight per canon year in Gc, the mix of G, the weights of I
    ('C = [at(s["C"], sy0, y) / denom[y] * 1e6 / (refs_at(y) / _ref1990) for y in YEARS]',
     'C = [__CW__(pid, by_work.get(str(pid), [])) * at(s["C"], sy0, y) / denom[y] * 1e6 / (refs_at(y) / _ref1990) for y in YEARS]'),
    ('Gc = [sum(math.exp(-((y - c) ** 2) / 18) for c in cy if y >= c) for y in YEARS]',
     'Gc = [__GCW__(pid, cy) * sum(math.exp(-((y - c) ** 2) / 18) for c in cy if y >= c) for y in YEARS]'),
    ('G = smooth([0.7 * raw[pid]["Gt"][i] / scale["Gt"] + 0.3 * raw[pid]["Gc"][i] / scale["Gc"]',
     'G = smooth([__GMIX__[0] * raw[pid]["Gt"][i] / scale["Gt"] + __GMIX__[1] * raw[pid]["Gc"][i] / scale["Gc"]'),
    ('WEIGHT = {"P": 0.35, "C": 0.30, "B": 0.15}\n', 'WEIGHT = __IW__\n'),
]
DEFAULT = {"__CW__": lambda pid, works: 1.0, "__GCW__": lambda pid, cy: 1.0, "__GMIX__": (0.7, 0.3), "__IW__": {"P": 0.35, "C": 0.30, "B": 0.15}}
for a, b in _patches:
    assert _text.count(a) == 1, f"patch anchor not found exactly once: {a[:60]!r}"
    _text = _text.replace(a, b)
_code = compile(_text, str(SRC), "exec")

sys.path.insert(0, str(SRC.parent))
import ends as _ends  # noqa: E402
_real_measure = _ends.measure


def run(hook=None, ends_fn=None, env=None):
    """ends_fn: None runs the real end rule; pass a stub to skip the 200 resamples (the end reads no canon)."""
    out = []
    argv = sys.argv
    sys.argv = [str(SRC)]
    _ends.measure = _real_measure
    g = {"__name__": "composite_scratch", "__file__": str(SRC), "__HOOK__": hook or (lambda c, b, s: (c, b, s)),
         "__OUT__": out, "__ENDS__": ends_fn, **DEFAULT, **(env or {})}
    try:
        with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
            exec(_code, g)
    finally:
        sys.argv = argv
        _ends.measure = _real_measure
    return out[0]


def end_stub(*a, **k):
    return {"D": None, "stub": True}
