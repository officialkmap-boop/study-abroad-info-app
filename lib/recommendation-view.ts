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

export type StudyProfile = {
  budget: number;
  level: StudyLevel;
  locale: Locale;
  priority: PrioritySlug;
  subject?: string;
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
  shortlistHref: string;
  surfacedBody: string;
  surfacedTitle: string;
};

function getBudgetStatus(
  locale: Locale,
  fitsBudget: boolean,
  withinBudget: boolean,
) {
  void fitsBudget;
  void withinBudget;
  return locale === "bn" ? "খরচের পরিকল্পনা দরকার" : "Cost plan required";
}

function getLocalizedCountryReason(
  locale: Locale,
  destinationName: string,
  fitBandLabel: string,
  trackLabel: string,
  subjectLabel: string,
) {
  if (locale === "bn") {
    return subjectLabel
      ? `${destinationName} নিয়ে সিদ্ধান্তের আগে ${subjectLabel} প্রোগ্রাম, খরচ, স্কলারশিপ ও অফিসিয়াল নীতিমালা যাচাই করুন।`
      : `${destinationName} নিয়ে সিদ্ধান্তের আগে বর্তমান প্রোগ্রাম, খরচ, স্কলারশিপ ও অফিসিয়াল নীতিমালা যাচাই করুন।`;
  }

  void fitBandLabel;
  void trackLabel;
  return subjectLabel
    ? `Before treating ${destinationName} as a ${subjectLabel} option, review current programme, cost, scholarship, and official-policy evidence.`
    : `Before treating ${destinationName} as an option, review current programme, cost, scholarship, and official-policy evidence.`;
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

  const countries = researchRoutes.map(({ destination, fitsBudget, withinBudget }) => {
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
        profile.locale === "bn"
          ? "খরচের পরিকল্পনা: বর্তমান ফি ও শহরভিত্তিক খরচ দিয়ে তৈরি করুন"
          : "Cost plan: build one from current fee and city-cost inputs",
      budgetStatus: getBudgetStatus(profile.locale, fitsBudget, withinBudget),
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
        getBudgetStatus(profile.locale, fitsBudget, withinBudget),
        priorityLabel,
      ),
      region: destination.region,
      slug: destination.slug,
      universities,
      whyFits: getLocalizedCountryReason(
        profile.locale,
        destination.name,
        fitBandLabel,
        trackLabel,
        subjectLabel,
      ),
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
