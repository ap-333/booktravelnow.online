# BookTravelNow.online

Production website for **BookTravelNow**, an independent US bus-ticket booking service operated
by **TECH WORLD IT**. Tagline: *Your Trip. Booked Right.* The site's goal is qualified inbound
calls to **(888) 710-5974**. It contains no booking engine, route search or inventory.

## Stack
Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · lucide-react · `next/font` (Manrope + Inter).
Only runtime dependency beyond Next/React is `lucide-react`. No forms are implemented, so
React Hook Form / Zod are not installed; Framer Motion is not used.

## Commands
```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build && npm start   # serves the static out/ folder
```

## Environment variables
See `.env.example`. Both are optional; when unset, no analytics scripts or consent banner are rendered.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container (preferred) |
| `NEXT_PUBLIC_GA4_ID` | GA4 measurement ID (used only if no GTM ID) |

## Structure
```
src/app/            routes (11 pages), robots.ts, sitemap.ts, icons, not-found
src/components/     Header, Footer, CallButton, MobileCallBar, CookieConsent, FAQAccordion, ...
src/config/site.ts  brand + phone + nav (single source of truth)
src/lib/            analytics, consent, metadata, schema
src/content/faq.ts  FAQ content
public/             logo SVGs, photos (images/photos), OG image
LEGAL_REVIEW.md     business/legal items to resolve before launch
```

## Analytics
Events pushed to `window.dataLayer` **only after consent**, with no personal data:
`click_to_call` (every call link; `click_location` param), `hero_call_click`, `mobile_call_click`,
`footer_call_click`, `booking_page_view`. `contact_form_submit` is reserved (no form exists).

Use `click_to_call` as a **call-intent** signal only. Track **completed bookings** separately
through CRM / offline conversion import.

## Deployment (static export)
The site is a fully static export (`output: "export"` in `next.config.ts`): `npm run build` writes
plain HTML/CSS/JS to `out/`, with no Node server needed. Host `out/` on any static host
(Netlify, Cloudflare Pages, GitHub Pages, S3/CloudFront, nginx).

- Build command `npm run build`, publish directory `out`. Preview locally with `npx serve out`.
- GitHub Pages (current live host): Settings > Pages > Source = **GitHub Actions**. Every push to
  `main` runs `.github/workflows/deploy.yml` (lint, type check, build, deploy `out/`). Custom domain
  `booktravelnow.online` is set in Pages settings; add a `www` CNAME record to `ap-333.github.io`.
- Set `NEXT_PUBLIC_GTM_ID` / `NEXT_PUBLIC_GA4_ID` at **build time** (they are baked into the HTML).
- Security headers live in `public/_headers` (Netlify / Cloudflare Pages format). On other hosts,
  replicate them in server config and enable HTTPS + HSTS.
- Point DNS for `booktravelnow.online` at the host and submit `/sitemap.xml` to Search Console.
- Static export means no image optimization (`images.unoptimized`), no `headers()`, no API routes.

## Imagery
The site is photo-led, in a bus-travel magazine style. Photos live in `public/images/photos/`
and are shown two ways:
- **Full-bleed backgrounds** via `PhotoBackdrop` (next/image `fill`, flat navy overlay, decorative
  `alt=""`): home hero, home About section, `CtaBand`, and `PageHero` (via its `image` prop).
- **Framed figures** via `Photo` (rounded, cropped, with accurate alt text).

Source originals live in `assets/photo-src/` (not shipped). The site serves pre-generated
`-640/-1080/-1920` JPEG variants through `src/lib/imageLoader.ts` (static export has no image
optimizer). To add a photo: drop the original in `assets/photo-src/`, generate the three variants
into `public/images/photos/` (sharp, quality ~72, mozjpeg), and reference `/images/photos/name.jpg`.

Rules: no gradients, `priority` only for the hero, never hotlink, and no photo may show operator
names, logos or branding. Record each file's source and license in
`public/images/photos/CREDITS.md`. Several photos were supplied by the site owner and still need a
recorded license and, for identifiable people, a model release (see `LEGAL_REVIEW.md`).

## SEO
Per-page title, description, canonical, Open Graph and Twitter via `buildMetadata`
(`src/lib/metadata.ts`). JSON-LD (`src/lib/schema.ts`): Organization, WebSite, per-page
WebPage/AboutPage/ContactPage/FAQPage, BreadcrumbList, Service, FAQPage. Only verified facts: no
address, hours, ratings or reviews. `sitemap.xml` (with `lastmod` per deploy), `robots.txt` and
`manifest.webmanifest` are generated at build. Optional Search Console / Bing verification via
`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION`.

## Logo and icons
- Header/footer mark: check ticket with perforated stub (`LogoMark` in `src/components/Logo.tsx`,
  `light` for dark backgrounds). Standalone SVGs are in `public/logo/` (`logo-mark.svg` is the
  JSON-LD logo).
- Favicon, `src/app/icon.svg` and `apple-icon.png`: notched circle badge with gold check.
- `public/images/og-default.png` is a generated flat panel plus hero photo.

## Call pop-up
`CallPopup` (lazy-loads `CallPopupCard`) shows a bus-ticket styled call prompt once per session,
15 seconds after load or when the visitor scrolls then pauses, whichever is first. It is skipped on
the contact and policy pages, waits for the cookie banner to be answered, and tracks as
`click_location: popup`. Timing constants are at the top of `CallPopup.tsx`.

## Before launch
Complete every item in [`LEGAL_REVIEW.md`](./LEGAL_REVIEW.md) and have counsel review the policy pages.
