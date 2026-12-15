import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Rss } from "lucide-react";
import { getAllPosts, formatDate } from "@/lib/blog";
import { site } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Blog",
  description: `Personal writing from ${site.name} — engineering lessons, product thinking, and thoughts on building.`,
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <Cursor />
      <Navbar />
      <main className="pt-16">
        {/* Header */}
        <header className="relative overflow-hidden">
          <div className="bg-grid bg-grid-fade pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-16 sm:px-8 lg:pb-20 lg:pt-24">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                {"// Blog"}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="font-serif-display mt-5 text-5xl font-medium leading-[1.04] tracking-tight text-balance sm:text-6xl">
                Notes from the build.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Engineering lessons, product thinking, and honest reflections on building things
                that actually work.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <a
                href="/feed.xml"
                className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-faint transition-colors hover:text-accent"
                aria-label="RSS feed"
              >
                <Rss size={13} />
                Subscribe via RSS
              </a>
            </Reveal>
          </div>
        </header>

        {/* Posts list */}
        <div className="mx-auto max-w-4xl px-5 pb-24 sm:px-8">
          {posts.length === 0 ? (
            <div className="rounded-3xl border border-line bg-surface py-20 text-center">
              <p className="text-muted">No posts yet — check back soon.</p>
            </div>
          ) : (
            <div className="divide-y divide-line rounded-3xl border border-line bg-surface">
              {posts.map((post, i) => (
                <Reveal key={post.slug} delay={i * 0.06}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex items-start gap-5 px-6 py-7 transition-colors hover:bg-bg-soft/70 sm:px-8 sm:py-8"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h2 className="font-serif-display text-xl font-medium tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                          {post.title}
                        </h2>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                        {post.description}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs text-faint">
                          {formatDate(post.date)}
                        </span>
                        <span className="text-faint">·</span>
                        <span className="font-mono text-xs text-faint">{post.readingTime}</span>
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-faint"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="mt-1 shrink-0 text-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
