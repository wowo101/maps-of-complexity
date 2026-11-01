"""Drift checks: (1) OpenAlex's share of works with an abstract per year; (2) per programme, works
matched in the title alone against title and abstract, per year; (3) mean reference-list length per
year from seeded samples. Run from the repository root: python3 -I WORK/importance/drift/drift.py
Writes WORK/importance/drift/drift.json."""
import json, sys, pathlib, statistics
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "biblio/scripts"))
from common import load
import net
YEARS = list(range(1925, 2027))
by_year = lambda body: {int(g["key"]): g["count"] for g in body["group_by"] if str(g["key"]).isdigit()}
out = {}
allw = by_year(net.openalex("/works", {"group_by": "publication_year"}, label="drift all"))
absw = by_year(net.openalex("/works", {"filter": "has_abstract:true", "group_by": "publication_year"}, label="drift abstracts"))
out["abstract_share"] = {y: absw.get(y, 0) / allw[y] for y in YEARS if allw.get(y)}
q = load("queries.json")
out["title_vs_ta"] = {}
for pid, e in q.items():
    extra = ("," + e["filter"]) if e.get("filter") else ""
    t = by_year(net.openalex("/works", {"filter": f"title.search:{e['query']}{extra}", "group_by": "publication_year"}, label=f"drift title {pid}"))
    ta = by_year(net.openalex("/works", {"filter": f"title_and_abstract.search:{e['query']}{extra}", "group_by": "publication_year"}, label=f"drift ta {pid}"))
    out["title_vs_ta"][pid] = {"title": t, "title_abstract": ta}
refs = {}
for y in range(1950, 2025, 5):
    b = net.openalex("/works", {"filter": f"publication_year:{y},type:article", "sample": "200", "seed": "7", "per_page": "200", "select": "referenced_works_count"}, label=f"drift refs {y}")
    vals = [w.get("referenced_works_count") or 0 for w in b["results"]]
    refs[y] = {"mean": statistics.mean(vals), "median": statistics.median(vals), "with_refs": sum(1 for v in vals if v) / len(vals)}
out["references"] = refs
(HERE / "drift.json").write_text(json.dumps(out))
print(net.state())
