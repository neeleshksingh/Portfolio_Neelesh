import { About } from "@/components/about/about";
import { Analytics } from "@/components/analytics/analytics";
import { Explorer } from "@/components/architecture/explorer";
import { Hero } from "@/components/hero/hero";
import { Journey } from "@/components/journey/journey";
import { Snapshot } from "@/components/metrics/snapshot";
import { Projects } from "@/components/projects/projects";
import { Skills } from "@/components/skills/skills";
import { SectionHeading } from "@/components/ui/primitives";
import { bankingArchitecture, universityArchitecture } from "@/data/architecture";
import { hasResume } from "@/lib/assets";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="projects" className="section">
        <div className="shell">
          <SectionHeading title="Projects with the evidence attached">
            A lakehouse, a streaming pipeline, a data quality engine and a retail database. Each case study says what was tested, and what was not.
          </SectionHeading>
          <Projects />
        </div>
      </section>
      <section id="architecture" className="section border-t border-line">
        <div className="shell">
          <SectionHeading title="Look inside the two pipelines">
            Select any component to see what it does, why it was chosen, and what went wrong there.
          </SectionHeading>
          <div data-reveal className="mb-6 max-w-3xl">
            <h3 className="text-2xl font-semibold md:text-3xl">University lakehouse: from tables to trusted answers</h3>
            <p className="mt-2 text-muted">Batch processing on Azure, with Bronze, Silver and Gold layers.</p>
          </div>
          <Explorer architecture={universityArchitecture} />
          <div data-reveal className="mt-20 mb-6 max-w-3xl">
            <h3 className="text-2xl font-semibold md:text-3xl">Banking CDC: one change, eleven steps</h3>
            <p className="mt-2 text-muted">An account balance changes in PostgreSQL. Follow it to the report.</p>
          </div>
          <Explorer architecture={bankingArchitecture} />
        </div>
      </section>
      <Snapshot />
      <section id="journey" className="section">
        <div className="shell">
          <SectionHeading title="My career, drawn as a pipeline">
            Every stage feeds the next. Select a step to see what went into it and what came out.
          </SectionHeading>
          <Journey resume={hasResume()} />
        </div>
      </section>
      <section id="skills" className="section border-t border-line">
        <div className="shell">
          <SectionHeading title="The tools, and where I used them">
            Choose a technology to see what I did with it. Each one says whether that was at work, in my own projects, or still being learned.
          </SectionHeading>
          <Skills />
        </div>
      </section>
      <section id="analytics" className="section border-t border-line">
        <div className="shell">
          <SectionHeading title="Questions first, then insights">
            Seven questions from three projects. Each has an answer, what it could change, and how it was worked out.
          </SectionHeading>
          <Analytics />
        </div>
      </section>
      <section id="about" className="section border-t border-line">
        <div className="shell"><About /></div>
      </section>
    </>
  );
}
