# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Behavioral Guidelines

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

### 1. Think Before Coding

- State assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them — don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

### 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

### 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- Remove imports/variables/functions that YOUR changes made unused — but don't delete pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

### 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan with verifiable checkpoints before starting.

---

## Commands

```
npm run dev      # Start dev server with Turbopack (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Tech Stack

- Next.js 16 (App Router) with React 19 and TypeScript (strict)
- Tailwind CSS v4 (import-based config via `@import "tailwindcss"` + `@theme inline` block in `app/globals.css`)
- shadcn/ui (new-york style) — Button, Accordion, Carousel (Embla), DropdownMenu, ThemeProvider
- Icons: Lucide React
- Carousel: embla-carousel-react
- Analytics: Google Tag Manager (via `NEXT_PUBLIC_GTM_ID` env var)

## Architecture

### Route structure (App Router)

```
/                          Homepage with section components
/doctors                   Doctor listing
/gallery                   Photo gallery
/videos                    Video page
/neurology                 Specialty landing page (route group)
/ophthalmology             Specialty landing page (route group)
/privacy                   Legal page (route group)
/terms                     Legal page (route group)
/[slug]                    Dynamic SEO landing pages (catch-all)
```

### SEO landing page system (`lib/seo-pages/`)

This is the core data-driven architecture. Every SEO landing page is rendered from the `[slug]` catch-all route.

- **`types.ts`** — Discriminated union of 7 page categories: `specialist`, `condition`, `diagnostic`, `symptom`, `location`, `info`, `doctor`. Each category has its own interface extending `SeoPageBase` with category-specific fields.
- **`constants.ts`** — Clinic info, doctor bios, addresses, social links. Used throughout the site and in JSON-LD generation.
- **`registry.ts`** — Merges all page arrays from `data/*` into a `Map<string, SeoPage>` for O(1) slug lookup. Exports `getSeoPage()`, `getAllSlugs()`, `getPagesByCategory()`, `getRelatedPages()`.
- **`data/*.ts`** — Page content split across ~30 files (conditions-1 through conditions-10, diagnostics-1 through diagnostics-4, symptoms-1 through symptoms-4, etc.). The barrel file for each category (e.g., `conditions.ts`) re-exports all split arrays.
- **`metadata-factory.ts`** — Converts a `SeoPage` into Next.js `Metadata` and schema.org JSON-LD blocks (BreadcrumbList, FAQPage, Physician, MedicalCondition, MedicalProcedure, MedicalClinic).
- **`featured-pages.ts`** — Hand-picked slug lists for featured sections on the homepage and footer. Resolves slugs to `{ slug, title, description }` objects via the registry map.

### How `[slug]` pages render

1. `generateStaticParams()` returns all slugs from `getAllSlugs()`. `dynamicParams = false` means any unknown slug 404s at runtime.
2. `generateMetadata()` looks up the page and calls `seoMetadata()` from the metadata factory.
3. The page component looks up the `SeoPage` by slug, picks the matching template from `templates/seo/*-template.tsx` based on `page.category`, and renders it wrapped in `<JsonLdScripts>`, `<Breadcrumbs>`, and `<ClinicInfoBar>`.

### Component organization

| Directory | Purpose |
|---|---|
| `components/sections/` | Full-page sections: hero, navbar, footer, services, doctors, testimonials, FAQ, CTA, gallery, map, benefits |
| `components/seo/` | Reusable blocks for SEO landing pages: breadcrumbs, clinic-info-bar, condition cards, procedure steps, warning signs, JSON-LD, related pages |
| `components/shared/` | Generic utilities: max-width-wrapper, header-section, blur-image, callout, icons, copy-button, page-header |
| `components/ui/` | shadcn/ui primitives: button, accordion, carousel, dropdown-menu |
| `templates/seo/` | One template per page category — receives the typed `SeoPage` and renders the full layout |

### Styling

- Tailwind v4 uses CSS-first config (no `tailwind.config.ts`). Theme variables defined in `@theme inline` block in `app/globals.css`.
- OKLCH color space for all theme tokens. Light/dark mode via `.dark` class selector using `@custom-variant dark`.
- `tw-animate-css` for animation utilities. Standard `cn()` helper in `lib/utils.ts` using `clsx` + `tailwind-merge`.
- Path alias: `@/*` → `./*` (project root).

### Static assets

- `public/_static/illustrations/` — hero images, doctor photos, clinic exterior
- `utils/getGalleryImages.ts` — reads gallery images for the carousel
- `next.config.js` — only configures `images.remotePatterns` for `randomuser.me` (likely for testimonial avatars)
