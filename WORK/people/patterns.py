"""The ties people make between paradigms, from people-pass.json and the data.

A person enters a paradigm in the first year of their works in its literature (people-pass.json), or, where
none was found or the paradigm is a discipline (unmeasured), in the earliest year their affiliation's note
names; an entry before the paradigm's start counts from its start. Two paradigms of one person are a carry,
A → B, when B was entered at least GAP years after A, and a bridge when within GAP years of each other.
Writes patterns.json: per person their entries, per pair of paradigms the people who carry or bridge it and
whether an influence joins the two, and prints a summary.

    python3 -I WORK/people/patterns.py
"""
import collections
import itertools
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from entries import entries_of  # noqa: E402

REPO = HERE.parents[1]
GAP = 3


def main():
    paradigms = {p["id"]: p for p in json.loads((REPO / "src/data/paradigms.json").read_text())}
    people = json.loads((REPO / "src/data/people.json").read_text())
    rels = json.loads((REPO / "src/data/relationships.json").read_text())
    passed = {(r["person"], r["paradigm_id"]): r for r in json.loads((HERE / "people-pass.json").read_text())["affiliations"]}
    edges = collections.defaultdict(list)
    for r in rels:
        edges[(r["source_id"], r["target_id"])].append(r)

    entries = entries_of(people, paradigms, passed)

    pairs = collections.defaultdict(lambda: {"carry": [], "bridge": []})
    for name, es in entries.items():
        for a, b in itertools.combinations(es, 2):
            if b["year"] - a["year"] >= GAP:
                pairs[(a["paradigm_id"], b["paradigm_id"])]["carry"].append({"person": name, "from": a["year"], "to": b["year"]})
            else:
                k = tuple(sorted((a["paradigm_id"], b["paradigm_id"])))
                pairs[k]["bridge"].append({"person": name, "years": [a["year"], b["year"]]})

    out = []
    for (a, b), v in pairs.items():
        fwd, back = edges.get((a, b), []), edges.get((b, a), [])
        out.append({"a": a, "b": b, "carry": v["carry"], "bridge": v["bridge"],
                    "influence": [r["id"] for r in fwd], "reverse_influence": [r["id"] for r in back]})
    (HERE / "patterns.json").write_text(json.dumps({"gap": GAP, "entries": entries, "pairs": out}, indent=1, ensure_ascii=False) + "\n")

    carries = [x for x in out if x["carry"]]
    n_people = sum(len(x["carry"]) for x in carries)
    print(f"{len(out)} pairs of paradigms tied by a person; carries {len(carries)} pairs ({n_people} person-carries), bridges {sum(1 for x in out if x['bridge'])} pairs")
    print(f"carries along an influence {sum(1 for x in carries if x['influence'])}, against one {sum(1 for x in carries if x['reverse_influence'] and not x['influence'])}, with none {sum(1 for x in carries if not x['influence'] and not x['reverse_influence'])}")
    srcs = collections.Counter(e["source"] for es in entries.values() for e in es)
    print("entry years:", dict(srcs))
    strong = sorted(carries, key=lambda x: -len(x["carry"]))[:20]
    for x in strong:
        tag = "influence" if x["influence"] else ("reverse" if x["reverse_influence"] else "none")
        print(f"  {paradigms[x['a']]['name'][:28]:28} -> {paradigms[x['b']]['name'][:28]:28} {len(x['carry'])} [{tag}]: " + ", ".join(c["person"] for c in x["carry"][:4]))


if __name__ == "__main__":
    main()
