import type { ComponentType } from "react";
import { LakehouseCover, QualityCover, RetailCover, StreamingCover } from "@/components/covers/covers";
import type { Project } from "@/data/projects";

const covers: Record<Project["cover"], ComponentType> = { lakehouse: LakehouseCover, streaming: StreamingCover, quality: QualityCover, retail: RetailCover };

/** Original artwork for each project. Real screenshots live inside the case studies. */
export function ProjectVisual({ project, className = "aspect-[16/9]" }: { project: Project; className?: string }) {
  const Cover = covers[project.cover];
  return <div className={`overflow-hidden ${className}`}><Cover /></div>;
}
