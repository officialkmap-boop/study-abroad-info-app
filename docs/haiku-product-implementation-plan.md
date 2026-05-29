# StudyJatra — Market-Informed Product Plan (Haiku 4.5 execution)

**Date:** 2026-05-29 · **Author lens:** market researcher + product developer for the Bangladeshi outbound-student market.
**Deliverable:** a build plan. No code is changed here. Every task below is scoped so **Claude Haiku 4.5** can execute it in isolation: explicit files, explicit acceptance check, no open-ended architecture decisions (those are already made in this doc).

---

## 1. The product concept (what StudyJatra actually is)

StudyJatra is a **Bangladesh-first study-abroad decision platform**. It is *not* a consultancy and *not* a generic university aggregator. Its core promise: **trustworthy, source-cited, BDT-framed, family-readable guidance** that helps a Bangladeshi student go from "I want to study abroad" → a realistic, affordable, fundable shortlist — without paying a sketchy agent.

Built surfaces today (verified):
- **StudyPathFinder** wizard (level → track → subject → budget → priority) → ranked country recommendations (`components/study-path-finder.tsx`, `lib/recommendation-view.ts`, `lib/decision-data.ts`).
- **Destinations / Universities** explorers with official-source citations and "last verified" dates (`lib/site-data.ts`, `lib/university-*.ts`, `data/external-source-snapshots.scraped.json`).
- **Compare** (countries / universities, max 3), **Shortlist** workspace (localStorage + optional Supabase sync).
- **Scholarships** explorer (`lib/university-scholarship-insights.ts`, 358 lines).
- **Cost planner** (`components/cost-planner.tsx`, 184 lines, BDT framing).
- **Community** reviews/posts, **AI Advisor** (Groq, "preview"), **Consultancies** directory (feature-flagged OFF), **Admin/ops**.
- **EN + Bengali** throughout (`lib/main-copy.ts`), strong SEO/metadata.

The decision-engine and data depth are the product's real moat and are in good shape. **The gaps are in the features that map most directly to what the Bangladeshi market is afraid of.**

---

## 2. Market research — the Bangladeshi outbound student in 2025–26

**Scale & money.** ~100,000+ Bangladeshi students studying abroad; ~**US$668M** spent on overseas education in FY25. Demand is rising, pushed by an 11.5% youth unemployment rate.

