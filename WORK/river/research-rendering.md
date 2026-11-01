# Rendering merging and branching flows as coherent shapes

Research note for the river prototype (now `src/lib/river/`), 2026-10-14. Findings and recommendation first; sources at the end.

## The short answer

Two different operations are being run through one tool. **Shape** – a fillet only in the crotch where a strand leaves or joins a band, and no change anywhere else – is a *morphological closing* (grow the union by r, shrink it by r). The smooth minimum looks similar but behaves differently. **Colour and translucency** are a separate problem, and the remedy there is to have one painted region per visible area, not overlapping translucent ones. Every artefact in the U4 crops can be traced to one of these two.

| Symptom in U4 | Cause | Remedy |
|---|---|---|
| Step and bulge at a split or join | Quadratic smin is *non-local*: it blends wherever two fields are within k of each other, so a strand still running alongside its band webs to it (Quilez’s table lists quadratic as rigid and conservative but not local) | Closing of a polygon union: it never moves a convex edge and fills only concavities and gaps narrower than 2r |
| Three founders, “no overall shape” | smin is not associative, so `smin(smin(a,b),c)` depends on order. Each founder gets its own fillet, then a separately built nose is laid on top | Build the front out of the founders themselves: stack them side by side (Sankey logic) so their union is already one delta, close it, and drop the separate nose |
| Passing strand threads through the junction | The fillet belongs to the strand layer (drawn beneath bands), not to the band, so a crossing strand masked to the band polygon shows over the fillet but not over the band | Make the fillets part of the band’s body path and use that path for masks |
| White side lines form ridges | Two 0.8 px strokes per strand, painted over fills, so overlapping strands show all four lines | Cartographic casing: a wider underlay in surface colour drawn *directly beneath its own fill*. Strands that merge share one casing pass, drawn before their fills |
| Contours show through the translucent nose | Two shapes overlap, each with its own `fill-opacity`, so their overlap and edges composite twice | Make the children opaque and set `opacity` on the group. CSS Color 4 renders the group offscreen and blends it once, so overlaps inside it vanish |

## 1. What established systems do

- **Sankey and alluvial diagrams** never blend shapes. In d3-sankey, nodes are rectangles and links separate ribbons that *abut* them. A merge reads as one shape because the inputs are **stacked side by side**: the node’s width is their sum and each outer ribbon edge runs on into the node edge. (RAWGraphs and Flourish internals not checked.)
- **Flow maps** treat the flow as a *tree of centrelines with widths*. Buchin, Speckmann and Verbeek compute a spiral (flux) tree, then thicken and smooth it by minimising costs that “smoothen the tree, straiten thick branches, approximately maintains angles”. Nocaj and Brandes bundle at the ends (confluent spirals); Sun (2016) smooths a Steiner tree modelled on river networks. Coherence comes from the centreline geometry – tangent continuity where a branch leaves the trunk – not from blending outlines. Jenny et al.’s design principles cover flows without merges.
- **Storylines** (Tanahashi and Ma, StoryFlow) and metro maps keep lines separate, bundled with fixed gaps: the honest alternative to fusion. **ThemeRiver and streamgraphs** stack abutting layers; nothing merges.
- **Hand-drawn river charts.** The Histomap (Sparks, 1931) draws civilisations as streams “flowing into one another”, each junction one continuous contour. **Fish plots** (fishplot for R) draw each clone as one closed polygon on top of its parent, *emerging from inside* it with a ramped start (`pad.left`, `ramp.angle`).
- **Edge-bundle rendering.** Telea and Ersoy shade bundles as cushions from the distance to a skeleton – useful for colour (§3).

The geometry common to all of them: **one outline per trunk-and-branches, walked around a centreline tree**. Each branch’s outer edge continues the trunk’s edge with tangent (G1) continuity, and only the inner crotch gets a fillet.

## 2. Methods for a single outline

