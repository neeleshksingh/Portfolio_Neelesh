"use client";
import { setTheme, useTheme } from "@/hooks/use-theme";

/** A sun that is eclipsed into a moon. */
export function ThemeToggle() {
  const dark = useTheme() === "dark";
  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTheme(dark ? "light" : "dark", { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className="grid size-11 place-items-center rounded-lg text-ink transition-colors hover:bg-sunken"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
        <mask id="eclipse">
          <rect width="24" height="24" fill="#fff" />
          <circle cx="17" cy="7" r="7" fill="#000" className="transition-transform duration-500 ease-out" style={{ transform: dark ? "none" : "translate(12px,-12px)" }} />
        </mask>
        <circle cx="12" cy="12" r="9" fill="currentColor" mask="url(#eclipse)" className="origin-center transition-transform duration-500 ease-out" style={{ transform: dark ? "scale(1)" : "scale(.55)" }} />
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="origin-center transition-[opacity,transform] duration-500 ease-out" style={{ opacity: dark ? 0 : 1, transform: dark ? "rotate(-45deg) scale(.6)" : "none" }}>
          {Array.from({ length: 8 }, (_, i) => <path key={i} d="M12 1.5v2" transform={`rotate(${i * 45} 12 12)`} />)}
        </g>
      </svg>
    </button>
  );
}
