import type { Metadata } from "next";
import { projects, featuredSlugs } from "@/data/projects";
import { site } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { GridCard } from "@/components/Projects";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Project archive",
  description: `Every project ${site.name} has built: scam detection, offline-first tools, health, fintech and backend work.`,
};

const featured = new Set<string>(featuredSlugs);

// Featured work first, then everything else in its original order.
const ordered = [
  ...projects.filter((p) => featured.has(p.slug)),
  ...projects.filter((p) => !featured.has(p.slug)),
];

export default function ProjectsArchivePage() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main className="pt-16">
        <header className="relative overflow-hidden">
          <div className="bg-grid bg-grid-fade pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 lg:pb-16 lg:pt-24">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                {"// Archive"}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="font-serif-display mt-5 text-5xl font-medium leading-[1.04] tracking-tight text-balance sm:text-6xl">
                Everything I&apos;ve built.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                All {projects.length} projects, from finished products to experiments still in
                progress. Each one has a case study.
              </p>
            </Reveal>
          </div>
        </header>

        <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-24 sm:px-8 md:grid-cols-2 lg:grid-cols-3">
          {ordered.map((project, i) => (
            <GridCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
