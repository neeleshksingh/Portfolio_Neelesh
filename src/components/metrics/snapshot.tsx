import { latency, qualityMetrics } from "@/data/metrics";
import { CountUp } from "./count-up";

export function Snapshot() {
  const hops = [...latency.measured, ...latency.notMeasured];
  const covered = latency.measured.length;
  return (
    <section id="snapshot" className="section bg-band text-band-ink">
      <div className="shell">
        <h2 data-reveal className="h-section max-w-3xl">What I measured on the banking pipeline</h2>
        <div data-reveal className="mt-12 grid items-end gap-6 md:grid-cols-[auto_1fr] md:gap-12">
          <p className="font-display leading-[0.8] font-semibold text-band-gold">
            <span className="text-[clamp(6.5rem,17vw,13rem)] tracking-[-0.05em]"><span className="mr-1 align-top text-[0.4em]">~</span><CountUp value={latency.value} /></span>
            <span className="ml-3 text-2xl tracking-normal md:text-3xl">{latency.unit}</span>
          </p>
          <p className="max-w-md text-lg text-pretty md:pb-1">{latency.label}. 95% of live changes land within {latency.p95} seconds. The dbt build that follows adds about 17 seconds, and Power BI refreshes on its own schedule. Bulk backfills are slower.</p>
        </div>

        <div data-reveal className="mt-12">
          <ol className="grid grid-cols-1 sm:grid-cols-5 lg:grid-cols-[repeat(6,1fr)_1.4fr_repeat(3,1fr)]">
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

        <dl className="mt-14 grid border-t border-band-line md:grid-cols-3">
          {qualityMetrics.map((q) => (
            <div key={q.label} data-reveal className="flex flex-col border-b border-band-line py-7 md:border-b-0 md:pr-10 md:not-first:border-l md:not-first:pl-8">
              <dt className="order-2 mt-2 text-lg font-medium">{q.label}</dt>
              <dd className="order-1 font-display text-6xl font-semibold tracking-tight"><CountUp value={q.value} suffix={q.suffix} /></dd>
              <dd className="order-3 mt-1 text-band-muted">{q.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
