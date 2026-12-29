import Image from "next/image";
import type { Project } from "@/data/projects";
import olist from "@/data/olist.json";

/** Real screenshots where a repository has them, otherwise a diagram of real project data. */
export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { cover } = project;
  if (cover === "dates") return <DateReadings />;
  if (cover === "reviews") return <ReviewChart />;
  return (
    <Image src={cover.src} alt={cover.alt} width={1200} height={750} priority={priority} sizes="(min-width: 64rem) 42rem, 100vw"
      className="aspect-[16/10] w-full bg-white object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
  );
}

const ink = { fill: "var(--ink)" };
const muted = { fill: "var(--muted)" };

/** The seven-digit enrollment date from the SkyPoints sample file, and what it could mean. */
function DateReadings() {
  const readings = ["5 Oct 2022", "10 May 2022", "2 May 2022", "5 Feb 2022"];
  return (
    <svg viewBox="0 0 560 320" role="img" aria-label="The seven-digit value 1052022 could mean 5 October, 10 May, 2 May or 5 February 2022, so the record goes to quarantine" className="viz block w-full">
      <text x="28" y="118" style={muted}>In the file</text>
      <rect x="28" y="130" width="164" height="54" rx="8" fill="var(--bronze-soft)" stroke="var(--mark-bronze)" />
      <text x="110" y="165" textAnchor="middle" className="viz-big" style={ink}>1052022</text>
      <text x="306" y="34" style={muted}>Possible dates</text>
      {readings.map((r, i) => (
        <g key={r}>
          <path d={`M192 157 C250 157 246 ${69 + i * 48} 306 ${69 + i * 48}`} fill="none" stroke="var(--mark-silver)" strokeWidth="1.75" strokeDasharray="4 5" />
          <rect x="306" y={50 + i * 48} width="226" height="38" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
          <text x="322" y={75 + i * 48} style={ink}>{r}</text>
        </g>
      ))}
      <rect x="28" y="256" width="504" height="42" rx="8" fill="var(--reject-soft)" stroke="var(--reject)" />
      <text x="280" y="283" textAnchor="middle" style={{ fill: "var(--reject)", fontWeight: 600 }}>Four readings, so it is quarantined</text>
    </svg>
  );
}

/** Drawn from the same results file as the homepage analysis. */
function ReviewChart() {
  const { rows } = olist.delivery;
  const y = (v: number) => 252 - v * 38;
  return (
    <svg viewBox="0 0 560 320" role="img" aria-label={`Average review score by days to deliver: ${rows.map((r) => `${r.label} days, ${r.value}`).join("; ")}`} className="viz block w-full">
      <text x="28" y="34" style={{ ...ink, fontWeight: 600 }}>Average review, by days to deliver</text>
      <path d="M28 252H532" stroke="var(--line-strong)" />
      {rows.map((r, i) => (
        <g key={r.label}>
          <path d={`M${36 + i * 84} 252V${y(r.value) + 4}q0 -4 4 -4h60q4 0 4 4V252Z`} fill="var(--chart-pos)" className="origin-bottom transition-transform duration-500 ease-out [transform-box:fill-box] group-hover:scale-y-[1.03]" />
          <text x={70 + i * 84} y={y(r.value) - 9} textAnchor="middle" style={ink}>{r.value.toFixed(2)}</text>
          <text x={70 + i * 84} y="274" textAnchor="middle" style={muted}>{r.label}</text>
        </g>
      ))}
      <text x="28" y="304" style={muted}>Olist dataset, delivered orders</text>
    </svg>
  );
}
