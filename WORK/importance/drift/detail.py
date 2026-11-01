"""Throwaway (drift review, 2026-10-21): for the named programmes, the drift factor by year under the current rule
and the calendar curve, the title share, the title matches, and G over its maximum at a few years in both indices.
Run from the repository root after variants.py cur calendar:
    python3 -I WORK/importance/drift/detail.py 31 4 64 12 10 14 [--fallback]"""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
drift = json.loads((HERE / "drift.json").read_text())
pin = json.loads((ROOT / "WORK/importance/composite/scale.json").read_text())["drift_fallback"]
cal = json.loads((HERE / "calendar.json").read_text())["factor"]
par = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text())}
S = lambda s, y, h=4: sum(s.get(str(z), 0) for z in range(y - h, y + h + 1))
idx = {n: json.loads((HERE / "variants" / n / "index.json").read_text())["programmes"] for n in ("cur", "calendar", "off")}


def cur_factor(pid, y):
    v = drift["title_vs_ta"][pid]
    t = sum(v["title"].get(str(z), 0) for z in range(2000, 2021)); ta = sum(v["title_abstract"].get(str(z), 0) for z in range(2000, 2021))
    calib = ta / t if t >= 10 else 1 / pin["reference"]
    if S(v["title_abstract"], y) and S(v["title"], y) >= 3:
        return calib * S(v["title"], y) / S(v["title_abstract"], y), False
    return (pin["median"].get(str(y)) or pin["reference"]) / pin["reference"], True


YS = [1955, 1965, 1975, 1985, 1995, 2005, 2010, 2015, 2020, 2024]
for pid in [a for a in sys.argv[1:] if not a.startswith("--")]:
    v = drift["title_vs_ta"][pid]
    print(f"\n### {pid} {par[pid]['name']} (start {par[pid]['start_year']})\n")
    print("| year | " + " | ".join(map(str, YS)) + " |")
    print("|---" * (len(YS) + 1) + "|")
    print("| title matches (+-4) | " + " | ".join(str(S(v["title"], y)) for y in YS) + " |")
    print("| title share (+-4) | " + " | ".join(f"{S(v['title'], y) / S(v['title_abstract'], y):.2f}" if S(v["title_abstract"], y) else "–" for y in YS) + " |")
    print("| factor now | " + " | ".join(f"{f:.2f}{'*' if fb else ''}" for f, fb in (cur_factor(pid, y) for y in YS)) + " |")
    print("| factor, calendar | " + " | ".join(f"{cal[str(y)]:.2f}" for y in YS) + " |")
    for n in ("cur", "calendar", "off"):
        G = idx[n][pid]["G"][: 2024 - 1925 + 1]
        gm = max(g for g in G if g is not None)
        print(f"| G / max, {n} | " + " | ".join(f"{G[y - 1925] / gm:.2f}" for y in YS) + " |")
if "--fallback" in sys.argv:
    # programme-years from the start (or 1950) to 2024 that take the fallback, and the factor's spread
    n = tot = 0
    for pid, p in par.items():
        if p.get("kind", "programme") != "programme":
            continue
        for y in range(max(1950, p["start_year"]), 2025):
            tot += 1; n += cur_factor(pid, y)[1]
    print(f"\nfallback in {n} of {tot} programme-years from the start (or 1950) to 2024")
