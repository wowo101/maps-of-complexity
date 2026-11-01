"""Budgeted OpenAlex access for the influence-strength run, through the biblio pipeline's net.py.

Every request goes through net.openalex (shared cache, ledger, key handling). This wrapper refuses
an uncached paid request once the credits spent under labels starting with PREFIX would pass CAP.
The caller sets PREFIX and CAP (full.py: "strength full", 4900); the defaults allow nothing.
"""
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
STRENGTH = HERE.parent
BIBLIO = STRENGTH.parent / "biblio"
sys.path.insert(0, str(BIBLIO / "scripts"))
import net  # noqa: E402
from common import load, query_filter, search_filter  # noqa: E402,F401

CAP = 0
PREFIX = "strength"


def spent(prefix=None):
    prefix = prefix or PREFIX
    n = 0
    for line in net.LEDGER.read_text().splitlines():
        e = json.loads(line)
        if str(e.get("label", "")).startswith(prefix):
            n += int(e.get("credits") or 0)
    return n


def cost(path, params):
    if path.startswith("/works/") and "filter" not in params:
        return 0
    return 10 if "search" in str(params.get("filter", "")) or "search" in params else 1


def get(path, params, label):
    url = net.build_url(net.OA + path, params)
    hit = net.cached("openalex", url)
    if hit is not None:
        return hit["body"]
    c = cost(path, params)
    s = spent()
    if s + c > CAP:
        raise net.BudgetStop(f"cap: {s} spent, {c} more would pass {CAP}")
    body = net.openalex(path, params, label=PREFIX + " " + label)
    return body


def by_year(body):
    return {int(g["key"]): g["count"] for g in body["group_by"] if str(g["key"]).isdigit()}
