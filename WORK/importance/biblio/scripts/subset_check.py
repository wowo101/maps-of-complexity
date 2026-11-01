"""Tests a candidate query against the works already judged: which sampled works it would drop.

Usage: python3 -I scripts/subset_check.py <id> '<candidate query>' [--filter '<extra filter>']
Looks up the current version's precision samples and top-decile samples with the candidate filter plus
openalex:<ids> (one request per 50 ids, 10 credits each), and the current query on the same ids as a control
(works it no longer matches are reported as drift, not as drops) and the indexed canon (recall, 10 credits),
then prints every judged work the candidate would drop with its verdict and reason.
Writes nothing; responses are cached like every other request.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, net, query_filter, search_filter, ROOT
import noise

args = sys.argv[1:]
pid, cand = args[0], args[1]
extra = args[args.index("--filter") + 1] if "--filter" in args else None
e = load("queries.json")[pid]
cf = search_filter(cand) + ("," + extra if extra else "")


def matched(ids, label, f=None):
    f = f or cf
    hit = set()
    ids = sorted(set(ids))
    for i in range(0, len(ids), 50):
        chunk = ids[i:i + 50]
        b = net.openalex("/works", {"filter": f + ",openalex:" + "|".join(chunk), "per_page": 50, "select": "id"}, label=label)
        hit |= {r["id"].rsplit("/", 1)[-1] for r in b["results"]}
    return hit


prec = load("precision.json")[pid]
pv = next(v for v in prec["versions"] if v["version"] == e["version"])
pworks = [(era, w) for era, x in pv["eras"].items() for w in x["works"]]
top = noise.judged(pid, e)
tworks = [(era, w) for era, x in top.items() for w in x["works"]]
canon = load("canon.json").get(pid, {})
cids = sorted({w["openalex"]["id"] for w in canon.get("works", []) if w.get("openalex")})
try:
    allids = [w["id"] for _, w in pworks + tworks] + cids
    hit = matched(allids, f"subset {pid}")
    # control: the current query on the same ids, so OpenAlex's own drift since sampling is not blamed on the candidate
    ctl = matched(allids, f"subset control {pid}", query_filter(e))
except net.BudgetStop as ex:
    sys.exit(f"STOP: {ex}")
print(f"#### {pid} {e['name']}: candidate keeps")
for name, ws, key in (("precision sample", pworks, "verdict"), ("top-decile sample", tworks, "verdict")):
    tally = {}
    for era, w in ws:
        if w["id"] not in ctl:
            k = (w[key], "drift")
            tally[k] = tally.get(k, 0) + 1
            continue
        k = (w[key], w["id"] in hit)
        tally[k] = tally.get(k, 0) + 1
    print(" ", name, {f"{v}:{kept if kept == 'drift' else ('kept' if kept else 'DROPPED')}": n for (v, kept), n in sorted(tally.items(), key=str)})
    for era, w in ws:
        if w["id"] in ctl and w["id"] not in hit:
            print(f"    drop {era} {w[key]} {w['id']} {(w['title'] or '')[:70]} | {w.get('reason', '')[:80]}")
old = canon.get("recall", {})
print(f"  canon recall: candidate {len([c for c in cids if c in hit])}/{len(cids)}, current today {len([c for c in cids if c in ctl])}/{len(cids)} (canon.json: {old.get('matched')}/{old.get('indexed')})")
print("  credits", net.state())
