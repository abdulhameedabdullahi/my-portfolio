import Link from "next/link";
import { ArrowUpRight, FileText, GraduationCap, MessageSquare } from "lucide-react";
import { YouTubeIcon } from "./ui/icons";
import { publishedWriting, type WritingItem } from "@/data/writing";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

import type { ComponentType } from "react";

const platformIcon: Record<
  WritingItem["platform"],
  ComponentType<{ size?: number; className?: string }>
> = {
  Article: FileText,
  Tutorial: GraduationCap,
  Video: YouTubeIcon,
  Thread: MessageSquare,
};

export function Writing() {
  if (publishedWriting.length === 0) return null;

  return (
    <section id="writing" className="scroll-mt-24 border-y border-line bg-bg-soft/50">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Writing"
            title="Notes from the workbench."
            description="Technical articles, tutorials, and content about engineering, AI, and building products."
          />
          <Reveal delay={0.2}>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-faint transition-colors hover:text-accent"
            >
              Read the blog
              <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 divide-y divide-line rounded-3xl border border-line bg-surface">
          {publishedWriting.map((item, i) => {
            const Icon = platformIcon[item.platform];
            const inner = (
              <>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-bg-soft text-muted transition-colors group-hover:border-accent/50 group-hover:text-accent">
                  <Icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-serif-display text-lg font-medium tracking-tight transition-colors group-hover:text-accent sm:text-xl">
                      {item.title}
                    </h3>
                    <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-faint">
                      {item.platform}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <span className="hidden font-mono text-xs text-faint sm:block">{item.date}</span>
                  {item.url ? (
                    <ArrowUpRight
                      size={18}
                      className="text-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  ) : (
                    <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                      Soon
                    </span>
                  )}
                </div>
              </>
            );

            return (
              <Reveal key={item.title} delay={i * 0.07}>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-5 px-6 py-6 transition-colors hover:bg-bg-soft/70 sm:px-8"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="group flex items-center gap-5 px-6 py-6 sm:px-8">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
