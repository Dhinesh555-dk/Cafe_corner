# Cafe Corner, Trichy — website

A fresh site for **Cafe Corner** (114, North Andar Street, Trichy), built around a bold **Café Poster** look: warm cream paper, heavy ink outlines, hard offset shadows, bright tomato / marigold / teal / pistachio / pink colour blocks, chunky type and playful grounded motion. It has a single-page homepage and a full on-site menu at **`/menu`**.

Built with **Next.js 16** (App Router, Cache Components), **React 19**, **Tailwind CSS v4**, **TypeScript**, **Motion**, **Lenis** smooth scrolling and **Embla Carousel**.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

Requires Node.js 20.9+ (developed on Node 24).

---

## What’s on the page

1. **Intro curtain** – a short cup-filling animation, once per browser session, skipped for reduced-motion users.
2. **Header** – live “Open now / Closed” badge in IST, section-aware nav, digital-menu button and a full-screen mobile drawer.
3. **Hero** – real café photo with Ken Burns + parallax, huge stacked headline, rotating “Est. 2024 · Trichy” stamp, a floating ticket with live menu prices, a floating **Irish Coffee (₹50)** card with animated steam + gentle wobble, and chunky CTAs.
4. **Ticker** – tilted marigold ribbon of menu favourites (pauses on hover, static for reduced motion).
5. **Our Story** – tilted poster photo collage (real interior + brass davara filter coffee), marigold quote card and animated stat tiles.
6. **Irish Coffee spotlight** – a pistachio poster band with a big steaming Irish Coffee cup (animated steam + slow float), real price/description pulled from `menu.ts`, a “9 hot drinks” stat and a CTA to `/menu#hot-beverages`.
7. **Menu Highlights** – eight colour-coded photo cards, filterable by category, each with a **real price pill** from `menu.ts`; every card deep-links to the matching section on `/menu`, and the main CTA opens the full menu.
8. **Why Cafe Corner** – four numbered amenities on an ink band between the marigold menu and party sections.
9. **Party Space** – real celebration photos in rotated poster frames + a WhatsApp enquiry builder (occasion, guests, optional date → pre-filled message + confetti).
10. **Reviews** – auto-playing poster cards with colour strip headers, arrows, dots and a “Leave us a Google Review” link.
11. **Visit** – teal band with address, hours, phone, WhatsApp/Call buttons, click-to-load Google map in a framed poster card, directions link and framed night storefront photo.
12. **Footer** – ink footer with a colour stripe, sitemap, contact details, oversized two-tone wordmark and credit to Syra Solutions.

### The full menu (`/menu`)

The Applova-hosted menu is no longer linked from the site. In its place is a styled, fully static **`/menu`** page that matches the site:

- **Hero + search** – the whole menu is searchable by dish name, description or section; popular quick-pick chips; press `/` to focus search and `Esc` to clear.
- **Sticky category bar** - 16 sections (Combo, New Arrivals, Starter, Momos, Wrap, Burger, Sandwich, Soup, Nachos, Pizza, Noodles, Pasta, Hot Beverages, Cold Beverages, Desserts, Dips & Add-ons); the active pill follows the scroll and the strip auto-centres on mobile. An **All sections** button (always in the sticky bar) opens a numbered jump sheet with every category — plus Back to top — so navigation stays available anywhere on the page; closes on pick, backdrop tap, close button or `Esc`.
- **All 112 dishes with prices** in ₹, green veg / red-brown non-veg marks, a “New” badge for New Arrivals, and Regular/Medium price options for pizzas.
- **Deep links** – `/menu#momos`, `/menu#pizza`, etc. open scrolled to that section (homepage highlight cards use these).
- A closing band with Call / WhatsApp / Find us (no online ordering, matching the Visit section), plus the shared footer.

---

## Editing content

Homepage copy, links and business details live in **`src/content/site.ts`**. The full menu has its own data file, **`src/content/menu.ts`**.

