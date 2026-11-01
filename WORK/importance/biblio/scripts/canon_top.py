"""canon_top.json: the canon works among each programme's flagged top-decile matches, which count in the canon only
(Wolfgang, 2026-10-22: a canon work counts once).

A canon work enters G through the canon years (Gc, from its own year), and where its record is also one of the
programme's matches that OpenAlex flags top-decile, a second time through T (Gt). This lists those records: the primary
record or an edition alias of a canon work (canon.json), matched by the programme's final query and extra filter, flagged
top-decile, and counted in the canon years (canon year at or after the programme's start; an older canon work is an
ancestor, kept out of G, so it stays in T) and not already excluded by id (exclusions.json). The composite takes them
out of the top-decile count T reads (P's top-decile term keeps them: uptake is not counted twice), noise.py and early.py
flag them `canon`, and top_bar.py leaves them out of the core shares T reads (not out of the pass share P reads).

Usage, from WORK/importance/biblio: python3 -I scripts/canon_top.py [--ids 14,45]   one request a programme (10 credits),
cached, so a rerun costs nothing.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import excluded, load, net, programmes, query_filter, query_key, save

TOP = "citation_normalized_percentile.is_in_top_10_percent:true"


def main():
    queries, canon = load("queries.json"), load("canon.json")
    start = {str(p["id"]): p["start_year"] for p in programmes()}  # the disciplines (Operations Research) are not measured
    only = sys.argv[sys.argv.index("--ids") + 1].split(",") if "--ids" in sys.argv else None
    old = load("canon_top.json")["programmes"] if (net.ROOT / "canon_top.json").exists() else {}
    out = {}
    for pid, e in queries.items():
        if e.get("status") != "final" or pid not in canon or pid not in start or (only and pid not in only):
            if pid in old:
                out[pid] = old[pid]
            continue
        owner = {}
        for w in canon[pid]["works"]:
            if not w.get("openalex"):
                continue
            for wid in [w["openalex"]["id"]] + (w.get("aliases") or []):
                owner[wid] = w
        ids = canon[pid]["cites_ids"]
        assert len(ids) <= 100
        body = net.openalex("/works", {"filter": f"{query_filter(e)},{TOP},ids.openalex:{'|'.join(ids)}",
                                       "select": "id,publication_year,title", "per_page": 100}, label=f"canon top {pid}")
        ex = {w["id"] for w in excluded(pid)}
        works = []
        for r in body["results"]:
            wid = r["id"].rsplit("/", 1)[-1]
            c = owner[wid]
            counted = c["year"] is not None and c["year"] >= start[pid]
            works.append({"id": wid, "year": r["publication_year"], "title": r["title"], "canon_title": c["title"],
                          "canon_year": c["year"], "alias": wid != c["openalex"]["id"],
                          "counted": counted and wid not in ex,
                          **({"why_not": "ancestor (canon year before the start)"} if not counted else
                             {"why_not": "excluded by id"} if wid in ex else {})})
        by = {}
        for w in works:
            if w["counted"]:
                by[str(w["year"])] = by.get(str(w["year"]), 0) + 1
        out[pid] = {"name": e["name"], "query": query_key(e), "works": sorted(works, key=lambda w: (w["year"], w["id"])),
                    "by_year": dict(sorted(by.items()))}
    doc = {"method": " ".join(__doc__.split("\n\n")[1].split()),
           "programmes": dict(sorted(out.items(), key=lambda kv: int(kv[0])))}
    save("canon_top.json", doc)
    n = sum(sum(w["counted"] for w in p["works"]) for p in out.values())
    print(n, "canon records counted once, in", sum(1 for p in out.values() if p["by_year"]), "programmes;", net.state())


def counted(pid):
    """{work id: OpenAlex year} of a programme's canon records that count in the canon only (canon_top.json)."""
    p = net.ROOT / "canon_top.json"
    if not p.exists():
        return {}
    x = json.loads(p.read_text())["programmes"].get(str(pid), {})
    return {w["id"]: w["year"] for w in x.get("works", []) if w["counted"]}


if __name__ == "__main__":
    main()
