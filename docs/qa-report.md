# QA report — NØRVA portfolio demonstration

## Scope and honesty note

The final Next.js route type generation, TypeScript check, production build and managed preview bootstrap completed successfully. The managed preview verified `/api/health`. A direct shell HTTP smoke test was attempted for the primary routes, but the platform returned HTTP 403 with a clear message that its traffic-access token header was missing. That credential is not exposed to this shell, so direct route responses could not be verified from this environment. No claim is made that an interactive browser, mouse/touch flow, screenshot, screen reader or real-device layout was manually tested.

## Final automated validation

- `npx next typegen` — passed.
- `npm exec tsc -- --noEmit --pretty false` — passed with no diagnostics.
- `npm run build` — passed; all App Router routes built, product pages statically generated and TypeScript completed during build.
- Managed `build_and_start` — passed; database/bootstrap stage completed and `/api/health` healthcheck succeeded.
- Catalogue audit — 25 sample records, 25 unique product IDs, 25 unique slugs. Required documentation files are present.
- Direct HTTP route smoke test — attempted for `/`, `/shop`, product details, cart, checkout, wishlist, editorial/policy, search and account routes. The sandbox access proxy returned `403` because its `e2b-traffic-access-token` header is unavailable to this shell; this is recorded as an environment access limitation, not an application route result.

## Implemented interaction checks (code review)

- Cart line identity includes product, size and colour; duplicate variants merge, quantity has a positive minimum, and sample stock bounds are applied.
- Wishlist IDs are de-duplicated; browser-local state hydrates after mount and persists under a versioned demo key.
- Product size selection is required before add-to-bag or buy-now; out-of-stock sample items are disabled.
- Shop filters are composed into the displayed product set and result count; sorting, active filters and load-more operate on filtered products.
- Checkout validates required contact/address fields, PIN and mobile before simulated order creation; demo payment methods request no banking credentials.
- Confirmation and order history use a locally stored snapshot; no real payment, shipment or order request is represented.
- Contact/newsletter/account/address interactions disclose local demo storage and avoid claiming real email/authentication.
- Privacy, terms, shipping/returns and FAQ routes state that sample copy needs review before commercial use.
- Product JSON-LD contains sample product/offer values but does not include illustrative review scores as verified review markup.

## Not verified manually

- Interactive browser flows, viewport screenshots, keyboard focus traversal beyond implementation review, and screen-reader output.
- External CDN/image availability in a visitor’s network environment.
- Real carrier, payment, email, authentication, inventory or database-backed commerce (intentionally not integrated).
