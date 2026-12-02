# localsundigital.com migration audit

Prepared 2026-12-01. Covers the GoHighLevel site at `localsundigital.com` and the Vercel site at
`try.localsundigital.com`. Mark each row **OK** or change it, and the rebuild follows this file.

## 1. What the old GHL site actually is

The old site is smaller than it looks. A crawl finds four real URLs, and Google has indexed three.

| URL | What's on it | Indexed |
|---|---|---|
| `/` (and `/home`, a duplicate) | One long page, listed below | yes |
| `/contact` | GHL booking calendar "Book with Jentzen, 30 min" | no |
| `/privacy` | Privacy policy (Jentz, LLC) | yes |
| `/terms-conditions` | SMS terms and conditions | yes |

What's on the home page, top to bottom:

1. A hero ("#1 Trusted Digital Marketing Agency for Local Businesses") with a GHL lead form
   (form id `f5TyUxF9R367Ja44BfnX`). The form has first and last name, phone, email, an SMS
   consent checkbox and Cloudflare Turnstile.
2. An intro ("Shine Brighter Locally"): websites, local SEO, pay-per-lead, reputation,
   branding.
3. Three "Benefits" images.
4. "What we do": content strategy, copywriting, SEO, and the CRM pitch.
5. "Meet the owner": a bio of Jentzen in first person.
6. Portfolio: scroll videos of Louisville HVAC Pros, West Washing and Cardoso Insurance.
7. Testimonials: **placeholders** ("John Doe", "Jane Doe").
8. An FAQ: three content-marketing questions.
9. "Our team": **placeholders** (three "John Doe" cards).
10. Contact details: email, phone, a Carson City, NV map, and the same lead form again.

Not linked from the site, so you'll need to send these URLs:

- the link-in-bio (Linktree-style) funnel
- the digital business card page

## 2. SEO equity: what's worth protecting

- The only page with any ranking value is the **home page**, plus the domain itself. The
  privacy and terms pages are indexed but bring no traffic.
- There's no blog or service page on the old site, so no long-tail rankings are lost when it
  goes away. The five blog posts on `try.` (AI SEO, AI agents, cold email and so on) become
  the site's first real content library on the root domain, which is a net gain.
- A search for the brand name competes with "The Local Sun" and "Sun Digital". After cutover,
  the new site needs `Organization` and `LocalBusiness` JSON-LD with the Carson City NAP, plus a
  check that the Google Business Profile links to the root domain.
- **SEMrush (checked 1 Dec 2026):** no keywords for `localsundigital.com` in Google's US top
  100. The old site has no organic rankings to lose. What needs protecting is the URLs
  themselves: `/privacy` and `/terms-conditions` (A2P SMS compliance), and any links already
  out there, which the redirects in `web/next.config.ts` cover.

## 3. Recommendations

| Old content | Recommendation | Where it goes on the new site |
|---|---|---|
| Home page hero and positioning | **Replace.** "Digital marketing agency for local businesses" becomes "AI growth systems" | `/` |
| GHL lead form (`f5TyUxF9R367Ja44BfnX`) | **Keep the same form**, embedded, so GHL workflows and SMS consent stay unchanged | `/contact`, beside the calendar |
| Booking calendar (`BaehU5q6Dx4fjczoZ9TF`, already on `try.`) | **Keep.** Pick a date on the site | `/contact`, plus an inline CTA at the end of every page |
| "What we do" (content strategy, copywriting) | **Drop.** Content creation no longer goes on the site, as you decided | n/a |
| SEO, CRM and automation copy | **Rewrite** into the new capability pages | `/seo`, `/ai-agents` |
| "Meet the owner" bio | **Keep, rewritten** in the "we" voice, with Jentzen named as the founder | `/about` |
| Portfolio videos (Louisville HVAC Pros, West Washing, Cardoso) | **Keep the ones that are still live and still look good.** Confirm each one | `/work` |
| Placeholder testimonials and team | **Drop.** They're fake, and a visitor who notices stops trusting the rest | replaced by real testimonials |
| Content-marketing FAQ | **Drop.** It answers questions nobody asks you anymore | a new FAQ on capability pages |
| `/privacy`, `/terms-conditions` | **Keep at exactly the same URLs.** Your A2P 10DLC SMS registration points carriers to these pages, and a 404 there can get the texting number flagged | `/privacy`, `/terms-conditions` |
| `/home` | 301 to `/` | n/a |
| Link-in-bio funnel | **Rebuild** in the new design | `/links` (short, for bios) |
| Digital business card | **Rebuild** with a vCard download (`.vcf`) and a QR code | `/card` |

## 4. New site map (proposed)

```
/                     AI growth systems: the pitch, three capabilities, proof, book a call
/ai-agents            the layer that spans everything (AI automation, review automation, agents)
/seo                  AI-assisted SEO
/cold-email           cold email systems
/web-design           websites built to convert
/work                 portfolio and testimonials wall
/work/[slug]          case studies: American Highland Roofing, NeedMedicarePlan (Dugan),
                      the four-year client (revenue chart), the cold email campaigns (reply rates)
/about                Local Sun Digital, founder, how we work
/blog, /blog/[slug]   existing five posts, moved over
/contact              calendar and GHL form
/links, /card         link-in-bio and business card
/privacy, /terms-conditions
/packages             kept but unlinked, redesigned, `noindex`
/proposals/*, /onboarding/*, /studio, client mockups   unchanged, unlinked
```

Nav: **Work, Capabilities (menu), About, Blog**, and a **Book a call** button. No pricing
anywhere public.

## 5. Domains and cutover

- One Vercel project serves both `localsundigital.com` and `try.localsundigital.com`.
- Every proposal link you've already sent (`try.localsundigital.com/proposals/<slug>`) keeps
  working. Marketing pages on `try.` get 301s to the root domain, and canonical tags point at
  the root.
- DNS is at GHL. At cutover we set the root's A record and the `www` CNAME to Vercel in GHL's
  domain settings. We **don't touch MX or TXT records**: SPF, DKIM and DMARC for any sending
  stay as they are. I'll export every existing record first so it's easy to roll back.
- Before switching, we confirm that no live GHL funnel or form step still depends on a
  `localsundigital.com` path, such as a thank-you page or a form redirect.

## 6. What I need from you

1. The link-in-bio and business card URLs.
2. The three scroll videos, the written testimonials, the revenue chart for the four-year client
   (and whether it may be shown with the business named or anonymized), and the cold email
   analytics screenshots.
3. Which old portfolio sites (Louisville HVAC Pros, West Washing, Cardoso) are still yours to
   show.
