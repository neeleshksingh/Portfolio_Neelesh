import { Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, Placeholder } from "@/components/ui/primitives";
import { site } from "@/data/site";
import { hasResume } from "@/lib/assets";
import { Wordmark } from "./wordmark";

export function Footer() {
  const { github, linkedin, email } = site.links;
  const row = "on-band flex min-h-16 items-center gap-4 border-t border-close-line text-xl font-medium transition-[padding] duration-300 ease-out hover:pl-3";
  return (
    <footer id="contact" className="overflow-hidden bg-close pt-20 text-close-ink md:pt-28">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h2 className="h-section">Have data that needs to get somewhere?</h2>
          <p className="mt-5 max-w-md text-lg">I&apos;d like to hear about data engineering and analytics roles, and about the problems your team is working on.</p>
          {email && <a href={`mailto:${email}`} className="on-band mt-7 inline-flex min-h-12 items-center gap-2 rounded-[0.6rem] bg-close-ink px-5 font-medium text-close transition-opacity hover:opacity-85"><Mail size={18} aria-hidden /> Email me</a>}
        </div>
        <ul className="self-end border-b border-close-line empty:hidden [&_span]:!border-close-line [&_span]:!text-close-ink">
          {email ? <li><a className={row} href={`mailto:${email}`}><Mail size={20} aria-hidden />{email}</a></li> : <Placeholder>Email address, in src/data/site.ts</Placeholder>}
          {linkedin ? <li><a className={row} href={linkedin}><LinkedInIcon size={20} />LinkedIn</a></li> : <Placeholder>LinkedIn URL</Placeholder>}
          {github ? <li><a className={row} href={github}><GitHubIcon size={20} />GitHub</a></li> : <Placeholder>GitHub URL</Placeholder>}
          {hasResume() ? <li><a className={row} href={site.resumePath} download><Download size={20} aria-hidden />Download resume (PDF)</a></li> : <Placeholder>Resume PDF at public{site.resumePath}</Placeholder>}
        </ul>
      </div>
      <div className="mt-16 md:mt-24"><Wordmark /></div>
      <p className="shell flex flex-wrap justify-between gap-x-8 gap-y-1 py-8 text-sm"><span>{site.name}</span><span>Built with Next.js, React Flow and Recharts</span></p>
    </footer>
  );
}
