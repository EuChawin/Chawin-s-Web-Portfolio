import { ImageResponse } from "next/og";

export const alt = "Studio Chawin — Design-Led Websites, Engineered from Scratch";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function StudioOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#141312",
          padding: "76px 88px",
          color: "#F4F2EC",
          borderBottom: "10px solid #EA8A68",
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
            <span style={{ color: "#EA8A68" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#A39E95",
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
              color: "#F4F2EC",
            }}
          >
            Design-led websites, engineered from scratch.
          </div>
          <div style={{ fontSize: 26, color: "#C2BEB5", lineHeight: 1.4 }}>
            Landing pages · Portfolios · Small business websites · Refreshes
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #2F2E2B",
            paddingTop: 24,
            fontSize: 18,
            color: "#A39E95",
          }}
        >
          <div>Independent digital studio by Chawin Phaikeaw (KMITL)</div>
          <div style={{ color: "#EA8A68", fontWeight: 600 }}>100% Code Ownership</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
