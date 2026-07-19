# FallbackGuide

Local-first survival intelligence for off-grid use.

## Current Site

This repo contains the public landing page and intake flow for FallbackGuide, the offline guidance product for survival, preparedness, and continuity. It is a Next.js marketing site with:

- a homepage focused on the offline survival product story
- a richer pilot application form at `/apply`
- a private review backoffice at `/backoffice`
- a server route ready for Supabase-backed applicant capture
- a local JSON fallback for development only

## Environment

Copy `.env.example` to `.env.local` and fill in the values you actually want to use.

Key variables:

- `FALLBACKGUIDE_SITE_URL`
- `NEXT_PUBLIC_FALLBACKGUIDE_IOS_URL`
- `NEXT_PUBLIC_FALLBACKGUIDE_ANDROID_URL`
- `NEXT_PUBLIC_FALLBACKGUIDE_WEB_URL`
- `FALLBACKGUIDE_SUPABASE_URL`
- `FALLBACKGUIDE_SUPABASE_SERVICE_ROLE_KEY`
- `FALLBACKGUIDE_SUPABASE_TABLE`
- `FALLBACKGUIDE_BACKOFFICE_ACCESS_TABLE`
- `FALLBACKGUIDE_BACKOFFICE_OTP_TABLE`
- `FALLBACKGUIDE_BACKOFFICE_SESSION_SECRET`
- `FALLBACKGUIDE_MAILERSEND_API_TOKEN`
- `FALLBACKGUIDE_MAILERSEND_FROM_EMAIL`
- `FALLBACKGUIDE_MAILERSEND_FROM_NAME`
- `FALLBACKGUIDE_MAILERSEND_REPLY_TO_EMAIL`
- `FALLBACKGUIDE_MAILERSEND_REPLY_TO_NAME`
- `FALLBACKGUIDE_VERCEL_TOKEN`
- `FALLBACKGUIDE_VERCEL_SCOPE`

## Supabase

The production applicant-intake route expects a Supabase table. A starter schema is in `docs/pilot-requests.sql`.

Without Supabase configured:

- local development stores applicants in `state/applicants.json`
- production submissions are rejected so Vercel does not silently write to ephemeral disk

### Setup checklist

1. Create a Supabase project for FallbackGuide.
2. Run `docs/pilot-requests.sql` in the Supabase SQL editor.
3. Copy the project URL into `FALLBACKGUIDE_SUPABASE_URL`.
4. Copy the service-role key into `FALLBACKGUIDE_SUPABASE_SERVICE_ROLE_KEY`.
5. Run the `backoffice_access_list` and `backoffice_login_otps` setup in `docs/pilot-requests.sql`.
6. Set `FALLBACKGUIDE_BACKOFFICE_SESSION_SECRET`.
7. Set the MailerSend env vars so the site can send applicant emails and backoffice OTP codes.
8. Add the same env vars in Vercel for production.

After that:

- public applicants use `/apply`
- internal review happens at `/backoffice/login`
- backoffice login requires an approved email from `backoffice_access_list`
- approved reviewers receive a one-time login code by email
- OTP codes expire in 10 minutes, resend is throttled, and repeated bad guesses are limited
- the backoffice stores status, notes, and TestFlight/install links
- intake sends an automated receipt email when MailerSend is configured
- the backoffice can send invite and update emails

## Video-ready hero sections

The homepage visual-story panels are now video-capable. Right now they fall back to the current poster images because no motion assets are checked in yet.

To turn them into live video sections, add your video assets under `public/generated/` and point the landing component entries at those files.

## Vercel

Use `scripts/vercel-safe.sh` instead of bare `vercel` commands. It follows the local safety pattern already used on this machine and keeps auth scoped to this project run.

Example:

```bash
export FALLBACKGUIDE_VERCEL_TOKEN="..."
export FALLBACKGUIDE_VERCEL_SCOPE="your-scope-slug"
./scripts/vercel-safe.sh whoami
./scripts/vercel-safe.sh link
./scripts/vercel-safe.sh deploy
```

## Commands

```bash
npm run dev
npm run build
```
