"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Chip, GitHubIcon } from "@/components/ui/primitives";
import { categories, projects, type Category, type Project } from "@/data/projects";
import { ProjectVisual } from "./project-visual";

function Card({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-[border-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:border-line-strong hover:shadow-card ${wide ? "lg:grid lg:grid-cols-[1.2fr_1fr]" : ""}`}>
      <div className={`overflow-hidden border-line bg-sunken max-lg:border-b ${wide ? "lg:border-r lg:[&_img]:h-full" : "lg:border-b"}`}><ProjectVisual project={project} /></div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <h3 className="text-2xl font-semibold">
          {/* The stretched link makes the whole card clickable */}
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-xl">{project.title}</Link>
        </h3>
        <p className="mt-1.5 text-[0.9375rem] text-muted">{project.categories.join(" and ")}. {project.context}.</p>
        <p className="mt-4">{project.description}</p>
        <p className="mt-5 flex items-center gap-4 border-y border-line py-4"><strong className="shrink-0 font-display text-3xl font-semibold tracking-tight text-gold">{project.metric.value}</strong><span className="text-[0.9375rem] leading-snug text-muted">{project.metric.label}</span></p>
        <ul aria-label="Technology" className="mt-5 flex flex-wrap gap-1.5">{project.stack.map((t) => <Chip key={t}>{t}</Chip>)}</ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5">
          <span aria-hidden className="inline-flex items-center gap-1.5 font-medium">View case study <ArrowRight size={17} className="transition-transform duration-300 ease-out group-hover:translate-x-1" /></span>
          <a href={project.github} className="text-link relative z-10"><GitHubIcon size={16} /> Code<span className="sr-only"> for {project.title}</span></a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Category>("All");
  const shown = projects.filter((p) => filter === "All" || (p.categories as string[]).includes(filter));
  return (
    <>
      <div data-reveal role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className="pill">{c}</button>)}
      </div>
      <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</p>
      <ul key={filter} className="grid gap-5 lg:grid-cols-2">
        {shown.map((p, i) => {
          // The last two sit side by side; anything before them gets a full row.
          const wide = i < shown.length - 2;
          return <li key={p.slug} style={{ animationDelay: `${i * 60}ms` }} className={`enter ${wide ? "lg:col-span-2" : ""}`}><Card project={p} wide={wide} /></li>;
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
