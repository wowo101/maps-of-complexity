"""Throwaway (drift review, 2026-10-21): per programme, the title-only and title-and-abstract matches by era,
the title share, and the drift factor composite.py applies at a few years. Run from the repository root:
    python3 -I WORK/importance/drift/profile.py"""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[3]
W = ROOT / "WORK/importance"
drift = json.loads((W / "drift/drift.json").read_text())
pin = json.loads((W / "composite/scale.json").read_text())["drift_fallback"]
par = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
S = lambda s, y, h=4: sum(s.get(str(z), 0) for z in range(y - h, y + h + 1))


def factor(v, y):
    t = sum(v["title"].get(str(z), 0) for z in range(2000, 2021)); ta = sum(v["title_abstract"].get(str(z), 0) for z in range(2000, 2021))
    calib = ta / t if t >= 10 else 1 / pin["reference"]
    if S(v["title_abstract"], y) and S(v["title"], y) >= 3:
        return calib * S(v["title"], y) / S(v["title_abstract"], y), True
    g = pin["median"].get(str(y)) or pin["reference"]
    return g / pin["reference"], False


ERAS = [(1925, 1979), (1980, 1999), (2000, 2011), (2012, 2024)]
tot = lambda s, a, b: sum(s.get(str(y), 0) for y in range(a, b + 1))
rows = []
for pid in sorted(par):
    v = drift["title_vs_ta"][str(pid)]
    st = par[pid]["start_year"]
    T = tot(v["title"], st, 2024); TA = tot(v["title_abstract"], st, 2024)
    share = [tot(v["title"], a, b) / tot(v["title_abstract"], a, b) if tot(v["title_abstract"], a, b) else None for a, b in ERAS]
    f = {y: factor(v, y) for y in (1975, 1990, 2005, 2015, 2024)}
    rows.append((pid, par[pid]["name"], st, T, TA, T / TA if TA else 0, share, f))
rows.sort(key=lambda r: -r[5])
print("| id | programme | start | title | t+a | title share | by era (to79, 80-99, 00-11, 12-24) | factor 1975 / 1990 / 2005 / 2015 / 2024 (* fallback) |")
for pid, n, st, T, TA, sh, share, f in rows:
    es = " / ".join("–" if s is None else f"{s:.2f}" for s in share)
    fs = " / ".join(f"{x:.2f}{'' if own else '*'}" for x, own in f.values())
    print(f"| {pid} | {n} | {st} | {T} | {TA} | {sh:.2f} | {es} | {fs} |")
print("median title share since start", round(sorted(r[5] for r in rows)[len(rows) // 2], 3))
