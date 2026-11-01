# Review of 77a1e97c and 191cb7c9 (the bar check)

Read-only review, 2026-10-22. Ranked by severity; file:line and the fix.

## High

1. **Non-English chapters keep the articles' bar.** `WORK/importance/biblio/scripts/top_bar.py:723`
   (`if "lang" not in lang ...`): a chapter or conference paper read in another language is read against its
   language's *articles*, while every English one gets its type's bar, about a quarter of the articles'. 70 judged
   chapters, 74 placements, 22 core; 57 of the placements are Social Systems Theory's (German), whose 2010 end now
   stands with no note. Their mean pass is 0.31; with the type ratio on the language bar (× 0.267) it would be
   0.68 (computed from `top_bar.json`). Fix: scale a typed work's language bar by `tratio[type]`, re-run the
   composite, `ends.py` and `dates.py`, and name the rule in the bar-check README, `top-decile/README.md:37` and
   `TODO.md`.

## Medium

2. **Agent-Based Modelling verdicts break the rubric's no-abstract call** (`biblio/README.md:544`: keywords that
   name the concept → application, not u). 41 is u although its keywords name agent-based modelling; 66, 69, 85,
   93 and 97 are a with no abstract and no query term in the title or keywords, while 58 and 89, in the same
   position, are u. Fix: 41 → a; 66, 69, 85, 93, 97 → u. Effect is small (core share 0.139 → about 0.15).
3. **Two core verdicts are inconsistent with the era's earlier calls.** 73 (social-ecological integration with
   ABM, a 2014 chapter) is use in one domain, like 22 and 40 (a). It is one of the five core works that pass the
   bar, so `t_core_bar` would fall from 0.057 to about 0.047. 25 (a stochastic epidemic ABM, Ebola keywords) is an
   application, like 2000–2011's 22. Fix: re-judge both, re-run `noise.py` → `top_bar.py --apply` → composite.
   The other 23 spot-checked verdicts and the three case tags are sound: each tag presents itself as a case; 29,
   66 and 74 rightly stay untagged.
4. **Stale method-page figures**: `WORK/importance/top-decile/README.md:299-302` still gives 18 and 36 of 50 and
   System Dynamics' generativity nil. The page now says 21, 35 and a fifth, which `dates.py` and `importance.json`
   confirm (0.633 and 0.201). Fix the paragraph.

## Low

5. **Stale claims in the present tense**: `WORK/landscape/dating.md:11` (System Dynamics “thin and ended, rule 2019”;
   now thin and ongoing); `WORK/importance/bar-check/README.md:16` (“The bar is the articles' whatever the … type”) and
   `:21-23` (25 of 6 730, five core); `WORK/importance/sst/README.md:58-60` (articles' bar for every type,
   “untested”); `WORK/importance/languages/README.md:355` (System Dynamics ended in 2019). Fix each as current state.
6. **The type ratio is a median over works, not over classes**, unlike what `top_bar.py:231` and the `type.method`
   string say. Numerically immaterial (per class 0.266/0.265 against 0.267/0.262). Fix the wording, or dedupe by class.
7. **The compile is not cache-only for works**: `fetch_works` has no OFFLINE guard, and the 75 new ids shifted
   every 100-id chunk, so most chunks were fetched again. The effect is negligible (60 citation counts changed,
   median +0.1 %), but the docstring's “from the cache” overstates it.
8. **`TYPE_MIN` 100 against `THIN` 400**: 136 of the 733 own-class works rest on classes of 100–399, with no
   recorded `thin_basis` for types. Record the bar's relative error for those classes, or note the choice's basis.
9. `scripts/top_enlarge.py:1-7` still describes 50 works and indices 25–49. It does not check that
   `len(add) == TARGET - n`.
10. The bar-check README's Files section omits `abm-view.txt`, `abm-verdicts.txt`, `type_subset.py`/`.json` and
    `review.md`.

## Checked and clean

- The notes, end years and counts in `paradigms.json` match `ends.py --table` and `index.json`: Gaia's range
  1998–2011, Second-order Cybernetics 72 % and D 2001–2019, Complexity Economics 57 %, 2014–2019 and 0.28. There
  are 16 bounded and 34 ongoing programmes, and 28 + 1 + 3 + 2 ongoing as `docs/data-review.md` says.
- Agent-Based Modelling's figures hold: 12/71/14/3, 0.14, 0.057, 0.37, the five passing works, 93 % and 29.0.
  System Dynamics' figures hold (0.05, 0.024, 81 %), as do Complexity Sociology's (0.25, 0.11) and Cynefin's
  (0.13, 0.04).
- The type ratios (0.267, 0.262), the sources (733 and 53) and `type_subset` (1.17–4.08, none below) hold.
  `dates.py` lists no departures.
- No stale “five”, “seven” or “nine” `end_note`s, no “kept until the bar is checked” and no 17/33 anywhere
  outside the dated round records. No em dashes outside quoted titles; British spelling.
