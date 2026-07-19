import type { DestinationProfile } from "@/lib/site-data";

type DestinationReference = Pick<DestinationProfile, "name" | "slug">;

const aliasesBySlug: Record<string, RegExp[]> = {
  germany: [/\bgermany\b/i],
  canada: [/\bcanada\b/i],
  uk: [/\bunited kingdom\b/i, /\bUK\b/],
  australia: [/\baustralia\b/i],
  usa: [/\bunited states\b/i, /\bUSA\b/, /\bU\.S\.\b/],
};

// The advisor can route research for a destination the student names, but it
// must not infer a country recommendation from unreviewed profile heuristics.
export function getExplicitAdvisorDestinations<T extends DestinationReference>(
  question: string,
  destinations: T[],
) {
  return destinations.filter((destination) =>
    (aliasesBySlug[destination.slug] ?? [new RegExp(`\\b${destination.name}\\b`, "i")]).some(
      (pattern) => pattern.test(question),
    ),
  );
}
