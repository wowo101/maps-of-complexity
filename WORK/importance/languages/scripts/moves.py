"""Throwaway: the end, start and peak rules before (work/index-before.json) and after (composite/index.json), per
programme: every rule year that moves, every note, and the measurement behind it."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "WORK/importance/composite"))
import ends, dates  # noqa: E402
W = ROOT / "WORK/importance/languages/work"
a = json.loads((W / "index-before.json").read_text())["programmes"]
b = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())["programmes"]
recs = [p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"]
f = lambda y: "ongoing" if y is None else str(y)
fr = lambda r: "–" if not r else f"{r[0]}–{r[1]}"
print("## ends: rule before → after (record), verdict (status) confidence, D, range, works a year at the height")
for p in recs:
    k = str(p["id"])
    ea, eb = a[k]["derived"]["lifecycle"]["end"], b[k]["derived"]["lifecycle"]["end"]
    ra, rb = ends.choose(ea, p["end_year"]), ends.choose(eb, p["end_year"])
    note = "end_note" in p
    if ra != rb or note or rb != p["end_year"] or (ea["verdict"], ea["status"]) != (eb["verdict"], eb["status"]):
        print(f"{p['name']} | record {f(p['end_year'])}{' (end_note)' if note else ''} | rule {f(ra)} → {f(rb)} | "
              f"{ea['verdict']} ({ea['status']}) {ea['confidence']} → {eb['verdict']} ({eb['status']}) {eb['confidence']} | "
              f"D {ea['D']} → {eb['D']} | range {fr(ea['range'])} → {fr(eb['range'])} | height {ea['works_at_height']} → {eb['works_at_height']}"
              f" ({eb['height'][0]}–{eb['height'][1]})")
print("## dates: rule before → after, measured, range")
for p in recs:
    k = str(p["id"])
    ma, mb = a[k]["derived"]["lifecycle"]["dating"], b[k]["derived"]["lifecycle"]["dating"]
    sa, sb = dates.choose_start(ma, p["start_year"]), dates.choose_start(mb, p["start_year"])
    pa, pb = dates.choose_peak(ma, (p["peak_start"], p["peak_end"])), dates.choose_peak(mb, (p["peak_start"], p["peak_end"]))
    notes = [n for n in ("start_note", "peak_note") if n in p]
    if sa != sb or pa != pb or notes or sb != p["start_year"] or pb != [p["peak_start"], p["peak_end"]] or \
            (ma["emergence"]["measured"], ma["peak_start"]["measured"], ma["peak_end"]["measured"]) != \
            (mb["emergence"]["measured"], mb["peak_start"]["measured"], mb["peak_end"]["measured"]):
        print(f"{p['name']} | record start {p['start_year']} peak {p['peak_start']}–{p['peak_end']} {notes or ''} | "
              f"start rule {sa} → {sb}, peak rule {pa[0]}–{pa[1]} → {pb[0]}–{pb[1]} | measured emergence "
              f"{ma['emergence']['measured']} → {mb['emergence']['measured']} (range {fr(mb['emergence']['range'])}), peak "
              f"{ma['peak_start']['measured']}–{ma['peak_end']['measured']} → {mb['peak_start']['measured']}–{mb['peak_end']['measured']} "
              f"(ranges {fr(mb['peak_start']['range'])}, {fr(mb['peak_end']['range'])})")
