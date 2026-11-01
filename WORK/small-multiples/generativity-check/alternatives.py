"""What the Absolute scale would show under alternatives: G without the canon years, and the
review page's same-unit series. Read-only; run from the repository root:
    python3 -I WORK/small-multiples/generativity-check/alternatives.py"""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[3]
idx = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
Y0, LAST = idx["years"][0], idx["last"]
S = idx["scale"]
N = LAST - Y0 + 1


def smooth(xs, half=4):
    out = []
    for i in range(len(xs)):
        num = den = 0.0
        for d in range(-half, half + 1):
            j = i + d
            if 0 <= j < len(xs):
                w = half + 1 - abs(d); num += w * xs[j]; den += w
        out.append(num / den)
    return out


print(f"scale ratio Gt/P = {S['Gt']:.1f}/{S['P']:.0f} = {S['Gt'] / S['P']:.4f}: the Gt part of G passes P's part of I"
      " where a programme's core top-decile works exceed 3.6 % of its quality-weighted output (all matched + 9 x top-decile)")
rows = []
for k, v in idx["programmes"].items():
    I = v["I"][:N]
    G = v["G"][:N]
    Gt_only = smooth(v["Gt"][:N])  # G with the top-decile term at full weight, no canon years
    mi, mg, mgt = max(I), max(G), max(Gt_only)
    U = [u for u in v["U"][:N] if u is not None]; T = [t for t in v["T"][:N] if t is not None]
    rows.append((v["name"], mi, mg, mgt, max(T) / max(U), v["top_share"] or 0))
print(f"\nmax G > max I: {sum(r[2] > r[1] for r in rows)} of 40; with G = Gt alone (weight 1, no canon years): {sum(r[3] > r[1] for r in rows)} of 40")
print("programmes still above with Gt alone: " + ", ".join(f"{r[0]} ({r[3] / r[1]:.2f})" for r in sorted(rows, key=lambda r: -r[3] / r[1]) if r[3] > r[1]))
print("named programmes, G/I now -> Gt-alone/I: " + "; ".join(f"{r[0]} {r[2] / r[1]:.2f} -> {r[3] / r[1]:.2f}" for r in rows
      if r[0] in ("Cynefin & Anthro-complexity", "Complexity Sociology", "Complexity & Organisation", "Bayesian Brain", "Dynamic Systems Approach to Development", "Chaos Theory", "Operations Research & Systems Analysis")))
ts = sorted(r[4] for r in rows)
print(f"\nmax T / max U across the 40 (review page's two maxima): min {ts[0]:.3f}, median {ts[len(ts) // 2]:.3f}, max {ts[-1]:.3f}")
sh = sorted(r[5] for r in rows)
print(f"top_share (sum T / sum U from 1960): min {sh[0]:.3f}, median {sh[len(sh) // 2]:.3f}, max {sh[-1]:.3f}")
