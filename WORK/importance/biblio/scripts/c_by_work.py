"""C per canonical work: works citing the work (its primary ID or any alias) per publication year, 1 credit each.

Lets the composite see which canon works drive C (e.g. a founding paper later cited mainly by another field).
Writes c_by_work.json: per programme, per resolved work, the yearly counts 1925-2026 and the total.
"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, save, net, ROOT

Y = list(range(1925, 2027))
canon = load("canon.json")
out = load("c_by_work.json") if (ROOT / "c_by_work.json").exists() else {}
try:
    for pid, c in canon.items():
        rows = []
        for w in c["works"]:
            if not w["openalex"]:
                continue
            ids = [w["openalex"]["id"]] + w["aliases"]
            b = net.openalex("/works", {"filter": "cites:" + "|".join(ids), "group_by": "publication_year"}, label=f"C work {pid}")
            d = {int(g["key"]): g["count"] for g in b["group_by"] if str(g["key"]).isdigit()}
            rows.append({"title": w["title"], "year": w["year"], "ids": ids, "total": b["meta"]["count"], "C": [d.get(y, 0) for y in Y]})
        out[pid] = sorted(rows, key=lambda r: -r["total"])
except net.BudgetStop as e:
    print("STOP:", e)
save("c_by_work.json", out)
print(len(out), "programmes", net.state())
