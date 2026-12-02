# Local Sun Digital: design direction

Status: **concept and system draft for review.** The per-section composition plan comes after
the page list in `docs/site-migration-audit.md` is approved.

## Brief

- **Subject:** Local Sun Digital, an agency in Carson City, NV, founded by Jentzen Pepple. The
  voice is "we".
- **What it sells:** AI growth systems for local and service businesses. There are three
  capabilities (SEO, cold email, web design), and AI agents and automation run across all of
  them.
- **Audience:** owners of businesses that run on referrals (roofers, insurance agents,
  financial advisors, clinics) who want more pipeline without hiring.
- **The site's job:** in three seconds, say "AI growth systems". Prove it with real client work.
  End on the booking calendar.
- **Constraints:**
  - Keep the name, logo and warm sun feeling.
  - Match the proposals the owner likes: mixed dark and light sections, so the site feels like
    cool tech and warm relationships at once.
  - No public pricing.
  - Next.js on Vercel.

## Concepts

| | Idea | Anchor | Signature | O / F / Fe / P |
|---|---|---|---|---|
| **A. Local sun (name)** | The site is lit by a sun at the visitor's own local hour. The light source sits where the sun is for them right now, and it rakes across the type and sections | The name is literally "Local Sun", and every visitor has their own local time | One light position, set by local time and nudged by scroll, drives a glow on the night sections, the long-shadow angle on display type, and the sun mark in the logo | 4 / 5 / 4 / 2 |
| B. The pipeline (material) | The site is the system we install: a lead travels from search or inbox, through the agent layer, onto the calendar | What LSD actually builds: SEO and cold email feeding agents feeding GHL | A single lead "packet" follows the scroll through nodes and lands on the booking widget | 4 / 4 / 3 / 3 |
| C. The reply (formal) | Everything is set as an inbox thread: each section is a message, proof arrives as replies | The cold email work | Sections arrive as messages with timestamps | 3 / 2 / 4 / 3 |

**Pick A.** It's the only concept that couldn't belong to another agency, and it delivers the
warm and cool mix the owner asked for. At night the site is night tech, and at noon it's
daylight paper. **Steal from B** for one explainer figure on `/ai-agents`: how SEO, cold email
and the website feed the agent layer into the calendar.

## Concept card

```
Idea:        A site lit by the sun where you are, right now.
Metaphor:    daylight moving across a local storefront from dawn to dusk
Signature:   one sun position (visitor's local hour, nudged by scroll) lights the hero:
             a warm glow on night sections, a long-shadow angle on display type,
             the logo's sun at the same angle. Recipe: driver module (patterns.md) on the GSAP ticker.
Emotion:     the first 3 seconds feel like warm light hitting a cold, precise machine
Motion verb: rise. Things come up from below the line, ease out slowly, and settle like light
             reaching a wall
Screenshot:  the hero at the visitor's hour: huge type on night ground with a gold sun just
             clearing the baseline and a soft shadow cast across the letters
```

Every page carries the light:

- The 404 is "after hours": the sun is below the line and the page is lit only by the
  navigation.
- The footer shows Carson City's local time and today's sunrise and sunset.
- Case-study heroes keep the same light angle.

## System (draft)

**Palette.** Inherited from the proposals and named for the concept.

| Role | Name | Hex |
|---|---|---|
| Dark ground | Night | `#0F1012` |
| Light ground | Paper | `#EFEAE0` |
| Ink on paper | Ink | `#17181B` |
| Ink on night | Bone | `#F4F1EA` |
| Sun accent | Gold | `#F2B705` |
| Light falloff, warm secondary | Dawn | `#E8893A` |
| Data only (reply rates, growth lines) | Signal | `#47D18C` |

- Night and Paper alternate by section, the way the proposals do. That's the cool tech and
  warm relationship rhythm.
- Paper sits close to the "cream editorial" default. It stays because it's already the brand
  in the proposals and it's daylight in the concept. We avoid the rest of that default: no
  serif and no terracotta.

**Type.**

- **Display:** Bricolage Grotesque, used at large optical sizes, with tight negative tracking.
  It keeps continuity with the proposals, and its optical-size axis gives it warmth at size.
