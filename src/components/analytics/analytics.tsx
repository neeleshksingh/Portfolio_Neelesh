"use client";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { show, sources, studies, type Study } from "@/data/analytics";
import { useInViewOnce } from "@/hooks/use-in-view";

const StudyChart = dynamic(() => import("./study-chart"), { ssr: false });
const keywords = /\b(select|from|where|group by|order by|sum|count|floor|extract|date_trunc|round|avg|min|rank|limit|join|using|and|is not null|case|when|then|else|end|over|as|desc|hour)\b/g;

function Sql({ code }: { code: string }) {
  return (
    <details className="group mt-6 border-t border-line pt-2">
      <summary className="flex min-h-11 list-none items-center gap-2 font-medium [&::-webkit-details-marker]:hidden">The query behind it <ChevronDown size={17} aria-hidden className="transition-transform duration-300 group-open:rotate-180" /></summary>
      <pre tabIndex={0} aria-label="SQL query" className="mt-2 rounded-lg bg-sunken p-5">
        {code.split(keywords).map((part, i) => (i % 2 ? <span key={i} className="font-semibold text-accent">{part}</span> : part))}
      </pre>
    </details>
  );
}

/** Without `project`, every study is shown. Inside a case study, only its own, with the query available. */
export function Analytics({ project }: { project?: Study["project"] }) {
  const list = project ? studies.filter((s) => s.project === project) : studies;
  const [id, setId] = useState(list[0].id);
  const [table, setTable] = useState(false);
  const [ref, near] = useInViewOnce<HTMLDivElement>("500px");
  const study = list.find((s) => s.id === id)!;
  return (
    <div ref={ref} data-reveal className="grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <div role="group" aria-label="Choose a question" className="grid content-start gap-7">
        {sources.filter((s) => !project || s.project === project).map((s) => (
          <div key={s.project}>
            {!project && <p className="mb-1 flex justify-between gap-3 text-[0.9375rem]"><span className="font-semibold">{s.label}</span><span className="text-muted">{s.note}</span></p>}
            {list.filter((x) => x.project === s.project).map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} className="group relative block w-full border-t border-line py-3.5 pr-4 text-left text-[1.0625rem] leading-snug text-pretty text-muted transition-colors last:border-b hover:text-ink aria-pressed:text-ink">
                <span aria-hidden className="absolute top-3.5 bottom-3.5 left-0 w-1 origin-center scale-y-0 rounded bg-[var(--mark-gold)] transition-transform duration-300 ease-out group-aria-pressed:scale-y-100" />
                <span className="block transition-transform duration-300 ease-out group-aria-pressed:translate-x-4 group-aria-pressed:[text-shadow:0_0_0_currentColor]">{x.question}</span>
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="min-w-0">
        <div aria-live="polite" key={study.id} className="enter">
          <h3 className="max-w-[26ch] text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.15] font-semibold">{study.finding}</h3>
        </div>
        <div className="mt-7 rounded-xl border border-line bg-surface p-5 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[0.9375rem] text-muted">{study.columns[1]}, by {study.columns[0].toLowerCase()}</p>
            <div role="group" aria-label="Result view" className="flex gap-2">
              <button type="button" className="pill" aria-pressed={!table} onClick={() => setTable(false)}>Chart</button>
              <button type="button" className="pill" aria-pressed={table} onClick={() => setTable(true)}>Table</button>
            </div>
          </div>
          <div className="mt-5 h-72" key={`${id}${table}`}>
            {table ? (
              <div tabIndex={0} role="region" aria-label="Result table" className="enter h-full overflow-y-auto">
                <table className="w-full max-w-md text-left">
                  <thead className="sticky top-0 bg-surface text-sm text-muted"><tr><th scope="col" className="py-1.5 font-medium">{study.columns[0]}</th><th scope="col" className="py-1.5 text-right font-medium">{study.columns[1]}</th></tr></thead>
                  <tbody>{study.rows.map((r) => <tr key={r.label} className="border-t border-line"><td className="py-1.5">{r.label}</td><td className="py-1.5 text-right tabular-nums">{show(study, r.value)}</td></tr>)}</tbody>
                </table>
              </div>
            ) : near ? <StudyChart study={study} /> : null}
          </div>
        </div>
        <div key={`${study.id}-notes`} className="enter mt-7 grid gap-x-12 gap-y-6 md:grid-cols-[1.15fr_1fr]">
          <div><h4 className="text-lg font-semibold">What it means</h4><p className="mt-1.5 text-lg leading-relaxed text-pretty">{study.means}</p></div>
          <div>
            <h4 className="text-lg font-semibold">How it was worked out</h4>
            <p className="mt-1.5 text-pretty text-muted">{study.method}</p>
            {!project && <Link href={`/projects/${study.project}#${study.section}`} className="text-link mt-1">Explore methodology <ArrowUpRight size={16} aria-hidden /></Link>}
          </div>
        </div>
        {project && study.sql && <Sql key={`${study.id}-sql`} code={study.sql} />}
      </div>
    </div>
  );
}
