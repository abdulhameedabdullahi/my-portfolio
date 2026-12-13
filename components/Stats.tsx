import { stats } from "@/data/stats";
import { Reveal } from "./ui/Reveal";

export function Stats() {
  return (
    <section aria-label="Statistics" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="bg-surface">
            <div className="flex h-full flex-col items-start gap-2 p-6 sm:p-8">
              <dt className="order-2 text-sm text-muted">{stat.label}</dt>
              <dd className="font-serif-display order-1 text-4xl font-medium tracking-tight text-fg sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
