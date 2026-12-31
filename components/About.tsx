import Image from "next/image";
import { site } from "@/data/site";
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
            {/* colour-graded overlay for mood */}
            <div
              className="pointer-events-none absolute inset-0 z-10 opacity-50"
              style={{
                background:
                  "linear-gradient(160deg, color-mix(in srgb, var(--accent) 18%, transparent) 0%, transparent 40%), linear-gradient(340deg, color-mix(in srgb, var(--violet) 14%, transparent) 0%, transparent 55%)",
              }}
              aria-hidden
            />
            <div className="bg-grid pointer-events-none absolute inset-0 z-10 opacity-25" aria-hidden />

            {/* actual portrait */}
            <Image
              src="/images/portrait.png"
              alt={`Photo of ${site.fullName}`}
              fill
              sizes="(min-width: 640px) 24rem, 90vw"
              className="object-cover object-center"
            />

            {/* bottom nameplate */}
            <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between rounded-xl border border-line bg-bg/80 px-4 py-3 backdrop-blur">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                Software Engineer
              </span>
              <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="About"
            title="Why I build for trust."
            description="Scam messages, fake drugs and patchy networks are everyday problems where I live, not edge cases. I want people to be able to check before they trust, even when they have no signal."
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
