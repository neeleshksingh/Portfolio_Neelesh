"use client";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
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
const cy = (n: JourneyNode) => ((n.row + 0.5) / ROWS) * 100;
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

function Detail({ node, resume }: { node: JourneyNode; resume: boolean }) {
  return (
    <div className="grid gap-x-12 gap-y-4 md:grid-cols-[1.4fr_1fr]">
      <div>
        <h3 className="text-xl font-semibold md:text-2xl">{node.title}</h3>
        <p className="mt-2 max-w-[60ch] text-muted">{node.body}</p>
        {node.needs && <p className="mt-3 text-sm text-muted">Not shown in production yet. {node.needs}.</p>}
        {node.link && (
          <a href={node.link.href} className="text-link mt-2">{node.link.label} <ArrowRight size={16} aria-hidden /></a>
        )}
        {node.action === "resume" && resume && (
          <a href={site.resumePath} download className="text-link mt-2">Download resume <Download size={16} aria-hidden /></a>
        )}
        {node.action === "resume" && !resume && <p className="mt-3 text-sm text-muted">Add the PDF at public{site.resumePath} to enable the download.</p>}
      </div>
      {!!node.items?.length && (
        <ul className="divide-y divide-line self-start border-y border-line">
          {node.items.map((i) => <li key={i} className="py-2">{i}</li>)}
        </ul>
      )}
    </div>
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
  const [openMobile, setOpenMobile] = useState<string | null>("experience");
  const focus = hovered ?? selected;
  const lit = useMemo(() => lineage(focus, edges), [focus, edges]);
  const current = byId.get(selected) ?? nodes[0];

  return (
    <LazyMotion features={domAnimation} strict>
      {/* Wide screens: a lineage graph */}
      <div data-reveal className="hidden lg:block">
        <div className="grid grid-cols-[2fr_2fr_3fr]">
          {stageOrder.map((s) => (
            <div key={s} data-stage={s} className="flex items-center gap-3 border-t-2 border-[var(--s-mark)] py-4 pl-3">
              <span className="text-[var(--s)]"><StageGlyph stage={s} /></span>
              <p className="font-display text-lg font-semibold">{stages[s].title} <span className="font-normal text-muted">{stages[s].subtitle}</span></p>
            </div>
          ))}
        </div>
        <div className="relative h-[25rem]" onPointerLeave={() => setHovered(null)}>
          <div aria-hidden className="absolute inset-0 grid grid-cols-[2fr_2fr_3fr]">
            {stageOrder.map((s) => <div key={s} data-stage={s} className="bg-[var(--s-soft)] opacity-55" />)}
          </div>
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
            {edges.map((edge) => {
              const a = byId.get(edge[0])!, b = byId.get(edge[1])!;
              const mid = (cx(a) + cx(b)) / 2;
              const d = `M${cx(a)} ${cy(a)} C${mid} ${cy(a)} ${mid} ${cy(b)} ${cx(b)} ${cy(b)}`;
              const on = lit.edge(edge);
              return (
                <g key={edge.join()} data-stage={b.stage} fill="none">
                  <path d={d} vectorEffect="non-scaling-stroke" stroke="var(--line-strong)" strokeWidth="1" opacity={on ? 0 : 0.55} />
                  <path d={d} vectorEffect="non-scaling-stroke" stroke="var(--s-mark)" strokeWidth="2" className="transition-opacity duration-300" opacity={on ? 0.45 : 0} />
                  {on && <path d={d} vectorEffect="non-scaling-stroke" stroke="var(--s)" strokeWidth="3" strokeLinecap="round" className="flow" />}
                </g>
              );
            })}
          </svg>
          {nodes.map((n) => {
            const isLit = lit.nodes.has(n.id);
            const on = selected === n.id;
            return (
              <button
                key={n.id}
                type="button"
                data-stage={n.stage}
                aria-pressed={on}
                aria-controls="journey-detail"
                onClick={() => setSelected(n.id)}
                onPointerEnter={() => setHovered(n.id)}
                onFocus={() => setHovered(n.id)}
                onBlur={() => setHovered(null)}
                style={{ left: `${cx(n)}%`, top: `${cy(n)}%`, width: `calc(${100 / COLS}% - 26px)` }}
                className={`absolute flex min-h-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[0.6rem] border px-2 py-2 text-center text-[0.9375rem] leading-tight font-medium transition-[border-color,box-shadow,color,background-color] duration-300 ${
                  on ? "border-[var(--s)] bg-[var(--s)] text-bg shadow-card" : isLit ? "border-[var(--s-mark)] bg-surface text-ink shadow-card" : "border-line bg-surface text-muted"
                } ${n.needs ? "border-dashed" : ""}`}
              >
                {n.label}
              </button>
            );
          })}
        </div>
        <div id="journey-detail" aria-live="polite" className="min-h-60 border-b border-line bg-surface px-8 py-8">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={current.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}>
              <Detail node={current} resume={resume} />
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Small screens: the same nodes, flowing downward */}
      <div className="lg:hidden">
        {stageOrder.map((s, i) => (
          <div key={s} data-stage={s} data-reveal className="relative pb-8 pl-9 last:pb-0">
            <span aria-hidden className={`absolute top-3 left-[9px] w-0.5 bg-[var(--s-mark)] opacity-60 ${i === 2 ? "bottom-7" : "-bottom-3"}`} />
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
