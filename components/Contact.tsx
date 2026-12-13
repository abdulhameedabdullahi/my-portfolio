import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/data/site";
import { socialLinks } from "@/data/social-links";
import { GithubIcon, LinkedInIcon, XIcon, YouTubeIcon } from "./ui/icons";
import { Reveal } from "./ui/Reveal";

const iconFor: Record<string, typeof GithubIcon> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedInIcon,
  "X / Twitter": XIcon,
  YouTube: YouTubeIcon,
};

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden">
      <div className="bg-grid bg-grid-fade pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute bottom-[-20%] left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent), transparent 65%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl px-5 py-24 text-center sm:px-8 lg:py-36">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">{"// Contact"}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif-display mt-6 text-4xl font-medium leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Have an interesting problem{" "}
            <em className="text-accent">to solve?</em>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m always interested in building useful products, exploring new ideas, and
            collaborating with ambitious people.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-ink transition-all hover:scale-[1.03] hover:shadow-[0_8px_30px_var(--glow)]"
            >
              <Mail size={15} />
              {site.email}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {socialLinks.map((link) => {
              const Icon = iconFor[link.label];
              const content = (
                <>
                  {Icon && <Icon size={15} />}
                  <span>{link.label}</span>
                  {link.href && (
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  )}
                </>
              );
              const cls =
                "group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-muted transition-colors";
              return link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${cls} hover:border-line-strong hover:text-fg`}
                >
                  {content}
                </a>
              ) : (
                <span
                  key={link.label}
                  title="Link coming soon"
                  className={`${cls} cursor-default opacity-60`}
                >
                  {content}
                </span>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
