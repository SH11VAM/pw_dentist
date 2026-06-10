# Lumière Dental — Premium Landing Page

A premium cosmetic-dentistry landing page inspired by stunningdentistry.com, built with **Next.js 14 (App Router)**, **Tailwind CSS**, **Framer Motion**, and **Lucide** icons.

## Design system

- **Palette:** premium black `#1C1917` + gold accent `#A16207` on a warm sand background `#FAFAF9`
- **Type:** Playfair Display (display/headings) + Inter (body)
- **Motion:** scroll-triggered fade-ups, staggered grids, a looping brand marquee, an interactive before/after slider, and a scroll-aware floating CTA

## Sections

Navbar → Hero → Stats → Services → Why Us / About → Technology marquee → Before/After results → Testimonials → Booking CTA → Footer (+ floating chat button).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build && npm start   # production build
```

## Notes

- Images are loaded from Unsplash (configured in `next.config.mjs`). Swap them for your own clinic photography in the component files.
- Replace placeholder copy, phone numbers, and the `Lumière` brand with the real practice details.
- All animations respect `prefers-reduced-motion` via the global stylesheet.
