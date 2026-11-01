"""Throwaway: the method page's figures tests/method.test.ts recomputes, from the files as they stand now and from an
earlier index (argument), in Python, to list what src/pages/method.astro would need."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[4]
B = ROOT / "WORK/importance/biblio"
read = lambda p: json.loads((ROOT / p).read_text())
progs = [p for p in read("src/data/paradigms.json") if p.get("kind", "programme") == "programme"]
start = {str(p["id"]): p["start_year"] for p in progs}
series = read("WORK/importance/biblio/series.json")
early = {k: v for k, v in read("WORK/importance/biblio/early.json")["programmes"].items() if k in start}
excl = read("WORK/importance/biblio/exclusions.json")["programmes"]
y0 = series["years"][0]
matched = lambda i, a, b: sum((series["programmes"][i]["P_all"][y - y0] or 0) for y in range(a, b))
off = pre = kept = unj = 0
for i, fr in start.items():
    if fr <= y0:
        continue
    before = lambda w: y0 <= w["year"] < fr
    out = [w for w in excl.get(i, {}).get("works", []) if w.get("matched") and before(w)]
    off += sum(w["verdict"] == "off-topic" for w in out)
    pre += sum(w["verdict"] == "precursor" for w in out)
    ids = {w["id"] for w in excl.get(i, {}).get("works", [])}
    judged = {w["id"] for ws in early.get(i, {}).get("works", {}).values() for w in ws if before(w)}
    lp = B / "exclusions" / f"{i}.list.json"
    if lp.exists():
        judged |= {w["id"] for w in json.loads(lp.read_text())["works"] if before(w) and w.get("matched") is not False}
    keep = len([w for w in judged if w not in ids])
    kept += keep
    unj += matched(i, y0, fr) - keep
print(f"early tail: unjudged {unj}, judged {off + pre + kept}: off-topic {off}, precursors {pre}, kept {kept}")


def canon_led(ix):
    n = ix["last"] - ix["years"][0] + 1
    c = 0
    for p in ix["programmes"].values():
        G = [g or 0 for g in p["G"][:n]]
        pk = G.index(max(G))
        xs = [0.3 * x for x in p["Gc"][:n]]
        num = den = 0
        for k in range(-4, 5):
            if 0 <= pk + k < len(xs):
                num += (5 - abs(k)) * xs[pk + k]; den += 5 - abs(k)
        c += (num / den) / G[pk] > 0.5
    return c


print("canon-led now", canon_led(read("WORK/importance/composite/index.json")), "of", len(progs))
if len(sys.argv) > 1:
    print("canon-led before", canon_led(json.loads(pathlib.Path(sys.argv[1]).read_text())))
last = read("WORK/importance/composite/index.json")["last"]
small = sorted(((matched(i, fr, last + 1), i) for i, fr in start.items()))[:3]
print("small programmes", [(next(p["name"] for p in progs if str(p["id"]) == i), n) for n, i in small])
