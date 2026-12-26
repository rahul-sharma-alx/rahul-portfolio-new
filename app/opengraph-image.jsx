import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Rahul Sharma — Backend Software Engineer, Laravel APIs that stay fast";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 84px",
          background: "linear-gradient(135deg, #0d1420 0%, #131e30 55%, #1a2438 100%)",
          color: "#f2f5f9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, color: "#2dd4bf", fontWeight: 700 }}>
          BACKEND SOFTWARE ENGINEER · NOIDA
        </div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, marginTop: 26, lineHeight: 1.05 }}>
          Rahul Sharma
        </div>
        <div style={{ display: "flex", fontSize: 44, marginTop: 22, color: "#c7d2e0" }}>
          Laravel APIs that stay&nbsp;<span style={{ color: "#ff6b57", fontWeight: 800 }}>fast</span>&nbsp;under real load
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 44 }}>
          {["AI SaaS", "n8n + Zapier", "Redis · Queues", "AWS · Docker"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 999,
                border: "2px solid #2a3a55",
                fontSize: 28,
                color: "#e6edf5",
              }}
            >
              {t}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 46, color: "#ffb340", fontWeight: 700 }}>
          ● Immediate Joiner
        </div>
      </div>
    ),
    size
  );
}
