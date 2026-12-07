# CLAUDE.md: BookTravelNow.online

Independent US bus-ticket booking site. Operator: TECH WORLD IT. Conversion = inbound calls to
the booking desk. See `AGENTS.md` (Next.js 16 differs from older versions; consult
`node_modules/next/dist/docs/` before using unfamiliar APIs).

## Hard rules (business/legal)
- Bus bookings only. No flights, hotels, trains.
- Never imply affiliation with any bus operator. No operator names/logos/branding in copy,
  metadata, photos or logos. Photos must show no operator names/branding.
- Never fabricate: reviews, ratings, stats, years in business, addresses, emails, hours,
  prices, supplier partnerships, availability, or booking/search functionality.
- Calling ≠ booking. A click-to-call ≠ a completed booking.
- Unconfirmed legal/business facts go in `LEGAL_REVIEW.md`, not on the site as facts.
- No gradients. Palette/typography are defined in `src/app/globals.css`.

## Architecture
- `src/config/site.ts`: single source for brand, phone, nav, routes. **Never hardcode the phone number elsewhere.**
- `src/components/CallButton.tsx` / `InlineCallLink.tsx`: all phone CTAs; fire analytics, never block `tel:`.
- `src/lib/analytics.ts`: dataLayer events (consent-gated, no PII). `consent.ts` + `useConsent.ts`: consent state.
- `src/lib/metadata.ts` / `schema.ts`: per-page metadata and JSON-LD (verified facts only).
- `src/content/faq.ts`: FAQ data used by both UI and FAQPage schema.
- Imagery is photography (originals in `assets/photo-src/`, shipped `-640/-1080/-1920` variants in
  `public/images/photos/` via `src/lib/imageLoader.ts`; credits in `CREDITS.md`): full-bleed via
  `PhotoBackdrop` (flat navy overlay, `alt=""`), framed via `Photo`. No illustrations, no gradients.
  Log every new photo's source/license in `CREDITS.md`.
- Logo: `components/Logo.tsx` (`LogoMark`, `light` prop); favicon/apple icon are the circle badge.
- `CallPopup.tsx` + lazy `CallPopupCard.tsx`: once-per-session ticket CTA (15s or scroll-pause);
  uses `CallButton location="popup"`.
- Policy pages use `components/LegalPage.tsx`.
- `trailingSlash: true`; internal links and canonicals end in `/`.
- Static export (`output: "export"`): no server features (no `headers()`, API routes, image optimizer);
  security headers are in `public/_headers`. robots/sitemap routes need `dynamic = "force-static"`.
- Tailwind v4 via `@tailwindcss/turbopack` rule in `next.config.ts`; keep it.

## Commands
`npm run dev` · `npm run lint` · `npx tsc --noEmit` · `npm run build` (static export to `out/`) · `npm start` (serves `out/`)