| What | Where |
| --- | --- |
| Address, phones, hours, tagline, SEO description, hero intro | `site` in `site.ts` |
| Social / map / review links, credit, `menu` (`/menu`) and `menuSource` (Applova snapshot URL) | `site.links` in `site.ts` |
| Story paragraphs, quote, stats | `story` in `site.ts` |
| Ticker words | `tickerItems` in `site.ts` |
| Menu highlight cards (names, descriptions, photos, `menuAnchor` deep-link, `price` / `priceFrom` pill, notes) + section heading/CTA/note | `menu` in `site.ts` |
| `/menu` hero, search placeholder, quick picks, empty state, closing band copy | `menuPage` in `site.ts` |
| Category filter order | `amenityCategories` in `site.ts` |
| Amenities | `amenities` in `site.ts` |
| Party copy, feature chips, occasion & guest options | `party` in `site.ts` |
| Reviews (name, rating, text) | `reviews.items` in `site.ts` |
| Visit section copy | `visit` in `site.ts` |
| Irish Coffee spotlight labels/CTA (`price`, name and description come from `menu.ts`) | `coffeeSpotlight` in `site.ts` |
| **All menu sections, dishes, descriptions and prices** | `menuSections` in `menu.ts` |

Section headings are also read from this file (via the small `<Accent>` helper in `src/components/Brand.tsx`, which italicises part of a heading). Some supporting lines of copy (e.g. small labels and helper sentences) live directly in their components under `src/components/`.

### Theme and visual style

- All design tokens live at the top of **`src/app/globals.css`** (`@theme`): `cream`, `paper`, `ink`, `tomato`, `marigold`, `pistachio`, `pink`, `teal` / `teal-deep`, `mint`, `wa`; hard offset shadows `shadow-pop`, `shadow-pop-sm`, `shadow-pop-lg` and coloured variants (`shadow-pop-marigold`, `shadow-pop-tomato`, …); poster helpers such as `.bg-dots*`, `.fill-dots` / `.fill-stripes` / `.fill-rings` (shape fills), `.marker-*`, `.text-shadow-pop*`, `.text-stroke-*`, `.photo-rich`, `.marquee`, `.press`, `.animate-spin-slow`, `.animate-float-slow` and `.animate-wobble`. Legacy names (`espresso`, `copper`, `latte`, `sage`, `sand`, …) are kept as aliases of the new palette.
- Fonts are loaded in `src/app/layout.tsx` via `next/font`: **Fraunces** (`--font-display`, heavy poster headings with italic accents) and **Manrope** (`--font-sans`, extrabold labels and body).
- Shared poster pieces are in `src/components/Brand.tsx`: `Eyebrow` (rotated sticker label), `Accent` (italic coloured phrase inside a heading), `CupMark`, `IrishCup` (animated-steam coffee cup), `ShapeFill` (patterns + sticker words/icons inside decorative shapes), `DietMark`, `WhatsAppIcon`.
- Decorative shapes on both pages are never empty: each uses `<ShapeFill>` with dots / stripes / rings plus a word (e.g. “Trichy”, “Est. 2024”, “Yum”, “Loved”, “The Menu”) or a small icon, and stays clear of body text at every breakpoint (some shapes only appear at wider widths or are hidden on small screens so they never sit behind copy).
- The homepage alternates colour bands (ink hero → marigold ticker → cream story → pistachio coffee spotlight → marigold menu → ink amenities → cream party → paper reviews → teal visit → ink footer); `/menu` uses an ink hero, tinted category pills with an ink active pill, colour-coded numbered section headers and price pills, and a tomato closing band.
- The **Menu Highlights** price pills are independent numbers in `menu.highlights[].price` (`priceFrom: true` renders “from ₹…”). Update them whenever the matching item in `menu.ts` changes.

### Editing the menu (`src/content/menu.ts`)

- `menuSections` is an ordered list of sections: `{ id, name, blurb, items }`. The `id` is the URL hash (`/menu#<id>`) — keep it short and lowercase; rename with care because `menu.highlights[].menuAnchor` and shared links use it.
- Each item: `{ name, description, price, nonVeg?, isNew?, variants? }`.
  - `price` is a plain number in rupees (rendered as `₹90`). It is also used as the “from” price for items with `variants`.
  - `variants`: `[{ label: "Regular · 4 pc", price: 90 }, { label: "Medium · 6 pc", price: 130 }]` — shown as price pills instead of a single price.
  - `nonVeg: true` shows the red-brown non-veg mark; omit it for vegetarian.
  - `isNew: true` adds the small “New” badge.
- Counts on the page (“112 dishes & drinks”, “16 sections”, metadata description, JSON-LD) are computed from this file — adding or removing items needs no other edits.
- A dish that appears in both New Arrivals and its own section is listed twice on the page (as on the Applova menu) but shown once in search results.

### Please confirm before launch

These were carried over from the old site and could not be verified automatically:

