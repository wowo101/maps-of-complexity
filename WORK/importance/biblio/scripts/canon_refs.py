"""Fetches the reference lists of the canon works that ancestors.py's citation test needs and the cache lacks.

The canon works of every programme with judged precursors (exclusions.json) whose OpenAlex records, primary or
alias, have no reference list in the cache. Each is one free singleton request through net.py
(/works/<id>?select=id,referenced_works); a work with no OpenAlex record, or
whose records OpenAlex no longer serves (404), cannot be fetched and is listed.

Usage: python3 -I scripts/canon_refs.py [--fetch]    lists the missing works; --fetch requests them
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import net  # noqa: E402
from ancestors import references  # noqa: E402
from common import load  # noqa: E402


def missing():
    refs = references()
    canon, excluded = load("canon.json"), load("exclusions.json")["programmes"]
    out, unresolved = [], []
    for pid, x in excluded.items():
        if not any(w["verdict"] == "precursor" for w in x.get("works", [])):
            continue
        for w in canon.get(pid, {}).get("works", []):
            if not w.get("year"):
                continue
            ids = [i for i in [(w.get("openalex") or {}).get("id"), *w.get("aliases", [])] if i]
            if not ids:
                unresolved.append((pid, w["year"], w["title"]))
            elif not any(refs.get(i) for i in ids) and not any(i in refs for i in ids):
                out.append((pid, ids, w["year"], w["title"]))
    return out, unresolved


if __name__ == "__main__":
    todo, unresolved = missing()
    print(len(todo), "to fetch;", len(unresolved), "without an OpenAlex record")
    for pid, y, t in unresolved:
        print(" no record:", pid, y, t[:70])
    if "--fetch" in sys.argv:
        gone = []
        for i, (pid, ids, y, t) in enumerate(todo):
            for wid in ids:  # the primary record, then its aliases until one answers
                try:
                    net.openalex("/works/" + wid, {"select": "id,referenced_works"}, label=f"canon references {pid}")
                    break
                except RuntimeError as e:
                    if " 404 " not in str(e):
                        raise
            else:
                gone.append((pid, ids, y, t))
            if i % 20 == 0:
                print(i, pid, ids[0], y, t[:60], net.state(), flush=True)
        for pid, ids, y, t in gone:
            print(" no longer in OpenAlex:", pid, ",".join(ids), y, t[:70])
        print("done", net.state())
