"""Throwaway: which works of a programme's added strata (samples/<id>.json and top/samples/<id>.json under the current
version, stratum "added") a refined clause still matches, with the precision verdicts given so far
(judgements/<id>.v<N>.txt), and the refined stratum's matched works per era.
    python3 -I refine_check.py <id> '<refined clause>'"""
import json, pathlib, sys
B = pathlib.Path(__file__).resolve().parents[2] / "biblio"
sys.path.insert(0, str(B / "scripts"))
from common import load, net, query_key  # noqa: E402

pid, clause = sys.argv[1:3]
e = load("queries.json")[pid]
old = next(h for h in e["history"] if h["version"] == e.get("added_base", e["version"] - 1))
key = query_key(e)
sf = f"title_and_abstract.search:({clause}) NOT ({old['query']})" + ("," + e["filter"] if e.get("filter") else "")
assert "," not in clause
ps = json.loads((B / "samples" / f"{pid}.json").read_text())[key]
ts = json.loads((B / "top/samples" / f"{pid}.json").read_text())[key]
jl = {}
jp = B / "judgements" / f"{pid}.v{e['version']}.txt"
for l in jp.read_text().splitlines():
    if l.strip() and not l.startswith("#"):
        era, i, v = l.split(" ", 3)[:3]
        jl[(era, int(i))] = v
ids = sorted({w["id"] for x in ps.values() for w in x["works"] if w.get("stratum") == "added"} |
             {w["id"] for x in ts.values() for w in x["works"] if w.get("stratum") == "added"})
hit = set()
for i in range(0, len(ids), 50):
    b = net.openalex("/works", {"filter": sf + ",openalex:" + "|".join(ids[i:i + 50]), "per_page": 50, "select": "id"},
                     label=f"refine {pid}")
    hit |= {r["id"].rsplit("/", 1)[-1] for r in b["results"]}
for era, x in ps.items():
    kept = [(i, jl.get((era, i))) for i, w in enumerate(x["works"]) if w.get("stratum") == "added" and w["id"] in hit]
    lost = [(i, jl.get((era, i))) for i, w in enumerate(x["works"]) if w.get("stratum") == "added" and w["id"] not in hit]
    y = sum(v == "y" for _, v in kept); n = sum(v == "n" for _, v in kept)
    print("precision", era, "kept", len(kept), f"y {y} n {n}", "precision", round(y / (y + n), 3) if y + n else None,
          "| dropped", len(lost), "y", sum(v == "y" for _, v in lost), "n", sum(v == "n" for _, v in lost))
for era, x in ts.items():
    a = [w for w in x["works"] if w.get("stratum") == "added"]
    print("top", era, "added", len(a), "kept", sum(w["id"] in hit for w in a))
cnt = net.openalex("/works", {"filter": sf, "group_by": "publication_year"}, label=f"refine {pid} P_all")
by = {int(g["key"]): g["count"] for g in cnt["group_by"] if str(g["key"]).isdigit()}
top = net.openalex("/works", {"filter": sf + ",citation_normalized_percentile.is_in_top_10_percent:true", "group_by": "publication_year"},
                   label=f"refine {pid} P_top10")
tb = {int(g["key"]): g["count"] for g in top["group_by"] if str(g["key"]).isdigit()}
for name, (a, b2) in {"to1979": (1925, 1979), "1980-1999": (1980, 1999), "2000-2011": (2000, 2011), "2012-2024": (2012, 2024),
                      "2000-2026": (2000, 2026)}.items():
    print("refined stratum", name, sum(v for y, v in by.items() if a <= y <= b2), "top", sum(v for y, v in tb.items() if a <= y <= b2))
print(net.state())
