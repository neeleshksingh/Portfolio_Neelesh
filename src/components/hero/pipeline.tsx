"use client";
import { useEffect, useRef, type CSSProperties } from "react";

/**
 * A glass pipeline: raw copper fragments are sieved, squared up into records,
 * and pressed into gold blocks that rise into a chart.
 *
 * Drawn once in SVG and moved only by CSS, so React never re-renders. `s` runs
 * along the flow and `t` across it; the phone version is the same drawing with
 * shorter lengths, rotated 90 degrees.
 */
type Geo = {
  id: "h" | "v";
  view: [number, number];
  place: string;
  r: number;
  half: number;
  chamber: [number, number];
  rotor: number;
  rotorR: number;
  sieves: [number, number];
  batches: number;
  tubes: number[];
  tubeW: number;
  tubeTop: number;
  end: number;
  /** Which side the quarantine branch leaves from. */
  side: 1 | -1;
  drop: number;
  jar: [number, number];
  jarR: number;
  bend: number;
  lane: number;
  record: number;
  block: [number, number];
  scale: number;
  raw: number;
};

const SPEED = 80; // units per second
const BEAT = 1.5; // one batch, and so one gold block, every beat
const STACKS = [2, 3, 4, 4, 6];
const LOOP = BEAT * STACKS.length;

const wide: Geo = {
  id: "h", view: [1600, 254], place: "translate(0 126)", r: 32, half: 72, chamber: [540, 880], rotor: 690, rotorR: 48, sieves: [604, 800],
  batches: 3, tubes: [1172, 1256, 1340, 1424, 1508], tubeW: 42, tubeTop: 122, end: 1572, side: 1, drop: 32, jar: [812, 936], jarR: 21, bend: 20,
  lane: 18, record: 12, block: [32, 8], scale: 0.8, raw: 30,
};
const tall: Geo = {
  id: "v", view: [390, 850], place: "translate(98 0) rotate(90)", r: 28, half: 78, chamber: [180, 410], rotor: 318, rotorR: 47, sieves: [226, 374],
  batches: 2, tubes: [630, 672, 714, 756, 798], tubeW: 30, tubeTop: 172, end: 830, side: -1, drop: 42, jar: [362, 436], jarR: 23, bend: 22,
  lane: 16, record: 10, block: [22, 12], scale: 0.76, raw: 15,
};

const shapes = [
  "M-9 -4 L-2 -10 L8 -6 L10 4 L1 9 L-8 6Z",
  "M0 -9 L9 7 L-9 6Z",
  "M-7 -7 L6 -8 L8 5 L-5 8Z",
  "M-6 0 A6 6 0 1 0 6 0 A6 6 0 1 0 -6 0Z",
  "M-11 -3 L9 -5 L11 1 L-8 5Z",
  "M0 -7 L6 0 L0 7 L-6 0Z",
];
/** Fixed pseudo-random numbers, so server and client draw the same scene. */
const noise = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const n1 = (v: number) => Math.round(v * 10) / 10;
const pct = (seconds: number) => `${n1((100 * seconds) / LOOP)}%`;
const css = (v: Record<string, string | number>) => v as CSSProperties;

