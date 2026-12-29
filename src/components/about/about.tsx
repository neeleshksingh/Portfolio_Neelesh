import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { TechLogo } from "@/components/ui/tech-logo";
import { education, experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { logoFor } from "@/data/tech";

const strands = [
  { title: "Data engineering", body: "Batch and streaming pipelines, lakehouse layers and warehouse models, built to be rerun safely.", evidence: "Four projects, and PySpark reporting at work" },
  { title: "Data analytics", body: "Star schemas, dashboards and SQL that start from a question someone needs answered.", evidence: "Databricks and Power BI projects, and SQL Server reports at work" },
  { title: "Software engineering", body: "Applications, APIs and releases on a system a college depends on every day.", evidence: "About 3.5 years of professional work" },
];

export function About() {
  return (
    <>
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1.15fr_1fr]">
        <h2 data-reveal className="h-section">I spent years building the applications that create data. Now I build what happens to it next.</h2>
        <div data-reveal className="space-y-4 text-lg text-muted lg:pt-2">
          <p>My background is in full-stack and frontend development on a live college ERP and CRM. That work gave me a practical grounding in SQL, reporting and software that other people have to maintain.</p>
          <p>I took those habits into data engineering through complete projects of my own: capturing changes, moving them reliably, modeling them, and testing the result. I&apos;m most interested in scalable data platforms and the analytics they make possible.</p>
          {site.location && <p>Based in {site.location}.</p>}
        </div>
      </div>

      <ol className="mt-14 grid border-y border-line md:grid-cols-3">
        {strands.map((s, i) => (
          <li key={s.title} data-reveal className="py-7 max-md:not-first:border-t max-md:border-line md:border-line md:pr-8 md:not-first:border-l md:not-first:pl-8">
            <h3 className={`font-semibold ${["text-3xl", "text-2xl md:pt-1.5", "text-xl md:pt-3"][i]}`}>{s.title}</h3>
            <p className="mt-2.5 text-pretty">{s.body}</p>
            <p className="mt-2.5 text-[0.9375rem] text-muted">{s.evidence}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-[1.15fr_1fr]">
        <div data-reveal>
          <h3 className="border-t-2 border-[var(--mark-silver)] pt-5 text-2xl font-semibold">Professional experience</h3>
          <p className="mt-1 text-muted">Software engineering and data reporting. This is paid work, separate from my own projects.</p>
          {experience.map((r) => (
            <article key={r.title} className="mt-8">
              <h4 className="text-xl font-semibold">{r.title}</h4>
              <p className="mt-0.5 font-medium">{r.company}</p>
              <p className="text-muted">{r.period}</p>
              <p className="mt-2 text-muted">{r.note}</p>
              {r.groups.map((g) => (
                <div key={g.points[0]} className="mt-6">
                  {g.title && <h5 className="mb-2 text-lg font-semibold">{g.title}</h5>}
                  <ul className="divide-y divide-line border-y border-line">{g.points.map((p) => <li key={p} className="py-3 text-pretty">{p}</li>)}</ul>
                </div>
              ))}
              <p className="mt-4 text-muted">{r.stack.join(", ")}</p>
            </article>
          ))}
        </div>
        <div data-reveal>
          <h3 className="border-t-2 border-[var(--mark-gold)] pt-5 text-2xl font-semibold">Independent projects</h3>
          <p className="mt-1 text-muted">Not paid work. SkyPoints was a technical assessment.</p>
          <ul className="mt-7 divide-y divide-line border-y border-line">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="group block py-5">
                  <span className="flex items-center justify-between gap-4 text-lg font-semibold">{p.short}<ArrowRight size={18} aria-hidden className="text-muted transition-transform duration-300 ease-out group-hover:translate-x-1" /></span>
                  <span className="mt-1 block text-muted">{p.metric.value} {p.metric.label}</span>
                  <span aria-hidden className="mt-3 flex flex-wrap gap-3">{[...new Set(p.stack.map(logoFor))].map((l) => l && <TechLogo key={l} logo={l} size={20} />)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-14 border-t-2 border-[var(--mark-bronze)] pt-5 text-2xl font-semibold">Education</h3>
          {education.map((e) => <p key={e.title} className="mt-4"><span className="block text-lg font-semibold">{e.title}</span><span className="text-muted">{e.issuer}, {e.year}</span></p>)}
        </div>
      </div>
    </>
  );
}
