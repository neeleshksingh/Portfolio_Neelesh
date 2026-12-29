"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { GitHubIcon } from "@/components/ui/primitives";
import { TechLogo } from "@/components/ui/tech-logo";
import { categories, projects, type Category, type Project } from "@/data/projects";
import { logoFor } from "@/data/tech";
import { ProjectVisual } from "./project-visual";

function Stack({ project }: { project: Project }) {
  return (
    <ul aria-label="Technology" className="flex flex-wrap gap-x-5 gap-y-2.5">
      {project.stack.map((t) => { const logo = logoFor(t); return <li key={t} className="flex items-center gap-2 text-[0.9375rem]">{logo && <TechLogo logo={logo} size={19} />}{t}</li>; })}
    </ul>
  );
}

function Actions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-1">
      <span aria-hidden className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-line-strong underline-offset-[5px] transition-colors group-hover:decoration-current">View case study <ArrowRight size={17} className="transition-transform duration-300 ease-out group-hover:translate-x-1" /></span>
      <a href={project.github} className="text-link relative z-10"><GitHubIcon size={16} /> Code<span className="sr-only"> for {project.title}</span></a>
    </div>
  );
}

/** The stretched link makes the whole entry clickable. */
const Title = ({ project, className }: { project: Project; className: string }) => (
  <h3 className={`font-semibold ${className}`}><Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-xl">{project.title}</Link></h3>
);
const Kind = ({ project }: { project: Project }) => <p className="text-[0.9375rem] text-muted">{project.categories.join(" and ")}. {project.context}.</p>;
const frame = "rounded-xl border border-line transition-[border-color,box-shadow] duration-500 ease-out group-hover:border-line-strong group-hover:shadow-card";

function Lead({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <ProjectVisual project={project} className={`aspect-[16/9] lg:aspect-[2.15/1] ${frame}`} />
      <div className="mt-8 grid gap-x-16 gap-y-7 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <Kind project={project} />
          <Title project={project} className="mt-2 text-[clamp(2rem,4vw,3.1rem)] tracking-[-0.03em]" />
          <p className="mt-4 max-w-[52ch] text-lg text-pretty">{project.description}</p>
          <div className="mt-6"><Stack project={project} /></div>
          <div className="mt-6"><Actions project={project} /></div>
        </div>
        <dl className="self-start border-b border-line">
          {project.facts?.map((x) => (
            <div key={x.label} className="grid grid-cols-[8.5rem_1fr] items-baseline gap-5 border-t border-line py-4 sm:grid-cols-[11rem_1fr]">
              <dd className="font-display text-3xl font-semibold tracking-tight text-gold sm:text-4xl">{x.value}</dd><dt className="leading-snug text-muted">{x.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

function Entry({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <article className={`group relative ${wide ? "grid items-center gap-x-14 gap-y-7 lg:grid-cols-[1.35fr_1fr]" : ""}`}>
      <ProjectVisual project={project} className={`aspect-[16/9] ${frame}`} />
      <div className={wide ? "" : "mt-6"}>
        <Kind project={project} />
        <Title project={project} className="mt-1.5 text-3xl" />
        <p className="mt-3 text-pretty">{project.description}</p>
        <p className="my-5 flex items-baseline gap-4 border-y border-line py-3.5"><strong className="shrink-0 font-display text-3xl font-semibold tracking-tight text-gold">{project.metric.value}</strong><span className="text-[0.9375rem] leading-snug text-muted">{project.metric.label}</span></p>
        <Stack project={project} />
        <div className="mt-4"><Actions project={project} /></div>
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Category>("All");
  const shown = projects.filter((p) => filter === "All" || (p.categories as string[]).includes(filter));
  return (
    <>
      <div data-reveal role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
        {categories.map((c) => <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className="pill">{c}</button>)}
      </div>
      <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</p>
      <ul key={filter} className="grid gap-x-10 gap-y-20 md:gap-y-24 lg:grid-cols-2">
        {shown.map((p, i) => {
          // The first project leads. The second gets its own row when that leaves an even pair.
          const wide = i === 0 || (i === 1 && shown.length % 2 === 0);
          return <li key={p.slug} style={{ animationDelay: `${i * 60}ms` }} className={`enter ${wide ? "lg:col-span-2" : ""}`}>{i === 0 ? <Lead project={p} /> : <Entry project={p} wide={wide} />}</li>;
        })}
      </ul>
      {!shown.length && (
        <div className="enter rounded-xl border border-line bg-surface p-8 md:p-10">
          <h3 className="text-2xl font-semibold">My software engineering has been paid work</h3>
          <p className="mt-3 max-w-[60ch] text-muted">It is enterprise application development for employers, so there is no public project to show here.</p>
          <a href="#about" className="text-link mt-3">Read about my experience <ArrowRight size={16} aria-hidden /></a>
        </div>
      )}
    </>
  );
}
