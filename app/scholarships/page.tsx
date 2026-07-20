import { MotionReveal } from "@/components/motion-reveal";
import { ScholarshipExplorer } from "@/components/scholarship-explorer";
import { getLaunchDestinationProfiles } from "@/lib/site-data";
import { getScholarshipResearchRecords } from "@/lib/country-research";

export const metadata = {
  title: "Scholarships",
};

type ScholarshipsPageProps = {
  searchParams?: Promise<{ destination?: string }>;
};

export default async function ScholarshipsPage({ searchParams }: ScholarshipsPageProps) {
  const resolvedSearchParams = await searchParams;
  const destinations = getLaunchDestinationProfiles();
  const destinationOptions = destinations.map((destination) => destination.slug);
  const initialDestination = destinations.find(
    (destination) => destination.name === resolvedSearchParams?.destination || destination.slug === resolvedSearchParams?.destination,
  )?.slug;
  const records = getScholarshipResearchRecords();

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="mb-8 max-w-3xl" data-motion-item data-motion-accent>
          <span className="section-label">Scholarship finder</span>
          <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Start with current official scholarship routes.
          </h1>
          <p className="mt-4 text-lg leading-8 text-[var(--ink-soft)]">
            Compare named awards and clearly labelled official research routes by
            Bangladesh eligibility, coverage, deadline, application route and funding
            realism. Research-only routes are not award records, and unknown terms
            stay visible instead of blanking the whole record.
          </p>
        </div>
        <div data-motion-item>
          <ScholarshipExplorer
            records={records}
            destinationOptions={destinationOptions}
            initialDestination={initialDestination}
          />
        </div>
      </section>
    </MotionReveal>
  );
}
