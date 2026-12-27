import { ImageResponse } from "next/og";

export const alt = "Wojtek Dziedzic, product designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", background: "#fafafa", padding: "0 120px", color: "#202124" }}>
        <div style={{ fontSize: 104, letterSpacing: -4, display: "flex" }}>wojtek dziedzic</div>
        <div style={{ fontSize: 40, letterSpacing: -1, color: "#75777b", marginTop: 20, display: "flex" }}>product design</div>
      </div>
    ),
    size,
  );
}
