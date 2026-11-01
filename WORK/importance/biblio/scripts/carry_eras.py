"""Carries a programme's samples of eras a query change leaves almost untouched from the previous version to the
current one, so that only the changed eras are sampled and judged again; each carried entry is marked
`carried_from_version`. The exclusion list keeps only its unmatched canon-citing works, for listing afresh.

Usage: python3 -I scripts/carry_eras.py <id>
Carries top/samples (to1979, 1980-1999, the counts taken from series.json), samples (to1979, 1980-1999) and the
early-tail sample (whole), and resets exclusions/<id>.list.json to the current query. Judgement files are copied
by hand (top/judgements, judgements, early/judgements: the carried eras' lines).
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, query_key, ROOT

pid = sys.argv[1]
q = load("queries.json")[pid]
new = query_key(q)
h = q["history"][-1]
old = h["query"] + (" || " + h["filter"] if h.get("filter") else "")
CARRY = ["to1979", "1980-1999"]


def rekey(path, eras, counts=None):
    d = json.loads(path.read_text())
    assert old in d and new not in d, f"{path}: no entry for the previous version, or one for the current"
    d[new] = {}
    for e in eras:
        x = dict(d[old][e], carried_from_version=h["version"])
        if counts and e in counts:
            x["count"] = counts[e]
        d[new][e] = x
    path.write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")
    print(path.relative_to(ROOT), list(d[new]))


s = load("series.json")["programmes"][pid]
assert s["query"] == new, "series.json is not for the current query"
# a sample's count is the era's matches before exclusions (noise.py subtracts them): series.json's net counts plus
# the top-decile works exclusions.json takes out, as compiled before the new version's early works are judged
top = s["P_top10"]
ex = {int(y): n for y, n in load("exclusions.json")["programmes"].get(pid, {}).get("by_year", {}).get("P_top10", {}).items()}
raw = lambda a, b: sum(top[a - 1925:b - 1924]) + sum(n for y, n in ex.items() if a <= y <= b)
rekey(ROOT / "top" / "samples" / f"{pid}.json", CARRY, {"to1979": raw(1925, 1979), "1980-1999": raw(1980, 1999)})
rekey(ROOT / "samples" / f"{pid}.json", CARRY)
p = ROOT / "early" / "samples" / f"{pid}.json"
d = json.loads(p.read_text())
d[new] = {**d[old], "carried_from_version": h["version"]}
p.write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")
p = ROOT / "exclusions" / f"{pid}.list.json"
d = json.loads(p.read_text())
keep = [w for w in d["works"] if w.get("matched") is False]
p.write_text(json.dumps({"query": new, "years": [], "works": keep}, indent=1, ensure_ascii=False) + "\n")
print("exclusion list reset:", len(d["works"]), "works,", len(keep), "unmatched kept")
