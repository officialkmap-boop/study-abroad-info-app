# StudyJatra — Production-Readiness Audit & Implementation Plan

**Date:** 2026-05-29 · **Stack:** Next.js 16.2.4 (Turbopack) · React 19 · Tailwind v4 · Supabase (optional)
**Execution model:** Claude Haiku 4.5 (tasks below are scoped small and explicit so a cheaper model can execute each in isolation).

---

## Context

The app is a Bangladesh-first study-abroad decision platform: ~173 routes, a rich hardcoded decision/recommendation engine (`lib/`), EN/BN i18n, optional Supabase for auth/shortlists/advisor, a Groq-backed AI advisor, and an internal admin/ops surface.

**What is already healthy (verified, not assumed):**
- `npm run build` **succeeds** — 173 pages compile. (The errors in `dev-server.err.log` are stale; ignore them.)
- ESLint passes clean; no `any` types, no stray `console.log`.
- Admin routes **are** properly gated in `app/admin/layout.tsx` (auth + `isAdminEmail`, or `ENABLE_INTERNAL_OPS` flag when Supabase env is absent). The admin API `app/api/admin/ops/route.ts` is independently gated too.
- SEO/metadata, `robots.ts`, `sitemap.ts`, `manifest.ts`, favicon, `not-found.tsx`, and per-route `loading.tsx` exist.
- i18n (EN/BN) is real and comprehensive via `lib/main-copy.ts`.

So the blocker is **not** "it doesn't build." The gaps are correctness, data quality, resilience, polish, and finishing "preview" features.

---

## A→Z list of real issues (severity-ordered)

### P0 — Correctness bugs that break in production

1. **Advisor rate limit is in-memory, not persisted.**
   `app/api/advisor/route.ts:27` uses `const previewUsage = new Map(...)`. On serverless (Vercel) this resets per instance/cold-start, so the "3/day" limit is trivially bypassable and inconsistent. A `advisor_usage` table **already exists** in `supabase/migrations/`. → Wire the limit to Supabase, fall back to in-memory only when Supabase env is absent.

2. **No error boundaries.** No `app/error.tsx` or `app/global-error.tsx`. Any runtime throw shows the raw Next.js error screen. → Add both, styled to match the site.

### P1 — Data quality / trust (this is a "facts" product)

3. **Mojibake in source data.** `lib/university-enrichment.ts` has 6 corrupted strings (e.g. `LinkÃ¶ping`, `UniversitÃ¤t`). `lib/text-repair.ts` is a runtime band-aid. → Fix the source strings to correct UTF-8; keep `text-repair.ts` only as a safety net.

4. **Stale dev-server logs are tracked in git.** `dev-server.log` / `dev-server.err.log` are committed and contain misleading old build errors. `.gitignore` has `.dev-server.*` (wrong — leading dot won't match). → `git rm` both files and fix the ignore pattern to `dev-server.*.log` / `dev-server.log`.

5. **Empty nested git repo `study-abroad-info-app/`.** Already gitignored but physically present with its own `.git`. Cruft that confuses tooling. → Delete the directory.

### P2 — Unfinished "preview" features (decide: finish or hide)

6. **Advisor account history / device sync** — disclosed as "coming next" (`app/advisor/page.tsx:23`, `route.ts:399`). Either implement persistence against `advisor_requests` table or remove the promise copy.

7. **Report moderation inbox not persisted** — `app/api/report/route.ts:52` returns `status: "preview"` and never writes to the `reports` table (which exists in migrations). → Persist reports to Supabase; surface them in `app/admin/community` or a dedicated queue.

8. **Sentry referenced but not wired.** `SENTRY_DSN` is in `.env.example` but there is zero Sentry SDK code. → Either integrate `@sentry/nextjs` or drop the env var to avoid implying it works.

### P3 — Resilience, testing, ops

9. **Test coverage is one file, no runner script.** `tests/decision-data.test.ts` uses `node:test`; there is no `npm test` and no CI. The recommendation/scoring engine (`lib/decision-data.ts`, `lib/recommendation-view.ts`) is the core IP and is untested. → Add `"test": "node --test tests/"` and expand coverage of scoring/fit logic + add a GitHub Actions workflow running build + lint + test.

10. **Data freshness has no cadence.** `data/external-source-snapshots.scraped.json` was scraped 2026-04-18; visa/cost facts go stale. → Document a refresh schedule and consider a scheduled `npm run scrape:official-sources`.

11. **Deployment readiness checklist missing.** Features silently degrade without env vars. → Add a short `docs/deployment.md` listing required env (Supabase, Groq, Google OAuth, SMTP) and what breaks if each is absent.

---

## Implementation plan (ordered, each step = one Haiku task)

> Each task is self-contained. Run build + lint after each. Order matters: P0 → P1 → P2 → P3.

**Step 1 — Add error boundaries.**
Create `app/error.tsx` (client component, `"use client"`, `reset` button, site-styled) and `app/global-error.tsx`. Verify by throwing in a page locally.

**Step 2 — Persist advisor rate limit to Supabase.**
In `app/api/advisor/route.ts`, replace the in-memory `previewUsage` Map with reads/writes to the `advisor_usage` table via `getSupabaseServerClient()` keyed by user/device + day. Keep the in-memory Map ONLY as fallback when `hasSupabaseServerEnv()` is false. Don't change the public response shape.

**Step 3 — Persist reports.**
In `app/api/report/route.ts`, insert into the `reports` table when Supabase env is present; return real status. Keep preview message only as the no-env fallback. Wire the admin moderation page to read from it.

**Step 4 — Fix mojibake at source.**
Edit the 6 corrupted strings in `lib/university-enrichment.ts` to correct UTF-8 (LinkÃ¶ping→Linköping, etc.). Re-run the data through the app to confirm names render correctly; leave `text-repair.ts` as a guard.

**Step 5 — Repo hygiene.**
`git rm --cached dev-server.log dev-server.err.log`, delete the files, fix `.gitignore` pattern, and delete the `study-abroad-info-app/` nested-repo directory.

**Step 6 — Sentry decision.**
Either add `@sentry/nextjs` (instrumentation + DSN wiring) or remove `SENTRY_DSN` from `.env.example`. Recommended: integrate, since error boundaries (Step 1) pair naturally with it.

**Step 7 — Tests + CI.**
Add `"test": "node --test"` script. Add tests for `recommendation-view.ts` scoring and `decision-data.ts` track/priority logic. Add `.github/workflows/ci.yml` running `npm ci && npm run build && npm run lint && npm test`.

**Step 8 — Docs.**
Add `docs/deployment.md` (env matrix + degradation notes) and a data-refresh cadence note for the scraper.

---

## Verification

- After each step: `npm run build` and `npx eslint .` must stay clean.
- Step 1: throw in a route, confirm styled error page + working reset.
- Step 2: with Supabase env set, exhaust the daily limit, restart the dev server, confirm the limit persists.
- Step 3: submit a report with Supabase env, confirm a row in `reports` and that it shows in admin.
- Step 4: load a destination/university page with previously-corrupted names; confirm correct glyphs.
- Step 7: `npm test` green locally and in CI.

---

## Out of scope (explicitly not "mistakes")

The build, lint, admin auth gating, i18n, SEO/metadata, and the decision-engine data model are already in good shape — do not refactor them.
