import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MotionReveal } from "@/components/motion-reveal";
import { UniversityShortlistButton } from "@/components/university-shortlist-button";
import { UniversityProgrammeEvidence } from "@/components/university-programme-evidence";
import { getStudyTrack, normalizeTrack } from "@/lib/decision-data";
import {
  getPublishedExternalSourceSnapshotsForDestination,
  getPublishedScholarshipSourcesForDestination,
} from "@/lib/external-source-snapshots.server";
import type { UniversityCommunityInsight } from "@/lib/university-community-insights";
import {
  getLaunchUniversityProfiles,
  getUniversitiesBySlugs,
} from "@/lib/university-data";
import {
  getProgrammeEvidenceSnapshot,
  getUniversityProgrammeResearch,
} from "@/lib/university-programme-research";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ track?: string }>;
};

// Only the launch catalog's generated university paths are public.
export const dynamicParams = false;

function getPublishedUniversityCommunityInsight(): UniversityCommunityInsight | null {
  // Community material is intentionally withheld until it has an attributable
  // public source and has passed the same human review expected elsewhere.
  return null;
}

export async function generateStaticParams() {
  return getLaunchUniversityProfiles().map((university) => ({ slug: university.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const university = getUniversitiesBySlugs(
    [slug],
    normalizeTrack(resolvedSearchParams?.track),
  )[0];

  if (!university) {
    return { title: "University not found" };
  }

  return {
    title: university.name,
    description: `${university.name}: official programme, cost, scholarship, and policy research prompts for ${getStudyTrack(university.track).label.toLowerCase()}.`,
  };
}

export default async function UniversityDetailPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const track = normalizeTrack(resolvedSearchParams?.track);
  const selectedTrack = getStudyTrack(track);
  const university = getUniversitiesBySlugs([slug], track)[0];

  if (!university) {
    notFound();
  }

  const officialSnapshots = getPublishedExternalSourceSnapshotsForDestination(
    university.destinationSlug,
  ).slice(0, 2);
  const scholarshipRoutes = getPublishedScholarshipSourcesForDestination(
    university.destinationSlug,
  ).slice(0, 2);
  const communityInsight = getPublishedUniversityCommunityInsight();
  const programmeResearch = getUniversityProgrammeResearch(university.name, track);
  const evidenceSnapshot = getProgrammeEvidenceSnapshot(university.name, track);

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="flex flex-wrap gap-3" data-motion-item>
          <Link
            href={{
              pathname: `/destinations/${university.destinationSlug}/universities`,
              query: { track },
            }}
            className="cta-secondary cta-sm"
          >
            Back to university explorer
          </Link>
          <Link
            href={{
              pathname: `/destinations/${university.destinationSlug}`,
              query: { track },
            }}
            className="cta-secondary cta-sm"
          >
            Back to country page
          </Link>
          <UniversityShortlistButton
            slug={university.slug}
            compact
            evidenceSnapshot={evidenceSnapshot}
          />
          <Link
            href={{
              pathname: "/reality-check",
              query: { track },
            }}
            className="cta-secondary cta-sm"
          >
            Run Reality Check
          </Link>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="signal-panel rounded-[2.2rem] p-7 md:p-10" data-motion-item data-motion-accent>
            <div className="flex flex-wrap items-center gap-3">
              <span className="section-label">{university.destinationName}</span>
              <span className="chip">{university.band}</span>
              <span className="chip">{selectedTrack.shortLabel}</span>
              <span className="chip">{university.institutionType}</span>
            </div>
            <h1 className="display-copy mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
              {university.name}
            </h1>
            <p className="mt-3 text-base text-[var(--muted)]">
              {university.city}, {university.destinationName}
            </p>
            <p className="hero-subcopy mt-5">{university.verdict}</p>

            <div className="mt-8 grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
              <section className="rank-board rounded-[1.8rem] p-6">
                <p className="kicker-stat">Ranking verification</p>
                <p className="mt-4 text-base leading-8">
                  Rankings change and use different methods. Check the current
                  publisher&apos;s page and the university&apos;s programme information
                  rather than relying on a cached placement here.
                </p>
              </section>

              <section className="leaderboard-row rounded-[1.8rem] p-6">
                <p className="kicker-stat">Location and city reality</p>
                <p className="mt-4 text-xl font-semibold">{university.locationLine}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                  {university.cityHook}
                </p>
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  <div className="rounded-[1.2rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                      Weather
                    </p>
                    <p className="mt-2 text-sm leading-7">{university.weatherSummary}</p>
                  </div>
                  <div className="rounded-[1.2rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                      City is known for
                    </p>
                    <p className="mt-2 text-sm leading-7">{university.cityKnownFor}</p>
                  </div>
                  <div className="rounded-[1.2rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                      Part-time market
                    </p>
                    <p className="mt-2 text-sm leading-7">{university.cityWorkMarket}</p>
                  </div>
                  <div className="rounded-[1.2rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Income planning</p>
                    <p className="mt-2 text-sm leading-7">Verify current legal work rules and local pay conditions before including income in your plan.</p>
                  </div>
                </div>
              </section>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-4 xl:grid-cols-5">
              <section className="leaderboard-row rounded-[1.5rem] p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  First-year cost
                </h2>
                <p className="mt-3 text-sm leading-7">{university.totalCostLabel}</p>
              </section>
              <section className="leaderboard-row rounded-[1.5rem] p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Work signal
                </h2>
                <p className="mt-3 text-sm leading-7">Confirm current official work rules for this country before relying on income.</p>
              </section>
              <section className="leaderboard-row rounded-[1.5rem] p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Outcome signal
                </h2>
                <p className="mt-3 text-sm leading-7">Verify current post-study pathways on official government sources.</p>
              </section>
              <section className="leaderboard-row rounded-[1.5rem] p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Best for
                </h2>
                <p className="mt-3 text-sm leading-7">{university.bestFor}</p>
              </section>
              <section className="leaderboard-row rounded-[1.5rem] p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Avoid if
                </h2>
                <p className="mt-3 text-sm leading-7">{university.avoidIf}</p>
              </section>
            </div>

            <div className="mt-5 rounded-[1.6rem] border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                International environment
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                {university.internationalStudentSignal}
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <section className="leaderboard-row rounded-[1.6rem] p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Ranking and reputation lens
                </h2>
                <p className="mt-3 text-sm leading-7">Use the current publisher and university programme pages to assess reputation for your specific course.</p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  A ranking alone is not a verified indicator of course fit, affordability, or immigration outcome.
                </p>
              </section>

              <section className="leaderboard-row rounded-[1.6rem] p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Cost lens
                </h2>
                <p className="mt-3 text-sm leading-7">{university.totalCostLabel}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {university.livingCostLabel}
                </p>
              </section>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Programme review
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {university.strongestSubjects.map((subject) => (
                    <span key={subject} className="chip">
                      {subject}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  {university.note}
                </p>
              </section>

              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Scholarship and affordability
                </h2>
                <div className="mt-5 rounded-[1.2rem] border border-[var(--line)] bg-[var(--sand)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    Check before budgeting
                  </p>
                  <p className="mt-2 text-sm leading-7">
                    This page does not publish award amounts, eligibility, or deadlines
                    until they have a current approved source check. Confirm the current
                    award terms on the university or provider page before including any
                    scholarship in your budget.
                  </p>
                </div>
                <div className="mt-5 space-y-3">
                  {scholarshipRoutes.map((scholarship) => (
                    <article
                      key={scholarship.id}
                      className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4"
                      >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="font-semibold">{scholarship.title}</p>
                        <span className="chip">Official route to review</span>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                        Availability, funding, eligibility, deadlines, and documents
                        require confirmation on the official page.
                      </p>
                      <a
                        href={scholarship.url}
                        target="_blank"
                        rel="noreferrer"
                        className="cta-secondary cta-sm mt-4 inline-flex"
                      >
                        Open official scholarship route
                      </a>
                    </article>
                  ))}
                </div>
                {!scholarshipRoutes.length ? (
                  <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                    No current scholarship route has passed publication checks for this
                    destination. Use the source method page to see review status.
                  </p>
                ) : null}
                <div className="mt-5 flex flex-wrap gap-3">
                  {university.scholarshipSourceCards.map((source) => (
                    <a
                      key={source.url}
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="cta-secondary cta-sm"
                    >
                      Open {source.label}
                    </a>
                  ))}
                </div>
                <Link href="/scholarships" className="cta-secondary cta-sm mt-5 inline-flex">
                  Open scholarship finder
                </Link>
              </section>
            </div>

            <section className="mt-8 rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    Location and city reality
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                    {university.cityHook}
                  </p>
                </div>
                <span className="chip">{university.locationLine}</span>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <article className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    Weather
                  </p>
                  <p className="mt-2 text-sm leading-7">{university.weatherSummary}</p>
                </article>
                <article className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    City is known for
                  </p>
                  <p className="mt-2 text-sm leading-7">{university.cityKnownFor}</p>
                </article>
                <article className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    Part-time market
                  </p>
                  <p className="mt-2 text-sm leading-7">{university.cityWorkMarket}</p>
                </article>
                <article className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Income planning</p>
                  <p className="mt-2 text-sm leading-7">Check current local rules and conditions before counting on work income.</p>
                </article>
              </div>
            </section>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Work reality
                </h2>
                <p className="mt-3 text-sm leading-7">
                  Work permission is country-level and can change. Confirm the
                  current official rules below before treating earnings as part of
                  your funding plan.
                </p>
              </section>

              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Language reality
                </h2>
                <p className="mt-3 text-sm leading-7">{university.languageReality}</p>
              </section>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Income planning
                </h2>
                <p className="mt-3 text-sm leading-7">
                  Do not include expected part-time income in your affordability
                  calculation until you have checked current local conditions and
                  work rules.
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  Keep this in the support bucket, not the rescue-plan bucket.
                </p>
              </section>

              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Housing reality
                </h2>
                <p className="mt-3 text-sm leading-7">{university.housingReality}</p>
              </section>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  PR path
                </h2>
                <p className="mt-3 text-sm leading-7">
                  Immigration pathways are conditional and must be verified with
                  the current government source.
                </p>
              </section>

              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Citizenship path
                </h2>
                <p className="mt-3 text-sm leading-7">
                  Citizenship is not an outcome of study alone. Check the official
                  requirements for any later pathway.
                </p>
              </section>

              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Mobility after graduation
                </h2>
                <p className="mt-3 text-sm leading-7">
                  Post-study options depend on your qualification, employment, and
                  current immigration rules. Verify them before deciding.
                </p>
              </section>
            </div>

            <section className="mt-8 rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    Official country rules
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                    These are the country-level rules and pathways that still affect
                    this university decision even if the program itself looks strong.
                  </p>
                </div>
                <Link href="/sources-and-method" className="cta-secondary cta-sm">
                  Source method
                </Link>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {officialSnapshots.map((snapshot) => (
                  <article
                    key={snapshot.id}
                    className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-semibold">{snapshot.topic}</p>
                      <span className="chip">Official</span>
                    </div>
                    <p className="mt-3 text-sm leading-7">{snapshot.whyItMatters}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-7 text-[var(--foreground)]">
                      {snapshot.highlights.map((highlight) => (
                        <li key={highlight}>- {highlight}</li>
                      ))}
                    </ul>
                    <a
                      href={snapshot.url}
                      target="_blank"
                      rel="noreferrer"
                      className="cta-secondary cta-sm mt-5 inline-flex"
                    >
                      Open official page
                    </a>
                  </article>
                ))}
              </div>
            </section>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Application reality
                </h2>
                <p className="mt-3 text-sm leading-7">{university.applicationReality}</p>
              </section>

              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  After graduation
                </h2>
                <p className="mt-3 text-sm leading-7">{university.afterGradAngle}</p>
              </section>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Family lens
                </h2>
                <p className="mt-3 text-sm leading-7">{university.familyLens}</p>
              </section>

              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Outcome lens
                </h2>
                <p className="mt-3 text-sm leading-7">{university.outcomeLens}</p>
              </section>
            </div>

            <section className="mt-8 rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Keep or kill checklist
              </h2>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {university.decisionChecklist.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-4 text-sm leading-7"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <div className="mt-8 rounded-[1.6rem] border border-[rgba(155,61,45,0.18)] bg-[rgba(155,61,45,0.06)] p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--danger)]">
                Compliance risk
              </h2>
              <p className="mt-3 text-sm leading-7">{university.caution}</p>
            </div>
          </article>

          <aside className="space-y-6">
            <section className="reading-panel rounded-[2rem] p-6" data-motion-item>
                <h2 className="display-copy text-2xl font-semibold">
                Community signals, not official facts
                </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                No attributable community signal is published for this university
                yet. StudyJatra keeps this section empty rather than turning a
                search result or anecdote into student evidence.
              </p>
              {communityInsight ? (
                <div className="mt-5 rounded-[1.4rem] border border-[var(--line)] bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-semibold">{communityInsight.title}</p>
                    <span className="chip">Public discussion</span>
                  </div>
                  <p className="mt-3 text-sm leading-7">{communityInsight.summary}</p>
                  <div className="mt-4 space-y-3">
                    {communityInsight.highlights.map((item) => (
                      <div
                        key={item}
                        className="rounded-[1.1rem] border border-[var(--line)] bg-[var(--sand)] px-4 py-4 text-sm leading-7 text-[var(--foreground)]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 space-y-3">
                    {communityInsight.sourceCards.map((source) => (
                      <a
                        key={source.url}
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-[1.1rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4"
                      >
                        <p className="font-semibold">{source.label}</p>
                        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                          {source.note}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
              <div className="mt-5 space-y-3">
                {university.communityHighlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.2rem] border border-[var(--line)] bg-white px-4 py-4 text-sm leading-7 text-[var(--foreground)]"
                  >
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-5 space-y-3">
                {university.communitySourceCards.map((source) => (
                  <a
                    key={source.url}
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-[1.4rem] border border-[var(--line)] bg-white p-4"
                  >
                    <p className="font-semibold">{source.label}</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {source.note}
                    </p>
                  </a>
                ))}
              </div>
            </section>

            <section className="reading-panel rounded-[2rem] p-6" data-motion-item>
              <h2 className="display-copy text-2xl font-semibold">
                Shortlist action
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                Save this university if it still feels honest after the cost,
                work, and outcome sections. You can compare saved options later
                without rebuilding the list.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <UniversityShortlistButton
                  slug={university.slug}
                  evidenceSnapshot={evidenceSnapshot}
                />
                <Link
                  href={{
                    pathname: "/shortlist",
                    query: { track },
                  }}
                  className="cta-secondary cta-sm"
                >
                  Open shortlist page
                </Link>
              </div>
            </section>

            <section className="reading-panel rounded-[2rem] p-6" data-motion-item>
              <h2 className="display-copy text-2xl font-semibold">
                Support tools
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                Once this university still looks believable after the cost and
                work sections, use these tools to pressure-test the decision.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={{
                    pathname: "/reality-check",
                    query: { track },
                  }}
                  className="cta-secondary cta-sm"
                >
                  Run Reality Check
                </Link>
                <Link href="/community" className="cta-secondary cta-sm">
                  Read student evidence
                </Link>
              </div>
            </section>

            <section className="reading-panel rounded-[2rem] p-6" data-motion-item>
              <h2 className="display-copy text-2xl font-semibold">
                Student evidence
              </h2>
              {university.evidence.length === 0 ? (
                <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                  No attributable student evidence is published for this university yet.
                </p>
              ) : null}
              <div className="mt-5 space-y-4">
                {university.evidence.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="chip">{item.topic}</span>
                      <span className="text-xs font-semibold text-[var(--muted)]">
                        {item.postedAt}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7">{item.quote}</p>
                    <p className="mt-2 text-xs text-[var(--muted)]">
                      {item.sourceKind} - {item.publicUsername}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section className="reading-panel rounded-[2rem] p-6" data-motion-item>
              <h2 className="display-copy text-2xl font-semibold">
                Additional source cards
              </h2>
              {university.sourceCards.length === 0 ? (
                <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                  Use the current approved destination sources above and the university&apos;s
                  own programme page; no static source card is published here.
                </p>
              ) : null}
              <div className="mt-5 space-y-3">
                {university.sourceCards.map((source) => (
                  <a
                    key={source.url}
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-[1.4rem] border border-[var(--line)] bg-white p-4"
                  >
                    <p className="font-semibold">{source.label}</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {source.note}
                    </p>
                    <p className="mt-2 text-xs text-[var(--muted)]">
                      {source.type} - Official source; check current terms
                    </p>
                  </a>
                ))}
              </div>
            </section>
          </aside>
        </div>
        {programmeResearch ? (
          <UniversityProgrammeEvidence research={programmeResearch} />
        ) : null}
      </section>
    </MotionReveal>
  );
}
