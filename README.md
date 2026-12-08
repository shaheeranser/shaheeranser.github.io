# shaheeranser.me

Personal portfolio for **Muhammad Shaheer**, a software engineer working on backend systems and infrastructure. Built with Next.js
(App Router), TypeScript, and hand-written CSS, and exported as static files for GitHub Pages.

Live at **[shaheeranser.me](https://shaheeranser.me)** · [hello@shaheeranser.me](mailto:hello@shaheeranser.me)

## What is on the site

- **Home** covers selected engineering work, professional experience, technical capabilities,
  open-source contributions, community talks, and contact details.
- **Case studies** live at `/projects/`, with detail pages for Reamify, Watcher, the Moodle
  proctoring pilot, and Hijri API.

## Stack

- Next.js 16 (App Router, React 19, Turbopack)
- TypeScript
- Tailwind CSS v4 (Preflight only; the visual system is in `src/app/globals.css`)
- `next/font` — Space Grotesk, Inter, JetBrains Mono

## Design

The portfolio uses a cool blue palette, large display type, and original Watcher artwork.
Dark/light preference is persisted in `localStorage` and respects `prefers-color-scheme` on a first
visit. Section navigation highlights the active section with an `IntersectionObserver`.

## Deployment

The site is statically exported (`output: "export"`) and published from this repository to GitHub
Pages by `.github/workflows/nextjs.yml` on every push to `main`. The workflow can also run manually.

`public/CNAME` pins the custom domain to `shaheeranser.me`. `next.config.ts` keeps an empty base
path because the site is served from the domain root (the repository is the user site), and
`metadataBase`, the sitemap, robots, and the Open Graph metadata all point at the custom domain.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

The static export is written to `out/`. Preview it locally with:

```bash
npx serve out
```

## Content

Site content lives in two files:

- `src/lib/content.ts` — profile, roles, capabilities, contributions, education, and contact links.
- `src/lib/caseStudies.ts` — long-form case studies rendered at `/projects/[slug]`.

Adding a case study is one object in `caseStudies`. The project card, route, metadata,
and sitemap entry use the same data.

## Notes

- `public/resume.pdf` is the downloadable résumé.
- `public/og.png` is the Open Graph card (1200×630).
- `src/app/icon.svg` is the favicon.
- `public/watcher/index.html` is a legacy redirect into `/projects/watcher/`.
