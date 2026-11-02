"""How much of Phase Transitions' band the S-curve makes: band areas on the committed index under the river's
S-curve, under wider S-curves, and with heights in proportion to I or its square root (top at 10 units, the
floor kept), plus the share of each band drawn after its record's end year.

    python3 -I WORK/phase-transitions-size/curve.py"""
import json, math, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import river  # noqa: E402

idx = json.loads((river.ROOT / "WORK/importance/composite/index.json").read_text())
recs = {str(p["id"]): p for p in json.loads((river.ROOT / "src/data/paradigms.json").read_text())}
maxI = {k: max(x for x in v["I"] if x is not None) for k, v in idx["programmes"].items()}
top = max(maxI.values())
base, _ = river.heights(idx)
mappings = {
    "S-curve, sWidth 0.45 (the river)": None,
    "S-curve, sWidth 0.9": 0.9,
    "square root of I": lambda v: 10 * math.sqrt(v / top),
    "linear in I": lambda v: 10 * v / top,
}
Y0, LAST = idx["years"][0], idx["last"]
for label, m in mappings.items():
    if m is None or isinstance(m, float):
        if isinstance(m, float):
            river.S_WIDTH = m
        h, _ = river.heights(idx)
        river.S_WIDTH = 0.45
    else:
        h = {k: {t: max(river.FLOOR, m(idx["programmes"][k]["I"][min(t, LAST) - Y0] or 0)) for t in yrs} for k, yrs in base.items()}
    area = {k: sum(v.values()) for k, v in h.items()}
    tot = sum(area.values())
    order = sorted(area, key=lambda k: -area[k])
    pt = h["22"]
    after = sum(v for t, v in pt.items() if t > recs["22"]["end_year"]) / area["22"]
    print(f"{label:34} PT area {area['22'] / tot:5.1%} (#{order.index('22') + 1}); top: "
          + ", ".join(f"{idx['programmes'][k]['name'][:18]} {area[k] / tot:.1%}" for k in order[:3])
          + f"; PT heights 1980 {pt[1980]:.1f}, 2000 {pt[2000]:.1f}, 2020 {pt[2020]:.1f}; drawn after its end {after:.0%}")
