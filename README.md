# Ironhook Towing — 25-Page Towing & Roadside Assistance Website

Complete React + Vite + TypeScript website built with a strict 8-color high-contrast safety-yellow/black dispatch aesthetic (`#FFC400`, `#0A0A0A`, `#1A1B1E`, `#2B2D31`, `#6B6F76`, `#D9DCE0`, `#F4F5F6`, `#FFFFFF`), `Barlow Condensed` + `Manrope` typography, 5 rotating hero layouts (A–E), dynamic SEO + JSON-LD structured data, and technical discovery files (`/robots.txt`, `/sitemap.xml`, `/llms.txt`).

## Placeholders You Must Replace Before Launch

Edit **`src/config/site.ts`** first — it powers the header, footer, NAP, metadata, JSON-LD schema, and page copy sitewide:

- `Ironhook Towing` — Official legal/DBA company name
- `[PHONE]` and `phoneHref` (`tel:+10000000000`) — 24/7 dispatch phone number
- `[CITY, STATE]` — Primary city and state
- `[CITY 1]`, `[CITY 2]`, `[CITY 3]`, `[CITY 4]` — Core service cities
- `[ADDRESS or "Service-area business"]` — Physical yard address or service-area label
- `[X]` — Years in business and active fleet truck counts
- `[yes/no]` — Licensed & insured status
- `[XX minutes]` — Verified average arrival window
- `[LICENSE / USDOT NUMBER]` — State tow permit / USDOT / MC carrier ID
- `[DISPATCH EMAIL]` — Business email for fleet/COI/receipt inquiries
- `[PAYMENT METHODS]` — Accepted payments (cash, Visa/Mastercard, fleet check, etc.)
- `domain` (`https://example.com`) — Live canonical domain (also update in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt`)
- `[GOOGLE MAPS / BUSINESS PROFILE EMBED URL]` — Live GBP iframe embed code on `/service-areas/` and `/contact/`
- `googleReviewLink` and `socialLinks` — Verified Google Business Profile, Facebook, and Instagram URLs
- `[LAT]` / `[LNG]` — Verified service hub coordinates

## Location Page Landmarks & Slugs

Replace bracketed road/neighborhood placeholders inside **`src/data/pages/locationPages.ts`** so each city page carries authentic local detail:

- `/towing-city-1/` (rename slug + city references to your real City 1, e.g., `/towing-dallas/`)
- `/towing-city-2/` (rename to real City 2)
- `/towing-city-3/` (rename to real City 3)

## Real Reviews, Case Studies & Form Endpoint

1. **Reviews & Case Studies:** Replace every `[REAL REVIEW HERE]` block and case study template in `src/data/pages/*.ts` with real, verifiable customer reviews and job logs. Do **not** add `AggregateRating` or `Review` schema until real published counts match visible page totals.
2. **Pricing Rates:** Update illustrative base/per-mile planning numbers inside `src/utils/forms.ts` (`estimateTowPrice`) and `src/data/pages/locationPages.ts` to match your actual tariff.
3. **Request a Tow Form:** `src/components/TowRequestForm.tsx` currently validates inputs and persists requests to `localStorage` with a `DSP-XXXXX` confirmation ref. Connect `handleSubmit` to your real dispatch endpoint (e.g., Formspree, Resend, Zapier webhook, or Towbook intake API) before launch.
4. **Legal Notices:** Replace draft Privacy Policy and Terms of Service copy inside `src/components/InteractiveTools.tsx` (`LegalModal`) with attorney-reviewed terms.
5. **Blog Author Line:** Replace `[DISPATCH MANAGER / OWNER NAME], Operations Lead` in `src/config/site.ts`.

## Verification Commands

- Run unit tests: `npx --yes tsx --test src/utils/seoAndRouting.test.ts`
- Build for production: `npm run build`
