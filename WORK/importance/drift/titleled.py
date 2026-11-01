"""Throwaway (drift review, 2026-10-21): the programme-specific part of the current drift factor, its factor over the
calendar curve's (both 1 on average over 2000-2020), from the start (or 1960) to 2024, in the years where the
programme's own ratio is used (no fallback). Above 1 the programme put its name in titles more than the database's
drift predicts (a title-led phase), below 1 less. Prints the programmes by the spread of that part, with the years of
its extremes and the title matches behind them. Run from the repository root:
    python3 -I WORK/importance/drift/titleled.py"""
import json, pathlib

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
drift = json.loads((HERE / "drift.json").read_text())
pin = json.loads((ROOT / "WORK/importance/composite/scale.json").read_text())["drift_fallback"]
cal = {int(k): v for k, v in json.loads((HERE / "calendar.json").read_text())["factor"].items()}
par = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
S = lambda s, y, h=4: sum(s.get(str(z), 0) for z in range(y - h, y + h + 1))
rows = []
for pid, p in par.items():
    v = drift["title_vs_ta"][pid]
    t = sum(v["title"].get(str(z), 0) for z in range(2000, 2021)); ta = sum(v["title_abstract"].get(str(z), 0) for z in range(2000, 2021))
    calib = ta / t if t >= 10 else 1 / pin["reference"]
    part = {}
    for y in range(max(1960, p["start_year"]), 2025):
        if S(v["title_abstract"], y) and S(v["title"], y) >= 3:
            part[y] = calib * S(v["title"], y) / S(v["title_abstract"], y) / cal[y]
    # years resting on fewer than 30 title matches: the part is mostly counting noise there
    thin = sum(1 for y, x in part.items() if S(v["title"], y) < 30 and not 2 / 3 <= x <= 1.5)
    part = {y: x for y, x in part.items() if S(v["title"], y) >= 30}
    if not part:
        rows.append((0, pid, p["name"], None, 0, 0, None, 0, 0, 0, thin))
        continue
    hi = max(part, key=part.get); lo = min(part, key=part.get)
    late = sum(part.get(y, 1) for y in range(2020, 2025)) / 5
    rows.append((part[hi] / part[lo], pid, p["name"], hi, part[hi], S(v["title"], hi), lo, part[lo], S(v["title"], lo), late, thin))
rows.sort(reverse=True)
print("| programme | spread (max / min), years with 30+ title matches | highest: year, part, title matches +-4 | lowest: year, part, title matches +-4 | mean part 2020–24 | thin years outside 2/3–1.5 |")
print("|---|---|---|---|---|---|")
for spread, pid, name, hi, ph, th, lo, pl, tl, late, thin in rows:
    if hi is None:
        print(f"| {pid} {name} | – | – | – | – | {thin} |")
        continue
    print(f"| {pid} {name} | {spread:.1f} | {hi}, {ph:.2f}, {th} | {lo}, {pl:.2f}, {tl} | {late:.2f} | {thin} |")
