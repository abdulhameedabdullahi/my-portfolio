import { techStrip } from "@/data/technologies";

export function TechStrip() {
  const items = [...techStrip, ...techStrip];
  return (
    <section aria-label="Technologies" className="border-y border-line bg-bg-soft/60 py-6">
      <div className="marquee-track marquee-mask overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-10 pr-10">
          {items.map((tech, i) => (
            <span key={`${tech}-${i}`} className="flex items-center gap-10">
              <span className="font-serif-display text-lg italic text-muted/80 transition-colors hover:text-fg">
                {tech}
              </span>
              <span className="h-1 w-1 rounded-full bg-accent/60" aria-hidden />
            </span>
          ))}
        </div>
      </div>
      <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
        Technologies I work with
      </p>
    </section>
  );
}
