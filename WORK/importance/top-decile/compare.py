"""Per programme, two composite indices side by side: T/U over the drawn years (median, 10th and 90th percentile),
the uptake maximum and its rank, and the top-decile share of P's top-decile term.

    python3 -I WORK/importance/top-decile/compare.py BEFORE.json AFTER.json [--md]

The drawn years run from the record's start to its end (or to the last settled year)."""
import json, pathlib, statistics, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
a, b = (json.loads(pathlib.Path(p).read_text()) for p in sys.argv[1:3])
par = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
Y0, LAST = a["years"][0], a["last"]


def tu(v, p):
    s, e = p["start_year"], min(p["end_year"] or LAST, LAST)
    r = sorted(v["T"][y - Y0] / v["U"][y - Y0] for y in range(max(s, Y0), e + 1) if v["U"][y - Y0])
    if not r:
        return None
    return statistics.median(r), r[len(r) // 10], r[-1 - len(r) // 10]


rows = []
for k, p in par.items():
    x, y = a["programmes"][k], b["programmes"][k]
    t0, t1 = tu(x, p), tu(y, p)
    rows.append({"id": k, "name": p["name"], "tu0": t0, "tu1": t1, "Imax0": x["derived"]["max"], "Imax1": y["derived"]["max"],
                 "rank0": x["derived"]["rank"], "rank1": y["derived"]["rank"],
                 "Ipeak0": x["derived"]["peak_year"], "Ipeak1": y["derived"]["peak_year"]})
rows.sort(key=lambda r: -(r["tu0"] or (0,))[0])
md = "--md" in sys.argv
if md:
    print("| id | programme | T/U median before → after (p10–p90 after) | change | I max after / before | rank before → after | I peak year |")
    print("|---|---|---|---|---|---|---|")
for r in rows:
    t0, t1 = r["tu0"], r["tu1"]
    ch = t1[0] / t0[0] - 1 if t0 and t1 and t0[0] else None
    if md:
        print(f"| {r['id']} | {r['name']} | {t0[0]:.3f} → {t1[0]:.3f} ({t1[1]:.2f}–{t1[2]:.2f}) | {ch:+.0%} | "
              f"{r['Imax1'] / r['Imax0']:.2f} | {r['rank0']} → {r['rank1']} | {r['Ipeak0']}{'' if r['Ipeak0'] == r['Ipeak1'] else ' → ' + str(r['Ipeak1'])} |")
    else:
        print(f"{r['id']:>3} {r['name'][:40]:40} T/U {t0[0]:.3f} -> {t1[0]:.3f} ({ch:+.0%})  Imax x{r['Imax1'] / r['Imax0']:.2f}  rank {r['rank0']}->{r['rank1']}")
med = lambda key, i: statistics.median(r[key][i] for r in rows if r[key])
print(f"\nmedian T/U {med('tu0', 0):.3f} -> {med('tu1', 0):.3f}; median I max ratio "
      f"{statistics.median(r['Imax1'] / r['Imax0'] for r in rows):.2f}")
