"""Record the re-measurements of 2026-10-15 in part-1..3.json: for each re-measured influence, the
current measured and reverse values, the decision and a sentence of reasoning appended to the
judgement. The blind-spot repairs (blind-spots.md, REJUDGED) keep the values before them under
"remeasured"; Varela, Maturana & Uribe 1974 moved to Autopoiesis & Enactivism's canon only
(AGAIN) keeps them under "remeasured_again". Run from the repository root:
python3 -I WORK/importance/strength/judgements/remeasure_apply.py

The decisions are in REJUDGED below and in remeasured.md beside this file; the strengths themselves are
edited in src/data/relationships.json by hand, one value in place."""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[4]
J = ROOT / "WORK/importance/strength/judgements"
NEW = {d["id"]: d for d in json.loads((ROOT / "WORK/importance/strength/renormalised.json").read_text())["relationships"]}

# id -> the blind spots whose repair touched it, the strength decided, the reasoning added, the flags now
R = lambda bs, s, why, flags=(): {"blind_spots": bs, "strength": s, "reasoning": why, "flags": list(flags)}
REJUDGED = {
    "4": R([1], 8, "with *The Fifth Discipline* and *Thinking in Systems*, the transmitting works, counted for the source as well, 10.4 % of the target’s 2010–24 works cite them or the system-dynamics canon (4.4 % without them, 7.3 % without *The Fifth Discipline*): measured 5.7 → 7.4, reverse 6.1. M reliable now (top work 36 %) and an upper bound, since the two books are as much the target’s own founding works. Blend ½ × 8.5 + ½ × 7.4 ≈ 8; kept at 8.",
           ["measured with bridging works from the target’s canon: an upper bound"]),
    "44": R([1, 2], 6, "with Anderson’s “More Is Different” counted for the source as well and percolation theory in the source canon, 2.0 % of the target’s 2010–24 works (0.6 % without Anderson): measured 2.6 → 4.5, reverse 3.8; the founding window before 1980 still holds no citing work. M partly reliable: ¾ × 7 + ¼ × 4.5 ≈ 6.4; kept at 6.",
            ["measured with a bridging work from the target’s canon", "founding window before 1980"]),
    "43": R([2], 6, "with percolation theory in the source canon (Broadbent & Hammersley 1957, Stauffer 1979, Stauffer & Aharony’s *Introduction to Percolation Theory*, Kesten 1982), 1.8 % of network science’s founding-window works (63 of 3 576, 1999–2008) and 0.5 % in 2010–24: measured 2.8 → 4.3, reverse 4.2. M reliable now: ½ × 7 + ½ × 4.3 ≈ 5.7; kept at 6."),
    "42": R([2], 8, "with percolation theory in the source canon, 6.2 % of the target’s founding-window works (45 of 721, 1987–96): measured 4.9 → 6.1. The blend ½ × 9 + ½ × 6.1 ≈ 7.6 now gives 8 without the upward departure; kept at 8."),
    "148": R([3, 5], 6, "with Juarrero 1999 in the source canon and the French, Spanish and Portuguese query, 2.8 % of Cynefin’s founding-window works (3 of 108, 2002–15) and 0.9 % in 2010–24, with Juarrero 40 % of the citing works: measured 2.9 → 4.1, reverse 1.0. M partly reliable (a corpus of 108 to 320 works; fewer than 5 citing works): ¾ × 7 + ¼ × 4.1 ≈ 6.3. Lowered to 6: the 7 stood above the blend only because the canon lacked Juarrero.",
             ["measured reach partly reliable: small target corpus, fewer than 5 citing works"]),
    "119": R([3], 5, "with Bateson’s *Steps to an Ecology of Mind* in the cybernetics canon, 1.9 % of the target’s founding-window works (2 of 104, 2000–11) and 0.6 % in 2010–24: measured 1.8 → 3.5, at the background’s 75th percentile. M partly reliable (founding window on 2 works): ¾ × 5 + ¼ × 3.5 ≈ 4.6; kept at 5.",
             ["measured reach partly reliable: founding window rests on 2 citing works"]),
    "12": R([4], 7, "with *Autopoiesis and Cognition* in Autopoiesis & Enactivism’s canon only, 0.7 % of the target’s 2010–24 works (2.5 % before): measured 4.7 → 3.2, inside the background; 53 % of the citing works cite only Varela, Maturana & Uribe 1974, which both source canons still hold, and Spencer-Brown’s *Laws of Form* sits in the target’s canon. M partly reliable: ¾ × 8 + ¼ × 3.2 ≈ 6.8; kept at 7, below autopoiesis (58), as the measure now shows too.",
            ["Varela, Maturana & Uribe 1974 still in both source canons (12 and 58)", "Laws of Form in the target’s canon"]),
    "58": R([4], 8, "with *Autopoiesis and Cognition* in this source’s canon only, measured 5.0, unchanged (1.9 % founding, 1982–91; 3.0 % in 2010–24), reverse 5.4, now told apart from 12 (3.2). M reliable on its own terms: ½ × 8.5 + ½ × 5.0 ≈ 6.8. Kept at 8, above the blend: narrative and measurement now agree in putting it above 12 (7), and the target’s literature is half German, which OpenAlex’s reference lists cover thinly.",
            ["kept above the blend: half-German target literature", "reverse slightly larger (5.4); not reversed"]),
    "127": R([3, 5], 7, "with the French, Spanish and Portuguese query, the six volumes of *La Méthode* resolved and *Steps to an Ecology of Mind* in the source canon, 1.0 % of 3 787 works in 2010–24 (2 of 103 in the founding window): measured 3.6 → 3.6. M partly reliable (founding window from 1977): ¾ × 8 + ¼ × 3.6 ≈ 6.9; kept at 7. The Morin literature cites Morin, not his sources.",
             ["measured reach partly reliable: founding window before 1980"]),
    "128": R([4, 5], 6, "with *Autopoiesis and Cognition* out of this source’s canon and the wider query, 0.1 % in 2010–24 (4 of 3 787): measured 2.9 → 1.4, inside the background; the earlier reach was Maturana and Varela’s, not von Foerster’s. M partly reliable (before 1980; von Foerster’s Royaumont paper resolves to 59 citations in all): ¾ × 7 + ¼ × 1.4 ≈ 5.6; kept at 6, below cybernetics (127).",
             ["measured reach partly reliable: pre-1980 founding window", "inside the background"]),
    "129": R([5], 6, "with the wider query and canon, 0.6 % in 2010–24: measured 3.0 → 2.9. ¾ × 7 + ¼ × 2.9 ≈ 6.0; kept at 6.",
             ["measured reach partly reliable: pre-1980 founding window"]),
    "131": R([5], 7, "with the wider query, measured 3.7 → 3.5 (reverse 4.4); a critique, N alone; kept at 7."),
    "132": R([5], 6, "with the wider query and canon, still no citing work in either window of the 100-work target corpus: measured 1.0 → 1.0 (reverse 2.7). Kept at 6.",
             ["measured reach unreliable: target corpus of 100 works"]),
    "133": R([3, 5], 4, "with the wider query and the canon resolved, 0.3 % of the target’s works in either window: measured 2.2 → 2.3, inside the background; M reliable now: ½ × 4 + ½ × 2.3 ≈ 3.2. Kept at 4, a point above the blend: inside the background the scale cannot tell 3 from 4, and whether the influence stays on the map is Wolfgang’s open question.",
             ["recommend leaving off the map (record only)", "kept above the blend (3.2)"]),
    "143": R([3, 5], 5, "with Juarrero 1999 in the source canon and the wider query, 2.8 % founding, 2.6 % in 2010–24: measured 4.6 → 4.7. Blend about 5; kept at 5."),
    "11": R([3, 4], 9, "with *Steps to an Ecology of Mind* in the source canon and *Autopoiesis and Cognition* out of the target’s, measured 7.3 → 7.5 (reverse 4.9 → 4.3). ¾ × 9 + ¼ × 7.5 ≈ 8.6; kept at 9."),
    "57": R([4], 6, "with *Autopoiesis and Cognition* out of the source canon, the forward reach is unchanged (4.6) and the reverse rises 5.6 → 7.2: second-order cybernetics’ literature cites the autopoiesis canon in 8.4 % of its 2010–24 works. The reverse is now larger by 2.6 points and above 5, but the record does not show the influence running from autopoiesis to second-order cybernetics at its founding: Maturana’s autopoiesis was formed at von Foerster’s BCL, and the reverse reach is second-order cybernetics’ later uptake of it. Direction and strength kept.",
            ["reverse larger by 2.6 points (7.2 against 4.6) since the re-measurement; kept, as the documented act runs forward; a reverse edge would close a two-cycle"]),
    "99": R([3], 7, "with *Steps to an Ecology of Mind* in the source canon, measured 4.1 → 4.3; ¾ × 7.5 + ¼ × 4.3 ≈ 6.7; kept at 7."),
    "115": R([3], 6, "with *Steps to an Ecology of Mind* in the source canon, measured 1.9 → 2.3; ¾ × 6.5 + ¼ × 2.3 ≈ 5.5; kept at 6, for the reason given above."),
    "159": R([3], 6, "with *Steps to an Ecology of Mind* in the source canon, the founding window (1968–81) rests on 5 citing works and 1.7 % of 2010–24 works cite the canon: measured 4.7 → 5.0. ¾ × 7 + ¼ × 5.0 = 6.5; kept at 6, the record’s open question on Churchman & Ackoff 1950 still unresolved.",
             ["record's open question on the 1950 paper (possibly a Critique) unresolved"]),
}

