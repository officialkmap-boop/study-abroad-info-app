import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MotionReveal } from "@/components/motion-reveal";
import { UniversityShortlistButton } from "@/components/university-shortlist-button";
import { getStudyTrack, normalizeTrack } from "@/lib/decision-data";
import { getExternalSourceSnapshotsForDestination } from "@/lib/external-source-snapshots.server";
import { getUniversityCommunityInsight } from "@/lib/university-community-insights";
import { getUniversityOfficialInsight } from "@/lib/university-official-insights";
import { getUniversityScholarshipInsight } from "@/lib/university-scholarship-insights";
import { getUniversityTrackOfficialInsight } from "@/lib/university-track-official-insights";
import { getScholarshipsForDestination } from "@/lib/site-data";
import { getUniversityBySlug, getUniversityProfiles } from "@/lib/university-data";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ track?: string }>;
};

export async function generateStaticParams() {
  return getUniversityProfiles().map((university) => ({ slug: university.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const university = getUniversityBySlug(
    slug,
    normalizeTrack(resolvedSearchParams?.track),
  );

  if (!university) {
    return { title: "University not found" };
  }

  return {
    title: university.name,
    description: `${university.name} for ${getStudyTrack(university.track).label.toLowerCase()} with cost, work, and family-fit context.`,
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
  const university = getUniversityBySlug(slug, track);

  if (!university) {
    notFound();
  }

  const officialSnapshots = getExternalSourceSnapshotsForDestination(
    university.destinationSlug,
  ).slice(0, 2);
  const scholarshipRoutes = getScholarshipsForDestination(
    university.destinationSlug,
  ).slice(0, 2);
  const scholarshipInsight = getUniversityScholarshipInsight(university.name);
  const communityInsight = getUniversityCommunityInsight(university.name);
  const officialUniversityInsight = getUniversityOfficialInsight(university.name);
  const officialTrackInsight = getUniversityTrackOfficialInsight(
    university.name,
    track,
  );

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
          <UniversityShortlistButton slug={university.slug} compact />
          <Link
            href={{
              pathname: "/advisor",
              query: { track },
            }}
            className="cta-secondary cta-sm"
          >
            Ask advisor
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
                <p className="kicker-stat">Ranking board</p>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="rank-value">{university.rankingSnapshotLabel}</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                      {university.rankingSourceLine}
                    </p>
                  </div>
                  {university.rankingFallbackLabel ? (
                    <span className="accent-pill">{university.rankingFallbackLabel}</span>
                  ) : null}
                </div>
                <p className="mt-4 text-base leading-8">
                  {university.rankingBenchmarkHeadline}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {university.rankingBadges.map((badge) => (
                    <span key={badge} className="chip">
                      {badge}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--foreground)]">
                  {university.rankingLens}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {university.rankingLabel}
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
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                      Legal hourly range
                    </p>
                    <p className="mt-2 text-sm leading-7">{university.hourlyPaySnapshot}</p>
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
                <p className="mt-3 text-sm leading-7">{university.legalWorkSnapshot}</p>
              </section>
              <section className="leaderboard-row rounded-[1.5rem] p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Outcome signal
                </h2>
                <p className="mt-3 text-sm leading-7">{university.prPathLabel}</p>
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
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="accent-pill">{university.rankingSnapshotLabel}</span>
                  {university.rankingFallbackLabel ? (
                    <span className="chip">{university.rankingFallbackLabel}</span>
                  ) : null}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {university.rankingBadges.map((badge) => (
                    <span key={badge} className="chip">
                      {badge}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-7">{university.rankingLens}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {university.rankingLabel}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {university.programStrength}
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
                  Strongest subjects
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
                <p className="mt-3 text-sm leading-7">{university.scholarshipLens}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {university.scholarshipCompetitiveness}
                </p>
                <div className="mt-5 rounded-[1.2rem] border border-[var(--line)] bg-[var(--sand)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    What scholarship really means here
                  </p>
                  <p className="mt-2 text-sm leading-7">{university.scholarshipRealityHeadline}</p>
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  {university.scholarshipPlaybook.map((step) => (
                    <div
                      key={step}
                      className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-4 text-sm leading-7 text-[var(--foreground)]"
                    >
                      {step}
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-3">
                  {scholarshipRoutes.map((scholarship) => (
                    <article
                      key={scholarship.slug}
                      className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="font-semibold">{scholarship.name}</p>
                        <span className="chip">{scholarship.coverage}</span>
                      </div>
                      <p className="mt-3 text-sm leading-7">{scholarship.summary}</p>
                      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                        Best when: {scholarship.fitSignal}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                        Prepare first: {scholarship.whatToPrepare}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--danger)]">
                        Watch-out: {scholarship.watchOut}
                      </p>
                      <a
                        href={scholarship.officialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="cta-secondary cta-sm mt-4 inline-flex"
                      >
                        Open official scholarship route
                      </a>
                    </article>
                  ))}
                </div>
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
                {scholarshipInsight ? (
                  <div className="mt-5 rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-semibold">{scholarshipInsight.title}</p>
                      <span className="chip">Official</span>
                    </div>
                    <p className="mt-3 text-sm leading-7">{scholarshipInsight.summary}</p>
                    <div className="mt-4 grid gap-3 md:grid-cols-3">
                      {scholarshipInsight.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="rounded-[1.1rem] border border-[var(--line)] bg-[var(--sand)] px-4 py-4 text-sm leading-7"
                        >
                          {highlight}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {scholarshipInsight.sourceCards.map((source) => (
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
                  </div>
                ) : null}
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
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    Legal hourly range
                  </p>
                  <p className="mt-2 text-sm leading-7">{university.hourlyPaySnapshot}</p>
                </article>
              </div>
            </section>

            {officialUniversityInsight ? (
              <section className="mt-8 rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                      Official university signal
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                      {officialUniversityInsight.summary}
                    </p>
                  </div>
                  <span className="chip">{officialUniversityInsight.title}</span>
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  {officialUniversityInsight.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-4 text-sm leading-7 text-[var(--foreground)]"
                    >
                      {highlight}
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  {officialUniversityInsight.sourceCards.map((source) => (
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
              </section>
            ) : null}

            {officialTrackInsight ? (
              <section className="mt-8 rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                      Official {selectedTrack.shortLabel} signal
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                      {officialTrackInsight.summary}
                    </p>
                  </div>
                  <span className="chip">{officialTrackInsight.title}</span>
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  {officialTrackInsight.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-4 text-sm leading-7 text-[var(--foreground)]"
                    >
                      {highlight}
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  {officialTrackInsight.sourceCards.map((source) => (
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
              </section>
            ) : null}

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Work reality
                </h2>
                <p className="mt-3 text-sm leading-7">{university.workLens}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {university.legalWorkSnapshot}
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
                  Part-time pay snapshot
                </h2>
                <p className="mt-3 text-sm leading-7">{university.hourlyPaySnapshot}</p>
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
                <p className="mt-3 text-sm leading-7">{university.prPathLabel}</p>
              </section>

              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Citizenship path
                </h2>
                <p className="mt-3 text-sm leading-7">{university.citizenshipPathLabel}</p>
              </section>

              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Mobility after graduation
                </h2>
                <p className="mt-3 text-sm leading-7">{university.mobilityLabel}</p>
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
                What students usually say
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {university.communityPulse}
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
                <UniversityShortlistButton slug={university.slug} />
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
                    pathname: "/advisor",
                    query: { track },
                  }}
                  className="cta-secondary cta-sm"
                >
                  Open advisor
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
                Source cards
              </h2>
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
                      {source.type} - Checked {source.lastVerifiedAt}
                    </p>
                  </a>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </section>
    </MotionReveal>
  );
}
