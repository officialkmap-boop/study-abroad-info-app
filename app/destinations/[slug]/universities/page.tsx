import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MotionReveal } from "@/components/motion-reveal";
import { UniversityBrowser } from "@/components/university-browser";
import { getStudyTrack, normalizeTrack } from "@/lib/decision-data";
import { getCheckedProgrammeSearchRoutesForDestination } from "@/lib/external-source-snapshots.server";
import { getLaunchDestinationBySlug, getLaunchDestinationProfiles } from "@/lib/site-data";
import { getUniversitiesForDestination } from "@/lib/university-data";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ track?: string }>;
};

// Do not expose lower-confidence destination university routes during launch.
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
    return { title: "Universities not found" };
  }

  return {
    title: `${destination.name} universities`,
    description: `Review university research routes in ${destination.name} with current programme, cost, scholarship, and policy checks.`,
  };
}

export default async function DestinationUniversitiesPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const destination = getLaunchDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const track = normalizeTrack(resolvedSearchParams?.track);
  const universities = getUniversitiesForDestination(destination.slug, track);
  const programmeSearchRoutes = getCheckedProgrammeSearchRoutesForDestination(
    destination.slug,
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
            Open the university options that still make sense for {getStudyTrack(track).shortLabel.toLowerCase()}.
          </h1>
          <p className="hero-subcopy mt-5">
            This page is meant to reduce the number of tabs again. The goal is
            not to admire every university card. The goal is to find the few
            options in {destination.name} that still look honest after subject
            fit, cost pressure, and work reality are all kept in view.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip">{getStudyTrack(track).label}</span>
            <span className="chip">Programme details need direct official verification</span>
          </div>
        </div>

        {programmeSearchRoutes.length ? (
          <section
            className="mt-8 rounded-[1.6rem] border border-[var(--line)] bg-white p-5"
            data-motion-item
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="max-w-3xl">
                <span className="section-label">Official programme search</span>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  Start with this successfully checked official directory, then
                  confirm programme, fee, intake, and entry details on the
                  university&apos;s current page. Research-only content is still
                  awaiting human review and does not support a StudyJatra claim.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {programmeSearchRoutes.map((route) => (
                  <a
                    key={route.id}
                    href={route.url}
                    target="_blank"
                    rel="noreferrer"
                    className="cta-secondary cta-sm"
                  >
                    {route.label} · {route.reviewStatus === "human-reviewed"
                      ? "human reviewed"
                      : "research only"} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        ) : null}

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
