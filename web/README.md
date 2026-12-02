# localsundigital.com (Next.js)

The new root-domain site. Design decisions are in `../DESIGN.md`, and the migration plan is in
`../docs/site-migration-audit.md`.

```powershell
npm install
npm run dev          # http://localhost:3000
npm run build; npx next start -p 4400   # production check
```

Add `?hour=6`, `?hour=12` or `?hour=21` to any URL to see the site at sunrise, noon or night.

## Where things live

| What | Where |
|---|---|
| All copy, services, projects, testimonials | `src/data/site.ts` |
| Blog metadata | `src/data/blog.ts` |
| Blog bodies (from Wordform) | `content/blog/<slug>.html` |
| Privacy and SMS terms (verbatim from GHL) | `content/legal/*.md` |
| The sun driver | `src/motion/sun.ts` (and the inline script in `src/app/layout.tsx`) |
| Motion engine (GSAP + Lenis, one clock) | `src/engine/` |
| Proxy to the legacy Vite app on `try.` | `next.config.ts` |

## Placeholders to replace before launch

Anything with `placeholder: true` in `src/data/site.ts` shows a dashed orange outline or a
"Placeholder" tag on the page:

- **Testimonial approval:** the American Highland Roofing and Louisville HVAC Pros quotes are
  lightly reworded from what the clients said, so get each client's OK before launch. Both still
  need a name to sit with the company.
- **Louisville HVAC Pros chart:** 2024 by month only, from the field-service export. The
  "doubled since 2022" claim needs an earlier year to show the before and after.
- **Scroll videos:** the three portfolio videos. Covers are screenshots for now.
- **Photos:** capability pages and About are waiting on generated photography (needs a Gemini key).
- **`/links`:** mirror the current GHL link-in-bio page once its URL is shared. West Washing is
  offline and Cardoso Insurance didn't load, so both were left out of the portfolio.

## Deploy (when approved)

1. Create a new Vercel project from this repo with **Root Directory = `web`**.
2. Optional: set `LEGACY_ORIGIN`. It defaults to `https://try.localsundigital.com`, the existing
   Vite project, which stays as it is.
3. Check the preview URL, then add `localsundigital.com` and `www.localsundigital.com` to the new
   project.
4. At the registrar (GoHighLevel), point the apex A record and the `www` CNAME at Vercel. Export
   the existing DNS records first, and leave MX and TXT records alone.
