import { ImageResponse } from "next/og";
import { siteHost } from "@/data/site";
import { getPost } from "@/lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);

  const title = post?.title ?? "Blog";
  const description = post?.description ?? "";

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
      {/* glow */}
      <div
        style={{
          position: "absolute",
          top: -60,
          right: -60,
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(200,240,75,0.15) 0%, transparent 70%)",
        }}
      />

      {/* eyebrow */}
      <p
        style={{
          color: "#c8f04b",
          fontFamily: "monospace",
          fontSize: 14,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          margin: "0 0 24px 0",
        }}
      >
        {`// Blog · ${siteHost}`}
      </p>

      {/* title */}
      <h1
        style={{
          color: "#f2f0ea",
          fontSize: 58,
          fontWeight: 600,
          lineHeight: 1.1,
          margin: "0 0 24px 0",
          maxWidth: 920,
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h1>

      {/* description */}
      {description && (
        <p
          style={{
            color: "#9b978c",
            fontSize: 22,
            margin: 0,
            maxWidth: 760,
            lineHeight: 1.5,
          }}
        >
          {description}
        </p>
      )}

      {/* author */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 80,
          display: "flex",
          alignItems: "center",
          gap: 10,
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
            color: "#6b6860",
            fontFamily: "monospace",
            fontSize: 14,
          }}
        >
          Abdulhamid Abdullahi Sulaiman
        </span>
      </div>
    </div>,
    { ...size },
  );
}
