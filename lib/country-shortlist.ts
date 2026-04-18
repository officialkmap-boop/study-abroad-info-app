export const COUNTRY_SHORTLIST_KEY = "study-abroad-country-shortlist";
export const COUNTRY_SHORTLIST_EVENT = "study-abroad-country-shortlist-change";
export const COUNTRY_SHORTLIST_LIMIT = 5;

export type CountryShortlistStatus =
  | "serious"
  | "backup"
  | "scholarship-dependent";

export type CountryShortlistEntry = {
  slug: string;
  status: CountryShortlistStatus;
};

export const countryShortlistStatusOptions: Array<{
  value: CountryShortlistStatus;
  label: string;
  summary: string;
}> = [
  {
    value: "serious",
    label: "Serious contender",
    summary: "This country still feels realistic enough to defend in a family discussion right now.",
  },
  {
    value: "backup",
    label: "Backup option",
    summary: "Keep this alive in case the stronger options become too expensive, too competitive, or too risky.",
  },
  {
    value: "scholarship-dependent",
    label: "Needs scholarship",
    summary: "This only works if meaningful scholarship or funding support lands, not from budget alone.",
  },
];

const DEFAULT_COUNTRY_STATUS: CountryShortlistStatus = "serious";

export function parseCountryShortlist(value: string | null | undefined) {
  return parseCountryShortlistEntries(value).map((item) => item.slug);
}

export function parseCountryShortlistEntries(value: string | null | undefined) {
  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .map((item) => {
        if (typeof item === "string" && item.length > 0) {
          return {
            slug: item,
            status: DEFAULT_COUNTRY_STATUS,
          } satisfies CountryShortlistEntry;
        }

        if (
          item &&
          typeof item === "object" &&
          typeof item.slug === "string" &&
          item.slug.length > 0
        ) {
          const status = item.status;

          return {
            slug: item.slug,
            status:
              status === "backup" || status === "scholarship-dependent"
                ? status
                : DEFAULT_COUNTRY_STATUS,
          } satisfies CountryShortlistEntry;
        }

        return null;
      })
      .filter((item): item is CountryShortlistEntry => Boolean(item))
      .slice(0, COUNTRY_SHORTLIST_LIMIT);
  } catch {
    return [];
  }
}

export function buildCountryShortlist(
  current: CountryShortlistEntry[],
  slug: string,
  mode: "add" | "remove",
) {
  if (mode === "remove") {
    return current.filter((item) => item.slug !== slug);
  }

  if (current.some((item) => item.slug === slug)) {
    return current;
  }

  return [...current, { slug, status: DEFAULT_COUNTRY_STATUS }].slice(
    -COUNTRY_SHORTLIST_LIMIT,
  );
}

export function updateCountryShortlistStatus(
  current: CountryShortlistEntry[],
  slug: string,
  status: CountryShortlistStatus,
) {
  return current.map((item) => (item.slug === slug ? { ...item, status } : item));
}
