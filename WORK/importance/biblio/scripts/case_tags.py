"""Case-study tags on judged works, and the half-weighted core share they give.

Usage: python3 -I scripts/case_tags.py            (builds case_tags.json from case/tags_<id>.txt, then applies it)
       python3 -I scripts/case_tags.py --apply    (applies an existing case_tags.json only)
case/tags_<id>.txt lists one tagged work per line: '<work id> | <one-line reason>'. A work tagged under a programme
is tagged wherever that programme judged it core or application (noise.json) or core, application or precursor
(early.json). The apply step adds, without touching any other field:
  noise.json  eras[e] and eras_brief[e]: case_core, case_application, t_core_case; per programme t_core_case and
              t_core_case_yearly beside t_core and t_core_yearly. t_core_case = (core - case_core + 0.5 *
              (case_core + case_application)) / (core + application + off-topic); 2000-2024 combines its two
              sub-eras weighted by count, as t_core does.
  early.json  decades[d] and decades[d].top10: case_core, case_application, core_share_case = (core - case_core +
              0.5 * (case_core + case_application)) / (precursor + core + application + off-topic), the share
              early_preview.py uses. Rerun after noise.py or early.py, which rewrite those files.
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DEFINITION = (
    "A case study is a work that studies one specific case, setting, organisation, place, community or episode "
    "through the programme's concepts or methods, and whose contribution is mainly about that case while also "
    "showing, testing or refining the programme's approach in use. A work that develops the programme's theory or "
    "methods in general stays core; a work that only uses the programme's tools for a domain question with no "
    "reflection back on the approach stays application. Off-topic and unclear are not tagged. Tags count at half "
    "weight in t_core_case. Judged from title and recorded reason only; where those could not decide, untagged.")
ERAS = {"to1979": (1925, 1979), "1980-1999": (1980, 1999), "2000-2011": (2000, 2011), "2012-2024": (2012, 2024)}
Y0, Y1 = 1925, 2026


def load(name):
    return json.loads((ROOT / name).read_text())


def save(name, obj):
    (ROOT / name).write_text(json.dumps(obj, indent=1, ensure_ascii=False) + "\n")


def read_tag_files():
    out = {}
    for f in sorted((ROOT / "case").glob("tags_*.txt"), key=lambda p: int(p.stem.split("_")[1])):
        pid = str(int(f.stem.split("_")[1]))
        for line in f.read_text().splitlines():
            if not line.strip():
                continue
            wid, reason = (s.strip() for s in line.split("|", 1))
            assert wid not in out.get(pid, {}), f"{pid}: {wid} listed twice"
            out.setdefault(pid, {})[wid] = reason
    return out


def build(noise, early):
    tags, missing = {}, []
    for pid, works in read_tag_files().items():
        for wid, reason in works.items():
            hits = []
            for era, ws in noise.get(pid, {}).get("works", {}).items():
                hits += [("noise", era, w["verdict"]) for w in ws if w["id"] == wid and w["verdict"] in ("core", "application")]
            for dec, ws in early.get(pid, {}).get("works", {}).items():
                hits += [("early", dec, w["verdict"]) for w in ws if w["id"] == wid and w["verdict"] in ("core", "application", "precursor")]
            if not hits:
                missing.append((pid, wid))
                continue
            src, era, verdict = hits[0]
            entry = {"programme": pid, "era": era if src == "noise" else f"early {era}s", "verdict": verdict,
                     "case": True, "reason": reason}
            if len(hits) > 1:
                entry["also_judged"] = [{"file": s, "era": e, "verdict": v} for s, e, v in hits[1:]]
            if wid in tags:  # the same work tagged under another programme
                tags[wid].setdefault("other_programmes", []).append(entry)
            else:
                tags[wid] = entry
    assert not missing, f"tagged works not judged core/application/precursor there: {missing}"
    return {"definition": DEFINITION, "tags": tags}


def tagged_pairs(case_tags):
    pairs = set()
    for wid, e in case_tags["tags"].items():
        for x in [e] + e.get("other_programmes", []):
            pairs.add((x["programme"], wid))
    return pairs


def share(core, case_core, case_app, n):
    return round((core - case_core + 0.5 * (case_core + case_app)) / n, 3) if n else None


def apply_noise(noise, pairs):
    for pid, p in noise["programmes"].items():
        for era, x in p["eras"].items():
            ws = p["works"].get(era, [])
            x["case_core"] = sum(w["verdict"] == "core" and (pid, w["id"]) in pairs for w in ws)
            x["case_application"] = sum(w["verdict"] == "application" and (pid, w["id"]) in pairs for w in ws)
            x["t_core_case"] = share(x["core"], x["case_core"], x["case_application"], x["core"] + x["application"] + x["offtopic"])
        for b, x in p["eras_brief"].items():
            parts = x.get("parts", [b])
            x["case_core"] = sum(p["eras"][e]["case_core"] for e in parts if e in p["eras"])
            x["case_application"] = sum(p["eras"][e]["case_application"] for e in parts if e in p["eras"])
            live = [p["eras"][e] for e in parts if e in p["eras"] and p["eras"][e]["t_core_case"] is not None and p["eras"][e]["count"]]
            w = sum(e["count"] for e in live)
            x["t_core_case"] = round(sum(e["count"] * e["t_core_case"] for e in live) / w, 3) if w else None
        p["t_core_case"] = {era: x["t_core_case"] for era, x in p["eras"].items()}
        yearly = []
        for y in range(Y0, Y1 + 1):
            era = next((k for k, (a, b) in ERAS.items() if a <= min(y, 2024) <= b), None)
            yearly.append(p["eras"][era]["t_core_case"] if era in p["eras"] else None)
        p["t_core_case_yearly"] = yearly


def apply_early(early, pairs):
    for pid, p in early["programmes"].items():
        for dec, d in p["decades"].items():
            ws = [w for w in p["works"].get(dec, []) if not w.get("excluded")]
            for sub, sel in ((d, ws), (d.get("top10"), [w for w in ws if w.get("top10")])):
                if sub is None:
                    continue
                sub["case_core"] = sum(w["verdict"] == "core" and (pid, w["id"]) in pairs for w in sel)
                sub["case_application"] = sum(w["verdict"] == "application" and (pid, w["id"]) in pairs for w in sel)
                n = sum(sub[k] for k in ("precursor", "core", "application", "offtopic"))
                sub["core_share_case"] = share(sub["core"], sub["case_core"], sub["case_application"], n)


if __name__ == "__main__":
    noise, early = load("noise.json"), load("early.json")
    if "--apply" in sys.argv:
        case_tags = load("case_tags.json")
    else:
        case_tags = build(noise["programmes"], early["programmes"])
        save("case_tags.json", case_tags)
    pairs = tagged_pairs(case_tags)
    apply_noise(noise, pairs)
    apply_early(early, pairs)
    save("noise.json", noise)
    save("early.json", early)
    print(f"{len(pairs)} programme-work tags over {len(case_tags['tags'])} works")
