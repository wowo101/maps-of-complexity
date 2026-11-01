"""institutions/activity.json: yearly output 1925-2026 of each resolved institution for each programme it serves.

source (journal or proceedings): all works of the source(s), and per programme that count times the share.
institution (OpenAlex ID) and affiliation_text (exact name in raw affiliation strings): works with that affiliation
that match the programme's final query, one series per programme, no share applied. Each institute also gets one
count without the query (coverage: the first year its affiliation appears at all).
"""
import json, pathlib, sys, time
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, net, query_filter, query_key, ROOT

Y = list(range(1925, 2027))
OUT = ROOT / "institutions"
R = json.loads((OUT / "resolved.json").read_text())
Q = load("queries.json")


def by_year(body):
    d = {int(g["key"]): g["count"] for g in body["group_by"] if str(g["key"]).isdigit()}
    return [d.get(y, 0) for y in Y]


def first(v):
    return next((y for y, c in zip(Y, v) if c), None)


def aff_filter(r):
    if r["method"] == "institution":
        return f"authorships.institutions.lineage:{r['institution_id']}"
    return f"raw_affiliation_strings.search:{r['affiliation_search']}"


out, stopped = [], None
try:
    for r in R:
        if not r["method"]:
            continue
        rec = {k: r[k] for k in ("name", "kind", "founded", "closed", "method", "confidence")}
        if r["method"] == "source":
            b = net.openalex("/works", {"filter": "primary_location.source.id:" + "|".join(r["source_ids"]), "group_by": "publication_year"}, label="inst source")
            allw = by_year(b)
            rec.update(source_ids=r["source_ids"], all_works=allw, dedication=r.get("dedication"),
                       programmes={str(p["id"]): {"share": p["share"], "series": [round(c * p["share"], 2) for c in allw]} for p in r["programmes"]})
            rec["first_year"] = first(allw)
        else:
            af = aff_filter(r)
            b = net.openalex("/works", {"filter": af, "group_by": "publication_year"}, label="inst coverage")
            allw = by_year(b)
            rec.update(affiliation_filter=af, all_affiliated_works=allw, first_year=first(allw), programmes={})
            for p in r["programmes"]:
                e = Q[str(p["id"])]
                b = net.openalex("/works", {"filter": af + "," + query_filter(e), "group_by": "publication_year"}, label="inst activity")
                s = by_year(b)
                rec["programmes"][str(p["id"])] = {"query": query_key(e), "series": s, "first_year": first(s), "total": sum(s)}
        f, fy = r["founded"], rec["first_year"]
        rec["coverage_flag"] = bool(f and f < 1990 and (fy is None or fy - f >= 10))
        out.append(rec)
except net.BudgetStop as e:
    stopped = str(e)
(OUT / "activity.json").write_text(json.dumps({"years": [Y[0], Y[-1]], "assembled": time.strftime("%Y-%m-%d"), "stopped": stopped,
                                               "institutions": out}, ensure_ascii=False) + "\n")
print(stopped or "complete", len(out), net.state())
