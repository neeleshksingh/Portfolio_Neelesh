"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { schemaLinks, schemaTables } from "@/data/case-studies/ecommerce";
import { useInViewOnce } from "@/hooks/use-in-view";
import { useMedia } from "@/hooks/use-media";

const SchemaCanvas = dynamic(() => import("./schema-canvas"), { ssr: false });
const byId = new Map(schemaTables.map((t) => [t.id, t]));

export function SchemaMap() {
  const [selected, setSelected] = useState("order_items");
  const wide = useMedia("(min-width: 64rem)");
  const [ref, near] = useInViewOnce<HTMLDivElement>("600px");
  const table = byId.get(selected)!;
  const parents = schemaLinks.filter(([, c]) => c === selected).map(([p]) => byId.get(p)!.name);
  const children = schemaLinks.filter(([p]) => p === selected).map(([, c]) => byId.get(c)!.name);
  return (
    <div ref={ref} data-reveal className="grid overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-[1fr_23rem]">
      <div className="hidden h-[34rem] p-6 lg:block">{wide && near && <SchemaCanvas selected={selected} onSelect={setSelected} />}</div>
      <div role="group" aria-label="Choose a table" className="flex flex-wrap gap-2 border-b border-line p-4 lg:hidden">
        {schemaTables.map((t) => <button key={t.id} type="button" className="pill font-mono !text-sm" aria-pressed={t.id === selected} onClick={() => setSelected(t.id)}>{t.name}</button>)}
      </div>
      <div aria-live="polite" className="border-line p-5 md:p-7 lg:min-h-[34rem] lg:border-l">
        <div key={selected} className="enter">
          <h3 className="text-2xl font-semibold break-words">{table.name}</h3>
          <p className="mt-1 text-muted">{table.rows} rows</p>
          <p className="mt-3">{table.note}</p>
          <ul className="mt-4 divide-y divide-line border-y border-line font-mono text-[0.8125rem]">
            {table.columns.map((c) => <li key={c.name} className="flex justify-between gap-3 py-1.5"><span className="break-all">{c.name}</span>{c.key && <span className="shrink-0 text-gold">{c.key}</span>}</li>)}
          </ul>
          {!!parents.length && <p className="mt-4 text-muted">Refers to {parents.join(", ")}</p>}
          {!!children.length && <p className="mt-1.5 text-muted">Used by {children.join(", ")}</p>}
        </div>
      </div>
    </div>
  );
}
