# Client Portal (MVP development)
Original landing page retained. Authentication and Paddle sandbox checkout/webhook are adapted from [Paddle Next.js starter kit](https://github.com/PaddleHQ/paddle-nextjs-starter-kit) under Apache-2.0; see licenses/Paddle-Apache-2.0.txt. Project CRUD, email-based client access, updates and private file sharing have been added. No live billing.

## Run and test
1. Node 20+; npm install (regenerates lockfile), npx tsc --noEmit, npm run build, npm run dev. Not yet build-tested.
2. Copy env.example to .env.local. Set the Supabase URL, publishable key, and site URL. Never commit keys.
3. Apply migrations in order in a separate Supabase development project; verify bucket grants/RLS. Configure email confirmation, Site URL, and allow /auth/callback. Set custom SMTP for public registration.
4. Verify owner and invited client in two separate browsers: unauthorized access blocked, client read-only, remove membership and retest, verify files require authorization and signed URLs expire, test malformed inputs and sign out. File list is limited to 100; remove files before project deletion. Owner manually shares the project URL; invitation emails not yet implemented.
5. Paddle billing remains sandbox-only and disabled by default. Create a sandbox recurring price, configure /api/webhook for customer.created/updated and subscription.created/updated, set sandbox keys, then enable BILLING_SANDBOX_ENABLED in a test deployment. Check event retries, signature verification and no cross-user access. Secure subscription-to-user mapping, cancellation handling, billing portal and plan entitlement enforcement are not implemented; do not accept real money.
6. Vercel preview deploy after successful build. Production only after full security and functional testing.
