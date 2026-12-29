import { Boxes, Braces, ChartColumn, DatabaseZap, FileCode2, Flame, History, Network, Repeat2, Workflow, type LucideIcon } from "lucide-react";
import type { Concept } from "@/data/tech";

/** Dark logos that would vanish on the dark theme. They turn light there. */
const flips = new Set(["kafka", "express", "pandas", "mysql"]);

/** The official logo, unaltered apart from that. Always decorative: the name is next to it. */
export function TechLogo({ logo, size = 28, className = "" }: { logo: string; size?: number; className?: string }) {
  return (
    // Tiny static SVG files gain nothing from the image optimizer
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/logos/${logo}.svg`} alt="" width={size} height={size} loading="lazy" decoding="async" className={`shrink-0 object-contain ${flips.has(logo) ? "logo-flip" : ""} ${logo === "ngrx" ? "logo-lift" : ""} ${className}`} style={{ width: size, height: size }} />
  );
}

const concepts: Record<Concept, LucideIcon> = {
  sql: FileCode2, cdc: DatabaseZap, elt: Repeat2, history: History, model: Workflow, report: ChartColumn, api: Braces, cluster: Network, nodes: Boxes, "spark-deep": Flame,
};
export function ConceptIcon({ concept, size = 28 }: { concept: Concept; size?: number }) {
  const Icon = concepts[concept];
  return <Icon size={size} strokeWidth={1.5} aria-hidden className="shrink-0 text-muted" />;
}
