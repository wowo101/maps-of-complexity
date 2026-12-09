"""The key-status rulings to make: where the citation rule and today's key flags disagree, per paradigm.

The rule (docs/superpowers/specs/2026-11-11-people-layer-design.md, “Key status”): within a measured paradigm,
the key people are the affiliated people with the most citations in its literature, as many as it has now.
For each disagreement the file gives the person's citations, works found, first year and affiliation note, and
a suggestion: a judged key the rule drops stays with a note where the paradigm's description names them for a
specific contribution, a concept, a theory, an application or an empirical finding (Wolfgang, 2026-12-08; a
mention in a citation alone, as a critic or for an organising part is none), where the affiliation's note
shows a founding or organising part (founded, coined, organised, convened, president, director, led) or where no
work of theirs uses the paradigm's words; a person the rule adds stays out with a note where the note calls them a
precursor or a critic. Which mentions name a contribution is judged by hand in named.json, one verdict for each
mention `named` finds; a mention with none stops the script. The count holds, so a key kept in pushes out the
lowest-ranked person the rule adds. Writes key-rulings.md for Wolfgang to rule on, and the open cases as
key-rulings.json for the review page (review/serve.py), which keeps his rulings in my-rulings.json.

    python3 -I WORK/people/rulings.py

`--json` prints `{"paradigms": {id: {"k": key people, "order": the affiliated people in the rule's order}}}` for
every measured paradigm and writes nothing; `--people=file` reads another people.json (k is counted from its key
flags). tests/key-status.test.ts holds the flags to that output. Once apply-rulings.py has set the flags, a plain
run would measure the rulings against the new flags: key-rulings.* record the cases as ruled and are not rerun.
"""
import gzip
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import fetch  # noqa: E402
from analyse import norm, parts  # noqa: E402

REPO = HERE.parents[1]
FOUNDING = re.compile(r"found|coined|organis|organiz|convened|president|director|leads |led the|launched", re.I)
SIDE = re.compile(r"precursor|critic", re.I)
NAMED = "named editorially for specific contributions relevant to the shape of the field"


def descriptions():
    """Each paradigm's summary and description, normalised as names are, by id."""
    out = {}
    for f in (REPO / "src/data/paradigms").glob("*.md"):
        t = f.read_text()
        out[int(re.search(r"^id: (\d+)$", t, re.M).group(1))] = " " + " ".join(norm(t)) + " "
    return out


def named(person, text, others):
    """The description names the person: their full name, their first and last name, or their surname where no
    other person of the paradigm shares it (a citation such as “(Doolittle 1981)”)."""
    sur, given = parts(person)
    first = [g for g in given if len(g) > 1][:1]
    forms = {" ".join(norm(person)), " ".join(first + [sur])}
    if any(f" {f} " in text for f in forms):
        return True
    return f" {sur} " in text and not any(parts(o)[0] == sur for o in others if o != person)


def description_of(pid):
    """A paradigm's description as the panel shows it, its link marks dropped."""
    for f in (REPO / "src/data/paradigms").glob("*.md"):
        t = f.read_text()
        if int(re.search(r"^id: (\d+)$", t, re.M).group(1)) == pid:
            body = t.split("---", 2)[2].strip()
            return re.sub(r"\[\[!?(?:[^|\]]*\|)?([^\]]+)\]\]", r"\1", body)
    return ""


def pages_of(entry):
    n = 0
    while fetch.path_for(fetch.url_for(entry, n + 1)).exists():
        n += 1
    body = json.loads(gzip.decompress(fetch.path_for(fetch.url_for(entry, 1)).read_bytes()))
    return n, body["meta"]["count"]


def in_rule_order(rs):
    """A paradigm's pass rows in the rule's order: most citations, then the larger share, then name."""
    return sorted(rs, key=lambda r: (-r["cited"], -r["cited_frac"], r["person"]))


def rule_json(people_file):
    """Each measured paradigm's key count in the people file and its affiliated people in the rule's order."""
    people = json.loads(pathlib.Path(people_file).read_text())
    flags = {(p["name"], f["paradigm_id"]): f["key"] for p in people for f in p["affiliations"]}
    rows = json.loads((HERE / "people-pass.json").read_text())["affiliations"]
    out = {}
    for pid in sorted({r["paradigm_id"] for r in rows}):
        rs = in_rule_order([r for r in rows if r["paradigm_id"] == pid])
        out[str(pid)] = {"k": sum(flags[(r["person"], pid)] for r in rs), "order": [r["person"] for r in rs]}
    return {"paradigms": out}


