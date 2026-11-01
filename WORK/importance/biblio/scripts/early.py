"""early.json: precursor / core / application / off-topic among each programme's early-tail works (matched
works published before the stated start year or in its first ten years), per calendar decade.

Usage: python3 -I scripts/early.py            compile early.json from every judgement file
       python3 -I scripts/early.py --check 9  validate one programme's judgement file and print its tallies

Judgement files: early/judgements/<id>.v<version>.txt, one line per sampled work,
'<decade> <index> <p|c|a|o|u> <reason>' (p precursor, c core, a application, o off-topic, u unclear); '#' starts
a comment. offtopic_share = o / (p + c + a + o); u is left out of the denominator. Works excluded by id
(exclusions.json) keep their verdicts, flagged `excluded`, and are left out of the counts and the tallies.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import excluded, load, save, query_key, ROOT
from noise import wilson
from canon_top import counted

LABEL = {"p": "precursor", "c": "core", "a": "application", "o": "offtopic", "u": "unclear"}
DIR = ROOT / "early"


def judged(pid, e):
    doc = json.loads((DIR / "samples" / f"{pid}.json").read_text())[query_key(e)]
    jp = DIR / "judgements" / f"{pid}.v{e['version']}.txt"
    if not jp.exists():
        raise FileNotFoundError(jp.name)
    lines = [l.rstrip("\n").split(" ", 3) for l in jp.read_text().splitlines() if l.strip() and not l.startswith("#")]
    # works excluded by id (exclusions.json) are out of the counts and the tallies; their verdicts stay, flagged
    ex = excluded(pid)
    exid = {w["id"] for w in ex}
    # a canon work among the flagged top-decile matches counts in the canon only (canon_top.json): flagged `canon`,
    # left out of the core share T reads (top_bar.py)
    canon = counted(pid)
    # a decade's count covers the matched works up to the window's end; a work only cited, or listed beyond it, is not in it
    inside = [w for w in ex if w.get("matched", True) and w["year"] <= doc["window_end"]]
    out = {}
    for d, s in doc["decades"].items():
        js = {}
        for l in lines:
            if l[0] == d:
                assert int(l[1]) not in js, f"{pid} {d} {l[1]}: judged twice"
                js[int(l[1])] = l
        assert sorted(js) == list(range(s["n"])), f"{pid} {d}: judged {sorted(js)} of {s['n']} works"
        ws = []
        for i, w in enumerate(s["works"]):
            l = js[i]
            assert l[2] in LABEL, f"{pid} {d} {i}: verdict {l[2]!r}"
            assert len(l) > 3 and l[3].strip(), f"{pid} {d} {i}: no reason"
            if l[2] == "p":
                assert w["year"] < doc["start"], f"{pid} {d} {i}: precursor dated {w['year']}, at or after the start {doc['start']}"
            ws.append({"id": w["id"], "year": w["year"], "title": w["title"], "top10": w.get("top10", False),
                       "verdict": LABEL[l[2]], "reason": l[3].strip(), **({"excluded": True} if w["id"] in exid else {}),
                       **({"canon": True} if w.get("top10") and w["id"] in canon else {})})
        out[d] = {"count": s["count"] - sum(w["year"] // 10 * 10 == int(d) for w in inside), "mode": s["mode"], "works": ws}
        assert out[d]["count"] >= len([w for w in ws if not w.get("excluded")]), f"{pid} {d}: fewer matched works than judged ones left"
    extra = {l[0] for l in lines} - set(doc["decades"])
    assert not extra, f"{pid}: unknown decades {extra}"
    return doc, out


def tally(works):
    works = [w for w in works if not w.get("excluded")]
    k = {v: sum(w["verdict"] == v for w in works) for v in LABEL.values()}
    n = sum(k[v] for v in ("precursor", "core", "application", "offtopic"))
    return k, n


def live(works):
    return [w for w in works if not w.get("excluded")]


def decade(x):
    k, n = tally(x["works"])
    r = {"matched": x["count"], "mode": x["mode"], "judged": len(live(x["works"])), **k}
    if len(live(x["works"])) < len(x["works"]):
        r["excluded"] = len(x["works"]) - len(live(x["works"]))
    r["offtopic_share"] = round(k["offtopic"] / n, 3) if n else None
    r["offtopic_ci95"] = wilson(k["offtopic"], n) if x["mode"] == "sample" and n else None
    tops = [w for w in live(x["works"]) if w["top10"]]
    if tops:
        tk, tn = tally(tops)
        r["top10"] = {"judged": len(tops), **tk, "offtopic_share": round(tk["offtopic"] / tn, 3) if tn else None}
    return r


def window(doc, j, lo, hi):
    """Pooled shares over works with lo <= year <= hi, each decade weighted by its matched count."""
    num = {v: 0.0 for v in LABEL.values()}
    tot = 0
    for d, x in j.items():
        ws = [w for w in live(x["works"]) if lo <= w["year"] <= hi]
        if not ws:
            continue
        k, n = tally(ws)
        if not n:
            continue
        weight = x["count"] * len(ws) / len(live(x["works"]))  # matched works of the decade inside the window
        tot += weight
        for v in ("precursor", "core", "application", "offtopic"):
            num[v] += weight * k[v] / n
    return {v: round(num[v] / tot, 3) for v in ("precursor", "core", "application", "offtopic")} if tot else None


if __name__ == "__main__":
    queries = load("queries.json")
    if "--check" in sys.argv:
        pid = sys.argv[sys.argv.index("--check") + 1]
        doc, j = judged(pid, queries[pid])
        for d, x in j.items():
            r = decade(x)
            print(pid, d, f"matched {r['matched']} judged {r['judged']}: p {r['precursor']} c {r['core']} a {r['application']} o {r['offtopic']} u {r['unclear']}  offtopic {r['offtopic_share']}")
        print("pre-start", window(doc, j, -9999, doc["start"] - 1), "first ten years", window(doc, j, doc["start"], doc["window_end"]))
        sys.exit(0)
    out = {"method": ("Every work matching a programme's current query published before its stated start_year or in its first ten "
                      "years (start to start+9): all of them where the window holds 60 or fewer, otherwise per calendar decade a "
                      "seeded sample of 40 (seed 20261012) or all where the decade holds 40 or fewer (early/samples/). Each judged "
                      "precursor (before the start: develops ideas the programme later took up, before it existed as a programme), "
                      "core (develops the programme's own theory, methods, concepts or self-understanding), application (uses them, "
                      "or before the start the precursor tradition's ideas, to answer another field's question), off-topic (false "
                      "match: another sense, a passing mention, a masthead or series blurb, an edited volume with one relevant "
                      "chapter, a wrong or misdated record) or unclear (left out of the shares). offtopic_share = off-topic / "
                      "(precursor + core + application + off-topic) per decade, over the decade's works inside the window; "
                      "'top10' repeats the tally for the judged works in OpenAlex's top decile. 'pre_start' and 'first_ten' pool "
                      "the decades' shares, each weighted by its matched works inside the span. A misdated record is off-topic "
                      "in its stated year even where the work itself belongs to the programme. Works excluded by id (exclusions.json) "
                      "are flagged `excluded` and left out of `matched`, `judged` and the tallies."),
           "programmes": {}, "missing": []}
    for pid, e in queries.items():
        try:
            doc, j = judged(pid, e)
        except FileNotFoundError as ex:
            out["missing"].append(pid)
            print(pid, "no judgements:", ex)
            continue
        base = json.loads((DIR / "baseline_versions.json").read_text()).get(pid, e["version"])
        out["programmes"][pid] = {
            "name": e["name"], "start": doc["start"], "window_end": doc["window_end"], "matched": doc["matched"],
            "query_version": e["version"], "query_version_before": base, "query_changed": e["version"] != base,
            "decades": {d: decade(x) for d, x in j.items()},
            "pre_start": window(doc, j, -9999, doc["start"] - 1),
            "first_ten": window(doc, j, doc["start"], doc["window_end"]),
            "precursors": [{"id": w["id"], "year": w["year"], "title": w["title"], "reason": w["reason"]}
                           for x in j.values() for w in x["works"] if w["verdict"] == "precursor"],
            "works": {d: x["works"] for d, x in j.items()},
        }
    save("early.json", out)
    for pid, r in out["programmes"].items():
        print(pid.rjust(2), r["name"][:30].ljust(30), "pre", r["pre_start"], "first10", r["first_ten"], "precursors", len(r["precursors"]))
