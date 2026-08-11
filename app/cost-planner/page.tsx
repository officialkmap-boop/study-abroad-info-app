import { MotionReveal } from "@/components/motion-reveal";
import { CostPlanner } from "@/components/cost-planner";
import {
  getCheckedOfficialResearchRoutesForDestination,
  getCheckedProgrammeSearchRoutesForDestination,
} from "@/lib/external-source-snapshots.server";
import { programmeSearchSourceIds } from "@/lib/programme-search-sources";
import { getLaunchDestinationProfiles } from "@/lib/site-data";
import { getCountryResearch } from "@/lib/country-research";

export const metadata = {
  title: "Cost Planner",
};

type CostPlannerPageProps = {
  searchParams?: Promise<{
    budget?: string;
    destination?: string;
  }>;
};

export default async function CostPlannerPage({ searchParams }: CostPlannerPageProps) {
  const resolvedSearchParams = await searchParams;
  const destinationProfiles = getLaunchDestinationProfiles().map((destination) => {
    const research = getCountryResearch(destination.slug);
    if (!research) throw new Error(`Missing country research for ${destination.slug}`);
    return ({
    name: destination.name,
    slug: destination.slug,
    sourceCards: getCheckedOfficialResearchRoutesForDestination(destination.slug)
      .filter((source) => !programmeSearchSourceIds.has(source.id))
      .map((source) => ({
        label: source.label,
        reviewStatus: source.reviewStatus,
        url: source.url,
      })),
    programmeSearchSources: getCheckedProgrammeSearchRoutesForDestination(
      destination.slug,
    ).map((source) => ({
      label: source.label,
      reviewStatus: source.reviewStatus,
      url: source.url,
    })),
    preset: {
      currency: research.currency,
      exchangeRateBdt: research.bdtRate.value ?? 0,
      exchangeRateDate: research.bdtRate.effectiveFrom ?? research.bdtRate.checkedAt,
      proofFunds: research.costs.proofOfFunds.value,
      proofFundsLabel: research.costs.proofOfFunds.display,
      visaFee: research.costs.visaFee.value,
    },
  });
  });
  const parsedBudget = Number(resolvedSearchParams?.budget ?? "");
  const initialFamilyBudget =
    Number.isFinite(parsedBudget) && parsedBudget > 0 ? Math.round(parsedBudget) : undefined;
  const initialDestinationSlug = destinationProfiles.some(
    (destination) => destination.slug === resolvedSearchParams?.destination,
  )
    ? resolvedSearchParams?.destination
    : undefined;

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="mb-8 max-w-3xl" data-motion-item data-motion-accent>
          <span className="section-label">Cost planner</span>
          <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Pressure-test the family budget before you fall in love with a destination.
          </h1>
          <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
            Add current programme and city inputs in BDT, then see the total your
            family would actually need to carry for the first year.
          </p>
        </div>
        <div data-motion-item>
          <CostPlanner
            destinations={destinationProfiles}
            initialDestinationSlug={initialDestinationSlug}
            initialFamilyBudget={initialFamilyBudget}
          />
        </div>
      </section>
    </MotionReveal>
  );
}
