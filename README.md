# TipReckoner

Nightly tip-pool calculator for independent full-service restaurants. Replaces
the 1am Excel tip-out spreadsheet with a signed, audit-ready PDF settlement
sheet.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind v4 · shadcn/ui · Supabase
(auth/db/storage).

## Getting started

1. Create a [Supabase](https://supabase.com/dashboard) project and copy its API
   credentials.
2. Copy the env template and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

   | Variable | Where to find it |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Project Settings → API → Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Project Settings → API → anon public key |

3. Install dependencies and run the dev server:

   ```bash
   npm install
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000). Unauthenticated visitors
are redirected to `/login`; the `/dashboard` route is guarded by middleware.

## Auth notes

- Email/password auth uses `@supabase/ssr`. Session refresh runs in
  `src/middleware.ts`.
- Email confirmation links resolve at `/auth/callback`. Set your Supabase
  project's Site URL / redirect URLs accordingly.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run lint` — ESLint
