import {
  getCountryTrackInsight,
  getRankedDestinationMatches,
  getStudyTrack,
  type PrioritySlug,
  type StudyLevel,
  type StudyTrackSlug,
} from "@/lib/decision-data";
import { formatBDT, localeHref, type Locale } from "@/lib/locale";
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
  const copy = getMainCopy(locale);

  if (withinBudget) {
    return copy.common.insideBudget;
  }

  if (fitsBudget) {
    return copy.common.needsCarefulPlanning;
  }

  return copy.common.budgetStretch;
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
      ? `${destinationName} ${trackLabel} লেনের মধ্যে ${subjectLabel} এর জন্য ${fitBandLabel.toLowerCase()} দেখাচ্ছে।`
      : `${destinationName} ${trackLabel} লেনের মধ্যে ${fitBandLabel.toLowerCase()} দেখাচ্ছে।`;
  }

  return subjectLabel
    ? `${destinationName} looks like a ${fitBandLabel.toLowerCase()} for ${subjectLabel} within the ${trackLabel.toLowerCase()} lane.`
    : `${destinationName} looks like a ${fitBandLabel.toLowerCase()} within the ${trackLabel.toLowerCase()} lane.`;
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
      title: `${destination.name} বাসায় এভাবেই বোঝান`,
      budget: `প্রতি বছর মোটামুটি BDT ${formatBDT(destination.annualCostBDT.annualLow, locale)} - ${formatBDT(destination.annualCostBDT.annualHigh, locale)} ধরে কথা বলুন। পার্ট-টাইম কাজকে সাহায্য ভাবুন, ভরসা না।`,
      caution: `${trackShortLabel} এর জন্য ফিট ভালো লাগলেও শহরভিত্তিক খরচ আর কাজের বাস্তবতা আগে যাচাই করুন।`,
    };
  }

  return {
    title: `How to explain ${destination.name} at home`,
    budget: `Talk in a range of BDT ${formatBDT(destination.annualCostBDT.annualLow, locale)} - ${formatBDT(destination.annualCostBDT.annualHigh, locale)} a year and treat part-time work as support, not rescue.`,
    caution: `Even if the ${trackShortLabel.toLowerCase()} fit feels strong, verify city cost and work reality before anyone gets emotionally attached.`,
  };
}

function getLocalizedUniversityReason(
  locale: Locale,
  universityName: string,
  strongestSubject: string,
  bandLabel: string,
) {
  if (locale === "bn") {
    return `${universityName} ${strongestSubject} লেন্সে ${bandLabel.toLowerCase()} দেখাচ্ছে।`;
  }

  return `${universityName} looks like a ${bandLabel.toLowerCase()} when ${strongestSubject} is the real focus.`;
}

export function buildRecommendationResult(
  destinations: DestinationProfile[],
  profile: StudyProfile,
): RecommendationResult {
  const copy = getMainCopy(profile.locale);
  const ranked = getRankedDestinationMatches(
    destinations,
    profile.track,
    profile.priority,
    profile.budget,
    profile.level,
    profile.subject,
  ).slice(0, 3);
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

  const countries = ranked.map(({ destination, fitsBudget, withinBudget }) => {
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
        fitReason: getLocalizedUniversityReason(
          profile.locale,
          university.name,
          university.strongestSubjects[0] ?? trackShortLabel,
          getLocalizedFitBand(university.band, profile.locale),
        ),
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
          ? `বার্ষিক খরচ: BDT ${formatBDT(destination.annualCostBDT.annualLow, profile.locale)} - ${formatBDT(destination.annualCostBDT.annualHigh, profile.locale)}`
          : `Annual cost: BDT ${formatBDT(destination.annualCostBDT.annualLow, profile.locale)} - ${formatBDT(destination.annualCostBDT.annualHigh, profile.locale)}`,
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
    slugs: countries.map((country) => country.slug).join(","),
    subject: activeSubject || undefined,
    track: profile.track,
  });

  return {
    compareCountriesHref,
    countryCountLine:
      profile.locale === "bn"
        ? `এই স্ক্রিনেই ${countries.length}টি দেশের প্রথম উত্তর দেখছেন।`
        : `You can already see the first answer across ${countries.length} countries on this screen.`,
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
        ? `আগে ${trackShortLabel} ফিট দেখা হয়েছে, তারপর বাজেট, তারপর ${priorityLabel.toLowerCase()} লেন্স। তাই এই উত্তরটা ব্রোশিওরের মতো নয়, বাস্তব সিদ্ধান্তের মতো।`
        : `${trackShortLabel} fit came first, then budget, then the ${priorityLabel.toLowerCase()} lens. That keeps this answer closer to a real decision than a brochure headline.`,
    surfacedTitle: copy.home.howItWorksTitle,
  };
}
