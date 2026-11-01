"""Small multiples of the uptake index I and the generative index G per programme, each as a
share of its own maximum, with the dataset's start, peak window and end. Run from the
repository root after composite.py: python3 -I WORK/importance/composite/trajectories.py
Writes WORK/importance/composite/trajectories.html."""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[3]
W = ROOT / "WORK/importance/composite"
d = json.loads((W / "index.json").read_text())
CATS = ["Mind & Cognition", "Cybernetics & Systems", "Social & Organisational Complexity", "Complex Systems", "Dynamics & Self-Organisation", "Ecology & Earth Systems", "Symbiosis & Relational Ontologies"]  # the category bar's order (src/lib/config.ts)
ps = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text())}
y0 = d["years"][0]
panels = []
for pid, v in d["programmes"].items():
    p = ps[int(pid)]
    cut = 2024 - y0 + 1
    I, G = v["I"][:cut], v["G"][:cut]
    mi, mg = max(I) or 1, max(G) or 1
    panels.append({"id": int(pid), "name": p["name"], "cat": p["category"], "start": p["start_year"], "end": p["end_year"],
                   "peak": [p["peak_start"], p["peak_end"]], "I": [round(x / mi, 4) for x in I], "G": [round(x / mg, 4) for x in G],
                   "rank": v["derived"]["rank"], "sig": p["peak_significance"],
                   "Is": [None if x is None else round(x, 5) for x in v["I_share"][:cut]], "Gs": [None if x is None else round(x, 5) for x in v["G_share"][:cut]]})