- **Reviews** – the three reviews in `reviews.items` are **placeholder copy** (names, quotes, “Google review” source). Replace them with real Google reviews, or remove the `reviews` array items / section until real ones are available. Do not publish invented testimonials as real.
- **Menu prices and dish names** – `src/content/menu.ts` is a copy-edited snapshot of the live Applova menu (`site.links.menuSource`, taken December 2026) with all 116 listings / 112 dishes and prices checked against it. Applova is no longer shown to customers, so **update `menu.ts` whenever prices or dishes change**; the old Applova menu is only kept in `menuSource` for reference. Prices were transcribed automatically from the page HTML — worth a quick spot-check with the counter menu, especially combo contents and the dishes with two lines (New Arrivals / Desserts) whose descriptions were merged.
- **Google review link** - `site.links.googleReviews` now points straight at the verified listing's "write a review" dialog (`search.google.com/local/writereview?placeid=…`, place id `0x3baaf500526ef349:0xa467bc9321086af0`), so visitors land on the review form instead of a search page.
- **Hours and phone numbers** – worth a quick check against current shop timetables.

Opening hours drive the live badge: `openMin` / `closeMin` are minutes from midnight IST (e.g. `11 * 60 + 30` = 11:30 AM). The badge is computed in the browser only, so the page stays fully static — change the numbers here and it updates everywhere.

---

## Photos

All images are local files in **`public/images/`**. Reference them from `site.ts` as `/images/<file>`.

| File | Used in | Size | Source |
| --- | --- | --- | --- |
| `hero.jpg` | Homepage hero + `/menu` header backdrop | 2200 × 1467 | CC0 stock — “Cozy coffee shop corner (Unsplash)”, via Wikimedia Commons |
| `og.jpg` | Social share card | 1200 × 630 | Crop of `hero.jpg` |
| `story-interior.jpg` | Story collage | 1200 × 900 | **Real café photo** (old site `hero_bg.jpg`) |
| `story-exterior.jpg` | Visit | 1200 × 800 | **Real café photo** (old site `storefront.jpg`) |
| `story-coffee.jpg` | Story collage card | 800 × 1000 | CC0 stock — WordPress Photo Directory (brass davara filter coffee) |
| `menu-filter-coffee.jpg` | Menu card | 1000 × 750 | CC0 stock — WordPress Photo Directory |
| `menu-cold-coffee.jpg` | Menu card | 1000 × 750 | CC0 stock — WordPress Photo Directory |
| `menu-milkshake.jpg` | Menu card | 1000 × 750 | CC0 stock — WordPress Photo Directory |
| `menu-sandwich.jpg` | Menu card | 1000 × 750 | CC0 stock — WordPress Photo Directory |
| `menu-momos.jpg` | Menu card | 1000 × 750 | CC0 stock — WordPress Photo Directory |
| `menu-wrap.jpg` | Menu card | 1000 × 750 | CC0 stock — Rawpixel |
| `menu-fries.jpg` | Menu card | 1000 × 750 | CC0 stock — WordPress Photo Directory |
| `menu-sundae.jpg` | Menu card | 1000 × 750 | CC0 stock — Rawpixel |
| `party.jpg`, `party-2.jpg`, `party-3.jpg` | Party gallery | 720 × 1280 / 720 × 720 | **Real café photo** (old site `party_decor.jpg`) |

Stock photos were sourced from the Openverse API filtered to **CC0 / public domain**; CC0 needs no attribution, but the table above keeps the provenance on record. The AI-generated photo set originally planned was not used — the tool was unavailable — so these matched CC0 photos and the café’s own pictures stand in. **Swap in the café’s own photos whenever you have them** (real click guarantees you never show another shop’s food by accident).

### Replacing a photo

1. Upload your photo to `public/images/` (keep the same filename to replace in place, or update the path in `site.ts`).
2. Best results: JPEG/WebP, quality ~80, roughly:
   - hero 2200 px wide (landscape), OG 1200 × 630,
   - menu cards 4:3 (e.g. 1000 × 750),
   - story 4:3, story coffee 4:5, party main 9:16.
3. Keep `alt` text accurate when you change a picture (see `party.images` in `site.ts`; other alt text sits next to each `<Image>`).

The untouched originals of the three real café photos are kept in `assets/originals/` for re-cropping.

---

## Motion & accessibility

