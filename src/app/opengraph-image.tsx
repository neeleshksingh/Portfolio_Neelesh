import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}: ${site.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const bars = [2, 3, 3, 4, 6, 5, 7, 8, 10];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f8f7f4", color: "#1b2027", padding: 72 }}>
        <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -5, width: 1000, display: "flex" }}>{site.name.toUpperCase()}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 32, width: 640 }}>
            <span>{site.headline}</span>
            <span style={{ color: "#56606d", marginTop: 6 }}>Data engineering, data analytics, software engineering</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            {bars.map((n, i) => <div key={i} style={{ width: 26, height: n * 22, marginLeft: 8, borderRadius: 4, background: i < 3 ? "#b8712f" : i < 6 ? "#8996a4" : "#d3a21c" }} />)}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
