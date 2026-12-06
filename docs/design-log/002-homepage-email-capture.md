# Homepage Email Capture

## Goal

Capture the email entered on the homepage CTA forms before redirecting people into the richer `/apply` intake.

## Why

Right now the homepage forms look like a real submit, but they only redirect. If someone clicks through and drops before finishing `/apply`, we lose the lead entirely.

## Decisions

1. Reuse the existing `pilot_requests` table instead of creating a second lead table.
2. Add a tiny public route dedicated to homepage email capture.
3. Upsert by `email` so a later full `/apply` submission fills in the same row instead of creating duplicates.
4. Keep the homepage flow fast: save the email, then continue into `/apply` with the email prefilled.

## Data behavior

- Homepage-only captures store `email` plus blank/default values for the richer applicant fields.
- Full `/apply` submissions overwrite that same row by email with the complete intake data.

## Manual work after code

None. The current `pilot_requests` schema already supports blank/default values for non-email fields.
