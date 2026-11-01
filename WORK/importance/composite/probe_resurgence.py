"""Top-decile works of a programme in a period: the most cited, and the field mix against an
earlier period. Run: python3 -I WORK/importance/composite/probe_resurgence.py 6 5"""
import sys, pathlib, json
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent / "biblio/scripts"))
from common import load, query_filter
import net
q = load("queries.json")
out = {}
for pid in sys.argv[1:]:
    e = q[pid]; f = query_filter(e); top = "citation_normalized_percentile.is_in_top_10_percent:true"
    res = {"name": e["name"]}
    for era in ("1975-1995", "2010-2024"):
        g = net.openalex("/works", {"filter": f"{f},{top},publication_year:{era}", "group_by": "primary_topic.field.id"}, label=f"resurg fields {pid} {era}")
        tot = sum(x["count"] for x in g["group_by"]) or 1
        res[era] = [(x["key_display_name"], round(x["count"] / tot, 2)) for x in g["group_by"][:5]]
    w = net.openalex("/works", {"filter": f"{f},{top},publication_year:2010-2024", "sort": "cited_by_count:desc", "per_page": "15", "select": "title,publication_year,cited_by_count,primary_topic"}, label=f"resurg top {pid}")
    res["top"] = [(x["publication_year"], x["cited_by_count"], x["title"][:90], (x.get("primary_topic") or {}).get("field", {}).get("display_name")) for x in w["results"]]
    out[pid] = res
pathlib.Path(__file__).with_name("resurgence.json").write_text(json.dumps(out, indent=1))
for pid, r in out.items():
    print("==", r["name"]); print(" fields 1975-95:", r["1975-1995"]); print(" fields 2010-24:", r["2010-2024"])
    for t in r["top"]: print("  ", t)
print(net.state())
