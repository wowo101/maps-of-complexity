"""Book bars for the judged books: the subfield's books with references in the book's year (as type_bars.py), and the
field's, scaled by the subfield's ratio to its field (top_bar.json's step-1 ratio, from the articles). Validated where
the subfield's own class is thick; writes ../books.json. Usage (repository root): python3 -I books.py"""
import json, math, pathlib, statistics as st, sys
HERE = pathlib.Path(__file__).resolve().parents[1]
B = HERE.parents[0] / "biblio"
sys.path.insert(0, str(B / "scripts"))
import net
from top_bar import dist_bar, pass_weight, type_dist


def field_dist(field, year):
    filt = f"publication_year:{year},type:book,referenced_works_count:>0,primary_topic.field.id:{field}"
    out, cur, page = {}, "*", 0
    while cur:
        page += 1
        b = net.openalex("/works", {"filter": filt, "group_by": "cited_by_count", "per_page": 200, "cursor": cur},
                         label=f"bar check bookbar field {field} {year} p{page}")
        for g in b["group_by"]:
            out[int(g["key"])] = g["count"]
        cur = b["meta"].get("next_cursor") if len(b["group_by"]) == 200 else None
    return out


tb = json.loads((B / "top_bar.json").read_text())
subs, ratios = tb["subfields"], tb["ratios"]
books = {i: w for i, w in tb["works"].items() if w["type"] == "book" and w["bar"] is not None and w["subfield"]}
out = {}
for i, w in sorted(books.items()):
    s, y = w["subfield"], w["year"]
    n1, b1, _ = dist_bar(type_dist("book", s, y))
    f = subs[s]["field"]
    n2, b2, _ = dist_bar(field_dist(f, y))
    k1 = ratios[s]["field"]
    out[i] = {"year": y, "subfield": s, "field": f, "cites": w["cites"], "bar_articles": w["bar"], "lang": w.get("lang"),
              "own": [n1, None if b1 is None else round(b1, 2)], "field_books": [n2, None if b2 is None else round(b2, 2)],
              "k1": k1, "field_scaled": None if b2 is None else round(b2 * k1, 2)}
(HERE / "books.json").write_text(json.dumps(out, indent=1))
for thick in (400, 200, 100):
    v = [x for x in out.values() if x["own"][0] >= thick and x["own"][1] and x["field_scaled"] and x["field_books"][0] >= 400]
    e = [abs(math.log(x["field_scaled"] / x["own"][1])) for x in v]
    b = [math.log(x["field_scaled"] / x["own"][1]) for x in v]
    if e: print(f"own class >= {thick}: {len(v)} books; field-scaled vs own: median error {math.exp(st.median(e)) - 1:.2f}, p90 {math.exp(sorted(e)[int(.9 * (len(e) - 1))]) - 1:.2f}, bias {math.exp(st.median(b)):.2f}")
ns = sorted(x["own"][0] for x in out.values()); fn = sorted(x["field_books"][0] for x in out.values())
print("books", len(out), "own class median n", st.median(ns), "field class median n", st.median(fn), "field >= 400:", sum(n >= 400 for n in fn))
print("ratio book/article bar where own >= 100:", round(st.median(x["own"][1] / x["bar_articles"] for x in out.values() if x["own"][0] >= 100 and x["own"][1]), 2),
      "field-scaled/article:", round(st.median(x["field_scaled"] / x["bar_articles"] for x in out.values() if x["field_scaled"]), 2))
print(net.state())