- **Text and UI:** Switzer, which replaces Inter (too anonymous for a design agency).
- **Data and labels:** Geist Mono, for metrics, timestamps and the local-time readout. It's the
  "cool tech" voice.
- **Dropped:** Lilita One and Inter.

**Shape.** Radius 0 for sections and media. Buttons are a full pill, like the sun disc. That's
the only round thing.

**Motion.**

- One ease, `expo.out`, at 0.9 s for large elements and 0.5 s for small ones.
- Reveals rise from a masked baseline. There's no fade-up on every section.
- Page transitions: the incoming page rises over the outgoing one, like a horizon line passing.
- Under reduced motion, the sun is fixed at the visitor's hour with no scrub and no smooth
  scroll.

**Stack.** Next.js App Router plus TypeScript, GSAP, Lenis, and `next/font`. No WebGL needed:
the light is CSS gradients and masks driven by one variable. That keeps mobile LCP easy and
keeps the GHL iframes as the heaviest thing on the page.

## As built (Dec 2026)

The app lives in `web/` (Next.js 16).

**Pages and layout families:**

| Page | Layout |
|---|---|
| Home: hero | Full-bleed night sky. The sun sits at the visitor's hour, with a gold horizon line and the headline lit by the sun's real on-screen position. |
| Home: statement | Paper. A 10-column statement with an offset aside. |
| Home: capabilities | Index list. Each row fills with night as it rises. |
| Home: agent layer | Night. Split layout with a live system figure. |
| Home: work | Paper. Asymmetric offset cards. |
| Home: proof | Night. Mega stats and one quote. |
| Home: steps | Paper. Three columns. |
| Home: field notes | Paper-2. List of posts. |
| Home: sunset CTA | The sun sets on the calendar. |
| Capability pages | Night hero, problem split, parts table, agent band, proof card, FAQ (with FAQPage JSON-LD), then the rest of the system. |
| Work | Offset grid, then a testimonial wall. |
| Case study | Night hero with meta, desktop and phone shots, challenge / what we built / result, then next project. |
| About | Portrait split, then values. |
| Contact | GHL calendar plus direct lines plus the GHL form. |
| `/links`, `/card` | Single column. `/card` has a vCard download and a QR code. |
| `/privacy`, `/terms-conditions` | Verbatim GHL copy at the same URLs. |
| 404 | "After hours". |

**One driver** (`web/src/motion/sun.ts`):

- **Inputs:** the visitor's local hour, plus scroll progress through the hero.
- **Outputs:** `--sun-x`, `--sun-alt` and `--sun-rise` on `<html>`, plus the per-line light position on the hero headline.
- The inline head script computes the same position before first paint, so the sun never jumps.
- **QA hook:** add `?hour=21` to the URL to preview any time of day.

**Idle state:** the rays turn once every 2 minutes and the glow breathes. On the agent figure, the wires flow toward "Booked" and the ring turns. Everything pauses off screen and is off under reduced motion.

**Hover, one treatment per role:**

| Role | Treatment |
|---|---|
| Buttons | A gold or bone fill rises from a curved horizon. |
| Nav | A gold underline rises. |
| Capability rows | Night fill rises, the sun dot ignites, the name slides. |
| Work cards | Image scales, warm light rises, title lifts. |
| Post rows | Title slides. |
| Footer links | Slide and turn gold. |

**Page transition:** a night panel rises with a gold horizon on its leading edge.

**No loader.** This is an agency site whose job is to explain fast.

**Legacy:** paths the new site doesn't own (`/proposals`, `/games`, `/play`, `/arcade`, `/studio`, `/onboarding*`, `/packages`, client mockups, `/api`, `/assets`, plus root-level files) are proxied to the Vite project on `try.localsundigital.com`. See `web/next.config.ts`.

## Genericness test

A generic prompt lands on "dark AI agency with gradient blob and three feature cards". Changes:

- The blob is replaced by a sun with a real position.
- There are no three equal cards: the capabilities are an index list with proof attached.
- The dark ground isn't permanent: it's tied to the time of day.
