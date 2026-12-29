"use client";
import { useEffect, useRef } from "react";

const fmt = (n: number) => n.toLocaleString("en-US");

/** The real value is in the HTML. JS only replays it once, on first view. */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let start = 0;
      const tick = (now: number) => {
        start ||= now;
        const t = Math.min(1, (now - start) / 900);
        el.textContent = `${fmt(Math.round(value * (1 - (1 - t) ** 3)))}${suffix}`;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = `${fmt(value)}${suffix}`;
    };
  }, [value, suffix]);
  return (
    <>
      <span className="sr-only">{fmt(value)}{suffix}</span>
      <span aria-hidden ref={ref} className="tabular-nums">{fmt(value)}{suffix}</span>
    </>
  );
}
