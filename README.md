# EliteFlowGlobal — Marketing Website

Premium multi-page marketing site for **EliteFlowGlobal**: WhatsApp API
campaigns, broadcasting and click-to-WhatsApp ads from our own messaging
portal, with AI automation as the intelligence layer.
Tagline: *Less busywork. More business.*

## Design — light premium (Dec 2026 redesign)

Whole site re-skinned light, inspired by the Refero reference screen the
owner chose (bright near-white canvas `#f8f8f6`, spacious editorial layout,
slim nav, calm centred hero — "The API for WhatsApp." — with a radial collage
of floating saturated WhatsApp product cards cropped by the viewport).
Layout/style inspiration only; all copy, cards and assets are original.
Design tokens live in `src/index.css` (`@theme`): canvas/alt-band/white
cards, ink text, grey secondary, hairlines, soft multilevel shadows, brand
accents emerald/lime/violet tuned for light (AA body text). Black filled
primary CTAs + light secondary CTAs throughout; no dark sections.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`, theme tokens in `src/index.css`)
- react-router-dom (real routes, scroll-to-top, 404 page)
- motion / framer-motion (scroll reveals; Originkit components use framer-motion)
- lucide-react icons, three.js (WarpField equivalent)
- `@` path alias → `src/` (vite `resolve.alias` + tsconfig `paths`)

## Pages / routes

| Route | Page |
|---|---|
| `/` | Home — light floating-card hero, services, portal showcase, gallery ribbon, how it works, capability carousel, industries, pricing/source-code teasers, stipple band, FAQ, CTA |
| `/platform` | WhatsApp API & portal, automation/AI agents, developer snippet, compliance |
| `/campaigns` | Broadcasting: segmentation, scheduling, personalisation, templates, analytics funnel |
| `/ads` | Click-to-WhatsApp ads, lead gen, retargeting, ad→chat→CRM funnel |
| `/pricing` | Launch / Growth / Scale / Enterprise (custom pricing, no invented numbers), comparison table, pricing FAQ |
| `/source-code` | Subscribe / white-label / source-code licence, what's included, deployment, process, FAQ |
| `/industries` | Hover-reveal industry list + journey cards (e-commerce, education, healthcare, real estate, finance, local) |
| `/about` | Story, platform + AI desk, values, 5-step process, locations |
| `/contact` | Book a demo / free AI audit form (`/contact#audit` preselects the audit) |
| `/privacy`, `/terms` | Honest placeholder legal pages — **needs lawyer review** |
| `*` | 404 page |

## Run / build

```bash
npm install
npm run dev       # local dev server
npm run build     # tsc -b && vite build  → dist/
npm run preview   # serve the production build locally
```

Routes and heavy canvas/WebGL sections are code-split (`React.lazy` +
IntersectionObserver mounting) and respect `prefers-reduced-motion`.

## Deploy

This is a static SPA — deploy the `dist/` folder anywhere:

- **Vercel**: import the repo, framework preset "Vite". Add a rewrite so
  deep links work: `vercel.json` → `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- **Netlify**: build command `npm run build`, publish `dist`, plus a
  `public/_redirects` file containing `/* /index.html 200`.
- **Hostinger (static hosting)**: upload the *contents* of `dist/` to
  `public_html`, and add an `.htaccess` SPA fallback:
  `RewriteEngine On` / `RewriteCond %{REQUEST_FILENAME} !-f` /
  `RewriteRule ^ index.html [L]`. Without the fallback, refreshing on
  `/pricing` will 404.

## Editing content

**Start in `src/content/site.ts`** — contact details, nav, services,
industries, FAQs, pricing tiers and process steps live there as the single
source of truth. Page-specific copy lives in `src/pages/*.tsx`.
Design tokens (colours/fonts) are in `src/index.css` under `@theme`.

## Originkit components used

Fetched components live in `src/components/originkit/` and their mechanics /
effects are used as delivered:

- `ui/hover-image-reveal` → industries list (Home + Industries), rethemed
  ink-on-light, with local SVG panels in `public/images/` (no external stock)
- `ui/stipple-flow` → "BROADCAST" statement band on Home (emerald ink on
  near-white)
- `ui/field-soft-blurred` → CTA band background (pastel emerald/violet)
- `hero-90` and `footer-05` were **removed in the light redesign**: the
  dark cube hero and glowing-hourglass/light-on-dark wordmark footer could
  not be themed light tastefully. Replaced by in-house equivalents —
  `src/components/Hero.tsx` (floating-card collage hero) and
  `src/components/Footer.tsx` (light footer, gradient wordmark, real
  links/contact). Their files, shims and local Michroma/Switzer fonts were
  deleted; nothing references them.
- `dust-carousel` **could not be fetched** (Originkit daily limit), so an
  equivalent was built in-house: `src/components/CapabilityCarousel.tsx`
  (draggable/auto cards over a particle-dust canvas). Nothing there is
  labelled Originkit.

The CLI's ~18-family Google Fonts import was trimmed to the fonts actually
used (Inter Tight, Inter, JetBrains Mono, Kalam).

Type note: delivered Originkit code isn't strict-TS clean, so it is
excluded from `tsc` (`tsconfig.app.json` `exclude`) and our imports get
typed shims in `src/shims/*.d.ts`. Vite still bundles the real components.

## ThreeUI equivalents (implemented in-house, no ThreeUI source fetched)

- **WarpField equivalent** → `src/components/WarpField.tsx`: three.js
  emerald/lime/violet warp streaks + luminous tiles on the light canvas
  (Platform hero, Source Code CTA). DPR capped, pauses offscreen, static
  frame under reduced motion.
- **Gallery equivalent** → `src/components/GalleryRibbon.tsx`: CSS-3D
  curved panel ribbon orbiting a vertical axis (portal modules).
- **Nav** → `src/components/Nav.tsx`: slim light top bar (logo left, links
  centre-left, Contact + black "Book a demo" right), always visible,
  hairline + blur on scroll, accessible semantics, mobile menu.
- **Skipped:** VantaRiftLandingPage (space expedition) and Sketchbook
  (Singapore sketchbook) — off-brand for a WhatsApp SaaS. Not implemented.

## Placeholders Ankit must fill

1. **Pricing numbers** — tiers say "Custom — talk to sales". Add real
   prices in `src/content/site.ts` (`pricingTiers`) when ready.
2. **Logos / testimonials / stats** — none are shown (nothing unverifiable
   was invented). Add real ones only with client permission.
3. **Contact form endpoint** — the form currently opens the visitor's mail
   app with a prefilled message to `info@eliteflowglobal.com`
   (`src/pages/Contact.tsx`). Wire a real backend/EmailJS/Formspree there
   for in-page submission.
4. **Social links** — none verified, so footer links to email/phone/demo.
   Add real profiles in `src/components/Footer.tsx` when confirmed.
5. **Legal pages** — `/privacy` and `/terms` are honest placeholders;
   have final text reviewed by a lawyer.
6. **OG image** — `public/og-image.svg` is a generated placeholder;
   replace with a designed 1200×630 PNG and update `index.html` meta.
7. **Developer API example** on `/platform` is illustrative — replace with
   the real API base URL/docs when public.