def main():
    args = sys.argv[1:]
    people_file = next((a[9:] for a in args if a.startswith("--people=")), str(REPO / "src/data/people.json"))
    if "--json" in args:
        print(json.dumps(rule_json(people_file), ensure_ascii=False))
        return
    queries = json.loads(fetch.QUERIES.read_text())
    paradigms = {p["id"]: p for p in json.loads((REPO / "src/data/paradigms.json").read_text())}
    people = json.loads((REPO / "src/data/people.json").read_text())
    notes = {(p["name"], f["paradigm_id"]): f["note"] for p in people for f in p["affiliations"]}
    rows = json.loads((HERE / "people-pass.json").read_text())["affiliations"]
    texts = descriptions()
    verdicts = {(v["paradigm_id"], v["person"]): v["contribution"] for v in json.loads((HERE / "named.json").read_text())}

    intro = ["# Key status: the rulings to make", "",
             "Generated by `rulings.py` from `people-pass.json`; the rule is in the people-layer design",
             "(`docs/superpowers/specs/2026-11-11-people-layer-design.md`, “Key status”). The rule and today's key",
             "flags disagree in {total} cases. The description rule (Wolfgang, 2026-12-08) settles {settled} of them: a",
             "judged key whom the paradigm's description names for a specific contribution (a concept, a theory, an",
             "application or an empirical finding; the verdicts are in `named.json`) stays, named editorially for",
             "specific contributions relevant to the shape of the field, and each paradigm keeps its number of key",
             "people, so the additions those keys leave no place for stay out. They are listed under “Settled”.",
             "",
             "The {open} cases under “Open” are yours. For each write **yes** (take the suggestion) or **no** (the",
             "opposite) in the last column, or a note of your own. “Drop” takes a judged key out; “Add” makes a person",
             "key; “Keep, note” leaves today's flag and writes the note shown as `key_note`. Citations are those of",
             "the person's works among the paradigm's most-cited matched works and its canon; a person with none may",
             "still have written the founding work under other words. The suggested list orders the people kept by",
             "note first, by their judged rank, then the rule's order.", ""]
    open_lines, settled_lines = [], []
    wiki = json.loads((REPO / "src/data/wikipedia.json").read_text())
    open_json, settled_json = [], []
    total = settled_n = open_n = 0
    for pid in sorted({r["paradigm_id"] for r in rows}):
        rs = in_rule_order([r for r in rows if r["paradigm_id"] == pid])
        k = sum(r["key"] for r in rs)
        rule = rs[:k]
        drops = [r for r in rs if r["key"] and r not in rule]
        adds = [r for r in rule if not r["key"]]
        if not drops and not adds:
            continue
        members = [r["person"] for r in rs]
        reasons = {}
        for r in drops:
            why = []
            if named(r["person"], texts[pid], members):
                if (pid, r["person"]) not in verdicts:
                    sys.exit(f"named.json has no verdict on {r['person']} in {pid}")
                if verdicts[(pid, r["person"])]:
                    why.append(NAMED)
            if r["cited"] == 0:
                why.append("no work of theirs in its literature uses its words")
            if FOUNDING.search(notes[(r["person"], pid)]):
                why.append("the affiliation's note gives a founding or organising part")
            if why:
                reasons[r["person"]] = why
        side = lambda r: SIDE.search(notes[(r["person"], pid)])
        keep_in = [r for r in drops if r["person"] in reasons]
        keep_out = [r for r in adds if side(r)]
        # the count holds: the places left once the keys that stay and the judged keys kept in are counted go to
        # the rule's additions by rank, the lowest-ranked kept out where there are too few
        stay = [r for r in rs if r["key"] and r not in drops]
        accepted_adds = [r for r in adds if r not in keep_out]
        free = k - len(stay) - len(keep_in)  # places the rule's additions can take
        while len(accepted_adds) > free and accepted_adds:
            keep_out.append(accepted_adds.pop())
        promoted = []
        # a place left by a note keeping someone out goes to the next person by citations
        while len(stay) + len(keep_in) + len(accepted_adds) + len(promoted) < k:
            nxt = next((r for r in rs[k:] if not r["key"] and r not in promoted and r not in keep_out), None)
            if not nxt:
                break
            promoted.append(nxt)
        final = sorted(keep_in, key=lambda r: r["rank_judged"] or 99) + sorted(stay + accepted_adds + promoted, key=lambda r: rs.index(r))
        if len(final) != k:
            sys.exit(f"{paradigms[pid]['name']} ({pid}): the suggested list has {len(final)} key people, not {k}")

        # settled by the description rule: the keys it keeps, and the additions left with no place to contest
        named_in = [r for r in drops if NAMED in reasons.get(r["person"], [])]
        open_drops = [r for r in drops if r not in named_in]
        open_adds, contenders = [], 0
        for r in adds:
            if contenders >= len(open_drops):
                break
            open_adds.append(r)
            contenders += not side(r)
        out_by_count = [r for r in adds if r not in open_adds]
        total += len(drops) + len(adds)
        settled_n += len(named_in) + len(out_by_count)
        open_n += len(open_drops) + len(open_adds) + len(promoted)
        name = f"{paradigms[pid]['name']} ({pid})"
        if named_in or out_by_count:
            settled_json.append({"paradigm_id": pid, "name": paradigms[pid]["name"],
                                 "stay_key": [r["person"] for r in named_in],
                                 "stay_out": [{"person": r["person"], "cited": r["cited"]} for r in out_by_count]})
            settled_lines.append(f"- **{name}**: " + "; ".join(filter(None, [
                ("stay key: " + ", ".join(r["person"] for r in named_in)) if named_in else "",
                ("stay out, the count holds: " + ", ".join(f"{r['person']} ({r['cited']:,})" for r in out_by_count)) if out_by_count else ""])))
        cases = open_drops + open_adds + promoted
        if not cases:
            continue
        open_lines += [f"### {name}", "",
                       "Today: " + ", ".join(f"{r['person']} ({r['rank_judged']})" for r in sorted([r for r in rs if r['key']], key=lambda r: r['rank_judged'] or 99)),
                       "Rule: " + ", ".join(f"{r['person']} ({r['cited']:,})" for r in rule),
                       "Suggested: " + ", ".join(r["person"] for r in final), "",
                       "| Case | Person | Citations | Works | First | Note | Suggestion | Your ruling |",
                       "|---|---|---|---|---|---|---|---|"]
        cases_json = []
        open_json.append({"paradigm_id": pid, "name": paradigms[pid]["name"], "category": paradigms[pid]["category"],
                          "description": description_of(pid),
                          "today": [{"person": r["person"], "rank": r["rank_judged"]} for r in sorted([r for r in rs if r["key"]], key=lambda r: r["rank_judged"] or 99)],
                          "rule": [{"person": r["person"], "cited": r["cited"]} for r in rule],
                          "suggested": [r["person"] for r in final], "cases": cases_json})
        for r in cases:
            note = notes[(r["person"], pid)].replace("|", "/")
            if r in drops:
                case = f"Drop (judged {r['rank_judged']}, rule {r['rank_cited'] or '–'})"
                sug = ("Keep, note: " + "; ".join(reasons[r["person"]])) if r in keep_in else "Drop"
            elif r in adds:
                case = f"Add (rule {r['rank_cited']})"
                sug = ("Keep out, note: " + ("a " + side(r).group(0).lower() + ", by the note" if side(r) else "the count holds")) if r in keep_out else "Add"
            else:
                case = f"Add in a freed place (rule {r['rank_cited']})"
                sug = "Add"
            cases_json.append({"person": r["person"], "case": case, "kind": "drop" if r in drops else ("add" if r in adds else "freed"),
                               "cited": r["cited"], "works": r["works"], "first_year": r["first_year"], "note": notes[(r["person"], pid)],
                               "suggestion": sug, "wikipedia": wiki.get(r["person"])})
            open_lines.append(f"| {case} | {r['person']} | {r['cited']:,} | {r['works']} | {r['first_year'] or '–'} | {note} | {sug} | |")
        open_lines.append("")
    intro = [l.format(total=total, settled=settled_n, open=open_n) for l in intro]
    lines = intro + [f"## Open: {open_n} cases", ""] + open_lines + [f"## Settled: {settled_n} cases", ""] + settled_lines
    (HERE / "key-rulings.md").write_text("\n".join(lines) + "\n")
    (HERE / "key-rulings.json").write_text(json.dumps({"total": total, "settled": settled_n, "open": open_n, "intro": intro[2:],
                                                       "paradigms": open_json, "settled_paradigms": settled_json},
                                                      indent=1, ensure_ascii=False) + "\n")
    print(f"{total} cases: {settled_n} settled, {open_n} open")


if __name__ == "__main__":
    main()
