import { site } from "@/data/site";
import { embed, paint, shareImage, shareSize } from "@/lib/share-image";

export const alt = `${site.name}, with a portrait. ${site.headline}`;
export const size = shareSize;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await embed("profile/neelesh-kumar-singh.jpg");
  const [first, ...rest] = site.name.toUpperCase().split(" ");
  return shareImage(
    <div style={{ display: "flex", justifyContent: "space-between", width: "100%", padding: "56px 72px 0" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 720, paddingTop: 14 }}>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Display", fontSize: 92, lineHeight: 0.98, letterSpacing: -3.5 }}>
          <span>{first}</span>
          <span>{rest.join(" ")}</span>
        </div>
        <div style={{ marginTop: 28, fontSize: 36, fontWeight: 600, lineHeight: 1.25, width: 600 }}>{site.headline}</div>
        <div style={{ marginTop: 18, fontSize: 27, color: paint.muted }}>Data Engineering, Data Analytics, Software Engineering</div>
      </div>
      <div style={{ display: "flex", height: 398, padding: 9, borderRadius: 24, background: paint.surface, border: `2px solid ${paint.line}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image does not work inside a generated image */}
        <img src={photo} alt="" width={301} height={376} style={{ borderRadius: 16 }} />
      </div>
    </div>,
  );
}
