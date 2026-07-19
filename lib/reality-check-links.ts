import { localeHref } from "@/lib/locale";

type RealityCheckLinkResult = {
  compareCountriesHref: string;
  countries: Array<{ slug: string }>;
  shortlistHref: string;
};

type RealityCheckLinkProfile = {
  budget: number;
};

type RealityCheckDestination = {
  name: string;
  slug: string;
};

export function getValidSelectedDestinationSlugs(
  value: string | string[] | undefined,
  allowedSlugs: string[],
) {
  const allowed = new Set(allowedSlugs);
  const selected: string[] = [];
  const rawValues = Array.isArray(value) ? value : value ? [value] : [];

  for (const rawValue of rawValues.slice(0, 3)) {
    for (const candidate of rawValue.slice(0, 300).split(",")) {
      const slug = candidate.trim();

      if (allowed.has(slug) && !selected.includes(slug)) {
        selected.push(slug);
      }

      if (selected.length === 3) {
        return selected;
      }
    }
  }

  return selected;
}

function withSelectedDestinationSlugs(href: string, selectedSlugs: string[]) {
  const [pathname, query = ""] = href.split("?");
  const params = new URLSearchParams(query);

  if (selectedSlugs.length) {
    params.set("slugs", selectedSlugs.join(","));
  } else {
    params.delete("slugs");
  }

  return params.size ? `${pathname}?${params.toString()}` : pathname;
}

export function buildRealityCheckNextActions(
  recommendation: RealityCheckLinkResult,
  profile: RealityCheckLinkProfile,
  destinations: RealityCheckDestination[],
  selectedDestinationSlugs: string[] = [],
) {
  const selectedSlugs = getValidSelectedDestinationSlugs(
    selectedDestinationSlugs,
    destinations.map((destination) => destination.slug),
  );
  const preferredDestinationSlug = selectedSlugs[0];
  const preferredDestination = destinations.find(
    (destination) => destination.slug === preferredDestinationSlug,
  );

  return {
    compareHref: withSelectedDestinationSlugs(
      recommendation.compareCountriesHref,
      selectedSlugs,
    ),
    shortlistHref: withSelectedDestinationSlugs(
      recommendation.shortlistHref,
      selectedSlugs,
    ),
    costPlannerHref: localeHref("/cost-planner", {
      budget: profile.budget,
      destination: preferredDestinationSlug,
    }),
    scholarshipsHref: localeHref("/scholarships", {
      destination: preferredDestination?.name,
    }),
  };
}
