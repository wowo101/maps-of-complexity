"""Each programme's peak uptake I and peak G, with the scaled indicators P, C, B at I's peak (index.json)."""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
d = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
Y = list(range(d["years"][0], d["years"][1] + 1))
rows = []
for pid, v in d["programmes"].items():
    I = v["I"]; m = max(x for x in I if x is not None); y = Y[I.index(m)]; i = Y.index(y)
    G = v["G"]; gm = max(x for x in G if x is not None); gy = Y[G.index(gm)]
    rows.append((m, pid, v["name"][:32], y, v["P"][i], v["C"][i], v["B"][i], v["boost"][i], gm, gy))
rows.sort(reverse=True)
for r in rows:
    print("%5.2f %3s %-32s %d P%6.2f C%6.2f B%6.2f boost%.2f  Gmax %5.2f (%d)" % r)
