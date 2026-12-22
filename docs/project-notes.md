# NØRVA project notes

## Architecture

This project uses the existing Next.js App Router foundation. `src/app/layout.tsx` composes the application with the client `StoreProvider` and `SiteShell`, giving every route the same responsive navigation, search, cart/wishlist indicators and footer. Page routes are thin wrappers around shared views under `src/components/pages/`. Product pages use `/products/[slug]`, static parameters generated from the catalogue and product-specific metadata/JSON-LD. The `.example` metadata origin is an intentional replacement placeholder.

The UI is componentised around a central catalogue and a consistent set of shared pieces (`ProductCard`, `ProductImage`, `ProductQuickView`, `Dialog`, `Price`, and `ProductGrid`). `src/app/globals.css` contains the design tokens and responsive component styles. Icons are small inline SVGs rather than a second icon dependency.

## Product data model

`src/lib/products.ts` is the only product catalogue. Each product stores:

- stable `id`, route `slug`, display name, category, audience, description and collection
- integer `price` and optional integer `compareAt` in paise
- image gallery URLs, selectable size strings and colour name/hex swatches
- SKU, illustrative stock, searchable tags, illustrative rating/review count and new/bestseller flags
- fit and care copy

`productById` and `productBySlug` are the common lookup helpers. The search index matches product name, category, audience, description, tags and colour names. Product structured data is generated from this same record and deliberately excludes review aggregate markup because ratings are demo-only.

## Money, shipping and coupon calculations

All monetary values are integer paise; `formatPrice` is the INR presentation boundary. A cart subtotal is the sum of `product.price × quantity`. `couponDiscount` supports the demonstration-only `NORVA10` (10%) and `WELCOME15` (15%) examples, calculated with integer floor division. Standard delivery is complimentary at or above ₹2,499 and ₹99 below it; the illustrative express charge is ₹199. Checkout and the order snapshot use these shared functions to keep totals consistent. Tax is not calculated by this demo.

## Cart, wishlist and state

`src/lib/store.tsx` is a client context provider. It reads `norva-store-v1` from local storage after mount, then persists cart lines, wishlist IDs, demo orders, recently viewed product IDs and one active coupon. The hydration flag prevents an initial empty server render from overwriting a returning browser’s state.

Cart lines are uniquely identified by `productId + size + colour`; adding an identical selection merges quantity, while other variants remain separate. Quantity is clamped to a valid positive number and the sample stock. Wishlist IDs are unique. Quick view and detail page require a size selection before adding an item. A successful simulated order snapshots the product details and integer-paise totals, prepends an order record and clears cart/coupon state. `norva-checkout-draft-v1`, `norva-demo-profile-v1`, `norva-demo-addresses`, `norva-demo-newsletter` and `norva-demo-enquiries` are separate browser-only demo keys.

## Checkout workflow

The five-step flow collects customer contact, an India-default shipping address, an illustrative standard/express choice, a non-credential payment method selection and a final review. Required customer/address fields are validated in the client. PIN code is checked as six digits and mobile as ten digits. Card, CVV, UPI PIN, passwords and bank credentials are never requested. Placing an order creates a unique local demonstration order ID and route `/order-confirmation/[id]`; a confirmation exists only in that browser. The UI explicitly states that no order is transmitted or payment processed.

## Demo-only functionality

The newsletter validates an email and stores it locally; the contact form validates fields and stores a local enquiry; the account uses email/name only and stores a local profile without password or real authentication; addresses and order history are browser-local. Coupons, inventory, delivery dates, product ratings, review count and prices are sample content. None of these behaviours should be described as a secure or production service.

## Production requirements

Before the storefront can sell, implement server-side product/variant inventory, authoritative pricing, authenticated customer profiles, database-backed carts/orders/addresses, atomic inventory reservation, server-validated coupon eligibility, real delivery/tax calculations, payment gateway checkout and verified webhooks, transactional email, real shipping/returns operations, support contact handling, admin tooling, legal policy review, monitoring, analytics and privacy/security controls. The full checklist is in `docs/production-requirements.md`.
