"""Throwaway: canon_top.json per programme: canon records counted once, aliases, ancestors, excluded; and how many of
them are in the judged top-decile samples (noise.json, early.json)."""
import json, pathlib
B = pathlib.Path(__file__).resolve().parents[2] / "biblio"
ct = json.loads((B / "canon_top.json").read_text())["programmes"]
noise = json.loads((B / "noise.json").read_text())["programmes"]
early = json.loads((B / "early.json").read_text())["programmes"]
series = json.loads((B / "series.json").read_text())["programmes"]
tot = [0, 0, 0, 0]
for pid, p in ct.items():
    c = [w for w in p["works"] if w["counted"]]
    ids = {w["id"] for w in c}
    sampled = {w["id"] for ws in noise[pid]["works"].values() for w in ws if w["id"] in ids}
    sampled |= {w["id"] for ws in early.get(pid, {}).get("works", {}).values() for w in ws if w.get("top10") and w["id"] in ids}
    flagged = sum(series[pid]["P_top10"][y - 1925] for y in range(1925, 2025))
    print(pid.rjust(2), p["name"][:36].ljust(36), "counted", len(c), "aliases", sum(w["alias"] for w in c),
          "not counted", len(p["works"]) - len(c), "in samples", len(sampled), "of flagged", flagged,
          "years", ",".join(sorted(p["by_year"])))
    tot = [tot[0] + len(c), tot[1] + len(sampled), tot[2] + (len(p["works"]) - len(c)), tot[3] + 1 * bool(c)]
print("counted", tot[0], "in samples", tot[1], "listed but not counted", tot[2], "programmes", tot[3])
