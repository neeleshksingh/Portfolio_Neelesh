import { Download, PencilLine } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import type { Stage } from "@/data/journey";
import { showPlaceholders } from "@/lib/dev";

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div data-reveal className="mb-10 md:mb-14">
      <h2 className="h-section max-w-3xl">{title}</h2>
      {children && <p className="lede mt-5">{children}</p>}
    </div>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  if (!showPlaceholders) return null;
  return (
    <span className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-dashed border-line-strong px-3 py-2 text-sm text-muted">
      <PencilLine size={15} aria-hidden className="shrink-0" />
      <span>{children}</span>
    </span>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return <li className="rounded-md bg-sunken px-2.5 py-1 text-sm text-muted">{children}</li>;
}

export function ResumeButton({ available, className = "btn-line" }: { available: boolean; className?: string }) {
  if (!available) return <Placeholder>Resume PDF</Placeholder>;
  return (
    <a href={site.resumePath} download className={className}>
      <Download size={17} aria-hidden /> Download resume
    </a>
  );
}

/** Scattered dots, ordered rows, bars: the motif for the three stages. */
export function StageGlyph({ stage, size = 20 }: { stage: Stage; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="currentColor" aria-hidden className="shrink-0">
      {stage === "source" && [[4, 5, 2], [12, 3, 1.5], [16, 9, 2.2], [8, 11, 1.6], [3, 16, 1.5], [13, 16, 2]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}
      {stage === "process" && [3, 8.5, 14].map((y) => [1, 7.5, 14].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="5" height="3" rx="1" />))}
      {stage === "insight" && [[2, 11], [8, 7], [14, 2]].map(([x, y]) => <rect key={x} x={x} y={y} width="4" height={18 - y} rx="1" />)}
    </svg>
  );
}

export function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      <path d="M1.2 0h13.6C15.5 0 16 .5 16 1.2v13.6c0 .7-.5 1.2-1.2 1.2H1.2C.5 16 0 15.5 0 14.8V1.2C0 .5.5 0 1.2 0Zm1.2 6v7.6h2.3V6H2.4Zm1.1-3.7a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7ZM6.2 6v7.6h2.3V9.8c0-1 .2-2 1.5-2s1.3 1.2 1.3 2.1v3.7h2.3V9.4c0-2-.4-3.6-2.8-3.6-1.1 0-1.9.6-2.2 1.2V6H6.2Z" />
    </svg>
  );
}