# the second re-measurement: Varela, Maturana & Uribe 1974 in Autopoiesis & Enactivism's canon only
AGAIN = {
    "12": R(["Varela, Maturana & Uribe 1974 out of the second-order cybernetics canon"], 7, "with Varela, Maturana & Uribe 1974 in Autopoiesis & Enactivism’s canon only, 22 of the target’s 7 894 works in 2010–24 cite the source canon (0.3 %) and none of 485 in the founding window (1984–93): measured 3.2 → 2.0, the background’s median. M partly reliable: the source canon is partly unresolved (Mead 1968 and von Glasersfeld 1974), *Laws of Form*, the calculus of distinction Luhmann took up, sits in the target’s canon and is stripped, and the half-German target literature is thinly referenced in OpenAlex. ¾ × 8 + ¼ × 2.0 = 6.5; kept at 7, because each of these blind spots bends the measure down, and below autopoiesis (58), as the measure shows too.",
             ["measured reach partly reliable: source canon partly unresolved", "Laws of Form in the target’s canon", "kept above the blend (6.5): half-German target literature"]),
    "128": R(["Varela, Maturana & Uribe 1974 out of the second-order cybernetics canon"], 6, "with Varela, Maturana & Uribe 1974 in Autopoiesis & Enactivism’s canon only, 2 of 3 787 works in 2010–24 cite the source canon: measured 1.4 → 1.0, the scale’s floor, so the reach left before was Maturana and Varela’s too. M partly reliable (founding window from 1977; von Foerster’s Royaumont paper resolves only to the English “Notes on an Epistemology for Living Things”, 59 citations in all, and *On Constructing a Reality* is in no canon): ¾ × 7 + ¼ × 1.0 = 5.5; kept at 6, below cybernetics (127). The Morin literature cites Morin, not his sources.",
              ["measured reach partly reliable: pre-1980 founding window, 2 citing works", "inside the background"]),
    "57": R(["Varela, Maturana & Uribe 1974 out of the second-order cybernetics canon"], 6, "with Varela, Maturana & Uribe 1974 counted for autopoiesis only, the forward reach is unchanged (4.6) and the reverse rises 7.2 → 7.3: 15 of 112 second-order-cybernetics works in 1968–94 and 86 of 926 in 2010–24 (9.3 %) cite the autopoiesis canon. Direction and strength kept, for the reason given above.",
             ["reverse larger by 2.7 points (7.3 against 4.6); kept, as the documented act runs forward; a reverse edge would close a two-cycle"]),
    "11": R(["Varela, Maturana & Uribe 1974 out of the second-order cybernetics canon"], 9, "with Varela, Maturana & Uribe 1974 out of the target’s canon, measured 7.5 unchanged (reverse 4.3 → 4.0); kept at 9."),
}


