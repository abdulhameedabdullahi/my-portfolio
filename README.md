# Yasir — Portfolio

A premium dark-luxury portfolio built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Motion, and Lucide icons.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content & placeholders

All editable content lives in `data/` — no need to touch components:

- `data/site.ts` — name, role, email, URL, availability badge
- `data/projects.ts` — projects + full case study copy
- `data/technologies.ts` — stack categories and marquee strip
- `data/writing.ts` — articles/tutorials
- `data/social-links.ts` — social profiles (`href: null` renders as "coming soon")
- `data/stats.ts` — statistics (**placeholder values — verify before publishing**)

Project `links.live` / `links.github` set to `null` hide the corresponding buttons.

## Structure

- `app/` — routes: home (`/`) and case studies (`/projects/[slug]`)
- `components/` — Navbar, Hero, Projects, About, Stack, Writing, Contact, Footer, Cursor, UI primitives
- `data/` — all site content

## Deploy

Deploys cleanly to Vercel: `npm run build` produces fully static pages.
