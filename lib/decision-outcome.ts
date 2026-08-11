import type {
  RecommendationResult,
  StudyProfile,
} from "@/lib/recommendation-view";

export type DecisionVerdict = "proceed" | "prepare" | "pause" | "evidence";

export type DecisionOutcome = {
  verdict: DecisionVerdict;
  preferredCountrySlug: string | null;
  blockerItems: string[];
};

/**
 * Converts the existing evidence output into a decision state without inventing
 * a fit score. A country is only preferred when its sourced planning floor is
 * plausible; otherwise the result explains what must change or be verified.
 */
export function buildDecisionOutcome(
  recommendation: RecommendationResult,
  profile: StudyProfile,
): DecisionOutcome {
  const plausibleCountry = recommendation.countries.find(
    (country) => country.budgetStatus === "Plausible for deeper research",
  );
  const hasFundingGap = recommendation.countries.some(
    (country) => country.budgetStatus === "Funding gap likely",
  );
  const hasProgrammeUnknown = recommendation.countries.some(
    (country) => country.budgetStatus === "Programme quote required",
  );
  const blockerItems = [...recommendation.readiness.items];

  if (profile.funding === "must-have") {
    blockerItems.unshift(
      "Confirm a named scholarship or other funding source before treating any route as affordable.",
    );
  }

  if (!plausibleCountry && hasFundingGap) {
    return {
      verdict: "pause",
      preferredCountrySlug: null,
      blockerItems,
    };
  }

  if (!plausibleCountry && hasProgrammeUnknown) {
    return {
      verdict: "evidence",
      preferredCountrySlug: null,
      blockerItems,
    };
  }

  if (!plausibleCountry) {
    return {
      verdict: "evidence",
      preferredCountrySlug: null,
      blockerItems,
    };
  }

  if (
    recommendation.readiness.tone === "warning" ||
    profile.funding === "must-have"
  ) {
    return {
      verdict: "prepare",
      preferredCountrySlug: plausibleCountry?.slug ?? null,
      blockerItems,
    };
  }

  return {
    verdict: "proceed",
    preferredCountrySlug: plausibleCountry?.slug ?? null,
    blockerItems,
  };
}
