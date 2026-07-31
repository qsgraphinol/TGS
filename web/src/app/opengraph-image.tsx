import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "linear-gradient(135deg, #1c3f2c 0%, #274a3a 60%, #2e6230 100%)",
          color: "#f6f1e6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 4, textTransform: "uppercase", color: "#a8d98a" }}>
          Taheri General Supplies
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 62, fontWeight: 600, lineHeight: 1.15, maxWidth: 920 }}>
          From the earth, made to last.
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 26, color: "#d9e6d2", maxWidth: 880 }}>
          Better Sisal · Culinary Guild · Elite Fenestration
        </div>
      </div>
    ),
    { ...size }
  );
}
