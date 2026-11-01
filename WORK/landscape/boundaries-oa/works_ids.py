"""OpenAlex records for the site's papers, books and software (src/data/works.json), written to works-ids.json.

A work takes the ids its canon entries carry (works_id), else those of a canon entry from the histories
with its title and year, else the autocomplete's candidates that match its title and an author (any year
for a book, whose editions OpenAlex dates by printing; within three years otherwise). Every edition that
matches is kept, since citers cite them all. Where the autocomplete finds none, a title search (10 credits)
is scored the same way. MANUAL holds the reprints and misdated records accepted by eye.
Run: python3 -I WORK/landscape/boundaries-oa/works_ids.py
"""
import collections
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import oa  # noqa: E402
from canon_resolve_lib import norm, score  # noqa: E402

net = oa.net
WORKS = json.loads((oa.REPO / "src/data/works.json").read_text())
CAN = json.loads((oa.BIB / "canon.json").read_text())
SEL = "id,display_name,publication_year,authorships,cited_by_count,type,doi"
# Checked by eye on 2026-10-25: title and author agree, OpenAlex dates the record by a later printing.
# Work 273 (the essay of 1979) is left out: its record, W4201387, is the canon's for work 64 (the book of 1974).
MANUAL = {3: ["W8456792"], 4: ["W7057975246"], 241: ["W205486567", "W1517240909"],
          246: ["W2152195021"]}

by_wid, by_title = collections.defaultdict(set), collections.defaultdict(set)
for pid, c in CAN.items():
    for w in c["works"]:
        o = (w.get("openalex") or {}).get("id")
        if not o:
            continue
        idset = {o, *w.get("aliases", [])}
        if w.get("works_id"):
            by_wid[w["works_id"]] |= idset
        by_title[(norm(w["title"]), w["year"])] |= idset


def candidates(w):
    seen, out = set(), []
    t = w["title"].replace("\u2019", "'").replace("\u2018", "'")  # the autocomplete finds nothing with a curly apostrophe
    for q in {t[:200], f'{t[:150]} {w["authors"][0] if w["authors"] else ""}'.strip(), " ".join(t.split()[:6])}:
        for r in net.openalex("/autocomplete/works", {"q": q}, label="boundaries-oa works autocomplete")["results"]:
            wid = r["id"].rsplit("/", 1)[-1]
            if wid in seen:
                continue
            seen.add(wid)
            out.append(net.openalex("/works/" + wid, {"select": SEL}, label="boundaries-oa works candidate"))
    return out


def searched(w):
    t = " ".join(norm(w["title"]).split()[:12])
    return net.openalex("/works", {"filter": f"title.search:{t}", "per_page": 10, "select": SEL},
                        label="boundaries-oa works title search")["results"]


def scored(w, cands):
    keep, near = [], []
    for c in cands:
        ts, au, dy = score(w, c)
        row = {"id": c["id"].rsplit("/", 1)[-1], "title": c.get("display_name"), "year": c.get("publication_year"),
               "cited_by": c.get("cited_by_count"), "ts": round(ts, 3), "au": au, "dy": dy}
        ok = ts >= 0.85 and au >= 1.0 and (w["type"] == "book" or dy <= 3)
        (keep if ok else near).append(row)
    return keep, near


out = {}
for w in WORKS:
    if w["type"] == "event":
        continue
    e = {"title": w["title"], "year": w["year"], "type": w["type"], "paradigm_id": w["paradigm_id"],
         "touches": w.get("touches", [])}
    if w["id"] in by_wid:
        e.update(ids=sorted(by_wid[w["id"]]), method="canon")
    elif any(by_title.get((norm(w["title"]), y)) for y in range(w["year"] - 2, w["year"] + 3)):
        e.update(ids=sorted(set().union(*[by_title.get((norm(w["title"]), y), set()) for y in range(w["year"] - 2, w["year"] + 3)])),
                 method="canon title")
    elif w["id"] in MANUAL:
        e.update(ids=MANUAL[w["id"]], method="manual")
    else:
        keep, near = scored(w, candidates(w))
        method = "autocomplete"
        if not keep and w["type"] != "software":
            keep, more = scored(w, searched(w))
            near += more
            method = "title search"
        e.update(ids=sorted(r["id"] for r in keep), method=method if keep else "unresolved", matches=keep,
                 near=sorted(near, key=lambda r: -r["ts"])[:3])
    out[w["id"]] = e
    print(w["id"], e["method"], len(e["ids"]), w["title"][:60], flush=True)

oa.save("works-ids.json", out)
print(collections.Counter(e["method"] for e in out.values()), net.state())
