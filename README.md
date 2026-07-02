# ArkOne

Local-first survival intelligence for off-grid use.

## Current Site

This repo currently contains the first public landing page for ArkOne, the offline guidance concept for survival, preparedness, and continuity. It is a Next.js marketing site with:

- a homepage focused on the offline survival product story
- a pilot-access request form
- a server route ready for Supabase-backed lead capture
- a local JSON fallback for development only

## Environment

Copy `.env.example` to `.env.local` and fill in the values you actually want to use.

Key variables:

- `ARKONE_SITE_URL`
- `NEXT_PUBLIC_ARKONE_IOS_URL`
- `NEXT_PUBLIC_ARKONE_ANDROID_URL`
- `NEXT_PUBLIC_ARKONE_WEB_URL`
- `ARKONE_SUPABASE_URL`
- `ARKONE_SUPABASE_SERVICE_ROLE_KEY`
- `ARKONE_SUPABASE_TABLE`
- `ARKONE_VERCEL_TOKEN`
- `ARKONE_VERCEL_SCOPE`

## Supabase

The production lead-capture route expects a Supabase table. A starter schema is in `docs/pilot-requests.sql`.

Without Supabase configured:

- local development stores requests in `state/access-requests.json`
- production submissions are rejected so Vercel does not silently write to ephemeral disk

## Vercel

Use `scripts/vercel-safe.sh` instead of bare `vercel` commands. It follows the local safety pattern already used on this machine and keeps auth scoped to this project run.

Example:

```bash
export ARKONE_VERCEL_TOKEN="..."
export ARKONE_VERCEL_SCOPE="your-scope-slug"
./scripts/vercel-safe.sh whoami
./scripts/vercel-safe.sh link
./scripts/vercel-safe.sh deploy
```

## Commands

```bash
npm run dev
npm run build
```