**Cost pressure is the dominant filter.** The **taka has lost ~30% in under three years**. Families think in **BDT total cost**, not headline tuition. Affordability, scholarships, and part-time-work earning potential are decisive — not prestige rankings. (Germany's tuition-free model + DAAD €750/mo stipend + 120-day work allowance is exactly the kind of "fundable path" that wins here.)

**Trust is broken — this is the #1 opportunity.**
- ~**2,000 consultancy firms**, mostly Dhaka, operate with only a basic trade license and **no government oversight**.
- Reported scams: **Tk 8 lakh** charged in stages, **no refunds** after stage 3 even on visa denial; "guaranteed visa" fraud.
- A 2024 study found **~65% of India/Bangladesh applications likely fraudulent** — which raises scrutiny and rejection rates for *honest* students too.

**Visa rejection is a top-three fear.**
- Bangladeshi student-visa denial rates **exceeded 50%** in several countries in 2024; **>30,000** EU applications rejected.
- Australia: visa fee 710→1,600 AUD, IELTS 5.5→6.0, new **Genuine Student Test**. Canada: study-permit cap + higher cost-of-living proof + mass-cancellation powers citing BD/India fraud.

**Destination mix is shifting** toward affordable/high-approval hubs: Germany, Malaysia, South Korea, Ireland, Netherlands — alongside the traditional US/UK/Canada/Australia.

### How the market need maps to the product
| Market fear / need | Product answer | State today |
|---|---|---|
| Consultancy fraud, no way to vet an agent | **Verified consultancy directory** + scam-warning education | **Stub** — moderation scaffolding only, flag OFF. **Biggest gap.** |
| >50% visa rejection, GTE/Genuine Student tests | **Visa-readiness guidance + document checklists** | **Missing entirely.** No GTE/visa-refusal content found. |
| BDT cost shock, taka slide | BDT cost planner + affordability-first ranking | Exists; strengthen with FX + total-cost framing |
| "Can I actually fund this?" | Scholarship explorer + work-earning data | Exists; surface funding earlier in the journey |
| "Is this fact even true?" | Official-source citations + last-verified dates | Strong; keep fresh |
| Reach non-English families | EN/BN | Strong |

**Strategic read:** the engine is built; the **trust-and-risk features that are the actual reason a Bangladeshi family would choose StudyJatra over an agent are the least finished.** That's where the plan concentrates.

---

## 3. Prioritization

- **P0 — Trust & launch integrity:** the features that *are the value proposition* for this market (consultancy trust, visa-readiness) + the production correctness items that would embarrass at launch.
- **P1 — Affordability depth:** make "can I fund this in BDT" airtight.
- **P2 — Finish the "preview" promises** (advisor persistence, report inbox) so the product doesn't admit it's half-built.
- **P3 — Resilience, tests, ops, docs.**

---

## 4. How to brief Haiku 4.5 (read before executing)

Haiku executes best with **narrow, literal tasks**. For each task below: give Haiku *only* that task's "Files" + "Do" + "Acceptance", tell it to run `npm run build` and `npx eslint .` after, and to **stop and report** if the acceptance check fails rather than improvising. Do **not** ask Haiku to make product/architecture decisions — those are fixed here. Data-entry, copy, and wiring tasks (the bulk below) are ideal for Haiku. Keep each task to one feature area; don't batch unrelated edits.

---

## 5. Implementation plan (atomic tasks)

### PHASE P0 — Trust features + launch integrity

**P0-1 · Build the real consultancy data layer.**
*Why:* fraud is the #1 market fear; the directory is the headline differentiator and is currently a stub.
*Files:* new `lib/consultancy-data.ts`; `lib/launch-ops.ts` (reuse `ConsultancyClaim` type); `components/consultant-browser.tsx`; `app/consultancies/page.tsx`, `app/consultancies/[slug]/page.tsx`.
*Do:* define a `ConsultancyProfile` type (name, city, trade-license #, verification status [`verified`/`unverified`/`flagged`], services, destinations served, claimed-by-owner flag, evidence notes, fee-transparency note, last-reviewed date). Seed 8–12 real-shaped entries with explicit `verification status` and a visible "Unverified — we have not confirmed this firm" banner for unverified ones. Wire `consultant-browser` to filter by status/city/destination.
*Acceptance:* `/consultancies` lists entries with a clear verified/unverified badge; build + lint clean.

**P0-2 · Consultancy safety/education content.**
*Files:* `app/consultancies/page.tsx` (intro block) + `lib/main-copy.ts` (EN/BN strings).
*Do:* add a short, source-cited "How to avoid study-abroad scams" panel (no-guarantee rule, stage-payment/refund red flags, trade-license check, "no agent can guarantee a visa"). EN + BN.
*Acceptance:* panel renders in both languages; copy reviewed against the scam patterns in §2.

**P0-3 · Decide & set the consultancy feature flag.**
*Files:* `.env.example`, `lib/feature-flags.ts`.
*Do:* once P0-1/P0-2 land, flip `NEXT_PUBLIC_ENABLE_CONSULTANCY_DIRECTORY` default reasoning in docs and ensure the directory renders when enabled. Do not enable in code blindly — document that it ships ON for launch.
*Acceptance:* with flag on, directory is reachable from nav; with flag off, it 404s/hides cleanly.

**P0-4 · Visa-readiness module (new feature).**
*Why:* >50% rejection rate is a top-three fear; product currently says nothing.
*Files:* new `lib/visa-readiness.ts`; new `app/visa-readiness/page.tsx`; nav entry in `components/site-header.tsx` + `components/mobile-nav-menu.tsx`; `lib/main-copy.ts`.
*Do:* per top destination (Germany, UK, Canada, Australia, US, + emerging: Malaysia, Ireland, Netherlands, South Korea), capture: visa type, headline requirements, **document checklist**, financial-proof amount (in local + approx BDT), known **Genuine Student / GTE** requirements, common refusal reasons, official source link + last-verified date. Reuse the source-citation pattern from `lib/site-data.ts`.
*Acceptance:* `/visa-readiness` shows per-country checklists with sources; EN/BN labels; build + lint clean.

**P0-5 · Add error boundaries.**
*Files:* new `app/error.tsx` (`"use client"`, styled, reset button) and `app/global-error.tsx`.
*Acceptance:* throwing in a route shows the styled boundary, not the raw Next screen.

**P0-6 · Persist advisor rate limit to Supabase.**
*Why:* in-memory `previewUsage` Map (`app/api/advisor/route.ts:27`) resets per serverless instance — the "3/day" limit is fake in production.
*Files:* `app/api/advisor/route.ts` (use `advisor_usage` table via `getSupabaseServerClient`); keep Map only as no-env fallback.
*Acceptance:* with Supabase env, limit survives a server restart; response shape unchanged.

**P0-7 · Repo hygiene.**
*Files:* `dev-server.log`, `dev-server.err.log` (tracked — `git rm`), `.gitignore` (pattern `.dev-server.*` is wrong → `dev-server*.log`), nested `study-abroad-info-app/` dir (delete).
*Acceptance:* `git ls-files | grep dev-server` returns nothing; nested repo gone.

### PHASE P1 — Affordability depth

**P1-1 · Surface funding earlier in the journey.**
*Files:* `lib/recommendation-view.ts`, `components/study-path-finder.tsx`.
*Do:* in the recommendation result, add a "fundable path" line per country: tuition-free flag, top scholarship (e.g. DAAD €750/mo), and part-time earning range. Pull from existing `lib/university-scholarship-insights.ts` / enrichment data; do not invent figures.
*Acceptance:* each recommended country shows a funding line sourced from existing data.

**P1-2 · BDT total-cost clarity in the cost planner.**
*Files:* `components/cost-planner.tsx`, `lib/locale.ts` (BDT formatter already exists).
*Do:* show **total first-year BDT** (tuition + living + visa/insurance) and a note that FX rates move (taka volatility). Add a manual FX-rate constant in one place with a "rate as of <date>" label.
*Acceptance:* planner outputs a single BDT total with a dated FX disclaimer.

### PHASE P2 — Finish "preview" promises

**P2-1 · Persist reports to the moderation inbox.**
*Files:* `app/api/report/route.ts` (insert into `reports` table when Supabase env present), admin moderation page wiring.
*Acceptance:* a submitted report creates a row and appears in admin; preview message only when no env.

**P2-2 · Advisor history or honest copy.**
*Files:* `app/advisor/page.tsx`, `components/advisor-panel.tsx`, `app/api/advisor/route.ts`.
*Do:* either persist requests to `advisor_requests` and show history, OR remove the "coming next / device sync" promises. Recommended: persist (table exists), since P0-6 already touches this route.
*Acceptance:* no unfulfilled "coming soon" promise remains in advisor copy.

**P2-3 · Sentry: wire or remove.**
*Files:* `.env.example`, (optional) `@sentry/nextjs` instrumentation.
*Do:* integrate Sentry (pairs with P0-5 boundaries) or drop `SENTRY_DSN` to avoid implying it works.
*Acceptance:* either errors report to Sentry, or no dangling Sentry env reference.

### PHASE P3 — Resilience, tests, ops, docs

**P3-1 · Fix mojibake at source.**
*Files:* `lib/university-enrichment.ts` (6 corrupted strings, e.g. `LinkÃ¶ping`→`Linköping`). Keep `lib/text-repair.ts` as a guard.
*Acceptance:* affected names render correctly; grep for `Ã` in that file returns 0.

**P3-2 · Test runner + core-engine coverage.**
*Files:* `package.json` (`"test": "node --test"`), new tests for `lib/recommendation-view.ts` scoring and `lib/decision-data.ts` track/priority logic.
*Acceptance:* `npm test` green; covers affordability-priority ranking and level/track gating.

**P3-3 · CI.**
*Files:* new `.github/workflows/ci.yml` running `npm ci && npm run build && npm run lint && npm test`.
*Acceptance:* workflow passes on a PR.

**P3-4 · Deployment + data-freshness docs.**
*Files:* new `docs/deployment.md` (env matrix: what breaks without Supabase/Groq/Google OAuth/SMTP), and a documented refresh cadence for `npm run scrape:official-sources` (visa/cost facts go stale fast).
*Acceptance:* a new dev can deploy and knows the env requirements and refresh schedule.

---

## 6. Verification (end-to-end)

- After every task: `npm run build` and `npx eslint .` stay clean.
- P0-1/P0-2: load `/consultancies` in EN and BN; verified vs unverified badges and the scam-warning panel render.
- P0-4: load `/visa-readiness`; each country shows a document checklist + financial-proof + refusal reasons + source date.
- P0-5: throw in a page; styled boundary + working reset.
- P0-6: exhaust advisor limit, restart dev server, confirm limit persists (Supabase env set).
- P1: a `affordability`-priority run shows funding lines; cost planner shows a dated BDT total.
- P2-1: submit a report → row in `reports` → visible in admin.
- P3-2: `npm test` green.

## 7. Success metrics to instrument later (not in this build)

Time-to-shortlist, % journeys reaching a funded recommendation, consultancy-profile views & "report this firm" clicks, visa-checklist completions, EN/BN split, advisor questions/day. These tell us whether the trust features are actually de-risking the decision for Bangladeshi families.

## 8. Explicitly out of scope (already good — don't refactor)

Build pipeline, admin auth gating (`app/admin/layout.tsx` is correct), i18n framework, SEO/metadata, the decision-engine data model.
