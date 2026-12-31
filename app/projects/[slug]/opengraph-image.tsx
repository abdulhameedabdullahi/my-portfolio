import { ImageResponse } from "next/og";
import { siteHost } from "@/data/site";
import { getProject } from "@/data/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  const title = project?.name ?? "Project";
  const tagline = project?.tagline ?? "";
  const category = project?.category ?? "";
  const from = project?.accent.from ?? "#c8f04b";
  const to = project?.accent.to ?? "#8f83ff";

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
      {/* grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(242,240,234,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,234,0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      {/* gradient glow from project accent */}
      <div
        style={{
          position: "absolute",
          top: -80,
          right: -80,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${from}30 0%, transparent 65%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -60,
          left: -40,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${to}20 0%, transparent 65%)`,
        }}
      />

      {/* category badge */}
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
        <span
          style={{
            color: from,
            fontFamily: "monospace",
            fontSize: 13,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          {category}
        </span>
      </div>

      {/* title */}
      <h1
        style={{
          color: "#f2f0ea",
          fontSize: 72,
          fontWeight: 600,
          lineHeight: 1.05,
          margin: "0 0 24px 0",
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h1>

      {/* tagline */}
      {tagline && (
        <p
          style={{
            color: "#9b978c",
            fontSize: 24,
            margin: 0,
            maxWidth: 760,
            lineHeight: 1.5,
          }}
        >
          {tagline}
        </p>
      )}

      {/* author */}
      <span
        style={{
          position: "absolute",
          bottom: 80,
          left: 80,
          color: "#6b6860",
          fontFamily: "monospace",
          fontSize: 14,
        }}
      >
        {siteHost}
      </span>
    </div>,
    { ...size },
  );
}
