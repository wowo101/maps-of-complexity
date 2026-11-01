"""Phase 4 (2026-10-21): works matching both a new programme's query and a neighbour's (all years, before exclusions), as a share of the smaller programme's matched works in series.json."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, net, search_filter, ROOT as B  # noqa
q = load("queries.json")
S = load("series.json")["programmes"]
PAIRS = [("70", "10"), ("70", "32"), ("70", "53"), ("70", "24"),
         ("71", "8"), ("71", "28"), ("71", "10"), ("71", "22"), ("71", "66"),
         ("72", "32"), ("72", "50"), ("72", "63"), ("72", "43"), ("72", "52"), ("72", "9")]
out = {}
for a, b in PAIRS:
    qa, qb = q[a], q[b]
    f = search_filter(f"({qa['query']}) AND ({qb['query']})")
    for e in (qa, qb):
        if e.get("filter"):
            f += "," + e["filter"]
    body = net.openalex("/works", {"filter": f, "per_page": 1, "select": "id"}, label=f"p4 overlap {a} {b}")
    n = body["meta"]["count"]
    na, nb = sum(x or 0 for x in S[a]["P_all"]), sum(x or 0 for x in S[b]["P_all"])
    small = min(na, nb)
    out[f"{a}-{b}"] = {"both": n, "matched": [na, nb], "share_of_smaller": round(n / small, 4)}
    print(a, qa["name"][:28], "|", b, qb["name"][:30], "| both", n, "| matched", na, nb, "| share of smaller", f"{100 * n / small:.1f} %")
(B / "probes" / "p4-overlap.json").write_text(json.dumps(out, indent=1) + "\n")
print(net.state())
