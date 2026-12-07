# Legal & Business Review Checklist

The website copy was written to avoid unverified factual claims. Every item below is a
fact, registration, policy decision or business process that **only the business can
confirm**. Resolve each item (and have counsel review all policy pages) before going live
or running paid traffic. Nothing here is presented on the site as verified fact.

Policy pages (`/privacy-policy/`, `/terms-and-conditions/`, `/cancellation-policy/`,
`/refund-policy/`, `/advertiser-disclosure/`) are **drafts for US legal review**. The
"Last updated" date comes from `legalLastUpdated` in `src/config/site.ts`.

## Business identity
- [ ] Legal entity name, form and state of registration for TECH WORLD IT (not stated on site).
- [ ] Registered/physical business address (none published; add only if legally required).
- [ ] Contact email for privacy and support requests (none published).
- [ ] Operating hours of the booking desk (none published).
- [ ] Seller-of-travel registration or licensing requirements by state (e.g., CA, FL, WA, HI).
      Confirm whether any apply to intercity bus ticket resale and add disclosures if so.

## Supplier / channel facts
- [ ] Which booking channels and suppliers are actually used. Pages say only
      "booking channels"; nothing names or implies any operator partnership.
- [ ] Confirm no operator names/logos are used in ads or pages in a way that implies affiliation.
- [ ] Whether tickets are issued directly or via third-party channels (affects "booking
      confirmation" wording and delivery method).

## Fees and pricing
- [ ] Whether a booking service fee exists, its amount/structure, and when it is shown.
      Site copy says any fee is "disclosed before authorization"; make sure the call script does this.
- [ ] Whether the service fee is refundable. Refund Policy currently says it may not be,
      unless the customer is told otherwise before authorizing.
- [ ] Price-comparison / advertising claims review (FTC, state UDAP laws).

## Payments, confirmation and refunds
- [ ] Payment methods accepted and payment processor names for the Privacy Policy.
- [ ] How and when confirmation is delivered (email, SMS, other). FAQ says it is "told on the call".
- [ ] Refund request process, internal SLA and typical timelines (none promised on site).
- [ ] Chargeback / dispute handling process.

## Privacy & call handling
- [ ] **Call recording**: confirm whether calls are recorded. Privacy Policy says calls "may be
      recorded or monitored". Implement the required notice/consent (all-party consent states).
- [ ] Call-tracking vendor, if any, and data retention periods.
- [ ] Data retention periods (policy is intentionally generic).
- [ ] Statement "we do not sell personal information for money": confirm accuracy, and
      whether advertising/analytics use counts as "sale" or "sharing" under CCPA/CPRA and other
      state laws. Add required opt-out links/Global Privacy Control handling if so.
- [ ] Designated contact/method for privacy rights requests (currently: call the booking desk).
- [ ] Children's data statement (COPPA) and state minors' privacy rules.
- [ ] Cookie consent approach for target states; confirm consent banner copy.

## Terms
- [ ] Governing law, venue and any arbitration / class-waiver clause (none included).
- [ ] Limitation of liability wording.
- [ ] Any telemarketing / SMS consent language (TCPA) if outbound contact is planned.

## Analytics & ads
- [ ] Provide `NEXT_PUBLIC_GTM_ID` / `NEXT_PUBLIC_GA4_ID` (see `.env.example`).
- [ ] Set up Google Ads call conversions keyed to the `click_to_call` event as **call intent only**.
- [ ] Set up a separate completed-booking conversion via CRM / offline conversion import.
- [ ] Review Google Ads policies for travel/third-party booking disclosure.

## Assets
- [ ] Hero art is a flat **vector illustration** (no photography). Replace with licensed
      photography if desired (see README).
