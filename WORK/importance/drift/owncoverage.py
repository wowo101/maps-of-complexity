"""The abstract coverage of each programme's own title-matched works: per programme and year, the works its query
matches in the title (drift.json's title counts) and those of them that carry an abstract in OpenAlex
(title.search with has_abstract:true, grouped by year; one request, 10 credits, a programme). composite.py reads
the result to correct the abstract drift (README.md, own-coverage.md). It measures the programmes on the map and
the pin's reference set (composite/scale.json), whose pooled curve stands in where a programme's matches are few.
--check=N also fetches the title matches without an abstract for the N programmes with most title matches in
2015-2024 (10 credits each), to test that drift.json's title counts still match today's snapshot.
Run from the repository root: python3 -I WORK/importance/drift/owncoverage.py [--check=N]
Writes WORK/importance/drift/owncoverage.json."""
import json, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "biblio/scripts"))
import net
from common import load, programmes

by_year = lambda body: {str(g["key"]): g["count"] for g in body["group_by"] if str(g["key"]).isdigit()}
q = load("queries.json")
title = json.loads((HERE / "drift.json").read_text())["title_vs_ta"]
# the programmes on the map and the pin's reference set, whose pooled curve composite.py reads
pin = json.loads((HERE.parent / "composite/scale.json").read_text())["programmes"]
pids = sorted({str(p["id"]) for p in programmes()} | {str(p) for p in pin}, key=int)
missing = [p for p in pids if p not in q or p not in title]
if missing:
    sys.exit(f"queries.json or drift.json lacks programmes {missing}: run drift.py for them first")

def flt(pid, extra=""):
    e = q[pid]
    return f"title.search:{e['query']}" + (("," + e["filter"]) if e.get("filter") else "") + extra

out = {"note": "Per programme (its id) and year: title, the works its query matches in the title (drift.json); "
               "with_abstract, those of them that carry an abstract in OpenAlex. Fetched per programme as dated in fetched.",
       "programmes": {}}
for pid in pids:
    url = net.build_url(net.OA + "/works", {"filter": flt(pid, ",has_abstract:true"), "group_by": "publication_year"})
    body = net.openalex("/works", {"filter": flt(pid, ",has_abstract:true"), "group_by": "publication_year"}, label=f"drift own abstracts {pid}")
    out["programmes"][pid] = {"title": title[pid]["title"], "with_abstract": by_year(body),
                              "fetched": net.cached("openalex", url)["fetched"]}

n = next((int(a.split("=", 1)[1]) for a in sys.argv if a.startswith("--check=")), 0)
if n:
    # the programmes with most title matches 2015-2024, where a newer snapshot would show first
    big = sorted(pids, key=lambda p: -sum(title[p]["title"].get(str(y), 0) for y in range(2015, 2025)))[:n]
    out["snapshot_check"] = {}
    for pid in big:
        body = net.openalex("/works", {"filter": flt(pid, ",has_abstract:false"), "group_by": "publication_year"}, label=f"drift own no abstract {pid}")
        out["snapshot_check"][pid] = by_year(body)

(HERE / "owncoverage.json").write_text(json.dumps(out, sort_keys=True) + "\n")
print(net.state())
