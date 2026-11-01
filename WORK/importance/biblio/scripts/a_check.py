"""Checks that group_by=authorships.author.id reports the full distinct author count (meta.groups_count).

For two five-year bins of one final programme (one with 150-300 works, one with 600-1000), it lists every matched
work with its authorships (pages of 100, 10 credits each), counts distinct author IDs locally and compares with
groups_count. Needs P_all for the programme in series.json. Writes a_check.json; run before series.py A.
"""
import pathlib, sys, time
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, save, net, query_filter

queries = load("queries.json")
series = load("series.json")["programmes"]
bins = [(y, y + 4) for y in range(1950, 2025, 5)] + [(2025, 2026)]
pick = []
for want in ((150, 300), (600, 1000)):
    for pid, e in queries.items():
        P = (series.get(pid) or {}).get("P_all")
        if e.get("status") != "final" or not P:
            continue
        for a, z in bins:
            n = sum(P[y - 1925] for y in range(a, z + 1))
            if want[0] <= n <= want[1] and (pid, a, z) not in pick:
                pick.append((pid, a, z)); break
        if len(pick) == (1 if want[0] == 150 else 2):
            break
out = {"checked": time.strftime("%Y-%m-%d"), "bins": []}
for pid, a, z in pick:
    f = f"{query_filter(queries[pid])},publication_year:{a}-{z}"
    g = net.openalex("/works", {"filter": f, "group_by": "authorships.author.id"}, label=f"A check group {pid} {a}")
    authors, cursor, works = set(), "*", 0
    while cursor:
        b = net.openalex("/works", {"filter": f, "per_page": 100, "cursor": cursor, "select": "id,authorships"}, label=f"A check list {pid} {a}")
        for w in b["results"]:
            works += 1
            for au in w.get("authorships") or []:
                if (au.get("author") or {}).get("id"):
                    authors.add(au["author"]["id"])
        cursor = b["meta"].get("next_cursor") if b["results"] else None
    keys = [x["key"] for x in g["group_by"]]
    rec = {"programme": pid, "bin": f"{a}-{z}", "works": works, "distinct_authors_listed": len(authors),
           "groups_count": g["meta"].get("groups_count"), "groups_returned": len(keys),
           "has_unknown_group": any("unknown" in str(k).lower() or k in (None, "") for k in keys)}
    rec["agrees"] = rec["groups_count"] in (len(authors), len(authors) + 1)
    out["bins"].append(rec)
    print(rec)
out["verdict"] = "groups_count is the full distinct count" if out["bins"] and all(b["agrees"] for b in out["bins"]) else "NOT verified: do not run A"
save("a_check.json", out)
print(out["verdict"], net.state())
