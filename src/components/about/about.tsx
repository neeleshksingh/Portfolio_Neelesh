import Link from "next/link";
import { education, experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export function About() {
  return (
    <>
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1.15fr_1fr]">
        <h2 data-reveal className="h-section">I spent years building the applications that create data. Now I build what happens to it next.</h2>
        <div data-reveal className="space-y-4 text-lg text-muted lg:pt-2">
          <p>My professional background is full-stack and frontend development on a live college ERP and CRM. That work gave me a practical grounding in SQL, APIs and software that other people have to maintain.</p>
          <p>I took those habits into data engineering through complete projects of my own: capturing changes, moving them reliably, modeling them, and testing the result. I&apos;m most interested in scalable data platforms and the analytics they make possible.</p>
          {site.location && <p>Based in {site.location}.</p>}
        </div>
      </div>

      <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-2">
        <div data-reveal>
          <h3 className="border-t-2 border-[var(--mark-silver)] pt-5 text-2xl font-semibold">Professional experience</h3>
          <p className="mt-1 text-muted">Paid work. About 3.5 years of it is software development.</p>
          {experience.map((r) => (
            <article key={r.title} className="mt-8">
              <h4 className="text-lg font-semibold">{r.title}</h4>
              <p className="mt-0.5 font-medium">{r.company}</p>
              <p className="text-muted">{r.period}</p>
              <p className="mt-2 text-muted">{r.note}</p>
              {r.groups.map((g) => (
                <div key={g.points[0]} className="mt-5">
                  {g.title && <h5 className="mb-2 font-medium">{g.title}</h5>}
                  <ul className="divide-y divide-line border-y border-line">{g.points.map((p) => <li key={p} className="py-3">{p}</li>)}</ul>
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
                <Link href={`/projects/${p.slug}`} className="group block py-4">
                  <span className="text-lg font-semibold underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">{p.short}</span>
                  <span className="mt-1 block text-muted">{p.stack.join(", ")}</span>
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
