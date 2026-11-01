"""Throwaway: the end rule as now in ends.py (composite/index.json) against variant C's reference run
(ends-variant/harness.py C on the same data, saved as languages/work/out-C-reference.json)."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "WORK/importance/composite"))
import ends  # noqa: E402
idx = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())["programmes"]
ref = json.loads((ROOT / "WORK/importance/languages/work/out-C-reference.json").read_text())["programmes"]
recs = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
same = 0
for pid, r in ref.items():
    e = idx[pid]["derived"]["lifecycle"]["end"]
    a = (e["status"], e["verdict"], e["D"], ends.choose(e, recs[pid]["end_year"]))
    b = (r["end"]["status"], r["end"]["verdict"], r["end"]["D"], r["rule"])
    if a == b:
        same += 1
    else:
        print(pid, r["name"][:34].ljust(34), "now", a, e["confidence"], e["range"], "| ref", b, r["end"]["confidence"], r["end"]["range"])
print(same, "of", len(ref), "agree on status, verdict, D and the rule's year")
