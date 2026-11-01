"""Review check: the proposal's factor replicated (composite.py on drift-review), with options: cut = last year of
coverage read (None = as composite, to 2026); plus its jumps at the era boundaries of the field mix."""
import json, pathlib, statistics
ROOT = pathlib.Path(__file__).resolve().parents[4]
W = ROOT / "WORK/importance"
fields = json.loads((W / "composite/fields.json").read_text()); cov = json.loads((W / "drift/coverage.json").read_text())["fields"]
par = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
era = lambda y: "to1979" if y <= 1979 else "1980-1999" if y <= 1999 else "2000-2026"
def mix(pid, y):
    m = fields["mix"][pid]; return m.get(era(y)) or next((x for x in (m.get(e) for e in ("2000-2026", "1980-1999", "to1979")) if x), {})
def a(pid, y, mixyear=None):
    w = n = 0.0
    for f, s in mix(pid, mixyear or y).items():
        c = cov[f]; w += s * c["with"].get(str(y), 0); n += s * (c["with"].get(str(y), 0) + c["without"].get(str(y), 0))
    return w / n if n else None
def factor(pid, cut=None, fixedmix=None):
    raw = {z: (a(pid, z, fixedmix) if (cut is None or z <= cut) else None) for z in range(1921, 2031)}
    sm = {}
    for z in range(1925, 2027):
        xs = [raw[x] for x in range(z - 2, z + 3) if raw.get(x) is not None]; sm[z] = sum(xs) / len(xs)
    ref = sum(sm[z] for z in range(2000, 2021)) / 21
    return {z: ref / sm[z] for z in sm}
if __name__ == "__main__":
    full = {p: factor(p) for p in par}; cut = {p: factor(p, 2024) for p in par}
    print("2024 factor, as proposed vs coverage read to 2024 only (ratio), largest:")
    d = sorted(((cut[p][2024] / full[p][2024], par[p]["name"][:34], round(full[p][2024], 3), round(cut[p][2024], 3)) for p in par), reverse=True)
    for r in d[:6] + d[-4:]: print("  ", r)
    print("median 2023/2024 ratio:", round(statistics.median(cut[p][2023] / full[p][2023] for p in par), 4), round(statistics.median(cut[p][2024] / full[p][2024] for p in par), 4))
    print("\nera boundaries: raw a(y) jump from y-1 to y with the mix switching, vs with the later mix both years")
    for b in (1980, 2000):
        js = []
        for p in par:
            r0, r1 = a(p, b - 1), a(p, b); same = a(p, b - 1, b)
            if r0 and r1 and same: js.append((r1 / r0 - 1, (r1 / same) - 1, par[p]["name"][:30]))
        js.sort(key=lambda t: abs(t[1]), reverse=True)
        print(f"  {b}: largest mix-switch steps (share of the jump due to the mix):", [(n, f"{m:+.1%}") for j, m, n in js[:6]])
    print("\nfactor's median over programmes alive (start <= y):")
    for y in (1960, 1975, 1990, 2000, 2005, 2010, 2015, 2020, 2022, 2024):
        alive = [p for p in par if par[p]["start_year"] <= y]
        print(f"  {y}: {statistics.median(full[p][y] for p in alive):.3f} (read to 2024 only: {statistics.median(cut[p][y] for p in alive):.3f})")


def own_factor(pid, nmin=20):
    """The factor from the programme's own title-matched works' abstract coverage (owncov.json) where 20 title matches lie
    within +-2 years, joined to the home-field factor before that; only the shape matters for the programme's own readings."""
    own = json.loads((pathlib.Path(__file__).resolve().parent / "owncov.json").read_text()).get(pid)
    hf = factor(pid)
    if own is None: return hf
    T = json.loads((W / "drift/drift.json").read_text())["title_vs_ta"][pid]["title"]
    c = {}
    for y in range(1925, 2027):
        yy = min(y, 2024)
        a = sum(own.get(str(z), 0) for z in range(yy - 2, yy + 3)); t = sum(T.get(str(z), 0) for z in range(yy - 2, yy + 3))
        if t >= nmin: c[y] = a / t
    first = min(c)
    k = (1 / c[first]) / hf[first]   # joins the home-field factor at the first own year
    f = {y: (1 / c[y] if y in c else hf[y] * k) for y in range(1925, 2027)}
    m = sum(1 / f[y] for y in range(2000, 2021)) / 21   # level as the branch's: 1/f averages 1 over 2000-2020
    return {y: f[y] * m for y in f}


def flat_factor(pid, after):
    """The home-field factor held at its value of `after` from then on (coverage of the programme's own corpus flat, as
    owncov.json shows for four programmes since about 2010), level as the branch's (1/f averages 1 over 2000-2020)."""
    hf = factor(pid)
    f = {y: hf[min(y, after)] for y in hf}
    m = sum(1 / f[y] for y in range(2000, 2021)) / 21
    return {y: f[y] * m for y in f}
