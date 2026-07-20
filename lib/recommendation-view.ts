import {
  getCountryTrackInsight,
  getDestinationResearchRoutes,
  getStudyTrack,
  type PrioritySlug,
  type StudyLevel,
  type StudyTrackSlug,
} from "@/lib/decision-data";
import { localeHref, type Locale } from "@/lib/locale";
import {
  getLocalizedFitBand,
  getLocalizedLevelLabel,
  getLocalizedPriorityLabel,
  getLocalizedSubjectLabel,
  getLocalizedTrackLabel,
  getLocalizedTrackShortLabel,
  getMainCopy,
} from "@/lib/main-copy";
import type { DestinationProfile } from "@/lib/site-data";
import { getUniversitiesForDestination } from "@/lib/university-data";
import {
  formatBdtCompact,
  getBudgetAssessment,
  getCountryResearch,
  getTuitionFact,
} from "@/lib/country-research";

export type StudyProfile = {
  budget: number;
  english?: "ready" | "booking" | "not-yet";
  funding?: "must-have" | "important" | "not-needed";
  level: StudyLevel;
  locale: Locale;
  priority: PrioritySlug;
  subject?: string;
  timeline?: "next-intake" | "six-months" | "planning";
  track: StudyTrackSlug;
};

export type RecommendationUniversity = {
  bandLabel: string;
  city: string;
  costLine: string;
  destinationSlug: string;
  fitReason: string;
  name: string;
  rankingLine: string;
  scholarshipLine: string;
  slug: string;
};

export type RecommendationCountry = {
  annualCostLine: string;
  budgetStatus: string;
  compareUniversitySlugs: string[];
  detailHref: string;
  familyBlock: {
    budget: string;
    caution: string;
    title: string;
  };
  fitBandLabel: string;
  name: string;
  nextStep: string;
  region: string;
  slug: string;
  universities: RecommendationUniversity[];
  whyFits: string;
};

export type RecommendationResult = {
  compareCountriesHref: string;
  countryCountLine: string;
  countries: RecommendationCountry[];
  profileLine: string;
  readiness: {
    items: string[];
    label: string;
    tone: "careful" | "ready" | "warning";
  };
  shortlistHref: string;
  surfacedBody: string;
  surfacedTitle: string;
};

function getReadinessGuidance(profile: StudyProfile) {
  const items: string[] = [];

  if (profile.funding === "must-have") {
    items.push("Do not pay application or offer deposits until a realistic funding route is documented.");
  } else if (profile.funding === "important") {
    items.push("Compare the plan both with and without scholarship support before committing family money.");
  }

  if (profile.english === "not-yet") {
    items.push("Make English-test preparation the first milestone before choosing a near intake.");
  } else if (profile.english === "booking") {
    items.push("Match the test date and expected result date against programme and scholarship deadlines.");
  }

  if (profile.timeline === "next-intake") {
    items.push("Treat every deadline as unverified until the current programme page confirms it.");
  } else if (profile.timeline === "six-months") {
    items.push("Use the next 6–12 months to close academic, English, funding, and document gaps in that order.");
  } else if (profile.timeline === "planning") {
    items.push("Use the extra time to validate programme fit and financial exposure before paying for applications.");
  }

  if (!items.length) {
    items.push("Validate programme availability and the full financial plan before choosing a route.");
  }

  const tone = profile.funding === "must-have" ||
    (profile.english === "not-yet" && profile.timeline === "next-intake")
    ? "warning" as const
    : profile.english === "ready" && profile.timeline !== "next-intake"
      ? "ready" as const
      : "careful" as const;

  const label = tone === "warning"
    ? "Resolve readiness blockers first"
    : tone === "ready"
      ? "Ready for evidence-led shortlisting"
      : "Build the missing evidence before committing";

  return { items, label, tone };
}

function getLocalizedCountryNextStep(
  locale: Locale,
  destinationName: string,
  budgetStatus: string,
  priorityLabel: string,
) {
  if (locale === "bn") {
    return `${destinationName} এখনই বাদ যাবে কি না, নাকি ${priorityLabel} ধরে আরেকটু দেখা উচিত, সেটা এই ${budgetStatus.toLowerCase()} অবস্থান থেকেই বিচার করুন।`;
  }

  return `From this ${budgetStatus.toLowerCase()} position, decide whether ${destinationName} deserves more time under your ${priorityLabel.toLowerCase()} priority.`;
}

function getLocalizedFamilyBlock(
  locale: Locale,
  destination: DestinationProfile,
  trackShortLabel: string,
) {
  if (locale === "bn") {
    return {
      title: `${destination.name} পরিবারকে এভাবে বোঝান`,
      budget:
        "বর্তমান প্রোগ্রাম ফি ও শহরভিত্তিক খরচ দিয়ে প্রথম বছরের BDT পরিকল্পনা তৈরি করুন; পার্ট-টাইম কাজকে সহায়তা ভাবুন, ভরসা নয়।",
      caution: `${trackShortLabel} ফিট হিসেবে ধরার আগে শহরভিত্তিক খরচ ও কাজের বর্তমান প্রমাণ যাচাই করুন।`,
    };
  }

  return {
    title: `How to explain ${destination.name} at home`,
    budget: "Build a first-year BDT plan from current fee and city-cost inputs, and treat part-time work as support, not rescue.",
    caution: `Do not treat this as a ${trackShortLabel.toLowerCase()} fit until current city-cost and work evidence is verified.`,
  };
}

