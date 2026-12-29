import { About } from "@/components/about/about";
import { Analytics } from "@/components/analytics/analytics";
import { Explorer } from "@/components/architecture/explorer";
import { Hero } from "@/components/hero/hero";
import { Journey } from "@/components/journey/journey";
import { Snapshot } from "@/components/metrics/snapshot";
import { Projects } from "@/components/projects/projects";
import { Skills } from "@/components/skills/skills";
import { SectionHeading } from "@/components/ui/primitives";
import { architecture } from "@/data/architecture";
import { hasResume } from "@/lib/assets";

export default function Home() {
  return (
    <>
      <Hero />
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
          <SectionHeading title="What I work with, and where I used it">
            Marked by evidence: professional work, independent projects, or still learning.
          </SectionHeading>
          <Skills />
        </div>
      </section>
      <Snapshot />
      <section id="projects" className="section">
        <div className="shell">
          <SectionHeading title="Projects with the evidence attached">
            Four projects, from change data capture to dimensional modeling. Each case study says what was tested, and what was not.
          </SectionHeading>
          <Projects />
        </div>
      </section>
      <section id="architecture" className="section border-t border-line">
        <div className="shell">
          <SectionHeading title="Follow one change through the banking pipeline">
            An account balance changes in PostgreSQL. Step through the eleven components it passes on its way to a report. This explains a finished project and is not a live system.
          </SectionHeading>
          <Explorer nodes={architecture} label="Banking CDC pipeline architecture" />
        </div>
      </section>
      <section id="analytics" className="section border-t border-line">
        <div className="shell">
          <SectionHeading title="Questions first, then SQL">
            Three questions from my e-commerce project, answered on a real public dataset.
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
