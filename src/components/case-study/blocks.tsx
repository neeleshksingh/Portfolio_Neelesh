import { ArrowRight, ArrowUpRight, Check, CircleDashed, Play, X } from "lucide-react";
import { Explorer } from "@/components/architecture/explorer";
import { Analytics } from "@/components/analytics/analytics";
import { bankingArchitecture, universityArchitecture } from "@/data/architecture";
import type { Block } from "@/data/case-studies/types";
import { RecordLab } from "./record-lab";
import { SchemaMap } from "./schema-map";
import { Shots } from "./shots";

const statuses = {
  live: { label: "Run live", Icon: Play },
  unit: { label: "Unit tested", Icon: Check },
  designed: { label: "Designed, not tested", Icon: CircleDashed },
  gap: { label: "Not handled", Icon: X },
};

function Visual({ id }: { id: Extract<Block, { kind: "visual" }>["id"] }) {
  switch (id) {
    case "banking-map": return <Explorer architecture={bankingArchitecture} />;
    case "university-map": return <Explorer architecture={universityArchitecture} />;
    case "record-lab": return <RecordLab />;
    case "schema": return <SchemaMap />;
    case "analysis": return <Analytics project="ecommerce-sales-analytics" />;
  }
}

export function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "text":
      return <div className="max-w-[64ch] space-y-4 text-lg leading-relaxed text-pretty">{block.body.map((p) => <p key={p}>{p}</p>)}</div>;
    case "points":
      return (
        <dl className="grid gap-x-10 border-b border-line sm:grid-cols-2">
          {block.items.map((h) => <div key={h.title} className="border-t border-line py-5"><dt className="text-lg leading-snug font-semibold">{h.title}</dt><dd className="mt-1.5 text-muted">{h.body}</dd></div>)}
        </dl>
      );
    case "decisions":
      return (
        <ul className="grid gap-4">
          {block.items.map((d) => (
            <li key={d.title} className="grid gap-x-8 gap-y-4 rounded-xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-card md:grid-cols-[1.7fr_1fr]">
              <div><h3 className="text-xl font-semibold">{d.title}</h3><p className="mt-2 text-muted">{d.why}</p></div>
              <div className="border-line max-md:border-t max-md:pt-4 md:border-l md:pl-6"><h4 className="font-medium">Trade-off</h4><p className="mt-1 text-muted">{d.cost}</p></div>
            </li>
          ))}
        </ul>
      );
    case "stats":
      return (
        <dl className="flex flex-wrap gap-x-14 gap-y-8">
          {block.items.map((s) => (
            <div key={s.label} className="flex max-w-60 flex-col">
              <dt className="order-2 mt-2 font-medium">{s.label}</dt>
              <dd className="order-1 font-display text-5xl leading-none font-semibold tracking-tight text-gold">{s.value}</dd>
              {s.note && <dd className="order-3 mt-0.5 text-[0.9375rem] text-muted">{s.note}</dd>}
            </div>
          ))}
        </dl>
      );
    case "flow":
      return (
        <ol>
          {block.steps.map((s, i) => (
            <li key={s.name} data-stage={s.stage} className="relative grid gap-x-6 pb-7 pl-9 last:pb-0 sm:grid-cols-[9rem_1fr]">
              {i < block.steps.length - 1 && <svg aria-hidden className="absolute top-5 left-[5px] h-full w-1"><path d="M2 0V400" stroke="var(--s-mark)" strokeOpacity=".35" strokeWidth="2" /><path d="M2 0V400" stroke="var(--s-mark)" strokeWidth="3" strokeLinecap="round" className="flow" /></svg>}
              <span aria-hidden className="absolute top-1.5 left-0 size-3.5 rounded-full border-2 border-[var(--s-mark)] bg-[var(--s-soft)]" />
              <h3 className="font-sans text-lg leading-snug font-semibold tracking-normal">{s.name}</h3>
              <p className="text-muted">{s.detail}</p>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div tabIndex={0} role="region" aria-label={block.caption} className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full text-left">
            <caption className="px-5 pt-4 pb-2 text-left text-muted">{block.caption}</caption>
            <thead><tr>{block.head.map((h, i) => <th key={h} scope="col" className={`px-3 py-2.5 font-semibold first:pl-5 last:pr-5 ${block.numeric?.includes(i) ? "text-right" : ""}`}>{h}</th>)}</tr></thead>
            <tbody>
              {block.rows.map((r) => (
                <tr key={r[0]} className="border-t border-line">
                  {r.map((c, i) => i === 0
                    ? <th key={i} scope="row" className={`px-3 py-3 pl-5 font-normal ${/^[a-z]+_/.test(c) ? "font-mono text-sm break-all" : ""}`}>{c}</th>
                    : <td key={i} className={`px-3 py-3 last:pr-5 ${block.numeric?.includes(i) ? "text-right font-medium tabular-nums" : ""}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "compare":
      return (
        <div>
          <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-xl border border-[var(--mark-bronze)] bg-bronze-soft p-6"><h3 className="text-lg font-semibold">{block.before.title}</h3><p className="mt-1.5">{block.before.body}</p></div>
            <ArrowRight aria-hidden className="size-6 self-center justify-self-center text-muted max-md:rotate-90" />
            <div className="rounded-xl border border-[var(--mark-gold)] bg-gold-soft p-6"><h3 className="text-lg font-semibold">{block.after.title}</h3><p className="mt-1.5">{block.after.body}</p></div>
          </div>
          {block.note && <p className="mt-3 text-muted">{block.note}</p>}
        </div>
      );
    case "fixes":
      return (
        <div>
          <h3 className="mb-4 text-xl font-semibold">Problems I had to fix</h3>
          <ul className="border-b border-line">
            {block.items.map((f) => (
              <li key={f.symptom} className="grid gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-[1fr_1.4fr]">
                <p className="font-semibold">{f.symptom}</p>
                <p className="text-muted">{f.cause} <span className="text-ink">{f.fix}</span></p>
              </li>
            ))}
          </ul>
        </div>
      );
    case "checks":
      return (
        <ul className="border-b border-line">
          {block.items.map((c) => {
            const { label, Icon } = statuses[c.status];
            return (
              <li key={c.failure} className="grid gap-x-8 gap-y-1.5 border-t border-line py-5 md:grid-cols-[1fr_1.35fr_11rem]">
                <h3 className="font-sans text-base leading-normal font-semibold tracking-normal">{c.failure}</h3>
                <p className="text-muted">{c.handling}</p>
                <p>
                  <span className={`flex items-center gap-2 font-medium ${c.status === "designed" || c.status === "gap" ? "text-muted" : ""}`}><Icon size={16} aria-hidden className="shrink-0" /> {label}</span>
                  {c.href && <a href={c.href} className="text-link mt-1">{c.status === "live" ? "See the steps" : "See the test"} <ArrowUpRight size={15} aria-hidden /><span className="sr-only">for: {c.failure}</span></a>}
                </p>
              </li>
            );
          })}
        </ul>
      );
    case "code":
      return <figure><figcaption className="mb-2 text-muted">{block.caption}</figcaption><pre tabIndex={0} aria-label={block.caption} className="rounded-xl border border-line bg-sunken p-5">{block.code}</pre></figure>;
    case "shots":
      return <Shots items={block.items} />;
    case "visual":
      return <Visual id={block.id} />;
  }
}
