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
npm run build && npm start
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
public/             logo SVGs, OG image
LEGAL_REVIEW.md     business/legal items to resolve before launch
```

## Analytics
Events pushed to `window.dataLayer` **only after consent**, with no personal data:
`click_to_call` (every call link; `click_location` param), `hero_call_click`, `mobile_call_click`,
`footer_call_click`, `booking_page_view`. `contact_form_submit` is reserved (no form exists).

Use `click_to_call` as a **call-intent** signal only. Track **completed bookings** separately
through CRM / offline conversion import.

## Deployment
Any Node host (e.g., Vercel): set the env vars, run `npm run build`, serve with `npm start`
(or deploy to Vercel). Point DNS for `booktravelnow.online` at the host and enable HTTPS;
`next.config.ts` sets HSTS and other security headers. Submit `/sitemap.xml` to Search Console.

## Imagery
The hero and page art are original flat vector illustrations (`src/components/illustrations`),
used because no licensed photography was supplied. To add photos, place licensed files in
`public/images/`, render with `next/image` (width/height set, `priority` only for the hero),
and keep alt text accurate. Do not hotlink.

## Before launch
Complete every item in [`LEGAL_REVIEW.md`](./LEGAL_REVIEW.md) and have counsel review the policy pages.
