# Caribbean Juice Bar website

Responsive Next.js website for Caribbean Juice Bar JB.

## Current features
- Brand-led homepage and searchable, category-filtered menu.
- Shopping bag with quantity controls and browser-local cart persistence.
- Checkout request form for customer name, phone, preferred collection time and order notes.
- Order summary can be sent through WhatsApp when `NEXT_PUBLIC_WHATSAPP_NUMBER` is configured; otherwise it opens a prefilled email to the published business email address.
- The checkout clearly treats requests as unconfirmed until the team confirms availability, charges, collection time and payment arrangements.

## Run locally
- Node.js 20.9 or later
- `npm install`
- `npm run dev`
- Open http://localhost:3000

## Deploy
Import this repository into Vercel. No environment variables are required for the email fallback. WhatsApp order handoff is configured to `601111456022` (the supplied Malaysian number `01111456022`, formatted with country code). It can be overridden with `NEXT_PUBLIC_WHATSAPP_NUMBER` in Vercel if the business number changes.

## Before public launch
- Confirm the current menu, product prices, opening hours and service charges with the business.
- Add the official business WhatsApp number in Vercel if WhatsApp checkout is preferred.
- Confirm collection workflow and payment arrangements.
- This first ordering release sends order requests; it does not take payment or guarantee a collection slot. Server-side order storage, payment integration, customer accounts, loyalty and admin order management are later phases.
