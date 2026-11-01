"""institutions/resolved.json: the institutions agents' journals, institutes and conference series mapped to OpenAlex.

Journals: one ISSN list request, plus hand-checked aliases for renamed titles. Institutes: an OpenAlex institution
where one exists with the right name and country (checked on the free institution record), else the centre's exact
name searched in raw affiliation strings. Conference series: a proceedings source where OpenAlex has one.
Societies and degree programmes are skipped (no output to count).
"""
import difflib, json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import net, ROOT, programmes

SRC = ROOT.parent / "institutions"
OUT = ROOT / "institutions"
OUT.mkdir(exist_ok=True)
I = [x for part in ("part-1", "part-2", "part-3", "part-4", "part-5") for x in json.loads((SRC / f"{part}.json").read_text())["institutions"]]
# every paradigm with a query, Operations Research included since it became a discipline (its records stay)
PIDS = {int(k) for k in json.loads((ROOT / "queries.json").read_text())}

# renamed journals: earlier or later titles OpenAlex holds as separate sources (found by autocomplete, checked by title)
JOURNAL_ALIASES = {
    "Journal of Cybernetics / Cybernetics and Systems": ["S4210233685"],
    "Systems Research / Systems Research and Behavioral Science": ["S181362308"],
    "Operational Research Quarterly / Journal of the Operational Research Society": ["S4210200307", "S4210189869"],
    "Naval Research Logistics Quarterly / Naval Research Logistics": ["S160089246"],
    "Conservation Ecology, renamed Ecology and Society (journal)": ["S149686788"],
}
NO_ISSN = {"Springer Series in Synergetics (book series)": "S4210227470",
           "Matter: Journal of New Materialist Research": "S4210201662"}
CONFERENCES = {
    "International Conference on Artificial Life (ALIFE), merged from 2018 into": ("S4306503192", "Artificial Life Conference Proceedings"),
    "European Conference on Artificial Life (ECAL)": ("S4306418309", "European Conference on Artificial Life"),
}
# institutes: OpenAlex institution IDs (checked: name, country, type) or the affiliation phrase searched instead
INSTITUTIONS = {
    "Glushkov Institute of Cybernetics": "I4210156878",
    "Max Planck Institute for Biological Cybernetics": "I4210112925",
    "Bertalanffy Center for the Study of Systems Science": "I4210144089",
    "RAND Corporation": "I1309849503",
    "International Institute for Applied Systems Analysis": "I1317774081",
    "Santa Fe Institute": "I1308548392",
    "New England Complex Systems Institute": "I80397470",
    "Max Planck Institute for the Physics of Complex Systems": "I4210111875",
    "Complexity Science Hub Vienna": "I4210112164",
    "Institut des Systemes Complexes de Paris": "I4403386758",
    "Institut Rhonalpin des Systemes Complexes": "I4405253471",
    "Stockholm Resilience Centre": "I138595864",
    "Centre de Sociologie de l'Innovation": "I4210090425",
    "médialab, Sciences Po": "I4405256168",
    "Plexus Institute": "I4210108688",
}
AFFILIATION = {
    "Biological Computer Laboratory": '"Biological Computer Laboratory"',
    "Mental Health Research Institute": '"Mental Health Research Institute" AND Michigan',
    "Department of Systems Science, SUNY Binghamton": '"Systems Science" AND Binghamton',
    "Department of Systems Engineering / Department of Systems, Lancaster": '"Department of Systems" AND Lancaster',
    "Centre for Systems Studies": '"Centre for Systems Studies" AND Hull',
    "MIT Center for Organizational Learning": '"Center for Organizational Learning"',
    "MIT System Dynamics Group": '"System Dynamics" AND (MIT OR "Massachusetts Institute of Technology")',
    "System Dynamics Group, University of Bergen": '"System Dynamics" AND Bergen',
    "Department of Social Relations, Harvard": '"Social Relations" AND Harvard',
    "Niklas Luhmann - Theorie als Passion": '"Luhmann-Archiv" OR ("Niklas Luhmann" AND Bielefeld)',
    "Antisubmarine Warfare Operations Research Group": '"Operations Evaluation Group" OR "Antisubmarine Warfare Operations Research Group"',
    "MIT Operations Research Center": '"Operations Research Center" AND (MIT OR "Massachusetts Institute of Technology")',
    "Office of the Assistant Secretary of Defense (Systems Analysis)": '"Assistant Secretary of Defense" AND "Systems Analysis"',
    "Center for Complex Systems Research (CCSR)": '"Center for Complex Systems Research" AND Illinois',
    "Center for the Study of Complex Systems (CSCS)": '"Center for the Study of Complex Systems" AND Michigan',
    "Northwestern Institute on Complex Systems": '"Northwestern Institute on Complex Systems"',
    "Centre for Complexity Science, University of Warwick": '"Centre for Complexity Science" AND Warwick',
    "Center for Nonlinear Studies": '"Center for Nonlinear Studies"',
    "Institute for Nonlinear Science": '"Institute for Nonlinear Science"',
    "Center for Statistical Mechanics": '("Center for Statistical Mechanics" AND Texas) OR "Prigogine Center"',
    "Center for Complex Systems and Brain Sciences": '"Center for Complex Systems and Brain Sciences"',
    "Program for Evolutionary Dynamics": '"Program for Evolutionary Dynamics"',
    "Complexity Economics programme, INET Oxford": '"Institute for New Economic Thinking" AND Oxford',
    "Center for Complex Network Research": '"Center for Complex Network Research"',
    "Network Science Institute, Northeastern": '"Network Science Institute" AND Northeastern',
    "Workshop in Political Theory and Policy Analysis": '"Workshop in Political Theory and Policy Analysis" OR "Ostrom Workshop"',
    "Center for the Study of Institutional Diversity": '"Center for the Study of Institutional Diversity" OR ("Center for Behavior" AND "Arizona State")',
    "Centre for Research in Social Simulation": '"Centre for Research in Social Simulation"',
    "Active Inference Institute": '"Active Inference Institute" OR "Active Inference Lab"',
    "Escuela Matríztica": 'Matríztica OR Matriztica',
    "Allen Discovery Center at Tufts University": '"Allen Discovery Center"',
    "Institute for Computationally Designed Organisms": '"Institute for Computationally Designed Organisms"',
    "Centre for Complex Systems in Transition": '"Centre for Complex Systems in Transition"',
    "Institute of Radiation Ecology": '"Institute of Radiation Ecology" OR ("Institute of Ecology" AND Georgia)',
    "Global Systems Institute": '"Global Systems Institute" AND Exeter',
    "Earth Commission": '"Earth Commission"',
    "AURA, Aarhus University Research on the Anthropocene": '"Aarhus University Research on the Anthropocene"',
    "Institute for the Study of Coherence and Emergence": '"Institute for the Study of Coherence and Emergence"',
    "Complexity and Management Centre": '"Complexity and Management Centre" OR "Complexity and Management Center"',
    "Centre for the Evaluation of Complexity Across the Nexus": '"Centre for the Evaluation of Complexity Across the Nexus" OR CECAN',
    "IBM Cynefin Centre": '"Cynefin Centre"',
    "Cognitive Edge": '"Cognitive Edge" OR "Cynefin Company"',
    "IAS-Research Centre for Life, Mind and Society": '"IAS-Research"',
}


