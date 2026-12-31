import { ImageResponse } from "next/og";
import { site, siteHost } from "@/data/site";

export const alt = "Abdulhamid Abdullahi Sulaiman — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#0a0a0c",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(242,240,234,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,234,0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      {/* glow */}
      <div
        style={{
          position: "absolute",
          top: -80,
          right: -80,
          width: 480,
          height: 480,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(200,240,75,0.18) 0%, transparent 70%)",
        }}
      />

      {/* status badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 32,
          border: "1px solid rgba(242,240,234,0.12)",
          borderRadius: 999,
          padding: "8px 18px",
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#c8f04b",
          }}
        />
        <span
          style={{
            color: "#c8f04b",
            fontFamily: "monospace",
            fontSize: 13,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Software Engineer
        </span>
      </div>

      {/* name */}
      <h1
        style={{
          color: "#f2f0ea",
          fontSize: 72,
          fontWeight: 600,
          lineHeight: 1.05,
          margin: "0 0 20px 0",
          letterSpacing: "-0.02em",
        }}
      >
        Abdulhamid
        <br />
        Abdullahi Sulaiman
      </h1>

      {/* tagline */}
      <p
        style={{
          color: "#9b978c",
          fontSize: 24,
          margin: 0,
          maxWidth: 680,
          lineHeight: 1.5,
        }}
      >
        {site.tagline}
      </p>

      {/* url */}
      <span
        style={{
          position: "absolute",
          bottom: 80,
          left: 80,
          color: "#6b6860",
          fontFamily: "monospace",
          fontSize: 14,
          letterSpacing: "0.08em",
        }}
      >
        {siteHost}
      </span>
    </div>,
    { ...size },
  );
}
