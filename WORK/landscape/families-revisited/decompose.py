"""Every tie of the focus entries in the evidence graph of families.py, by signal, with its weight.

Run: python3 -I WORK/landscape/families-revisited/decompose.py [id ...]
Reads what families.py reads; no network. Prints, per entry, its total evidence, its ties ranked
by their combined weight, each split into the seven signals, and the items behind the influences,
people and works.
"""
import collections, json, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'categories'))
import families as F  # noqa: E402
import numpy as np  # noqa: E402

FOCUS = [14, 1, 13, 29, 53, 16, 18, 12, 39, 2, 3, 59, 34, 57, 55, 58]


def items(a, b):
    out = []
    for r in F.R:
        if {r['source_id'], r['target_id']} == {a, b}:
            out.append(f"influence {r['id']}: {F.NAME[r['source_id']]} -> {F.NAME[r['target_id']]}, {r['type']} {r['strength']} ({r['year']})")
    for p in F.PE:
        aff = {x['paradigm_id']: x for x in p['affiliations']}
        if a in aff and b in aff:
            k = len(aff)
            out.append(f"person {p['name']} ({k} paradigms; {'key' if aff[a]['key'] else 'other'} in {F.NAME[a]}: {aff[a]['note'][:90]} | {'key' if aff[b]['key'] else 'other'} in {F.NAME[b]}: {aff[b]['note'][:90]})")
    for w in F.WK:
        ps = [w['paradigm_id']] + w['touches']
        if a in ps and b in ps:
            out.append(f"work {w['id']}: {w['title'][:70]} ({w['year']}), home {F.NAME[w['paradigm_id']]}, touches {[F.NAME[t] for t in w['touches']]}")
    return out


def main(focus):
    sig = F.signals()
    U = {k: F.WEIGHTS[k] * F.unit(M) for k, M in sig.items()}
    E = sum(U.values())
    for i in focus:
        a = F.IX[i]
        tot = E[a].sum()
        print(f'\n## {F.NAME[i]} ({F.KIND[i]}, now {F.CAT[i]}, proposed {F.scheme(F.PROPOSAL)[i]}); evidence total {tot:.4f}')
        by_sig = {k: U[k][a].sum() / tot for k in U}
        print('  share by signal: ' + ', '.join(f'{k} {v:.2f}' for k, v in by_sig.items() if v > 0))
        order = np.argsort(-E[a])
        prop = F.scheme(F.PROPOSAL)
        fam = collections.Counter()
        for b in range(F.N):
            if E[a, b] > 0: fam[prop[F.IDS[b]]] += E[a, b] / tot
        print('  share by proposed family: ' + ', '.join(f'{k} {v:.2f}' for k, v in fam.most_common()))
        print('  | partner | share | ' + ' | '.join(U) + ' |')
        for b in order:
            if E[a, b] <= 0: break
            j = F.IDS[b]
            print(f'  | {F.NAME[j]} | {E[a, b] / tot:.3f} | ' + ' | '.join(f'{U[k][a, b] / tot:.3f}' if U[k][a, b] else '' for k in U) + ' |')
            for it in items(i, j): print('      ' + it)


if __name__ == '__main__':
    main([int(x) for x in sys.argv[1:]] or FOCUS)