function Scene({ g }: { g: Geo }) {
  const url = (name: string) => `url(#${g.id}-${name})`;
  const [c0, c1] = g.chamber;
  const start = g.rotor + 10;
  const sleeve = start + g.batches * BEAT * SPEED;
  const pitch = g.block[1] + 4;
  const slot = (k: number) => -(g.r + pitch * 0.95 + k * pitch); // k = 0 is the lowest visible block
  const side = g.side;
  const qt = side * (g.half + g.drop);
  const branch = `M${g.rotor} ${side * (g.half - 6)} L${g.rotor} ${qt - side * g.bend} Q${g.rotor} ${qt} ${g.rotor + g.bend} ${qt} L${g.jar[0] + 4} ${qt}`;
  const fall = `M${g.rotor} ${side * g.rotorR * 0.5} L${g.rotor} ${qt - side * g.bend} Q${g.rotor} ${qt} ${g.rotor + g.bend} ${qt} L${g.jar[1] - 26} ${qt}`;

  const keyframes = g.tubes
    .map((s, i) => {
      const along = (s - sleeve) / SPEED;
      const up = along + -slot(-1) / SPEED;
      const push = up + 0.45;
      return `@keyframes ${g.id}-rise-${i}{0%{translate:${sleeve}px 0}${pct(along)}{translate:${s}px 0}${pct(up)}{translate:${s}px ${slot(-1)}px}${pct(push)},to{translate:${s}px ${slot(0)}px}}
@keyframes ${g.id}-push-${i}{0%,${pct(up)}{translate:0 0}${pct(push)},to{translate:0 ${-pitch}px}}
@keyframes ${g.id}-spill-${i}{0%,${pct(up)}{opacity:1}${pct(push)},to{opacity:0}}`;
    })
    .join("\n");

  const glass = (key: string, tint: string, x: number, y: number, w: number, h: number, rx = 0) => ({
    back: <rect key={key} x={x} y={y} width={w} height={h} rx={rx} fill={url(`back-${tint}`)} />,
    front: (
      <g key={key}>
        <rect x={x} y={y} width={w} height={h} rx={rx} fill={url("front")} />
        <rect x={x} y={y} width={w} height={h} rx={rx} fill="none" stroke="var(--glass-edge)" strokeWidth="1.5" />
      </g>
    ),
  });
  const pipes = [
    glass("in", "bronze", -40, -g.r, c0 + 46, g.r * 2),
    glass("mid", "silver", c1 - 6, -g.r, sleeve - c1 + 6, g.r * 2),
    glass("out", "gold", sleeve, -g.r, g.end - sleeve, g.r * 2),
    glass("chamber", "silver", c0, -g.half, c1 - c0, g.half * 2, g.half * 0.5),
    glass("jar", "bronze", g.jar[0], qt - g.jarR, g.jar[1] - g.jar[0], g.jarR * 2, g.jarR * 0.45),
  ];

  const flange = (s: number, metal: string, r = g.r, w = 14) => (
    <g key={`${s}${metal}`}>
      <rect x={s - w / 2 - 5} y={-r - 4} width={w + 10} height={2 * r + 8} rx="2" fill={url(metal)} opacity=".8" />
      <rect x={s - w / 2} y={-r - 10 * g.scale} width={w} height={2 * r + 20 * g.scale} rx="3" fill={url(metal)} stroke="var(--metal-line)" strokeWidth=".75" />
    </g>
  );
  const sieve = (s: number, gap: string) => {
    const h = g.half * 0.78;
    return (
      <g className="p-shake">
        <rect x={s - 5} y={-h} width="10" height={h * 2} rx="4" fill={url("steel")} opacity=".9" />
        <path d={`M${s} ${-h + 8}V${h - 8}`} stroke="var(--bg)" strokeWidth="4" strokeDasharray={gap} strokeLinecap="round" />
      </g>
    );
  };
  const goldBlock = (
    <>
      <rect x={-g.block[0] / 2} y={-g.block[1] / 2} width={g.block[0]} height={g.block[1]} rx="2.5" fill={url("brass")} stroke="var(--gold-line)" strokeWidth=".75" />
      <path d={`M${-g.block[0] / 2 + 3} ${-g.block[1] / 2 + 2.5}H${g.block[0] / 2 - 3}`} stroke="var(--metal-shine)" strokeWidth="1.5" strokeLinecap="round" />
    </>
  );
  const across = { x1: 0, y1: 0, x2: 0, y2: 1 };
  const metal = (name: string) => (
    <linearGradient id={`${g.id}-${name}`} {...across}>
      <stop offset="0" stopColor={`var(--${name}-lo)`} /><stop offset=".24" stopColor={`var(--${name}-hi)`} /><stop offset=".55" stopColor={`var(--${name}-mid)`} /><stop offset="1" stopColor={`var(--${name}-lo)`} />
    </linearGradient>
  );

  return (
    <>
      <style>{keyframes}</style>
      <defs>
        {metal("copper")}{metal("steel")}{metal("brass")}{metal("rust")}
        {["bronze", "silver", "gold"].map((c) => (
          <linearGradient key={c} id={`${g.id}-back-${c}`} {...across}>
            <stop offset="0" stopColor={`var(--mark-${c})`} stopOpacity=".34" /><stop offset=".3" stopColor={`var(--mark-${c})`} stopOpacity=".09" /><stop offset=".7" stopColor={`var(--mark-${c})`} stopOpacity=".12" /><stop offset="1" stopColor={`var(--mark-${c})`} stopOpacity=".42" />
          </linearGradient>
        ))}
        <linearGradient id={`${g.id}-front`} {...across}>
          <stop offset="0" stopColor="var(--glass-edge)" stopOpacity=".38" /><stop offset=".09" stopColor="var(--glass-edge)" stopOpacity=".04" />
          <stop offset=".13" stopColor="var(--glass-shine)" stopOpacity="var(--glass-hi)" /><stop offset=".22" stopColor="var(--glass-shine)" stopOpacity="var(--glass-hi)" /><stop offset=".27" stopColor="var(--glass-shine)" stopOpacity="0" />
          <stop offset=".8" stopColor="var(--glass-edge)" stopOpacity="0" /><stop offset=".93" stopColor="var(--glass-edge)" stopOpacity=".26" /><stop offset=".965" stopColor="var(--glass-shine)" stopOpacity="var(--glass-lo)" /><stop offset="1" stopColor="var(--glass-edge)" stopOpacity=".3" />
        </linearGradient>
      </defs>

      <g transform={g.place}>
        {/* Quarantine branch, behind the chamber */}
        <g fill="none">
          <path d={branch} stroke="var(--glass-edge)" strokeWidth={34 * g.scale} />
          <path d={branch} stroke="var(--bg)" strokeWidth={31 * g.scale} />
          <path d={branch} stroke="var(--mark-bronze)" strokeOpacity=".16" strokeWidth={31 * g.scale} />
        </g>
        {/* Chart tubes, open at the top */}
        {g.tubes.map((s) => (
          <rect key={s} x={s - g.tubeW / 2} y={-g.tubeTop} width={g.tubeW} height={g.tubeTop - g.r + 4} rx="7" fill="var(--mark-gold)" fillOpacity=".12" stroke="var(--glass-edge)" strokeWidth="1.5" />
        ))}
        {pipes.map((p) => p.back)}

        {/* Raw events */}
        {Array.from({ length: g.raw }, (_, i) => {
          const phase = (i * 0.618034) % 1;
          const time = g.id === "h" ? 11 : 7; // one shared speed, so fragments never bunch up
          const y = (noise(i, 2) - 0.5) * 2 * (g.r - 13 * g.scale);
          const to = g.rotor - 14;
          return (
            <g key={i} className="p-raw" style={css({ "--from": `${-30}px`, "--to": `${to}px`, "--y": `${n1(y)}px`, "--y2": `${n1(y * 0.5)}px`, translate: `${n1(phase * (to - 40))}px ${n1(y)}px`, animationDuration: `${n1(time)}s`, animationDelay: `${n1(-phase * time)}s` })}>
              <path className="p-tumble" d={shapes[i % shapes.length]} transform={`scale(${n1((0.6 + noise(i, 3) * 0.75) * g.scale * 10) / 10})`} fill={url("copper")} stroke="var(--copper-lo)" strokeWidth=".75" style={{ animationDuration: `${n1(6 + noise(i, 4) * 7)}s`, animationDirection: i % 2 ? "reverse" : "normal" }} />
            </g>
          );
        })}

        {/* Rejected records */}
        {[0, 1, 2].map((i) => (
          <path key={i} className="p-reject" d={shapes[[1, 4, 0][i]]} fill={url("rust")} stroke="var(--rust-lo)" strokeWidth=".75" style={css({ offsetPath: `path("${fall}")`, offsetRotate: `${i * 40}deg`, offsetDistance: `${18 + i * 30}%`, animationDelay: `${-i * 2.5}s` })} />
        ))}
        {[[18, 14, 0], [12, -4, 1], [28, 2, 2], [36, 15, 4], [46, 8, 5]].map(([ds, dt, k], i) => (
          <path key={i} d={shapes[k]} transform={`translate(${g.jar[1] - ds * g.scale} ${qt + dt * g.scale}) rotate(${i * 53}) scale(${0.9 * g.scale})`} fill={url("rust")} stroke="var(--rust-lo)" strokeWidth=".75" />
        ))}

        {/* Clean records, six to a batch */}
        {Array.from({ length: g.batches }, (_, b) => (
          <g key={b} className="p-batch" style={css({ "--from": `${start}px`, "--to": `${sleeve}px`, translate: `${start + 46 + b * BEAT * SPEED}px 0`, animationDuration: `${g.batches * BEAT}s`, animationDelay: `${-b * BEAT}s` })}>
            {[-1, 0, 1].flatMap((row) => [-1, 1].map((col) => (
              <rect key={`${row}${col}`} x={col * g.record * 0.7 - g.record / 2} y={row * g.lane - g.record / 2} width={g.record} height={g.record} rx="2" fill={url("steel")} stroke="var(--steel-lo)" strokeWidth=".75" />
            )))}
          </g>
        ))}

        {/* Sieves and sorting wheel */}
        {sieve(g.sieves[0], "0.1 13")}
        <g className="p-spin">
          <circle cx={g.rotor} cy="0" r={g.rotorR} fill="var(--mark-silver)" fillOpacity=".08" stroke={url("steel")} strokeWidth={5 * g.scale} />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 45} ${g.rotor} 0)`} d={`M${g.rotor + 14 * g.scale} 0 Q${g.rotor + g.rotorR * 0.6} ${-10 * g.scale} ${g.rotor + g.rotorR - 3} ${-3 * g.scale}`} fill="none" stroke="var(--steel-mid)" strokeWidth={4 * g.scale} strokeLinecap="round" />
          ))}
        </g>
        <circle cx={g.rotor} cy="0" r={15 * g.scale} fill={url("steel")} stroke="var(--metal-line)" strokeWidth=".75" />
        <circle cx={g.rotor} cy="0" r={5 * g.scale} fill="var(--steel-lo)" />
        {sieve(g.sieves[1], `0.1 ${g.lane / 2}`)}

        {/* Analytics-ready blocks */}
        {g.tubes.map((s, i) => (
          <g key={s}>
            <g className="p-loop" style={{ translate: `${n1(sleeve + ((s - sleeve) * i) / 5)}px 0`, animationName: `${g.id}-rise-${i}`, animationDuration: `${LOOP}s`, animationDelay: `${-i * BEAT}s` }}>{goldBlock}</g>
            <g className="p-loop" style={{ animationName: `${g.id}-push-${i}`, animationDuration: `${LOOP}s`, animationDelay: `${-i * BEAT}s` }}>
              {Array.from({ length: STACKS[i] }, (_, k) => (
                <g key={k} transform={`translate(${s} ${slot(k)})`}>
                  <g className={k === STACKS[i] - 1 ? "p-loop" : undefined} style={k === STACKS[i] - 1 ? { animationName: `${g.id}-spill-${i}`, animationDuration: `${LOOP}s`, animationDelay: `${-i * BEAT}s` } : undefined}>{goldBlock}</g>
                </g>
              ))}
            </g>
            <path d={`M${s - g.tubeW / 2 + 5} ${-g.tubeTop + 10}V${-g.r - 8}`} stroke="var(--glass-shine)" strokeOpacity="var(--glass-hi)" strokeWidth="4" strokeLinecap="round" />
            <rect x={s - g.tubeW / 2 - 4} y={-g.r - 7 * g.scale} width={g.tubeW + 8} height={10 * g.scale} rx="3" fill={url("brass")} stroke="var(--metal-line)" strokeWidth=".75" />
          </g>
        ))}

        {pipes.map((p) => p.front)}

        {/* Joints. The wide sleeve is the press that turns a batch into a block. */}
        {flange(c0 * 0.36, "copper")}
        {flange(c0 * 0.72, "copper")}
        {flange(c0, "copper", g.r + 8 * g.scale, 20)}
        {flange(c1, "steel", g.r + 8 * g.scale, 20)}
        {flange(sleeve, "brass", g.r + 3, 52 * g.scale)}
        {flange(g.end, "brass", g.r + 2, 16)}
        <rect x={g.rotor - 24 * g.scale} y={side * g.half - 6} width={48 * g.scale} height="12" rx="3" fill={url("steel")} stroke="var(--metal-line)" strokeWidth=".75" />
        <rect x={g.jar[0] - 7} y={qt - 23 * g.scale} width="12" height={46 * g.scale} rx="3" fill={url("copper")} stroke="var(--metal-line)" strokeWidth=".75" />

        {/* Hover: the stage under the pointer warms up */}
        {([["bronze", -40, c0], ["silver", c0, sleeve - 30], ["gold", sleeve - 30, g.end + 40]] as const).map(([c, a, b]) => (
          <rect key={c} className="p-glow" x={a} y={-g.tubeTop} width={b - a} height={g.tubeTop + g.half} fill={url(`glow-${c}`)} />
        ))}
        <defs>
          {["bronze", "silver", "gold"].map((c) => (
            <radialGradient key={c} id={`${g.id}-glow-${c}`}><stop offset="0" stopColor={`var(--mark-${c})`} stopOpacity=".3" /><stop offset="1" stopColor={`var(--mark-${c})`} stopOpacity="0" /></radialGradient>
          ))}
        </defs>
      </g>
    </>
  );
}

const stages = [
  { stage: "source", layer: "Source / Bronze", title: "Raw events", body: "Unstructured data entering the system.", at: "left-[43%] top-[3%]" },
  { stage: "process", layer: "Process / Silver", title: "Clean, typed and tested", body: "Validated, deduplicated and transformed records.", at: "left-[50%] top-[21%]" },
  { stage: "insight", layer: "Insight / Gold", title: "Analytics-ready data", body: "Reliable data ready for reporting and decisions.", at: "left-[43%] top-[57%]" },
] as const;
const alt = "A transparent pipeline. Irregular raw fragments enter, a processing chamber sorts them into aligned records and diverts invalid ones to quarantine, and gold blocks rise into a chart.";

export function Pipeline() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-paused", !e.isIntersecting));
    io.observe(el);
    // Changing the playback rate keeps every part in step; changing durations would make them jump.
    const pace = (rate: number) => () => el.getAnimations({ subtree: true }).forEach((a) => a.updatePlaybackRate(rate));
    const faster = pace(1.6), normal = pace(1);
    el.addEventListener("pointerenter", faster);
    el.addEventListener("pointerleave", normal);
    return () => {
      io.disconnect();
      el.removeEventListener("pointerenter", faster);
      el.removeEventListener("pointerleave", normal);
    };
  }, []);

  return (
    <figure ref={ref} className="pipeline">
      <div className="relative hidden md:block">
        <svg viewBox={`0 0 ${wide.view.join(" ")}`} role="img" aria-label={alt} className="block w-full"><Scene g={wide} /></svg>
        <span className="absolute top-[90.5%] left-[59.6%] -translate-y-1/2 text-sm text-muted">Quarantine<span className="hidden lg:inline">: invalid records held for review</span></span>
      </div>
      <figcaption className="hidden border-t border-line md:grid md:grid-cols-[33.75%_32.5%_1fr]">
        {stages.map((s) => (
          <div key={s.stage} data-stage={s.stage} className="py-3 pr-4 pl-[max(1.25rem,calc((100vw-77.5rem)/2))] not-first:pl-5">
            <p className="text-sm font-medium text-[var(--s)]">{s.layer}</p>
            <p className="font-display text-xl font-semibold">{s.title}</p>
            <p className="mt-0.5 text-muted">{s.body}</p>
          </div>
        ))}
      </figcaption>
      <div className="relative mx-auto max-w-[26rem] md:hidden">
        <svg viewBox={`0 0 ${tall.view.join(" ")}`} role="img" aria-label={alt} className="block w-full"><Scene g={tall} /></svg>
        {stages.map((s) => (
          <div key={s.stage} data-stage={s.stage} className={`absolute right-4 ${s.at}`}>
            <p className="text-sm font-medium text-[var(--s)]">{s.layer}</p>
            <p className="font-display text-lg leading-tight font-semibold">{s.title}</p>
            <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{s.body}</p>
          </div>
        ))}
        <p className="absolute top-[45.5%] left-[64%] text-sm text-muted">Quarantine</p>
      </div>
    </figure>
  );
}
