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

export function Skills() {
  const [filter, setFilter] = useState<Group | "all">("all");
  const [picked, setPicked] = useState("PySpark");
  const [hovered, setHovered] = useState<string | null>(null);
  const shown = tech.filter((t) => filter === "all" || t.group === filter);
  const current = tech.find((t) => t.name === (hovered ?? picked)) ?? shown[0];
  const choose = (g: Group | "all") => {
    setFilter(g);
    setHovered(null);
    const first = tech.find((t) => g === "all" || t.group === g);
    if (first) setPicked(first.name);
  };
  const sections = groups.filter((g) => filter === "all" || g.id === filter);
  let order = 0;

  return (
    <>
      <div data-reveal role="group" aria-label="Filter technologies" className="mb-8 flex flex-wrap gap-2">
        <button type="button" aria-pressed={filter === "all"} onClick={() => choose("all")} className="pill">All</button>
        {groups.map((g) => <button key={g.id} type="button" aria-pressed={filter === g.id} onClick={() => choose(g.id)} className="pill">{g.label}</button>)}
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
                          <span className="absolute top-2 right-2 flex gap-0.5">{t.evidence.map((e) => <Dot key={e} e={e} />)}</span>
                          <span className="sr-only">({t.evidence.map((e) => evidenceLabels[e]).join(", ")})</span>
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
            <ul className="mt-6 grid gap-1.5 border-t border-line pt-5 text-[0.9375rem] text-muted">
              {(Object.keys(evidenceLabels) as Evidence[]).map((e) => <li key={e} className="flex items-center gap-2.5"><Dot e={e} />{evidenceLabels[e]}</li>)}
            </ul>
          </div>
        </aside>
        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.9375rem] text-muted lg:hidden">
          {(Object.keys(evidenceLabels) as Evidence[]).map((e) => <li key={e} className="flex items-center gap-2"><Dot e={e} />{evidenceLabels[e]}</li>)}
        </ul>
      </div>
    </>
  );
}
