import type { ReactNode } from "react";

/** A small isometric drawing kit. Units are arbitrary; `U` turns them into pixels. */
export type Tone = "copper" | "steel" | "brass" | "rust" | "blue" | "plate";
export type P3 = [x: number, y: number, z: number];

const f = (n: number) => Math.round(n * 10) / 10;
export const U = 38;
export const at = ([x, y, z]: P3): [number, number] => [f(600 + (x - y) * 0.866 * U), f(350 + (x + y) * 0.5 * U - z * U)];
const poly = (...pts: P3[]) => pts.map((p) => at(p).join()).join(" ");

const face: Record<Tone, [top: string, left: string, right: string]> = {
  copper: ["var(--copper-hi)", "var(--copper-mid)", "var(--copper-lo)"],
  steel: ["var(--steel-hi)", "var(--steel-mid)", "var(--steel-lo)"],
  brass: ["var(--brass-hi)", "var(--brass-mid)", "var(--brass-lo)"],
  rust: ["var(--rust-hi)", "var(--rust-mid)", "var(--rust-lo)"],
  blue: ["var(--blue-hi)", "var(--blue-mid)", "var(--blue-lo)"],
  plate: ["var(--plate-hi)", "var(--plate-mid)", "var(--plate-lo)"],
};

export function Box({ p: [x, y, z], s: [w, d, h], t }: { p: P3; s: P3; t: Tone }) {
  const [top, left, right] = face[t];
  const T = z + h;
  return (
    <g strokeLinejoin="round" strokeWidth=".6">
      <polygon points={poly([x, y + d, T], [x + w, y + d, T], [x + w, y + d, z], [x, y + d, z])} fill={left} stroke={left} />
      <polygon points={poly([x + w, y, T], [x + w, y + d, T], [x + w, y + d, z], [x + w, y, z])} fill={right} stroke={right} />
      <polygon points={poly([x, y, T], [x + w, y, T], [x + w, y + d, T], [x, y + d, T])} fill={top} stroke={top} />
    </g>
  );
}

/** Thin sheets with a gap between them, like versions of the same table. */
export function Layers({ p: [x, y, z], w, n = 3, t }: { p: P3; w: number; n?: number; t: Tone }) {
  return Array.from({ length: n }, (_, i) => <Box key={i} p={[x, y, z + i * 0.34]} s={[w, w, 0.2]} t={t} />);
}

export function Cylinder({ p, r, h, t, bands = 3 }: { p: P3; r: number; h: number; t: Tone; bands?: number }) {
  const [top, left, right] = face[t];
  const rx = f(r * 1.2247 * U), ry = f(r * 0.7071 * U);
  const [cx, base] = at(p);
  const each = (h * U) / bands;
  return Array.from({ length: bands }, (_, i) => {
    const y0 = base - i * each, y1 = f(y0 - each * 0.82);
    return (
      <g key={i}>
        <path d={`M${f(cx - rx)} ${y1}V${f(y0)}A${rx} ${ry} 0 0 0 ${cx} ${f(y0 + ry)}V${f(y1 + ry)}Z`} fill={left} />
        <path d={`M${f(cx + rx)} ${y1}V${f(y0)}A${rx} ${ry} 0 0 1 ${cx} ${f(y0 + ry)}V${f(y1 + ry)}Z`} fill={right} />
        <ellipse cx={cx} cy={y1} rx={rx} ry={ry} fill={top} />
      </g>
    );
  });
}

/** Glass pipe through a list of points, with records moving inside. */
export function Pipe({ via, c = "var(--copper-mid)", w = 17 }: { via: P3[]; c?: string; w?: number }) {
  const d = `M${via.map((p) => at(p).join(" ")).join("L")}`;
  return (
    <g fill="none" strokeLinejoin="round">
      <path d={d} stroke="var(--glass-edge)" strokeWidth={w} />
      <path d={d} stroke="var(--plate-hi)" strokeWidth={w - 3} />
      <path d={d} stroke={c} strokeOpacity=".22" strokeWidth={w - 3} />
      <path d={d} stroke={c} strokeWidth={w * 0.4} strokeLinecap="round" className="beads" />
    </g>
  );
}

export function Line({ via, dashed, c = "var(--line-strong)", w = 2.5 }: { via: P3[]; dashed?: boolean; c?: string; w?: number }) {
  return <path d={`M${via.map((p) => at(p).join(" ")).join("L")}`} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dashed ? "2 7" : undefined} />;
}

/** A table lying flat: a coloured header and ruled rows. */
export function Table({ p: [x, y, z], s: [w, d], t, rows = 4 }: { p: P3; s: [number, number]; t: Tone; rows?: number }) {
  const T = z + 0.28, head = 0.62;
  const step = (d - head) / rows;
  return (
    <g>
      <Box p={[x, y, z]} s={[w, d, 0.28]} t="plate" />
      <polygon points={poly([x, y, T], [x + w, y, T], [x + w, y + head, T], [x, y + head, T])} fill={face[t][1]} />
      {Array.from({ length: rows }, (_, i) => {
        const yy = y + head + step * (i + 0.5);
        return <g key={i}><Line via={[[x + 0.25, yy, T], [x + w * 0.42, yy, T]]} w={5} c={face[t][1]} /><Line via={[[x + w * 0.55, yy, T], [x + w - (i % 2 ? 0.6 : 0.3), yy, T]]} w={5} c="var(--plate-lo)" /></g>;
      })}
    </g>
  );
}

/** Official logo on a small card, held above the thing it names. */
export function Badge({ p, logo, lift = 70, size = 66 }: { p: P3; logo: string; lift?: number; size?: number }) {
  const [x, y] = at(p);
  const top = y - lift - size, flip = ["kafka", "pandas", "mysql"].includes(logo);
  return (
    <g className="cover-badge">
      <path d={`M${x} ${y}V${top + size}`} stroke="var(--line-strong)" strokeWidth="2" />
      <circle cx={x} cy={y} r="4" fill="var(--line-strong)" />
      <rect x={x - size / 2} y={top} width={size} height={size} rx="15" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.25" />
      <image href={`/logos/${logo}.svg`} x={x - size * 0.29} y={top + size * 0.21} width={size * 0.58} height={size * 0.58} className={flip ? "logo-flip" : undefined} />
    </g>
  );
}

const lines = Array.from({ length: 23 }, (_, i) => -22 + i * 2);
export function Stage({ id, label, tint, shift = [0, 0], children }: { id: string; label: string; tint: string; shift?: [number, number]; children: ReactNode }) {
  return (
    <svg viewBox="0 0 1200 675" role="img" aria-label={label} className="cover block size-full" style={{ background: tint }}>
      <defs>
        <radialGradient id={`${id}-fade`} cx=".5" cy=".55" r=".62"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <mask id={`${id}-mask`}><rect width="1200" height="675" fill={`url(#${id}-fade)`} /></mask>
      </defs>
      <rect width="1200" height="675" fill={tint} />
      <g mask={`url(#${id}-mask)`} stroke="var(--line-strong)" strokeOpacity=".28" strokeWidth="1">
        {lines.map((n) => <path key={n} d={`M${at([n, -24, 0]).join(" ")}L${at([n, 24, 0]).join(" ")}M${at([-24, n, 0]).join(" ")}L${at([24, n, 0]).join(" ")}`} />)}
      </g>
      <g transform={`translate(${shift.join(" ")})`}>{children}</g>
    </svg>
  );
}
