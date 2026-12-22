# NØRVA — Everyday, considered

A premium, responsive fashion storefront portfolio demonstration for **NØRVA**, a contemporary essentials concept for India. The experience is designed around the line “Designed for Everyday. Defined by You.” It includes a connected catalogue, product detail pages, saved pieces, cart, coupon examples, a five-step checkout, local demo order history, account screens, editorial pages and sample policies.

> **Demonstration boundary:** this is not a live store. Products, prices, availability, reviews, coupon codes and delivery estimates are sample content. Cart, wishlist, newsletter entries, contact enquiries, account details, address examples and demo orders are stored in the current browser only. No email is sent; no store receives an order; no payment or shipment is processed.

## Technology

- Next.js App Router (React / TypeScript)
- CSS with the project’s existing Tailwind CSS integration (the storefront design system is authored in `src/app/globals.css`)
- PostgreSQL and Drizzle ORM remain available in the starter environment; this demo intentionally does not persist shopping or customer data to the database
- Browser `localStorage` for clearly labelled, replaceable demonstration state
- Inline SVG icon components; no additional UI dependency
- Unsplash CDN image references for editorial/sample photography, with a runtime image fallback

## Features

- Responsive editorial homepage, category stories, new arrivals and bestsellers
- Central 25-piece product catalogue with unique IDs, SKUs, paise prices, galleries, sizes, colours, stock, tags and illustrative ratings
- Search overlay with live suggestions, keyboard up/down/enter navigation and dedicated results page
- Catalogue category/department/collection, price, size, colour, availability, new-arrival and bestseller filters; sorting, active filters, result count and load more
- Product pages with gallery, zoom/lightbox, colour and size selection, size guide, quantity controls, stock checks, wishlist, add-to-bag and buy-now
- Variant-aware persistent cart, quantities, removal, wishlist transfer, Indian-number formatting and integer-paise calculations
- Working example coupons: `NORVA10` (10%) and `WELCOME15` (15%); codes are not real promotions
- Five-step checkout with validation, India-default country, illustrative delivery options and payment choices that never request sensitive credentials
- Simulated order creation, local confirmation and local order history
- Wishlist, recent-product tracking, demo account/profile, local address examples, local newsletter and contact-form acknowledgements
- About, FAQ, privacy, terms, shipping and returns pages with explicit sample-policy disclosures
- Product-specific metadata, canonical placeholders, Open Graph information and Product structured data (without illustrative review markup)

## Project structure

```text
src/
├── app/
│   ├── account/                 # Demo sign-in, registration, profile, orders, addresses
│   ├── about/ contact/ faq/     # Brand and support pages
│   ├── cart/ checkout/          # Cart and checkout
│   ├── order-confirmation/[id]/ # Browser-local order details
│   ├── products/[slug]/         # Product pages and structured metadata
│   ├── search/ shop/ wishlist/  # Discovery and saved pieces
│   ├── privacy/ terms/ shipping-returns/
│   ├── globals.css              # Design system and responsive layouts
│   ├── layout.tsx               # Store provider and shared header/footer
│   └── page.tsx                 # Homepage
├── components/
│   ├── pages/                   # Homepage, shop, product, commerce, editorial views
│   ├── icons.tsx                # Inline accessible icon set
│   ├── site-shell.tsx           # Sticky navigation, search, footer
│   └── ui.tsx                   # Product images/cards, quick view, dialogs, toast
└── lib/
    ├── format.ts                # INR formatting, shipping, coupon maths
    ├── products.ts              # Central product catalogue and search index
    └── store.tsx                # Browser-local cart, wishlist and order state

docs/
├── project-notes.md
├── production-requirements.md
└── qa-report.md
```

## Install and run

Node.js compatible with the repository’s Next.js version and npm are required. Install the existing project dependencies, configure the environment values required by the starter (including `DATABASE_URL` for its health route), then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For a production build:

```bash
npx next typegen
npm exec tsc -- --noEmit --pretty false
npm run build
npm run start
```

The managed preview environment also checks `/api/health`. The storefront pages do not require a product/order schema; the existing database connection is not used for browser-local demo commerce.

## Catalogue maintenance

### Add or edit a product

Edit `src/lib/products.ts` and add an entry to the `products` array. Keep `id`, `slug`, and `sku` unique. Product routes, metadata and product structured data are generated from this source. Include a short, accurate description, category, audience, sizes, colour swatches, stock number, tags, collection, fit and care information. Ratings and review counts are visibly treated as illustrative data in the UI.

### Prices

Prices are integer **paise**. For example, ₹899 is `89900` and ₹2,499 is `249900`. Optional `compareAt` is also paise. Use the shared `formatPrice` helper for display and do not store rupee decimal floats.

### Variants and availability

- `sizes` contains the selectable size values for the piece.
- `colours` contains a display name and hex swatch. The gallery currently changes image index when a colour is selected; connect true SKU-specific imagery/inventory when product variants are added to a backend.
- `stock` is illustrative. Set it to `0` to show an unavailable sample item.
- Cart lines are keyed by product ID + selected size + selected colour, so distinct demo variants remain separate.

### Imagery and brand identity

Product and editorial image URLs are maintained in `src/lib/products.ts` and page components. Use rights-cleared, optimised product images before a commercial launch. The remote Unsplash URLs are demonstration references, not bundled product photography. Update the `NØRVA` wordmark in `src/components/site-shell.tsx`, the palette/font tokens at the top of `src/app/globals.css`, metadata in `src/app/layout.tsx`, and copy in the page components to customise the concept.

## Shipping and coupons

- `SHIPPING_THRESHOLD`, standard/express charges, `shippingFor`, and `couponDiscount` are in `src/lib/format.ts`.
- The example checkout offers standard delivery and express delivery with visibly illustrative dates/prices.
- `NORVA10` and `WELCOME15` are client-side demonstration codes. They are not secure offers and must be replaced with server-validated promotion rules in production.
- Checkout copy makes clear that delivery fees, taxes and estimates are not live service commitments.

## Integrating real services

Keep the current client state as a prototype boundary. For production, move catalogue/inventory, prices, customer identity, coupons and order totals to a server-owned source of truth; use authenticated route handlers/server actions and Drizzle for persistent records. Integrate a legitimate payment gateway through its documented secure backend flow, validate signed webhooks, and never accept sensitive credentials into local storage or expose secrets in client code. Add real email, carrier, returns and admin integrations only after the corresponding services are configured. See `docs/production-requirements.md`.

## Deployment

Deploy the Next.js application to a supported Node.js hosting platform, configure production environment variables securely, provide a managed PostgreSQL database for future server-side commerce, and validate build/runtime health in the target environment. Replace the `.example` metadata base/canonical placeholders with the owned production domain. Verify image licensing, accessibility, mobile behaviour, payment and operational integrations, legal policies, transactional email and regional consumer requirements before accepting real orders.

## Known limitations

- All commerce/customer records are browser-local and can be cleared or edited by the visitor; local storage is not authentication or durable order storage.
- Checkout is simulated; no real order, payment, refund, delivery or tax calculation occurs.
- No admin/inventory management, server-side coupons, email sending, live support, carrier lookup or fulfilment exists.
- Account demo does not use passwords or provide secure authentication.
- Product images are remote editorial/sample URLs; product imagery and variant-specific asset verification are required before launch.
- Policy copy is sample content, not legal advice or an approved commercial policy.
- Ratings, counts and the review excerpt are illustrative demo content, not verified customer feedback.
