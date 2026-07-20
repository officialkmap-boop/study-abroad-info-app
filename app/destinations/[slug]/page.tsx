import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountryShortlistButton } from "@/components/country-shortlist-button";
import { CountryEvidence } from "@/components/country-evidence";
import { CommunitySignalPanel } from "@/components/community-signal-panel";
import {
  buildUniversityDecisionCards,
  getCountryTrackInsight,
  getFamilySummary,
  getPriorityOption,
  getStudyTrack,
  normalizeLevel,
  normalizePriority,
  normalizeTrack,
} from "@/lib/decision-data";
import { MotionReveal } from "@/components/motion-reveal";
import {
  getLaunchCommunityPosts,
  getLaunchDestinationBySlug,
  getLaunchDestinationProfiles,
} from "@/lib/site-data";
import {
  getCheckedOfficialResearchRoutesForDestination,
  getCheckedScholarshipResearchRoutesForDestination,
  getOfficialSourceCardsForDestination,
  getPublishedExternalSourceSnapshotsForDestination,
} from "@/lib/external-source-snapshots.server";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{
    budget?: string;
    level?: string;
    priority?: string;
    subject?: string;
    track?: string;
  }>;
};

// This launch is intentionally limited to the paths returned below. Next.js
// otherwise renders unknown dynamic parameters on demand before notFound().
export const dynamicParams = false;

export async function generateStaticParams() {
  return getLaunchDestinationProfiles().map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getLaunchDestinationBySlug(slug);

  if (!destination) {
    return { title: "Destination not found" };
  }

  return {
    title: `Study in ${destination.name}`,
    description: destination.overview,
  };
}

