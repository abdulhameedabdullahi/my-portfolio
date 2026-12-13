"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { techCategories } from "@/data/technologies";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Stack() {
  const [active, setActive] = useState(techCategories[0].id);
  const category = techCategories.find((c) => c.id === active) ?? techCategories[0];

  return (
    <section id="stack" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        eyebrow="Stack"
        title="Tools I reach for."
        description="A focused set of technologies I've used to ship real products — no inflated skill bars, just honest categories."
      />

      <Reveal delay={0.15} className="mt-12">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Technology categories">
          {techCategories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                active === cat.id ? "text-accent-ink" : "border border-line text-muted hover:text-fg"
              }`}
            >
              {active === cat.id && (
                <motion.span
                  layoutId="stack-tab"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          role="tabpanel"
        >
          {category.items.map((item) => (
            <div
              key={item.name}
              title={item.note}
              className="group flex items-center justify-between rounded-2xl border border-line bg-surface px-5 py-4 transition-all hover:border-accent/50 hover:bg-accent-soft"
            >
              <span className="font-medium text-fg">{item.name}</span>
              {item.note && (
                <span className="font-mono text-[11px] text-faint transition-colors group-hover:text-muted">
                  {item.note}
                </span>
              )}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
