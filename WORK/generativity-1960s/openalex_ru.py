"""Russian-language works per year in OpenAlex (openalex/response.json, the one anonymous request of 2026-11-02:
openalex/url.txt) over all works per year (biblio/denominator.json, OpenAlex group_by publication_year, 2026-10-12)."""
import json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
r = json.loads((HERE / "openalex/response.json").read_text())
ru = {int(g["key"]): g["count"] for g in r["group_by"]}
den = {int(k): v for k, v in json.loads((HERE.parents[1] / "WORK/importance/biblio/denominator.json").read_text())["works_per_year"].items()}
print("count", r["meta"]["count"], "groups", r["meta"]["groups_count"])
print("year  Russian  all works  share")
for y in sorted(ru):
    print(y, f"{ru[y]:7}", f"{den[y]:10}", f"{ru[y] / den[y]:.4f}")
for a, b in ((1950, 1957), (1958, 1965), (1966, 1975), (1976, 1985)):
    s = sum(ru[y] for y in range(a, b + 1)); d = sum(den[y] for y in range(a, b + 1))
    print(f"{a}-{b}: {s} of {d} = {s / d:.4f}")
