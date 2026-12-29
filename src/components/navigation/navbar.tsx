"use client";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, domAnimation, LazyMotion, useScroll } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string>("home");
  useEffect(() => {
    if (!enabled) return;
    const els = navigation.map((n) => document.getElementById(n.id)).filter((e) => e !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      // Page order differs from nav order, so take the lowest section above the line.
      const passed = els
        .map((e) => ({ id: e.id, top: e.getBoundingClientRect().top }))
        .filter((e) => e.top <= line)
        .sort((a, b) => b.top - a.top);
      setActive(atEnd ? "contact" : (passed[0]?.id ?? "home"));
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled]);
  return enabled ? active : "";
}

export function Navbar({ resume }: { resume: boolean }) {
  const home = usePathname() === "/";
  const active = useActiveSection(home);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const href = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <LazyMotion features={domAnimation} strict>
      <header className="sticky top-0 z-40 border-b border-line bg-bg">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <Link href={home ? "#home" : "/"} className="flex min-h-11 items-center font-display text-lg font-semibold tracking-[-0.01em] whitespace-nowrap" onClick={() => setOpen(false)}>
            {site.name}
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <a href={href(id)} aria-current={active === id ? "location" : undefined} className="group relative flex h-16 items-center px-3 text-[0.9375rem] text-muted transition-colors hover:text-ink aria-[current]:text-ink xl:px-3.5">
                    {label}
                    <span aria-hidden className="absolute inset-x-3 bottom-4 h-0.5 origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100 group-aria-[current]:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            {resume && (
              <a href={site.resumePath} download className="mr-1 hidden min-h-11 items-center gap-2 rounded-lg border border-line-strong px-3.5 text-[0.9375rem] font-medium transition-colors hover:border-ink sm:inline-flex">
                <Download size={16} aria-hidden /> Resume
              </a>
            )}
            <ThemeToggle />
            <button ref={menuButton} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-lg hover:bg-sunken lg:hidden">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Reading progress, coloured by pipeline stage */}
        <m.div aria-hidden style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 -bottom-px flex h-0.5 origin-left">
          <span className="flex-1 bg-[var(--mark-bronze)]" />
          <span className="flex-1 bg-[var(--mark-silver)]" />
          <span className="flex-1 bg-[var(--mark-gold)]" />
        </m.div>

        <AnimatePresence>
          {open && (
            <m.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
              className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-bg lg:hidden"
            >
              <ul className="shell relative py-6">
                <li aria-hidden className="absolute top-12 bottom-14 left-[5px] w-px bg-line-strong" />
                {navigation.map(({ id, label }, i) => (
                  <m.li key={id} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 + i * 0.03, duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}>
                    <a href={href(id)} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined} className="group flex min-h-14 items-center gap-5 font-display text-2xl text-muted aria-[current]:text-ink">
                      <span aria-hidden className="relative size-[11px] rounded-full border-2 border-line-strong bg-bg group-aria-[current]:border-[var(--mark-gold)] group-aria-[current]:bg-[var(--mark-gold)]" />
                      {label}
                    </a>
                  </m.li>
                ))}
                {resume && (
                  <li className="mt-6"><a href={site.resumePath} download className="btn w-full"><Download size={17} aria-hidden /> Download resume</a></li>
                )}
              </ul>
            </m.nav>
          )}
        </AnimatePresence>
      </header>
    </LazyMotion>
  );
}
