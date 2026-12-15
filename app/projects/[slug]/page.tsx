import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { projects, getProject } from "@/data/projects";
import { site } from "@/data/site";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/ui/Reveal";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { GithubIcon } from "@/components/ui/icons";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.tagline,
    openGraph: {
      title: `${project.name} — ${site.name}`,
      description: project.tagline,
    },
  };
}

function Section({
  index,
  heading,
  children,
}: {
  index: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-6 border-t border-line py-12 sm:grid-cols-[10rem_1fr] sm:gap-12 lg:py-16">
      <Reveal>
        <p className="font-mono text-sm text-accent">{index}</p>
        <h2 className="font-serif-display mt-2 text-2xl font-medium tracking-tight sm:text-3xl">
          {heading}
        </h2>
      </Reveal>
      <Reveal delay={0.1}>{children}</Reveal>
    </section>
  );
}

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4">
      {paragraphs.map((p, i) => (
        <p key={i} className="max-w-2xl leading-relaxed text-muted">
          {p}
        </p>
      ))}
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cs = project.caseStudy;
  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <Cursor />
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <header className="relative overflow-hidden">
          <div className="bg-grid bg-grid-fade pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-12 sm:px-8 lg:pb-20 lg:pt-20">
            <Reveal>
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
              >
                <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                All projects
              </Link>
            </Reveal>

            <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <Reveal delay={0.1}>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                    {project.category} — {project.year}
                  </p>
                  {project.status && (
                    <span
                      className={`mt-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${
                        project.status === "live"
                          ? "border-accent/40 bg-accent-soft text-accent"
                          : "border-line text-muted"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${project.status === "live" ? "bg-accent" : "bg-muted"}`}
                        aria-hidden
                      />
                      {project.status === "live" ? "Live project" : "In progress"}
                    </span>
                  )}
                </Reveal>
                <Reveal delay={0.18}>
                  <h1 className="font-serif-display mt-4 text-5xl font-medium leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
                    {project.name}
                  </h1>
                </Reveal>
                <Reveal delay={0.26}>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                    {project.tagline}
                  </p>
                </Reveal>
              </div>
              <Reveal delay={0.3}>
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </header>

        {/* Visual band */}
        <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative aspect-[21/9] overflow-hidden rounded-3xl border border-line">
            <ProjectVisual project={project} />
          </div>
        </Reveal>

        {/* Case study body */}
        <article className="mx-auto max-w-7xl px-5 pb-10 sm:px-8">
          <Section index="01" heading="Overview">
            <Prose paragraphs={[cs.overview, project.description]} />
          </Section>

          <Section index="02" heading={cs.problem.heading}>
            <Prose paragraphs={cs.problem.body} />
          </Section>

          <Section index="03" heading={cs.why.heading}>
            <Prose paragraphs={cs.why.body} />
          </Section>

          <Section index="04" heading={cs.solution.heading}>
            <Prose paragraphs={cs.solution.body} />
          </Section>

          <Section index="05" heading={cs.architecture.heading}>
            <Prose paragraphs={cs.architecture.body} />
          </Section>

          <Section index="06" heading="Key technical decisions">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cs.decisions.map((d, i) => (
                <Reveal key={d.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-line bg-surface p-6">
                    <span className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif-display mt-3 text-lg font-medium leading-snug">
                      {d.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{d.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Section>

          <Section index="07" heading={cs.challenges.heading}>
            <Prose paragraphs={cs.challenges.body} />
          </Section>

          <Section index="08" heading={cs.results.heading}>
            <Prose paragraphs={cs.results.body} />
          </Section>

          <Section index="09" heading={cs.lessons.heading}>
            <Prose paragraphs={cs.lessons.body} />
          </Section>

          {/* Links */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-4 border-t border-line py-12">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-transform hover:scale-[1.03]"
                >
                  <ExternalLink size={15} />
                  Live Project
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <GithubIcon size={15} />
                  Repository
                </a>
              )}
              {!project.links.live && !project.links.github && (
                <p className="font-mono text-xs text-faint">
                  Links will be added once the project is published.
                </p>
              )}
            </div>
          </Reveal>
        </article>

        {/* Prev / next */}
        <nav
          aria-label="More projects"
          className="border-t border-line bg-bg-soft/50"
        >
          <div className="mx-auto grid max-w-7xl gap-px sm:grid-cols-2">
            {[
              { project: prev, dir: "Previous", Icon: ArrowLeft },
              { project: next, dir: "Next", Icon: ArrowRight },
            ].map(({ project: p, dir, Icon }) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group flex items-center justify-between gap-4 bg-bg px-6 py-8 transition-colors hover:bg-surface sm:px-10"
              >
                <div>
                  <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                    <Icon size={12} className="transition-transform group-hover:-translate-x-1 group-hover:translate-x-1" />
                    {dir}
                  </p>
                  <p className="font-serif-display mt-2 text-xl font-medium tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                    {p.name}
                  </p>
                </div>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-faint transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                />
              </Link>
            ))}
          </div>
        </nav>
      </main>
      <Footer />
    </>
  );
}
