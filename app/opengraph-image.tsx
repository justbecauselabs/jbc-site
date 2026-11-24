import { ImageResponse } from "next/og";

export const alt = "Just Because Labs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "80px",
          background: "linear-gradient(135deg, #2e1065 0%, #000000 50%, #500724 100%)",
          color: "#ededed",
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            color: "#e9d5ff",
          }}
        >
          Just Because Labs
        </div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#d1d5db" }}>
          AI-powered apps: Tote, REMi and Greens
        </div>
      </div>
    ),
    size,
  );
}
