"""Review check: differences of the calendar steps against differences of coverage, at lags 1, 3, 5 (5y-window coverage)."""
import json, math, pathlib, sys
import numpy as np
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "WORK/importance/drift"))
import curve
f = curve.fit(curve.REF); step = f["step"]; ash = {int(k): v for k, v in curve.drift["abstract_share"].items()}
ys = [y for y in range(1972, 2023) if y in step]
la5 = {y: math.log(sum(ash[z] for z in range(y-2, y+3))/5) for y in ys}
for lag in (1, 3, 5):
    pairs = [(step[y+lag]-step[y], la5[y+lag]-la5[y]) for y in ys if y+lag in step and y+lag in la5]
    if lag == 5: pairs_n = [(step[y+5]-step[y], la5[y+5]-la5[y]) for y in range(1972, 2018, 5)]
    a = np.array(pairs)
    print(f"lag {lag}: r = {np.corrcoef(a[:,0], a[:,1])[0,1]:.2f} over {len(a)} (overlapping)")
a = np.array(pairs_n); print(f"lag 5 non-overlapping: r = {np.corrcoef(a[:,0], a[:,1])[0,1]:.2f} over {len(a)}"); print(np.round(a, 3))
