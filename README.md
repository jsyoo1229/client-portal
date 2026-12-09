# Client Portal (MVP development)

This branch preserves the existing landing page. Supabase cookie auth, form components, Paddle checkout and signed webhook processing are adapted from the Apache-2.0 [Paddle Next.js starter kit](https://github.com/PaddleHQ/paddle-nextjs-starter-kit); see licenses/Paddle-Apache-2.0.txt. Existing shadcn/ui and Shadcnblocks components are retained. Owner-only project CRUD is added. Billing is deliberately sandbox-only and disabled by default; no live payment is accepted.

## Setup and validation
1. Use Node 20+; run npm install to regenerate the lockfile, then npm run build and npx tsc --noEmit. This commit has not been build-tested.
2. Copy env.example to .env.local and populate the Supabase URL, publishable key and site URL. Never commit secrets.
3. Apply the SQL migrations to a development Supabase project. Configure Site URL and allow /auth/callback; enable email confirmation and set up custom SMTP before public registration.
4. Test two different users: create/update/delete own projects, deny access to the other user's UUID, sign out and revisit the protected route. Then test fresh and expired email links.
5. For billing, create a Paddle sandbox account and sandbox recurring price, configure the webhook /api/webhook (customer.created/updated, subscription.created/updated), set sandbox credentials and only then enable BILLING_SANDBOX_ENABLED in a test deployment. Verify a test transaction, webhook retry and cross-user isolation. The imported starter records subscription events; secure user-ID entitlement mapping and handling canceled subscriptions are NOT implemented. No live activation or pricing is authorized.
6. Client membership, private file uploads, updates, production entitlement enforcement and deployment are incomplete. Do not publish to production until verified.