- **Polygon union plus closing.** Clipper2 inflates with `JoinType.Round`, which rounds *convex* joins, while “concave joins will always be offset with a mitered join”. Inflate by +r, then deflate by −r: the deflate rounds the concave crotch with an arc of radius r and gives back every convex corner unchanged. Closing contains the original, is idempotent, and “fills small holes … narrow gaps”. Clipper2 has TypeScript ports (`clipper2-ts` 2.0.1, `clipper2-js`). Coordinates must be scaled to integers. All of it runs at build time, so the client pays nothing. Paper.js (`unite`) and Skia PathOps (via CanvasKit, a ~26 MB package) also do booleans, but have no rigid closing built in.
- **The same closing on the existing grid.** Rasterise the union, run a Euclidean distance transform outwards and threshold at r, then a distance transform inwards and threshold at r, then trace the result with `d3.contours`. This drop-in replacement for `smin` keeps the current pipeline. Its cost is the grid wobble at half-pixel resolution, which the polygon route avoids.
- **Implicit and SDF blends.** Quilez classifies the smooth minimums: quadratic is rigid and conservative but neither local nor associative. The *circular* variant gives an exactly circular fillet where two shapes meet at right angles, but is still non-local. Exponential smin is associative but not rigid, so it distorts both shapes everywhere. No smin is local, so parallel running always bulges. Convolution surfaces (Bloomenthal and Shoemake, 1991) avoid bulges at skeleton joints only when the skeletal elements are large relative to the kernel (Bloomenthal, 1997).
- **Skeleton and variable-width strokes.** Skeletal strokes (Hsu, Lee and Wiseman, 1993) map width along a path. Offsetting by more than the radius of curvature produces cusps, which a union cleans up; Levien and Uguray’s Euler-spiral stroke expansion gives exact offsets. An Euler-spiral or quintic transition at a peel-off adds G2 continuity – worth it only if a crease survives closing.

## 3. Colour across a merged shape

- **SVG mesh gradients do not exist in browsers.** They were deferred from SVG 2 (W3C minutes, 2018; svgwg 2020), MDN’s compatibility data has no `meshgradient` entry (the same lookup finds `linearGradient`), and Inkscape’s polyfill needs scripted embedding. SVG and canvas 2D offer only linear, radial and conic gradients, plus masks.
- **Strands are x-monotone**, because time runs forward, so horizontal gradients are enough *if* the stops agree at the junctions. Begin a strand’s gradient at exactly `colourAt(source, split)` and end it at `colourAt(target, join)`. The band body and the strand’s stub then match where they meet. The rest of the colour error in the crops comes from the overlap and transparency, not from the gradients.
- **Diffusion curves** (Orzan et al., 2008) place colours on both sides of curves and solve a Poisson equation between them – the right model for colour carried by centrelines. Cheap approximation in WebGL: triangulate the outline and colour each fragment by a distance-weighted mix of nearby centreline colours.
- **Translucency.** Within a body, paint each area once. In SVG, put the band body and its stubs in `<g opacity="0.92">` with opaque children. SVG has no knockout groups like PDF’s, and group opacity is the substitute.

## 4. Separating overlapping strands

OSM-style rendering draws all casings, then all fills, so connected roads join seamlessly; bridges get casing and fill as a pair, layer by layer. Applied here:

- Strands that **merge** (founders of one band, or stubs of one body) are connected roads: all casings first, then all fills, so no line runs inside the merged shape.
- Strands that **cross** without connecting are bridges: casing then fill, one strand at a time, in z-order. The upper strand’s halo cuts the lower one cleanly and the lower one’s edges stay hidden. No ridges.

## 5. Recommendation

**One shape = a band’s body**: the band polygon ∪ the stubs of every strand that leaves or enters it (about 1.5 r of ribbon beyond the point where the strand clears the band), closed with radius r. A founded band’s body also includes its founders’ last few years, **stacked so they touch** before the start year. Their union is then already one delta, which is closed with a larger R (about half the stack width), and the separate nose is dropped. Rule out closing a *whole family* at once: gaps narrower than 2R between unrelated parts would web together.

