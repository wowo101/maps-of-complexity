"""The proposed canon works of 1958-65 (README, section 6), added in memory to biblio/canon.json and run through the
composite, ends.py and dates.py (inputs.run with the files overridden; nothing is written). Two readings bound the
effect, since whether each work is one of its programme's flagged top-decile matches is not known without
canon_top.py (OpenAlex credits):
  canon only     the work counts in the canon years, the flagged counts unchanged (the upper bound on G);
  counted once   the work is also taken out of its year's flagged count where that count allows, and out of the judged
                 samples where it is one of them (Pask 1961 is: noise.json, Cybernetics, to1979), as canon_top.py would.
Prints the 1960s mean genRel and, per programme, the measured emergence, peak and end and the years the rules give."""
import copy, json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import inputs
from shares import rebuild

B = inputs.ROOT / "WORK/importance/biblio"
# (programme, year, title, authors, judged-sample id or None); the sources are in the README
CANDIDATES = [
    (22, 1965, "Equation of State in the Neighborhood of the Critical Point", ["Benjamin Widom"], None),
    (1, 1961, "An Approach to Cybernetics", ["Gordon Pask"], "W1511928427"),
    (14, 1958, "The Concept of Culture and the Social System", ["A. L. Kroeber", "Talcott Parsons"], None),
    (14, 1963, "On the Concept of Political Power", ["Talcott Parsons"], None),
    (14, 1963, "On the Concept of Influence", ["Talcott Parsons"], None),
    (38, 1963, "On Certain Unifying Principles in Ecology", ["Ramon Margalef"], None),
]
canon = json.loads((B / "canon.json").read_text())
ctop = json.loads((B / "canon_top.json").read_text())
series = json.loads((B / "series.json").read_text()); sy0 = series["years"][0]
noise0 = json.loads((B / "noise.json").read_text())
PASSES = {i: w["pass"] for i, w in json.loads((B / "top_bar.json").read_text())["works"].items()}  # as top_bar.py's apply() reads them

def overrides(which, once):
    c = copy.deepcopy(canon); t = copy.deepcopy(ctop); n = copy.deepcopy(noise0); taken = []
    for pid, y, title, authors, wid in which:
        c[str(pid)]["works"].append({"title": title, "authors": authors, "year": y, "type": "article", "proposed": True})
        if once:
            by = t["programmes"].setdefault(str(pid), {}).setdefault("by_year", {})
            if series["programmes"][str(pid)]["P_top10"][y - sy0] - by.get(str(y), 0) >= 1:
                by[str(y)] = by.get(str(y), 0) + 1; taken.append((pid, y))
            for ws in n["programmes"][str(pid)]["works"].values():
                for w in ws:
                    if w["id"] == wid: w["canon"] = True
    o = {B / "canon.json": json.dumps(c), B / "canon_top.json": json.dumps(t)}
    if once:
        n2, e2 = rebuild(PASSES, n)
        o[B / "noise.json"] = json.dumps(n2); o[B / "early.json"] = json.dumps(e2)
    return o, taken

base = inputs.run(); rb = inputs.rules(base)
a, b, c = inputs.mean_genrel(base)
print(f"{'reading':52} 1955   1960-65  1970   dip")
print(f"{'as measured':52} {a:.3f}  {b:.3f}    {c:.3f}  {b / ((a + c) / 2):.2f}")
runs = {}
sets = [("all six, canon only", CANDIDATES, False), ("all six, counted once", CANDIDATES, True)]
sets += [(f"{t[:40]} ({y}) alone, counted once", [x], True) for x in CANDIDATES for (_, y, t, _, _) in [x]]
for name, which, once in sets:
    o, taken = overrides(which, once)
    g = inputs.run(o); runs[name] = g
    a, b, c = inputs.mean_genrel(g)
    print(f"{name:52} {a:.3f}  {b:.3f}    {c:.3f}  {b / ((a + c) / 2):.2f}" + (f"   taken from the flagged count: {taken}" if taken else ""))
print("\nper programme, all six counted once against as measured (rule years; measured emergence, peak, end D):")
ra = inputs.rules(runs["all six, counted once"]); rc = inputs.rules(runs["all six, canon only"])
for pid in (22, 1, 14, 38):
    nm = base["paradigms"][pid]["name"]
    for lab, r in (("as measured", rb), ("counted once", ra), ("canon only", rc)):
        x = r[pid]
        print(f"  {nm[:30]:30} {lab:12} rules: start {x['start']} peak {x['peak']} end {x['end']} | emergence {x['emergence']} {x['emergence_range']}"
              f" peak {x['peak_measured']} ranges {x['peak_range']} D {x['D']} {x['verdict']} | record {x['record']}")
changed = [(base["paradigms"][p]["name"], k, rb[p][k], r[p][k], lab) for lab, r in (("counted once", ra), ("canon only", rc))
           for p in rb for k in ("start", "peak", "end") if rb[p][k] != r[p][k]]
print("\nrule years that change:", changed or "none")
