"""Cybernetics' query restricted to Russian-language works, by year (openalex/response-cybernetics-ru.json, the second
anonymous request of 2026-11-02: openalex/url-cybernetics-ru.txt), against all of the query's matches by year
(biblio/series.json P_all, every language) and their remainder once the Russian ones are taken out."""
import json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
r = json.loads((HERE / "openalex/response-cybernetics-ru.json").read_text())
ru = {int(g["key"]): g["count"] for g in r["group_by"]}
s = json.loads((HERE.parents[1] / "WORK/importance/biblio/series.json").read_text()); y0 = s["years"][0]
allm = lambda y: s["programmes"]["1"]["P_all"][y - y0] if 0 <= y - y0 < len(s["programmes"]["1"]["P_all"]) else None
print("count", r["meta"]["count"], "groups", r["meta"]["groups_count"], "first years", sorted(ru)[:5])
print("year  Russian  all matches  Russian share")
for y in range(1950, 1991):
    a = allm(y)
    print(y, f"{ru.get(y, 0):5}", f"{a:8}", f"{ru.get(y, 0) / a:.3f}" if a else "")
for a, b in ((1950, 1957), (1958, 1967), (1968, 1979), (1980, 1991), (1992, 2024)):
    rr = sum(ru.get(y, 0) for y in range(a, b + 1)); aa = sum(allm(y) or 0 for y in range(a, b + 1))
    print(f"{a}-{b}: Russian {rr}, all {aa}, others {aa - rr}, share {rr / aa:.3f}")
