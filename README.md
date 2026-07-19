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
npm run build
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

## Persistence and admin setup

Account-backed features require these values in `.env.local` or the production
host:

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_EMAILS=
```

Before enabling persistence, apply every reviewed migration in filename order:

1. `supabase/migrations/20260419_launch_foundation.sql`
2. `supabase/migrations/20260719_fact_ledger.sql`
3. `supabase/migrations/2026072001_private_atomic_submission_persistence.sql`
4. `supabase/migrations/2026072002_atomic_shortlist_sync.sql`

Without Supabase, the advisor remains a local source-linked preview and the
report form clearly returns “not configured”; reports are never silently
stored. The advisor intentionally remains deterministic and source-linked.
Keep the consultancy directory disabled until it has explicit approval and
operating ownership.

## Source refresh and deployment

The scheduled GitHub workflow refreshes snapshots, runs tests, lint, and a
production build, then opens a review pull request. It does not automatically
publish changed or failed source content. Review the Source Review dashboard
before merging a refresh.

For owner-controlled production setup and release checks, use
[docs/deployment.md](docs/deployment.md).
