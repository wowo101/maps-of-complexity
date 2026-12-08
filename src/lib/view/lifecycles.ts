// The Lifecycles view: a panel per research programme with measured indices, two lines from the
// first measured year to the last, solid in the category colour and dashed in its second ink, over the stated peak window and with ticks below the baseline at the first and
// last years. The four series it reads of the indices are fetched the first time the tab opens. The selects in the map tools
// group and sort the panels and, grouped, fit the groups into lines (wrapped), one row each or one
// column each, the last two with every panel one width, so a year falls at the same place in every
// row or column (all three kept in local storage); the Show flyout's scale draws uptake and
// generativity, each relative to its own peak, or all matched and core top-decile works per million
// works of the home fields, on one square-root axis whose top value and quarter-height value the
// panel prints. A pointer over any panel, or the arrow keys on a focused panel, draw a rule at a
// year in every panel, and that panel reads both values there; a click, or Enter, selects the programme, whose panel stays
// in place at its size, outlined as on hover, and marks its works and events below its baseline in
// place of the year labels; a click on no panel clears the selection. Each plot is drawn at its
// own size in pixels and again whenever that changes, keeping the rule where it was.

import { entriesOf } from "./entries";
import { arrange, columnSize, FITS, GROUPS, linePath, px, rowSize, scaleSeries, SORTS, sortKeys, WORKS_TICK, worksAt, worksText, worksTop, type Fit, type GroupBy, type Scale, type SortBy } from "../lifecycles";
import { categoryVar } from "../palette";
import { spreadMarks, workGlyph } from "../works";
import { NARROW, storeChoice, storedChoice } from "./display";
import { applyPanels, type Highlight } from "./highlight";
import { announcer, type Target } from "./interact";
import type { Selected } from "./selection";
import type { DisplayState, Drawing, ViewEnv, ViewParadigm, ViewWork } from "./types";
import { wireTip } from "./tip";
import { lifecyclesData } from "./prefetch";

const GROUP_KEY = "lifecycles-group";
const SORT_KEY = "lifecycles-sort";
const FIT_KEY = "lifecycles-fit";
// the checkbox an older page stored, "true" for rows: read once as rows when no fit is stored, then removed
const OLD_ROWS_KEY = "lifecycles-rows";
const GRID_YEARS = [1950, 1975, 2000];
// the plot's margins; the row below the baseline holds the year labels, or a selected panel's works
const MARGIN = { l: 4, r: 4, t: 6, b: 17 };
// a work's mark: its radius, its centre below the baseline, and the least distance between two centres
const MARK_R = 3.2;
const MARK_DROP = 9;
const MARK_GAP = 2 * MARK_R + 2;
// the years an arrow key moves the rule, and with Shift
const KEY_STEP = 1;
const KEY_LEAP = 10;
// the height of a person's entry tick above the baseline
const ENTRY_TICK = 8;

interface Panel {
  p: ViewParadigm;
  el: HTMLElement;
  svg: SVGSVGElement;
  years: HTMLElement;
  readout: HTMLElement;
  // the plot's year scale as last drawn, which the rule follows, and whether it was drawn selected;
  // null before it is drawn
  x: ((year: number) => number) | null;
  drawnSelected: boolean | null;
}

const SVG = "http://www.w3.org/2000/svg";
const yearsText = (p: ViewParadigm) => `${p.startYear}–${p.ongoing ? "ongoing" : p.endYear}`;
const pct = (v: number | null | undefined) => (v == null ? "–" : `${Math.round(v * 100)}%`);
// what the readout calls the two lines on each scale
const WORDS: Record<Scale, [string, string]> = { peak: ["uptake", "generativity"], works: ["works", "core top works"] };

function storedFit(): Fit {
  try {
    if (localStorage.getItem(FIT_KEY) === null && localStorage.getItem(OLD_ROWS_KEY) === "true") localStorage.setItem(FIT_KEY, "rows");
    localStorage.removeItem(OLD_ROWS_KEY);
  } catch {
    // blocked storage: the default
  }
  // a narrow screen wraps the panels, where seven columns would scroll sideways
  return storedChoice(FIT_KEY, FITS, matchMedia(NARROW).matches ? "lines" : FITS[0]);
}

