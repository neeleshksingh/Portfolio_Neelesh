import { latency, reconciliation } from "@/data/metrics";
import { CountUp } from "./count-up";

export function Snapshot() {
  const hops = [...latency.measured, ...latency.notMeasured];
  const covered = latency.measured.length;
  return (
    <section id="snapshot" className="section bg-band text-band-ink">
      <div className="shell">
        <h2 data-reveal className="h-section max-w-3xl">Measured, not estimated</h2>

        <div data-reveal className="mt-12">
          <h3 className="text-xl font-semibold">University lakehouse</h3>
          <p className="mt-3 font-display text-[clamp(3.4rem,13.2vw,11rem)] leading-[0.9] font-semibold tracking-[-0.03em] text-band-gold"><CountUp value={reconciliation.value} /></p>
          <div className="mt-6 grid gap-x-14 gap-y-6 lg:grid-cols-[1fr_1.1fr]">
            <p className="max-w-lg text-lg text-pretty">attendance rows in the Gold layer, on my machine and again on Azure Databricks. All {reconciliation.tables} tables I compared matched exactly, with no change to the pipeline code.</p>
            <div className="grid content-start gap-2.5" aria-hidden>
              {["Local", "Azure"].map((where) => (
                <div key={where} className="grid grid-cols-[3.5rem_1fr] items-center gap-4"><span className="text-band-muted">{where}</span><span className="h-5 rounded bg-band-gold" /></div>
              ))}
            </div>
          </div>
        </div>
        <dl className="mt-10 grid border-t border-band-line md:grid-cols-3">
          {reconciliation.checks.map((q) => (
            <div key={q.label} data-reveal className="flex flex-col border-b border-band-line py-7 md:border-b-0 md:pr-10 md:not-first:border-l md:not-first:pl-8">
              <dt className="order-2 mt-2 text-lg font-medium">{q.label}</dt>
              <dd className="order-1 font-display text-5xl font-semibold tracking-tight"><CountUp value={q.value} suffix={q.suffix} /></dd>
              <dd className="order-3 mt-1 text-band-muted">{q.note}</dd>
            </div>
          ))}
        </dl>

        <div data-reveal className="mt-14 border-t border-band-line pt-12 md:mt-16">
          <h3 className="text-xl font-semibold">Banking CDC pipeline</h3>
          <div className="mt-3 grid items-end gap-x-12 gap-y-4 md:grid-cols-[auto_1fr]">
            <p className="font-display leading-[0.9] font-semibold text-band-gold"><span className="text-[clamp(4rem,9vw,7rem)] tracking-[-0.05em]"><CountUp value={latency.value} /></span><span className="ml-2.5 text-2xl">seconds</span></p>
            <p className="max-w-2xl text-lg text-pretty md:pb-1">is the median from a live change in PostgreSQL to a row in Snowflake RAW, and 95% arrive within {latency.p95}. The dbt build adds about 17 seconds, and Power BI refreshes on its own schedule. Bulk backfills are slower.</p>
          </div>
          <ol className="mt-10 grid grid-cols-1 sm:grid-cols-5 lg:grid-cols-[repeat(6,1fr)_1.4fr_repeat(3,1fr)]">
            {hops.map((hop, i) => {
              const inside = i < covered;
              return (
                <li key={hop} className={`relative flex items-center gap-3 border-l-2 py-1.5 pl-5 sm:block sm:border-t-2 sm:border-l-0 sm:pt-4 sm:pr-2 sm:pb-6 sm:pl-0 ${inside ? "border-band-gold" : "border-dashed border-band-line text-band-muted"}`}>
                  <span aria-hidden className={`absolute -left-[7px] size-3 rounded-full border-2 sm:-top-[7px] sm:left-0 ${inside ? "border-band-gold bg-band-gold" : "border-band-muted bg-band"}`} />
                  {hop}
                </li>
              );
            })}
          </ol>
          <p className="mt-4 flex flex-wrap gap-x-8 gap-y-1 text-sm text-band-muted sm:mt-0">
            <span className="flex items-center gap-2"><i aria-hidden className="w-6 border-t-2 border-band-gold" />Inside the 56-second measurement</span>
            <span className="flex items-center gap-2"><i aria-hidden className="w-6 border-t-2 border-dashed border-band-muted" />Not included</span>
          </p>
        </div>
      </div>
    </section>
  );
}