def spans(text):
    """(start, end, object) for each element of the top-level array, so an element can be rewritten
    in place and the rest of a hand-laid-out file left as it is."""
    dec, out, i = json.JSONDecoder(), [], text.index("[") + 1
    while True:
        while text[i] in " \n\t,":
            i += 1
        if text[i] == "]":
            return out
        o, j = dec.raw_decode(text, i)
        out.append((i, j, o))
        i = j


def dump_part2(o):
    """One element in part-2.json's layout: its fields grouped on lines."""
    def kv(keys):
        return ", ".join(f"{json.dumps(k)}: {json.dumps(o[k], ensure_ascii=False)}" for k in keys if k in o)
    groups = [["id", "source", "target", "type"], ["current_strength", "measured", "reverse_measured", "narrative"],
              ["decision"], ["reasoning"], ["references"], ["confidence", "flags"], ["remeasured"], ["remeasured_again"]]
    return "{\n" + ",\n".join("    " + kv(g) for g in groups if any(k in o for k in g)) + "\n  }"


for n in (1, 2, 3):
    p = J / f"part-{n}.json"
    text = p.read_text()
    els = spans(text)
    items = [o for _, _, o in els]
    changed = 0
    for o in items:
        key = str(o.get("id"))
        if key not in REJUDGED and key not in AGAIN:
            continue
        m = NEW[o["id"]]
        for field, r in (("remeasured", REJUDGED.get(key)), ("remeasured_again", AGAIN.get(key))):
            if not r:
                continue
            if field not in o:
                what = {"blind_spots": r["blind_spots"]} if field == "remeasured" else {"change": r["blind_spots"][0]}
                o[field] = {"date": "2026-10-15", **what, "measured_before": o["measured"],
                            "reverse_measured_before": o["reverse_measured"], "strength_before": o["decision"]["strength"]}
                lead = " Re-measured 2026-10-15: " if field == "remeasured" else " Re-measured again 2026-10-15: "
                o["reasoning"] = o["reasoning"].rstrip() + lead + r["reasoning"]
            o["decision"]["strength"] = r["strength"]
            o["flags"] = r["flags"]
        o["measured"], o["reverse_measured"] = m["measured"], m["reverse_measured"]
        changed += 1
    if n == 2:
        for s, e, o in reversed(els):
            if str(o.get("id")) in REJUDGED or str(o.get("id")) in AGAIN:
                text = text[:s] + dump_part2(o) + text[e:]
        p.write_text(text)
    else:
        p.write_text(json.dumps(items, indent=1, ensure_ascii=False) + ("\n" if text.endswith("\n") else ""))
    assert json.loads(p.read_text()) == items
    print(p.name, changed, "updated")