**Strands** between their stubs are plain ribbons with junction-matched gradients, drawn as casing-and-fill pairs.

**Drawing order**: strand casing and fill pairs, in z-order → band bodies, each one group at opacity 0.92 → the existing over-copies of strands, masked by the *body* paths → labels.

**Target**: SVG computed at build time keeps the page’s model (embedded layout, `--o` per mark, d3 events). WebGL earns its place only if junction colour still fails after matched stops; three.js is already loaded for the network view, so that costs shader work, not a dependency.

**Prototype in this order (cheapest first):**
1. Group opacity on bands (one attribute): fixes the show-through.
2. Casing pairs instead of side lines: fixes the ridges.
3. Matched gradient stops at split and join.
4. Distance-transform closing in place of `smin` on the existing grid: tests the shape hypothesis without a new library.
5. Founders stacked to touch, closed with R, nose removed.
6. If 4–5 convince, move to Clipper2 polygons for exact, wobble-free outlines.

Trade-offs: closing cannot draw a fillet larger than the gap it fills, and an r too large swallows the notch between a band and a strand that runs close beside it for long. Stubs bound that risk. Stacked founders change the layout (the founders must converge before the start), not only the rendering.

## Sources

- Quilez, *Smooth minimum*: https://iquilezles.org/articles/smin/
- Buchin, Speckmann, Verbeek, *Angle-restricted Steiner arborescences for flow map layout*, Algorithmica 72 (2015): https://pure.tue.nl/ws/files/3460233/707263322215746.pdf · *Flow map layout via spiral trees*, TVCG 2011: https://research.tue.nl/en/publications/flow-map-layout-via-spiral-trees/
- Nocaj, Brandes, *Stub bundling and confluent spirals*, GD 2013: https://kops.uni-konstanz.de/entities/publication/2cad6ab7-003a-4c25-9fc6-025887b6baf7
- Sun, one-to-many flow layout: https://sunsp.net/pfolio/algo/flow.html
- Jenny et al., design principles for OD flow maps (summary): https://anitagraser.com/2016/12/18/details-of-good-flow-maps
- d3-sankey ribbon vs stroke: https://github.com/plotly/d3-sankey/pull/2
- Tanahashi, Ma 2012: https://ieeevis.org/year/2012/paper/infovis/design-considerations-optimizing-storyline-visualizations · StoryFlow: https://shixialiu.com/publications/storyflow/index.html
- Histomap (David Rumsey): https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~200375~3001080
- fishplot source: https://github.com/chrisamiller/fishplot/blob/master/R/draw.R
- Clipper2 JoinType: https://angusj.com/clipper2/Docs/Units/Clipper/Types/JoinType.htm · clipper2-ts: https://cdn.jsdelivr.net/npm/clipper2-ts@2.0.1-17/README.md
- Closing: https://en.wikipedia.org/wiki/Closing_(morphology)
- Bloomenthal, *Bulge elimination in convolution surfaces*: https://diglib.eg.org/handle/10.2312/8339
- Skeletal strokes: https://history.siggraph.org/?p=119685
- Levien, Uguray, Euler-spiral stroke expansion (mirror): https://hackernoon.com/understanding-euler-spirals-and-their-parallel-curves
- Diffusion curves: https://hal.archives-ouvertes.fr/hal-00840848
- Telea, Ersoy, image-based edge bundles: https://webspace.science.uu.nl/~telea001/uploads/PAPERS/EuroVis10/paper.pdf
- Mesh gradients deferred: https://www.w3.org/2018/05/14-svg-minutes.html · https://lists.w3.org/Archives/Public/public-svg-issues/2020Apr/0010.html · MDN compat data (no entry): https://github.com/mdn/browser-compat-data/tree/main/svg/elements
- Group opacity (CSS Color 4 §3.3): https://www.w3.org/TR/css-color-4/#transparency
- Casing order: https://help.openstreetmap.org/questions/6473/problem-with-motorwaytrunk-casing · https://imagico.de/blog/en/navigating-the-maze-part-1/
