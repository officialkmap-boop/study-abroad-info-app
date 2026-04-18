export const UNIVERSITY_SHORTLIST_KEY = "study-abroad-university-shortlist";
export const UNIVERSITY_SHORTLIST_EVENT =
  "study-abroad-university-shortlist-change";
export const UNIVERSITY_SHORTLIST_LIMIT = 6;

export type UniversityShortlistStatus =
  | "apply"
  | "research-more"
  | "funding-dependent";

export type UniversityShortlistEntry = {
  slug: string;
  status: UniversityShortlistStatus;
};

export const universityShortlistStatusOptions: Array<{
  value: UniversityShortlistStatus;
  label: string;
  summary: string;
}> = [
  {
    value: "apply",
    label: "Apply",
    summary: "This looks strong enough to stay in the active application set, not just the reading list.",
  },
  {
    value: "research-more",
    label: "Research more",
    summary: "The university is still alive, but something about fit, city life, or subject proof needs another pass.",
  },
  {
    value: "funding-dependent",
    label: "Needs funding",
    summary: "This only stays realistic if scholarship, assistantship, or serious financial support changes the budget story.",
  },
];

const DEFAULT_UNIVERSITY_STATUS: UniversityShortlistStatus = "research-more";

export function parseUniversityShortlist(value: string | null | undefined) {
  return parseUniversityShortlistEntries(value).map((item) => item.slug);
}

export function parseUniversityShortlistEntries(value: string | null | undefined) {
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
            status: DEFAULT_UNIVERSITY_STATUS,
          } satisfies UniversityShortlistEntry;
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
              status === "apply" ||
              status === "funding-dependent"
                ? status
                : DEFAULT_UNIVERSITY_STATUS,
          } satisfies UniversityShortlistEntry;
        }

        return null;
      })
      .filter((item): item is UniversityShortlistEntry => Boolean(item))
      .slice(0, UNIVERSITY_SHORTLIST_LIMIT);
  } catch {
    return [];
  }
}

export function buildUniversityShortlist(
  current: UniversityShortlistEntry[],
  slug: string,
  mode: "add" | "remove",
) {
  if (mode === "remove") {
    return current.filter((item) => item.slug !== slug);
  }

  if (current.some((item) => item.slug === slug)) {
    return current;
  }

  return [...current, { slug, status: DEFAULT_UNIVERSITY_STATUS }].slice(
    -UNIVERSITY_SHORTLIST_LIMIT,
  );
}

export function updateUniversityShortlistStatus(
  current: UniversityShortlistEntry[],
  slug: string,
  status: UniversityShortlistStatus,
) {
  return current.map((item) => (item.slug === slug ? { ...item, status } : item));
}
