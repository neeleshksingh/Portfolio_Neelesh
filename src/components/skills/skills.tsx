"use client";
import { useState } from "react";
import { evidenceLabels, skillGroups, type Evidence } from "@/data/skills";

const filters = Object.keys(evidenceLabels) as Evidence[];
const dot: Record<Evidence, string> = {
  work: "bg-[var(--mark-silver)]",
  project: "bg-[var(--mark-gold)]",
  learning: "border-2 border-[var(--mark-bronze)]",
};

export function Skills() {
  const [show, setShow] = useState<Evidence | null>(null);
  return (
    <>
      <div data-reveal role="group" aria-label="Highlight skills by where they were used" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={show === f} onClick={() => setShow(show === f ? null : f)} className="pill flex items-center gap-2.5">
            <span aria-hidden className={`size-2.5 rounded-full ${dot[f]}`} />
            {evidenceLabels[f]}
          </button>
        ))}
      </div>
      <div className="border-b border-line">
        {skillGroups.map((g) => (
          <div key={g.title} data-reveal className="grid gap-x-10 gap-y-4 border-t border-line py-8 md:grid-cols-[17rem_1fr]">
            <div>
              <h3 className="text-xl font-semibold">{g.title}</h3>
              <p className="mt-1.5 text-[0.9375rem] text-muted">{g.note}</p>
            </div>
            <ul className="flex flex-wrap gap-x-7 gap-y-2.5 text-lg md:text-xl">
              {g.skills.map((k) => (
                <li key={k.name} className={`flex items-center gap-2.5 transition-opacity duration-300 ${show && !k.evidence.includes(show) ? "opacity-30" : ""}`}>
                  <span aria-hidden className="flex gap-0.5">{k.evidence.map((e) => <span key={e} className={`size-2 rounded-full ${dot[e]}`} />)}</span>
                  {k.name}
                  <span className="sr-only">({k.evidence.map((e) => evidenceLabels[e]).join(", ")})</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
