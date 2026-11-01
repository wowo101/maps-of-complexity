"""For each resolved site work, a sample of up to 200 works citing it, reduced to the canon works each cites,
and the canon works it cites itself, written to works-citers.json.

The raw samples (about 150 KB gzipped each, 0.6 MB decoded) are cached under cache/, which git ignores;
works-citers.json keeps what the analysis reads. One credit per work; its own record is free.
Run: python3 -I WORK/landscape/boundaries-oa/works_citers.py
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import oa  # noqa: E402

net = oa.net
SEED = 20261025
can = oa.canons()
prim_of = {x: p for c in can.values() for p, xs in c.items() for x in xs}
W = oa.load("works-ids.json")

out = {}
for wid, e in W.items():
    if not e["ids"]:
        continue
    b = net.openalex("/works", {"filter": oa.cites(e["ids"]), "sample": 200, "seed": SEED, "per_page": 200,
                                "select": "id,referenced_works"}, label=f"boundaries-oa citers of work {wid}",
                     cache=oa.SAMPLES)
    hits = [sorted({prim_of[r.rsplit("/", 1)[-1]] for r in c["referenced_works"] if r.rsplit("/", 1)[-1] in prim_of})
            for c in b["results"]]
    own = set()
    for i in e["ids"]:
        try:
            rec = net.openalex("/works/" + i, {"select": "id,referenced_works"}, label="boundaries-oa work references")
        except RuntimeError as err:  # an alias OpenAlex has since merged away answers 404
            if "OpenAlex 404" not in str(err):
                raise
            continue
        own |= {prim_of[r.rsplit("/", 1)[-1]] for r in rec.get("referenced_works") or [] if r.rsplit("/", 1)[-1] in prim_of}
    out[wid] = {"n": len(hits), "citers": [h for h in hits if h], "cites": sorted(own),
                "self": sorted({prim_of[i] for i in e["ids"] if i in prim_of})}
    print(wid, len(hits), len(out[wid]["citers"]), net.state()["wire"] // 1000, "KB", flush=True)

oa.save("works-citers.json", out)
print(net.state())
