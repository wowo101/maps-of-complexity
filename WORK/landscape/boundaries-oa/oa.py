"""Shared inputs for the OpenAlex boundary check: the programmes, their categories and canons, and net."""
import importlib.util
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[2]
BIB = REPO / "WORK/importance/biblio"
sys.path.insert(0, str(BIB / "scripts"))
import net  # noqa: E402
import common  # noqa: E402

SAMPLES = HERE / "cache"  # citer samples with reference lists: large, kept out of git
CATEGORIES = ["Mind & Cognition", "Cybernetics & Systems", "Social & Organisational Complexity", "Complex Systems",
              "Dynamics & Self-Organisation", "Ecology & Earth Systems", "Symbiosis & Relational Ontologies"]
SHORT = {"Mind & Cognition": "Mind", "Cybernetics & Systems": "CybSys", "Social & Organisational Complexity": "Soc",
         "Complex Systems": "CS", "Dynamics & Self-Organisation": "Dyn", "Ecology & Earth Systems": "Eco",
         "Symbiosis & Relational Ontologies": "Sym"}

PARADIGMS = json.loads((REPO / "src/data/paradigms.json").read_text())
NAME = {p["id"]: p["name"] for p in PARADIGMS}
CAT = {p["id"]: p["category"] for p in PARADIGMS}
KIND = {p["id"]: p["kind"] for p in PARADIGMS}
PROG = [p["id"] for p in PARADIGMS if p["kind"] == "programme"]


def canons():
    """{programme: {primary OpenAlex id: [the id and its aliases]}} for every resolved canon work."""
    can = json.loads((BIB / "canon.json").read_text())
    out = {}
    for pid in PROG:
        s = {}
        for w in can[str(pid)]["works"]:
            oa = (w.get("openalex") or {}).get("id")
            if oa:
                s[oa] = sorted({oa, *w.get("aliases", [])})
        out[pid] = s
    return out


def ids(canon, prims):
    return sorted({x for p in prims for x in canon[p]})


def cites(idlist):
    assert 0 < len(idlist) <= 100, len(idlist)
    return "cites:" + "|".join(idlist)


def families():
    """WORK/landscape/categories/families.py, for its Louvain, consensus and ARI."""
    spec = importlib.util.spec_from_file_location("families", REPO / "WORK/landscape/categories/families.py")
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def save(name, obj):
    (HERE / name).write_text(json.dumps(obj, indent=1, ensure_ascii=False) + "\n")


def load(name):
    return json.loads((HERE / name).read_text())
