import { ImageResponse } from "next/og";
import { siteContent } from "@/data/site";

export const alt = siteContent.seo.ogImageAlt;

export const size = {
  width: 1200,
  height: 630,
};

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
          justifyContent: "space-between",
          background: "#f4f2ed",
          color: "#090c0a",
          padding: 72,
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            letterSpacing: 0,
          }}
        >
          <span>{siteContent.brand.name}</span>
          <span style={{ color: "rgba(9,12,10,0.52)" }}>South Africa / Worldwide</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              maxWidth: 880,
              fontSize: 92,
              lineHeight: 0.94,
              letterSpacing: 0,
              fontWeight: 700,
            }}
          >
            Clean websites that get straight to the point.
          </div>
          <div
            style={{
              marginTop: 34,
              maxWidth: 760,
              color: "rgba(9,12,10,0.64)",
              fontSize: 30,
              lineHeight: 1.35,
            }}
          >
            Website design, development, small web apps, and ongoing care.
          </div>
        </div>
      </div>
    ),
    size
  );
}
