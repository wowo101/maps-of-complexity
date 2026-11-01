"""Draft dataset changes from the composite index and write an interactive review page.
Run from the repository root after composite.py: python3 -I WORK/importance/composite/review.py
Writes proposals.json and review.html in WORK/importance/composite/.

Semantics (Wolfgang, 2026-10-12): start, peak and end describe the generative phase; uptake after
it is drawn as a lighter extension. Proposals therefore come from the generative index G; the
significance proposal from the uptake index I, mapped onto the dataset's own spread of values."""
import json, re, pathlib, math, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from ends import choose  # noqa: E402  the end rule
ROOT = pathlib.Path(__file__).resolve().parents[3]
W = ROOT / "WORK/importance"
idx = json.loads((W / "composite/index.json").read_text())
Y0 = idx["years"][0]
P = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
peaks = json.loads((W / "biblio/peaks.json").read_text())
review_md = (ROOT / "docs/data-review.md").read_text()
inst, disc = [], []
for part in ("part-1", "part-2", "part-3", "part-4", "part-5"):
    d = json.loads((W / f"institutions/{part}.json").read_text())
    inst += d["institutions"]; disc += d["discrepancies"]
LAST = 2024
YEARS = list(range(Y0, LAST + 1))

def rationale(p):
    """Bullets of docs/data-review.md that open with the programme's name in bold."""
    out = []
    for m in re.finditer(r"^- \*\*(.+?)\*\*(.*?)(?=^- |^\n|^#|\Z)", review_md, re.S | re.M):
        head = m.group(1)
        if head.startswith(p["name"]) or f"id {p['id']}," in head:
            out.append(re.sub(r"\s+", " ", (head + m.group(2)).strip()))
    return out

def window(xs, frac):
    vals = [(y, v) for y, v in zip(YEARS, xs) if v is not None]
    vmax = max(v for _, v in vals) or 1e-9
    i = YEARS.index(max(vals, key=lambda t: t[1])[0]); a = b = i
    while a > 0 and xs[a - 1] is not None and xs[a - 1] >= frac * vmax: a -= 1
    while b + 1 < len(YEARS) and xs[b + 1] is not None and xs[b + 1] >= frac * vmax: b += 1
    return YEARS[a], YEARS[b], vmax

def r5(y):
    return int(5 * round(y / 5))

stated_sorted = sorted((p["peak_significance"] for p in P.values()), reverse=True)
imax = {pid: max(v for v in idx["programmes"][str(pid)]["I"][: LAST - Y0 + 1] if v is not None) for pid in P}
irank = {pid: r for r, pid in enumerate(sorted(P, key=lambda k: -imax[k]))}

proposals = []
cards = []
for pid, p in P.items():
    v = idx["programmes"][str(pid)]
    G = v["G"][: LAST - Y0 + 1]
    ga, gb, gmax = window(G, 0.7)
    emerge = next((y for i, y in enumerate(YEARS) if all(G[j] is not None and G[j] >= 0.1 * gmax for j in range(i, min(len(YEARS), i + 5)))), None)
    pk = peaks[str(pid)]
    ev = []
    ev.append(f"Uptake (publications in the home fields) peaks {pk['P']['year']} (80 % window {pk['P']['window'][0]}–{pk['P']['window'][1]}); canon citations peak {pk['C']['year']}"
              + (f", {pk['C_minus_top']['year']} without its most-cited work ({pk['C_top_work']['title'][:60]}, {round(100*pk['C_top_work']['share'])} %)" if pk.get("C_top_work") and pk["C_top_work"]["share"] > 0.25 else "") + ".")
    ev.append(f"Generative index (core top-decile works, judged in biblio/noise.json, and the canon's own years) at 70 % of its maximum in {ga}–{gb}; first held at 10 % from {emerge}.")
    ev.append(f"Core top-decile works as a share of all its work since 1960: {round(100 * (v['top_share'] or 0))} % (all top-decile works would be 10 % on a field average).")
    foundings = sorted({x["founded"] for x in inst if x.get("founded") and any(q["id"] == pid for q in x["programmes"])})
    if foundings:
        ev.append(f"Dedicated institutions founded: {', '.join(str(y) for y in foundings[:12])}{' …' if len(foundings) > 12 else ''}.")
    dnotes = [f"{x['field']}: {x['evidence']}" for x in disc if x.get("programme") == pid]
    rows = []
    def add(field, cur, new, why):
        rows.append({"id": f"{pid}:{field}", "pid": pid, "field": field, "current": cur, "proposed": new, "why": why})
    if emerge is not None and abs(emerge - p["start_year"]) > 5:
        add("start_year", p["start_year"], r5(emerge) if abs(r5(emerge) - emerge) <= 2 else emerge,
            "The generative index first holds a tenth of its maximum here. A founding text earlier than that may still justify the stated start; check the rationale.")
    if abs(ga - p["peak_start"]) > 5 or abs(gb - p["peak_end"]) > 5:
        add("peak", f"{p['peak_start']}–{p['peak_end']}", f"{ga}–{gb}", "The years in which the generative index stays at 70 % of its maximum or more.")
    end = v["derived"]["lifecycle"]["end"]
    want = choose(end, p["end_year"])
    if want != p["end_year"]:
        rng = f", range {end['range'][0]}–{end['range'][1]}" if end["range"] else ""
        add("end_year", p["end_year"] or "ongoing", want or "ongoing",
            f"The end rule (ends.py): verdict {end['verdict']}, status {end['status']} in {round(100 * end['confidence'])} % of resamples, "
            f"decline {end['D'] or '–'}{rng}; the core top-decile rate over the last five years at {round(100 * end['last_rel'])} % of its "
            f"ten-year height ({end['height'][0]}–{end['height'][1]}).")
    sig = stated_sorted[irank[pid]]
    if abs(sig - p["peak_significance"]) >= 0.8:
        add("peak_significance", p["peak_significance"], sig, f"Rank {irank[pid] + 1} of 40 by the uptake index's maximum, given the value the dataset gives its rank-{irank[pid] + 1} programme, so the scale's spread is kept.")
    proposals += rows
    cards.append({"pid": pid, "name": p["name"], "category": p["category"], "start": p["start_year"], "end": p["end_year"],
                  "peak": [p["peak_start"], p["peak_end"]], "gen": [ga, gb], "U": [None if x is None else round(x, 2) for x in v["U"][: LAST - Y0 + 1]],
                  "T": [None if x is None else round(x, 2) for x in v["T"][: LAST - Y0 + 1]], "canon": v["canon_years"],
                  "share": v["top_share"], "evidence": ev, "discrepancies": dnotes, "rationale": rationale(p), "rows": rows})
(W / "composite/proposals.json").write_text(json.dumps(proposals, indent=1))
cards.sort(key=lambda c: -len(c["rows"]))
html = (W / "composite/review_template.html").read_text().replace("__CARDS__", json.dumps(cards)).replace("__Y0__", str(Y0))
(W / "composite/review.html").write_text(html)
print(f"{len(proposals)} proposals across {sum(1 for c in cards if c['rows'])} programmes")
