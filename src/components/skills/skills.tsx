"use client";
import { Fragment, useState } from "react";
import { ConceptIcon, TechLogo } from "@/components/ui/tech-logo";
import { evidenceLabels, groups, tech, type Evidence, type Group, type Tech } from "@/data/tech";

const dot: Record<Evidence, string> = {
  work: "bg-[var(--mark-silver)]",
  project: "bg-[var(--mark-gold)]",
  learning: "border-2 border-[var(--mark-bronze)]",
};
const Dot = ({ e }: { e: Evidence }) => <span aria-hidden className={`size-2 shrink-0 rounded-full ${dot[e]}`} />;
const Mark = ({ t, size }: { t: Tech; size: number }) => (t.logo ? <TechLogo logo={t.logo} size={size} /> : <ConceptIcon concept={t.concept!} size={size} />);

function Detail({ t }: { t: Tech }) {
  return (
    <>
      <p className="font-display text-2xl leading-tight font-semibold">{t.name}</p>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem] text-muted">
        {t.evidence.map((e) => <li key={e} className="flex items-center gap-2"><Dot e={e} />{evidenceLabels[e]}</li>)}
      </ul>
      <p className="mt-4 text-pretty">{t.used}</p>
    </>
  );
}

type Filter = "all" | Exclude<Group, "learning"> | Evidence;
const matches = (t: Tech, f: Filter) => f === "all" || t.group === f || t.evidence.some((e) => e === f);
const rows: { label: string; pills: { id: Filter; label: string }[] }[] = [
  { label: "By area", pills: [{ id: "all", label: "All" }, ...groups.flatMap((g) => (g.id === "learning" ? [] : [{ id: g.id, label: g.label }]))] },
  { label: "By experience", pills: [{ id: "work", label: "Professional Work" }, { id: "project", label: "Independent Projects" }, { id: "learning", label: "Currently Learning" }] },
];
const short: Record<Evidence, string> = { work: "Work", project: "Projects", learning: "Learning" };

export function Skills() {
  const [filter, setFilter] = useState<Filter>("all");
  const [picked, setPicked] = useState("PySpark");
  const [hovered, setHovered] = useState<string | null>(null);
  const shown = tech.filter((t) => matches(t, filter));
  const current = tech.find((t) => t.name === (hovered ?? picked)) ?? shown[0];
  const choose = (f: Filter) => {
    setFilter(f);
    setHovered(null);
    const first = tech.find((t) => matches(t, f));
    if (first) setPicked(first.name);
  };
  const sections = groups.filter((g) => shown.some((t) => t.group === g.id));
  let order = 0;

  return (
    <>
      <div data-reveal className="mb-9 grid gap-3">
        {rows.map((r) => (
          <div key={r.label} role="group" aria-label={`Filter technologies ${r.label.toLowerCase()}`} className="flex flex-wrap items-center gap-2">
            <span aria-hidden className="w-28 text-[0.9375rem] text-muted max-sm:w-full">{r.label}</span>
            {r.pills.map((p) => <button key={p.id} type="button" aria-pressed={filter === p.id} onClick={() => choose(p.id)} className="pill">{p.label}</button>)}
          </div>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} technologies shown</p>
      <div className="grid gap-x-12 lg:grid-cols-[1fr_19rem]">
        <div key={filter} onPointerLeave={() => setHovered(null)}>
          {sections.map((g) => (
            <div key={g.id} className="mb-9 last:mb-0">
              <h3 className="mb-3 flex flex-wrap items-baseline gap-x-3 text-lg font-semibold">{g.label} <span className="font-sans text-[0.9375rem] font-normal tracking-normal text-muted">{g.note}</span></h3>
              <ul className="grid grid-flow-dense grid-cols-3 gap-2 sm:grid-cols-5 xl:grid-cols-7">
                {shown.filter((t) => t.group === g.id).map((t) => {
                  const on = picked === t.name;
                  return (
                    <Fragment key={t.name}>
                      <li className="enter" style={{ animationDelay: `${Math.min(order++, 24) * 16}ms` }}>
                        <button
                          type="button" aria-pressed={on} onClick={() => setPicked(t.name)}
                          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(t.name)} onFocus={() => setHovered(null)}
                          className={`tile group ${t.evidence[0] === "learning" ? "border-dashed" : ""}`}
                        >
                          <span className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110"><Mark t={t} size={30} /></span>
                          <span className="text-sm leading-tight font-medium text-balance">{t.name}</span>
                          <span className="text-xs leading-none text-muted">{t.evidence.map((e) => short[e]).join(", ")}</span>
                        </button>
                      </li>
                      {on && <li className="enter col-span-full rounded-lg border border-line-strong bg-surface p-5 lg:hidden"><Detail t={t} /></li>}
                    </Fragment>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-28 border-t-2 border-ink pt-6">
            <div key={current.name} className="enter min-h-72">
              <div className="mb-5 grid size-20 place-items-center rounded-2xl border border-line bg-surface shadow-card"><Mark t={current} size={44} /></div>
              <div aria-live="polite"><Detail t={current} /></div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
