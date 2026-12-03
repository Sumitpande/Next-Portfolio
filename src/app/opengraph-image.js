import { ImageResponse } from "next/og";
import data from "@/data/index.json";

export const dynamic = "force-static";
export const alt = `${data.name} — Full Stack Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const highlights = ["Node.js", "TypeScript", "React", "PostgreSQL", "Redis", "Kafka"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0a",
          backgroundImage: "radial-gradient(#2a2a2a 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, color: "#a3a3a3", marginBottom: 16 }}>
          sumitpande.netlify.app
        </div>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>
          {data.name}
        </div>
        <div style={{ fontSize: 44, color: "#cbd5e1", marginTop: 8 }}>
          Full Stack Engineer
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 48 }}>
          {highlights.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                fontSize: 26,
                padding: "8px 22px",
                borderRadius: 999,
                border: "1px solid #404040",
                background: "#171717",
                color: "#e5e5e5",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
