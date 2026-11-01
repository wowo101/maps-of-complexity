"""denominator.json: OpenAlex total works per publication year (one group_by request)."""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import net, save
import time
body = net.openalex("/works", {"group_by": "publication_year"}, label="denominator")
counts = {int(g["key"]): g["count"] for g in body["group_by"] if g["key"].isdigit()}
save("denominator.json", {"source": "OpenAlex /works?group_by=publication_year", "fetched": time.strftime("%Y-%m-%d"),
                          "works_per_year": {str(y): counts.get(y, 0) for y in range(1920, 2027)}})
print({y: counts.get(y) for y in (1925, 1950, 1980, 2000, 2020, 2025, 2026)}, net.state())
