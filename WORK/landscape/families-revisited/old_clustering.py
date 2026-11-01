"""The timeline's data-found communities, as the layout computed them, at any commit.

Run: python3 -I WORK/landscape/families-revisited/old_clustering.py [commit ...]
A port of `affinities` and `communities` in src/lib/layout/structure.ts (as of d06332da, the
commit that pinned the lab's Families and communities lanes, 2026-09-29): every influence adds
strength/10 times its type's weight (Evolution 1.5, Foundation 1, Synthesis 0.9, Application 0.6,
Critique 0.3), every work 0.5 between its anchor and each paradigm it touches; deterministic
Louvain in id order at resolution 1. Reads the data with `git show`; writes nothing.
"""
import json, pathlib, subprocess, sys

ROOT = str(pathlib.Path(__file__).resolve().parents[3])
TYPES = {'Evolution': 1.5, 'Foundation': 1, 'Synthesis': 0.9, 'Application': 0.6, 'Critique': 0.3}


def load(commit, name):
    if commit == 'WORKTREE':
        return json.load(open(f'{ROOT}/src/data/{name}.json'))
    out = subprocess.run(['git', '-C', ROOT, 'show', f'{commit}:src/data/{name}.json'], capture_output=True, text=True)
    if out.returncode and name == 'works': return []  # works.json exists from 2026-09-27
    out.check_returncode()
    d = json.loads(out.stdout)
    return d if isinstance(d, list) else d[name]


def affinities(P, R, W, types=TYPES, work=0.5):
    s = {}
    def add(x, y, w):
        a, b = min(x, y), max(x, y)
        s[(a, b)] = s.get((a, b), 0) + w
    for r in R: add(r['source_id'], r['target_id'], r['strength'] / 10 * types[r['type']])
    for w in W:
        for t in w.get('touches', []): add(w['paradigm_id'], t, work)
    return sorted(((a, b, w) for (a, b), w in s.items() if w > 0))


def communities(nodes, pairs, resolution=1.0):
    n = len(nodes)
    index = {x: i for i, x in enumerate(nodes)}
    adj = [dict() for _ in range(n)]
    total = 0.0
    for a, b, w in pairs:
        i, j = index.get(a), index.get(b)
        if i is None or j is None or i == j: continue
        adj[i][j] = adj[i].get(j, 0) + w
        adj[j][i] = adj[j].get(i, 0) + w
        total += w
    member = list(range(n))
    self_ = [0.0] * n
    m2 = 2 * total
    while total > 0:
        degree = [sum(row.values()) + 2 * self_[i] for i, row in enumerate(adj)]
        community = list(range(n))
        cdeg = degree[:]
        moved = False
        improved = True
        while improved:
            improved = False
            for i in range(n):
                own = community[i]
                links = {}
                for j, w in adj[i].items(): links[community[j]] = links.get(community[j], 0) + w
                cdeg[own] -= degree[i]
                gain = lambda c: links.get(c, 0) - resolution * degree[i] * cdeg[c] / m2
                best, bg = own, gain(own)
                for c in sorted(links):
                    g = gain(c)
                    if g > bg + 1e-12: best, bg = c, g
                cdeg[best] += degree[i]
                if best != own:
                    community[i] = best; improved = True; moved = True
        if not moved: break
        ren = {}
        for c in community:
            if c not in ren: ren[c] = len(ren)
        if len(ren) == n: break
        nxt = [dict() for _ in range(len(ren))]
        nself = [0.0] * len(ren)
        for i in range(n):
            ci = ren[community[i]]
            nself[ci] += self_[i]
            for j, w in adj[i].items():
                cj = ren[community[j]]
                if ci == cj: nself[ci] += w / 2
                else: nxt[ci][cj] = nxt[ci].get(cj, 0) + w
        member = [ren[community[c]] for c in member]
        adj, self_, n = nxt, nself, len(nxt)
    order = {}
    for i in sorted(range(len(nodes)), key=lambda i: nodes[i]):
        if member[i] not in order: order[member[i]] = len(order)
    return {x: order[member[i]] for i, x in enumerate(nodes)}


def report(commit, resolution=1.0, types=TYPES):
    P, R, W = load(commit, 'paradigms'), load(commit, 'relationships'), load(commit, 'works')
    name = {p['id']: p['name'] + ('*' if p.get('kind') == 'discipline' else '') for p in P}
    cat = {p['id']: p['category'] for p in P}
    com = communities([p['id'] for p in P], affinities(P, R, W, types), resolution)
    groups = {}
    for x, c in com.items(): groups.setdefault(c, []).append(x)
    print(f'\n## {commit}: {len(P)} paradigms, {len(R)} influences, {len(W)} works; resolution {resolution}')
    for c, ms in sorted(groups.items()):
        print(f'- community {c + 1}: ' + ', '.join(f'{name[x]} [{cat[x]}]' for x in ms))
    return com, name, cat


if __name__ == '__main__':
    for c in sys.argv[1:] or ['d06332da']:
        report(c)
