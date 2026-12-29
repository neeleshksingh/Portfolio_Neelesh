"use client";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { show, studies } from "@/data/analytics";
import { useInViewOnce } from "@/hooks/use-in-view";

const StudyChart = dynamic(() => import("./study-chart"), { ssr: false });
const keywords = /\b(select|from|where|group by|order by|sum|count|floor|extract|date_trunc|round|avg|min|rank|limit|join|using|and|is not null|case|when|then|else|end|over|as|desc|hour)\b/g;

function Sql({ code }: { code: string }) {
  return (
    <pre tabIndex={0} aria-label="SQL query" className="h-full rounded-lg bg-sunken p-5">
      {code.split(keywords).map((part, i) => (i % 2 ? <span key={i} className="font-semibold text-accent">{part}</span> : part))}
    </pre>
  );
}

export function Analytics({ linked = true }: { linked?: boolean }) {
  const [id, setId] = useState(studies[0].id);
  const [table, setTable] = useState(false);
  const [ref, near] = useInViewOnce<HTMLDivElement>("500px");
  const study = studies.find((s) => s.id === id)!;
  return (
    <div ref={ref}>
      <div data-reveal className="grid gap-x-10 gap-y-8 lg:grid-cols-[20rem_1fr]">
        <div>
          <div role="group" aria-label="Choose a question" className="border-b border-line">
            {studies.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === id} onClick={() => setId(s.id)} className="group block w-full border-t border-line py-5 text-left text-lg leading-snug font-medium text-pretty text-muted transition-colors hover:text-ink aria-pressed:text-ink">
                <span className="block transition-transform duration-300 ease-out group-aria-pressed:translate-x-4 group-aria-pressed:[text-shadow:0_0_0_currentColor]">{s.question}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 text-[0.9375rem]">
            <h3 className="font-sans font-semibold tracking-normal">The dataset</h3>
            <p className="mt-1.5 text-muted">Olist, a public dataset of 99,441 orders placed in Brazil between 2016 and 2018. The questions come from my e-commerce project. The queries ran in DuckDB on its CSV files.</p>
            {linked && <Link href="/projects/ecommerce-sales-analytics" className="text-link mt-2">See the database behind it <ArrowRight size={16} aria-hidden /></Link>}
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-line bg-surface p-5 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div aria-live="polite" className="max-w-xl">
              <h3 className="text-2xl leading-snug font-semibold">{study.finding}</h3>
              <p className="mt-2 text-sm text-muted">{study.columns[1]}. {study.note}</p>
            </div>
            <div role="group" aria-label="Result view" className="flex gap-2">
              <button type="button" className="pill" aria-pressed={!table} onClick={() => setTable(false)}>Chart</button>
              <button type="button" className="pill" aria-pressed={table} onClick={() => setTable(true)}>Table</button>
            </div>
          </div>
          <div className="mt-6 h-72" key={`${id}${table}`}>
            {table ? (
              <div tabIndex={0} role="region" aria-label="Result table" className="enter h-full overflow-y-auto">
                <table className="w-full max-w-md text-left">
                  <thead className="sticky top-0 bg-surface text-sm text-muted"><tr><th scope="col" className="py-1.5 font-medium">{study.columns[0]}</th><th scope="col" className="py-1.5 text-right font-medium">{study.columns[1]}</th></tr></thead>
                  <tbody>{study.rows.map((r) => <tr key={r.label} className="border-t border-line"><td className="py-1.5">{r.label}</td><td className="py-1.5 text-right tabular-nums">{show(study, r.value)}</td></tr>)}</tbody>
                </table>
              </div>
            ) : near ? <StudyChart study={study} /> : null}
          </div>
          <div className="mt-7 border-t border-line pt-6">
            <p className="mb-3 font-medium">{study.technique}</p>
            <Sql code={study.sql} />
          </div>
        </div>
      </div>
    </div>
  );
}
