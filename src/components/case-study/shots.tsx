"use client";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Shot } from "@/data/case-studies/types";

/** Screenshots, with a full-size viewer because dashboard text is small. */
export function Shots({ items }: { items: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<number | null>(null);
  const open = at === null ? null : items[at];
  const show = (i: number) => {
    setAt(i);
    dialog.current?.showModal();
  };
  const step = (by: number) => setAt((i) => (i === null ? i : (i + by + items.length) % items.length));
  const portrait = items.some((s) => s.height > s.width);
  const layout = portrait ? "md:grid-cols-3" : items.length > 1 ? "md:grid-cols-2" : "";
  return (
    <>
      <ul className={`grid items-start gap-x-5 gap-y-9 ${layout}`}>
        {items.map((s, i) => (
          <li key={s.src}>
            <figure>
              <button type="button" onClick={() => show(i)} className="group relative block w-full overflow-hidden rounded-xl border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-card">
                <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes={portrait ? "(min-width: 48rem) 26rem, 100vw" : "(min-width: 48rem) 40rem, 100vw"} className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]" />
                <span aria-hidden className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-lg bg-ink text-bg opacity-85"><Maximize2 size={16} /></span>
                <span className="sr-only">Open full size</span>
              </button>
              <figcaption className="mt-3 text-muted">{s.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Screenshot viewer"
        onClose={() => setAt(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        className="viewer m-auto max-h-[94dvh] w-[min(96vw,100rem)] max-w-none overflow-hidden rounded-xl border border-line bg-surface p-0 text-ink"
      >
        {open && (
          <div className="flex max-h-[94dvh] flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-line py-2 pr-2 pl-4 md:pl-5">
              <p className="text-sm md:text-base">{open.caption}</p>
              <div className="flex shrink-0">
                {items.length > 1 && <>
                  <button type="button" aria-label="Previous screenshot" onClick={() => step(-1)} className="grid size-11 place-items-center rounded-lg hover:bg-sunken"><ArrowLeft size={20} /></button>
                  <button type="button" aria-label="Next screenshot" onClick={() => step(1)} className="grid size-11 place-items-center rounded-lg hover:bg-sunken"><ArrowRight size={20} /></button>
                </>}
                <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="grid size-11 place-items-center rounded-lg hover:bg-sunken"><X size={20} /></button>
              </div>
            </div>
            {/* On phones the image keeps a readable width and scrolls sideways */}
            <div tabIndex={0} role="region" aria-label="Full-size screenshot" className="min-h-0 overflow-auto bg-white">
              <Image key={open.src} src={open.src} alt={open.alt} width={open.width} height={open.height} unoptimized className="mx-auto h-auto w-full min-w-[46rem]" style={{ maxWidth: open.width }} />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
