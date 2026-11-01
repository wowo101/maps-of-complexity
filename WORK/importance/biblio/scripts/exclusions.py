"""exclusions.json: matched works taken out of a programme's counts by work id, each judged off-topic (a false
match) or a precursor (older than the programme's stated start; kept out of its uptake and generativity and drawn
as one of its ancestors instead). series.py subtracts them from P_all, P_top10 and C, early.py leaves them out of
its tallies, and scripts/ancestors.py draws the few precursors the programme cites as its ancestors.

Usage: python3 -I scripts/exclusions.py                       compile exclusions.json from exclusions/<id>.txt
       python3 -I scripts/exclusions.py --list <id> <from> <to>  every matched work of those years, for judging
                                                                 (10 credits a page of 200; written to exclusions/<id>.list.json)
       python3 -I scripts/exclusions.py --cites <id> <year>      the works dated before <year> that cite the programme's
                                                                 canon, for judging (1 credit; added to the list, unmatched)
       python3 -I scripts/exclusions.py --show <id>              the listed works with authors, venue and abstract

Source files exclusions/<id>.txt: '<work id> <o|p> <reason>' per line (o off-topic, p precursor), '#' starts a
comment, and '= <work id> <title>' sets the title an ancestor is drawn with, where the record's is garbled or a
second record of a work should share the first one's (the composite draws one mark per title and year).
A work's year and top-decile flag come from the record the counts were taken beside (the early-tail sample, else
the list); its authors, venue and references from its free OpenAlex singleton (cached). A work counts in C when its
references include one of the programme's canon IDs (canon.json `cites_ids`); a listed work the query does not match
(from --cites) is taken out of C only.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import data, load, save, net, query_filter, query_key, ROOT, abstract
from early_sample import SELECT, slim

DIR = ROOT / "exclusions"
VERDICT = {"o": "off-topic", "p": "precursor"}
DETAIL = "id,display_name,publication_year,authorships,primary_location,type,referenced_works"


def records(pid):
    """Slim records of the programme's matched works: the early-tail sample first, then the lists."""
    out = {}
    lp = DIR / f"{pid}.list.json"
    if lp.exists():
        for w in json.loads(lp.read_text())["works"]:
            out[w["id"]] = w
    sp = ROOT / "early" / "samples" / f"{pid}.json"
    if sp.exists():
        doc = json.loads(sp.read_text()).get(query_key(load("queries.json")[pid]), {})
        for d in doc.get("decades", {}).values():
            for w in d["works"]:
                out[w["id"]] = w
    return out


def detail(wid):
    w = net.openalex("/works/" + wid, {"select": DETAIL}, label="exclusion detail")
    loc = (w.get("primary_location") or {}).get("source") or {}
    return {"authors": [(a.get("author") or {}).get("display_name") for a in (w.get("authorships") or [])],
            "venue": loc.get("display_name"), "type": w.get("type"),
            "references": [r.rsplit("/", 1)[-1] for r in (w.get("referenced_works") or [])]}


def list_years(pid, a, b):
    e = load("queries.json")[pid]
    out, page = [], 1
    while True:
        body = net.openalex("/works", {"filter": f"{query_filter(e)},publication_year:{a}-{b}", "per_page": 200,
                                       "page": page, "select": SELECT}, label=f"exclusion list {pid} {a}-{b}")
        out += [slim(w) for w in body["results"]]
        if len(out) >= body["meta"]["count"] or not body["results"]:
            break
        page += 1
    lp = DIR / f"{pid}.list.json"
    old = json.loads(lp.read_text()) if lp.exists() else {"query": query_key(e), "years": [], "works": []}
    assert old["query"] == query_key(e), f"{lp.name} lists another query version"
    keep = [w for w in old["works"] if not a <= w["year"] <= b]
    old.update(years=sorted(set(old["years"]) | set(range(a, b + 1))), works=sorted(keep + out, key=lambda w: (w["year"], w["id"])))
    DIR.mkdir(exist_ok=True)
    lp.write_text(json.dumps(old, indent=1, ensure_ascii=False) + "\n")
    print(f"{pid}: {len(out)} works {a}-{b}", net.state())


def list_citing(pid, before):
    ids = load("canon.json")[pid]["cites_ids"]
    body = net.openalex("/works", {"filter": "cites:" + "|".join(ids) + f",publication_year:<{before}", "per_page": 50,
                                   "select": "id,title,publication_year,primary_location,authorships,referenced_works"},
                        label=f"C pre-{before} {pid}")
    assert body["meta"]["count"] <= 50, "more citing works than one page"
    lp = DIR / f"{pid}.list.json"
    old = json.loads(lp.read_text())
    have = {w["id"] for w in old["works"]}
    for w in body["results"]:
        wid = w["id"].rsplit("/", 1)[-1]
        if wid not in have:
            old["works"].append({"id": wid, "year": w["publication_year"], "title": w["title"], "top10": False, "matched": False})
    old["works"].sort(key=lambda w: (w["year"], w["id"]))
    lp.write_text(json.dumps(old, indent=1, ensure_ascii=False) + "\n")
    print(f"{pid}: {body['meta']['count']} works before {before} cite the canon", net.state())


