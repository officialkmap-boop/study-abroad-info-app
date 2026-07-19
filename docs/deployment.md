# Deployment checklist

StudyJatra is not deployed by this repository. Complete these owner-controlled steps after reviewing the code change.

## Runtime environment

Set these on the chosen host:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical public URL. |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes for account-backed features | Browser Supabase connection. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes for account-backed features | Browser Supabase key. |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes for report and advisor persistence | Server-only Supabase writes. Never expose it to the browser. |
| `ADMIN_EMAILS` | Yes | Comma-separated admin allowlist. |
| `ENABLE_INTERNAL_OPS` | No | Keep `false` in production. |
| `NEXT_PUBLIC_ENABLE_CONSULTANCY_DIRECTORY` | No | Keep `false` until every public profile is verified. |

`GOOGLE_CLIENT_*`, `SMTP_*`, and `SENTRY_DSN` are intentionally not runtime variables: this app does not read them.

## Supabase and source review

1. Apply the reviewed migrations in order: `supabase/migrations/20260419_launch_foundation.sql`, `supabase/migrations/20260719_fact_ledger.sql`, `supabase/migrations/2026072001_private_atomic_submission_persistence.sql`, then `supabase/migrations/2026072002_atomic_shortlist_sync.sql`.
2. Configure any desired OAuth/email provider in Supabase and register the production callback URL there.
3. Confirm that a real admin account is included in `ADMIN_EMAILS` before opening `/admin`.
4. Review the Source Review dashboard after each refresh. New, failed, or changed source checks must not be approved automatically. After independently verifying an initial or changed official page, run `npm run approve:official-source -- --id <source-id> --confirm-official-review` in that refresh pull request. The helper only records the current successful hash; it refuses failed or already-current checks. Re-run the refresh before merging so the page must still match the approved hash.

## Release checks

1. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS URL and run `npm run build` with production values available.
2. Deploy only after the source-review queue is understood. The scheduled GitHub workflow opens a review pull request; it does not publish new facts automatically.
3. Verify the deployed Reality Check, country comparison, verified-input Cost Planner, shortlist, and report form with a non-admin session.
4. With an allowlisted admin session, verify source review and move a test report from pending to reviewing to resolved. Confirm the matching rows exist in `report_moderation_events`, then remove the test report through an approved operational process.

The advisor deliberately uses a deterministic, source-linked response path. Do not add an external generative-model key as a launch requirement; uncited model prose is not part of the public evidence surface.

The application sends a one-year HSTS header and a same-origin CSP. Serve the final site over HTTPS from the first production request; do not terminate TLS only at an untrusted downstream proxy.
