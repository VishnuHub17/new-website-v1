# Pathwisse Marketing Website

Front-end marketing website for Pathwisse, built with Vite, React, TypeScript, Tailwind CSS, React Router, Framer Motion, and `simple-icons`.

## Setup

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build`: Type-check (`tsc -b`) and build production assets to `dist/`
- `npm run lint`: Run ESLint across the repository
- `npm run preview`: Preview the production build locally

## Folder Map

```text
design/                Source design PNGs and interactive HTML reference (untouched)
src/
  components/          Shared UI components (Nav, Footer, Button, RoadmapCard, BlogCard,
                       Accordion, LockZone, ToolsMarquee, FAQ, ClosingBanner, PageMeta)
  data/                Typed mock data (roadmaps.ts, tools.ts, posts.ts,
                       professionals.ts, plans.ts)
  pages/               Route-level page components (lazy-loaded except HomePage)
  services/            Promise-based service stubs with TODO(backend) markers
  App.tsx              Route definitions and layout shell
  index.css            Tailwind directives, tokens, and marquee keyframes
  main.tsx             React root entry
```

## How to Add Content

### Add a Roadmap
1. Open `src/data/roadmaps.ts` and append a new `Roadmap` object to `ROADMAPS`.
2. Provide `id`, `orderLabel`, `slug`, `name`, `status` (`'open'` or `'soon'`), `colour`, `tint`, `cardBg`, `modules`, `outcomes`, `projects`, `toolIds` (10 tool keys from `src/data/tools.ts`), `faq`, and closing banner copy.
3. The route `/roadmaps/:slug` and the roadmap dropdown/cards pick it up automatically.

### Add a Blog Post
1. Open `src/data/posts.ts` and add a `BlogPost` entry to `BLOG_POSTS`.
2. Author the article body using structured `blocks` (`heading`, `paragraph`, `diagram`, `callout`, `code`, `list`, `takeaways`). Any `heading` block with an `id` and `text` is automatically added to the sticky "On this page" table of contents.
3. Keep `isSample: true` on placeholder posts until real copy is published.

### Add a Tool
1. Check `simple-icons` for the tool's icon export (e.g., `siPython`).
2. Add a `ToolItem` entry to `TOOLS` in `src/data/tools.ts` with `id`, `name`, `url`, `initials`, `tint`, `color`, and `iconPath` (if available).
3. If `simple-icons` does not have an icon for the tool, omit `iconPath` (the UI renders a neutral rounded square with `initials`) and document it in `MISSING_LOGOS.md`.
4. Reference the tool's key in a roadmap's `toolIds` array in `src/data/roadmaps.ts`.
