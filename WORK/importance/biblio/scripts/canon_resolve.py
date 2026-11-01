"""Resolves the measured canon's works to OpenAlex IDs with free requests only (autocomplete and work singletons).

The canon is its own list, read from canon_research/ alone and never from the site's src/data/works.json:
site-works.json, the papers and books the site showed for each programme when its canon was first resolved, frozen
there (each keeps the id it had in works.json then, as `works_id`, and `source` "works.json" in the outputs), and
group-*.json, the works histories of the field name as constitutive, each with its source. A work joins the canon as
an entry in a group file with its source_url and source_says; site-works.json takes no additions.
Writes canon_candidates.json: per programme, each work with its scored candidates. canon.py turns it into canon.json.
    python3 -I scripts/canon_resolve.py [programme id ...]
"""
import difflib, json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import programmes, net, save, ROOT
from canon_resolve_lib import norm, main_title, score

LISTS = ROOT / "canon_research"


def candidates(work):
    seen, out = set(), []
    folded = re.sub(r"\s+", " ", re.sub(r"[‘’“”\"'«»]", "", work["title"])).strip()
    for q in dict.fromkeys([work["title"], main_title(work["title"]), folded, main_title(folded)]):
        ac = net.openalex("/autocomplete/works", {"q": q[:200]}, label="autocomplete")
        for r in ac.get("results", [])[:10]:
            wid = r["id"].rsplit("/", 1)[-1]
            pre = max(difflib.SequenceMatcher(None, norm(x), norm(r.get("display_name"))).ratio() for x in (work["title"], main_title(work["title"])))
            if wid in seen or pre < 0.6:
                continue
            seen.add(wid)
            c = net.openalex("/works/" + wid, {"select": "id,display_name,publication_year,authorships,cited_by_count,type,doi"}, label="canon candidate")
            ts, au, dy = score(work, c)
            out.append({"id": wid, "title": c.get("display_name"), "year": c.get("publication_year"), "type": c.get("type"),
                        "cited_by": c.get("cited_by_count"), "doi": c.get("doi"),
                        "authors": [a.get("author", {}).get("display_name") for a in c.get("authorships", [])][:4],
                        "title_sim": round(ts, 3), "author_match": au, "year_diff": dy})
    out.sort(key=lambda c: (-(c["title_sim"] >= 0.85 and c["author_match"] == 1), -c["title_sim"], -(c["cited_by"] or 0)))
    return out


def lists():
    """The canon's two lists: the frozen site works and the histories' works, per programme id."""
    site = json.loads((LISTS / "site-works.json").read_text())
    extra = {}
    for f in sorted(LISTS.glob("group-*.json")):
        extra.update(json.loads(f.read_text()))
    return site, extra


def works_for(pid, site, extra):
    ws = [{"source": "works.json", "works_id": w["works_id"], "title": w["title"], "authors": w["authors"], "year": w["year"], "type": w["type"]}
          for w in site.get(str(pid), [])]
    for e in extra.get(str(pid), []):
        ws.append({"source": "history", **{k: e.get(k) for k in ("title", "authors", "year", "type", "venue", "doi", "source_url", "source_says")}})
    return ws


def main():
    site, extra = lists()
    path = ROOT / "canon_candidates.json"
    out = json.loads(path.read_text()) if path.exists() else {}
    only = set(sys.argv[1:])
    for p in programmes():
        pid = str(p["id"])
        if only and pid not in only:
            continue
        res = []
        for w in works_for(p["id"], site, extra):
            if w.get("doi"):
                doi = re.sub(r"^https?://(dx\.)?doi\.org/", "", w["doi"]).strip()
                try:
                    c = net.openalex("/works/doi:" + doi, {"select": "id,display_name,publication_year,authorships,cited_by_count,type,doi"}, label="canon doi")
                    ts, au, dy = score(w, c)
                    w["doi_hit"] = {"id": c["id"].rsplit("/", 1)[-1], "title": c.get("display_name"), "year": c.get("publication_year"),
                                    "cited_by": c.get("cited_by_count"), "title_sim": round(ts, 3), "author_match": au, "year_diff": dy}
                except RuntimeError as e:
                    w["doi_hit"] = {"error": str(e)[:120]}
            w["candidates"] = candidates(w)
            res.append(w)
        out[pid] = res
        save("canon_candidates.json", out)
        print(pid, len(res), net.state(), flush=True)


if __name__ == "__main__":
    main()
