# Neel Maru — AI Product Engineer Portfolio

A Next.js App Router portfolio built around the **Signal** design system: dual curated themes (**Ink** dark and **Paper** light), server-rendered routes with isolated interactive leaves, interactive SVG architecture diagrams, case-study pages, and a deterministic portfolio Q&A index.

## Stack

- **Framework:** Next.js 16.5.1 (App Router, Turbopack, Cache Components, Partial Prefetching)
- **UI:** React 19.3.1, Tailwind CSS v4.3.3, Lucide React
- **Motion:** Framer Motion (`LazyMotion` + `domMax` + `m.*`), CSS View Transitions
- **Fonts:** `Bricolage Grotesque`, `Instrument Serif`, `JetBrains Mono` via `next/font/google`

## Development

```bash
npm install
npm run dev      # Start development server on http://localhost:3000
npm run lint     # Run ESLint
npm run build    # Create production build
npm run start    # Serve production build locally
```

Set `NEXT_PUBLIC_SITE_URL` in production (for canonical URLs, `sitemap.xml`, `robots.txt`, and `metadataBase`).

## Editing Content

All portfolio copy, links, projects, skills, and experience live in `data/portfolio.ts`:

- **Profile & links:** update `RESUME_URL`, `socials.x`, `socials.github`, and profile metadata in `PORTFOLIO_DATA.profile`. Invalid or placeholder URLs are safely hidden/labeled in the UI.
- **Portrait:** replace `public/images/profile.jpg` with your photo.
- **Projects & case studies:** edit `PORTFOLIO_DATA.projects`. Each project automatically generates `/projects/[slug]` and its Open Graph image. Optional `cover`, `metrics`, and `decisions` fields render automatically when populated.

## Theming ("Ink" & "Paper")

Semantic design tokens (`--bg`, `--surface`, `--surface-2`, `--ink`, `--muted`, `--line`, `--accent`, `--accent-ink`) are defined under `html[data-theme="dark"]` and `html[data-theme="light"]` in `app/globals.css` and mapped to Tailwind CSS v4 utilities via `@theme inline`.

A blocking inline script in `app/layout.tsx` sets `data-theme` from `localStorage` (falling back to `prefers-color-scheme`) before first paint to prevent theme flash, while `components/ui/ThemeToggle.tsx` persists toggles and animates transitions via the View Transitions API when supported.
