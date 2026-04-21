import Link from "next/link";
import { CountryCompareShortlistStatus } from "@/components/country-compare-shortlist-status";
import { CountryShortlistButton } from "@/components/country-shortlist-button";
import { MotionReveal } from "@/components/motion-reveal";
import {
  getDestinationOutcomeSnapshot,
  getFamilySummary,
  getPriorityOption,
  getRankedDestinationMatches,
  normalizeLevel,
  getStudyTrack,
  normalizePriority,
  normalizeTrack,
} from "@/lib/decision-data";
import {
  communityPosts,
  destinationProfiles,
  getScholarshipsForDestination,
} from "@/lib/site-data";
import { getExternalSourceSnapshotsForDestination } from "@/lib/external-source-snapshots.server";

export const metadata = {
  title: "Compare countries",
  description:
    "Compare shortlisted countries side by side by scholarship practicality, housing and living pressure, work difficulty, and long-term realism.",
};

type CompareCountriesPageProps = {
  searchParams?: Promise<{
    budget?: string;
    level?: string;
    priority?: string;
    slugs?: string;
    subject?: string;
    track?: string;
  }>;
};

export default async function CompareCountriesPage({
  searchParams,
}: CompareCountriesPageProps) {
  const resolvedSearchParams = await searchParams;
  const track = normalizeTrack(resolvedSearchParams?.track);
  const priority = normalizePriority(resolvedSearchParams?.priority);
  const level = normalizeLevel(resolvedSearchParams?.level);
  const budget = Number(resolvedSearchParams?.budget ?? "0");
  const selectedTrack = getStudyTrack(track);
  const selectedPriority = getPriorityOption(priority);
  const activeSubject = selectedTrack.subjectExamples.includes(
    resolvedSearchParams?.subject ?? "",
  )
    ? resolvedSearchParams?.subject ?? ""
    : "";
  const slugs =
    resolvedSearchParams?.slugs
      ?.split(",")
      .map((item) => item.trim())
      .filter(Boolean) ?? [];

  const ranked = getRankedDestinationMatches(
    destinationProfiles,
    track,
    priority,
    Number.isNaN(budget) ? 0 : budget,
    level,
    activeSubject,
  );

  const comparedCountries = slugs
    .slice(0, 3)
    .map((slug) => ranked.find((item) => item.destination.slug === slug))
    .filter((item): item is (typeof ranked)[number] => Boolean(item))
    .map((item) => {
      const outcome = getDestinationOutcomeSnapshot(item.destination);
      const family = getFamilySummary(item.destination, track);
      const scholarships = getScholarshipsForDestination(item.destination.slug).slice(0, 3);
      const officialSnapshots = getExternalSourceSnapshotsForDestination(
        item.destination.slug,
      ).slice(0, 1);
      const relatedPosts = communityPosts
        .filter((post) => post.destinationSlug === item.destination.slug)
        .slice(0, 2);

      return {
        ...item,
        family,
        outcome,
        scholarships,
        officialSnapshots,
        relatedPosts,
      };
    });

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap" data-motion-item>
          <Link
            href={{
              pathname: "/shortlist",
              query: {
                ...(budget > 0 ? { budget } : {}),
                level,
                priority,
                ...(activeSubject ? { subject: activeSubject } : {}),
                track,
              },
            }}
            className="cta-secondary cta-sm w-full sm:w-auto"
          >
            Back to shortlist
          </Link>
          <Link
            href={{
              pathname: "/destinations",
              query: {
                ...(budget > 0 ? { budget } : {}),
                level,
                priority,
                ...(activeSubject ? { subject: activeSubject } : {}),
                track,
              },
            }}
            className="cta-secondary cta-sm w-full sm:w-auto"
          >
            Back to countries
          </Link>
        </div>

        <div className="mt-6 max-w-4xl" data-motion-item data-motion-accent>
          <span className="section-label">Country compare</span>
          <h1 className="display-copy mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
            Compare the countries before the university logos pull you too early.
          </h1>
          <p className="hero-subcopy mt-5">
            This view is for the first hard filter. Put the countries side by side
            and ask which one still feels honest once {selectedTrack.label.toLowerCase()},
            scholarship practicality, living pressure, work rules, and family explanation
            are all read together.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip">{selectedTrack.label}</span>
            <span className="chip">{level}</span>
            <span className="chip">{selectedPriority.label}</span>
            <span className="chip">{comparedCountries.length} country options selected</span>
            {activeSubject ? <span className="chip">{activeSubject}</span> : null}
            {budget > 0 ? <span className="chip">Budget cap BDT {budget.toLocaleString()}</span> : null}
          </div>
        </div>

        {comparedCountries.length ? (
          <>
            <section
              className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]"
              data-motion-item
            >
              <article className="signal-panel rounded-[1.6rem] p-4 sm:p-5 md:rounded-[2rem] md:p-6">
                <span className="section-label">How to read this</span>
                <h2 className="display-copy mt-5 text-2xl font-semibold">
                  Start with country truth, not university excitement.
                </h2>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  For {level.toLowerCase()} {selectedTrack.label.toLowerCase()}, a country only deserves deeper
                  university browsing if the scholarship path is believable, the living
                  and housing story is survivable, and the work or long-term outcome logic
                  still makes sense for a Bangladeshi family.
                </p>
                <CountryCompareShortlistStatus
                  mode="summary"
                  slug=""
                  slugs={comparedCountries.map((item) => item.destination.slug)}
                />
              </article>

              <article className="leaderboard-row rounded-[1.6rem] p-4 sm:p-5 md:rounded-[2rem] md:p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  Compare with discipline
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--foreground)]">
                  <li>- Let subject fit narrow the field first, then let cost and scholarship realism do the cutting.</li>
                  <li>- Use living-band and housing pressure as part of the country decision, not as a late afterthought.</li>
                  <li>- Read work rules as support, not rescue, unless the family can survive without them.</li>
                  <li>- If two countries still look similar, prefer the one whose risks are easier to explain at home.</li>
                </ul>
              </article>
            </section>

            <div className="mt-10 grid gap-4 md:gap-5 xl:grid-cols-3" data-motion-item>
              {comparedCountries.map(
                ({
                  destination,
                  family,
                  fitsBudget,
                  insight,
                  officialSnapshots,
                  outcome,
                  relatedPosts,
                  scholarships,
                  withinBudget,
                }) => (
                  <article
                    key={destination.slug}
                    className="leaderboard-row rounded-[1.45rem] p-4 sm:p-5 md:rounded-[2rem] md:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="display-copy text-2xl font-semibold">
                          {destination.name}
                        </h2>
                        <p className="text-sm text-[var(--muted)]">{destination.region}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="chip">{insight.fitBand}</span>
                        <span className="chip">
                          {withinBudget
                            ? "Comfortable budget fit"
                            : fitsBudget
                              ? "Possible with discipline"
                              : "Budget stretch"}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3 text-sm md:mt-5 md:space-y-4">
                      <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                          Best for
                        </p>
                        <p className="mt-2 leading-7">{insight.summary}</p>
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          Strongest lanes: {insight.topSubjects.join(", ")}
                        </p>
                      </div>

                      <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                          Scholarship practicality
                        </p>
                        <p className="mt-2 leading-7">{insight.scholarshipLens}</p>
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          {destination.scholarshipsNote}
                        </p>
                        {scholarships.length ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {scholarships.map((scholarship) => (
                              <span key={scholarship.slug} className="chip">
                                {scholarship.name}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                          Cost and housing pressure
                        </p>
                        <p className="mt-2 leading-7">
                          BDT {destination.annualCostBDT.annualLow.toLocaleString()} -{" "}
                          {destination.annualCostBDT.annualHigh.toLocaleString()} yearly
                        </p>
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          {destination.livingBand}
                        </p>
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          {family.totalCostLabel}
                        </p>
                      </div>

                      <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                          Work and long-term reality
                        </p>
                        <p className="mt-2 leading-7">{outcome.workRules}</p>
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          {outcome.payRange}
                        </p>
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          {outcome.prLens}
                        </p>
                      </div>

                      <div className="rounded-[1.4rem] border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] p-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                          Student reality
                        </p>
                        {relatedPosts.length ? (
                          <>
                            <p className="mt-2 leading-7">{relatedPosts[0].summary}</p>
                            <ul className="mt-3 space-y-2 leading-7 text-[var(--muted)]">
                              {relatedPosts.map((post) => (
                                <li key={post.id}>- {post.excerpt}</li>
                              ))}
                            </ul>
                          </>
                        ) : (
                          <p className="mt-2 leading-7 text-[var(--muted)]">
                            Student evidence is still thinner here, so read the destination page carefully before treating the country as settled.
                          </p>
                        )}
                      </div>

                      {officialSnapshots[0] ? (
                        <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                          <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                            Official fact to verify next
                          </p>
                          <p className="mt-2 leading-7">{officialSnapshots[0].whyItMatters}</p>
                          <p className="mt-2 leading-7 text-[var(--muted)]">
                            {officialSnapshots[0].highlights[0]}
                          </p>
                        </div>
                      ) : null}

                      <CountryCompareShortlistStatus slug={destination.slug} />

                      <div className="rounded-[1.4rem] border border-[rgba(155,61,45,0.18)] bg-[rgba(155,61,45,0.06)] p-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--danger)]">
                          Watch-out
                        </p>
                        <p className="mt-2 leading-7">{insight.watchOut}</p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <Link
                        href={{
                          pathname: `/destinations/${destination.slug}`,
                          query: {
                            ...(budget > 0 ? { budget } : {}),
                            level,
                            priority,
                            ...(activeSubject ? { subject: activeSubject } : {}),
                            track,
                          },
                        }}
                        className="cta-primary cta-sm w-full sm:w-auto"
                      >
                        Open country page
                      </Link>
                      <CountryShortlistButton slug={destination.slug} compact />
                      <Link
                        href={{
                          pathname: `/destinations/${destination.slug}/universities`,
                          query: {
                            level,
                            priority,
                            ...(activeSubject ? { subject: activeSubject } : {}),
                            track,
                          },
                        }}
                        className="cta-secondary cta-sm w-full sm:w-auto"
                      >
                        Open university picks
                      </Link>
                    </div>
                  </article>
                ),
              )}
            </div>
          </>
        ) : (
          <section className="mt-10 signal-panel rounded-[1.6rem] p-4 sm:p-5 md:rounded-[2rem] md:p-6" data-motion-item>
            <h2 className="display-copy text-2xl font-semibold">
              No countries selected yet
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Open the shortlist or country explorer, add two or three country options
              to compare, and come back here for the side-by-side view.
            </p>
            <Link
              href={{
                pathname: "/shortlist",
                query: {
                  ...(budget > 0 ? { budget } : {}),
                  level,
                  priority,
                  ...(activeSubject ? { subject: activeSubject } : {}),
                  track,
                },
              }}
              className="cta-primary mt-6 w-full sm:w-auto"
            >
              Open shortlist workspace
            </Link>
          </section>
        )}
      </section>
    </MotionReveal>
  );
}