panels.sort(key=lambda q: (CATS.index(q["cat"]), q["start"]))
html = """<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Importance trajectories</title>
<style>
.viz-root{--surface:#fcfcfb;--ink:#0b0b0b;--ink2:#52514e;--muted:#898781;--grid:#e1e0d9;--s1:#2a78d6;--s2:#eb6834;--band:#efeee8;
 background:var(--surface);color:var(--ink);font:13px/1.4 system-ui,sans-serif;margin:0;padding:20px}
@media (prefers-color-scheme:dark){.viz-root{--surface:#1a1a19;--ink:#fff;--ink2:#c3c2b7;--muted:#898781;--grid:#2c2c2a;--s1:#3987e5;--s2:#d95926;--band:#262624}}
h1{font-size:18px;margin:0 0 4px} p{color:var(--ink2);margin:0 0 10px;max-width:70em}
.legend{display:flex;gap:18px;margin:8px 0 14px;color:var(--ink2)} .key{display:inline-block;width:18px;height:2px;vertical-align:middle;margin-right:6px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.cat{grid-column:1/-1;font-weight:600;margin-top:10px;color:var(--ink2)}
.panel{position:relative} .panel h3{font-size:12.5px;font-weight:600;margin:0} .panel .meta{font-size:11px;color:var(--muted)}
svg{display:block;width:100%;height:auto;overflow:visible} .tip{position:absolute;pointer-events:none;background:var(--surface);border:1px solid var(--grid);padding:3px 6px;font-size:11px;color:var(--ink);display:none;white-space:nowrap}
</style></head><body class="viz-root">
<h1>Importance trajectories, 40 programmes</h1>
<p>Each line is a share of its own maximum, 1925–2024. Uptake: publications as a share of the home fields, canon citations and books, raised by events and early institutions. Generative: top-decile new work and the canon's own publication years. Grey band: the dataset's peak window; ticks: its start and end. Rank: the maximum of uptake among the 40 (stated significance in brackets). Table view: report.md.</p>
<div class="legend"><label><input type="radio" name="mode" value="own" checked> Share of its own maximum</label><label><input type="radio" name="mode" value="field"> Share of complexity's attention (all 40 programmes that year; one square-root scale for all panels; from the first year with eight programmes alive)</label></div>
<div class="legend"><span><span class="key" style="background:var(--s1)"></span>Uptake</span><span><span class="key" style="background:var(--s2);height:0;border-top:2px dashed var(--s2)"></span>Generative</span><span><span class="key" style="background:var(--band);height:10px"></span>Stated peak window</span></div>
<div class="grid" id="grid"></div>
<script>
const DATA=__DATA__, Y0=__Y0__, Y1=2024, Wd=300, Ht=110, M={l:22,r:6,t:6,b:16};
const x=y=>M.l+(y-Y0)/(Y1-Y0)*(Wd-M.l-M.r), yv=v=>M.t+(1-v)*(Ht-M.t-M.b);
const path=a=>a.map((v,i)=>v==null?'':((i&&a[i-1]!=null?'L':'M')+x(Y0+i).toFixed(1)+','+yv(v).toFixed(1))).join('');
let MODE='own';
const SMAX=Math.max(...DATA.flatMap(p=>[...p.Is,...p.Gs].filter(v=>v!=null)));
function draw(){
const grid=document.getElementById('grid'); grid.innerHTML=''; let cat='';
for(const p0 of DATA){
 const p=MODE==='own'?p0:{...p0,I:p0.Is.map(v=>v==null?null:Math.sqrt(v/SMAX)),G:p0.Gs.map(v=>v==null?null:Math.sqrt(v/SMAX))};
 if(p.cat!==cat){cat=p.cat;const c=document.createElement('div');c.className='cat';c.textContent=cat;grid.appendChild(c);}
 const el=document.createElement('div');el.className='panel';
 const end=p.end??Y1, ticks=[p.start,p.end].filter(v=>v!=null&&v>=Y0);
 el.innerHTML=`<h3>${p.name}</h3><div class="meta">rank ${p.rank} (stated ${p.sig}) · ${p.start}–${p.end??'ongoing'}</div>
 <svg viewBox="0 0 ${Wd} ${Ht}" role="img" aria-label="${p.name}: uptake and generative index over time">
 <rect x="${x(p.peak[0])}" y="${M.t}" width="${x(Math.min(p.peak[1],Y1))-x(p.peak[0])}" height="${Ht-M.t-M.b}" fill="var(--band)"/>
 ${[1950,1975,2000].map(y=>`<line x1="${x(y)}" x2="${x(y)}" y1="${M.t}" y2="${Ht-M.b}" stroke="var(--grid)" stroke-width="1"/><text x="${x(y)}" y="${Ht-3}" font-size="9" fill="var(--muted)" text-anchor="middle">${y}</text>`).join('')}
 <line x1="${M.l}" x2="${Wd-M.r}" y1="${yv(0)}" y2="${yv(0)}" stroke="var(--grid)"/>
 ${ticks.map(y=>`<line x1="${x(y)}" x2="${x(y)}" y1="${yv(0)}" y2="${yv(0)+5}" stroke="var(--ink2)" stroke-width="1.5"/>`).join('')}
 <path d="${path(p.G)}" fill="none" stroke="var(--s2)" stroke-width="2" stroke-dasharray="4 3"/>
 <path d="${path(p.I)}" fill="none" stroke="var(--s1)" stroke-width="2"/>
 <line class="cross" y1="${M.t}" y2="${Ht-M.b}" stroke="var(--muted)" stroke-width="1" visibility="hidden"/>
 <rect class="hit" x="${M.l}" y="0" width="${Wd-M.l-M.r}" height="${Ht}" fill="transparent"/></svg><div class="tip"></div>`;
 grid.appendChild(el);
 const svg=el.querySelector('svg'), cross=el.querySelector('.cross'), tip=el.querySelector('.tip');
 svg.addEventListener('pointermove',e=>{const r=svg.getBoundingClientRect(), sx=(e.clientX-r.left)/r.width*Wd;
  const y=Math.max(Y0,Math.min(Y1,Math.round(Y0+(sx-M.l)/(Wd-M.l-M.r)*(Y1-Y0)))), i=y-Y0;
  cross.setAttribute('x1',x(y));cross.setAttribute('x2',x(y));cross.setAttribute('visibility','visible');
  tip.style.display='block';tip.style.left=Math.min(r.width-110,(x(y)/Wd)*r.width+8)+'px';tip.style.top='34px';
  tip.textContent=MODE==='own'?`${y}  uptake ${Math.round(p.I[i]*100)}%  generative ${Math.round(p.G[i]*100)}% of own maximum`:`${y}  uptake ${(100*(p0.Is[i]??0)).toFixed(1)}%  generative ${(100*(p0.Gs[i]??0)).toFixed(1)}% of all 40`;});
 svg.addEventListener('pointerleave',()=>{cross.setAttribute('visibility','hidden');tip.style.display='none';});
}}
document.querySelectorAll('input[name=mode]').forEach(r=>r.onchange=()=>{MODE=r.value;draw();});
draw();
</script></body></html>"""
(W / "trajectories.html").write_text(html.replace("__DATA__", json.dumps(panels)).replace("__Y0__", str(y0)))
print(len(panels), "panels")
