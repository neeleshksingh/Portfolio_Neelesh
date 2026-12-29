"use client";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";
import { useId, useState } from "react";
import type { ArchitectureNode } from "@/data/architecture";
import { useInViewOnce } from "@/hooks/use-in-view";
import { useMedia } from "@/hooks/use-media";

const FlowCanvas = dynamic(() => import("./flow-canvas"), { ssr: false });

function Info({ node }: { node: ArchitectureNode }) {
  return (
    <>
      <p>{node.does}</p>
      <h4 className="mt-5 font-semibold">Why {node.name}</h4>
      <p className="mt-1 text-muted">{node.why}</p>
      <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-line py-4">
        <div><dt className="text-sm text-muted">Input</dt><dd className="mt-0.5 font-medium">{node.input}</dd></div>
        <div><dt className="text-sm text-muted">Output</dt><dd className="mt-0.5 font-medium">{node.output}</dd></div>
      </dl>
      {node.record && <figure className="mt-5">
        <figcaption className="text-sm text-muted">The same change at this step (illustrative)</figcaption>
        <pre tabIndex={0} aria-label={`Illustrative record at ${node.name}`} className="mt-2 rounded-lg bg-sunken p-4">{node.record}</pre>
      </figure>}
    </>
  );
}

export function Explorer({ nodes, label }: { nodes: ArchitectureNode[]; label: string }) {
  const last = nodes.length - 1;
  const uid = useId();
  const [selected, setSelected] = useState(2);
  const [openMobile, setOpenMobile] = useState<number | null>(2);
  const wide = useMedia("(min-width: 64rem)");
  const [ref, near] = useInViewOnce<HTMLDivElement>("600px");
  const node = nodes[selected];

  return (
    <div ref={ref}>
      <div data-reveal className="hidden overflow-hidden rounded-xl border border-line bg-surface lg:grid lg:grid-cols-[1fr_23rem] xl:grid-cols-[1fr_26rem]">
        <div className="flex flex-col p-6">
          <div className="min-h-[26rem] flex-1">{wide && near && <FlowCanvas steps={nodes} label={label} selected={selected} onSelect={setSelected} />}</div>
          <div className="mt-4 flex items-center gap-3 border-t border-line pt-5">
            <button type="button" className="btn-line w-[2.875rem] !px-0 disabled:opacity-40" aria-label="Previous step" disabled={selected === 0} onClick={() => setSelected(selected - 1)}><ArrowLeft size={18} /></button>
            <button type="button" className="btn-line w-[2.875rem] !px-0 disabled:opacity-40" aria-label="Next step" disabled={selected === last} onClick={() => setSelected(selected + 1)}><ArrowRight size={18} /></button>
            <p className="text-muted">Step {selected + 1} of {nodes.length}. Select a component, or follow the change through.</p>
          </div>
        </div>
        <div aria-live="polite" className={`${nodes[0].record ? "min-h-[43rem]" : "min-h-[30rem]"} border-l border-line p-7`}>
          <div key={node.id} className="enter">
            <h3 className="text-2xl font-semibold">{node.name}</h3>
            <p className="mt-1 mb-4 text-muted">{node.role}</p>
            <Info node={node} />
          </div>
        </div>
      </div>

      <ol className="lg:hidden">
        {nodes.map((n, i) => {
          const open = openMobile === i;
          return (
            <li key={n.id} data-reveal className="relative pb-2.5 pl-8">
              {i < last && <span aria-hidden className="absolute top-7 -bottom-7 left-[6px] w-0.5 bg-[var(--mark-gold)] opacity-60" />}
              <span aria-hidden className={`absolute top-[25px] left-0 size-3.5 rounded-full border-2 border-[var(--mark-gold)] transition-colors duration-300 ${open ? "bg-[var(--mark-gold)]" : "bg-bg"}`} />
              <div className={`rounded-[0.6rem] border bg-surface transition-colors duration-300 ${open ? "border-line-strong" : "border-line"}`}>
                <h3 className="font-sans tracking-normal">
                  <button type="button" aria-expanded={open} aria-controls={`${uid}-${n.id}`} onClick={() => setOpenMobile(open ? null : i)} className="flex min-h-16 w-full items-center justify-between gap-3 px-4 py-2.5 text-left">
                    <span><span className="block font-semibold">{n.name}</span><span className="mt-1 block text-sm text-muted">{n.role}</span></span>
                    <ChevronDown size={18} aria-hidden className={`shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                <div id={`${uid}-${n.id}`} className="fold" data-open={open}><div><div className="px-4 pt-1 pb-5"><Info node={n} /></div></div></div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
