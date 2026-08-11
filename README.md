# StudyJatra

Bangladesh-first study-abroad decision support. Public destination,
scholarship, and policy guidance is source-gated: failed, stale, and changed
checks do not support published claims.

## Local checks

Install dependencies, then run the same checks expected before a release:

```bash
npm ci
npm test
npm run lint
npm run build:next
npm run smoke:production-routes
```

To run locally:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Refresh official source snapshots

The source refresh writes a checked artifact to
`data/external-source-snapshots.scraped.json`:

```powershell
Set-Location "E:\codex projects\Study Abroad Info web app"
& 'C:\Program Files\nodejs\npm.cmd' run scrape:official-sources
```

Failed or changed checks require human review; they are not public facts.
After independently reading an initial or changed official page, record that
review in the refresh pull request with:

```bash
npm run approve:official-source -- --id <source-id> --confirm-official-review
```

The helper refuses failed checks and only records the checked page's current
hash. Run the refresh again before merging to confirm that hash still matches.

## Hostever PostgreSQL, Google sign-in, and admin setup

New launches use Hostever PostgreSQL and Better Auth. Configure these values in
`.env.local` or the production host:

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=
DATABASE_URL=
DATABASE_SSL=false
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
ADMIN_EMAILS=
```

Before enabling persistence, apply the Hostever migration:

1. `db/migrations/0001_hostever_foundation.sql`

Run `npm run db:migrate` with the production `DATABASE_URL`. The migration is
idempotent and creates Better Auth's `user`, `session`, `account`, and
`verification` tables alongside StudyJatra's transactional usage, report, and
shortlist tables. Google is the only configured identity provider; this is a
fresh launch and does not migrate old Supabase users or sessions.

The old Supabase path remains only as an explicit compatibility fallback while
an existing deployment is moved. New Hostever releases do not depend on it.
Keep the consultancy directory disabled until it has explicit approval and
operating ownership.

## Source refresh and deployment

The scheduled GitHub workflow refreshes snapshots, runs tests, lint, and a
production build, then opens a review pull request. It does not automatically
publish changed or failed source content. Review the Source Review dashboard
before merging a refresh.

For owner-controlled production setup and release checks, use
[docs/deployment.md](docs/deployment.md).
