"""What the articles without a reference list are: 100 sampled with and 100 without references per subfield and
year, with their pages, abstract, venue and citations (samples/<subfield>-<year>-<refs|norefs>.json)."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "biblio/scripts"))
import net

OUT = pathlib.Path(__file__).resolve().parent / "samples"
SELECT = "id,title,cited_by_count,referenced_works_count,biblio,primary_location,language,abstract_inverted_index,type_crossref"


def sample(sub, year, refs, n=100):
    filt = f"publication_year:{year},type:article,primary_topic.subfield.id:{sub}," + ("referenced_works_count:>0" if refs else "referenced_works_count:0")
    body = net.openalex("/works", {"filter": filt, "sample": n, "seed": 20261022, "per_page": n, "select": SELECT},
                        label=f"bar check sample {sub} {year} {'refs' if refs else 'norefs'}")
    out = []
    for w in body["results"]:
        b = w.get("biblio") or {}
        try:
            pages = int(b["last_page"]) - int(b["first_page"]) + 1
        except (TypeError, ValueError, KeyError):
            pages = None
        src = ((w.get("primary_location") or {}).get("source") or {})
        out.append({"id": w["id"].rsplit("/", 1)[-1], "title": w.get("title"), "cites": w["cited_by_count"],
                    "refs": w["referenced_works_count"], "pages": pages, "abstract": bool(w.get("abstract_inverted_index")),
                    "venue": src.get("display_name"), "publisher": src.get("host_organization_name"),
                    "lang": w.get("language"), "crossref_type": w.get("type_crossref")})
    return out


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    year = int(sys.argv[1]) if len(sys.argv) > 1 else 2010
    for sub in ("3312", "1408", "1407", "1803", "1702", "1703"):
        for refs in (False, True):
            f = OUT / f"{sub}-{year}-{'refs' if refs else 'norefs'}.json"
            f.write_text(json.dumps(sample(sub, year, refs), ensure_ascii=False, indent=0))
    print("credits", net.state())
