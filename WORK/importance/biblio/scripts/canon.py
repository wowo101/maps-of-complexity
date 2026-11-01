"""canon.json from canon_candidates.json: one OpenAlex ID per canonical work, its edition aliases and a match confidence.

Primary: the DOI hit when it agrees with title and author, else the most-cited candidate whose title matches (>= 0.85)
with an author surname in common. Aliases (other editions, reprints and translations of the same work, counted in C):
further candidates with title >= 0.9, a shared author surname and at least 5 citations, up to five. The rule takes a
same-titled work by the same author for an edition; the overrides from alias-audit/ (2026-11-01) correct the cases found.
canon_overrides.json sets a work's primary record by hand (with its aliases, where the candidates lack them or wrongly offer one; an empty list means none), or
excludes a work from a programme's canon ("exclude": the work counts for another programme only).
Recall (share of indexed canon works the programme's own query finds) is filled in by recall.py.
    python3 -I scripts/canon.py [--check]   (--check writes nothing and exits 1 unless canon.json is what it would write)
"""
import difflib, json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, save, ROOT
from canon_resolve_lib import norm

STOP = {"a", "an", "the", "of", "and", "in", "on", "for", "to", "la", "le", "de", "des", "der", "die", "und", "zu", "einer"}


def build(cands, manual, old):
    out = {}
    for pid, works in cands.items():
        rows, excluded = [], []
        for w in works:
            key = f"{w['title']} ({w['year']})"
            cs = w["candidates"]
            content = [t for t in norm(w["title"]).split() if t not in STOP]
            distinctive = len(content) >= 4
            good = [c for c in cs if c["title_sim"] >= 0.85 and c["author_match"] == 1]
            # records with unknown authors (none, or another script) and exact titles near the year
            full = lambda c: difflib.SequenceMatcher(None, norm(w["title"]), norm(c["title"] or "")).ratio()
            unknown = [c for c in cs if c["title_sim"] >= 0.95 and full(c) >= 0.9 and c["author_match"] == 0.5 and c["year_diff"] <= 3]
            # misattributed records (a reviewer listed as author) that carry the work's citations: distinctive titles only
            carriers = [c for c in cs if distinctive and c["title_sim"] >= 0.95 and full(c) >= 0.9 and c["author_match"] == 0 and c["year_diff"] <= 3 and (c["cited_by"] or 0) >= 50]
            prim, conf = None, "unresolved"
            dh = w.get("doi_hit") or {}
            if dh.get("id") and dh.get("title_sim", 0) >= 0.8 and dh.get("author_match") == 1:
                prim, conf = {k: dh[k] for k in ("id", "title", "year", "cited_by")}, "high (DOI)"
            elif good or unknown or carriers:
                best = max(good + unknown + carriers, key=lambda c: (c["cited_by"] or 0))
                prim = {k: best[k] for k in ("id", "title", "year", "cited_by")}
                if best in good:
                    conf = "high" if best["title_sim"] >= 0.9 and (best["year_diff"] <= 2 or w["type"] == "book") else "medium"
                elif best in unknown:
                    conf = "medium (exact title and year, authors missing or in another script)"
                else:
                    conf = "medium (exact distinctive title and year; record lists another author, likely a review carrying the citations)"
            else:
                loose = [c for c in cs if c["title_sim"] >= 0.95 and not c["authors"] and c["year_diff"] <= 1]
                if loose:
                    best = max(loose, key=lambda c: (c["cited_by"] or 0))
                    prim, conf = {k: best[k] for k in ("id", "title", "year", "cited_by")}, "low (no authors in record)"
            m = manual.get(pid, {}).get(key)
            if m and m.get("exclude"):
                excluded.append({"title": w["title"], "year": w["year"], "why": m["why"]})
                continue
            if m:
                prim, conf = (m["primary"], "manual: " + m["why"]) if m.get("primary") else (None, "unresolved (manual): " + m["why"])
            aliases = []
            if m and "aliases" in m:  # an explicit list, empty included, replaces the candidates
                aliases = m["aliases"]
            elif prim:
                pool = [c for c in cs if c["title_sim"] >= 0.9 and c["author_match"] == 1] + unknown + carriers
                aliases = list(dict.fromkeys(c["id"] for c in sorted(pool, key=lambda c: -(c["cited_by"] or 0))
                                             if c["id"] != prim["id"] and (c["cited_by"] or 0) >= 5))[:5]
            row = {"title": w["title"], "authors": w["authors"], "year": w["year"], "type": w["type"], "source": w["source"],
                   "openalex": prim, "aliases": aliases, "confidence": conf}
            if w["source"] == "works.json":
                row["works_id"] = w["works_id"]
            else:
                row.update({"source_url": w.get("source_url"), "source_says": w.get("source_says")})
            rows.append(row)
        ids = sorted({r["openalex"]["id"] for r in rows if r["openalex"]} | {a for r in rows for a in r["aliases"]})
        out[pid] = {"works": rows, "cites_ids": ids, "recall": old.get(pid, {}).get("recall"), "recall_local": old.get(pid, {}).get("recall_local")}
        if excluded:
            out[pid]["excluded"] = excluded
    return out


def text(obj):
    """canon.json's bytes as save() writes them."""
    return json.dumps(obj, indent=1, ensure_ascii=False) + "\n"


def main():
    old = load("canon.json") if (ROOT / "canon.json").exists() else {}
    manual = load("canon_overrides.json") if (ROOT / "canon_overrides.json").exists() else {}
    out = build(load("canon_candidates.json"), manual, old)
    if "--check" in sys.argv:
        same = (ROOT / "canon.json").exists() and (ROOT / "canon.json").read_text() == text(out)
        print("canon.json is what canon.py makes of canon_candidates.json and canon_overrides.json" if same else
              "canon.json differs from what canon.py makes of canon_candidates.json and canon_overrides.json")
        sys.exit(0 if same else 1)
    save("canon.json", out)
    for pid, e in out.items():
        n = len(e["works"]); r = sum(1 for w in e["works"] if w["openalex"])
        print(pid, f"{r}/{n} resolved, {len(e['cites_ids'])} ids")


if __name__ == "__main__":
    main()
