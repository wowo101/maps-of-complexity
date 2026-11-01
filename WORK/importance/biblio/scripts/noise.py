"""noise.json: core / application / off-topic shares among each programme's top-decile works, per era,
from top/samples/ and top/judgements/, and the factors the composite applies.

Usage: python3 -I scripts/noise.py            compile noise.json from every complete judgement file
       python3 -I scripts/noise.py --check 6  validate one programme's judgement file and print its shares

Judgement files: top/judgements/<id>.v<version>.txt, one line per sampled work,
'<era> <index> <c|a|o|u> <reason>' (c core, a application, o off-topic, u undecidable); '#' starts a comment.
t_core = c / (c + a + o) applies to T in place of the era's precision; u is left out of the denominator. Works
excluded by id (exclusions.json) keep their verdicts, flagged `excluded`, and are left out of the counts and shares.
"""
import json, math, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import excluded, load, save, query_key, ROOT
from canon_top import counted

ERAS = {"to1979": (1925, 1979), "1980-1999": (1980, 1999), "2000-2011": (2000, 2011), "2012-2024": (2012, 2024)}
BRIEF = {"to1979": ["to1979"], "1980-1999": ["1980-1999"], "2000-2024": ["2000-2011", "2012-2024"]}
PREC_ERA = {"to1979": "to1979", "1980-1999": "1980-1999", "2000-2011": "2000-2026", "2012-2024": "2000-2026"}
Y0, Y1 = 1925, 2026
LABEL = {"c": "core", "a": "application", "o": "offtopic", "u": "unclear"}


def wilson(k, n, z=1.96):
    if n == 0:
        return None
    p = k / n
    d = 1 + z * z / n
    c = (p + z * z / (2 * n)) / d
    h = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
    return [round(max(0, c - h), 3), round(min(1, c + h), 3)]


def judged(pid, e):
    """The programme's samples and verdicts for its current query, or raise with what is missing."""
    doc = json.loads((ROOT / "top" / "samples" / f"{pid}.json").read_text())[query_key(e)]
    jp = ROOT / "top" / "judgements" / f"{pid}.v{e['version']}.txt"
    if not jp.exists():
        raise FileNotFoundError(jp.name)
    lines = [l.rstrip("\n").split(" ", 3) for l in jp.read_text().splitlines() if l.strip() and not l.startswith("#")]
    # works excluded by id (exclusions.json) are out of the counts and the shares; their verdicts stay, flagged
    ex = [w for w in excluded(pid) if w["top10"]]
    exid = {w["id"] for w in ex}
    # canon works among the flagged matches count in the canon only (canon_top.json): flagged `canon`, kept in the
    # tallies here and in the pass share P reads, left out of the core shares T reads (top_bar.py)
    canon = counted(pid)
    out = {}
    for era, s in doc.items():
        js = {int(l[1]): l for l in lines if l[0] == era}
        assert sorted(js) == list(range(s["n"])), f"{pid} {era}: judged {sorted(js)} of {s['n']} works"
        ws = []
        for i, w in enumerate(s["works"]):
            l = js[i]
            assert l[2] in LABEL, f"{pid} {era} {i}: verdict {l[2]!r}"
            assert len(l) > 3 and l[3].strip(), f"{pid} {era} {i}: no reason"
            ws.append({"id": w["id"], "year": w["year"], "title": w["title"], "verdict": LABEL[l[2]], "reason": l[3].strip(),
                       **({"excluded": True} if w["id"] in exid else {}), **({"canon": True} if w["id"] in canon else {})})
        a, b = ERAS[era]
        out[era] = {"count": s["count"] - sum(a <= w["year"] <= b for w in ex), "mode": s["mode"], "works": ws}
    extra = {l[0] for l in lines} - set(doc)
    assert not extra, f"{pid}: unknown eras {extra}"
    return out


def shares(count, works, mode):
    works = [w for w in works if not w.get("excluded")]
    k = {v: sum(w["verdict"] == v for w in works) for v in LABEL.values()}
    n = k["core"] + k["application"] + k["offtopic"]
    r = {"count": count, "mode": mode, "sampled": len(works), **k}
    r["t_core"] = round(k["core"] / n, 3) if n else None
    r["t_core_ci95"] = wilson(k["core"], n) if mode == "sample" else None
    r["share"] = {v: round(k[v] / n, 3) if n else None for v in ("core", "application", "offtopic")}
    r["ids"] = {v: [w["id"] for w in works if w["verdict"] == v] for v in LABEL.values()}
    return r