function getLocalizedUniversityReviewPrompt(locale: Locale, universityName: string) {
  if (locale === "bn") {
    return `${universityName} চূড়ান্ত করার আগে অফিসিয়াল প্রোগ্রাম পেজে বিষয়, লেভেল, ইনটেক, প্রবেশের শর্ত ও ফি যাচাই করুন।`;
  }

  return `Before treating ${universityName} as a fit, confirm the subject, degree level, intake, entry requirements, and fee on its official programme page.`;
}

export function buildRecommendationResult(
  destinations: DestinationProfile[],
  profile: StudyProfile,
): RecommendationResult {
  const copy = getMainCopy(profile.locale);
  const researchRoutes = getDestinationResearchRoutes(
    destinations,
    profile.track,
    profile.priority,
    profile.budget,
    profile.level,
    profile.subject,
  );
  const selectedTrack = getStudyTrack(profile.track);
  const activeSubject = selectedTrack.subjectExamples.includes(profile.subject ?? "")
    ? profile.subject ?? ""
    : "";
  const trackLabel = getLocalizedTrackLabel(profile.track, profile.locale);
  const trackShortLabel = getLocalizedTrackShortLabel(profile.track, profile.locale);
  const priorityLabel = getLocalizedPriorityLabel(profile.priority, profile.locale);
  const subjectLabel = activeSubject
    ? getLocalizedSubjectLabel(activeSubject, profile.locale)
    : "";
  const readiness = getReadinessGuidance(profile);

  const countries = researchRoutes.map(({ destination }) => {
    const localizedInsight = getCountryTrackInsight(
      destination,
      profile.track,
      profile.priority,
      profile.level,
      activeSubject,
    );
    const fitBandLabel = getLocalizedFitBand(
      localizedInsight.fitBand,
      profile.locale,
    );
    const research = getCountryResearch(destination.slug);
    if (!research) {
      throw new Error(`Missing country research for ${destination.slug}`);
    }
    const assessment = getBudgetAssessment(
      destination.slug,
      profile.level,
      profile.budget,
    );
    const budgetStatus = assessment.label;
    const tuition = getTuitionFact(research, profile.level);
    const universities = getUniversitiesForDestination(destination.slug, profile.track)
      .slice(0, 2)
      .map((university) => ({
        bandLabel: getLocalizedFitBand(university.band, profile.locale),
        city: university.city,
        costLine:
          profile.locale === "bn"
            ? `প্রথম বছরের খরচ: ${university.totalCostLabel}`
            : `First-year cost: ${university.totalCostLabel}`,
        destinationSlug: destination.slug,
        fitReason: getLocalizedUniversityReviewPrompt(profile.locale, university.name),
        name: university.name,
        rankingLine:
          profile.locale === "bn"
            ? `র‌্যাঙ্কিং: ${university.rankingSnapshotLabel}`
            : `Ranking: ${university.rankingSnapshotLabel}`,
        scholarshipLine:
          profile.locale === "bn"
            ? `স্কলারশিপ: ${university.scholarshipRealityHeadline}`
            : `Scholarship: ${university.scholarshipRealityHeadline}`,
        slug: university.slug,
      }));

    return {
      annualCostLine:
        assessment.planningFloorBdt
          ? `Sourced planning floor: ${formatBdtCompact(assessment.planningFloorBdt)} before programme-specific charges and a family contingency.`
          : `Tuition: ${tuition.display} Living/funds: ${research.costs.living.display}`,
      budgetStatus,
      compareUniversitySlugs: universities.map((university) => university.slug),
      detailHref: localeHref(`/destinations/${destination.slug}`, {
        budget: profile.budget > 0 ? profile.budget : undefined,
        level: profile.level,
        priority: profile.priority,
        subject: activeSubject || undefined,
        track: profile.track,
      }),
      familyBlock: getLocalizedFamilyBlock(
        profile.locale,
        destination,
        trackShortLabel,
      ),
      fitBandLabel,
      name: destination.name,
      nextStep: getLocalizedCountryNextStep(
        profile.locale,
        destination.name,
        budgetStatus,
        priorityLabel,
      ),
      region: destination.region,
      slug: destination.slug,
      universities,
      whyFits: `${assessment.explanation} ${localizedInsight.summary}`,
    };
  });

  const compareCountriesHref = localeHref("/compare/countries", {
    budget: profile.budget > 0 ? profile.budget : undefined,
    level: profile.level,
    priority: profile.priority,
    subject: activeSubject || undefined,
    track: profile.track,
  });

  return {
    compareCountriesHref,
    countryCountLine:
      profile.locale === "bn"
        ? `এই স্ক্রিনে ${countries.length}টি লঞ্চ-দেশের গবেষণা পথ দেখছেন।`
        : `This screen shows ${countries.length} launch-country research lanes.`,
    countries,
    profileLine: `${getLocalizedLevelLabel(profile.level, profile.locale)} • ${trackLabel}${subjectLabel ? ` • ${subjectLabel}` : ""} • ${priorityLabel}`,
    readiness,
    shortlistHref: localeHref("/shortlist", {
      budget: profile.budget > 0 ? profile.budget : undefined,
      level: profile.level,
      priority: profile.priority,
      subject: activeSubject || undefined,
      track: profile.track,
    }),
    surfacedBody:
      profile.locale === "bn"
        ? "এটি ফিট স্কোর নয়: আগে প্রোগ্রাম, তারপর খরচ, এরপর স্কলারশিপ ও অফিসিয়াল নীতিমালা যাচাই করুন।"
        : "This is not a fit score: verify programme availability, then build the cost plan, then check scholarships and official policy.",
    surfacedTitle: copy.home.howItWorksTitle,
  };
}
