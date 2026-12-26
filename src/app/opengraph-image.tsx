import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#F6ECE4",
        color: "#24140A",
        fontFamily: "serif",
      }}
    >
      <div style={{ fontSize: 96, fontStyle: "italic", lineHeight: 0.9 }}>Sweet</div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 20,
          letterSpacing: 12,
          marginTop: 16,
        }}
      >
        <div style={{ width: 48, height: 1, background: "#24140A" }} />
        <span>GENTLEMEN</span>
        <div style={{ width: 48, height: 1, background: "#24140A" }} />
      </div>
      <div style={{ fontSize: 28, marginTop: 40, color: "#6B4A3A" }}>{site.tagline}</div>
    </div>,
    { ...size },
  );
}
