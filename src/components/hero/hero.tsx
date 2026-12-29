import { ArrowRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon, Placeholder, ResumeButton } from "@/components/ui/primitives";
import { site } from "@/data/site";
import { hasResume } from "@/lib/assets";
import { Pipeline } from "./pipeline";

export function Hero() {
  const { github, linkedin } = site.links;
  return (
    <section id="home" className="overflow-hidden pt-10 md:pt-12">
      <div className="shell">
        <h1 className="enter text-[clamp(2.4rem,5.1vw,4.1rem)] font-semibold tracking-[-0.035em]">{site.headline}</h1>
        <div className="enter mt-7 grid items-end gap-7 [animation-delay:80ms] lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <p className="lede">{site.intro}</p>
            {site.availability ? (
              <p className="mt-3 font-medium">{site.availability}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn">View projects <ArrowRight size={17} aria-hidden /></a>
            <ResumeButton available={hasResume()} />
            {github ? <a href={github} aria-label="GitHub profile" className="btn-line w-[2.875rem] !px-0"><GitHubIcon /></a> : <Placeholder>GitHub URL</Placeholder>}
            {linkedin ? <a href={linkedin} aria-label="LinkedIn profile" className="btn-line w-[2.875rem] !px-0"><LinkedInIcon /></a> : <Placeholder>LinkedIn URL</Placeholder>}
          </div>
        </div>
      </div>
      <div className="enter mt-8 [animation-delay:160ms]">
        <Pipeline />
      </div>
    </section>
  );
}
