"use client";
import { useEffect, useRef, useState } from "react";

/** Sticky contents bar. It scrolls sideways when the sections do not fit. */
export function SectionNav({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState("");
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const passed = items.filter(({ id }) => document.getElementById(id)!.getBoundingClientRect().top <= line);
      setActive(passed.at(-1)?.id ?? "");
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  // Keep the current section visible without moving the page itself.
  useEffect(() => {
    const ul = list.current;
    const link = ul?.querySelector<HTMLElement>("[aria-current]");
    ul?.scrollTo({ left: link ? link.offsetLeft - (ul.clientWidth - link.offsetWidth) / 2 : 0 });
  }, [active]);

  return (
    <nav aria-label="On this page" className="sticky top-16 z-30 border-y border-line bg-bg">
      <ul ref={list} className="shell relative flex gap-6 overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth">
        {items.map((s) => (
          <li key={s.id} className="shrink-0">
            <a href={`#${s.id}`} aria-current={active === s.id ? "location" : undefined} className="flex min-h-12 items-center border-b-2 border-transparent text-[0.9375rem] text-muted transition-colors hover:text-ink aria-[current]:border-[var(--mark-gold)] aria-[current]:text-ink">{s.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
