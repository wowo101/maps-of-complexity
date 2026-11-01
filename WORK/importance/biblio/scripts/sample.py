"""Precision samples: 25 works per programme and era with a fixed seed, for the current query.

Usage: python3 -I scripts/sample.py [programme ids...]   (default: all, in queries.json order)
Writes samples/<id>.json (the sampled works and era counts per query version); judgements live in precision.json.
"""
import pathlib
import sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))  # -I leaves the script dir off sys.path
from common import ERAS, SAMPLE_N, SEED, SAMPLE_SELECT, load, net, query_filter, query_key, ROOT
import json

queries = load("queries.json")
ids = sys.argv[1:] or list(queries)
(ROOT / "samples").mkdir(exist_ok=True)
try:
    for pid in ids:
        q = query_key(queries[pid])
        path = ROOT / "samples" / f"{pid}.json"
        doc = json.loads(path.read_text()) if path.exists() else {}
        entry = doc.setdefault(q, {})
        for era, yr in ERAS.items():
            if era in entry:
                continue
            body = net.openalex("/works", {
                "filter": f"{query_filter(queries[pid])},publication_year:{yr}",
                "sample": SAMPLE_N, "seed": SEED, "per_page": SAMPLE_N, "select": SAMPLE_SELECT,
            }, label=f"sample {pid} {era}")
            entry[era] = {"n": len(body["results"]), "oql": body["meta"].get("x_query", {}).get("oql"),
                          "works": [{"id": w["id"].rsplit("/", 1)[-1], "year": w.get("publication_year"),
                                     "title": w.get("title"),
                                     "topic": (w.get("primary_topic") or {}).get("display_name"),
                                     "field": ((w.get("primary_topic") or {}).get("field") or {}).get("display_name"),
                                     "keywords": [k.get("display_name") for k in (w.get("keywords") or [])][:5]}
                                    for w in body["results"]]}
            path.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
            print(pid, era, entry[era]["n"], "remaining", net.state()["remaining"], flush=True)
except net.BudgetStop as e:
    print("STOP:", e)
print("state", net.state())
