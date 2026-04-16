import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  buildUniversityDecisionCards,
  getCountryTrackInsight,
  getFamilySummary,
  getPriorityOption,
  getStudyTrack,
  getTopTracks,
  normalizePriority,
  normalizeTrack,
} from "@/lib/decision-data";
import { MotionReveal } from "@/components/motion-reveal";
import { banglaSummaries } from "@/lib/launch-ops";
import {
  communityPosts,
  destinationProfiles,
  getDestinationBySlug,
  getScholarshipsForDestination,
} from "@/lib/site-data";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{
    budget?: string;
    level?: string;
    priority?: string;
    track?: string;
  }>;
};

export async function generateStaticParams() {
  return destinationProfiles.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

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
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const selectedTrack = normalizeTrack(resolvedSearchParams?.track);
  const selectedPriority = normalizePriority(resolvedSearchParams?.priority);
  const trackInsight = getCountryTrackInsight(
    destination,
    selectedTrack,
    selectedPriority,
  );
  const familySummary = getFamilySummary(destination, selectedTrack);
  const universityCards = buildUniversityDecisionCards(destination, selectedTrack);
  const selectedTrackLabel = getStudyTrack(selectedTrack).label;
  const selectedPriorityLabel = getPriorityOption(selectedPriority).label;
  const scholarships = getScholarshipsForDestination(destination.slug);
  const relatedPosts = communityPosts.filter(
    (post) => post.destinationSlug === destination.slug,
  );

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <Link href="/destinations" className="cta-secondary cta-sm" data-motion-item>
          Back to destinations
        </Link>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <article data-motion-item data-motion-accent className="reading-panel rounded-[2rem] p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="section-label">Study in {destination.name}</span>
            <span className="chip">Last checked {destination.lastVerifiedAt}</span>
            <span className="chip">{selectedTrackLabel}</span>
          </div>
          <h1 className="display-copy mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
            {destination.name}
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            {destination.overview}
          </p>
          <p className="mt-4 rounded-[1.5rem] border border-[var(--line)] bg-white px-5 py-4 text-base leading-7 text-[var(--foreground)]">
            {banglaSummaries[destination.slug] ?? destination.banglaSummary}
          </p>

          <div className="mt-6 rounded-[1.6rem] border border-[var(--line)] bg-[var(--brand-soft)] p-5">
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
            <div className="mt-4 flex flex-wrap gap-2">
              {getTopTracks(destination.slug).map((track) => (
                <Link
                  key={track.slug}
                  href={{
                    pathname: `/destinations/${destination.slug}`,
                    query: {
                      ...resolvedSearchParams,
                      priority: selectedPriority,
                      track: track.slug,
                    },
                  }}
                  className="chip"
                >
                  {track.shortLabel}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Where this path looks strongest
              </h2>
              <ul className="mt-3 space-y-3 text-sm leading-7 text-[var(--foreground)]">
                {trackInsight.topSubjects.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                What the family should understand early
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                {trackInsight.familyLens}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {trackInsight.priorityLens}
              </p>
            </section>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Tuition
              </h2>
              <p className="mt-3 text-sm leading-7">{destination.tuitionBand}</p>
            </section>
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Living cost
              </h2>
              <p className="mt-3 text-sm leading-7">{destination.livingBand}</p>
            </section>
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Annual BDT range
              </h2>
              <p className="mt-3 text-sm leading-7">
                BDT {destination.annualCostBDT.annualLow.toLocaleString()} -{" "}
                {destination.annualCostBDT.annualHigh.toLocaleString()}
              </p>
            </section>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Scholarships
              </h2>
              <p className="mt-3 text-sm leading-7">{trackInsight.scholarshipLens}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {scholarships.map((scholarship) => (
                  <li key={scholarship.slug} className="chip">
                    {scholarship.name}
                  </li>
                ))}
              </ul>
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
              <p className="mt-3 text-sm leading-7">{destination.visaBasics}</p>
            </section>
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Work and compliance
              </h2>
              <p className="mt-3 text-sm leading-7">{trackInsight.workLens}</p>
            </section>
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Outcome and mobility
              </h2>
              <p className="mt-3 text-sm leading-7">
                {familySummary.outcomeLabel}
              </p>
            </section>
          </div>

          <div className="mt-8 rounded-[1.6rem] border border-[rgba(155,61,45,0.18)] bg-[rgba(155,61,45,0.06)] p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--danger)]">
              Compliance risk
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
              {trackInsight.watchOut}
            </p>
          </div>

          <section className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="section-label">University picks</span>
                <h2 className="display-copy mt-4 text-3xl font-semibold">
                  Three universities worth opening first for {selectedTrackLabel.toLowerCase()}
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
                    <span className="chip">{university.internationalStudentSignal}</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                    Strongest for: {university.strongestSubjects.join(", ")}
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
              Recent student evidence
            </h2>
            <div className="mt-5 space-y-4">
              {destination.evidence.map((item) => (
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
              ))}
            </div>
          </section>

          <section data-motion-item className="reading-panel rounded-[2rem] p-6">
            <h2 className="display-copy text-2xl font-semibold">Source cards</h2>
            <div className="mt-5 flex flex-col gap-3">
              {destination.sourceCards.map((source) => (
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
                    {source.type} - Checked {source.lastVerifiedAt}
                  </p>
                </a>
              ))}
            </div>
          </section>

          {relatedPosts.length ? (
            <section data-motion-item className="reading-panel rounded-[2rem] p-6">
              <h2 className="display-copy text-2xl font-semibold">
                Related community posts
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
    </section>
    </MotionReveal>
  );
}
