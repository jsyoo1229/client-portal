# Client Portal (MVP development)

This branch preserves the original landing page. Supabase cookie auth and form components are adapted from the Apache-2.0 [Paddle Next.js starter kit](https://github.com/PaddleHQ/paddle-nextjs-starter-kit); see licenses/Paddle-Apache-2.0.txt. Existing shadcn/ui and Shadcnblocks components are retained. Project CRUD and owner-only row-level security are added. Billing is deliberately disabled; no live payment is accepted.

## Setup and validation

1. Use Node 20+; run npm install to regenerate the lockfile, then npm run build and npx tsc --noEmit. This commit has not been build-tested.
2. Copy env.example to .env.local and populate the Supabase URL, publishable key and site URL. Never commit secrets.
3. Apply the SQL migration to a development Supabase project. Configure the Site URL and allow /auth/callback; enable email confirmation and set up custom SMTP before public release.
4. Test two different users: create/update/delete own projects, deny access to the other user's UUID, sign out and revisit the protected route. Then test fresh and expired email links.
5. Paid plans, billing template integration, client membership, file uploads, updates and deployment remain incomplete. Do not publish to production until these are verified.
