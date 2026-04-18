import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountryShortlistButton } from "@/components/country-shortlist-button";
import {
  buildUniversityDecisionCards,
  getCountryTrackInsight,
  getFamilySummary,
  getPriorityOption,
  getStudyTrack,
  getTopTracks,
  normalizeLevel,
  normalizePriority,
  normalizeTrack,
} from "@/lib/decision-data";
import { MotionReveal } from "@/components/motion-reveal";
import { banglaSummaries } from "@/lib/launch-ops";
import { getUniversityTrackOfficialInsight } from "@/lib/university-track-official-insights";
import {
  communityPosts,
  destinationProfiles,
  getDestinationBySlug,
  getScholarshipsForDestination,
} from "@/lib/site-data";
import {
  getExternalSourceSnapshotsForDestination,
  getOfficialSourceCardsForDestination,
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
  const scholarships = getScholarshipsForDestination(destination.slug);
  const relatedPosts = communityPosts.filter(
    (post) => post.destinationSlug === destination.slug,
  );
  const officialSnapshots = getExternalSourceSnapshotsForDestination(
    destination.slug,
  ).slice(0, 3);
  const sourceCards = [...destination.sourceCards, ...getOfficialSourceCardsForDestination(destination.slug)].filter(
    (card, index, cards) =>
      cards.findIndex((candidate) => candidate.url === card.url) === index,
  );
  const trackBackedUniversityCards = universityCards
    .map((university) => ({
      university,
      trackInsight: getUniversityTrackOfficialInsight(university.name, selectedTrack),
    }))
    .filter((item) => item.trackInsight);
  const bestForLine = `${destination.name} works best for ${selectedTrackLabel.toLowerCase()} students who want a clearer path under the ${selectedPriorityLabel.toLowerCase()} lens.`;
  const avoidIfLine = `Avoid treating this as an easy answer if the family cannot absorb ${trackInsight.watchOut.toLowerCase()}`;

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <Link href="/destinations" className="cta-secondary cta-sm" data-motion-item>
          Back to destinations
        </Link>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <article data-motion-item data-motion-accent className="reading-panel rounded-[2rem] p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="section-label">Country scorecard</span>
            <span className="chip">Last checked {destination.lastVerifiedAt}</span>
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
          <p className="mt-4 rounded-[1.5rem] border border-[var(--line)] bg-white px-5 py-4 text-base leading-7 text-[var(--foreground)]">
            {banglaSummaries[destination.slug] ?? destination.banglaSummary}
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
                pathname: "/advisor",
                query: { track: selectedTrack, priority: selectedPriority },
              }}
              className="cta-secondary cta-sm"
            >
              Ask advisor about this country
            </Link>
            <Link href="/sources-and-method" className="cta-secondary cta-sm">
              Check sources
            </Link>
          </div>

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
            <div className="mt-4 rounded-[1.3rem] border border-[var(--line)] bg-white px-4 py-4 text-sm leading-7 text-[var(--foreground)]">
              {trackBackedUniversityCards.length
                ? `${trackBackedUniversityCards.length} university picks in this country already have official ${selectedTrackLabel.toLowerCase()} program signals, so this scorecard is backed by more than country-level rules alone.`
                : `This country still has a useful ${selectedTrackLabel.toLowerCase()} signal, but the official program-proof layer is thinner here than in the strongest destinations.`}
            </div>
            <div className="mt-4 rounded-[1.3rem] border border-[var(--line)] bg-white px-4 py-4 text-sm leading-7 text-[var(--foreground)]">
              <p>{trackInsight.levelLens}</p>
              <p className="mt-2 text-[var(--muted)]">{trackInsight.subjectLens}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Best for
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                {bestForLine}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Strongest lanes: {trackInsight.topSubjects.join(", ")}
              </p>
            </section>
            <section className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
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
              {officialSnapshots.map((snapshot) => (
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
              ))}
            </div>
          </section>

          <section className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="section-label">University picks</span>
                <h2 className="display-copy mt-4 text-3xl font-semibold">
                  Nine universities worth opening first for {selectedTrackLabel.toLowerCase()}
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
                (() => {
                  const trackInsight = getUniversityTrackOfficialInsight(
                    university.name,
                    selectedTrack,
                  );

                  return (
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
                      {trackInsight ? (
                        <span className="chip">Official {getStudyTrack(selectedTrack).shortLabel} signal</span>
                      ) : null}
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                    Strongest for: {university.strongestSubjects.join(", ")}
                  </p>
                  {trackInsight ? (
                    <div className="mt-4 rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-3 text-sm leading-7 text-[var(--foreground)]">
                      {trackInsight.summary}
                    </div>
                  ) : null}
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
                  );
                })()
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
              {sourceCards.slice(0, 6).map((source) => (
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

          <section data-motion-item className="reading-panel rounded-[2rem] p-6">
            <h2 className="display-copy text-2xl font-semibold">
              Support tools
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Use these once this country already looks plausible. They should
              help you pressure-test the path, not replace the scorecard.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={{
                  pathname: "/advisor",
                  query: { track: selectedTrack, priority: selectedPriority },
                }}
                className="cta-secondary cta-sm"
              >
                Open advisor
              </Link>
              <Link href="/community" className="cta-secondary cta-sm">
                Browse community
              </Link>
              <Link href="/consultancies" className="cta-secondary cta-sm">
                Review consultancies
              </Link>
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
