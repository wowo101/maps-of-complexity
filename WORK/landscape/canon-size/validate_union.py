"""How well does the proportional estimate of a sub-canon's citing works match the exact count?

C counts works citing any canon ID once (a union); c_by_work.json holds each work's own citers. For a sub-canon the
scratch runs estimate the union as C x (sum of kept works' citers) / (sum of all works' citers), year by year, the same
rescaling composite.py uses for the 25 % cap. The cache holds exact unions for a few older or stripped canons (one
`cites:` clause, grouped by year); each is compared here with the estimate and with the hard bounds
[max(C - dropped citers, largest kept work), min(C, kept citers)]. Raw cached counts throughout (no exclusions)."""
import json, pathlib, urllib.parse
H = pathlib.Path(__file__).parent
ROOT = H.parents[2]
B = ROOT / "WORK/importance/biblio"
canon = json.loads((B / "canon.json").read_text())
cbw = json.loads((B / "c_by_work.json").read_text())
Y = list(range(1925, 2027))
recs = []
for r in json.loads((H / "cache_cites.json").read_text()):
    if r["group_by"] != "publication_year" or r["other_filters"]:
        continue
    d = json.loads((ROOT / r["file"]).read_text())
    filt = urllib.parse.parse_qs(urllib.parse.urlparse(d["url"]).query)["filter"][0]
    if filt.count("cites:") != 1:
        continue
    recs.append({"ids": frozenset(r["ids"]), "by_year": {int(k): v for k, v in r["by_year"].items()}, "label": d["label"], "fetched": d["fetched"][:10], "count": r["count"]})
rows = []
for pid, e in canon.items():
    full = frozenset(e["cites_ids"])
    fulls = [r for r in recs if r["ids"] == full]
    if not fulls:
        continue
    F = max(fulls, key=lambda r: r["fetched"])
    works = cbw[pid]
    for r in recs:
        s = r["ids"]
        if s == full or not s < full:
            continue
        kept = [w for w in works if set(w["ids"]) <= s]
        part = [w for w in works if set(w["ids"]) & s and not set(w["ids"]) <= s]
        dropped = [w for w in works if not set(w["ids"]) & s]
        if part or not dropped:
            continue
        sa = [sum(w["C"][i] for w in works) for i in range(len(Y))]
        sk = [sum(w["C"][i] for w in kept) for i in range(len(Y))]
        sd = [sum(w["C"][i] for w in dropped) for i in range(len(Y))]
        mk = [max((w["C"][i] for w in kept), default=0) for i in range(len(Y))]
        c = [F["by_year"].get(y, 0) for y in Y]
        est = [c[i] * sk[i] / sa[i] if sa[i] else 0 for i in range(len(Y))]
        lo = [max(c[i] - sd[i], mk[i]) for i in range(len(Y))]
        hi = [min(c[i], sk[i]) for i in range(len(Y))]
        ex = [r["by_year"].get(y, 0) for y in Y]
        # peak-year comparison on 1960-2024 sums and per-year relative error where the exact count is >= 50
        rel = [abs(est[i] - ex[i]) / ex[i] for i in range(len(Y)) if ex[i] >= 50 and 1960 <= Y[i] <= 2024]
        rows.append({"pid": pid, "label": r["label"], "dropped": [w["title"][:40] for w in dropped], "n_kept": len(kept), "n_all": len(works),
                     "exact": sum(ex), "estimate": round(sum(est)), "lower": sum(lo), "upper": sum(hi), "full": sum(c),
                     "median_rel_err_yearly": round(sorted(rel)[len(rel) // 2], 3) if rel else None, "max_rel_err_yearly": round(max(rel), 3) if rel else None,
                     "inside_bounds": all(lo[i] - 1 <= ex[i] <= hi[i] + 1 for i in range(len(Y)))})
single = [x for x in rows if x["n_kept"] == 1]
rows = [x for x in rows if x["n_kept"] >= 2]
errs = sorted(x["estimate"] / x["exact"] - 1 for x in single if x["exact"] >= 1000)
print(f"single works (exact = the work's own citers; {len(single)} cached, {len(errs)} with 1000 or more): estimate error "
      f"{errs[0]:+.1%} to {errs[-1]:+.1%}, median {errs[len(errs) // 2]:+.1%}")
seen = set()
print("| programme | exact sub-canon from | works dropped | full union | exact sub-union | estimate | bounds | yearly error, median / max |")
print("|---|---|---|---|---|---|---|---|")
for x in sorted(rows, key=lambda x: int(x["pid"])):
    key = (x["pid"], tuple(x["dropped"]))
    if key in seen:
        continue
    seen.add(key)
    print(f"| {x['pid']} | {x['label']} | {len(x['dropped'])} of {x['n_all']} ({'; '.join(x['dropped'])[:70]}) | {x['full']} | {x['exact']} | {x['estimate']} ({(x['estimate'] / x['exact'] - 1) * 100:+.1f} %) | {x['lower']}–{x['upper']} | {x['median_rel_err_yearly']} / {x['max_rel_err_yearly']} |")
json.dump(rows, open(H / "validate_union.json", "w"), indent=1)
