"""Review check: the abstract coverage of each programme's own title-matched works (title.search with has_abstract:true,
grouped by year; one OpenAlex request each, via net.py with its cache and ledger redirected into review-check/cache, so
the branch's cache is untouched), over the title-only counts in drift.json. Writes review-check/owncov.json.
Run from the worktree root: python3 -I WORK/importance/drift/review-check/owncov.py"""
import json, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent; W = HERE.parents[1]
sys.path.insert(0, str(W / "biblio/scripts"))
import net
from common import load
net.CACHE = HERE / "cache"; net.LEDGER = HERE / "cache/ledger.jsonl"
PIDS = ["31", "12", "10", "38", "24", "48", "50", "64", "1", "14", "4", "13", "33", "41", "22", "8", "17", "40", "63", "18"]
q = load("queries.json")
out = {}
for pid in PIDS:
    e = q[pid]; extra = ("," + e["filter"]) if e.get("filter") else ""
    body = net.openalex("/works", {"filter": f"title.search:{e['query']}{extra},has_abstract:true", "group_by": "publication_year"}, label=f"review owncov {pid}")
    out[pid] = {str(g["key"]): g["count"] for g in body["group_by"] if str(g["key"]).isdigit()}
    if net.state()["credits"] > 30: print("credit cap reached"); break
(HERE / "owncov.json").write_text(json.dumps(out))
print(net.state())
