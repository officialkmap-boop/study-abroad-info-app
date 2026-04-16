export const UNIVERSITY_SHORTLIST_KEY = "study-abroad-university-shortlist";
export const UNIVERSITY_SHORTLIST_EVENT =
  "study-abroad-university-shortlist-change";
export const UNIVERSITY_SHORTLIST_LIMIT = 6;

export function parseUniversityShortlist(value: string | null | undefined) {
  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter((item): item is string => typeof item === "string" && item.length > 0)
      .slice(0, UNIVERSITY_SHORTLIST_LIMIT);
  } catch {
    return [];
  }
}

export function buildUniversityShortlist(
  current: string[],
  slug: string,
  mode: "add" | "remove",
) {
  if (mode === "remove") {
    return current.filter((item) => item !== slug);
  }

  if (current.includes(slug)) {
    return current;
  }

  return [...current, slug].slice(-UNIVERSITY_SHORTLIST_LIMIT);
}
