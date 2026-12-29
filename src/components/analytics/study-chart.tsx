"use client";
import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { show, type Study } from "@/data/analytics";
import { useMedia } from "@/hooks/use-media";

const tick = { fill: "var(--muted)", fontSize: 12.5 };

function Tip({ active, payload, label, study }: { active?: boolean; payload?: { value: number }[]; label?: string; study: Study }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-line bg-surface px-3 py-2 text-sm shadow-card">
      <span className="text-muted">{label}</span> <strong className="ml-1 font-semibold">{show(study, payload[0].value)}</strong>
    </div>
  );
}

export default function StudyChart({ study }: { study: Study }) {
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const ranked = study.chart === "ranked";
  const anim = { isAnimationActive: !still, animationDuration: 500, animationEasing: "ease-out" as const };
  const tip = <Tooltip cursor={{ fill: "var(--sunken)", stroke: "none" }} content={<Tip study={study} />} />;
  return (
    <ResponsiveContainer width="100%" height="100%">
      {ranked ? (
        <BarChart data={study.rows} layout="vertical" margin={{ left: 0, right: 48, top: 4, bottom: 4 }} accessibilityLayer>
          <XAxis type="number" hide domain={[0, "dataMax"]} />
          <YAxis type="category" dataKey="label" width={118} tick={tick} axisLine={false} tickLine={false} />
          {tip}
          <Bar dataKey="value" fill="var(--chart-pos)" radius={[0, 4, 4, 0]} maxBarSize={24} {...anim}>
            <LabelList dataKey="value" position="right" formatter={(v) => show(study, Number(v))} style={{ fill: "var(--ink)", fontSize: 13 }} />
          </Bar>
        </BarChart>
      ) : (
        <BarChart data={study.rows} margin={{ left: 0, right: 4, top: 20, bottom: 0 }} accessibilityLayer>
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis dataKey="label" tick={tick} axisLine={false} tickLine={false} interval={study.rows.length < 10 ? 0 : "preserveStartEnd"} minTickGap={6} />
          <YAxis width={48} domain={study.domain} ticks={study.domain ? [0, 1, 2, 3, 4, 5] : undefined} tick={tick} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v}${study.unit}`} />
          {tip}
          <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="var(--chart-pos)" maxBarSize={study.rows.length > 12 ? 30 : 56} {...anim}>
            {study.rows.length < 10 && <LabelList dataKey="value" position="top" formatter={(v) => show(study, Number(v))} style={{ fill: "var(--ink)", fontSize: 13 }} />}
          </Bar>
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}
