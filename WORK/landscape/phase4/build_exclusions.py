"""Writes exclusions/<id>.txt for the three new programmes: every matched work dated before the start, its verdict
carried from the early-tail judgement (o or p), the listed works the early sample lacks judged here, and the
records that cite the canon before its earliest work (unmatched; out of C only)."""
import json
import pathlib
import sys

B = pathlib.Path(__file__).resolve().parents[2] / "importance/biblio"
sys.path.insert(0, str(B / "scripts"))
from common import load, query_key  # noqa: E402

START = {"70": 2008, "71": 1977, "72": 2002}
NAME = {"70": "Network Approach to Psychopathology", "71": "Dynamical Disease & Physiological Complexity", "72": "Sustainability Transitions"}
EXTRA = {
    "70": {
        "W38180536": "o a 1987 astronomy record listing the canon among its references, a wrong record",
        "W34357541": "o a 1990 book review listing the canon among its references, a wrong record",
        "W26779099": "o a 1991 clinical record listing the canon among its references, a wrong record",
        "W35751156": "o a 1995 philosophy record listing the canon among its references, a wrong record",
        "W38710637": "o Goldbeter 1996 on cellular rhythms, the canon among its references by a wrong attribution",
        "W35879050": "o a 1997 linguistics record listing the canon among its references, a wrong record",
        "W26132431": "o a 1998 toxicology record listing the canon among its references, a wrong record",
        "W2937097453": "o a report dated 2000 citing the canon, misdated",
        "W4406416723": "o a record dated 2000 without title, citing the canon, a wrong record",
        "W26956426": "o a 2002 cardiology editorial listing the canon among its references, a wrong record",
        "W36841962": "o a 2002 business magazine record listing the canon among its references, a wrong record",
        "W33939062": "o a 2007 architecture-history record listing the canon among its references, a wrong record",
    },
    "71": {
        "W35470642": "o a 1958 essay on Rizal listing the canon among its references, a wrong record",
        "W1910696685": "o multifractal genome bioinformatics after 2001, misdated 1970",
        "W2156342738": "o QRS detection with evolutionary algorithms, a modern work misdated 1970",
    },
    "72": {
        "W148704683": "p Kemp, Truffer & Harms 2000, strategic niche management for sustainable mobility",
        "W1524726329": "o the adoption of an IT regime from the 1880s, the technological-regime sense of evolutionary economics",
        "W2134266809": "p Jönsson 2000, sustainable infrasystems as large technical systems changing, before the field took its name",
        "W2385517776": "o universities in technical innovation in China, a firm's innovation system",
        "W2581723389": "o a smart-grid report on socio-technical transitions, misdated 2000",
        "W364123760": "o social costs of transport, a conference volume without the transitions concepts",
        "W567945100": "p Elzen & Hoogma on electric vehicles and strategic niche management (in Cowan & Hultén eds 2000)",
        "W639351822": "o Cowan & Hultén's volume on electric vehicles, one chapter on niche management",
        "W2135145829": "p Hebinck 2001 on maize and socio-technical regimes",
        "W2352645102": "o enterprise technological innovation systems in China, another tradition",
        "W2381013101": "o innovation incentives in state-owned enterprises, another tradition",
        "W50932568": "o the regional innovation system of Minas Gerais, another tradition",
    },
}
for pid, start in START.items():
    e = load("queries.json")[pid]
    out, seen = [], set()
    s = json.loads((B / "early/samples" / f"{pid}.json").read_text())[query_key(e)]
    verdicts = {}
    for line in (B / "early/judgements" / f"{pid}.v{e['version']}.txt").read_text().splitlines():
        if line.strip() and not line.startswith("#"):
            d, i, v, r = line.split(" ", 3)
            verdicts[(d, int(i))] = (v, r)
    for d, dec in s["decades"].items():
        for i, w in enumerate(dec["works"]):
            if w["year"] is None or w["year"] >= start or w["year"] < 1925:
                continue
            v, r = verdicts[(d, i)]
            assert v in "op", (pid, d, i, v, w["title"])
            if w["id"] not in seen:
                out.append(f"{w['id']} {v} {r}")
                seen.add(w["id"])
    lp = B / "exclusions" / f"{pid}.list.json"
    listed = json.loads(lp.read_text())["works"] if lp.exists() else []
    for w in listed:
        if w["id"] in seen:
            continue
        if w["id"] in EXTRA[pid]:
            out.append(f"{w['id']} {EXTRA[pid][w['id']]}")
            seen.add(w["id"])
        elif w.get("year") is not None and 1925 <= w["year"] < start:
            sys.exit(f"{pid}: listed work {w['id']} {w['year']} {w.get('title')} has no verdict")
    head = [f"# {pid} {NAME[pid]}, query v{e['version']}, stated start {start}: every matched work dated 1925-{start - 1} judged",
            f"# (early/judgements/{pid}.v{e['version']}.txt carried; exclusions/{pid}.list.json lists the rest and the records citing the canon before its",
            "# earliest work, which are out of C only), 2026-10-21. o = off-topic, p = precursor."]
    (B / "exclusions" / f"{pid}.txt").write_text("\n".join(head + out) + "\n")
    print(pid, len(out), "verdicts", sum(l.split()[1] == "p" for l in out), "precursors")
