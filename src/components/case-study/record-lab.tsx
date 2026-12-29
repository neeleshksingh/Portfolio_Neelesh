"use client";
import { Check, OctagonX } from "lucide-react";
import { useState } from "react";
import { sampleFields, samples } from "@/data/case-studies/skypoints";

export function RecordLab() {
  const [at, setAt] = useState(2);
  const r = samples[at];
  const values = r.raw.split("|");
  const ok = r.status === "valid";
  return (
    <div data-reveal className="grid overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-[19rem_1fr]">
      <div role="group" aria-label="Choose a record" className="border-line max-lg:border-b lg:border-r">
        {samples.map((s, i) => {
          const name = s.raw.split("|")[0] || "Blank name";
          return (
            <button key={s.raw} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className="flex min-h-14 w-full items-center gap-3 border-line px-5 py-3 text-left transition-colors not-first:border-t hover:bg-sunken aria-pressed:bg-sunken aria-pressed:font-semibold">
              {s.status === "valid" ? <Check size={18} className="shrink-0 text-gold" aria-hidden /> : <OctagonX size={18} className="shrink-0 text-[var(--reject)]" aria-hidden />}
              <span>{name}</span><span className="ml-auto text-sm font-normal text-muted">{s.status === "valid" ? "Loaded" : "Quarantined"}</span>
            </button>
          );
        })}
      </div>
      <div className="min-w-0 p-5 md:p-7">
        <p className="text-muted">{r.file}, line {r.line}</p>
        <pre tabIndex={0} aria-label="Original line" className="mt-2 rounded-lg bg-sunken p-4">|D|{r.raw}</pre>
        <ul key={at} className="enter mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
          {values.map((v, i) => {
            const flagged = i === r.field;
            return (
              <li key={i} className={`min-w-0 rounded-lg border px-3 py-2 ${flagged ? (ok ? "border-[var(--mark-gold)] bg-gold-soft" : "border-[var(--reject)] bg-[var(--reject-soft)]") : "border-line"}`}>
                <span className="block text-sm text-muted">{values.length > 10 ? `Field ${i + 1}` : sampleFields[i]}</span>
                <span className="block truncate font-mono text-sm">{v || "(blank)"}</span>
              </li>
            );
          })}
        </ul>
        <div aria-live="polite" className="mt-6 min-h-28 border-t border-line pt-5">
          <p className="font-display text-xl font-semibold">{ok ? "Loaded" : "Quarantined"}{r.reason && <code className="mt-2 block w-fit rounded-md sm:mt-0 sm:ml-3 sm:inline bg-[var(--reject-soft)] px-2 py-1 font-mono text-[0.8125rem] font-normal break-all text-[var(--reject)]">{r.reason}</code>}</p>
          <p className="mt-2 max-w-[60ch] text-muted">{r.explain}</p>
        </div>
      </div>
    </div>
  );
}
