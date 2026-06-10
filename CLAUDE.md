@AGENTS.md

# Pegnant Digitalz — Agency Website

Nigerian full-service digital agency. Lead gen + brand authority.
Stack: Next.js 16.2.7 · React 19 · Tailwind 4 · shadcn/ui · MDX · Framer Motion · Resend

## Critical: Next.js 16 Breaking Changes

- **`params` is a Promise** — always `const { slug } = await params` in `[slug]/page.tsx`
- TypeScript: use inline `{ params: Promise<{ slug: string }> }` — no import needed
- Turbopack is default for `next dev` and `next build`

## Conventions

- `'use client'` required on: SidebarShell, Sidebar, SidebarNav, MobileDrawer, ContactForm, CalendlyEmbed
- Brand color: `#6c63ff` → CSS var `--primary` in dark theme
- Dark bg: `#0a0a0f` → CSS var `--background` in dark theme
- `class="dark"` on `<html>` — site is always dark
- MDX helpers in `src/lib/mdx.ts` — never read content files directly
- Footer renders per-page (inside each page component, not in layout)
- Sidebar state: `localStorage` key `sidebar-collapsed`; SSR renders expanded, client adjusts

## Content Schemas

```yaml
# content/work/project.mdx
title, client, service, tags[], cover, featured (bool), date (YYYY-MM-DD), excerpt?

# content/blog/post.mdx
title, excerpt, category (Design|Development|Business|SEO), cover, date (YYYY-MM-DD)
```

## Routes

`/` · `/services` · `/work` · `/work/[slug]` · `/about` · `/blog` · `/blog/[slug]` · `/contact` · `/api/contact`

## Component Map

```
components/layout/  — SidebarShell*, Sidebar*, SidebarNav*, MobileDrawer*, WhatsAppButton, Footer
components/home/    — Hero, StatsBar, ServicesGrid, WorkPreview, ProcessSteps, Testimonials, BlogPreview, CtaSection
components/work/    — WorkGrid, CaseStudyCard
components/blog/    — BlogGrid, BlogCard
components/contact/ — ContactForm*, CalendlyEmbed*
  (* = 'use client')
```

## Environment Variables

```
RESEND_API_KEY           — contact form email delivery
NEXT_PUBLIC_GA_ID        — Google Analytics
NEXT_PUBLIC_WHATSAPP     — WhatsApp number, e.g. 2348012345678
NEXT_PUBLIC_CALENDLY_URL — Calendly embed URL
```

## Implementation Status

- [x] Phase 1: scaffold, deps, shadcn init, `src/lib/utils.ts`
- [x] Phase 2: `src/lib/mdx.ts` + all content MDX files
- [ ] Phase 1 (remaining): theme, layout components, `app/layout.tsx`
- [ ] Phase 3: Homepage components + `app/page.tsx`
- [ ] Phase 4: `/services`, `/about`, `/contact` pages
- [ ] Phase 5: `/api/contact` (Resend) + `ContactForm.tsx`
- [ ] Phase 6: 404, `sitemap.ts`, `robots.ts`, GA, Vercel deploy