def key_for(name, table):
    hits = [k for k in table if name.startswith(k) or k in name]
    return hits[0] if hits else None


out = []
issns = sorted({i["issn"] for i in I if i["kind"] == "journal" and i.get("issn")})
b = net.openalex("/sources", {"filter": "issn:" + "|".join(issns), "per_page": 100,
                              "select": "id,display_name,issn,issn_l,type,works_count,host_organization_name"}, label="journals by issn")
by_issn = {}
for s in b["results"]:
    for x in s.get("issn") or []:
        by_issn[x] = s
for i in I:
    progs = [{"id": p["id"], "share": p["share"]} for p in i["programmes"] if p["id"] in PIDS]
    skipped = [p["id"] for p in i["programmes"] if p["id"] not in PIDS]
    rec = {"name": i["name"], "kind": i["kind"], "founded": i["founded"], "closed": i["closed"], "country": i.get("country"),
           "programmes": progs, "dedication": i.get("dedication"), "dedicated_from": i.get("dedicated_from")}
    if skipped:
        rec["programmes_not_in_scope"] = skipped
    if i["kind"] in ("society", "programme"):
        rec.update(method=None, status="skipped", why="no output to count")
    elif i["kind"] == "journal":
        s = by_issn.get(i.get("issn") or "")
        sid = s["id"].rsplit("/", 1)[-1] if s else NO_ISSN.get(i["name"])
        if sid:
            info = s or net.openalex("/sources/" + sid, {"select": "id,display_name,works_count,host_organization_name"}, label="source detail")
            aliases = JOURNAL_ALIASES.get(i["name"], [])
            rec.update(method="source", source_ids=[sid] + aliases, openalex_name=info["display_name"], works_count=info.get("works_count"),
                       confidence="high (ISSN)" if s else "medium (title, no ISSN in the input)",
                       note="aliases are earlier or later titles held as separate OpenAlex sources" if aliases else None)
        else:
            rec.update(method=None, status="unresolved", why=f"ISSN {i.get('issn')} not in OpenAlex; no source found by title")
    elif i["kind"] == "conference_series":
        k = key_for(i["name"], CONFERENCES)
        if k:
            rec.update(method="source", source_ids=[CONFERENCES[k][0]], openalex_name=CONFERENCES[k][1], confidence="medium (proceedings source by title)")
        else:
            rec.update(method=None, status="no proceedings source", why="no OpenAlex source for the series found by title")
    elif i["kind"] == "institute":
        k = key_for(i["name"], INSTITUTIONS)
        if k:
            d = net.openalex("/institutions/" + INSTITUTIONS[k], {"select": "id,display_name,country_code,type,works_count"}, label="inst detail")
            sim = difflib.SequenceMatcher(None, k.lower(), d["display_name"].lower()).ratio()
            rec.update(method="institution", institution_id=INSTITUTIONS[k], openalex_name=d["display_name"], openalex_country=d["country_code"],
                       openalex_type=d["type"], works_count=d["works_count"],
                       confidence="high" if sim > 0.8 else "medium (name differs in form)")
        else:
            k = key_for(i["name"], AFFILIATION)
            if k:
                rec.update(method="affiliation_text", affiliation_search=AFFILIATION[k],
                           confidence="medium (no own OpenAlex institution; exact name in raw affiliation strings)")
            else:
                rec.update(method=None, status="unresolved", why="no institution record and no affiliation phrase")
    out.append(rec)
(OUT / "resolved.json").write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
import collections
print(collections.Counter((r["kind"], r["method"] or r.get("status")) for r in out))
print([r["name"] for r in out if r["kind"] == "institute" and not r["method"]])
print(net.state())
