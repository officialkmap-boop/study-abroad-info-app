import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MotionReveal } from "@/components/motion-reveal";
import { UniversityBrowser } from "@/components/university-browser";
import { getStudyTrack, normalizeTrack } from "@/lib/decision-data";
import { getDestinationBySlug, destinationProfiles } from "@/lib/site-data";
import { getUniversityTrackOfficialInsight } from "@/lib/university-track-official-insights";
import { getUniversitiesForDestination } from "@/lib/university-data";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ track?: string }>;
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
    return { title: "Universities not found" };
  }

  return {
    title: `${destination.name} universities`,
    description: `Review university picks in ${destination.name} with subject fit, cost, and family-first planning.`,
  };
}

export default async function DestinationUniversitiesPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const track = normalizeTrack(resolvedSearchParams?.track);
  const selectedTrack = getStudyTrack(track);
  const universities = getUniversitiesForDestination(destination.slug, track);
  const trackBackedUniversities = universities.filter((university) =>
    Boolean(getUniversityTrackOfficialInsight(university.name, selectedTrack.slug)),
  );

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="flex flex-wrap gap-3" data-motion-item>
          <Link
            href={{
              pathname: `/destinations/${destination.slug}`,
              query: { track },
            }}
            className="cta-secondary cta-sm"
          >
            Back to country page
          </Link>
          <Link
            href={{
              pathname: "/shortlist",
              query: { track },
            }}
            className="cta-secondary cta-sm"
          >
            Back to shortlist
          </Link>
        </div>

        <div className="mt-6 max-w-4xl" data-motion-item data-motion-accent>
          <span className="section-label">{destination.name} universities</span>
          <h1 className="display-copy mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
            Open the university options that still make sense for {selectedTrack.shortLabel.toLowerCase()}.
          </h1>
          <p className="hero-subcopy mt-5">
            This page is meant to reduce the number of tabs again. The goal is
            not to admire every university card. The goal is to find the few
            options in {destination.name} that still look honest after subject
            fit, cost pressure, and work reality are all kept in view.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip">{selectedTrack.label}</span>
            <span className="chip">
              {trackBackedUniversities.length} with official {selectedTrack.shortLabel.toLowerCase()} proof
            </span>
            <span className="chip">Evidence-first university explorer</span>
          </div>
        </div>

        <div className="mt-10" data-motion-item>
          <UniversityBrowser
            universities={universities}
            track={track}
            showDestinationFilter={false}
          />
        </div>
      </section>
    </MotionReveal>
  );
}
