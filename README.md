# TopicScope

Next.js 16 · React 19 · TypeScript · Tailwind 4 · Supabase · Gemini. Built for Hostinger Node.js hosting.

## Setup
1. Create a Supabase project; run `supabase/schema.sql` in the SQL editor (`supabase/grants.sql` alone repairs "permission denied" errors).
2. Copy `.env.example` to `.env.local` and fill in values.
3. `npm install && npm run dev`

## Hostinger (GitHub integration)
- Framework: Next.js · Node.js 22 · package manager npm
- Build command: `npm run build` (runs `next build --webpack`, avoids Turbopack/SWC GLIBC issue)
- Start command: `npm run start`
- Output: `.next`
- Set every variable from `.env.example` in the Hostinger dashboard. Never commit `.env*`.
- Supabase Auth → URL configuration: add your domain and `/auth/callback` as redirect URLs.

## Payments
Plan buttons open your Stripe payment links. Returning from checkout does NOT activate a plan.
After confirming payment in Stripe, activate it:
`POST /api/admin/activate` with header `x-admin-secret: $ADMIN_ACTIVATION_SECRET` and body `{"email":"...","plan":"essentials"}`.