def combine(parts):
    """The brief's 2000-2024 era from its two sub-eras, each weighted by its count of top-decile works."""
    tot = sum(p["count"] for p in parts)
    r = {"count": tot, "sampled": sum(p["sampled"] for p in parts), "parts": [p["era"] for p in parts]}
    for v in LABEL.values():
        r[v] = sum(p[v] for p in parts)
    live = [p for p in parts if p["t_core"] is not None and p["count"]]
    w = sum(p["count"] for p in live)
    r["share"] = {v: round(sum(p["count"] * p["share"][v] for p in live) / w, 3) if w else None for v in ("core", "application", "offtopic")}
    r["t_core"] = r["share"]["core"]
    return r


if __name__ == "__main__":
    queries = load("queries.json")
    prec = load("precision.json")
    if "--check" in sys.argv:
        pid = sys.argv[sys.argv.index("--check") + 1]
        j = judged(pid, queries[pid])
        for era, x in j.items():
            s = shares(x["count"], x["works"], x["mode"])
            print(pid, era, f"count {s['count']} sampled {s['sampled']}: c {s['core']} a {s['application']} o {s['offtopic']} u {s['unclear']}  t_core {s['t_core']}")
        sys.exit(0)
    out = {"method": ("Top-decile works (citation_normalized_percentile.is_in_top_10_percent) of each programme's current query, "
                      "per era: a seeded sample of 25 (seed 20261012) where the era has 15 or more, all of them otherwise. "
                      "Each judged core (develops the programme's own theory, methods, concepts or self-understanding, critiques, "
                      "reviews and histories included), application (uses them to study something else), off-topic (false match: "
                      "another sense, a passing mention, a scraped list, a wrong record) or unclear (left out of the shares). "
                      "t_core = core / (core + application + off-topic) multiplies T in place of the era's precision; "
                      "U keeps the era's precision (u_ontopic). 2000-2024 is judged in two sub-eras and combined weighted by count. "
                      "t_core_yearly is the per-era value as a step function 1925-2026 (2025-26 take 2012-2024's)."),
           "u_note": ("u_ontopic is the final query's precision per era (precision.json, eras to1979 / 1980-1999 / 2000-2026), "
                      "unchanged: every irrelevant verdict re-read on 2026-10-12 is off-topic in this file's sense (homonym, passing "
                      "mention, scraped list, wrong record), and applications were already counted relevant. offtopic_full = 1 - precision "
                      "and offtopic_top (the top-decile share) are given side by side; where top exceeds full, citation-rich noise "
                      "(another field's technique, a famous paper with an invisible match) is concentrated in the top decile."),
           "eras": list(ERAS), "years": [Y0, Y1], "programmes": {}, "missing": []}
    for pid, e in queries.items():
        try:
            j = judged(pid, e)
        except FileNotFoundError as ex:
            out["missing"].append(pid)
            print(pid, "no judgements:", ex)
            continue
        eras = {era: shares(j[era]["count"], j[era]["works"], j[era]["mode"]) for era in ERAS if era in j}
        brief = {}
        for b, parts in BRIEF.items():
            if len(parts) == 1:
                brief[b] = {k: v for k, v in eras[parts[0]].items() if k != "ids"}
            else:
                brief[b] = combine([{**eras[p], "era": p} for p in parts])
        final = (prec.get(pid) or {}).get("final") or {}
        yearly = []
        for y in range(Y0, Y1 + 1):
            era = next((k for k, (a, b) in ERAS.items() if a <= min(y, 2024) <= b), None)
            yearly.append(eras[era]["t_core"] if era else None)
        out["programmes"][pid] = {
            "name": e["name"], "query_version": e["version"], "query": query_key(e),
            "eras": eras, "eras_brief": brief,
            "t_core": {era: x["t_core"] for era, x in eras.items()},
            "t_core_yearly": yearly,
            "u_ontopic": {era: final.get(PREC_ERA[era]) for era in ERAS},
            "offtopic_full": {b: (round(1 - final[pe], 3) if final.get(pe) is not None else None)
                              for b, pe in (("to1979", "to1979"), ("1980-1999", "1980-1999"), ("2000-2024", "2000-2026"))},
            "offtopic_top": {b: x["share"]["offtopic"] for b, x in brief.items()},
            "works": {era: x["works"] for era, x in j.items()},
        }
    save("noise.json", out)
    for pid, r in out["programmes"].items():
        print(pid.rjust(2), r["name"][:32].ljust(32), {k: v["t_core"] for k, v in r["eras_brief"].items()}, r["t_core"])
