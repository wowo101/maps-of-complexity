"""Programme-level OpenAlex signals, written to cocite.json.

- citers: works citing any work of a programme's canon (its works and their aliases).
- pairs: works citing both canons, each canon less the works the two share (8 works sit in two canons).
- topics: the 200 commonest OpenAlex topics among a canon's citers and among a query's matches.
Requests go through the pipeline's cache (WORK/importance/biblio/cache/openalex). About 1 800 credits (a search costs 10).
Run: python3 -I WORK/landscape/boundaries-oa/cocite.py
"""
import itertools
import json
import sys
import pathlib

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import oa  # noqa: E402

net, can = oa.net, oa.canons()
Q = json.loads((oa.BIB / "queries.json").read_text())


def count(f, label):
    return net.openalex("/works", {"filter": f, "per_page": 1, "select": "id"}, label=label)["meta"]["count"]


def topics(f, label):
    b = net.openalex("/works", {"filter": f, "group_by": "primary_topic.id", "per_page": 200}, label=label)
    return {g["key"].rsplit("/", 1)[-1]: g["count"] for g in b["group_by"] if g["key"] != "unknown"}


out = {"citers": {}, "pairs": {}, "shared": {}, "topics_citers": {}, "topics_query": {}}
for p in oa.PROG:
    f = oa.cites(oa.ids(can[p], can[p]))
    out["citers"][p] = count(f, f"boundaries-oa citers {p}")
    out["topics_citers"][p] = topics(f, f"boundaries-oa citer topics {p}")
    out["topics_query"][p] = topics(oa.common.query_filter(Q[str(p)]), f"boundaries-oa query topics {p}")
    print(p, oa.NAME[p][:30], out["citers"][p], net.state()["credits"], flush=True)

for a, b in itertools.combinations(oa.PROG, 2):
    shared = set(can[a]) & set(can[b])
    fa, fb = oa.ids(can[a], set(can[a]) - shared), oa.ids(can[b], set(can[b]) - shared)
    out["pairs"][f"{a}-{b}"] = count(oa.cites(fa) + "," + oa.cites(fb), f"boundaries-oa cocite {a} {b}")
    if shared:
        out["shared"][f"{a}-{b}"] = sorted(shared)

oa.save("cocite.json", out)
print(net.state())
