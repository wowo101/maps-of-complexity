"""precision.json from samples/ and judgements/: per programme and query version, per-era verdicts and precision.

precision = y / (y + n); u (unclear) is excluded. "final" holds the current version's per-era precision.
An era with fewer than 25 hits was judged on all its hits. A version that added terms (add_terms.py) is sampled in two
strata, the old query's works and the added clause's alone; its precision is the strata's, weighed by their matched works.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, save, ROOT, ERAS

queries = load("queries.json")
out = {}
for pid, e in queries.items():
    versions = [{"version": h["version"], "query": h["query"], "filter": h.get("filter")} for h in e["history"]]
    versions.append({"version": e["version"], "query": e["query"], "filter": e.get("filter")})
    sp = ROOT / "samples" / f"{pid}.json"
    samples = json.loads(sp.read_text()) if sp.exists() else {}
    rec = {"name": e["name"], "versions": [], "final": None}
    for v in versions:
        key = v["query"] + (" || " + v["filter"] if v.get("filter") else "")
        jp = ROOT / "judgements" / f"{pid}.v{v['version']}.txt"
        if key not in samples or not jp.exists():
            continue
        lines = [l.rstrip("\n").split(" ", 3) for l in jp.read_text().splitlines() if l.strip() and not l.startswith("#")]
        eras = {}
        for era in ERAS:
            if era not in samples[key]:
                continue
            works = samples[key][era]["works"]
            js = [l for l in lines if l[0] == era]
            assert len(js) == len(works), (pid, v["version"], era, len(js), len(works))
            verdicts = []
            for l in js:
                i = int(l[1]); w = works[i]
                assert l[2] in "ynu", l
                verdicts.append({"id": w["id"], "year": w["year"], "title": w["title"], "verdict": l[2], "reason": l[3] if len(l) > 3 else ""})
            y = sum(x["verdict"] == "y" for x in verdicts); n = sum(x["verdict"] == "n" for x in verdicts)
            eras[era] = {"sampled": len(works), "all_hits_judged": len(works) < 25, "y": y, "n": n,
                         "u": len(works) - y - n, "precision": round(y / (y + n), 3) if y + n else None, "works": verdicts}
            strata = samples[key][era].get("strata")
            if strata:  # a version that added terms (add_terms.py): each stratum's precision, weighed by its matched works
                for x, w in zip(verdicts, works):
                    x["stratum"] = w["stratum"]
                per = {}
                for s in strata:
                    ys = sum(x["verdict"] == "y" for x in verdicts if x["stratum"] == s)
                    ns = sum(x["verdict"] == "n" for x in verdicts if x["stratum"] == s)
                    per[s] = {"matched": strata[s], "y": ys, "n": ns, "precision": round(ys / (ys + ns), 3) if ys + ns else None}
                live = {s: v for s, v in per.items() if v["precision"] is not None and v["matched"]}
                tot = sum(v["matched"] for v in live.values())
                eras[era]["strata"] = per
                eras[era]["all_hits_judged"] = False
                eras[era]["precision"] = round(sum(v["matched"] * v["precision"] for v in live.values()) / tot, 3) if tot else None
        rec["versions"].append({**v, "eras": eras})
        if v["version"] == e["version"]:
            rec["final"] = {era: x["precision"] for era, x in eras.items()}
    out[pid] = rec
save("precision.json", out)
for pid, r in out.items():
    print(pid, r["name"][:30].ljust(30), [(v["version"], {k: x["precision"] for k, x in v["eras"].items()}) for v in r["versions"]])
