import { Mail, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { socialLinks } from "@/data/social-links";
import { GithubIcon, LinkedInIcon, XIcon, YouTubeIcon } from "./ui/icons";
import { Reveal } from "./ui/Reveal";
import { ContactForm } from "./ContactForm";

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

      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        {/* Heading */}
        <div className="text-center">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              {"// Contact"}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif-display mt-6 text-4xl font-medium leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Have an interesting problem{" "}
              <em className="text-accent">to solve?</em>
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              I&apos;m always interested in building useful products, exploring new ideas, and
              collaborating with ambitious people.
            </p>
          </Reveal>
        </div>

        {/* Two-column: reach out + form */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — email & socials */}
          <Reveal>
            <div className="space-y-8">
              <div>
                <p className="mb-4 text-sm font-medium text-muted">Email me directly</p>
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-all hover:scale-[1.03] hover:shadow-[0_8px_30px_var(--glow)]"
                >
                  <Mail size={15} />
                  {site.email}
                </a>
              </div>

              <div>
                <p className="mb-4 text-sm font-medium text-muted">Find me online</p>
                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((link) => {
                    const Icon = iconFor[link.label];
                    const cls =
                      "group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg";
                    return link.href ? (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cls}
                      >
                        {Icon && <Icon size={14} />}
                        <span>{link.label}</span>
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </a>
                    ) : (
                      <span
                        key={link.label}
                        title="Link coming soon"
                        className={`${cls} cursor-default opacity-50`}
                      >
                        {Icon && <Icon size={14} />}
                        <span>{link.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-center gap-2.5">
                  <span className="animate-pulse-dot h-2 w-2 rounded-full bg-accent" aria-hidden />
                  <span className="text-sm font-medium text-fg">{site.availability.label}</span>
                </div>
                <p className="mt-2 text-sm text-muted">
                  Based in {site.location}. Available for remote work worldwide.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right — contact form */}
          <Reveal delay={0.15}>
            <div className="rounded-3xl border border-line bg-surface p-7 sm:p-8">
              <p className="mb-6 font-serif-display text-xl font-medium tracking-tight">
                Send a message
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
