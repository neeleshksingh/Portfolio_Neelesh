import Image from "next/image";
import photo from "../../../public/profile/neelesh-kumar-singh.jpg";
import { site } from "@/data/site";

/** Loose fragments arrive on the left and leave as ordered blocks on the right. */
const loose = [[16, 70, 9, 20], [40, 128, 6, 50], [8, 176, 7, 10], [34, 226, 10, 35], [14, 292, 6, 65], [44, 330, 8, 15], [22, 384, 7, 40]];
const stacks = [2, 3, 5];

export function Portrait() {
  return (
    <figure className="relative mx-auto w-full max-w-[17.5rem] sm:max-w-[20rem] md:w-[clamp(8.25rem,min(25vw,calc((100svh-4rem-16vw-10rem)*0.78)),21rem)] md:max-w-none">
      <svg aria-hidden viewBox="0 0 480 460" className="absolute top-0 -left-[15%] h-full w-[130%] overflow-visible">
        <rect x="26" y="150" width="428" height="2" fill="var(--line-strong)" opacity=".45" />
        {loose.map(([x, y, r, a]) => <rect key={y} x={x - r} y={y - r} width={r * 2} height={r * 2} rx={r * 0.45} transform={`rotate(${a} ${x} ${y})`} fill="var(--mark-bronze)" opacity={0.45 + r * 0.05} />)}
        {stacks.map((n, i) => Array.from({ length: n }, (_, k) => <rect key={`${i}${k}`} x={418 + i * 21} y={398 - k * 14} width="16" height="10" rx="2" fill="var(--mark-gold)" />))}
      </svg>
      <div className="relative overflow-hidden rounded-[1.1rem] border border-line-strong bg-surface p-2 shadow-card">
        <Image src={photo} alt={`Portrait of ${site.name}`} preload placeholder="blur" sizes="(min-width: 48rem) 21rem, 20rem" className="aspect-[4/5] w-full rounded-[0.7rem] object-cover" />
        <span aria-hidden className="mt-2 flex h-1.5 gap-1 [&>*]:flex-1 [&>*]:rounded-full"><i className="bg-[var(--mark-bronze)]" /><i className="bg-[var(--mark-silver)]" /><i className="bg-[var(--mark-gold)]" /></span>
      </div>
    </figure>
  );
}