export async function mountLifecycles(env: ViewEnv): Promise<Drawing> {
  const area = env.surface;
  area.dataset.ready = "false";
  // the indices (fetched ahead by the page once its first view is drawn, `lifecyclesData`); the works
  // the selected panel marks come with the page's details and are drawn when they arrive
  const imp = await lifecyclesData(env.base);
  void env.details.load().catch(() => {});
  const [first] = imp.years;
  const last = imp.last;
  const clamp = (year: number) => Math.max(first, Math.min(last, year));

  const programmes = env.data.paradigms.filter((p) => p.kind === "programme" && imp.programmes[String(p.id)]);
  const keys = sortKeys(imp, programmes);
  // the works by programme, for the marks, and by id, for their tooltip; filled again when the details arrive
  const anchored = new Map<number, ViewWork[]>();
  const workMap = new Map<number, ViewWork>();
  const anchorWorks = () => {
    anchored.clear();
    for (const w of env.data.works) workMap.set(w.id, w);
    for (const w of env.data.works) anchored.set(w.anchorId, [...(anchored.get(w.anchorId) ?? []), w]);
    for (const ws of anchored.values()) ws.sort((a, b) => a.year - b.year);
  };
  anchorWorks();

  let scale: Scale = "peak";
  const series = new Map<Scale, ReturnType<typeof scaleSeries>>();
  const seriesOf = (id: number) => {
    if (!series.has(scale)) series.set(scale, scaleSeries(imp, scale));
    return series.get(scale)!.get(id)!;
  };
  let selectedId: number | null = null;
  let hotWork: number | null = null;
  // the person whose entries are ticked (the selected, else the hovered) and the year each of their
  // programmes' panels ticks; empty until the people arrive
  let personId: number | null = null;
  let entryYears = new Map<number, number>();
  const entryYearsOf = (id: number | null): Map<number, number> => {
    const person = id === null ? undefined : env.data.people.find((q) => q.id === id);
    return new Map(person ? entriesOf(person).map((e) => [e.paradigmId, clamp(e.year)] as const) : []);
  };
  // the year the rule marks in every panel, and the panel that reads it; null when there is none
  let ruleYear: number | null = null;
  let ruled: Panel | null = null;
  // how the groups are set
  let fit: Fit = "lines";

  // -- panels -------------------------------------------------------------------

  // each panel by its element and its plot; a plot drawn again whenever its size changes
  const owner = new WeakMap<Element, Panel>();
  const panelOf = (t: EventTarget | null) => {
    const el = t instanceof Element ? t.closest(".lc-panel") : null;
    return el ? owner.get(el) : undefined;
  };
  const resized = new ResizeObserver((entries) => {
    for (const e of entries) {
      const panel = owner.get(e.target);
      if (panel) drawPlot(panel);
    }
  });
  function makePanel(p: ViewParadigm): Panel {
    const k = keys.get(p.id)!;
    const el = document.createElement("div");
    el.className = "pbar lc-panel";
    el.dataset.id = String(p.id);
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-pressed", "false");
    el.setAttribute("aria-label", `${p.name}, ${yearsText(p)}: uptake peaked in ${k.uptake} and generativity in ${k.generative}; ${Math.round(k.kept * 100)}% of its peak uptake kept in ${last}`);
    el.style.setProperty("--lc-i", categoryVar(p.category));
    el.style.setProperty("--lc-g", categoryVar(p.category, "-ink"));
    const name = document.createElement("p");
    name.className = "lc-name";
    name.textContent = p.name;
    const meta = document.createElement("p");
    meta.className = "lc-meta";
    const years = document.createElement("span");
    years.className = "lc-years";
    years.textContent = yearsText(p);
    const readout = document.createElement("span");
    readout.className = "lc-readout";
    readout.hidden = true;
    meta.append(years, readout);
    const svg = document.createElementNS(SVG, "svg");
    svg.classList.add("lc-plot");
    svg.setAttribute("aria-hidden", "true");
    el.append(name, meta, svg);
    const panel: Panel = { p, el, svg, years, readout, x: null, drawnSelected: null };
    owner.set(el, panel);
    owner.set(svg, panel);
    resized.observe(svg);
    return panel;
  }
  const panels = new Map<number, Panel>(programmes.map((p) => [p.id, makePanel(p)]));
  const isSelected = (panel: Panel) => panel.p.id === selectedId;

  // A plot at its size: the peak window, the grid with its year labels (in works per million with
  // dotted lines at the axis's top and at a quarter of its height), the baseline with the first and
  // last years' ticks, the dashed line then the solid one over it, the two axis values in works
  // per million, the rule, and on the selected panel its works in the labels' place
  function drawPlot(panel: Panel): void {
    const w = panel.svg.clientWidth, h = panel.svg.clientHeight;
    if (!w || !h) return;
    const selected = isSelected(panel);
    const m = MARGIN;
    const x = (t: number) => m.l + ((t - first) / (last - first)) * (w - m.l - m.r);
    const base = h - m.b;
    const y = (v: number) => m.t + (1 - v) * (base - m.t);
    const { p } = panel;
    const parts: string[] = [];
    const peak0 = Math.max(p.peakStart, first), peak1 = Math.min(p.peakEnd, last);
    if (peak1 > peak0) parts.push(`<rect class="lc-peak" x="${px(x(peak0))}" y="${m.t}" width="${px(x(peak1) - x(peak0))}" height="${px(base - m.t)}"/>`);
    // every grid year labelled where the labels keep 30 px apart, else every other one
    const step = x(GRID_YEARS[1]!) - x(GRID_YEARS[0]!) >= 30 ? 1 : 2;
    for (const [i, t] of GRID_YEARS.entries()) parts.push(`<line class="lc-year" x1="${px(x(t))}" x2="${px(x(t))}" y1="${m.t}" y2="${px(base)}"/>${selected || i % step ? "" : `<text class="lc-label" x="${px(x(t))}" y="${h - 3}">${t}</text>`}`);
    const counted = scale === "works";
    const tickY = px(y(WORKS_TICK));
    if (counted) parts.push(`<line class="lc-topline" x1="${m.l}" x2="${px(w - m.r)}" y1="${m.t}" y2="${m.t}"/>`, `<line class="lc-tickline" x1="${m.l}" x2="${px(w - m.r)}" y1="${tickY}" y2="${tickY}"/>`);
    parts.push(`<line class="lc-base" x1="${m.l}" x2="${px(w - m.r)}" y1="${px(base)}" y2="${px(base)}"/>`);
    const entry = entryYears.get(p.id);
    if (entry !== undefined) parts.push(`<line class="lc-entry" data-year="${entry}" x1="${px(x(entry))}" x2="${px(x(entry))}" y1="${px(base - ENTRY_TICK)}" y2="${px(base)}"/>`);
    for (const t of [p.startYear, p.ongoing ? null : p.endYear]) if (t !== null && t >= first && t <= last) parts.push(`<line class="lc-tick" x1="${px(x(t))}" x2="${px(x(t))}" y1="${px(base)}" y2="${px(base + 5)}"/>`);
    const s = seriesOf(p.id);
    const at = (i: number) => x(first + i);
    for (const [cls, values] of [["lc-g", s.dashed], ["lc-i", s.solid]] as const) parts.push(`<path class="${cls}" d="${linePath(values, at, y)}"/>`);
    if (counted) {
      const top = worksTop(imp, p.id);
      parts.push(`<text class="lc-top" x="${m.l + 2}" y="${m.t + 9}">${worksText(top)}</text>`, `<text class="lc-tickvalue" x="${m.l + 2}" y="${px(tickY - 2)}">${worksText(worksAt(WORKS_TICK, top))}</text>`);
    }
    const ruleX = ruleYear === null ? 0 : px(x(ruleYear));
    parts.push(`<line class="lc-rule" x1="${ruleX}" x2="${ruleX}" y1="${m.t}" y2="${px(base)}" visibility="${ruleYear === null ? "hidden" : "visible"}"/>`);
    if (selected) parts.push(worksMarks(p.id, x, base + MARK_DROP));
    panel.svg.innerHTML = parts.join("");
    if (counted) clearTickValue(panel.svg);
    panel.x = x;
    panel.drawnSelected = selected;
    for (const node of panel.svg.querySelectorAll<SVGGElement>(".pwork")) node.classList.toggle("is-hot", Number(node.dataset.id) === hotWork);
  }
  // In a plot too low for the quarter tick's value to sit below the top's, the value moves along its
  // line to just past the top's
  function clearTickValue(svg: SVGSVGElement): void {
    const top = svg.querySelector<SVGTextElement>(".lc-top"), tick = svg.querySelector<SVGTextElement>(".lc-tickvalue");
    if (!top || !tick) return;
    const a = top.getBBox(), b = tick.getBBox();
    if (b.y < a.y + a.height + 1) tick.setAttribute("x", String(px(a.x + a.width + 6)));
  }

  // The works and events anchored on a programme, in a row at `cy` in the river's glyphs (`workGlyph`),
  // an event over several years trailing a line to a second ring at its last; every glyph, a
  // start or such an end, spread apart with the others in year order; each work with a wider
  // target for the pointer
  function worksMarks(id: number, x: (t: number) => number, cy: number): string {
    const works = anchored.get(id) ?? [];
    if (!works.length) return "";
    const lo = x(first), hi = x(last);
    const glyphs = works
      .flatMap((w, i) => [{ i, end: false, t: w.year }, ...(w.endYear !== undefined && w.endYear > w.year ? [{ i, end: true, t: w.endYear }] : [])])
      .sort((a, b) => a.t - b.t || Number(a.end) - Number(b.end) || a.i - b.i);
    const at = spreadMarks(glyphs.map((g) => Math.min(Math.max(x(g.t), lo), hi)), MARK_GAP, lo, hi);
    const starts: number[] = [], ends: number[] = [];
    glyphs.forEach((g, k) => ((g.end ? ends : starts)[g.i] = px(at[k]!)));
    const spans: string[] = [], marks: string[] = [];
    works.forEach((w, i) => {
      const cx = starts[i]!;
      const end = ends[i] ?? cx;
      if (end > cx) spans.push(`<line class="pwork-span" x1="${cx}" x2="${end}" y1="${cy}" y2="${cy}"/>`);
      const glyph = workGlyph(w.type, cx, cy, MARK_R, end > cx ? [end, cy] : undefined);
      marks.push(`<g class="pwork pwork-${w.type}" data-id="${w.id}" data-anchor="${id}"><circle class="lc-hit" cx="${cx}" cy="${cy}" r="${MARK_R + 4}"/>${glyph}</g>`);
    });
    return `<g class="pwork-spans">${spans.join("")}</g>${marks.join("")}`;
  }

  const drawAll = () => {
    for (const panel of panels.values()) drawPlot(panel);
  };

  // -- groups, order and fit -----------------------------------------------------

  const groupSelect = document.getElementById("lifecyclesGroup") as HTMLSelectElement;
  const sortSelect = document.getElementById("lifecyclesSort") as HTMLSelectElement;
  const fitSelect = document.getElementById("lifecyclesFit") as HTMLSelectElement;
  groupSelect.value = storedChoice<GroupBy>(GROUP_KEY, GROUPS);
  sortSelect.value = storedChoice<SortBy>(SORT_KEY, SORTS);
  fitSelect.value = storedFit();
  let groups: { el: HTMLElement; grid: HTMLElement; ids: number[] }[] = [];
  // the panels in their groups and order, a heading per group naming it (the stylesheet hides the
  // categories' headings in columns, the name staying the group's label); the panels themselves
  // are moved, keeping their drawing and state
  function order(): void {
    const by = groupSelect.value as GroupBy, sort = sortSelect.value as SortBy;
    area.dataset.group = by;
    area.dataset.sort = sort;
    groups = arrange(programmes, keys, env.data.categories, by, sort).map((g, i) => {
      const section = document.createElement("section");
      section.className = "lc-group";
      if (g.heading !== null) {
        const h = document.createElement("h3");
        h.className = "lc-heading";
        h.id = `lifecycles-group-${i}`;
        section.setAttribute("role", "group");
        section.setAttribute("aria-labelledby", h.id);
        if (by === "category") {
          const swatch = document.createElement("span");
          swatch.className = "swatch";
          swatch.style.background = categoryVar(g.heading as ViewParadigm["category"]);
          h.append(swatch);
        }
        h.append(g.heading);
        section.append(h);
      }
      const grid = document.createElement("div");
      grid.className = "lc-grid";
      grid.append(...g.ids.map((id) => panels.get(id)!.el));
      section.append(grid);
      return { el: section, grid, ids: g.ids };
    });
    area.replaceChildren(...groups.map((g) => g.el));
    arrangeFit();
  }
  // a group whose panels are all in hidden categories hides with them
  const showGroups = () => {
    for (const g of groups) g.el.hidden = g.ids.every((id) => panels.get(id)!.el.hidden);
  };
  // Fitted, every panel's plot takes the width at which the fullest shown row, or the shown
  // columns side by side, fit the area (or the minimum, the rows or columns then scrolling
  // together), and a height in proportion; a hidden view, with no width, keeps the sizes it had
  let sized = "";
  function fitPanels(): void {
    if (fit === "lines" || area.clientWidth === 0) return;
    const cs = getComputedStyle(area);
    const avail = area.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const shown = groups.filter((g) => !g.el.hidden);
    const s = fit === "rows" ? rowSize(shown.map((g) => g.ids.filter((id) => !panels.get(id)!.el.hidden).length), avail) : columnSize(shown.length, avail);
    const key = `${fit} ${avail} ${s.width} ${shown.length}`;
    if (key === sized) return;
    sized = key;
    area.style.setProperty("--lc-w", `${s.width}px`);
    area.style.setProperty("--lc-h", `${s.height}px`);
    area.style.setProperty("--lc-n", String(Math.max(1, shown.length)));
    area.style.setProperty("--lc-avail", `${avail}px`);
    area.style.setProperty("--lc-span", `${Math.max(avail, s.span)}px`);
  }
  new ResizeObserver(fitPanels).observe(area);
  // The fit in use (lines while ungrouped), the selected programme's panel marked, the groups and
  // sizes following what is shown, and each plot whose selection changed drawn again
  function arrangeFit(): void {
    fit = groupSelect.value === "none" ? "lines" : (fitSelect.value as Fit);
    fitSelect.disabled = groupSelect.value === "none";
    area.dataset.fit = fit;
    area.classList.toggle("is-fitted", fit !== "lines");
    area.classList.toggle("in-rows", fit === "rows");
    area.classList.toggle("in-columns", fit === "columns");
    if (fit === "lines") sized = "";
    showGroups();
    fitPanels();
    markSelected();
  }
  // the selected programme's panel marked, and each plot whose selection changed drawn again
  function markSelected(): void {
    for (const panel of panels.values()) {
      const selected = isSelected(panel);
      panel.el.classList.toggle("is-selected", selected);
      panel.el.setAttribute("aria-pressed", String(selected));
    }
    for (const panel of panels.values()) if (panel.drawnSelected !== null && panel.drawnSelected !== isSelected(panel)) drawPlot(panel);
  }
  // which panels are hidden, which only a category's switch changes
  const hiddenKey = () => [...panels.values()].map((p) => (p.el.hidden ? 1 : 0)).join("");
  for (const [select, key] of [[groupSelect, GROUP_KEY], [sortSelect, SORT_KEY]] as const)
    select.addEventListener("change", () => {
      storeChoice(key, select.value);
      order();
    });
  fitSelect.addEventListener("change", () => {
    storeChoice(FIT_KEY, fitSelect.value);
    arrangeFit();
  });

  // -- the year under the pointer or the arrow keys -------------------------------------

  // the year's two values, on the scale in use: relative to each line's peak as a whole
  // percentage, in works per million as worksText writes them
  function valuesAt(panel: Panel, year: number): [string, string] {
    const i = year - first, s = seriesOf(panel.p.id), ix = imp.programmes[String(panel.p.id)]!;
    return scale === "peak" ? [pct(s.solid[i]), pct(s.dashed[i])] : [worksText(ix.U[i]), worksText(ix.T[i])];
  }
  function showYear(over: Panel | null, year: number): void {
    ruleYear = year;
    for (const panel of panels.values()) {
      const rule = panel.svg.querySelector<SVGLineElement>(".lc-rule");
      if (!rule || !panel.x) continue;
      const at = String(px(panel.x(year)));
      rule.setAttribute("x1", at);
      rule.setAttribute("x2", at);
      rule.setAttribute("visibility", "visible");
    }
    if (ruled && ruled !== over) hideReadout(ruled);
    ruled = over;
    if (!over) return;
    const [up, gen] = valuesAt(over, year), [w1, w2] = WORDS[scale];
    // the words go in a panel too narrow for them, the keys staying
    over.readout.innerHTML = `<b>${year}</b> <span class="lc-k lc-k-i"></span><span class="lc-w">${w1} </span>${up} <span class="lc-k lc-k-g"></span><span class="lc-w">${w2} </span>${gen}`;
    over.readout.hidden = false;
    over.years.hidden = true;
  }
  function hideReadout(panel: Panel): void {
    panel.readout.hidden = true;
    panel.years.hidden = false;
  }
  function hideYear(): void {
    ruleYear = null;
    for (const panel of panels.values()) panel.svg.querySelector(".lc-rule")?.setAttribute("visibility", "hidden");
    if (ruled) hideReadout(ruled);
    ruled = null;
  }
  // a rule the arrow keys placed stays until the focus leaves the panels or the pointer moves
  let keyed = false;
  const say = announcer();
  area.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "touch") hover(targetOf(e.target));
    // anywhere over a panel, the year under the pointer on its plot's axis
    const panel = panelOf(e.target);
    if (!panel?.x) return keyed ? undefined : hideYear();
    keyed = false;
    const box = panel.svg.getBoundingClientRect(), x0 = panel.x(first), x1 = panel.x(last);
    showYear(panel, clamp(Math.round(first + ((e.clientX - box.left - x0) / (x1 - x0)) * (last - first))));
  });
  area.addEventListener("pointerleave", () => {
    if (!keyed) hideYear();
  });

  // -- hover, focus and selection --------------------------------------------------

  const targetOf = (t: EventTarget | null): Target => {
    const e = t instanceof Element ? t : null;
    const work = e?.closest<SVGGElement>(".pwork");
    if (work) return { kind: "work", id: Number(work.dataset.id) };
    const panel = panelOf(e);
    return panel ? { kind: "paradigm", id: panel.p.id } : null;
  };
  // the target last reported, so a pointer moving over one panel reports it once; the page's own
  // hover state, which a tab switch clears, clears it too
  let hovered: Target = null;
  const hover = (t: Target) => {
    if (t?.kind === hovered?.kind && t?.id === hovered?.id) return;
    hovered = t;
    env.handlers.onHover(t);
  };
  // a touch has no hover, and a focus a press gave previews nothing, as on the other views
  area.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "touch") hover(targetOf(e.target));
  });
  area.addEventListener("pointerout", (e) => {
    if (e.pointerType !== "touch" && !targetOf(e.relatedTarget)) hover(null);
  });
  area.addEventListener("focusin", (e) => {
    if ((e.target as Element).matches(":focus-visible")) hover(targetOf(e.target));
  });
  area.addEventListener("focusout", (e) => {
    if (targetOf(e.relatedTarget)) return;
    hover(null);
    if (keyed) hideYear();
    keyed = false;
  });
  // a press on a panel selects it, or clears it when selected, and a press on no panel (the
  // ground, a heading, a gap) clears the selection; a work's mark only reads
  area.addEventListener("click", (e) => {
    const t = targetOf(e.target);
    if (e.detail > 1 || t?.kind === "work") return;
    env.handlers.onActivate(t);
  });
  // Enter or Space selects a focused panel; the arrow keys move its rule a year (with Shift ten),
  // from its first year, and Home and End put it on the first and last years measured
  area.addEventListener("keydown", (e) => {
    const t = targetOf(e.target);
    if (t?.kind !== "paradigm") return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      env.handlers.onActivate(t);
      return;
    }
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const panel = panelOf(e.target)!;
    const from = ruled === panel && ruleYear !== null ? ruleYear : null;
    const year = e.key === "Home" ? first : e.key === "End" ? last : from === null ? clamp(panel.p.startYear) : clamp(from + step * (e.shiftKey ? KEY_LEAP : KEY_STEP));
    keyed = true;
    showYear(panel, year);
    const [up, gen] = valuesAt(panel, year), [w1, w2] = WORDS[scale];
    say(`${year}: ${w1} ${up}, ${w2} ${gen}`);
  });
  wireTip(area, workMap);
  // the keyboard's controls, read out as the area's description
  const keysHint = document.createElement("p");
  keysHint.id = "lifecycles-keys";
  keysHint.className = "sr-only";
  keysHint.textContent = "Tab to a panel: Enter or Space selects it, the arrow keys read a year (with Shift ten years), Home and End the first and last.";
  area.before(keysHint);
  area.setAttribute("aria-describedby", keysHint.id);

  order();
  area.dataset.scale = scale;
  area.dataset.ready = "true";
  // the works arriving with the page's details: the selected panel marks its own
  void env.details.ready.then(() => {
    anchorWorks();
    const panel = selectedId === null ? undefined : panels.get(selectedId);
    if (panel) drawPlot(panel);
    setPerson(personId, true);
  });

  // the person ticked: only the panels whose tick changes are drawn again
  function setPerson(id: number | null, force = false): void {
    if (id === personId && !force) return;
    const before = entryYears;
    personId = id;
    entryYears = entryYearsOf(id);
    for (const pid of new Set([...before.keys(), ...entryYears.keys()])) {
      if (before.get(pid) === entryYears.get(pid)) continue;
      const panel = panels.get(pid);
      if (panel) drawPlot(panel);
    }
  }

  return {
    apply(h: Highlight) {
      let person: number | null = h.selected?.kind === "person" ? h.selected.id : null;
      if (person === null) for (const [id, s] of h.people) if (s.hovered) { person = id; break; }
      setPerson(person);
      selectedId = h.selected?.kind === "paradigm" && panels.has(h.selected.id) ? h.selected.id : null;
      hotWork = h.work;
      // the page's hover cleared (a tab switch, say) clears the one reported from here
      const pageHover = hovered?.kind === "work" ? h.work === hovered.id : hovered?.kind === "paradigm" ? h.paradigms.get(hovered.id)?.hovered === true : true;
      if (!pageHover) hovered = null;
      const hidden = hiddenKey();
      applyPanels([...panels].map(([id, panel]) => [id, panel.el] as const), h);
      // the groups and sizes follow only a change in what is shown, not every hover
      if (hiddenKey() !== hidden) {
        showGroups();
        fitPanels();
      }
      markSelected();
      for (const panel of panels.values()) for (const node of panel.svg.querySelectorAll<SVGGElement>(".pwork")) node.classList.toggle("is-hot", Number(node.dataset.id) === h.work);
    },
    setDisplay(d: DisplayState) {
      area.classList.toggle("works-on", d.works);
      if (d.scale === scale) return;
      scale = d.scale;
      area.dataset.scale = scale;
      drawAll();
      // the readout follows the scale at once
      if (ruleYear !== null) showYear(ruled, ruleYear);
    },
    reveal(sel: Selected) {
      if (sel?.kind !== "paradigm") return;
      const panel = panels.get(sel.id);
      if (!panel || panel.el.hidden) return;
      panel.el.scrollIntoView({ block: "nearest", inline: "nearest" });
    },
  };
}
