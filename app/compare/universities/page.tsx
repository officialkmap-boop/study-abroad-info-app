import Link from "next/link";
import { MotionReveal } from "@/components/motion-reveal";
import { UniversityShortlistButton } from "@/components/university-shortlist-button";
import { getStudyTrack, normalizeTrack } from "@/lib/decision-data";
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
  const universities = getUniversitiesBySlugs(slugs.slice(0, 3), track);

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="flex flex-wrap gap-3" data-motion-item>
          <Link
            href={{
              pathname: "/universities",
              query: { track },
            }}
            className="cta-secondary cta-sm"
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
          </div>
        </div>

        {universities.length ? (
          <div className="mt-10 grid gap-5 xl:grid-cols-3" data-motion-item>
            {universities.map((university) => (
              <article
                key={university.slug}
                className="reading-panel rounded-[2rem] p-6"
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

                <div className="mt-5 space-y-4 text-sm">
                  <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      Best for
                    </p>
                    <p className="mt-2 leading-7">{university.bestFor}</p>
                  </div>
                  <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      Ranking lens
                    </p>
                    <p className="mt-2 leading-7">{university.rankingLens}</p>
                    <p className="mt-2 leading-7 text-[var(--muted)]">
                      {university.rankingLabel}
                    </p>
                  </div>
                  <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      Cost lens
                    </p>
                    <p className="mt-2 leading-7">{university.totalCostLabel}</p>
                    <p className="mt-2 leading-7 text-[var(--muted)]">
                      {university.livingCostLabel}
                    </p>
                  </div>
                  <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      Scholarship lens
                    </p>
                    <p className="mt-2 leading-7">{university.scholarshipCompetitiveness}</p>
                  </div>
                  <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      Work and outcome
                    </p>
                    <p className="mt-2 leading-7">{university.workLens}</p>
                    <p className="mt-2 leading-7 text-[var(--muted)]">
                      {university.outcomeLens}
                    </p>
                  </div>
                  <div className="rounded-[1.4rem] border border-[rgba(155,61,45,0.18)] bg-[rgba(155,61,45,0.06)] p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--danger)]">
                      Watch-out
                    </p>
                    <p className="mt-2 leading-7">{university.caution}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={{
                      pathname: `/universities/${university.slug}`,
                      query: { track },
                    }}
                    className="cta-primary cta-sm"
                  >
                    Open university page
                  </Link>
                  <Link
                    href={{
                      pathname: `/destinations/${university.destinationSlug}`,
                      query: { track },
                    }}
                    className="cta-secondary cta-sm"
                  >
                    Open country page
                  </Link>
                  <UniversityShortlistButton slug={university.slug} compact />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <section className="mt-10 reading-panel rounded-[2rem] p-6" data-motion-item>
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
              className="cta-primary mt-6"
            >
              Open university explorer
            </Link>
          </section>
        )}
      </section>
    </MotionReveal>
  );
}
