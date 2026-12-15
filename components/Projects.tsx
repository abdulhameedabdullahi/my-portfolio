import Link from "next/link";
import { ArrowUpRight, ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "./ui/icons";
import { projects, type Project } from "@/data/projects";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { ProjectVisual } from "./ProjectVisual";

function StatusBadge({ status }: { status?: Project["status"] }) {
  if (!status) return null;
  const live = status === "live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest ${
        live
          ? "border-accent/40 bg-accent-soft text-accent"
          : "border-line text-muted"
      }`}
    >
      <span className={`h-1 w-1 rounded-full ${live ? "bg-accent" : "bg-muted"}`} aria-hidden />
      {live ? "Live" : "In progress"}
    </span>
  );
}

function ProjectLinks({ project, light = false }: { project: Project; light?: boolean }) {
  const base = light ? "text-white/80 hover:text-white" : "text-muted hover:text-fg";
  return (
    <div className="flex items-center gap-4">
      <Link
        href={`/projects/${project.slug}`}
        className={`group inline-flex items-center gap-1.5 text-sm font-medium ${base}`}
      >
        Case Study
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </Link>
      {project.links.live && (
        <a
          href={project.links.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 text-sm font-medium ${base}`}
        >
          <ExternalLink size={13} />
          Live Demo
        </a>
      )}
      {project.links.github && (
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 text-sm font-medium ${base}`}
          aria-label={`${project.name} on GitHub`}
        >
          <GithubIcon size={14} />
          GitHub
        </a>
      )}
    </div>
  );
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.1}>
      <article className="card-sheen group grid overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-2">
        <Link
          href={`/projects/${project.slug}`}
          className="relative block aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[26rem]"
          aria-label={`View case study for ${project.name}`}
        >
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <ProjectVisual project={project} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </Link>
        <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-faint">{String(index + 1).padStart(2, "0")}</span>
              <span className="h-px w-8 bg-line-strong" aria-hidden />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {project.category}
              </span>
              <StatusBadge status={project.status} />
            </div>
            <h3 className="font-serif-display mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
              <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
                {project.name}
              </Link>
            </h3>
            <p className="mt-2 text-sm font-medium text-muted">{project.tagline}</p>
            <p className="mt-4 max-w-md leading-relaxed text-muted">{project.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <ProjectLinks project={project} />
        </div>
      </article>
    </Reveal>
  );
}

function GridCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={(index % 2) * 0.1}>
      <article className="card-sheen group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-500 hover:-translate-y-1.5 hover:border-line-strong hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]">
        <Link
          href={`/projects/${project.slug}`}
          className="relative block aspect-[16/10] overflow-hidden"
          aria-label={`View case study for ${project.name}`}
        >
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]">
            <ProjectVisual project={project} />
          </div>
          <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg/80 text-fg opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
            <ArrowUpRight size={15} />
          </span>
        </Link>
        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                {project.category}
              </span>
              <StatusBadge status={project.status} />
            </span>
            <span className="font-mono text-[11px] text-faint">{project.year}</span>
          </div>
          <h3 className="font-serif-display text-2xl font-medium tracking-tight">
            <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
              {project.name}
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-muted">{project.tagline}</p>
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {project.stack.slice(0, 4).map((tech) => (
              <li key={tech} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] text-faint">
                {tech}
              </li>
            ))}
          </ul>
          <ProjectLinks project={project} />
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects I'm proud of."
          description="A selection of products and tools I've designed and engineered — from AI safety tools to marketplaces."
        />
        <Reveal delay={0.2}>
          <p className="font-mono text-xs text-faint">
            {featured.length} featured · {projects.length} total
          </p>
        </Reveal>
      </div>

      <div className="mt-14 space-y-8">
        {featured.map((project, i) => (
          <FeaturedCard key={project.slug} project={project} index={i} />
        ))}
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {rest.map((project, i) => (
          <GridCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
