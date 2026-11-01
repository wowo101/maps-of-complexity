"""Strands by steepness: vertical travel between the source's centreline at the split and the target's at the
merge, over the horizontal run, in the river's px. Lists the steepest, and marks those that reach their target
within five years of its start (early influences).
python3 -I WORK/river/early-sources/steep.py [pinned.json]
"""
import json, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[3]
pin = json.loads(pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / "src/lib/river/pinned.json").read_text())
P = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text())}
R = {r["id"]: r for r in json.loads((ROOT / "src/data/relationships.json").read_text())}
Y0, Y1, W = 1925, 2027, 2400
pxy = W / (Y1 - Y0)
y = {pid: ys for pid, ys in pin["y"]}
def at(pid, t):
    ys = y[pid]; i = t - Y0
    vals = [(abs(j - i), v) for j, v in enumerate(ys) if v is not None]
    return min(vals)[1]
rows = []
for rid, split, merge in pin["splits"]:
    r = R[rid]; s, t = r["source_id"], r["target_id"]
    # a founder reaches its target at the target's start
    end = max(merge, P[t]["start_year"])
    dy = abs(at(t, end) - at(s, split)); dx = max(1, end - split) * pxy
    early = merge - P[t]["start_year"] <= 5
    rows.append((dy / dx, rid, P[s]["name"], P[t]["name"], split, end, P[t]["start_year"], round(dy), early, r["strength"]))
rows.sort(reverse=True)
print(f"strands {len(rows)}; slope > 1: {sum(r[0] > 1 for r in rows)} (early {sum(r[0] > 1 and r[8] for r in rows)}); "
      f"slope > 0.7: {sum(r[0] > 0.7 for r in rows)} (early {sum(r[0] > 0.7 and r[8] for r in rows)}); "
      f"mean slope of early strands {sum(r[0] for r in rows if r[8]) / max(1, sum(r[8] for r in rows)):.2f}")
for r in rows[:15]:
    print(f"{r[0]:.2f}  {r[1]:>3}  {r[2][:30]} -> {r[3][:30]}  split {r[4]} merge {r[5]} (start {r[6]})  dy {r[7]} px  strength {r[9]}{'  early' if r[8] else ''}")
