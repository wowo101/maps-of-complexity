"""Throwaway (drift review, 2026-10-21): the range of composite.py's drift factor over the programmes alive in a few
years (start at or before the year). Runs composite.py's set-up only, writing nothing. Run from the repository root:
    python3 -I WORK/importance/drift/factors.py"""
import pathlib, sys

COMP = pathlib.Path(__file__).resolve().parents[1] / "composite/composite.py"
src = COMP.read_text()
g = {"__name__": "factors", "__file__": str(COMP)}
sys.argv = [str(COMP)]
exec(compile(src[: src.index("# ---- raw indicators per programme")], str(COMP), "exec"), g)
for y in (1950, 1960, 1970, 1975, 1990, 2000, 2010, 2020, 2024):
    vals = sorted(g["drift_factor"](pid, y) for pid, p in g["paradigms"].items() if p["start_year"] <= y)
    print(f"{y}: {len(vals)} programmes, factor {vals[0]:.2f}-{vals[-1]:.2f}, median {vals[len(vals) // 2]:.2f}")
