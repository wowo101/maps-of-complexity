"""Review check: own title-corpus coverage (owncov.json) against home-field coverage, each over its 2000-2020 mean, +-2 years."""
import json, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(HERE))
import factor as F
own = json.loads((HERE / "owncov.json").read_text()); drift = json.loads((HERE.parent / "drift.json").read_text())["title_vs_ta"]
for pid, w in own.items():
    T = drift[pid]["title"]
    def oc(y, h=2):
        a = sum(w.get(str(z), 0) for z in range(y-h, y+h+1)); t = sum(T.get(str(z), 0) for z in range(y-h, y+h+1)); return (a / t if t >= 20 else None), t
    ref = [oc(y)[0] for y in range(2000, 2021) if oc(y)[0] is not None]; ref = sum(ref) / len(ref)
    hf = F.factor(pid)  # ref/a
    print(f"\n{F.par[pid]['name']}: own title corpus coverage, raw and over its 2000-2020 mean | home-field factor's inverse (a/ā)")
    for y in (1965, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2018, 2020, 2022, 2024):
        c, t = oc(y)
        if c is None: continue
        print(f"  {y}: own {c:.2f} -> {c/ref:.2f} (T={t}) | fields {1/hf[y]:.2f}   own/fields {c/ref*hf[y]:.2f}")
