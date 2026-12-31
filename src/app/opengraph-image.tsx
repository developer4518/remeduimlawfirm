import { ImageResponse } from "next/og";

export const alt = "Remedium Law Firm — Legal services in Delhi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px 76px",
        background: "#111110",
        color: "#f8f2e9",
        borderLeft: "12px solid #c4551b",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 22,
          letterSpacing: "5px",
          color: "#d7b580",
        }}
      >
        LEGAL SERVICES · DELHI
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", fontSize: 82, fontWeight: 700 }}>
          Remedium Law Firm
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#d7b580" }}>
          A principled perspective. A human approach.
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 24, color: "#c4bdb3" }}>
        Gagan Vihar, Krishna Nagar, Delhi
      </div>
    </div>,
    size,
  );
}
