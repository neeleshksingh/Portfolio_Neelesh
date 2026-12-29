import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { logoFor } from "@/data/tech";
import { embed, paint, shareImage, shareSize } from "@/lib/share-image";

export const alt = `Project case study by ${site.name}`;
export const size = shareSize;
export const contentType = "image/png";
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export default async function ProjectImage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) return new Response("Not found", { status: 404 });
  const files = p.stack.map(logoFor).filter((f) => f !== undefined);
  const logos = await Promise.all([...new Set(files)].map((f) => embed(`logos/${f}.svg`)));
  return shareImage(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", padding: "56px 72px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 27 }}>
        <span style={{ fontWeight: 600 }}>{site.name}</span>
        <span style={{ color: paint.muted }}>{p.context}</span>
      </div>
      <div style={{ marginTop: 34, fontFamily: "Display", fontSize: 74, lineHeight: 1.02, letterSpacing: -2.5, width: 1000 }}>{p.title}</div>
      <div style={{ display: "flex", alignItems: "center", marginTop: 32 }}>
        <span style={{ fontFamily: "Display", fontSize: 66, letterSpacing: -2, color: paint.goldInk }}>{p.metric.value}</span>
        <span style={{ marginLeft: 26, fontSize: 28, lineHeight: 1.3, color: paint.muted, width: 560 }}>{p.metric.label}</span>
      </div>
      <div style={{ display: "flex", marginTop: 34 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image does not work inside a generated image */}
        {logos.map((src) => <img key={src} src={src} alt="" width={44} height={44} style={{ marginRight: 24, objectFit: "contain" }} />)}
      </div>
    </div>,
  );
}
