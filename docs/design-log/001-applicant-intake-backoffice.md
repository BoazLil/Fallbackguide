# Applicant Intake + Backoffice

## Goal

Turn the current lightweight email capture into a real applicant intake flow for ArkOne / TTYBOT and add a private backoffice so the team can review applicants, track invite status, and send the right iOS TestFlight or other install links.

## Why now

The current site only stores `name`, `email`, and `use_case`, which is not enough to qualify applicants or manage a TestFlight distribution process. Boaz wants every applicant to answer a short form about themselves and provide a social profile before receiving an invite.

## Decisions

1. Keep Supabase access server-side only via REST + service role key.
2. Expand the `pilot_requests` table instead of introducing a second table.
3. Add a public `/apply` page for the richer intake form.
4. Add a private `/backoffice` area protected by env-based password auth and an HTTP-only cookie.
5. Keep local JSON fallback for development, but reject production submissions if Supabase is not configured.

## Data captured

- full name
- email
- social profile URL
- preferred platforms
- location
- self-description / background
- primary use case
- device details
- preparedness level
- review status
- internal notes
- invite link and invite timestamp

## Manual work after code

1. Run the updated SQL in Supabase.
2. Set the new env vars in local `.env.local` and Vercel.
3. Use `/backoffice/login` to sign in and review applicants.
