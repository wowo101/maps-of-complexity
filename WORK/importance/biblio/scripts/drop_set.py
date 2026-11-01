"""Lists the works a query refinement would remove: those matching the current query AND a clause.

Usage: python3 -I scripts/drop_set.py <id> '<clause>' [--max 400]
One group_by (10 credits) for the yearly counts and one list request per 200 works (10 credits each, up to --max).
Prints counts per decade (all and top-decile) and every listed work, for judging before the change is made.
"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, net, query_filter

args = sys.argv[1:]
pid, clause = args[0], args[1]
mx = int(args[args.index("--max") + 1]) if "--max" in args else 400
e = load("queries.json")[pid]
assert "," not in clause
f = query_filter(e) + ",title_and_abstract.search:" + clause
try:
    g = net.openalex("/works", {"filter": f, "group_by": "publication_year"}, label=f"drop count {pid}")
    dec = {}
    for x in g["group_by"]:
        if str(x["key"]).isdigit():
            d = int(x["key"]) // 10 * 10
            dec[d] = dec.get(d, 0) + x["count"]
    print(f"#### {pid} {e['name']}: current AND {clause}")
    print("  per decade:", dict(sorted(dec.items())), "total", sum(dec.values()))
    out, page = [], 1
    while len(out) < mx:
        b = net.openalex("/works", {"filter": f, "per_page": 200, "page": page, "sort": "cited_by_count:desc",
                                    "select": "id,title,publication_year,citation_normalized_percentile,primary_topic"}, label=f"drop list {pid}")
        out += b["results"]
        if len(out) >= b["meta"]["count"] or not b["results"]:
            break
        page += 1
except net.BudgetStop as ex:
    sys.exit(f"STOP: {ex}")
for w in out[:mx]:
    t = (w.get("citation_normalized_percentile") or {}).get("is_in_top_10_percent")
    sub = ((w.get("primary_topic") or {}).get("subfield") or {}).get("display_name")
    print(f"  {w['id'].rsplit('/', 1)[-1]} {w.get('publication_year')} {'*' if t else ' '} {(w.get('title') or '')[:110]} | {sub}")
print("  credits", net.state())
