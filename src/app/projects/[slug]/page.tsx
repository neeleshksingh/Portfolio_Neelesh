import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockView } from "@/components/case-study/blocks";
import { SectionNav } from "@/components/case-study/section-nav";
import { ProjectVisual } from "@/components/projects/project-visual";
import { GitHubIcon } from "@/components/ui/primitives";
import { TechLogo } from "@/components/ui/tech-logo";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { logoFor } from "@/data/tech";

const questions = [["problem", "The problem"], ["built", "What I built"], ["result", "Result"], ["measured", "How it was measured"]] as const;

/** Every page is known at build time, so anything else is a true 404. */
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const title = `${p.title} | ${site.name}`;
  return {
    title: p.title,
    description: p.description,
    openGraph: { type: "article", title, description: p.description, siteName: site.name, url: `/projects/${p.slug}` },
    twitter: { card: "summary_large_image", title, description: p.description },
  };
}

export default async function CaseStudy({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="enter">
      <header className="shell pt-6 pb-14 md:pt-8">
        <Link href="/#projects" className="text-link"><ArrowLeft size={16} aria-hidden /> All projects</Link>
        <div className="mt-4 grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h1 className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold tracking-[-0.03em]">{project.title}</h1>
            <p className="lede mt-5">{project.description}</p>
            <p className="mt-3 font-medium">{project.context}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={project.github} className="btn"><GitHubIcon /> View the code</a>
              {project.video && <a href={project.video} className="btn-line"><Play size={17} aria-hidden /> Watch the demo</a>}
            </div>
            <ul aria-label="Technology" className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">{project.stack.map((t) => { const logo = logoFor(t); return <li key={t} className="flex items-center gap-2 text-[0.9375rem]">{logo && <TechLogo logo={logo} size={20} />}{t}</li>; })}</ul>
          </div>
          <div>
            <div className="group overflow-hidden rounded-xl border border-line bg-sunken shadow-card"><ProjectVisual project={project} /></div>
            <p className="mt-6 flex items-center gap-5"><span className="shrink-0 font-display text-4xl font-semibold tracking-tight text-gold md:text-5xl">{project.metric.value}</span><span className="max-w-[32ch] leading-snug text-muted">{project.metric.label}</span></p>
          </div>
        </div>
        <h2 className="mt-14 text-2xl font-semibold">At a glance</h2>
        <dl className="mt-5 grid gap-x-8 border-y border-line sm:grid-cols-2 lg:grid-cols-4">
          {questions.map(([key, label], i) => <div key={key} className={`py-5 max-sm:not-first:border-t border-line ${i > 1 ? "sm:max-lg:border-t" : ""}`}><dt className="font-semibold">{label}</dt><dd className="mt-1.5 text-pretty text-muted">{project.glance[key]}</dd></div>)}
        </dl>
      </header>

      <SectionNav items={project.sections.map(({ id, title }) => ({ id, title }))} />

      <div className="shell grid gap-y-20 py-16 md:gap-y-28 md:py-24">
        {project.sections.map((s) => (
          <section key={s.id} id={s.id} className={`scroll-mt-14 ${s.wide ? "" : "grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-7 lg:grid-cols-[19rem_minmax(0,1fr)]"}`}>
            <div data-reveal className={s.wide ? "mb-8 max-w-3xl" : ""}>
              <h2 className="text-3xl font-semibold md:text-[2.25rem]">{s.title}</h2>
              {s.intro && <p className="mt-3 text-muted">{s.intro}</p>}
            </div>
            <div data-reveal className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-10">{s.blocks.map((b, i) => <BlockView key={i} block={b} />)}</div>
          </section>
        ))}
      </div>

      <Link href={`/projects/${next.slug}`} className="group block border-t border-line transition-colors hover:bg-surface">
        <span className="shell flex items-center justify-between gap-6 py-12">
          <span><span className="text-muted">Next project</span><span className="mt-1 block font-display text-2xl font-semibold md:text-3xl">{next.title}</span></span>
          <ArrowRight size={28} aria-hidden className="shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-2" />
        </span>
      </Link>
    </article>
  );
}
