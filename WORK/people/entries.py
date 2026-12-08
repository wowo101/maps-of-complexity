"""Each person's entry year into each paradigm they are affiliated to, written to src/data/entries.json.

A person enters a paradigm in the first year of their works in its literature (people-pass.json), or, where
none was found or the paradigm is a discipline (unmeasured), in the earliest year their affiliation's note
names; an entry before the paradigm's start counts from its start. An affiliation with neither has no entry.
Rerun after editing people.json or the pass.

    python3 -I WORK/people/entries.py          # writes src/data/entries.json
    python3 -I WORK/people/entries.py --json   # prints it, writes nothing
"""
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[1]
OUT = REPO / "src/data/entries.json"


def note_year(note):
    ys = [int(y) for y in re.findall(r"\b(1[6-9]\d\d|20[0-2]\d)\b", note or "")]
    return min(ys) if ys else None


def entries_of(people, paradigms, passed):
    """Per person name, their entries {paradigm_id, year, source} by year, paradigm start year, id."""
    out = {}
    for p in people:
        es = []
        for f in p["affiliations"]:
            pid = f["paradigm_id"]
            m = passed.get((p["name"], pid))
            measured = m["first_year"] if m and m["works"] else None
            year, source = (measured, "measured") if measured else (note_year(f.get("note")), "note")
            if year is None:
                continue
            es.append({"paradigm_id": pid, "year": max(year, paradigms[pid]["start_year"]), "source": source})
        out[p["name"]] = sorted(es, key=lambda e: (e["year"], paradigms[e["paradigm_id"]]["start_year"], e["paradigm_id"]))
    return out


def load():
    paradigms = {p["id"]: p for p in json.loads((REPO / "src/data/paradigms.json").read_text())}
    people = json.loads((REPO / "src/data/people.json").read_text())
    passed = {(r["person"], r["paradigm_id"]): r for r in json.loads((HERE / "people-pass.json").read_text())["affiliations"]}
    return people, paradigms, passed


def rows():
    people, paradigms, passed = load()
    return [{"person": name, **e} for name, es in entries_of(people, paradigms, passed).items() for e in es]


if __name__ == "__main__":
    text = json.dumps(rows(), ensure_ascii=False, separators=(",", ":")).replace("},{", "},\n{") + "\n"
    if "--json" in sys.argv[1:]:
        sys.stdout.write(text)
    else:
        OUT.write_text(text)
        print(f"{text.count(chr(10))} entries -> {OUT.relative_to(REPO)}")
