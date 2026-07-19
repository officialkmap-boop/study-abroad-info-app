import { MotionReveal } from "@/components/motion-reveal";
import { ScholarshipExplorer } from "@/components/scholarship-explorer";
import { getCheckedScholarshipResearchRoutes } from "@/lib/external-source-snapshots.server";
import { getLaunchDestinationProfiles } from "@/lib/site-data";

export const metadata = {
  title: "Scholarships",
};

type ScholarshipsPageProps = {
  searchParams?: Promise<{ destination?: string }>;
};

export default async function ScholarshipsPage({ searchParams }: ScholarshipsPageProps) {
  const resolvedSearchParams = await searchParams;
  const destinationOptions = getLaunchDestinationProfiles().map(
    (destination) => destination.name,
  );
  const sources = getCheckedScholarshipResearchRoutes(destinationOptions);
  const initialDestination = destinationOptions.includes(
    resolvedSearchParams?.destination ?? "",
  )
    ? resolvedSearchParams?.destination
    : undefined;

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="mb-8 max-w-3xl" data-motion-item data-motion-accent>
          <span className="section-label">Scholarship finder</span>
          <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Start with current official scholarship routes.
          </h1>
          <p className="mt-4 text-lg leading-8 text-[var(--ink-soft)]">
            These are successfully checked official discovery pages for the launch
            destinations. A research-only route confirms where to look, not what you
            will receive. StudyJatra does not publish award amounts, eligibility, or
            deadlines until a human review has approved those details.
          </p>
        </div>
        <div data-motion-item>
          <ScholarshipExplorer
            sources={sources}
            destinationOptions={destinationOptions}
            initialDestination={initialDestination}
          />
        </div>
      </section>
    </MotionReveal>
  );
}
