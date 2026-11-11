"""Each person's standing in each measured paradigm they belong to, from its most-cited matched works and its canon.

Reads the pages fetch.py cached (each paradigm's most-cited works on its final query, with their authors) and
the canon (WORK/importance/biblio/canon.json), matches each affiliated person by name to the authors of those
works, and writes people-pass.json: per affiliation the works found, their citations (full and divided by the
number of authors), the first year, the earliest year its note names, and the person's rank by citations
among the paradigm's affiliated people and among all its authors in the set.

A person matches an author of the same surname whose first given name has the same initial or who shares a
whole given name ("J. Doyne Farmer" and "Doyne Farmer"). Within one paradigm's literature a namesake is rare;
an author matched to two people, or a person matched to several author ids, is listed for review. A work
more than 25 years before the earliest year any of the person's notes names is a namesake's and is left out.

    python3 -I WORK/people/analyse.py [--pages N]
"""
import argparse
import collections
import gzip
import json
import pathlib
import re
import sys
import unicodedata

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import fetch  # noqa: E402

REPO = HERE.parents[1]
NAMESAKE = 25
PARTICLES = {"von", "van", "de", "der", "den", "du", "la", "le", "di", "da", "del", "dos", "ter", "ten"}


def norm(s):
    s = unicodedata.normalize("NFKD", s)
    s = "".join(c for c in s if not unicodedata.combining(c)).lower()
    return re.sub(r"[^a-z\- ]+", " ", s.replace(".", ". ")).split()


def parts(name):
    """(surname, given names) of a name, the surname taking its particles ('von neumann')."""
    t = norm(name)
    if not t:
        return "", []
    i = len(t) - 1
    while i > 0 and t[i - 1] in PARTICLES:
        i -= 1
    return " ".join(t[i:]), t[:i]


NICK = {"mike": "michael", "bob": "robert", "rob": "robert", "bill": "william", "will": "william", "jim": "james",
        "dick": "richard", "rick": "richard", "tom": "thomas", "tony": "anthony", "steve": "steven", "stephen": "steven",
        "dave": "david", "andy": "andrew", "jack": "john", "ted": "edward", "joe": "joseph", "larry": "lawrence",
        "pete": "peter", "jerry": "gerald", "kate": "katherine", "liz": "elizabeth", "sandy": "alexander"}


def given_same(a, b):
    """Two whole first names are one: equal, a nickname of the other, or one the other's short form ('tim')."""
    a, b = NICK.get(a, a), NICK.get(b, b)
    return a == b or (min(len(a), len(b)) >= 3 and (a.startswith(b) or b.startswith(a)))


def same(person, author):
    ps, pg = person
    as_, ag = author
    if not pg or not ag or ps != as_:
        return False
    if len(pg[0]) > 1 and len(ag[0]) > 1:  # both first names written out: they decide, or a shared middle one
        return given_same(pg[0], ag[0]) or bool({g for g in pg[1:] if len(g) > 1} & {g for g in ag if len(g) > 1}) or bool({g for g in pg if len(g) > 1} & {g for g in ag[1:] if len(g) > 1})
    if pg[0][0] == ag[0][0]:
        return True
    return bool({g for g in pg if len(g) > 1} & {g for g in ag if len(g) > 1})


def note_year(note):
    ys = [int(y) for y in re.findall(r"\b(1[6-9]\d\d|20[0-2]\d)\b", note or "")]
    return min(ys) if ys else None


