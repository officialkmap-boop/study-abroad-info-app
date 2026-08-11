# Hostever deployment checklist

StudyJatra production is owned by one serialized GitHub Actions workflow and
the Hostever CloudLinux Node Selector application at
`studyjatra.bandb.academy`. cPanel Git auto-deploy, `.cpanel.yml`, cron
restarts, and secondary process managers must remain disabled.

## Runtime environment

Set these in Hostever's Node Selector environment (never commit them):

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical public URL: `https://studyjatra.bandb.academy`. |
| `BETTER_AUTH_URL` | Yes | Better Auth origin, matching the production URL. |
| `BETTER_AUTH_SECRET` | Yes | Server-only session signing secret. |
| `DATABASE_URL` | Yes | Hostever PostgreSQL connection string. |
| `DATABASE_SSL` | Hostever-dependent | Set `true` when the database requires TLS. |
| `GOOGLE_CLIENT_ID` | Yes | Google OAuth client ID. |
| `GOOGLE_CLIENT_SECRET` | Yes | Server-only Google OAuth secret. |
| `ADMIN_EMAILS` | Yes | Comma-separated admin allowlist. |
| `ENABLE_INTERNAL_OPS` | No | Keep `false` in production. |
| `NEXT_PUBLIC_ENABLE_CONSULTANCY_DIRECTORY` | No | Keep `false` until every public profile is verified. |

Register the exact Google OAuth origin and callback:
`https://studyjatra.bandb.academy/api/auth/callback/google`.

## GitHub Actions and Hostever wiring

Configure these repository-level Actions variables and secret before enabling a
push to `main`:

| Name | Type | Example / purpose |
| --- | --- | --- |
| `HOSTEVER_SSH_HOST` | Variable | Hostever SSH hostname. |
| `HOSTEVER_SSH_PORT` | Variable | SSH port; defaults to `22`. |
| `HOSTEVER_SSH_USER` | Variable | The cPanel account user. |
| `HOSTEVER_REMOTE_ROOT` | Variable | Exact app root, `/home/<account>/studyjatra`. |
| `HOSTEVER_MAX_PROCESSES` | Variable | Account process ceiling; defaults to `120`. |
| `HOSTEVER_KNOWN_HOSTS` | Secret | Pinned SSH host key lines. |
| `HOSTEVER_SSH_KEY` | Secret | The deploy-only private key. |

The workflow rejects an unset or malformed remote root before opening SSH, so
the account path cannot silently fall back to a placeholder or escape the app
directory.

## Database and source review

1. Run `npm run db:migrate` against the production `DATABASE_URL`, which applies `db/migrations/0001_hostever_foundation.sql` through the idempotent `schema_migrations` ledger.
2. Confirm Better Auth's `user`, `session`, `account`, and `verification` tables exist. This is a fresh launch; do not copy Supabase sessions or users.
3. Review the Source Review dashboard after each refresh. New, failed, or changed source checks must not be approved automatically. After independently verifying an initial or changed official page, run `npm run approve:official-source -- --id <source-id> --confirm-official-review` in that refresh pull request.

## Release checks

1. Build from the exact full commit SHA with `npm run build:release`. The artifact must contain `RELEASE.json`, the standalone Next server, static/public assets, LF migrations, and the migration/backup runtime.
2. The Hostever workflow runs tests against PostgreSQL, lint, typecheck, and the release build before SSH. It then checks the account process gate, uploads one immutable archive, takes a database backup, applies forward-only migrations, stops Node Selector once, activates the release atomically, and verifies one exact-app process.
3. Verify `https://studyjatra.bandb.academy/api/health?release=<full-sha>` returns JSON with `status: "ok"`, `database: "ok"`, and the same full SHA.
4. Verify the Reality Check on desktop and at 390x844, including keyboard focus after every step and the verdict action after completion.
5. With an allowlisted admin session, move a test report from pending to reviewing to resolved. Confirm moderation events exist, then remove the test report through an approved operational process.

The advisor deliberately uses a deterministic, source-linked response path. Do
not add an external generative-model key as a launch requirement; uncited model
prose is not part of the public evidence surface.

The application sends a one-year HSTS header and a same-origin CSP. Serve the
final site over HTTPS from the first production request.
