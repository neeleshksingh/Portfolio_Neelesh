"use client";
import { ArrowRight, Award, BookOpen, ChartColumn, ChevronDown, CodeXml, Database, Download, FileText, FolderGit2, Gauge, GraduationCap, Layers, Mail, UserRound, Wrench, type LucideIcon } from "lucide-react";
import { AnimatePresence, domAnimation, LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { useMemo, useState } from "react";
import { StageGlyph } from "@/components/ui/primitives";
import { journeyEdges, journeyNodes, stages, type JourneyNode, type Stage } from "@/data/journey";
import { site } from "@/data/site";
import { showPlaceholders } from "@/lib/dev";

const COLS = 7;
const ROWS = 5;
const cx = (n: JourneyNode) => ((n.col + 0.5) / COLS) * 100;
const cy = (n: JourneyNode) => ((n.row + 1) / (ROWS + 0.6)) * 100;
const icons: Record<JourneyNode["icon"], LucideIcon> = {
  education: GraduationCap, learning: BookOpen, certificate: Award, foundation: Layers, software: CodeXml, data: Database, skills: Wrench,
  projects: FolderGit2, analytics: ChartColumn, outcomes: Gauge, summary: UserRound, resume: FileText, contact: Mail,
};
const stageOrder: Stage[] = ["source", "process", "insight"];

/** Every node that feeds `id`, plus every node it feeds. */
function lineage(id: string, edges: [string, string][]) {
  const walk = (start: string, from: 0 | 1, to: 0 | 1) => {
    const seen = new Set([start]);
    const queue = [start];
    while (queue.length) {
      const at = queue.pop();
      for (const e of edges)
        if (e[from] === at && !seen.has(e[to])) {
          seen.add(e[to]);
          queue.push(e[to]);
        }
    }
    return seen;
  };
  const up = walk(id, 1, 0);
  const down = walk(id, 0, 1);
  return {
    nodes: new Set([...up, ...down]),
    edge: ([a, b]: [string, string]) => (up.has(a) && up.has(b)) || (down.has(a) && down.has(b)),
  };
}

const parts = [["input", "Input"], ["transformation", "Transformation"], ["output", "Output"]] as const;

function Detail({ node, resume, wide = false }: { node: JourneyNode; resume: boolean; wide?: boolean }) {
  return (
    <>
      {wide && <h3 className="mb-6 text-2xl font-semibold">{node.title}</h3>}
      <dl className={wide ? "grid grid-cols-3 gap-10" : "grid gap-3.5"}>
        {parts.map(([key, label], i) => (
          <div key={key} className={`relative ${wide ? `border-t-2 pt-4 ${i === 1 ? "border-[var(--s-mark)]" : "border-line-strong"}` : "border-l-2 border-[var(--s-mark)] pl-3.5"}`}>
            {wide && i > 0 && <span aria-hidden className="absolute -top-[15px] -left-[39px] grid size-7 place-items-center bg-surface text-[var(--s)]"><ArrowRight size={20} /></span>}
            <dt className="text-sm font-medium text-[var(--s)]">{label}</dt>
            <dd className={`mt-1 text-pretty ${wide ? "text-lg leading-snug" : ""}`}>{node[key]}</dd>
          </div>
        ))}
      </dl>
      {node.needs && <p className="mt-3 text-sm text-muted">Not shown in production yet. {node.needs}.</p>}
      {node.link && <a href={node.link.href} className="text-link mt-4">{node.link.label} <ArrowRight size={16} aria-hidden /></a>}
      {node.action === "resume" && resume && <a href={site.resumePath} download className="text-link mt-4">Download resume <Download size={16} aria-hidden /></a>}
      {node.action === "resume" && !resume && <p className="mt-3 text-sm text-muted">Add the PDF at public{site.resumePath} to enable the download.</p>}
    </>
  );
}

export function Journey({ resume }: { resume: boolean }) {
  const { nodes, edges } = useMemo(() => {
    const nodes = journeyNodes.filter((n) => showPlaceholders || !(n.needs || (n.action === "resume" && !resume)));
    const ids = new Set(nodes.map((n) => n.id));
    return { nodes, edges: journeyEdges.filter(([a, b]) => ids.has(a) && ids.has(b)) };
  }, [resume]);
  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  const [selected, setSelected] = useState("data-engineering");
  const [hovered, setHovered] = useState<string | null>(null);
  const [openMobile, setOpenMobile] = useState<string | null>("data-engineering");
  const focus = hovered ?? selected;
  const lit = useMemo(() => lineage(focus, edges), [focus, edges]);
  const current = byId.get(selected) ?? nodes[0];
  const pipe = ([from, to]: [string, string]) => {
    const a = byId.get(from)!, b = byId.get(to)!;
    const mid = (cx(a) + cx(b)) / 2;
    return a.col === b.col ? `M${cx(a)} ${cy(a)} V${cy(b)}` : `M${cx(a)} ${cy(a)} C${mid} ${cy(a)} ${mid} ${cy(b)} ${cx(b)} ${cy(b)}`;
  };

  return (
    <LazyMotion features={domAnimation} strict>
      {/* Wide screens: stations on one connected pipe */}
      <div data-reveal className="hidden overflow-hidden rounded-xl border border-line bg-surface lg:block">
        <div className="relative h-[29rem]" onPointerLeave={() => setHovered(null)}>
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,var(--bronze-soft)_0%,var(--bronze-soft)_20%,var(--silver-soft)_36%,var(--silver-soft)_50%,var(--gold-soft)_66%,var(--gold-soft)_100%)] opacity-70" />
          <div className="absolute inset-x-0 top-0 grid grid-cols-[2fr_2fr_3fr]">
            {stageOrder.map((s) => (
              <div key={s} data-stage={s} className="flex items-center gap-3 px-6 pt-5">
                <span className="text-[var(--s)]"><StageGlyph stage={s} /></span>
                <p className="font-display text-lg font-semibold">{stages[s].title} <span className="font-normal text-muted">{stages[s].subtitle}</span></p>
              </div>
            ))}
          </div>
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
            {/* Casing first, then the bore, so every junction opens into the next */}
            {edges.map((e) => <path key={e.join()} d={pipe(e)} vectorEffect="non-scaling-stroke" stroke="var(--glass-edge)" strokeWidth="17" />)}
            {edges.map((e) => <path key={e.join()} d={pipe(e)} vectorEffect="non-scaling-stroke" stroke="var(--surface)" strokeWidth="14" />)}
            {edges.map((e) => (
              <g key={e.join()} data-stage={byId.get(e[1])!.stage} className="transition-opacity duration-300" opacity={lit.edge(e) ? 1 : 0}>
                <path d={pipe(e)} vectorEffect="non-scaling-stroke" stroke="var(--s-mark)" strokeOpacity=".28" strokeWidth="14" />
                {lit.edge(e) && <path d={pipe(e)} vectorEffect="non-scaling-stroke" stroke="var(--s)" strokeWidth="5.5" strokeLinecap="round" className="beads" />}
              </g>
            ))}
            {edges.map((e) => <path key={e.join()} d={pipe(e)} vectorEffect="non-scaling-stroke" stroke="var(--glass-shine)" strokeOpacity="var(--glass-hi)" strokeWidth="2" style={{ transform: "translateY(-0.9px)" }} />)}
          </svg>
          {nodes.map((n) => {
            const isLit = lit.nodes.has(n.id);
            const on = selected === n.id;
            const Icon = icons[n.icon];
            return (
              <button
                key={n.id} type="button" data-stage={n.stage} aria-pressed={on} aria-controls="journey-detail"
                onClick={() => setSelected(n.id)} onPointerEnter={() => setHovered(n.id)} onFocus={() => setHovered(n.id)} onBlur={() => setHovered(null)}
                style={{ left: `${cx(n)}%`, width: `${100 / COLS}%`, ...(n.row < 3 ? { bottom: `calc(${100 - cy(n)}% - 2rem)` } : { top: `calc(${cy(n)}% - 2rem)` }) }}
                className={`group absolute flex -translate-x-1/2 items-center gap-2 px-2 text-center focus-visible:outline-none ${n.row < 3 ? "flex-col-reverse" : "flex-col"}`}
              >
                <span className={`grid size-16 place-items-center rounded-full border-[5px] transition-[border-color,background-color,color,box-shadow,scale] duration-300 ease-out group-focus-visible:outline-2 group-focus-visible:outline-offset-3 group-focus-visible:outline-accent ${
                  on ? "scale-110 border-[var(--s-mark)] bg-[var(--s)] text-surface shadow-card" : isLit ? "border-[var(--s-mark)] bg-surface text-[var(--s)] shadow-card group-hover:scale-105" : "border-line bg-surface text-muted"
                } ${n.needs ? "border-dashed" : ""}`}><Icon size={24} strokeWidth={1.75} aria-hidden /></span>
                <span className={`rounded-md px-1.5 text-[0.9375rem] leading-tight font-medium text-balance transition-colors duration-300 ${on ? "font-semibold text-ink" : isLit ? "text-ink" : "text-muted"}`}>{n.label}</span>
              </button>
            );
          })}
        </div>
        <div id="journey-detail" data-stage={current.stage} aria-live="polite" className="min-h-68 border-t border-line px-8 py-8">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={current.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}>
              <Detail node={current} resume={resume} wide />
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Small screens: the same nodes, flowing downward */}
      <div className="lg:hidden">
        {stageOrder.map((s, i) => (
          <div key={s} data-stage={s} data-reveal className="relative pb-8 pl-9 last:pb-0">
            <span aria-hidden className={`absolute top-3 left-[6px] w-2 border-x border-[var(--glass-edge)] bg-[color-mix(in_srgb,var(--s-mark)_35%,var(--bg))] ${i === 2 ? "bottom-7" : "-bottom-3"}`} />
            <span className="absolute top-0.5 left-0 bg-bg py-1 text-[var(--s)]"><StageGlyph stage={s} /></span>
            <p className="font-display text-xl font-semibold">{stages[s].title} <span className="font-normal text-muted">{stages[s].subtitle}</span></p>
            <ul className="mt-4 grid gap-2.5">
              {nodes.filter((n) => n.stage === s).sort((a, b) => a.col - b.col || a.row - b.row).map((n) => {
                const open = openMobile === n.id;
                return (
                  <li key={n.id} className="relative">
                    <span aria-hidden className={`absolute top-[21px] -left-[33px] size-3.5 rounded-full border-2 border-[var(--s-mark)] transition-colors duration-300 ${open ? "bg-[var(--s-mark)]" : "bg-bg"}`} />
                    <span aria-hidden className="absolute top-[27px] -left-[19px] h-0.5 w-[19px] bg-[var(--s-mark)] opacity-60" />
                    <div className={`rounded-[0.6rem] border bg-surface transition-colors duration-300 ${open ? "border-[var(--s-mark)]" : "border-line"} ${n.needs ? "border-dashed" : ""}`}>
                      <button type="button" aria-expanded={open} aria-controls={`j-${n.id}`} onClick={() => setOpenMobile(open ? null : n.id)} className="flex min-h-14 w-full items-center justify-between gap-3 px-4 text-left font-medium">
                        {n.label}
                        <ChevronDown size={18} aria-hidden className={`shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                      </button>
                      <div id={`j-${n.id}`} className="fold" data-open={open}>
                        <div><div className="px-4 pt-1 pb-4"><Detail node={n} resume={resume} /></div></div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </LazyMotion>
  );
}