def load_set(pid, entry, pages, canon):
    """The paradigm's works: its cached top pages and its canon, one record per OpenAlex id."""
    works = {}
    fetched = 0
    for page in range(1, pages + 1):
        p = fetch.path_for(fetch.url_for(entry, page))
        if not p.exists():
            break
        body = json.loads(gzip.decompress(p.read_bytes()))
        fetched += 1
        for w in body["results"]:
            authors = [(a["author"].get("id"), a["author"].get("display_name") or "") for a in w["authorships"]]
            works[w["id"]] = {"year": w["publication_year"], "cited": w["cited_by_count"], "authors": authors, "canon": False}
    for c in canon.get(pid, {}).get("works", []):
        oa = c.get("openalex") or {}
        key = oa.get("id") and ("https://openalex.org/" + oa["id"] if not oa["id"].startswith("http") else oa["id"])
        rec = works.get(key) if key else None
        if rec:
            rec["canon"] = True
            rec["year"] = min(rec["year"] or c["year"], c["year"])
            rec["canon_authors"] = c["authors"]
        else:
            works[key or f"canon:{c['title']}"] = {"year": c["year"], "cited": oa.get("cited_by") or 0, "authors": [(None, a) for a in c["authors"]], "canon": True}
    return works, fetched


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pages", type=int, default=3)
    a = ap.parse_args()
    queries = json.loads(fetch.QUERIES.read_text())
    canon = json.loads((REPO / "WORK/importance/biblio/canon.json").read_text())
    paradigms = {p["id"]: p for p in json.loads((REPO / "src/data/paradigms.json").read_text())}
    people = json.loads((REPO / "src/data/people.json").read_text())

    out, review, sets = [], [], {}
    for pid, entry in sorted(queries.items(), key=lambda kv: int(kv[0])):
        works, fetched = load_set(pid, entry, a.pages, canon)
        if not fetched:
            continue
        members = [(p, f) for p in people for f in p["affiliations"] if str(f["paradigm_id"]) == pid]
        # every author's citations in the set, keyed by OpenAlex id (or by name for a canon-only work)
        totals = collections.defaultdict(lambda: [0, 0.0, 0, None, ""])
        for wid, w in works.items():
            n = max(len(w["authors"]), 1)
            seen = set()
            for aid, name in w["authors"]:
                k = aid or "name:" + " ".join(norm(name))
                if k in seen:
                    continue
                seen.add(k)
                t = totals[k]
                t[0] += w["cited"]
                t[1] += w["cited"] / n
                t[2] += 1
                t[3] = w["year"] if t[3] is None else min(t[3], w["year"] or t[3])
                t[4] = name
        ranked = sorted(totals, key=lambda k: -totals[k][0])
        place = {k: i + 1 for i, k in enumerate(ranked)}
        claimed = collections.defaultdict(list)
        rows = []
        for p, f in members:
            me = parts(p["name"])
            # a work more than NAMESAKE years before the person's earliest documented year is a namesake's
            floor = min((y for y in (note_year(g.get("note")) for g in p["affiliations"]) if y), default=None)
            floor = floor - NAMESAKE if floor else None
            keys = [k for k in totals if same(me, parts(totals[k][4])) and (floor is None or (totals[k][3] or 9999) >= floor)]
            for k in keys:
                claimed[k].append(p["name"])
            mine = [w for w in works.values() if any(same(me, parts(nm)) for _, nm in w["authors"]) and (floor is None or (w["year"] or 9999) >= floor)]
            ids = sorted({k for k in keys if not k.startswith("name:")})
            rows.append({
                "person": p["name"], "paradigm_id": int(pid), "kind": paradigms[int(pid)]["kind"],
                "key": f["key"], "rank_judged": f.get("rank"),
                "works": len(mine), "canon_works": sum(1 for w in mine if w["canon"]),
                "cited": sum(w["cited"] for w in mine),
                "cited_frac": round(sum(w["cited"] / max(len(w["authors"]), 1) for w in mine), 1),
                "first_year": min((w["year"] for w in mine if w["year"]), default=None),
                "note_year": note_year(f.get("note")),
                "best_place": min((place[k] for k in keys), default=None),
                "author_ids": ids,
            })
            if len(ids) > 1:
                review.append({"paradigm_id": int(pid), "person": p["name"], "issue": "several author ids", "names": sorted({totals[k][4] for k in keys})})
        for k, names in claimed.items():
            if len(names) > 1:
                review.append({"paradigm_id": int(pid), "author": totals[k][4], "issue": "author matched to several people", "people": names})
        order = sorted(rows, key=lambda r: -r["cited"])
        for i, r in enumerate(order):
            r["rank_cited"] = i + 1 if r["cited"] else None
        out += rows
        top_authors = [{"name": totals[k][4], "id": None if k.startswith("name:") else k, "cited": totals[k][0], "works": totals[k][2],
                        "first_year": totals[k][3], "affiliated": [n for n in claimed.get(k, [])]} for k in ranked[:25]]
        sets[pid] = {"name": paradigms[int(pid)]["name"], "pages": fetched, "works": len(works), "matched_total": None, "top_authors": top_authors}
    res = {"affiliations": out, "review": review, "paradigms": sets}
    (HERE / "people-pass.json").write_text(json.dumps(res, indent=1, ensure_ascii=False) + "\n")
    found = sum(1 for r in out if r["works"])
    print(f"{len(out)} affiliations on {len(sets)} measured paradigms; {found} with at least one work found; {len(review)} to review")


if __name__ == "__main__":
    main()
