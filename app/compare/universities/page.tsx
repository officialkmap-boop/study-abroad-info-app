import Link from "next/link";
import { MotionReveal } from "@/components/motion-reveal";
import { UniversityCompareShortlistStatus } from "@/components/university-compare-shortlist-status";
import { UniversityShortlistButton } from "@/components/university-shortlist-button";
import { getStudyTrack, normalizeTrack } from "@/lib/decision-data";
import { getUniversityTrackOfficialInsight } from "@/lib/university-track-official-insights";
import { getUniversitiesBySlugs } from "@/lib/university-data";

export const metadata = {
  title: "Compare universities",
  description:
    "Compare shortlisted universities side by side by subject fit, cost, work reality, and family-fit signals.",
};

type CompareUniversitiesPageProps = {
  searchParams?: Promise<{
    slugs?: string;
    track?: string;
  }>;
};

export default async function CompareUniversitiesPage({
  searchParams,
}: CompareUniversitiesPageProps) {
  const resolvedSearchParams = await searchParams;
  const track = normalizeTrack(resolvedSearchParams?.track);
  const selectedTrack = getStudyTrack(track);
  const slugs =
    resolvedSearchParams?.slugs
      ?.split(",")
      .map((item) => item.trim())
      .filter(Boolean) ?? [];
  const comparedUniversities = getUniversitiesBySlugs(slugs.slice(0, 3), track).map(
    (university) => ({
      university,
      trackInsight: getUniversityTrackOfficialInsight(university.name, track),
    }),
  );
  const universities = comparedUniversities.map((item) => item.university);
  const trackReadyOptions = comparedUniversities.filter((item) => item.trackInsight);

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap" data-motion-item>
          <Link
            href={{
              pathname: "/universities",
              query: { track },
            }}
            className="cta-secondary cta-sm w-full sm:w-auto"
          >
            Back to universities
          </Link>
        </div>

        <div className="mt-6 max-w-4xl" data-motion-item data-motion-accent>
          <span className="section-label">University compare</span>
          <h1 className="display-copy mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
            Compare the shortlist before another tab steals your attention.
          </h1>
          <p className="hero-subcopy mt-5">
            This view is here for the family conversation. Put the serious options
            side by side, then ask which one still feels honest once subject fit,
            first-year cost, work reality, and long-term outcome are read together.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip">{selectedTrack.label}</span>
            <span className="chip">{universities.length} university options selected</span>
            <span className="chip">
              {trackReadyOptions.length} with official {selectedTrack.shortLabel} signals
            </span>
          </div>
        </div>

        {universities.length ? (
          <>
            <section
              className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]"
              data-motion-item
            >
              <article className="signal-panel rounded-[1.6rem] p-4 sm:p-5 md:rounded-[2rem] md:p-6">
                <span className="section-label">Track read</span>
                <h2 className="display-copy mt-5 text-2xl font-semibold">
                  Read the shortlist through the subject, not just the logo.
                </h2>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  For {selectedTrack.label.toLowerCase()}, the stronger choice is not
                  always the loudest global brand. Look for which university gives you
                  the clearest official program signal, a believable cost story, and a
                  work or outcome path that still makes sense after the excitement wears
                  off.
                </p>
                {trackReadyOptions.length ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {trackReadyOptions.map(({ university }) => (
                      <span key={university.slug} className="chip">
                        {university.name} is officially track-backed
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                    These options are still comparable, but none of them has a
                    dedicated official program note for this track yet.
                  </p>
                )}
                <UniversityCompareShortlistStatus
                  mode="summary"
                  slug=""
                  slugs={universities.map((university) => university.slug)}
                />
              </article>

              <article className="leaderboard-row rounded-[1.6rem] p-4 sm:p-5 md:rounded-[2rem] md:p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  Compare with discipline
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--foreground)]">
                  <li>- Ask which option is best for this subject, not just best overall.</li>
                  <li>- If two schools look similar, let the total first-year cost decide.</li>
                  <li>- Use scholarship, housing, and work signals together instead of treating them as separate comforts.</li>
                  <li>- Use work and PR signals only after the subject fit is believable.</li>
                  <li>- If family funding is tight, prefer the option whose risks are easiest to explain at home.</li>
                </ul>
              </article>
            </section>

            <div className="mt-10 grid gap-4 md:gap-5 xl:grid-cols-3" data-motion-item>
            {comparedUniversities.map(({ university, trackInsight }) => (
              <article
                key={university.slug}
                className="leaderboard-row rounded-[1.45rem] p-4 sm:p-5 md:rounded-[2rem] md:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="display-copy text-2xl font-semibold">
                      {university.name}
                    </h2>
                    <p className="text-sm text-[var(--muted)]">
                      {university.destinationName} - {university.city}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="chip">{university.band}</span>
                    <span className="chip">{university.institutionType}</span>
                  </div>
                </div>

                <div className="mt-4 space-y-3 text-sm md:mt-5 md:space-y-4">
                  <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      Best for
                    </p>
                    <p className="mt-2 leading-7">{university.bestFor}</p>
                  </div>
                  {trackInsight ? (
                    <div className="rounded-[1.4rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                        Why this looks strong for {selectedTrack.shortLabel}
                      </p>
                      <p className="mt-2 leading-7">{trackInsight.summary}</p>
                      <ul className="mt-3 space-y-2 leading-7 text-[var(--foreground)]">
                        {trackInsight.highlights.slice(0, 2).map((highlight) => (
                          <li key={highlight}>- {highlight}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  <div className="rank-board rounded-[1.4rem] p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      Ranking lens
                    </p>
                    <p className="mt-3 text-2xl font-semibold">{university.rankingSnapshotLabel}</p>
                    <p className="mt-2 leading-7 text-[var(--muted)]">
                      {university.rankingSourceLine}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {university.rankingFallbackLabel ? (
                        <span className="chip">{university.rankingFallbackLabel}</span>
                      ) : null}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {university.rankingBadges.slice(0, 3).map((badge) => (
                        <span key={badge} className="chip">
                          {badge}
                        </span>
                      ))}
                    </div>
                    <p className="mt-2 leading-7">{university.rankingBenchmarkHeadline}</p>
                    <p className="mt-2 leading-7">{university.rankingLens}</p>
                    <p className="mt-2 leading-7 text-[var(--muted)]">
                      {university.rankingLabel}
                    </p>
                  </div>
                  <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      Cost lens
                    </p>
                    <p className="mt-2 leading-7">{university.totalCostLabel}</p>
                    <p className="mt-2 leading-7 text-[var(--muted)]">
                      {university.livingCostLabel}
                    </p>
                  </div>
                  <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      Scholarship lens
                    </p>
                    <p className="mt-2 leading-7">{university.scholarshipRealityHeadline}</p>
                    <p className="mt-2 leading-7">{university.scholarshipCompetitiveness}</p>
                    <ul className="mt-3 space-y-2 leading-7 text-[var(--muted)]">
                      {university.scholarshipPlaybook.slice(0, 2).map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      City and housing
                    </p>
                    <p className="mt-2 leading-7">{university.locationLine}</p>
                    <p className="mt-2 leading-7 text-[var(--muted)]">
                      {university.housingReality}
                    </p>
                    <p className="mt-2 leading-7 text-[var(--muted)]">
                      {university.cityWorkMarket}
                    </p>
                  </div>
                  <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      Work and outcome
                    </p>
                    <p className="mt-2 leading-7">{university.workLens}</p>
                    <p className="mt-2 leading-7 text-[var(--muted)]">
                      {university.outcomeLens}
                    </p>
                  </div>
                  <div className="rounded-[1.4rem] border border-[var(--line)] bg-[var(--brand-soft)] p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      Student pulse
                    </p>
                    <p className="mt-2 leading-7">{university.communityPulse}</p>
                    <ul className="mt-3 space-y-2 leading-7 text-[var(--muted)]">
                      {university.communityHighlights.slice(0, 2).map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                  <UniversityCompareShortlistStatus slug={university.slug} />
                  <div className="rounded-[1.4rem] border border-[rgba(155,61,45,0.18)] bg-[rgba(155,61,45,0.06)] p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--danger)]">
                      Watch-out
                    </p>
                    <p className="mt-2 leading-7">{university.caution}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    href={{
                      pathname: `/universities/${university.slug}`,
                      query: { track },
                    }}
                    className="cta-primary cta-sm w-full sm:w-auto"
                  >
                    Open university page
                  </Link>
                  <Link
                    href={{
                      pathname: `/destinations/${university.destinationSlug}`,
                      query: { track },
                    }}
                    className="cta-secondary cta-sm w-full sm:w-auto"
                  >
                    Open country page
                  </Link>
                  <UniversityShortlistButton slug={university.slug} compact />
                </div>
              </article>
            ))}
          </div>
          </>
        ) : (
          <section className="mt-10 reading-panel rounded-[1.6rem] p-4 sm:p-5 md:rounded-[2rem] md:p-6" data-motion-item>
            <h2 className="display-copy text-2xl font-semibold">
              No universities selected yet
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Open the university explorer, add two or three options to compare,
              and come back here for the side-by-side view.
            </p>
            <Link
              href={{
                pathname: "/universities",
                query: { track },
              }}
              className="cta-primary mt-6 w-full sm:w-auto"
            >
              Open university explorer
            </Link>
          </section>
        )}
      </section>
    </MotionReveal>
  );
}
