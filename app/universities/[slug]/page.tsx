import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MotionReveal } from "@/components/motion-reveal";
import { UniversityShortlistButton } from "@/components/university-shortlist-button";
import { getStudyTrack, normalizeTrack } from "@/lib/decision-data";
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
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="reading-panel rounded-[2.2rem] p-7 md:p-10" data-motion-item data-motion-accent>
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

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <section className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Best for
                </h2>
                <p className="mt-3 text-sm leading-7">{university.bestFor}</p>
              </section>
              <section className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Avoid if
                </h2>
                <p className="mt-3 text-sm leading-7">{university.avoidIf}</p>
              </section>
              <section className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  International environment
                </h2>
                <p className="mt-3 text-sm leading-7">
                  {university.internationalStudentSignal}
                </p>
              </section>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Ranking and reputation lens
                </h2>
                <p className="mt-3 text-sm leading-7">{university.rankingLens}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {university.rankingLabel}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {university.programStrength}
                </p>
              </section>

              <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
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
              </section>
            </div>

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