- Lenis smooth scrolling is enabled only when the visitor does not prefer reduced motion; anchor clicks glide to sections with clearance for the fixed header (and the sticky category bar on `/menu`).
- `MotionConfig reducedMotion="user"` wraps the app, so Motion animations, confetti, the ticker, rotating stamp, Ken Burns, steam (cup mark and Irish Coffee), sticker wobble and the intro curtain all respect `prefers-reduced-motion` (the ticker/ribbon and slow-spin/float/wobble helpers are also switched off in CSS via `@media (prefers-reduced-motion: reduce)`).
- Skip-to-content link, semantic landmarks, labelled icon buttons, visible focus rings and descriptive `alt` text are included. Diet marks have screen-reader labels (“Vegetarian” / “Non-vegetarian”) and search results are announced via `aria-live`.
- Components coordinate through a few small window events: `cc:lenis-stop` / `cc:lenis-start` / `cc:intro-leave` (preloader, drawer, hero, filters) and `cc:scroll-to` (programmatic section scrolling from `/menu` tabs, with a `lenis.resize()` first so newly rendered sections are reachable) — see `SmoothScroll.tsx`, `Preloader.tsx`, `Nav.tsx`, `Hero.tsx` and `MenuExplorer.tsx`.
- If JavaScript is off: all content is server-rendered and visible; the live “open” badge falls back to static hours, the map shows its “Load interactive map” placeholder, `/menu` shows all sections with working anchor links (search needs JS), and the intro/layout still work without the drawer.

---

## SEO

- Accurate title/description, canonical URL, Open Graph + Twitter card with `/images/og.jpg` on both `/` and `/menu`.
- JSON-LD in `src/app/page.tsx`: `CafeOrCoffeeShop` (address, phone, hours, founding date, amenities, menu link → `/menu`).
- JSON-LD in `src/app/menu/page.tsx`: `BreadcrumbList` + a full `Menu` (16 `MenuSection`s, 112 `MenuItem`s with descriptions, veg diet tags and INR `Offer` prices).
- `src/app/icon.svg` favicon; `src/app/robots.ts` and `src/app/sitemap.ts` generate `/robots.txt` and `/sitemap.xml` (homepage + `/menu`).

**Set the production URL before deploying.** `site.url` defaults to `https://cafecornertrichycom.vercel.app`. On Vercel, add an environment variable:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

(no trailing slash). It is used for canonical/OG URLs, JSON-LD, sitemap and robots.

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab.
2. In Vercel: **Add New → Project → Import** the repo. Next.js is detected automatically (build `next build`, output handled by Vercel).
3. Add `NEXT_PUBLIC_SITE_URL` (your final domain or the `*.vercel.app` URL) under **Settings → Environment Variables** for Production (and Preview if you like).
4. Deploy. When you attach the custom domain, update `NEXT_PUBLIC_SITE_URL` to match and redeploy.
5. No other services, databases or API keys are needed.

CLI alternative: `npx vercel` (preview) then `npx vercel --prod`.

---

## Project structure

```
src/
  app/
    layout.tsx        fonts (Fraunces + Manrope), metadata, viewport
    page.tsx          homepage composition + JSON-LD
    menu/page.tsx     /menu page: metadata, Menu JSON-LD, header/explorer/footer
    globals.css       Tailwind v4 theme tokens, textures, animations
    icon.svg, robots.ts, sitemap.ts
  components/
    Providers.tsx     MotionConfig + SmoothScroll + ScrollProgress + Preloader
    Nav, Hero, Ticker, Story, CoffeeBand, MenuHighlights, Amenities,
    Party, Reviews, Visit, Footer
    MenuHeader.tsx    dark top bar for /menu (logo, live status, back home)
    MenuExplorer.tsx  /menu hero, search, sticky categories, dish cards, CTA band
    Brand.tsx         Eyebrow, Accent, DietMark, CupMark, IrishCup, ShapeFill, WhatsAppIcon
    Reveal.tsx        FadeUp, Stagger, ImageReveal
    Counter.tsx, OpenBadge.tsx, Preloader.tsx, SmoothScroll.tsx, ScrollProgress.tsx
  content/
    site.ts           ← homepage copy, business info, links and highlight cards
    menu.ts           ← full /menu data: sections, dishes, descriptions, prices
  lib/
    motion.ts         shared easing + viewport tokens
    openStatus.ts     IST open/closed logic
public/images/        optimised site photos
assets/originals/     untouched real café photos (not served)
```

---

## Credits

- Café photos: Cafe Corner.
- Stock stand-ins: CC0 contributors via Openverse (Wikimedia Commons, WordPress Photo Directory, Rawpixel).
- Fonts: Fraunces & Manrope via `next/font/google` (self-hosted at build time).
- Site by [Syra Solutions](https://syrasolutions.in/).
