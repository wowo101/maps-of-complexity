"""Option O3 per programme: G read from the core top-decile works alone (the canon years out), its emergence and 70 %
window against today's and the record's, beside the end rule's height window and works a year at the height (the
same series the end is read from). Prints Markdown and a summary."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import canonlib as cl
o = json.loads((pathlib.Path(__file__).parent / "options.json").read_text())
cur, o3 = o["current"]["per"], o["O3 G from core top-decile only"]["per"]
idx = json.loads((cl.ROOT / "WORK/importance/composite/index.json").read_text())["programmes"]
shares = dict((p, g) for p, g, c in json.loads((pathlib.Path(__file__).parent / "shares.json").read_text()))
print("| programme | canon share of G | record start / peak | today: emergence / window | O3: emergence / window | end rule: height window, works a year |")
print("|---|---|---|---|---|---|")
far = thin_far = 0; inside_height = 0
for p in sorted(cl.PIDS, key=lambda p: -shares[p]):
    r = cl.PAR[int(p)]; e = idx[p]["derived"]["lifecycle"]["end"]
    c, x = cur[p], o3[p]
    moved = max(abs(x["peak"][0] - c["peak"][0]), abs(x["peak"][1] - c["peak"][1]))
    off = abs(x["peak"][0] - r["peak_start"]) > 5 or abs(x["peak"][1] - r["peak_end"]) > 5
    far += off; thin_far += off and e["works_at_height"] < 2.5
    hw = e["height"]; inside_height += hw[0] - 2 <= x["peak"][0] and x["peak"][1] <= hw[1] + 2
    print(f"| {r['name']} | {shares[p]:.2f} | {r['start_year']} / {r['peak_start']}–{r['peak_end']} | {c['emergence']} / {c['peak'][0]}–{c['peak'][1]} | "
          f"{x['emergence']} / {x['peak'][0]}–{x['peak'][1]}{' *' if off else ''} | {hw[0]}–{hw[1]}, {e['works_at_height']:.1f} |")
print(f"\nO3 peaks off the record by more than five years: {far}, of them thin (< 2.5 core top-decile works a year at the height): {thin_far}; "
      f"O3 windows inside the end rule's height window (two years' slack): {inside_height} of {len(cl.PIDS)}")
