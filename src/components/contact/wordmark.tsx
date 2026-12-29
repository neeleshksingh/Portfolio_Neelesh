"use client";
import { useRef } from "react";
import { site } from "@/data/site";

/** Letters thicken as the pointer passes, using the font's own weight axis. */
export function Wordmark() {
  const ref = useRef<HTMLParagraphElement>(null);
  const paint = (x: number | null) => {
    for (const el of ref.current?.children ?? []) {
      const r = el.getBoundingClientRect();
      const near = x === null ? 0 : Math.max(0, 1 - Math.abs(x - (r.left + r.width / 2)) / 320);
      (el as HTMLElement).style.fontVariationSettings = `"wght" ${Math.round(300 + near * 500)}`;
    }
  };
  return (
    <p
      ref={ref}
      aria-hidden
      onPointerMove={(e) => e.pointerType === "mouse" && paint(e.clientX)}
      onPointerLeave={() => paint(null)}
      className="shell flex justify-between font-display text-[clamp(3rem,14vw,12.5rem)] leading-none select-none"
    >
      {[...site.wordmark].map((c, i) => (
        <span key={i} className="flex-1 text-center transition-[font-variation-settings] duration-300 ease-out first:text-left last:text-right" style={{ fontVariationSettings: '"wght" 300' }}>{c}</span>
      ))}
    </p>
  );
}
