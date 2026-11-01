"""Is the type bar above OpenAlex's own class for the type (all works of the type, with or without references)? For 40
seeded typed classes of the judged works: both bars (group_by cited_by_count, 1 credit a page)."""
import json, pathlib, random, sys
HERE = pathlib.Path(__file__).resolve().parent
B = HERE.parents[0] / "biblio"
sys.path.insert(0, str(B / "scripts"))
import net
from top_bar import dist_bar, type_dist


def all_dist(typ, sub, year):
    filt = f"publication_year:{year},type:{typ},primary_topic.subfield.id:{sub}"
    out, cur, page = {}, "*", 0
    while cur:
        page += 1
        b = net.openalex("/works", {"filter": filt, "group_by": "cited_by_count", "per_page": 200, "cursor": cur},
                         label=f"bar check type all {typ} {sub} {year} p{page}")
        for g in b["group_by"]:
            out[int(g["key"])] = g["count"]
        cur = b["meta"].get("next_cursor") if len(b["group_by"]) == 200 else None
    return out


tb = json.loads((B / "top_bar.json").read_text())["works"]
classes = sorted({(w["type"], w["subfield"], w["year"]) for w in tb.values() if "bar_articles" in w and w["source"] == "type"})
pick = random.Random(20261022).sample(classes, 40)
rows = []
for k in pick:
    n1, b1, _ = dist_bar(type_dist(*k))
    n2, b2, _ = dist_bar(all_dist(*k))
    rows.append({"class": k, "with_refs": [n1, round(b1, 2)], "all": [n2, round(b2, 2)]})
(HERE / "type_subset.json").write_text(json.dumps(rows, indent=1))
below = [r for r in rows if r["with_refs"][1] < r["all"][1]]
print(len(rows), "classes;", len(below), "with the type bar below the all-works bar;", net.state())
for r in below: print(r)
