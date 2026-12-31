"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { stats } from "@/data/stats";
import { Reveal } from "./ui/Reveal";

function CountUpStat({
  stat,
  delay,
}: {
  stat: { value: string; label: string };
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const match = stat.value.match(/^(\d+)(.*)$/);
  const hasNumber = match !== null;
  const target = match ? parseInt(match[1]) : 0;
  // Start at the real value so server HTML (and no-JS / reduced-motion visitors) never sees 0.
  const [count, setCount] = useState(target);

  useEffect(() => {
    if (!inView || !hasNumber) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    const duration = 1400;
    let raf: number;
    function step(now: number) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - t) ** 3;
      setCount(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(step);
      else setCount(target);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, hasNumber, target]);

  return (
    <Reveal delay={delay} className="bg-surface">
      <div ref={ref} className="flex h-full flex-col items-start gap-2 p-6 sm:p-8">
        <dt className="order-2 text-sm text-muted">{stat.label}</dt>
        <dd className="font-serif-display order-1 text-4xl font-medium tracking-tight text-fg sm:text-5xl">
          {match ? (
            <>
              {count}
              {match[2]}
            </>
          ) : (
            stat.value
          )}
        </dd>
      </div>
    </Reveal>
  );
}

export function Stats() {
  return (
    <section aria-label="Statistics" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {stats.map((stat, i) => (
          <CountUpStat key={stat.label} stat={stat} delay={i * 0.08} />
        ))}
      </dl>
    </section>
  );
}
