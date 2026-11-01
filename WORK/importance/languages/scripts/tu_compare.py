"""Throwaway: per programme, T/U (median over the drawn years, start to end or 2024, of the smoothed T over U), the
uptake maximum and its rank, and G's dates, between two index.json files.
    python3 -I tu_compare.py <before index.json> <after index.json> [--all]"""
import json, pathlib, statistics, sys
ROOT = pathlib.Path(__file__).resolve().parents[4]
a, b = (json.loads(pathlib.Path(p).read_text()) for p in sys.argv[1:3])
recs = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
Y0 = a["years"][0]


def tu(v, p):
    end = p["end_year"] or 2024
    xs = [t / u for y, t, u in zip(range(Y0, 2025), v["T"], v["U"]) if p["start_year"] <= y <= min(end, 2024) and u and t is not None]
    return statistics.median(xs) if xs else None


def ranks(ix):
    m = {k: max(x for x in v["I"][: 2024 - Y0 + 1] if x is not None) for k, v in ix["programmes"].items()}
    return m, {k: r + 1 for r, k in enumerate(sorted(m, key=lambda k: -m[k]))}


ma, ra = ranks(a)
mb, rb = ranks(b)
print("| id | programme | T/U median before → after | change | I max after / before | rank before → after | emergence | G peak |")
print("|---|---|---|---|---|---|---|---|")
for k, p in sorted(recs.items(), key=lambda kv: int(kv[0])):
    va, vb = a["programmes"][k], b["programmes"][k]
    ta, tb = tu(va, p), tu(vb, p)
    la, lb = va["derived"]["lifecycle"], vb["derived"]["lifecycle"]
    ea, eb = la["dating"]["emergence"]["measured"], lb["dating"]["emergence"]["measured"]
    pa = (la["dating"]["peak_start"]["measured"], la["dating"]["peak_end"]["measured"])
    pb = (lb["dating"]["peak_start"]["measured"], lb["dating"]["peak_end"]["measured"])
    ch = (tb / ta - 1) if ta and tb is not None else None
    moved = ch is not None and abs(ch) >= 0.02 or ra[k] != rb[k] or abs(mb[k] / ma[k] - 1) >= 0.02 or ea != eb or pa != pb
    if moved or "--all" in sys.argv:
        print(f"| {k} | {p['name']} | {ta:.3f} → {tb:.3f} | {'' if ch is None else f'{ch:+.0%}'} | {mb[k] / ma[k]:.2f} | {ra[k]} → {rb[k]} | "
              f"{ea}{'' if ea == eb else f' → {eb}'} | {pa[0]}–{pa[1]}{'' if pa == pb else f' → {pb[0]}–{pb[1]}'} |")