def source(pid):
    rows, titles = [], {}
    for n, line in enumerate((DIR / f"{pid}.txt").read_text().splitlines(), 1):
        if not line.strip() or line.startswith("#"):
            continue
        if line.startswith("= "):
            wid, title = line[2:].split(" ", 1)
            titles[wid] = title.strip()
            continue
        wid, v, reason = (line.split(" ", 2) + [""])[:3]
        assert v in VERDICT, f"{pid}.txt:{n}: verdict {v!r}"
        assert reason.strip(), f"{pid}.txt:{n}: no reason"
        rows.append((wid, VERDICT[v], reason.strip()))
    ids = [r[0] for r in rows]
    assert len(ids) == len(set(ids)), f"{pid}.txt: a work listed twice"
    assert set(titles) <= set(ids), f"{pid}.txt: a title for a work not listed"
    return rows, titles


if __name__ == "__main__":
    args = sys.argv[1:]
    if args[:1] == ["--list"]:
        list_years(args[1], int(args[2]), int(args[3]))
        sys.exit(0)
    if args[:1] == ["--cites"]:
        list_citing(args[1], int(args[2]))
        sys.exit(0)
    if args[:1] == ["--show"]:
        pid = args[1]
        for w in json.loads((DIR / f"{pid}.list.json").read_text())["works"]:
            d = detail(w["id"])
            print(f"{w['id']} {w['year']}{' *' if w['top10'] else ''} {w['title']}\n    {', '.join(a or '?' for a in d['authors'][:5])} | {d['venue']} | {d['type']} | {'; '.join(w.get('keywords') or [])}")
            txt = abstract(w["id"])
            print("    » " + (txt[:600] if txt else "[no abstract]"))
        sys.exit(0)
    # every paradigm with a verdict file: Operations Research's record stays compiled since it became a discipline
    starts = {str(p["id"]): p["start_year"] for p in data("paradigms.json")}
    canon = load("canon.json")
    out = {"method": ("Matched works taken out of a programme's counts by OpenAlex work id, each judged off-topic (a false match: "
                      "another sense, a wrong or misdated record, no visible match) or precursor (older than the programme's stated "
                      "start; develops ideas the programme later took up). series.py subtracts them from P_all and, where they are "
                      "in the top decile or cite the programme's canon, from P_top10 and C; early.py leaves them out of the early-tail "
                      "tallies; ancestors.py draws the few the programme cites as ancestors. Sources: exclusions/<id>.txt."),
           "programmes": {}}
    for f in sorted(DIR.glob("*.txt"), key=lambda p: int(p.stem)):
        pid = f.stem
        recs, cites = records(pid), set(canon.get(pid, {}).get("cites_ids") or [])
        works, by = [], {"P_all": {}, "P_top10": {}, "C": {}}
        rows, titles = source(pid)
        for wid, verdict, reason in rows:
            assert wid in recs, f"{pid}: {wid} is in no early-tail sample or list"
            r, d = recs[wid], detail(wid)
            if verdict == "precursor":
                assert r["year"] < starts[pid], f"{pid}: precursor {wid} dated {r['year']}, at or after the start {starts[pid]}"
            cc = sorted(cites & set(d["references"]))
            works.append({"id": wid, "year": r["year"], "title": titles.get(wid, r["title"]), "authors": d["authors"], "venue": d["venue"],
                          "top10": r["top10"], "matched": r.get("matched", True), "cites_canon": cc, "verdict": verdict, "reason": reason})
            y = str(r["year"])
            if r.get("matched", True):
                by["P_all"][y] = by["P_all"].get(y, 0) + 1
            else:
                assert cc, f"{pid}: {wid} is neither matched nor citing the canon"
            if r["top10"]:
                by["P_top10"][y] = by["P_top10"].get(y, 0) + 1
            if cc:
                by["C"][y] = by["C"].get(y, 0) + 1
        works.sort(key=lambda w: (w["year"], w["id"]))
        out["programmes"][pid] = {"start": starts[pid], "works": works, "by_year": by}
        n = {v: sum(w["verdict"] == v for w in works) for v in VERDICT.values()}
        print(pid, f"{len(works)} works: {n['off-topic']} off-topic, {n['precursor']} precursors;",
              f"top decile {sum(by['P_top10'].values())}, citing the canon {sum(by['C'].values())}")
    save("exclusions.json", out)
    print(net.state())
