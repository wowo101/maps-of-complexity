"""The bar of a judged work's own type: the 90th percentile of its year and subfield over the works of its type with a
reference list (group_by cited_by_count, 1 credit a page), beside the articles' bar the pipeline reads (top_bar.json).
Usage: python3 -I type_bars.py <programme id> ... | all ; writes type_bars.json here (merged across runs)."""
import json, math, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
B = HERE.parents[0] / "biblio"
sys.path.insert(0, str(B / "scripts"))
import net
from top_bar import dist_bar, pass_weight

ERAS = ("2000-2011", "2012-2024")
ALL_ERAS = ("to1979", "1980-1999", "2000-2011", "2012-2024")


def dist(typ, sub, year):
    filt = f"publication_year:{year},type:{typ},referenced_works_count:>0,primary_topic.subfield.id:{sub}"
    out, cur, page = {}, "*", 0
    while cur:
        page += 1
        b = net.openalex("/works", {"filter": filt, "group_by": "cited_by_count", "per_page": 200, "cursor": cur},
                         label=f"bar check typebar {typ} {sub} {year} p{page}")
        for g in b["group_by"]:
            out[int(g["key"])] = g["count"]
        cur = b["meta"].get("next_cursor") if len(b["group_by"]) == 200 else None
    return out


if __name__ == "__main__":
    noise = json.loads((B / "noise.json").read_text())["programmes"]
    tb = json.loads((B / "top_bar.json").read_text())["works"]
    f = HERE / "type_bars.json"
    res = json.loads(f.read_text()) if f.exists() else {}
    pids = sorted(noise, key=int) if sys.argv[1:] == ["all"] else sys.argv[1:]
    for pid in pids:
        rows = []
        for era in (ALL_ERAS if sys.argv[1:] == ["all"] else ERAS):
            for x in noise[pid]["works"].get(era, []):
                w = tb.get(x["id"])
                if not w or w["bar"] is None:
                    continue
                row = {"era": era, "id": x["id"], "verdict": x["verdict"], "type": w["type"], "year": w["year"],
                       "subfield": w["subfield"], "cites": w["cites"], "bar": w["bar"], "pass": w["pass"]}
                if w["type"] != "article":
                    n, b, se = dist_bar(dist(w["type"], w["subfield"], w["year"]))
                    row.update({"type_n": n, "type_bar": None if b is None else round(b, 2),
                                "type_pass": None if b is None else round(pass_weight(w["cites"], b), 3)})
                rows.append(row)
        res[pid] = rows
        f.write_text(json.dumps(res, indent=1))
    f.write_text(json.dumps(res, indent=1))
    print("credits", net.state())
