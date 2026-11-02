"""The river's band heights from an index, as src/lib/river/heights.ts draws them (the S-curve on log10 of I
relative to the largest programme's maximum, centred on the median programme's, at least the floor from
emergence on), and each band's area: the sum of its heights over the years it is drawn, an approximation of
what the eye reads (no taper, nose or thread)."""
import json, math, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
S_WIDTH, FLOOR, Y_END = 0.45, 1.6, 2026  # RIVER.sWidth, RIVER.floor, the river's last year (src/lib/river/config.ts)
L = lambda u: 1 / (1 + math.exp(-u))


def s_curve(maxima):
    top_v = max(maxima.values())
    logs = sorted(math.log10(v / top_v) for v in maxima.values() if v > 0)
    z0 = logs[len(logs) // 2]
    top = L(-z0 / S_WIDTH)
    return lambda v: 0.0 if v <= 0 else 10 * L((math.log10(v / top_v) - z0) / S_WIDTH) / top


def heights(idx, paradigms=None):
    """{pid: {year: height}} from emergence (or the start) to the drawn end, and the S-curve used."""
    recs = paradigms or {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text())}
    Y0, LAST = idx["years"][0], idx["last"]
    maxI = {k: max(x for x in v["I"] if x is not None) for k, v in idx["programmes"].items()}
    maxG = {k: max(x for x in v["G"] if x is not None) for k, v in idx["programmes"].items()}
    s = s_curve(maxI)
    out = {}
    for k, v in idx["programmes"].items():
        p = recs[k]; lc = v["derived"]["lifecycle"]
        I = lambda t: v["I"][min(t, LAST) - Y0] or 0.0
        Gv = lambda t: v["G"][min(t, LAST) - Y0] or 0.0
        if p.get("end_year") is None:
            end = Y_END
        else:
            last = min(lc.get("decline") or p["end_year"], p["end_year"])
            for t in range(last, LAST + 1):
                if I(t) >= 0.15 * maxI[k] or Gv(t) >= 0.15 * maxG[k]:
                    last = t
            end = Y_END if last >= LAST else last
        em = lc.get("emergence") or p["start_year"]
        out[k] = {t: max(FLOOR, s(I(t))) for t in range(em, end + 1)}
    return out, s


def summary(idx, n=8):
    h, s = heights(idx)
    area = {k: sum(v.values()) for k, v in h.items()}
    tot = sum(area.values())
    names = {k: v["name"] for k, v in idx["programmes"].items()}
    rows = sorted(area, key=lambda k: -area[k])
    return [(k, names[k], area[k], area[k] / tot, max(h[k].values())) for k in rows[:n]], h


if __name__ == "__main__":
    idx = json.loads((ROOT / "src/data/importance.json").read_text())
    full = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
    rows, h = summary(full, 12)
    print("band area (unit-years, approx.), share of all bands, largest height")
    for k, name, a, sh, mx in rows:
        print(f"{k:>3} {name[:34]:34} {a:7.0f} {sh:6.1%} {mx:5.2f}")
    for k in ("22", "1", "8", "10"):
        print(k, " ".join(f"{t}:{h[k].get(t, 0):.1f}" for t in range(1950, 2026, 5)))
