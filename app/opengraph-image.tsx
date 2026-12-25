import { ImageResponse } from "next/og";

export const alt = "Studio Chawin — Web Software & Practical AI Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAFAF8",
          padding: "76px 88px",
          color: "#1A1917",
          borderBottom: "10px solid #B24C2E",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 32, fontWeight: 500, letterSpacing: "-0.02em" }}>
            Studio Chawin
            <span style={{ color: "#B24C2E" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#78716C",
            }}
          >
            Bangkok · Worldwide
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 940 }}>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              fontWeight: 600,
              color: "#1A1917",
            }}
          >
            Practical web software and AI systems, built directly with the engineer.
          </div>
          <div style={{ fontSize: 26, color: "#57534E", lineHeight: 1.4 }}>
            Next.js websites · AI & workflow automation · Custom web apps & MVPs
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #E2DFD7",
            paddingTop: 24,
            fontSize: 18,
            color: "#78716C",
          }}
        >
          <div>Founded by Chawin Phaikeaw · Computer Engineering, KMITL</div>
          <div style={{ color: "#B24C2E", fontWeight: 600 }}>euchawin.vercel.app</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
