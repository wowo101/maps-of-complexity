"""Tests a candidate query against the early-tail works already judged: which it would drop, with their verdicts.

Usage: python3 -I scripts/early_subset.py <id> '<candidate query>' [--filter '<extra filter>']
Runs the candidate and the current query on the judged early-tail ids (one request per 50 ids each, 10 credits),
so works the current query no longer matches are reported as drift, not as drops. Writes nothing.
"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, net, query_filter, search_filter
import early

args = sys.argv[1:]
pid, cand = args[0], args[1]
extra = args[args.index("--filter") + 1] if "--filter" in args else None
e = load("queries.json")[pid]
cf = search_filter(cand) + ("," + extra if extra else "")
_, j = early.judged(pid, e)
works = [(d, w) for d, x in j.items() for w in x["works"]]


def matched(ids, f, label):
    hit = set()
    for i in range(0, len(ids), 50):
        chunk = ids[i:i + 50]
        b = net.openalex("/works", {"filter": f + ",openalex:" + "|".join(chunk), "per_page": 50, "select": "id"}, label=label)
        hit |= {r["id"].rsplit("/", 1)[-1] for r in b["results"]}
    return hit


ids = sorted({w["id"] for _, w in works})
try:
    hit = matched(ids, cf, f"early subset {pid}")
    ctl = matched(ids, query_filter(e), f"early subset control {pid}")
except net.BudgetStop as ex:
    sys.exit(f"STOP: {ex}")
tally = {}
for d, w in works:
    k = (w["verdict"], "drift" if w["id"] not in ctl else ("kept" if w["id"] in hit else "DROPPED"))
    tally[k] = tally.get(k, 0) + 1
print(f"#### {pid} early tail: candidate keeps", {f"{v}:{s}": n for (v, s), n in sorted(tally.items())})
for d, w in works:
    if w["id"] in ctl and w["id"] not in hit:
        print(f"    drop {d} {w['verdict']} {w['year']} {w['id']} {(w['title'] or '')[:70]} | {w['reason'][:70]}")
print("  credits", net.state())
