import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt = "Tolulope Fatoyinbo — AI & Automation Developer";

export default function Image() {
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
          background: "linear-gradient(135deg, #0f1b3d 0%, #142a5c 100%)",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            width: 88,
            height: 8,
            background: "#38bdf8",
            borderRadius: 4,
            marginBottom: 40,
          }}
        />
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>
          Tolulope Fatoyinbo
        </div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#38bdf8" }}>
          AI &amp; Automation Developer
        </div>
        <div style={{ fontSize: 28, marginTop: 36, color: "#aebadc", maxWidth: 900 }}>
          AI agents, voice assistants &amp; workflow automations for small businesses
        </div>
      </div>
    ),
    size
  );
}
