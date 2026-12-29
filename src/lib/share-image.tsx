import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { ReactNode } from "react";

export const shareSize = { width: 1200, height: 630 };

// Image rendering cannot read CSS variables, so these repeat the light theme from tokens.css.
export const paint = { bg: "#f8f7f4", surface: "#ffffff", ink: "#1b2027", muted: "#56606d", line: "#8996a4", bronze: "#b8712f", silver: "#8996a4", gold: "#d3a21c", goldInk: "#7a5c00" };

const root = process.cwd();
const font = (file: string) => readFile(join(root, "src/assets/fonts", file));

/** A file from /public as a data URI, which is the form the image renderer accepts. */
export async function embed(path: string) {
  const type = path.endsWith(".svg") ? "image/svg+xml" : "image/jpeg";
  return `data:${type};base64,${(await readFile(join(root, "public", path))).toString("base64")}`;
}

const flange = (left: number, color: string) => (
  <div style={{ position: "absolute", left, top: 52, width: 22, height: 72, borderRadius: 5, background: color, border: "1px solid rgba(27,32,39,.35)" }} />
);
const loose = [[28, 78, 16, 20], [84, 92, 11, 50], [128, 74, 14, 8], [178, 90, 17, 35], [236, 76, 12, 60], [282, 91, 15, 15], [330, 77, 13, 42]];
const batches = [470, 560, 650, 740];
const stacks = [1, 2, 3, 3, 4];

/** The hero pipeline, reduced to a strip: loose pieces, then records, then a chart. */
function Strip() {
  return (
    <div style={{ position: "absolute", left: 0, bottom: 0, width: 1200, height: 136, display: "flex" }}>
      {[[0, 400, "#f1e4d6"], [400, 420, "#e6eaee"], [820, 380, "#f6ebc8"]].map(([left, width, background]) => (
        <div key={left} style={{ position: "absolute", left, top: 60, width, height: 56, background, borderTop: `2px solid ${paint.line}`, borderBottom: `2px solid ${paint.line}` }} />
      ))}
      {loose.map(([left, top, s, a]) => <div key={left} style={{ position: "absolute", left, top, width: s, height: s, borderRadius: 3, background: paint.bronze, transform: `rotate(${a}deg)` }} />)}
      {batches.flatMap((x) => [0, 1, 2, 3].map((k) => <div key={`${x}${k}`} style={{ position: "absolute", left: x + (k % 2) * 20, top: 72 + Math.floor(k / 2) * 20, width: 14, height: 14, borderRadius: 3, background: paint.silver }} />))}
      {stacks.flatMap((n, i) => Array.from({ length: n }, (_, k) => <div key={`${i}${k}`} style={{ position: "absolute", left: 890 + i * 58, top: 46 - k * 14, width: 40, height: 10, borderRadius: 3, background: paint.gold }} />))}
      {stacks.map((_, i) => <div key={i} style={{ position: "absolute", left: 890 + i * 58, top: 83, width: 40, height: 10, borderRadius: 3, background: paint.gold }} />)}
      {flange(392, paint.bronze)}
      {flange(810, paint.gold)}
    </div>
  );
}

export async function shareImage(children: ReactNode) {
  const [bold, regular, semibold] = await Promise.all(["FunnelDisplay-Bold.ttf", "FunnelSans-Regular.ttf", "FunnelSans-SemiBold.ttf"].map(font));
  return new ImageResponse(
    (
      <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", background: paint.bg, color: paint.ink, fontFamily: "Sans" }}>
        {children}
        <Strip />
      </div>
    ),
    {
      ...shareSize,
      fonts: [
        { name: "Display", data: bold, weight: 700 },
        { name: "Sans", data: regular, weight: 400 },
        { name: "Sans", data: semibold, weight: 600 },
      ],
    },
  );
}
