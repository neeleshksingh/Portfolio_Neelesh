"use client";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";
import { useId, useState } from "react";
import { TechLogo } from "@/components/ui/tech-logo";
import { kinds, type Architecture, type ArchitectureNode, type Kind } from "@/data/architecture";
import { useInViewOnce } from "@/hooks/use-in-view";
import { useMedia } from "@/hooks/use-media";

const FlowCanvas = dynamic(() => import("./flow-canvas"), { ssr: false });

function InOut({ node }: { node: ArchitectureNode }) {
  const cell = "flex-1 rounded-lg px-4 py-3";
  return (
    <dl className="flex items-center gap-2.5">
      <div className={`${cell} bg-sunken`}><dt className="text-sm text-muted">Input</dt><dd className="mt-0.5 leading-snug font-medium">{node.input}</dd></div>
      <ArrowRight size={20} aria-hidden className="shrink-0 text-[var(--k)]" />
      <div className={`${cell} bg-[color-mix(in_srgb,var(--k)_16%,var(--surface))]`}><dt className="text-sm text-muted">Output</dt><dd className="mt-0.5 leading-snug font-medium">{node.output}</dd></div>
    </dl>
  );
}
const Fact = ({ title, children }: { title: string; children: string }) => <div><h4 className="font-semibold">{title}</h4><p className="mt-1 text-pretty text-muted">{children}</p></div>;
const Sample = ({ node }: { node: ArchitectureNode }) => (
  <figure>
    <figcaption className="text-sm text-muted">The same change at this step (illustrative)</figcaption>
    <pre tabIndex={0} aria-label={`Illustrative record at ${node.name}`} className="mt-2 rounded-lg bg-sunken p-4">{node.record}</pre>
  </figure>
);

