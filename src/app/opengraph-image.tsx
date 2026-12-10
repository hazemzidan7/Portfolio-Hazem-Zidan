import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview generated at build time — no image asset to maintain. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f5f4ef",
          color: "#141413",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, color: "#5c5b55" }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: "#141413",
              color: "#f5f4ef",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            HZ
          </div>
          portfolio-hazem-zidan.vercel.app
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 600, letterSpacing: -4, lineHeight: 1 }}>{site.name}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 44, color: "#5c5b55" }}>
            {site.role}
            <span style={{ color: "#c2410c" }}>.</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 22, color: "#5c5b55" }}>
          {["Full-stack", "Frontend", "Product design", "Business systems"].map((t) => (
            <div key={t} style={{ border: "1px solid #cfccc1", borderRadius: 999, padding: "8px 20px" }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
