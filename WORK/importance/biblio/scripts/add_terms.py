"""Query terms added in another language (the language round, Wolfgang 2026-10-22; ../languages/README.md): the samples
of the new version, built from the old version's judged samples and a sample of the added stratum alone.

A version that adds terms (queries.json: `added` holds the added clause, and the query is the old one OR the added
clause) is measured in two strata: the works the old query matches, whose samples and verdicts are kept, and the
works only the added clause matches, `(added) NOT (old)`. Run after bump_query.py:

  precision  25 works an era (ERAS of common.py) of the added stratum, seeded as sample.py, written under the new
             version's key in samples/<id>.json beside the old version's 25 an era; each work carries its `stratum`, and
             each era the matched works of both strata (`strata`), so precision.py weighs the two strata's precisions by
             their counts.
  top decile the added stratum's top-decile works, an era (top_sample.py's eras) sampled at the old sample's own
             fraction (n_old x added / old, seeded as top_sample.py; all of them where the old era was judged whole), and
             the old era's sample beside them, under the new version's key in top/samples/<id>.json. Sampled at one
             fraction, the union is a sample of the new version's top decile, so noise.py and top_bar.py read it as one.
Then carry_judgements.py <id> carries every old verdict by work id and lists the added works to judge.

Usage, from WORK/importance/biblio: python3 -I scripts/add_terms.py <id>   (10 credits a request; cached)
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import ERAS, SAMPLE_N, SEED, SAMPLE_SELECT, load, net, query_key, ROOT

TOP_SELECT = "id,title,publication_year,primary_topic,keywords"  # top_sample.py's


def slim(w):
    """A top-decile work as top_sample.py stores it."""
    t = w.get("primary_topic") or {}
    return {"id": w["id"].rsplit("/", 1)[-1], "year": w.get("publication_year"), "title": w.get("title"),
            "topic": t.get("display_name"), "subfield": (t.get("subfield") or {}).get("display_name"),
            "field": (t.get("field") or {}).get("display_name"),
            "keywords": [k.get("display_name") for k in (w.get("keywords") or [])][:5]}


def stratum_filter(e, old):
    """The added stratum: works the added clause matches and the old query does not, with the version's extra filter."""
    q = f"({e['added']}) NOT ({old['query']})"
    assert "," not in q
    return f"title_and_abstract.search:{q}" + ("," + e["filter"] if e.get("filter") else "")


def by_year(body):
    return {int(g["key"]): g["count"] for g in body["group_by"] if str(g["key"]).isdigit()}


def main(pid):
    queries = load("queries.json")
    e = queries[pid]
    assert e.get("added"), f"{pid}: queries.json has no added clause"
    old = next(h for h in e["history"] if h["version"] == e.get("added_base", e["version"] - 1))
    old_key = old["query"] + (" || " + old["filter"] if old.get("filter") else "")
    new_key = query_key(e)
    sf = stratum_filter(e, old)
    old_f = f"title_and_abstract.search:{old['query']}" + ("," + old["filter"] if old.get("filter") else "")
    # counts per year of both strata, all and top-decile
    add_all = by_year(net.openalex("/works", {"filter": sf, "group_by": "publication_year"}, label=f"added {pid} P_all"))
    add_top = by_year(net.openalex("/works", {"filter": sf + "," + TOP, "group_by": "publication_year"}, label=f"added {pid} P_top10"))
    old_all = by_year(net.openalex("/works", {"filter": old_f, "group_by": "publication_year"}, label=f"P_all {pid}"))
    # precision: the old version's samples beside 25 an era of the added stratum
    sp = ROOT / "samples" / f"{pid}.json"
    doc = json.loads(sp.read_text())
    entry = {}
    for era, yr in ERAS.items():
        a, b = (1925, 1979) if era == "to1979" else (int(yr[:4]), int(yr[-4:]))
        body = net.openalex("/works", {"filter": f"{sf},publication_year:{yr}", "sample": SAMPLE_N, "seed": SEED,
                                       "per_page": SAMPLE_N, "select": SAMPLE_SELECT}, label=f"added sample {pid} {era}")
        base = [{**w, "stratum": "old"} for w in doc[old_key][era]["works"]]
        added = [{"id": w["id"].rsplit("/", 1)[-1], "year": w.get("publication_year"), "title": w.get("title"),
                  "topic": (w.get("primary_topic") or {}).get("display_name"),
                  "field": ((w.get("primary_topic") or {}).get("field") or {}).get("display_name"),
                  "keywords": [k.get("display_name") for k in (w.get("keywords") or [])][:5], "stratum": "added"}
                 for w in body["results"]]
        entry[era] = {"n": len(base) + len(added), "works": base + added,
                      "strata": {"old": sum(old_all.get(y, 0) for y in range(a, b + 1)),
                                 "added": sum(add_all.get(y, 0) for y in range(a, b + 1))}}
    doc[new_key] = entry
    sp.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
    # top decile: the old era's sample and the added stratum's at the old sample's fraction
    tp = ROOT / "top" / "samples" / f"{pid}.json"
    tdoc = json.loads(tp.read_text())
    tentry = {}
    for era, (a, b) in TOP_ERAS.items():
        o = tdoc[old_key][era]
        c_add = sum(add_top.get(y, 0) for y in range(a, b + 1))
        whole = o["mode"] in ("all", "none") or not o["count"]
        n_add = c_add if whole else min(c_add, round(o["n"] * c_add / o["count"]))
        works = []
        if n_add:
            yr = f"<{b + 1}" if a == 1925 else f"{a}-{b}"
            params = {"filter": f"{sf},{TOP},publication_year:{yr}", "per_page": 200 if n_add == c_add else max(n_add, 1),
                      "select": TOP_SELECT}
            if n_add < c_add:
                params.update({"sample": n_add, "seed": SEED})
            assert n_add <= 200, f"{pid} {era}: {n_add} added top-decile works to fetch"
            body = net.openalex("/works", params, label=f"added top sample {pid} {era}")
            works = [{**slim(w), "stratum": "added"} for w in body["results"]]
        tentry[era] = {"count": o["count"] + c_add, "mode": "all" if whole and o["mode"] != "sample" else "sample",
                       "seed": None if whole else SEED, "n": o["n"] + len(works),
                       "works": [{**w, "stratum": "old"} for w in o["works"]] + works,
                       "strata": {"old": o["count"], "added": c_add, "old_n": o["n"], "added_n": len(works)}}
    tdoc[new_key] = tentry
    tp.write_text(json.dumps(tdoc, indent=1, ensure_ascii=False) + "\n")
    for era, x in tentry.items():
        print(pid, "top", era, x["strata"])
    for era, x in entry.items():
        print(pid, "precision", era, x["strata"], "added sampled", sum(w["stratum"] == "added" for w in x["works"]))
    print(net.state())


TOP = "citation_normalized_percentile.is_in_top_10_percent:true"
TOP_ERAS = {"to1979": (1925, 1979), "1980-1999": (1980, 1999), "2000-2011": (2000, 2011), "2012-2024": (2012, 2024)}

if __name__ == "__main__":
    main(sys.argv[1])
