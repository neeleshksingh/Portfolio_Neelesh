import { ArrowRight, FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, Placeholder } from "@/components/ui/primitives";
import { site } from "@/data/site";
import { hasResume } from "@/lib/assets";
import { Pipeline } from "./pipeline";
import { Portrait } from "./portrait";

export function Hero() {
  const { github, linkedin, email } = site.links;
  const [first, ...rest] = site.name.toUpperCase().split(" ");
  return (
    // From tablets up, the text, photo, pipeline and captions share one screen.
    <section id="home" className="overflow-hidden pt-8 md:flex md:min-h-[calc(100svh-4rem-1px)] md:flex-col md:pt-0">
      <div className="shell grid items-center gap-x-8 gap-y-12 md:flex-1 md:grid-cols-[1fr_auto] md:py-[clamp(0.4rem,1.8svh,1rem)] lg:gap-x-20">
        <div>
          <h1 className="enter text-[clamp(2.4rem,11vw,4rem)] leading-[0.96] font-bold tracking-[-0.04em] md:text-[clamp(2.3rem,min(4.9vw,8.4svh),4.25rem)] md:whitespace-nowrap">
            {first} <span className="block md:inline">{rest.join(" ")}</span>
          </h1>
          <p className="enter mt-5 max-w-[30ch] font-display text-[clamp(1.25rem,min(2.1vw,3.6svh),1.75rem)] md:mt-[clamp(0.5rem,1.8svh,1.25rem)] md:max-w-none leading-[1.2] font-medium tracking-[-0.015em] text-pretty [animation-delay:70ms]">{site.headline}</p>
          <div className="enter [animation-delay:130ms]">
            <p className="lede mt-4 md:mt-[clamp(0.4rem,1.4svh,1rem)] md:!max-w-[46rem]">{site.intro}</p>
            {site.availability && <p className="mt-3 font-medium md:mt-[clamp(0.3rem,1.2svh,0.75rem)]">{site.availability}</p>}
            <div className="mt-7 flex flex-wrap md:max-lg:!gap-2 md:mt-[clamp(0.7rem,2.2svh,1.75rem)] items-center gap-3">
              <a href="#projects" className="btn">View projects <ArrowRight size={17} aria-hidden /></a>
              {hasResume() ? <a href={site.resumePath} target="_blank" rel="noopener" className="btn-line"><FileText size={17} aria-hidden /> View resume <span className="sr-only">(PDF, opens in a new tab)</span></a> : <Placeholder>Resume PDF</Placeholder>}
              {github ? <a href={github} aria-label="GitHub profile" className="btn-line w-[2.875rem] !px-0"><GitHubIcon /></a> : <Placeholder>GitHub URL</Placeholder>}
              {linkedin ? <a href={linkedin} aria-label="LinkedIn profile" className="btn-line w-[2.875rem] !px-0"><LinkedInIcon /></a> : <Placeholder>LinkedIn URL</Placeholder>}
              {email && <a href={`mailto:${email}`} aria-label="Email" className="btn-line w-[2.875rem] !px-0"><Mail size={19} aria-hidden /></a>}
            </div>
          </div>
        </div>
        <div className="enter [animation-delay:100ms]"><Portrait /></div>
      </div>
      <div className="enter mt-12 md:mt-0 md:[@media(max-height:680px)]:-mt-9 [animation-delay:200ms]"><Pipeline /></div>
    </section>
  );
}
