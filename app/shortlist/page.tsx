import Link from "next/link";
import { MotionReveal } from "@/components/motion-reveal";
import { SavedUniversityShortlist } from "@/components/saved-university-shortlist";
import {
  buildUniversityDecisionCards,
  getFamilySummary,
  getPriorityOption,
  getRankedDestinationMatches,
  getStudyTrack,
  normalizeLevel,
  normalizePriority,
  normalizeTrack,
} from "@/lib/decision-data";
import { destinationProfiles } from "@/lib/site-data";
import { getUniversityProfiles } from "@/lib/university-data";

export const metadata = {
  title: "Shortlist",
  description:
    "A family-friendly shortlist view that compares destinations by subject fit, cost, and next-step planning.",
};

type ShortlistPageProps = {
  searchParams?: Promise<{
    budget?: string;
    level?: string;
    priority?: string;
    track?: string;
  }>;
};

export default async function ShortlistPage({
  searchParams,
}: ShortlistPageProps) {
  const resolvedSearchParams = await searchParams;
  const budget = Number(resolvedSearchParams?.budget ?? "2500000");
  const level = normalizeLevel(resolvedSearchParams?.level);
  const track = normalizeTrack(resolvedSearchParams?.track);
  const priority = normalizePriority(resolvedSearchParams?.priority);
  const selectedTrack = getStudyTrack(track);
  const selectedPriority = getPriorityOption(priority);
  const allUniversities = getUniversityProfiles(track);

  const ranked = getRankedDestinationMatches(
    destinationProfiles,
    track,
    priority,
    Number.isNaN(budget) ? 0 : budget,
  );
  const topDestinations = ranked.slice(0, 5);
  const familyCards = topDestinations.map(({ destination }) => ({
    destination,
    summary: getFamilySummary(destination, track),
  }));
  const universityHighlights = topDestinations.slice(0, 3).flatMap(({ destination }) =>
    buildUniversityDecisionCards(destination, track)
      .slice(0, 2)
      .map((card) => ({
        ...card,
        country: destination.name,
        destinationSlug: destination.slug,
      })),
  );

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <article className="reading-panel rounded-[2.3rem] p-7 md:p-10" data-motion-item data-motion-accent>
          <div className="flex flex-wrap items-center gap-3">
            <span className="section-label">Shortlist</span>
            <span className="chip">{level}</span>
            <span className="chip">{selectedTrack.shortLabel}</span>
            <span className="chip">{selectedPriority.label}</span>
          </div>

          <h1 className="display-copy mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
            A cleaner first shortlist for {selectedTrack.shortLabel.toLowerCase()}.
          </h1>
          <p className="hero-subcopy mt-5">
            This page is designed for the moment when a student needs to stop
            browsing and start deciding. It keeps subject fit, budget pressure,
            and long-term outcome on the same screen so the family conversation
            gets easier, not noisier.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <section className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Budget lens
              </h2>
              <p className="mt-3 text-sm leading-7">
                BDT {budget.toLocaleString()} annual target
              </p>
            </section>
            <section className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                How we sorted
              </h2>
              <p className="mt-3 text-sm leading-7">
                Subject fit first, then family budget pressure, then the priority
                you selected.
              </p>
            </section>
            <section className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Best use of this page
              </h2>
              <p className="mt-3 text-sm leading-7">
                Kill weak options early, then open only two or three country
                pages in depth.
              </p>
            </section>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={{
                pathname: "/destinations",
                query: { track, level, priority, budget },
              }}
              className="cta-primary"
            >
              Open full destination explorer
            </Link>
            <Link
              href={{
                pathname: "/advisor",
                query: { track, level, priority },
              }}
              className="cta-secondary"
            >
              Pressure-test with advisor
            </Link>
          </div>
        </article>

        <section className="mt-12" data-motion-item>
          <div className="mb-6 max-w-3xl">
            <span className="section-label">Country shortlist</span>
            <h2 className="display-copy mt-4 text-4xl font-semibold tracking-tight">
              Five countries worth opening first
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {topDestinations.map(({ destination, insight, withinBudget, fitsBudget }) => (
              <Link
                key={destination.slug}
                href={{
                  pathname: `/destinations/${destination.slug}`,
                  query: { track, level, priority, budget },
                }}
                className="reading-panel panel-link rounded-[1.9rem] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="chip">{insight.fitBand}</span>
                  <span className="text-sm font-semibold text-[var(--muted)]">
                    {withinBudget
                      ? "Comfortable budget fit"
                      : fitsBudget
                        ? "Possible with discipline"
                        : "Budget stretch"}
                  </span>
                </div>
                <h3 className="display-copy mt-4 text-2xl font-semibold">
                  {destination.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {insight.summary}
                </p>
                <div className="mt-4 rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                    Best lanes
                  </p>
                  <p className="mt-2 text-sm leading-7">
                    {insight.topSubjects.join(", ")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12" data-motion-item>
          <div className="mb-6 max-w-3xl">
            <span className="section-label">Family summary</span>
            <h2 className="display-copy mt-4 text-4xl font-semibold tracking-tight">
              The simple version you can share with a parent or sponsor
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {familyCards.map(({ destination, summary }) => (
              <article
                key={destination.slug}
                className="reading-panel rounded-[1.9rem] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="display-copy text-2xl font-semibold">
                    {destination.name}
                  </h3>
                  <span className="chip">{destination.region}</span>
                </div>
                <p className="mt-4 text-sm leading-7">{summary.headline}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {summary.totalCostLabel}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {summary.outcomeLabel}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--danger)]">
                  {summary.caution}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12" data-motion-item>
          <SavedUniversityShortlist universities={allUniversities} track={track} />
        </section>

        <section className="mt-12" data-motion-item>
          <div className="mb-6 max-w-3xl">
            <span className="section-label">University highlights</span>
            <h2 className="display-copy mt-4 text-4xl font-semibold tracking-tight">
              Six first-look universities across the shortlist
            </h2>
          </div>

          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {universityHighlights.map((item) => (
              <article
                key={`${item.country}-${item.name}`}
                className="reading-panel rounded-[1.7rem] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-[var(--muted)]">
                      {item.country} - {item.city}
                    </p>
                  </div>
                  <span className="chip">{item.band}</span>
                </div>
                <p className="mt-4 text-sm leading-7">
                  Strongest for: {item.strongestSubjects.join(", ")}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {item.costLens}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {item.outcomeLens}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={{
                      pathname: `/universities/${item.destinationSlug}-${item.name
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-+|-+$/g, "")}`,
                      query: { track },
                    }}
                    className="cta-primary cta-sm"
                  >
                    Open university page
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </MotionReveal>
  );
}
