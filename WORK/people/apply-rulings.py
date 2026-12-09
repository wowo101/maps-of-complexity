"""Sets the key flags, ranks and key_notes of src/data/people.json from the citation rule and Wolfgang's rulings.

Each measured paradigm (those in people-pass.json) starts from the key flags the pass recorded, the description
rule's settled cases keep them (key-rulings.json, `settled_paradigms`), and each ruling in my-rulings.json sets its
person's flag (`key`). A key person outside the rule's top k, or a person in the top k who is not key, departs from
the rule and gets a `key_note` saying why; no one else has one. Ranks run 1..k over a paradigm's key people: those
key before and still key keep their judged order, those made key follow in the rule's order. The
unmeasured disciplines are left as they are. The result depends on the pass and the rulings alone, so a second run
changes nothing.

    python3 -I WORK/people/apply-rulings.py
"""
import json
import pathlib
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import rulings  # noqa: E402

PEOPLE = rulings.REPO / "src/data/people.json"
NAMED_TEXT = "Named editorially for specific contributions relevant to the shape of the field."


def joined(names):
    return names[0] if len(names) == 1 else ", ".join(names[:-1]) + " and " + names[-1]


def main():
    rows = json.loads((HERE / "people-pass.json").read_text())["affiliations"]
    key_rulings = json.loads((HERE / "key-rulings.json").read_text())
    mine = json.loads((HERE / "my-rulings.json").read_text())["rulings"]
    order = json.loads(subprocess.check_output([sys.executable, "-I", str(HERE / "rulings.py"), "--json"]))["paradigms"]
    people = json.loads(PEOPLE.read_text())

    flag = {(r["person"], r["paradigm_id"]): r["key"] for r in rows}
    pass_key = {(r["person"], r["paradigm_id"]): r["key"] for r in rows}
    judged = {(r["person"], r["paradigm_id"]): r["rank_judged"] for r in rows}
    measured = {r["paradigm_id"] for r in rows}
    how = {}  # (person, paradigm) -> (kind, text)
    for s in key_rulings["settled_paradigms"]:
        for person in s["stay_key"]:
            how[(person, s["paradigm_id"])] = ("named", NAMED_TEXT)
        for o in s["stay_out"]:
            how[(o["person"], s["paradigm_id"])] = ("count", None)
    for r in mine:
        pid, person, sug, yes = r["paradigm_id"], r["person"], r["suggestion"], r["ruling"] == "yes"
        flag[(person, pid)] = r["key"]
        if not yes:
            how[(person, pid)] = ("judgement", None)
        elif sug.startswith("Keep, note: "):
            reasons = sug[len("Keep, note: "):].split("; ")
            if rulings.NAMED in reasons:
                how[(person, pid)] = ("named", NAMED_TEXT)
            else:
                text = "; ".join(reasons)
                how[(person, pid)] = ("other", text[0].upper() + text[1:] + ".")
        elif sug == "Keep out, note: the count holds":
            how[(person, pid)] = ("count", None)
        elif sug.startswith("Keep out, note: a "):
            side = rulings.SIDE.search(sug)
            how[(person, pid)] = ("side", f"Kept out as a {side.group(0).lower()}, by the affiliation's note.")
        elif r["case"].startswith("Add in a freed place"):
            how[(person, pid)] = ("freed", None)

    notes, ranks, changed = {}, {}, []
    for pid in sorted(measured):
        pk = str(pid)
        k, ordered = sum(flag[(p, pid)] for p in order[pk]["order"]), order[pk]["order"]
        top = ordered[:k]
        keys = [p for p in ordered if flag[(p, pid)]]
        out_top = [p for p in keys if p not in top]  # key by a note
        in_top_out = [p for p in top if not flag[(p, pid)]]
        if len(keys) != k:
            sys.exit(f"paradigm {pid}: {len(keys)} key people, not {k}")
        name = {p: p for p in ordered}
        for p in out_top + in_top_out:
            kind, text = how.get((p, pid), (None, None))
            key = flag[(p, pid)]
            if kind == "judgement":
                if key:
                    text = "Kept key by editorial judgement (Wolfgang, 2026-12-09)."
                else:
                    stand = [q for q in out_top if how.get((q, pid), (None,))[0] == "judgement"]
                    text = f"Kept out by editorial judgement (Wolfgang, 2026-12-09); {joined(stand)} keeps the place."
            elif kind == "count" and not key:
                text = f"Kept out to hold the count: {joined(out_top)} keep{'s' if len(out_top) == 1 else ''} the place."
            elif kind == "freed" and key:
                gone = [q for q in in_top_out if how.get((q, pid), (None,))[0] == "side"]
                text = f"Takes the place left by {joined(gone)}, kept out by {'its note' if len(gone) == 1 else 'their notes'}."
            elif kind in ("named", "other") and key:
                pass
            elif kind == "side" and not key:
                pass
            else:
                sys.exit(f"paradigm {pid}: no text for {p} (kind {kind}, key {key})")
            notes[(p, pid)] = text
        # ranks: those key before and still key keep their judged order, those made key follow in the rule's order
        before = sorted([p for p in keys if pass_key[(p, pid)]], key=lambda p: (judged[(p, pid)] or 99, p))
        after = [p for p in ordered if flag[(p, pid)] and not pass_key[(p, pid)]]
        for r, p in enumerate(before + after, 1):
            ranks[(p, pid)] = r

    for person in people:
        for a in person["affiliations"]:
            pid, ident = a["paradigm_id"], (person["name"], a["paradigm_id"])
            if pid not in measured or ident not in flag:
                continue
            before = a["key"]
            new = {"paradigm_id": pid, "key": flag[ident]}
            if flag[ident]:
                new["rank"] = ranks[ident]
            new["note"] = a["note"]
            if ident in notes:
                new["key_note"] = notes[ident]
            if before != flag[ident]:
                changed.append((person["name"], pid, flag[ident]))
            new.update({f: v for f, v in a.items() if f not in new and f not in ("rank", "key_note")})
            a.clear()
            a.update(new)
    PEOPLE.write_text("[\n" + ",\n".join("  " + json.dumps(p, ensure_ascii=False, separators=(",", ":")) for p in people) + "\n]\n")
    for who, pid, now in changed:
        print(f"{'key' if now else 'not key'}: {who} in {pid}")
    print(f"{len(changed)} flags changed, {len(notes)} key_notes")


if __name__ == "__main__":
    main()
