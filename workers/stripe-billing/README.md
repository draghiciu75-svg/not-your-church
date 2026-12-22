# Stripe billing endpoint (not deployed)

This folder is a secure-by-default starter for the future AI Companion Pro subscription checkout.

## Important
- Checkout is disabled by default (`ALLOW_CHECKOUT=false`).
- No Stripe secret or webhook secret belongs in this repository.
- GitHub Pages is static hosting and must never receive Stripe secret keys.
- Do not enable payments until customer authentication, paid-feature access control, cancellation/refund handling, tax/VAT, privacy terms and support are ready.

## Cloudflare setup
1. Create a Cloudflare Worker named `not-your-church-billing`.
2. Create a Cloudflare D1 database named `not-your-church-billing`; replace the placeholder database ID in `wrangler.toml`.
3. Apply `schema.sql` to the D1 database.
4. Configure secrets with Wrangler:
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `STRIPE_PRICE_ID` (the recurring Price ID created in Stripe)
5. Keep `ALLOW_CHECKOUT=false` while testing. Set it to `true` only after all launch gates are complete.
6. In Stripe, configure a webhook pointing to the Worker URL plus `/api/webhook`, subscribed to:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
7. Test in Stripe test mode before live mode.

## Endpoint
- `POST /api/create-checkout-session` with JSON `{"email":"reader@example.com"}`. Uses a server-side fixed Stripe Price ID; the browser cannot choose an amount.
- `POST /api/webhook` verifies Stripe's signed webhook using a five-minute timestamp tolerance and records subscription state in D1.

## Not yet implemented
This endpoint does not authenticate website users or grant access to paid AI features. Do not expose paid content based only on an email address or a success redirect. A separate account/authentication and entitlement layer must verify the active subscription before any Pro functionality is enabled.
