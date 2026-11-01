"""The language round (2026-10-22): how many of the works an added clause brings (its stratum, `(added) NOT (base)`,
add_terms.py) also match a neighbouring programme's query, all years, before exclusions; written to
probes/languages-overlap.json. One request a pair (10 credits)."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, net, search_filter, ROOT as B  # noqa
q = load("queries.json")
PAIRS = {"14": ["29", "13", "4", "49", "45"], "13": ["29", "14", "1"]}
out = {}
for a, nbs in PAIRS.items():
    e = q[a]
    base = next(h for h in e["history"] if h["version"] == e["added_base"])
    stratum = f"({e['added']}) NOT ({base['query']})"
    n_add = net.openalex("/works", {"filter": search_filter(stratum), "per_page": 1, "select": "id"}, label=f"added {a} count")["meta"]["count"]
    for b in nbs:
        f = search_filter(f"({stratum}) AND ({q[b]['query']})") + ("," + q[b]["filter"] if q[b].get("filter") else "")
        n = net.openalex("/works", {"filter": f, "per_page": 1, "select": "id"}, label=f"added overlap {a} {b}")["meta"]["count"]
        out[f"{a}-{b}"] = {"added": n_add, "both": n, "share_of_added": round(n / n_add, 4) if n_add else None}
        print(a, e["name"][:28], "| added", n_add, "|", b, q[b]["name"][:30], "| both", n, f"| {100 * n / n_add:.1f} % of the added")
(B / "probes" / "languages-overlap.json").write_text(json.dumps(out, indent=1) + "\n")
print(net.state())
