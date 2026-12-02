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
          background: "radial-gradient(circle at 20% 0%, #2a2160 0%, #07080d 60%)",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            width: 88,
            height: 8,
            background: "linear-gradient(90deg, #7c6cff, #22d3ee)",
            borderRadius: 4,
            marginBottom: 40,
          }}
        />
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>
          Tolulope Fatoyinbo
        </div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#22d3ee" }}>
          AI &amp; Automation Developer
        </div>
        <div style={{ fontSize: 28, marginTop: 36, color: "#a9b1c6", maxWidth: 900 }}>
          AI agents, voice assistants &amp; workflow automations for small businesses
        </div>
      </div>
    ),
    size
  );
}
