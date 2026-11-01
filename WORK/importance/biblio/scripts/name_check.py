"""Checks personal names written into today's verdict reasons against the works' OpenAlex author lists.

Usage: python3 -I scripts/name_check.py > early/name_check.txt
Takes every early-tail verdict of the current query versions and every top-decile verdict at index 25 or above
(the enlarged samples) or not carried; finds capitalised words used as authors in the reason (a word before
"'s", or in a leading "X and Y," / "X, Y and Z," list); fetches the author list (free singleton, cached) and prints
each reason whose named authors are not among them. Writes nothing.
"""
import json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, net, query_key, ROOT
import early

SKIP = {"Wiener", "Bertalanffy", "Parsons", "Luhmann", "Holland", "Buckley", "Weaver", "Thom", "Friston", "Prigogine", "Haken",
        "Maturana", "Varela", "Ostrom", "Hardin", "Latour", "Callon", "Bruner", "Lovelock", "Margulis", "Holling", "Odum",
        "Steward", "Rappaport", "Morin", "Deleuze", "Guattari", "Barad", "Abram", "Snowden", "Levin", "Thelen", "Pask",
        "Glasersfeld", "Foerster", "Ashby", "Rosen", "Dewey", "Piaget", "Turing", "Mandelbrot", "Moser", "Lorenz", "Ruelle",
        "Darwin", "Lucian", "Hawthorne", "Pope", "Menander", "Emerson", "Thoreau", "Beckett", "Doll", "Edelman", "Lyotard",
        "Derrida", "Habermas", "Teubner", "Dahrendorf", "Fleck", "Brier", "Arthur", "Urry", "Byrne", "Gell", "Kelso", "Beer",
        "Vickers", "Checkland", "Weinberg", "Emery", "Ulrich", "Mitroff", "Orgel", "Steinbruner", "Zeeman", "Lomnicki", "Sedziwy",
        "Reinheimer", "Mereschkowski", "Barricelli", "Kuenen", "Waals", "Dennett", "Feyerabend", "Mumford", "Frankenstein",
        "Sugarscape", "Avida", "Tierra", "Echo", "Swarm", "NetLogo", "Kindred", "Butler", "Shakespeare", "Haraway", "Bennett",
        "Gaia", "Hubble", "Lenia", "Bermuda", "Galicia", "Mexican", "Chilean", "Australian", "European", "British", "French",
        "German", "Japanese", "Korean", "Indonesian", "Russian", "Italian", "Swedish", "Spanish", "Portuguese", "Dutch",
        "Norwegian", "Turkish", "Chinese", "Kantian", "Lacanian", "Bayesian", "Hamiltonian", "Darwinian", "Parsonian", "Luhmannian",
        "Brusselator", "Ising", "Potts", "Lotka", "Volterra", "Hopf", "Turing", "Lyapunov", "Feigenbaum", "Gibbs", "Shil'nikov", "Duffing",
        "Samuelson", "Fermi", "Moran", "Nash", "Markov", "Monte", "Carlo", "Kondratiev", "Toda", "Rouse", "Wolff", "Fick",
        "Zen", "Christian", "Catholic", "Hegel", "Foucault", "Nietzsche", "Kant", "Heidegger", "Husserl", "Peirce", "Freud",
        "Lewin", "Mead", "Durkheim", "Weber", "Marx", "Smith", "Hobbes", "Locke", "Tocqueville"}


def named(reason):
    names = set(re.findall(r"\b([A-Z][a-zé'\-]+)'s\b", reason))
    m = re.match(r"^((?:[A-Z][a-zé\-]+(?:, | and ))+[A-Z][a-zé\-]+)[ ,]", reason)
    if m:
        names |= set(re.findall(r"[A-Z][a-zé\-]+", m.group(1)))
    m = re.match(r"^([A-Z][a-zé\-]+)[,:] ", reason)
    if m:
        names.add(m.group(1))
    return {n for n in names if n not in SKIP and len(n) > 2}


queries = load("queries.json")
items = []
for pid, e in queries.items():
    try:
        doc, j = early.judged(pid, e)
    except FileNotFoundError:
        continue
    for d, x in j.items():
        for w in x["works"]:
            items.append((pid, "early", w["id"], w["reason"]))
    jp = ROOT / "top" / "judgements" / f"{pid}.v{e['version']}.txt"
    samples = json.loads((ROOT / "top" / "samples" / f"{pid}.json").read_text())[query_key(e)]
    for l in jp.read_text().splitlines():
        if not l.strip() or l.startswith("#"):
            continue
        era, i, v, reason = l.split(" ", 3)
        if int(i) >= 25 or ("carried from" not in reason and v in "caou" and samples[era].get("enlarged")):
            items.append((pid, "top", samples[era]["works"][int(i)]["id"], reason))
bad = 0
for pid, kind, wid, reason in items:
    ns = named(reason)
    if not ns:
        continue
    w = net.openalex("/works/" + wid, {"select": "id,authorships"}, label="authors")
    auth = " ".join((a.get("author") or {}).get("display_name") or "" for a in (w.get("authorships") or []))
    miss = [n for n in ns if n.lower() not in auth.lower()]
    if miss:
        bad += 1
        print(f"{pid} {kind} {wid} missing {miss} | authors: {auth[:120]} | {reason[:110]}", flush=True)
print("checked", len(items), "flagged", bad)
