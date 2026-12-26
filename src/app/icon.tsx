import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/**
 * Placeholder "S" monogram until the real vector logo is supplied
 * (see DESIGN.md §6) and traced into a proper favicon.
 */
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#F6ECE4",
        color: "#24140A",
        fontSize: 40,
        fontStyle: "italic",
        fontFamily: "serif",
      }}
    >
      S
    </div>,
    { ...size },
  );
}
