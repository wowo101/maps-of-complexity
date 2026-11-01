"""ancestors.json: the works older than each programme's start that the river draws as its ancestors.

A drawn ancestor is a work dated before the programme's start that the programme builds on:
  - every canon work dated before the start (canon.json; never cut), and
  - a judged precursor (exclusions.json) that the programme cites – one of its canon works or another of its
    judged precursors has it among its references – and that is either among the most cited of its field and year
    (OpenAlex's top decile, the flag the counts use) or cited by at least two of them;
  - at most CAP ancestors per programme: the canon's first, then the qualifying precursors by citations from the
    programme, top decile first, older first.
A precursor that is the same work as a canon work or as one drawn before it (the same id, or the same year with one
title the other's start) is not drawn again. Precursors that do not qualify stay out of every count, as their
verdict says; they are only not drawn. References come from the cache alone: this script sends no request.

Usage: python3 -I scripts/ancestors.py [--out=FILE]    compile ancestors.json (composite.py reads it), or FILE
       python3 -I scripts/ancestors.py --select FILE   the selection for {"canon": [...], "precursors": [...]}, as JSON
"""
import glob, json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import ROOT, data, load, save

CAP = 4  # the most ancestors any programme drew from its canon alone before the clean-up of 2026-10-17
MIN_CITED = 2  # citations from the programme that qualify a precursor outside the top decile


def norm(t):
    return " ".join("".join(c for c in (t or "").lower() if c.isalnum() or c.isspace()).split())


def same_work(a, b):
    """Two records of one work: the same id, or the same year with one title the other's start."""
    if a.get("id") and a.get("id") in b.get("ids", {b.get("id")}):
        return True
    if a["year"] != b["year"]:
        return False
    x, y = norm(a["title"]), norm(b["title"])
    return bool(x and y) and (x.startswith(y) or y.startswith(x))


def qualifies(w):
    n = len(w["cited_by"])
    return n >= 1 and (w["top10"] or n >= MIN_CITED)


def select(canon, precursors, cap=CAP, held=()):
    """The drawn ancestors, canon first, and each precursor's fate: drawn, in the canon, the same work as one drawn,
    not qualifying or over the cap. `held` is every canon work, older than the start or not."""
    drawn = [dict(a, source="canon") for a in canon]
    fate = {}
    ranked = sorted(precursors, key=lambda w: (-len(w["cited_by"]), not w["top10"], w["year"], w["id"]))
    for w in ranked:
        if any(same_work(w, a) for a in held):
            fate[w["id"]] = "in the canon"
        elif any(same_work(w, a) for a in drawn):
            fate[w["id"]] = "same work as a drawn ancestor"
        elif not qualifies(w):
            fate[w["id"]] = "not cited by the programme" if not w["cited_by"] else f"cited by {len(w['cited_by'])} of the programme's works, outside the top decile"
        elif len(drawn) >= cap:
            fate[w["id"]] = "over the cap"
        else:
            drawn.append(dict(w, source="precursor"))
            fate[w["id"]] = "drawn"
    drawn.sort(key=lambda a: (a["year"], a["source"] != "canon"))
    return drawn, fate


def references():
    """Every cached OpenAlex work record's references, by work id."""
    refs = {}
    for f in glob.glob(str(ROOT / "cache/openalex/*/*.json")):
        s = pathlib.Path(f).read_text()
        if '"referenced_works"' not in s:
            continue
        body = json.loads(s)["body"]
        for w in body.get("results") or [body] if isinstance(body, dict) else []:
            if isinstance(w, dict) and w.get("id") and w.get("referenced_works") is not None:
                refs.setdefault(w["id"].rsplit("/", 1)[-1], set()).update(r.rsplit("/", 1)[-1] for r in w["referenced_works"])
    return refs


def compile_all(dest=None):
    refs = references()
    canon, excluded = load("canon.json"), load("exclusions.json")["programmes"]
    out = {"method": __doc__.split("\n\n")[0], "cap": CAP, "min_cited": MIN_CITED, "programmes": {}}
    for p in data("paradigms.json"):
        if p.get("kind", "programme") != "programme":
            continue
        pid, start = str(p["id"]), p["start_year"]
        cw = [w for w in canon.get(pid, {}).get("works", []) if w.get("year")]
        # the programme's citing works: its canon entries (any record of each) and its judged precursors
        citers = []
        for i, w in enumerate(cw):
            ids = {x for x in [(w.get("openalex") or {}).get("id"), *w.get("aliases", [])] if x}
            citers.append({"key": f"canon {i}", "title": w["title"], "year": w["year"], "ids": ids,
                           "refs": set().union(*[refs.get(x, set()) for x in ids])})
        prec = [w for w in excluded.get(pid, {}).get("works", []) if w["verdict"] == "precursor"]
        for w in prec:
            citers.append({"key": w["id"], "title": w["title"], "year": w["year"], "ids": {w["id"]}, "refs": refs.get(w["id"], set())})
        cands = []
        for w in prec:
            me = {"id": w["id"], "year": w["year"], "title": w["title"]}
            by = []
            for c in citers:
                if w["id"] in c["refs"] and not same_work(me, c) and not any(same_work(c, b) for b in by):
                    by.append(c)
            cands.append({"id": w["id"], "year": w["year"], "title": w["title"], "authors": w["authors"], "top10": w["top10"],
                          "cited_by": [f"{c['year']} {c['title'][:80]}" + (" (canon)" if c["key"].startswith("canon") else "") for c in by]})
        anc = [{"id": (w.get("openalex") or {}).get("id"), "ids": {x for x in [(w.get("openalex") or {}).get("id"), *w.get("aliases", [])] if x},
                "year": w["year"], "title": w["title"], "authors": w.get("authors", [])} for w in cw if w["year"] < start]
        drawn, fate = select(anc, cands, held=citers[:len(cw)])
        out["programmes"][pid] = {
            "name": p["name"], "start": start,
            "canon_with_references": f"{sum(1 for c in citers if c['key'].startswith('canon') and c['refs'])} of {len(cw)}",
            "ancestors": [{k: a[k] for k in ("year", "title", "authors", "source")} | ({"cited_by": a["cited_by"], "top10": a["top10"]} if a["source"] == "precursor" else {})
                          for a in drawn],
            "not_drawn": [{"id": w["id"], "year": w["year"], "title": w["title"], "top10": w["top10"], "cited_by": len(w["cited_by"]), "why": fate[w["id"]]}
                          for w in sorted(cands, key=lambda w: (w["year"], w["id"])) if fate[w["id"]] != "drawn"],
        }
        n = out["programmes"][pid]
        if prec or n["ancestors"]:
            print(pid, p["name"], f"{len(n['ancestors'])} ancestors ({sum(a['source'] == 'canon' for a in n['ancestors'])} canon),",
                  f"{len(prec)} precursors judged, canon references cached {n['canon_with_references']}")
    if dest:
        pathlib.Path(dest).write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    else:
        save("ancestors.json", out)


if __name__ == "__main__":
    if sys.argv[1:2] == ["--select"]:
        src = json.loads(pathlib.Path(sys.argv[2]).read_text())
        drawn, fate = select(src["canon"], src["precursors"], src.get("cap", CAP), src.get("held", src["canon"]))
        print(json.dumps({"drawn": [a.get("id") or a["title"] for a in drawn], "fate": fate}))
    else:
        compile_all(next((a.split("=", 1)[1] for a in sys.argv[1:] if a.startswith("--out=")), None))
