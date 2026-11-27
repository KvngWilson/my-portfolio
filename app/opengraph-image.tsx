import { ImageResponse } from "next/og";
export const alt = "Wilson Ezebuiro — Software Development & Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#0b1728",
        color: "#ffffff",
        padding: 80,
      }}
    >
      <div
        style={{
          display: "flex",
          color: "#6dc4e3",
          fontSize: 30,
          marginBottom: 28,
        }}
      >
        SOFTWARE DEVELOPMENT & TECHNOLOGY
      </div>
      <div style={{ display: "flex", fontSize: 82, fontWeight: 700 }}>
        Wilson Ezebuiro
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 38,
          color: "#b8d4e5",
          marginTop: 20,
        }}
      >
        Full-Stack Development & Backend Engineering
      </div>
      <div style={{ display: "flex", fontSize: 28, marginTop: 48 }}>
        Secure · Scalable · Reliable
      </div>
    </div>,
    size,
  );
}
