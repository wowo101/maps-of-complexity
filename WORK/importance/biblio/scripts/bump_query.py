"""Replaces a programme's query with a refined version, keeping the old one in its history.

Usage: python3 -I scripts/bump_query.py <id> '<new query>' '<reason>' [--filter '<extra filter>' | --no-filter]
       python3 -I scripts/bump_query.py <id> --add '<clause>' '<reason>'
--add makes the new query the old one OR the clause and records the clause as `added` (and the version it was added to
as `added_base`; --base N adds it to version N's query instead), so that add_terms.py samples the works only the clause
matches as a stratum of their own beside that version's judged samples.
"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, save
pid = sys.argv[1]
q = load("queries.json")
e = q[pid]
added = None
if sys.argv[2] == "--add":
    added, reason = sys.argv[3:5]
    # --base N: the clause is added to version N's query (a refined clause replacing one added before)
    base = int(sys.argv[sys.argv.index("--base") + 1]) if "--base" in sys.argv else e["version"]
    bq = e["query"] if base == e["version"] else next(h for h in e["history"] if h["version"] == base)["query"]
    newq = f"({bq}) OR ({added})"
else:
    newq, reason = sys.argv[2:4]
e["history"].append({"version": e["version"], "query": e["query"], "filter": e.get("filter"), "replaced_because": reason,
                     **({"added": e["added"], "added_base": e["added_base"]} if e.get("added") else {})})
e["query"] = newq
e.pop("added", None)
e.pop("added_base", None)
if added:
    e["added"] = added
    e["added_base"] = base
if "--filter" in sys.argv:
    e["filter"] = sys.argv[sys.argv.index("--filter") + 1]
elif "--no-filter" in sys.argv:
    e["filter"] = None
e["version"] += 1
assert "," not in newq
save("queries.json", q)
print(pid, "now version", e["version"])