export function Explorer({ architecture: { steps, platform, label, perRow } }: { architecture: Architecture }) {
  const uid = useId();
  const all = [...steps, ...platform];
  const start = Math.max(0, steps.findIndex((s) => s.id === "silver" || s.id === "debezium"));
  const [selected, setSelected] = useState(steps[start].id);
  const [openMobile, setOpenMobile] = useState<string | null>(steps[start].id);
  const wide = useMedia("(min-width: 64rem)");
  const [ref, near] = useInViewOnce<HTMLDivElement>("600px");
  const at = all.findIndex((n) => n.id === selected);
  const node = all[at];
  const onPlatform = at >= steps.length;
  const used = [...new Set(steps.map((s) => s.kind))] as Kind[];

  return (
    <div ref={ref}>
      <div data-reveal className="hidden overflow-hidden rounded-xl border border-line lg:block">
        <div className="bg-[radial-gradient(var(--line)_1.2px,transparent_1.2px)] bg-size-[22px_22px] px-6 pt-5 pb-6">
          <ul aria-label="Colour key" className="mb-4 flex gap-6 text-sm text-muted">
            {used.map((k) => <li key={k} data-kind={k} className="flex items-center gap-2"><span aria-hidden className="h-1 w-5 rounded bg-[var(--k)]" />{kinds[k]}</li>)}
          </ul>
          <div className={steps.length > perRow ? "h-[21.5rem]" : "h-[10.5rem]"}>
            {wide && near && <FlowCanvas steps={steps} label={label} perRow={perRow} selected={selected} reached={onPlatform ? steps.length : at} onSelect={setSelected} />}
          </div>
          {platform.length > 0 && (
            <div className="relative mt-3 rounded-xl border border-dashed border-line-strong px-4 pt-6 pb-4">
              <p className="absolute -top-3 left-4 bg-bg px-2 text-sm font-medium text-muted">Supporting platform, not steps in the flow</p>
              <div className="grid grid-cols-4 gap-3">
                {platform.map((n) => (
                  <button key={n.id} type="button" aria-pressed={selected === n.id} data-kind="platform" onClick={() => setSelected(n.id)}
                    className="flex items-center gap-3.5 rounded-xl border border-line bg-surface px-4 py-3 text-left transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-card aria-pressed:border-[var(--k)] aria-pressed:ring-2 aria-pressed:ring-[var(--k)]">
                    <TechLogo logo={n.logo} size={28} />
                    <span><span className="block leading-tight font-semibold">{n.name}</span><span className="mt-0.5 block text-sm text-muted">{n.role}</span></span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <div data-kind={node.kind} className="border-t border-line bg-surface">
          <div aria-live="polite" className="min-h-[19.5rem] px-8 pt-7 pb-6">
            <div key={node.id} className="enter grid grid-cols-[1fr_1fr_1fr] gap-x-10">
              <div>
                <div className="flex items-center gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-xl border border-line bg-bg"><TechLogo logo={node.logo} size={32} /></span>
                  <div><h3 className="text-2xl font-semibold">{node.name}</h3><p className="mt-0.5 text-muted">{kinds[node.kind]}. {node.role}</p></div>
                </div>
                <p className="mt-4 text-lg leading-snug text-pretty">{node.does}</p>
                {!node.record && <div className="mt-5"><InOut node={node} /></div>}
              </div>
              <div className="grid content-start gap-5"><Fact title={`Why ${node.name}`}>{node.why}</Fact><Fact title="Engineering challenge">{node.challenge}</Fact>{node.record && <Fact title="In this project">{node.project}</Fact>}</div>
              <div className="grid min-w-0 content-start gap-5">{node.record ? <><InOut node={node} /><Sample node={node} /></> : <Fact title="In this project">{node.project}</Fact>}</div>
            </div>
          </div>
          <div className="flex items-center gap-3 border-t border-line px-8 py-4">
            <button type="button" className="btn-line w-[2.875rem] !px-0 disabled:opacity-40" aria-label="Previous component" disabled={at === 0} onClick={() => setSelected(all[at - 1].id)}><ArrowLeft size={18} /></button>
            <button type="button" className="btn-line w-[2.875rem] !px-0 disabled:opacity-40" aria-label="Next component" disabled={at === all.length - 1} onClick={() => setSelected(all[at + 1].id)}><ArrowRight size={18} /></button>
            <p className="text-muted">{onPlatform ? `Platform ${at - steps.length + 1} of ${platform.length}` : `Step ${at + 1} of ${steps.length}`}. A map of a finished project, not a live system.</p>
          </div>
        </div>
      </div>

      <ol className="lg:hidden">
        {all.map((n, i) => {
          const open = openMobile === n.id;
          const isStep = i < steps.length;
          return (
            <li key={n.id} data-reveal data-kind={n.kind} className={`relative pb-2.5 ${isStep ? "pl-8" : ""}`}>
              {i === steps.length && <p className="pt-5 pb-3 font-medium text-muted">Supporting platform, not steps in the flow</p>}
              {i < steps.length - 1 && <span aria-hidden className="absolute top-9 -bottom-9 left-[3px] w-2 border-x border-[var(--glass-edge)] bg-[color-mix(in_srgb,var(--mark-gold)_30%,var(--bg))]" />}
              {isStep && <span aria-hidden className={`absolute top-[27px] left-0 size-3.5 rounded-full border-2 border-[var(--k)] transition-colors duration-300 ${open ? "bg-[var(--k)]" : "bg-bg"}`} />}
              <div className={`rounded-[0.6rem] border bg-surface transition-colors duration-300 ${open ? "border-[var(--k)]" : "border-line"}`}>
                <h3 className="font-sans tracking-normal">
                  <button type="button" aria-expanded={open} aria-controls={`${uid}-${n.id}`} onClick={() => setOpenMobile(open ? null : n.id)} className="flex min-h-[4.25rem] w-full items-center gap-3.5 px-4 py-2.5 text-left">
                    <TechLogo logo={n.logo} size={28} />
                    <span className="flex-1"><span className="block font-semibold">{n.name}</span><span className="mt-1 block text-sm text-muted">{kinds[n.kind]}. {n.role}</span></span>
                    <ChevronDown size={18} aria-hidden className={`shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                <div id={`${uid}-${n.id}`} className="fold" data-open={open}>
                  <div><div className="grid grid-cols-[minmax(0,1fr)] gap-5 px-4 pt-1 pb-5"><p>{n.does}</p><InOut node={n} /><Fact title={`Why ${n.name}`}>{n.why}</Fact><Fact title="Engineering challenge">{n.challenge}</Fact><Fact title="In this project">{n.project}</Fact>{n.record && <Sample node={n} />}</div></div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-2 text-sm text-muted lg:hidden">A map of a finished project, not a live system.</p>
    </div>
  );
}