export default async function DestinationDetailPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const destination = getLaunchDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const selectedTrack = normalizeTrack(resolvedSearchParams?.track);
  const selectedPriority = normalizePriority(resolvedSearchParams?.priority);
  const selectedLevel = normalizeLevel(resolvedSearchParams?.level);
  const activeSubject = getStudyTrack(selectedTrack).subjectExamples.includes(
    resolvedSearchParams?.subject ?? "",
  )
    ? resolvedSearchParams?.subject ?? ""
    : "";
  const trackInsight = getCountryTrackInsight(
    destination,
    selectedTrack,
    selectedPriority,
    selectedLevel,
    activeSubject,
  );
  const familySummary = getFamilySummary(destination, selectedTrack);
  const universityCards = buildUniversityDecisionCards(destination, selectedTrack).slice(
    0,
    9,
  );
  const selectedTrackLabel = getStudyTrack(selectedTrack).label;
  const selectedPriorityLabel = getPriorityOption(selectedPriority).label;
  const familyBudget = Number(resolvedSearchParams?.budget ?? "0");
  const scholarships = getCheckedScholarshipResearchRoutesForDestination(
    destination.slug,
  );
  const relatedPosts = getLaunchCommunityPosts().filter(
    (post) => post.destinationSlug === destination.slug,
  );
  const officialSnapshots = getPublishedExternalSourceSnapshotsForDestination(
    destination.slug,
  ).slice(0, 3);
  const officialResearchRoutes = getCheckedOfficialResearchRoutesForDestination(
    destination.slug,
  ).slice(0, 6);
  const sourceCards = getOfficialSourceCardsForDestination(destination.slug);
  const reviewBeforeShortlistLine = `Review the current programme, fee, scholarship, and official policy evidence before treating ${destination.name} as a ${selectedTrackLabel.toLowerCase()} option under the ${selectedPriorityLabel.toLowerCase()} lens.`;
  const avoidIfLine = `Avoid treating this as an easy answer if the family cannot complete ${trackInsight.watchOut.toLowerCase()}`;

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <Link href="/destinations" className="cta-secondary cta-sm" data-motion-item>
          Back to destinations
        </Link>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <article data-motion-item data-motion-accent className="signal-panel rounded-[2rem] p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="section-label">Country research page</span>
            <span className="chip">Current official checks required</span>
            <span className="chip">{selectedTrackLabel}</span>
            <span className="chip">{selectedLevel}</span>
            {activeSubject ? <span className="chip">{activeSubject}</span> : null}
          </div>
          <h1 className="display-copy mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
            {destination.name}
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            {destination.overview}
          </p>
          <p className="mt-4 rounded-[1.5rem] border border-[var(--line)] bg-[rgba(255,255,255,0.78)] px-5 py-4 text-base leading-7 text-[var(--foreground)]">
            {destination.banglaSummary}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={{
                pathname: `/destinations/${destination.slug}/universities`,
                query: { track: selectedTrack },
              }}
              className="cta-primary cta-sm"
            >
              Open university picks
            </Link>
            <CountryShortlistButton slug={destination.slug} compact />
            <Link
              href={{
                pathname: "/reality-check",
                query: { track: selectedTrack, priority: selectedPriority },
              }}
              className="cta-secondary cta-sm"
            >
              Check this route
            </Link>
            <Link href="/sources-and-method" className="cta-secondary cta-sm">
              Check sources
            </Link>
          </div>

          <div className="mt-6 rounded-[1.6rem] border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  Current lens
                </p>
                <h2 className="display-copy mt-2 text-2xl font-semibold">
                  {trackInsight.fitBand} for {selectedTrackLabel.toLowerCase()}
                </h2>
              </div>
              <span className="chip">{selectedPriorityLabel}</span>
            </div>
            <p className="mt-4 text-base leading-8 text-[var(--foreground)]">
              {trackInsight.summary}
            </p>
            <div className="mt-4 rounded-[1.3rem] border border-[var(--line)] bg-[rgba(255,255,255,0.78)] px-4 py-4 text-sm leading-7 text-[var(--foreground)]">
              University-specific programme claims are shown only after their
              official pages have passed review. Use the university explorer to
              save options, then confirm current programme details directly.
            </div>
            <div className="mt-4 rounded-[1.3rem] border border-[var(--line)] bg-[rgba(255,255,255,0.78)] px-4 py-4 text-sm leading-7 text-[var(--foreground)]">
              <p>{trackInsight.levelLens}</p>
              <p className="mt-2 text-[var(--muted)]">{trackInsight.subjectLens}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <section className="leaderboard-row rounded-[1.6rem] p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Review before shortlisting
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                {reviewBeforeShortlistLine}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {trackInsight.subjectLens}
              </p>
            </section>
            <section className="leaderboard-row rounded-[1.6rem] p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Avoid if
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                {avoidIfLine}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {trackInsight.familyLens}
              </p>
            </section>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <section className="leaderboard-row rounded-[1.6rem] p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Tuition
              </h2>
              <p className="mt-3 text-sm leading-7">{destination.tuitionBand}</p>
            </section>
            <section className="leaderboard-row rounded-[1.6rem] p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Living cost
              </h2>
              <p className="mt-3 text-sm leading-7">{destination.livingBand}</p>
            </section>
            <section className="leaderboard-row rounded-[1.6rem] p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                First-year cost plan
              </h2>
              <p className="mt-3 text-sm leading-7">
                Add a current programme fee, city living estimate, insurance, and
                setup costs in BDT before judging affordability.
              </p>
            </section>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Scholarships
              </h2>
              <p className="mt-3 text-sm leading-7">
                Use these successfully checked official pages as a discovery list.
                Research-only means the link works but its content still awaits human
                review. Confirm funding, eligibility, deadlines, and documents before
                they affect your budget or application plan.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {scholarships.map((scholarship) => (
                  <li key={scholarship.id}>
                    <a
                      href={scholarship.url}
                      target="_blank"
                      rel="noreferrer"
                      className="chip text-[var(--brand)]"
                    >
                      {scholarship.label} · {scholarship.reviewStatus === "human-reviewed"
                        ? "human reviewed"
                        : "research only"} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
              {!scholarships.length ? (
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  No successful, current official scholarship route is available for
                  this destination. Check the source method page for review status.
                </p>
              ) : null}
            </section>
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Family summary
              </h2>
              <p className="mt-3 text-sm leading-7">{familySummary.headline}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {familySummary.totalCostLabel}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {familySummary.nextStep}
              </p>
            </section>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Visa basics
              </h2>
              <p className="mt-3 text-sm leading-7">
                Verify the current visa route, financial proof, and document
                requirements on the approved official sources below before you apply.
              </p>
            </section>
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Work and compliance
              </h2>
              <p className="mt-3 text-sm leading-7">
                Student-work permission, conditions, and post-study options can
                change. Use the currently approved official source before treating
                income as part of your funding plan.
              </p>
            </section>
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Outcome and mobility
              </h2>
              <p className="mt-3 text-sm leading-7">
                Treat any post-study pathway as conditional, not guaranteed. Check
                the current official rules for your intended route.
              </p>
            </section>
          </div>

          <div className="mt-8 rounded-[1.6rem] border border-[rgba(155,61,45,0.18)] bg-[rgba(155,61,45,0.06)] p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--danger)]">
              Compliance risk
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
              Do not make a financial commitment until the current official visa,
              work, and enrolment requirements have been checked for your case.
            </p>
          </div>

          <section className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="section-label">Official facts</span>
                <h2 className="display-copy mt-4 text-3xl font-semibold">
                  Rules and pathways worth checking before you commit
                </h2>
              </div>
              <Link href="/sources-and-method" className="cta-secondary cta-sm">
                Open full method page
              </Link>
            </div>

            <div className="mt-5 grid gap-4">
              {officialSnapshots.length ? officialSnapshots.map((snapshot) => (
                <article
                  key={snapshot.id}
                  className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{snapshot.topic}</p>
                      <p className="text-sm text-[var(--muted)]">
                        {snapshot.scrapedTitle || snapshot.pageTitle}
                      </p>
                    </div>
                    <span className="chip">Official</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                    {snapshot.whyItMatters}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-[var(--foreground)]">
                    {snapshot.highlights.map((highlight) => (
                      <li key={highlight}>- {highlight}</li>
                    ))}
                  </ul>
                  {snapshot.scrapedSnippet ? (
                    <p className="mt-4 rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-3 text-sm leading-7 text-[var(--muted)]">
                      {snapshot.scrapedSnippet}
                    </p>
                  ) : null}
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={snapshot.url}
                      target="_blank"
                      rel="noreferrer"
                      className="cta-secondary cta-sm"
                    >
                      Open official page
                    </a>
                    <span className="chip">Checked {snapshot.lastScrapedAt}</span>
                  </div>
                </article>
              )) : officialResearchRoutes.length ? (
                <>
                  <p className="rounded-[1.6rem] border border-[rgba(183,101,40,0.2)] bg-[rgba(183,101,40,0.08)] p-5 text-sm leading-7 text-[var(--foreground)]">
                    These official links passed an availability check, but their
                    content is still awaiting human review. Use them for direct
                    research only; StudyJatra is not asserting a rule, amount,
                    deadline, or eligibility condition from them yet.
                  </p>
                  {officialResearchRoutes.map((route) => (
                    <article
                      key={route.id}
                      className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="font-semibold">{route.label}</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="chip">Official source</span>
                          <span className="chip">
                            {route.reviewStatus === "human-reviewed"
                              ? "Human reviewed"
                              : "Research only"}
                          </span>
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                        Open the primary source and verify the current details for
                        your own course, application, and circumstances.
                      </p>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={route.url}
                          target="_blank"
                          rel="noreferrer"
                          className="cta-secondary cta-sm"
                        >
                          Open official page
                        </a>
                        <span className="chip">Link checked {route.lastCheckedAt}</span>
                      </div>
                    </article>
                  ))}
                </>
              ) : (
                <p className="rounded-[1.6rem] border border-dashed border-[var(--line)] bg-white/70 p-5 text-sm leading-7 text-[var(--muted)]">
                  No successful, current official route is available for this
                  destination. Check the source method page before relying on a rule
                  or deadline.
                </p>
              )}
            </div>
          </section>

          <section className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="section-label">University picks</span>
                <h2 className="display-copy mt-4 text-3xl font-semibold">
                  Nine university cards to review for {selectedTrackLabel.toLowerCase()}
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="chip">Prestige, balanced, and value lens</span>
                <Link
                  href={{
                    pathname: `/destinations/${destination.slug}/universities`,
                    query: { track: selectedTrack },
                  }}
                  className="cta-secondary cta-sm"
                >
                  View all university picks
                </Link>
              </div>
            </div>

            <div className="mt-5 grid gap-4">
              {universityCards.map((university) => (
                <article
                  key={university.name}
                  className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{university.name}</p>
                      <p className="text-sm text-[var(--muted)]">
                        {university.city} - {university.band}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="chip">{university.internationalStudentSignal}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                    Programme review: {university.strongestSubjects.join(", ")}
                  </p>
                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <div className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-3 text-sm leading-7 text-[var(--foreground)]">
                      {university.costLens}
                    </div>
                    <div className="rounded-[1.2rem] border border-[var(--line)] bg-white px-4 py-3 text-sm leading-7 text-[var(--foreground)]">
                      {university.partTimeReality}
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                    {university.outcomeLens}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--danger)]">
                    {university.caution}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={{
                        pathname: `/universities/${destination.slug}-${university.name
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-+|-+$/g, "")}`,
                        query: { track: selectedTrack },
                      }}
                      className="cta-primary cta-sm"
                    >
                      Open university page
                    </Link>
                    <Link
                      href={{
                        pathname: `/destinations/${destination.slug}/universities`,
                        query: { track: selectedTrack },
                      }}
                      className="cta-secondary cta-sm"
                    >
                      View all {destination.name} picks
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </article>

        <aside className="space-y-6">
          <section data-motion-item className="reading-panel rounded-[2rem] p-6">
            <h2 className="display-copy text-2xl font-semibold">
              Community signals, not official facts
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              These reports can help you ask better questions. They do not verify
              visa rules, work rights, fees, scholarships, or outcomes.
            </p>
            <div className="mt-5 space-y-4">
              {destination.evidence.length ? destination.evidence.map((item) => (
                <div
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
                </div>
              )) : (
                <p className="rounded-[1.4rem] border border-dashed border-[var(--line)] bg-white/70 p-4 text-sm leading-7 text-[var(--muted)]">
                  No attributable community signal is published for this destination
                  yet. Open the official sources and use your own questions when
                  speaking with students or consultancies.
                </p>
              )}
            </div>
          </section>

          <section data-motion-item className="reading-panel rounded-[2rem] p-6">
            <h2 className="display-copy text-2xl font-semibold">Source cards</h2>
            <div className="mt-5 flex flex-col gap-3">
              {sourceCards.length ? sourceCards.slice(0, 6).map((source) => (
                <a
                  key={source.url}
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4"
                >
                  <p className="font-semibold">{source.label}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    {source.note}
                  </p>
                  <p className="mt-2 text-xs text-[var(--muted)]">
                    {source.type} - Official source; check current terms
                  </p>
                </a>
              )) : (
                <p className="text-sm leading-7 text-[var(--muted)]">
                  No current official source card is available until the review queue is cleared.
                </p>
              )}
            </div>
          </section>

          <section data-motion-item className="reading-panel rounded-[2rem] p-6">
            <h2 className="display-copy text-2xl font-semibold">
              Support tools
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Use these once this country already looks plausible. They should
              help you pressure-test the path, not replace current official checks.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={{
                  pathname: "/reality-check",
                  query: { track: selectedTrack, priority: selectedPriority },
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

          {relatedPosts.length ? (
            <section data-motion-item className="reading-panel rounded-[2rem] p-6">
              <h2 className="display-copy text-2xl font-semibold">
                Related student evidence
              </h2>
              <div className="mt-5 space-y-3">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/community/${post.slug}`}
                    className="block rounded-[1.4rem] border border-[var(--line)] bg-white p-4"
                  >
                    <p className="font-semibold">{post.title}</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {post.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </aside>
      </div>
      <CountryEvidence
        budget={Number.isFinite(familyBudget) ? familyBudget : 0}
        level={selectedLevel}
        slug={destination.slug}
      />
      <CommunitySignalPanel
        entityName={destination.name}
        entitySlug={destination.slug}
        entityType="country"
      />
    </section>
    </MotionReveal>
  );
}
