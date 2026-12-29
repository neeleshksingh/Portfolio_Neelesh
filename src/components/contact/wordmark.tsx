"use client";
import { useRef } from "react";
import { site } from "@/data/site";

/** Letters thicken as the pointer passes, using the font's own weight axis. */
export function Wordmark() {
  const ref = useRef<HTMLParagraphElement>(null);
  const paint = (x: number | null) => {
    for (const el of ref.current?.querySelectorAll<HTMLElement>("[data-letter]") ?? []) {
      const r = el.getBoundingClientRect();
      const near = x === null ? 0 : Math.max(0, 1 - Math.abs(x - (r.left + r.width / 2)) / 260);
      el.style.fontVariationSettings = `"wght" ${Math.round(300 + near * 500)}`;
    }
  };
  return (
    <p
      ref={ref}
      aria-hidden
      onPointerMove={(e) => e.pointerType === "mouse" && paint(e.clientX)}
      onPointerLeave={() => paint(null)}
      className="shell flex justify-between font-display text-[clamp(3.5rem,19vw,16.5rem)] leading-[0.9] select-none"
    >
      {[...site.name.split(" ")[0].toUpperCase()].map((c, i) => (
        <span key={i} data-letter className="transition-[font-variation-settings] duration-300 ease-out" style={{ fontVariationSettings: '"wght" 300' }}>{c}</span>
      ))}
    </p>
  );
}
