"""Shared definitions: programmes, queries, eras and OpenAlex filter strings."""
import json
import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import net  # noqa: E402

ROOT = net.ROOT
REPO = ROOT.parents[2]
ERAS = {"to1979": "<1980", "1980-1999": "1980-1999", "2000-2026": "2000-2026"}
SAMPLE_N = 25
SEED = 20261012
SAMPLE_SELECT = "id,title,publication_year,primary_topic,keywords"


def load(name):
    return json.loads((ROOT / name).read_text())


def save(name, obj):
    (ROOT / name).write_text(json.dumps(obj, indent=1, ensure_ascii=False) + "\n")


def data(name):
    return json.loads((REPO / "src/data" / name).read_text())


def programmes():
    return [p for p in data("paradigms.json") if p.get("kind", "programme") == "programme"]


def search_filter(query):
    assert "," not in query, "a comma would split the OpenAlex filter"
    return f"title_and_abstract.search:{query}"


def query_filter(entry):
    """The OpenAlex filter string for a queries.json entry (search plus its extra filter)."""
    f = search_filter(entry["query"])
    return f + "," + entry["filter"] if entry.get("filter") else f


def query_key(entry):
    """Identifies a query version: the search text plus any extra filter."""
    return entry["query"] + (" || " + entry["filter"] if entry.get("filter") else "")


def terms_regex(query):
    """A loose regex for a query's phrases and words, for showing where a work matched."""
    phrases = re.findall(r'"([^"]+)"', query)
    rest = re.sub(r'"[^"]+"', " ", query)
    words = [w for w in re.findall(r"[\w'-]+", rest) if w not in ("AND", "OR", "NOT")]
    pats = []
    for t in phrases + words:
        toks = re.findall(r"\w+", t)
        pats.append(r"\W+".join(re.escape(x[:max(4, len(x) - 3)]) + r"\w*" for x in toks))
    return re.compile("|".join(pats), re.I)


def excluded(pid):
    """The works taken out of a programme's counts by id (exclusions.json, scripts/exclusions.py), or none."""
    p = ROOT / "exclusions.json"
    return json.loads(p.read_text())["programmes"].get(str(pid), {}).get("works", []) if p.exists() else []


def abstract(wid):
    """A work's abstract as plain text, from the free work singleton (cached)."""
    w = net.openalex("/works/" + wid, {"select": "id,abstract_inverted_index"}, label="abstract")
    inv = w.get("abstract_inverted_index") or {}
    return " ".join(t for p, t in sorted((p, t) for t, ps in inv.items() for p in ps))
