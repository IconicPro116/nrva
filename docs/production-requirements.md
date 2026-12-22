# Production requirements before commercial launch

This NØRVA storefront is a portfolio demonstration. Complete and verify the items below before presenting it as a real store or accepting customer information or payment.

## Commerce backend and database

- [ ] Design reviewed PostgreSQL/Drizzle models for products, SKUs/variants, inventory, prices, promotions, customers, addresses, carts, orders, order lines, payment attempts, shipments, returns and audit events.
- [ ] Move catalogue and stock to a managed server-side source of truth; validate every requested variant and quantity on the server.
- [ ] Recalculate price, discounts, tax, shipping and totals server-side; never trust client-calculated amounts.
- [ ] Persist carts and orders; create order IDs with collision-resistant generation and appropriate idempotency.
- [ ] Reserve/decrement inventory safely under concurrent checkout and define cancellation, expiry and refund restoration behaviour.
- [ ] Implement admin access, product publishing, price/inventory management, fulfilment, refund and order audit workflows.
- [ ] Add database backups, retention, restore exercises, migration strategy, observability and access controls.

## Identity, privacy and security

- [ ] Replace the browser-only demo profile with a reviewed authentication provider or secure server-side identity flow; never store plaintext passwords.
- [ ] Define session, account recovery, verification, access control, abuse prevention and account deletion behaviour.
- [ ] Review data minimisation, encryption in transit/at rest, secure cookies, CSRF/CORS, rate limits, input validation, output encoding, logging and secret management.
- [ ] Publish a jurisdiction-appropriate privacy notice describing actual data, processors, retention, transfers, user rights and contact route.
- [ ] Obtain appropriate consent and implement preference/unsubscribe handling before marketing email or analytics.
- [ ] Keep all API keys and credentials server-side; rotate credentials and audit deployment secrets.

## Payment and order processing

- [ ] Select and onboard a legitimate payment provider for the Indian market; use its official hosted/secure integration and comply with its current requirements.
- [ ] Create payment sessions/intents only on the backend, validate amount/currency and verify signed provider webhooks.
- [ ] Handle pending, success, failure, timeout, duplicate callback, cancellation, refund and reconciliation states idempotently.
- [ ] Do not collect/store card numbers, CVVs, UPI PINs or bank passwords in the storefront or local storage.
- [ ] Build tested order confirmation and email notifications from verified server-side order/payment state.
- [ ] Add receipts/invoices and applicable tax treatment only after accounting and legal review.

## Shipping, returns and customer support

- [ ] Integrate a real carrier/fulfilment workflow and verify serviceability, PIN codes, rates, delivery promises, labels, tracking, cancellations and delivery failures.
- [ ] Set actual delivery fees and complimentary thresholds; do not show sample estimates as guarantees.
- [ ] Define, approve and publish the return/exchange/refund window, eligibility, steps, shipping costs, refund timing and escalation route.
- [ ] Configure a monitored support email/phone or service platform and route customer contact submissions securely.
- [ ] Add shipment status notifications, address-validation requirements and exceptions handling.

## Product and content readiness

- [ ] Replace sample product copy, SKUs, prices, stock, colour/size variants and external editorial references with accurate commercial catalogue data.
- [ ] Replace all remote demo imagery with owned/licensed, performance-optimised product photography and accurate alt text.
- [ ] Verify product-level variant imagery, size chart and care information against actual goods.
- [ ] Replace illustrative ratings/review counts/review excerpt with authentic, consented and verifiable feedback, or remove them.
- [ ] Validate pricing, tax, stock, offers and structured metadata before publishing; do not emit review schema for unverified reviews.
- [ ] Replace every `.example` domain, contact placeholder, sample claim and demo disclosure as appropriate for the real business.

## Legal, accessibility and operations

- [ ] Have qualified professionals review India-specific consumer, e-commerce, privacy, tax, payment, marketing and product obligations.
- [ ] Publish complete, approved terms, privacy notice, shipping, returns, cancellation, warranty and accessibility/contact information.
- [ ] Complete accessibility testing with keyboard, screen readers, contrast, focus management, reduced motion and mobile touch targets.
- [ ] Run responsive cross-browser, mobile network/performance, image fallback, error, empty-state and security testing.
- [ ] Add uptime/error monitoring, alerting, analytics with appropriate consent, incident response, support runbooks and release rollback.
- [ ] Configure production environment variables, secure PostgreSQL, CI checks, backups, staging and domain/DNS/TLS.
- [ ] Conduct end-to-end payment, inventory race, coupon abuse, duplicate submission, order history, email, shipping and refund tests before opening checkout.

## Explicit current limitations

There is no secure authentication, server-side catalogue/inventory, database-backed commerce, actual order processing, payment gateway, transaction verification, email service, shipping integration, inventory management or admin dashboard. The demo local-storage experience must not be used as a commercial commerce or customer-data system.
