# SHANKS — Portfolio

Personal portfolio site for SHANKS — content creator, MBBS student, and athlete.

Built with Next.js 15 (App Router), TypeScript, Tailwind v4, GSAP, and Lenis.

## Local dev

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Structure

- `src/app/` — App Router entry: `layout.tsx` mounts the smooth-scroll provider, `page.tsx` composes sections, `globals.css` holds Tailwind + palette CSS vars.
- `src/components/sections/` — One file per scrolling section (Hero, Manifesto, FeaturedWork, ShortsRail, Live, OffCamera, Numbers, Contact).
- `src/components/layout/` — `SmoothScrollProvider` (Lenis ↔ ScrollTrigger bridge), `Nav`, `Footer`.
- `src/components/ui/` — Small primitives (`VideoCard`, `ShortCard`, `MagneticLink`, `RevealImage`, `SectionHeading`).
- `src/data/` — Hardcoded TS content (profile, videos, shorts, streams, off-camera photos, stats).
- `src/lib/` — `gsap.ts` (plugin registration), `lenis.ts` (instance factory), `media.ts` (breakpoints), `types.ts`.

## Rename

The display name "SHANKS" lives in `src/data/profile.ts` — change it there.
