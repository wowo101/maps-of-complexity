"""Writes the alias audit's corrections into canon_overrides.json: every alias judged a different work (or
unsure) leaves its entry, and four entries whose primary record was another canon work's take their own.
Verdicts: alias-audit/verdicts.json (a judging agent, 2026-11-01; records checked as single OpenAlex works and at
Crossref). The primaries below were found by title search and checked by the same tests (title, a listed
author, a review record that collects the book's citations as canon.py's carriers do).
Run from WORK/importance/biblio: python3 -I alias-audit/apply.py, then scripts/canon.py.
"""
import json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
canon = json.loads((ROOT / "canon.json").read_text())
verdicts = json.loads((HERE / "verdicts.json").read_text())
over = json.loads((ROOT / "canon_overrides.json").read_text())

def rec(i, title, year, cited):
    return {"id": i, "title": title, "year": year, "cited_by": cited}

# entry -> (primary, aliases, why) where the primary belonged to another canon work
PRIMARY = {
    ("24", "Catastrophe Theory: Selected Papers 1972-1977 (1977)"): (
        rec("W2008467996", "Catastrophe Theory, Selected Papers 1972-1977", 1979, 367),
        ["W2579392681", "W2032292003", "W2142075349", "W2159496929"],
        "W4241217300 is Zeeman's Scientific American article of 1976, a canon work of its own; the book's citations sit on review records (two list Zeeman, three list their reviewers and pass canon.py's carrier test)"),
    ("31", "The Evolution of Cooperation (1984)"): (
        rec("W4243845907", "The Evolution of Cooperation", 1985, 6324),
        ["W2331296304", "W2127966545", "W1544552255"],
        "W2062663664 is Axelrod & Hamilton's Science paper of 1981, a canon work of its own; the book's citations sit on review records that list Axelrod"),
    ("33", "Complexity and the Economy (2015)"): (
        rec("W4234618862", "Complexity and the economy", 2015, 364),
        [],
        "W2114499604 and W2600029952 are Arthur's Science paper of 1999, a canon work of its own; the book's citations sit on an authorless Choice record of 2015"),
    ("49", "Complexity Theory and the Social Sciences: The State of the Art (2014)"): (
        rec("W636964427", "Complexity Theory and the Social Sciences", 2013, 662),
        ["W73572444", "W7027751795"],
        "W396874672 is Byrne's book of 1998, a canon work of its own; Byrne & Callaghan's first edition (2013) and second (2022) are this work"),
}

drop = {}
for v in verdicts:
    if v["role"] == "alias" and v["verdict"] in ("different", "unsure"):
        drop.setdefault((v["programme"], v["entry"]), set()).add(v["record"])

def entry_of(pid, key):
    for w in canon[pid]["works"]:
        if f"{w['title']} ({w['year']})" == key:
            return w
    raise KeyError((pid, key))

n = 0
for (pid, key), out in sorted(drop.items()):
    if (pid, key) in PRIMARY:
        continue
    w = entry_of(pid, key)
    m = over.setdefault(pid, {}).get(key)
    prim = (m or {}).get("primary") or w["openalex"]
    keep = [a for a in w["aliases"] if a not in out]
    why = f"aliases {', '.join(sorted(out))} are other works (alias audit, 2026-11-01)"
    over[pid][key] = {"primary": prim, "aliases": keep, "why": ((m or {}).get("why", "") + "; " if m and m.get("why") else "") + why}
    n += 1
for (pid, key), (prim, aliases, why) in PRIMARY.items():
    entry_of(pid, key)
    over.setdefault(pid, {})[key] = {"primary": prim, "aliases": aliases, "why": why + " (alias audit, 2026-11-01)"}
    n += 1
(ROOT / "canon_overrides.json").write_text(json.dumps(over, indent=1, ensure_ascii=False) + "\n")
print(n, "entries overridden")
