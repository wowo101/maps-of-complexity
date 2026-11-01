"""Throwaway: print top_bar.json's language section and the pass weights it moved."""
import json, pathlib, statistics
B = pathlib.Path(__file__).resolve().parents[2] / "biblio"
W = pathlib.Path(__file__).resolve().parents[1] / "work"
t = json.loads((B / "top_bar.json").read_text())
L = t["language"]
print(json.dumps({k: L[k] for k in ("readings", "sources", "validation")}, indent=1))
print("ratios", len(L["ratios"]), json.dumps(L["ratios"]))
old = json.loads((W / "top_bar-before.json").read_text())["works"]
moved = [(i, w) for i, w in t["works"].items() if "lang" in w]
by = {}
for i, w in moved:
    o = old[i]["pass"] if i in old else None
    by.setdefault(w["lang"], []).append((o, w["pass"], w["bar_all_languages"], w["bar"], w["source"]))
for l, xs in sorted(by.items(), key=lambda kv: -len(kv[1])):
    print(l, len(xs), "pass before", round(sum(x[0] or 0 for x in xs) / len(xs), 3), "after", round(sum(x[1] or 0 for x in xs) / len(xs), 3),
          "median bar ratio", round(statistics.median(x[3] / x[2] for x in xs if x[2]), 3))
