import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt = "Tolulope Fatoyinbo, AI & Automation Developer";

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
          background: "#f5f2ec",
          color: "#1a1815",
        }}
      >
        <div
          style={{
            width: 88,
            height: 8,
            background: "#b9612a",
            borderRadius: 4,
            marginBottom: 40,
          }}
        />
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>
          Tolulope Fatoyinbo
        </div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#1f5a43" }}>
          AI &amp; Automation Developer
        </div>
        <div style={{ fontSize: 28, marginTop: 36, color: "#6b655b", maxWidth: 900 }}>
          AI agents, voice assistants &amp; workflow automations for small businesses
        </div>
      </div>
    ),
    size
  );
}
