import { localeHref } from "@/lib/locale";

const supportedBudgetBands = new Set([1_800_000, 2_500_000, 3_500_000, 5_000_000]);

type ShortlistDestination = {
  name: string;
  slug: string;
};

export function normalizeShortlistBudget(
  value: string | string[] | undefined,
) {
  const rawValue = Array.isArray(value) ? value[0] : value;
  const parsedValue = Number(rawValue ?? "");

  return supportedBudgetBands.has(parsedValue) ? parsedValue : 0;
}

export function buildShortlistNextActions({
  budget,
  destinations,
  selectedSlugs,
}: {
  budget: number;
  destinations: ShortlistDestination[];
  selectedSlugs: string[];
}) {
  const preferredDestination = selectedSlugs
    .map((slug) => destinations.find((destination) => destination.slug === slug))
    .find((destination): destination is ShortlistDestination => Boolean(destination));
  const supportedBudget = supportedBudgetBands.has(budget) ? budget : undefined;

  return {
    costPlannerHref: localeHref("/cost-planner", {
      budget: supportedBudget,
      destination: preferredDestination?.slug,
    }),
    scholarshipsHref: localeHref("/scholarships", {
      destination: preferredDestination?.name,
    }),
  };
}
