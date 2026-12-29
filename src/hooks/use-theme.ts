"use client";
import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";
const read = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

export const useTheme = () => useSyncExternalStore(subscribe, read, () => "light" as Theme);

export function setTheme(next: Theme, origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const apply = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || still) return apply();
  if (origin) {
    root.style.setProperty("--tx", `${origin.x}px`);
    root.style.setProperty("--ty", `${origin.y}px`);
  }
  document.startViewTransition(() => flushSync(apply));
}
