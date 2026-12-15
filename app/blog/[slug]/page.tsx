import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost, formatDate } from "@/lib/blog";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const allPosts = getAllPosts();
  const idx = allPosts.findIndex((p) => p.slug === slug);
  const prev = allPosts[idx + 1] ?? null;
  const next = allPosts[idx - 1] ?? null;

  return (
    <>
      <Cursor />
      <Navbar />
      <main className="pt-16">
        {/* Header */}
        <header className="relative overflow-hidden">
          <div className="bg-grid bg-grid-fade pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto max-w-3xl px-5 pb-12 pt-14 sm:px-8 lg:pb-16 lg:pt-20">
            <Reveal>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
              >
                <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                All posts
              </Link>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="font-serif-display mt-8 text-4xl font-medium leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                {post.title}
              </h1>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm text-muted">{formatDate(post.date)}</span>
                <span className="text-faint">·</span>
                <span className="font-mono text-sm text-muted">{post.readingTime}</span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-3 py-0.5 font-mono text-[11px] uppercase tracking-widest text-faint"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-5 text-lg leading-relaxed text-muted">{post.description}</p>
            </Reveal>
          </div>
        </header>

        {/* Divider */}
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="border-t border-line" />
        </div>

        {/* Content */}
        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 lg:py-16">
          <article className="prose">
            <MDXRemote source={post.content} />
          </article>
        </div>

        {/* Prev / Next */}
        <div className="mx-auto max-w-3xl border-t border-line px-5 py-10 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/blog/${prev.slug}`}
                className="group flex flex-col gap-1 rounded-2xl border border-line bg-surface p-5 transition-all hover:border-accent/40"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-faint">
                  <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-0.5" />
                  Previous
                </span>
                <span className="font-serif-display text-lg font-medium tracking-tight transition-colors group-hover:text-accent">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                href={`/blog/${next.slug}`}
                className="group flex flex-col items-end gap-1 rounded-2xl border border-line bg-surface p-5 text-right transition-all hover:border-accent/40"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-faint">
                  Next
                  <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="font-serif-display text-lg font-medium tracking-tight transition-colors group-hover:text-accent">
                  {next.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
