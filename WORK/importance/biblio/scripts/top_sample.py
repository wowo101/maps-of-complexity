"""Top-decile samples: per programme and era, 25 works in OpenAlex's top 10 % by field-normalised
citations (seeded sample), or all of them where an era has fewer than 15.

Usage: python3 -I scripts/top_sample.py [programme ids...]   (default: all, in queries.json order)
Era counts come from series.json's P_top10, which must have been fetched for the current query.
Consecutive eras under 15 works are fetched in one list request and split by year.
Writes top/samples/<id>.json keyed by query version (query_key), then era.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import SEED, load, net, query_filter, query_key, ROOT

TOP = "citation_normalized_percentile.is_in_top_10_percent:true"
ERAS = {"to1979": (1925, 1979), "1980-1999": (1980, 1999), "2000-2011": (2000, 2011), "2012-2024": (2012, 2024)}
MIN_SAMPLE, N = 15, 25
SELECT = "id,title,publication_year,primary_topic,keywords"


def era_of(year):
    for era, (a, b) in ERAS.items():
        if year is not None and (a if era != "to1979" else -9999) <= year <= b:
            return era
    return None


def slim(w):
    t = w.get("primary_topic") or {}
    return {"id": w["id"].rsplit("/", 1)[-1], "year": w.get("publication_year"), "title": w.get("title"),
            "topic": t.get("display_name"), "subfield": (t.get("subfield") or {}).get("display_name"),
            "field": (t.get("field") or {}).get("display_name"),
            "keywords": [k.get("display_name") for k in (w.get("keywords") or [])][:5]}


def yr(a, b):
    return f"<{b + 1}" if a == 1925 else f"{a}-{b}"


queries = load("queries.json")
series = load("series.json")["programmes"]
ids = sys.argv[1:] or list(queries)
try:
    for pid in ids:
        e = queries[pid]
        qk = query_key(e)
        s = series[pid]
        if s.get("query") != qk or not s.get("P_top10"):
            print(pid, "series.json P_top10 is not for the current query; run series.py P_all P_top10 --ids", pid)
            continue
        counts = {era: sum(s["P_top10"][y - 1925] for y in range(a, b + 1)) for era, (a, b) in ERAS.items()}
        path = ROOT / "top" / "samples" / f"{pid}.json"
        doc = json.loads(path.read_text()) if path.exists() else {}
        entry = doc.setdefault(qk, {})
        todo = [era for era in ERAS if era not in entry]
        # runs of consecutive small eras, fetched whole in one request
        runs, cur = [], []
        for era in ERAS:
            small = counts[era] < MIN_SAMPLE
            if era in todo and small and counts[era] == 0:
                entry[era] = {"count": 0, "mode": "none", "n": 0, "works": []}
                continue
            if era in todo and small and sum(counts[x] for x in cur) + counts[era] <= N:
                cur.append(era)
                continue
            if cur:
                runs.append(cur); cur = []
            if era in todo and small:
                cur = [era]
            elif era in todo:
                runs.append([era])
        if cur:
            runs.append(cur)
        for run in runs:
            a, b = ERAS[run[0]][0], ERAS[run[-1]][1]
            whole = all(counts[x] < MIN_SAMPLE for x in run)
            params = {"filter": f"{query_filter(e)},{TOP},publication_year:{yr(a, b)}", "per_page": N, "select": SELECT}
            if not whole:
                params.update({"sample": N, "seed": SEED})
            body = net.openalex("/works", params, label=f"top sample {pid} {'+'.join(run)}")
            works = [slim(w) for w in body["results"]]
            for era in run:
                ws = [w for w in works if era_of(w["year"]) == era] if len(run) > 1 else works
                entry[era] = {"count": counts[era], "mode": "all" if whole else "sample", "seed": None if whole else SEED,
                              "n": len(ws), "works": ws}
            path.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
            print(pid, "+".join(run), [counts[x] for x in run], len(works), "remaining", net.state()["remaining"], flush=True)
        path.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
except net.BudgetStop as ex:
    print("STOP:", ex)
print("state", net.state())
