"""Probes candidate terms for a programme's query: matches by year (all and top decile), overlap with the
current query, and seeded samples of the matches the current query misses, for judging.

Usage: python3 -I scripts/probe_terms.py <id> <name> '<terms>' [--samples] [--years]
Writes probes/<id>-<name>.json (counts and samples; the judgements go in probes/<id>-<name>.txt).
Credits: 10 per request: the all-years counts of the terms and of their overlap (20), --years adds the yearly
counts of the terms and of the missed works, all and top decile (40), --samples the seeded samples of 25
missed works, all and top decile (20).
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import SEED, load, net, query_key, ROOT

TOP = "citation_normalized_percentile.is_in_top_10_percent:true"
SELECT = "id,title,publication_year,primary_topic,keywords"
pid, name, terms = sys.argv[1:4]
e = load("queries.json")[pid]
cur = e["query"]
assert not e.get("filter") and "," not in terms
new = f"({terms})"
# the works a query (pos) NOT (neg) gains by adding the terms: terms, and neither pos nor neg
pos, neg = cur.rsplit(" NOT ", 1) if " NOT " in cur else (cur, None)
missed = f"({terms}) NOT ({pos} OR {neg})" if neg else f"({terms}) NOT ({cur})"
both = f"({terms}) AND ({cur})"
out_path = ROOT / "probes" / f"{pid}-{name}.json"
out_path.parent.mkdir(exist_ok=True)
doc = json.loads(out_path.read_text()) if out_path.exists() else {}
doc.update({"programme": pid, "query_version": e["version"], "query": query_key(e), "terms": terms, "missed_query": missed})


def search(q, extra=""):
    return f"title_and_abstract.search:{q}" + (f",{extra}" if extra else "")


def count(q, extra="", label=""):
    return net.openalex("/works", {"filter": search(q, extra), "per_page": 1, "select": "id"}, label=label)["meta"]["count"]


def yearly(q, extra="", label=""):
    b = net.openalex("/works", {"filter": search(q, extra), "group_by": "publication_year"}, label=label)
    return {str(g["key"]): g["count"] for g in b["group_by"] if str(g["key"]).isdigit()}


def slim(w):
    t = w.get("primary_topic") or {}
    return {"id": w["id"].rsplit("/", 1)[-1], "year": w.get("publication_year"), "title": w.get("title"),
            "topic": t.get("display_name"), "field": (t.get("field") or {}).get("display_name"),
            "keywords": [k.get("display_name") for k in (w.get("keywords") or [])][:5]}


try:
    lab = f"probe {pid} {name}"
    doc["counts"] = {"terms": count(new, label=lab), "overlap": count(both, label=lab)}
    if "--years" in sys.argv:
        doc["years"] = {"terms_all": yearly(new, label=lab), "terms_top10": yearly(new, TOP, label=lab),
                        "missed_all": yearly(missed, label=lab), "missed_top10": yearly(missed, TOP, label=lab)}
    if "--samples" in sys.argv:
        doc["samples"] = {}
        for k, extra in (("missed_all", "publication_year:1989-2024"), ("missed_top10", f"{TOP},publication_year:1989-2024")):
            b = net.openalex("/works", {"filter": search(missed, extra), "sample": 25, "seed": SEED, "per_page": 25, "select": SELECT}, label=lab)
            doc["samples"][k] = [slim(w) for w in b["results"]]
except net.BudgetStop as ex:
    print("STOP:", ex)
out_path.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
print(json.dumps(doc.get("counts")), net.state())
