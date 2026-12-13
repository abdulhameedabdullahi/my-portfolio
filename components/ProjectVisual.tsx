import type { Project } from "@/data/projects";

/**
 * Abstract generative visual for a project — no stock imagery.
 * Deterministic composition derived from the project's accent colors.
 */
export function ProjectVisual({ project, className = "" }: { project: Project; className?: string }) {
  const { from, to, glow } = project.accent;
  const seed = project.slug.length;

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(140deg, color-mix(in srgb, ${from} 26%, var(--surface-2)) 0%, var(--surface) 55%, color-mix(in srgb, ${to} 18%, var(--surface)) 100%)`,
      }}
      aria-hidden
    >
      {/* grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)`,
          backgroundSize: "44px 44px",
        }}
      />

      {/* glow blob */}
      <div
        className="absolute -right-10 -top-10 h-56 w-56 rounded-full blur-3xl"
        style={{ background: glow }}
      />

      {/* geometric composition — varies by slug length */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <circle
          cx={120 + (seed % 3) * 40}
          cy={90 + (seed % 4) * 30}
          r={70 + (seed % 5) * 12}
          stroke="var(--line-strong)"
          strokeWidth="1"
        />
        <circle
          cx={120 + (seed % 3) * 40}
          cy={90 + (seed % 4) * 30}
          r={34 + (seed % 4) * 8}
          stroke={from}
          strokeOpacity="0.55"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <rect
          x={230 - (seed % 3) * 20}
          y={150 + (seed % 3) * 15}
          width={110}
          height={110}
          rx="14"
          stroke="var(--line-strong)"
          strokeWidth="1"
        />
        <rect
          x={250 - (seed % 3) * 20}
          y={170 + (seed % 3) * 15}
          width={70}
          height={70}
          rx="10"
          fill={to}
          fillOpacity="0.28"
        />
        <line
          x1="40"
          y1={220 + (seed % 2) * 20}
          x2="180"
          y2={220 + (seed % 2) * 20}
          stroke="var(--line-strong)"
          strokeWidth="1"
        />
        <circle cx="330" cy="60" r="5" fill={from} fillOpacity="0.8" />
        <circle cx="355" cy="85" r="3" fill={to} fillOpacity="0.7" />
      </svg>

      {/* project monogram */}
      <div className="absolute bottom-5 left-6">
        <span
          className="font-serif-display text-6xl font-medium leading-none sm:text-7xl"
          style={{ color: `color-mix(in srgb, ${from} 85%, var(--fg))` }}
        >
          {project.name.charAt(0)}
        </span>
      </div>

      {/* category chip */}
      <div className="absolute right-5 top-5 rounded-full border border-line bg-bg/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted backdrop-blur">
        {project.category}
      </div>
    </div>
  );
}
