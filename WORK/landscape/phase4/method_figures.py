"""The method page's pre-start figures as tests/method.test.ts computes them (judged, excluded, kept, unjudged)."""
import json
import pathlib

R = pathlib.Path(__file__).resolve().parents[3]
B = R / "WORK/importance/biblio"
P = [p for p in json.loads((R / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"]
series = json.loads((B / "series.json").read_text())
Y0 = series["years"][0]
early = json.loads((B / "early.json").read_text())["programmes"]
excl = json.loads((B / "exclusions.json").read_text())["programmes"]
off = prec = kept = unj = 0
for p in P:
    pid, fr = str(p["id"]), p["start_year"]
    if fr <= Y0:
        continue
    before = lambda w: Y0 <= w["year"] < fr
    out = [w for w in (excl.get(pid) or {}).get("works", []) if w.get("matched") and before(w)]
    off += sum(w["verdict"] == "off-topic" for w in out)
    prec += sum(w["verdict"] == "precursor" for w in out)
    ids = {w["id"] for w in (excl.get(pid) or {}).get("works", [])}
    judged = {w["id"] for ws in ((early.get(pid) or {}).get("works") or {}).values() for w in ws if before(w)}
    lp = B / "exclusions" / f"{pid}.list.json"
    if lp.exists():
        for w in json.loads(lp.read_text())["works"]:
            if before(w) and w.get("matched") is not False:
                judged.add(w["id"])
    keep = len([w for w in judged if w not in ids])
    kept += keep
    pa = series["programmes"][pid]["P_all"]
    unj += sum((pa[y - Y0] or 0) for y in range(Y0, fr)) - keep
print("off-topic", off, "precursors", prec, "kept", kept, "unjudged", unj, "total", off + prec + kept)
