import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const points = [
  {
    title: "Full-stack engineering",
    body: "Software Engineering graduate with backend-focused experience. I enjoy owning a product end to end — from database schema to deployment.",
  },
  {
    title: "AI & security curiosity",
    body: "I'm drawn to applied AI and cybersecurity: building tools that detect scams, impersonation, and abuse — problems that matter in the real world.",
  },
  {
    title: "Independent product building",
    body: "I've built applications from scratch — marketplaces, detection tools, developer utilities — learning to ship complete products rather than isolated features.",
  },
  {
    title: "Continuous learning",
    body: "I create technical content to solidify what I learn and share it. The stack keeps evolving; the habit of learning doesn't.",
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-line bg-bg-soft/50">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
        {/* Portrait placeholder — abstract composition, not a fake photo */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-[2rem] border border-line bg-surface">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 30% 20%, color-mix(in srgb, var(--accent) 20%, transparent), transparent 55%), radial-gradient(ellipse at 75% 80%, color-mix(in srgb, var(--violet) 18%, transparent), transparent 55%)",
              }}
              aria-hidden
            />
            <div className="bg-grid absolute inset-0 opacity-50" aria-hidden />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <span className="font-serif-display text-8xl font-medium text-fg/90">A</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted">
                Abdulhamid
              </span>
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-line bg-bg/80 px-4 py-3 backdrop-blur">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                Software Engineer
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            </div>
          </div>
          <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
            Portrait placeholder — replace with photo
          </p>
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="About"
            title="Engineering with curiosity."
            description="I'm a Software Engineer who enjoys turning complex problems into simple, beautiful, and scalable solutions."
          />
          <div className="mt-10 space-y-8">
            {points.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08}>
                <div className="group flex gap-5 border-b border-line pb-8 last:border-0">
                  <span className="font-mono text-sm text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif-display text-xl font-medium tracking-tight transition-colors group-hover:text-accent">
                      {point.title}
                    </h3>
                    <p className="mt-2 max-w-lg leading-relaxed text-muted">{point.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
