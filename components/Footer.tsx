import Link from "next/link";
import { site } from "@/data/site";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <p className="font-serif-display text-sm text-muted">
          {site.name}
          <span className="text-accent">.</span>
          <span className="ml-2 font-mono text-[11px] text-faint">© {year}</span>
        </p>
        <nav aria-label="Footer" className="flex items-center gap-6 text-sm text-muted">
          <Link href="/#work" className="transition-colors hover:text-fg">Work</Link>
          <Link href="/#about" className="transition-colors hover:text-fg">About</Link>
          <Link href="/#contact" className="transition-colors hover:text-fg">Contact</Link>
        </nav>
        <p className="font-mono text-[11px] text-faint">Built with Next.js & TypeScript</p>
      </div>
    </footer>
  );
}
