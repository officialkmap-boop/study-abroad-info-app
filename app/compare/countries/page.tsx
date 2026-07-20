import Link from "next/link";
import { CountryCompareShortlistStatus } from "@/components/country-compare-shortlist-status";
import { CountryShortlistButton } from "@/components/country-shortlist-button";
import { MotionReveal } from "@/components/motion-reveal";
import {
  getFamilySummary,
  getDestinationResearchRoutes,
  getPriorityOption,
  normalizeLevel,
  getStudyTrack,
  normalizePriority,
  normalizeTrack,
} from "@/lib/decision-data";
import { getRequestLocale } from "@/lib/locale.server";
import { getMainCopy } from "@/lib/main-copy";
import {
  getLaunchCommunityPosts,
  getLaunchDestinationProfiles,
} from "@/lib/site-data";
import {
  getCheckedOfficialResearchRoutesForDestination,
  getCheckedScholarshipResearchRoutesForDestination,
} from "@/lib/external-source-snapshots.server";
import {
  formatBdtCompact,
  getBudgetAssessment,
  getCountryResearch,
  getTuitionFact,
} from "@/lib/country-research";

export const metadata = {
  title: "Compare countries",
  description:
    "Compare student-selected countries with current official source routes, a verified-input cost plan, scholarship research, and next checks.",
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
  const locale = await getRequestLocale();
  const copy = getMainCopy(locale);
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

  const researchRoutes = getDestinationResearchRoutes(
    getLaunchDestinationProfiles(),
    track,
    priority,
    Number.isNaN(budget) ? 0 : budget,
    level,
    activeSubject,
  );

  const comparedCountries = slugs
    .slice(0, 3)
    .map((slug) => researchRoutes.find((item) => item.destination.slug === slug))
    .filter((item): item is (typeof researchRoutes)[number] => Boolean(item))
    .map((item) => {
      const family = getFamilySummary(item.destination, track);
      const scholarships = getCheckedScholarshipResearchRoutesForDestination(
        item.destination.slug,
      ).slice(0, 3);
      const officialRoutes = getCheckedOfficialResearchRoutesForDestination(
        item.destination.slug,
      ).slice(0, 3);
      const relatedPosts = getLaunchCommunityPosts()
        .filter((post) => post.destinationSlug === item.destination.slug)
        .slice(0, 2);
      const research = getCountryResearch(item.destination.slug);
      if (!research) return null;
      const assessment = getBudgetAssessment(
        item.destination.slug,
        level,
        Number.isNaN(budget) ? 0 : budget,
      );

      return {
        ...item,
        family,
        scholarships,
        officialRoutes,
        relatedPosts,
        research,
        assessment,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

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
          <span className="section-label">{copy.compareCountries.eyebrow}</span>
          <h1 className="display-copy mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
            {copy.compareCountries.title}
          </h1>
          <p className="hero-subcopy mt-5">
            {copy.compareCountries.intro}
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
                  {copy.compareCountries.readTitle}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  {copy.compareCountries.readBody}
                </p>
                <CountryCompareShortlistStatus
                  mode="summary"
                  slug=""
                  slugs={comparedCountries.map((item) => item.destination.slug)}
                />
              </article>

              <article className="leaderboard-row rounded-[1.6rem] p-4 sm:p-5 md:rounded-[2rem] md:p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  {copy.compareCountries.disciplineTitle}
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--foreground)]">
                  <li>- Let subject fit narrow the field first, then let cost and scholarship realism do the cutting.</li>
                  <li>- Build a verified-input city living plan early, not as a late afterthought.</li>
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
                  insight,
                  officialRoutes,
                  relatedPosts,
                  research,
                  assessment,
                  scholarships,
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
                        <span className="chip">{assessment.label}</span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3 text-sm md:mt-5 md:space-y-4">
                      <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                          Research status
                        </p>
                        <p className="mt-2 leading-7">{insight.summary}</p>
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          Programme review: {insight.subjectLens}
                        </p>
                      </div>

                      <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                          Scholarship practicality
                        </p>
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          {research.scholarships[0]?.name}: {research.scholarships[0]?.realism}
                        </p>
                        {scholarships.length ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {scholarships.map((scholarship) => (
                              <a
                                key={scholarship.id}
                                href={scholarship.url}
                                target="_blank"
                                rel="noreferrer"
                                className="chip text-[var(--brand)]"
                              >
                                {scholarship.label} · {scholarship.reviewStatus === "human-reviewed"
                                  ? "human reviewed"
                                  : "research only"} <span aria-hidden="true">↗</span>
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                          Cost and housing pressure
                        </p>
                        <p className="mt-2 leading-7">
                          <strong>{getTuitionFact(research, level).display}</strong>
                        </p>
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          {research.costs.living.display}. {research.bdtRate.display}.
                        </p>
                        {assessment.planningFloorBdt ? (
                          <p className="mt-2 leading-7 text-[var(--foreground)]">
                            Sourced planning floor: {formatBdtCompact(assessment.planningFloorBdt)} before programme-specific charges and contingency.
                          </p>
                        ) : null}
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          {family.totalCostLabel}
                        </p>
                      </div>

                      <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                          Work and long-term reality
                        </p>
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          <strong>Work:</strong> {research.work.display}
                        </p>
                        <p className="mt-2 leading-7 text-[var(--muted)]">
                          <strong>Post-study:</strong> {research.postStudy.display}
                        </p>
                      </div>

                      <div className="rounded-[1.4rem] border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] p-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                          Community signals, not official facts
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

                      {officialRoutes.length ? (
                        <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                          <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                            Official research routes
                          </p>
                          <p className="mt-2 leading-7 text-[var(--muted)]">
                            These links passed an availability check. Research-only
                            content is still awaiting human review and does not support
                            a StudyJatra claim yet.
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {officialRoutes.map((route) => (
                              <a
                                key={route.id}
                                href={route.url}
                                target="_blank"
                                rel="noreferrer"
                                className="chip text-[var(--brand)]"
                              >
                                {route.label} · {route.reviewStatus === "human-reviewed"
                                  ? "human reviewed"
                                  : "research only"} <span aria-hidden="true">↗</span>
                              </a>
                            ))}
                          </div>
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
                          pathname: "/cost-planner",
                          query: {
                            destination: destination.slug,
                            ...(budget > 0 ? { budget } : {}),
                          },
                        }}
                        className="cta-primary cta-sm w-full sm:w-auto"
                      >
                        Build cost plan
                      </Link>
                      <Link
                        href={{
                          pathname: "/scholarships",
                          query: { destination: destination.name },
                        }}
                        className="cta-secondary cta-sm w-full sm:w-auto"
                      >
                        Check scholarships
                      </Link>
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
                        className="cta-secondary cta-sm w-full sm:w-auto"
                      >
                        Open country page
                      </Link>
                      <CountryShortlistButton slug={destination.slug} compact locale={locale} />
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
