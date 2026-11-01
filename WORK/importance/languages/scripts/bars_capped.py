"""Throwaway: top_bar.py's `bars` and `langbars` fetches under a lower credit cap for this round, counting first what
the cache lacks. python3 -I bars_capped.py <cap> [--count]"""
import pathlib, sys
B = pathlib.Path(__file__).resolve().parents[2] / "biblio"
sys.path.insert(0, str(B / "scripts"))
import net, top_bar as tb  # noqa: E402

cap = int(sys.argv[1])
count_only = "--count" in sys.argv
tb.CREDIT_CAP = cap
smap = tb.subfield_map()
works = tb.fetch_works(tb.judged_ids())
read = tb.readings(sorted(works))
need = tb.lang_needs(works, read, smap)
miss = [k for k in need if net.cached("openalex", net.build_url(net.OA + "/works", {
    "filter": f"publication_year:{k[3]},{tb.CLASSES['ref']},primary_topic.{k[1]}.id:{k[2]},language:{k[0]}",
    "group_by": "cited_by_count", "per_page": 200, "cursor": "*"})) is None]
print("language distributions needed", len(need), "uncached", len(miss), net.state())
if count_only:
    sys.exit(0)
spent = net.state()["credits"]
for k in miss:
    if net.state()["credits"] - spent >= cap:
        sys.exit(f"cap {cap} reached")
    tb.lang_dist(*k)
print("language distributions fetched", net.state())
for cls, years in tb.YEARS.items():
    rel = tb.relevant(works, cls, smap)
    for y in years:
        d = tb.measure(cls, y, *rel[y], smap, spent)
print("bars", net.state())
