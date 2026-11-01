"""A work's authors with their affiliations, venue and pages, by a free OpenAlex lookup: aff.py DOI"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "importance/biblio/scripts"))
import net  # noqa: E402

w = net.openalex("/works/doi:" + sys.argv[1], {"select": "display_name,publication_year,publication_date,authorships,primary_location,biblio"}, label="phase4 refs")
print(w["display_name"], w["publication_year"], w.get("publication_date"))
src = (w.get("primary_location") or {}).get("source") or {}
print(src.get("display_name"), w.get("biblio"))
for a in w["authorships"]:
    print(" ", a["author"]["display_name"], "|", "; ".join(i["display_name"] for i in a.get("institutions", [])), "|", a.get("raw_affiliation_strings"))
