"""The measured canon (biblio/canon.json) by publication year and where G puts each work: in its programme's own
years (counted in G), before its programme's start (an ancestor, drawn as a mark, never in G), or in a discipline's
canon (no index); and own-year works per active programme-year, with a Poisson test of 1958-65 against the rate of
1949-57 and 1966-75."""
import json, math, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
canon = json.loads((ROOT / "WORK/importance/biblio/canon.json").read_text())
allp = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text())}
prog = {k: p for k, p in allp.items() if p.get("kind", "programme") == "programme"}
active = lambda p, y: prog[p]["start_year"] <= y <= (prog[p]["end_year"] or 9999)
P = [(1945, 1948), (1949, 1957), (1958, 1965), (1966, 1975), (1976, 1985)]
print("period     own  ancestor  discipline  programme-years  own per programme-year")
rate = {}
for a, b in P:
    own = anc = disc = 0
    for pid, v in canon.items():
        if not isinstance(v, dict) or int(pid) not in allp: continue
        for w in v["works"]:
            y = w.get("year")
            if not y or not a <= y <= b: continue
            if int(pid) not in prog: disc += 1
            elif y >= prog[int(pid)]["start_year"]: own += 1
            else: anc += 1
    py = sum(1 for p in prog for y in range(a, b + 1) if active(p, y))
    rate[(a, b)] = (own, py)
    print(f"{a}-{b}  {own:4} {anc:9} {disc:11} {py:16}  {own / py:.3f}")
def p_le(k, lam):  # Poisson P(X <= k)
    return sum(math.exp(-lam) * lam ** i / math.factorial(i) for i in range(k + 1))
own, py = rate[(1958, 1965)]
for ref in ((1949, 1957), (1966, 1975)):
    r = rate[ref][0] / rate[ref][1]
    print(f"1958-65 against the rate of {ref[0]}-{ref[1]} ({r:.3f}): expected {r * py:.1f}, observed {own}, P(X <= {own}) = {p_le(own, r * py):.2g}")
