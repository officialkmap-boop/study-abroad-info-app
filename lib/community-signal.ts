export type CommunitySignalTopic =
  | "academic-experience"
  | "administration-and-support"
  | "employment-expectations"
  | "financial-pressure"
  | "housing"
  | "student-life";

export type CommunityStance = "negative" | "mixed" | "positive";

export type CommunityObservation = {
  authorKey: string;
  community: string;
  engagement: number;
  firsthand: boolean;
  id: string;
  postedAt: string;
  relevant: boolean;
  stance: CommunityStance;
  topic: CommunitySignalTopic;
  url: string;
};

export type CommunitySignalStatus =
  | "limited-evidence"
  | "publishable-pattern"
  | "strong-pattern"
  | "withheld";

export type CommunitySignalResult = {
  communities: number;
  confidence: "limited" | "moderate" | "strong";
  distribution: null | Record<CommunityStance, number>;
  firsthandCount: number;
  observations: CommunityObservation[];
  sampleCount: number;
  status: CommunitySignalStatus;
  summaryLabel: "mixed" | "mostly-negative" | "mostly-positive" | "not-calculated";
  topic: CommunitySignalTopic;
  uniqueAuthors: number;
};

export type CommunityResearchSnapshot = {
  collectedCount: number;
  entityName: string;
  entitySlug: string;
  entityType: "country" | "university";
  methodVersion: string;
  observationEnd: string;
  observationStart: string;
  observations: CommunityObservation[];
  platforms: string[];
  researchedAt: string;
  sourceCorpusUrl: string;
};

const minimumPublishableSample = 5;
const minimumStrongSample = 12;

const officialOnlyFields = new Set([
  "admission-requirement",
  "application-deadline",
  "deposit",
  "legal-work-limit",
  "post-study-right",
  "refund-rule",
  "scholarship-value",
  "tuition",
  "visa-rule",
]);

function isValidDate(value: string) {
  return !Number.isNaN(new Date(value).getTime());
}

function roundToFive(value: number) {
  return Math.round(value / 5) * 5;
}

export function canCommunityEvidenceSupportField(field: string) {
  return !officialOnlyFields.has(field);
}

export function aggregateCommunitySignal(
  topic: CommunitySignalTopic,
  observations: CommunityObservation[],
): CommunitySignalResult {
  const seenIds = new Set<string>();
  const seenAuthors = new Set<string>();
  const qualified = observations
    .filter(
      (item) =>
        item.topic === topic &&
        item.relevant &&
        isValidDate(item.postedAt) &&
        /^https:\/\/(www\.)?reddit\.com\//i.test(item.url),
    )
    .sort((left, right) => right.postedAt.localeCompare(left.postedAt))
    .filter((item) => {
      if (seenIds.has(item.id) || seenAuthors.has(item.authorKey)) return false;
      seenIds.add(item.id);
      seenAuthors.add(item.authorKey);
      return true;
    });

  const communities = new Set(qualified.map((item) => item.community)).size;
  const sampleCount = qualified.length;
  const uniqueAuthors = seenAuthors.size;
  const firsthandCount = qualified.filter((item) => item.firsthand).length;

  const publishable =
    sampleCount >= minimumPublishableSample &&
    uniqueAuthors >= minimumPublishableSample &&
    communities >= 2;
  const strong =
    sampleCount >= minimumStrongSample && uniqueAuthors >= minimumStrongSample && communities >= 3;

  if (!publishable) {
    return {
      communities,
      confidence: "limited",
      distribution: null,
      firsthandCount,
      observations: qualified,
      sampleCount,
      status: sampleCount ? "limited-evidence" : "withheld",
      summaryLabel: "not-calculated",
      topic,
      uniqueAuthors,
    };
  }

  const counts: Record<CommunityStance, number> = {
    negative: qualified.filter((item) => item.stance === "negative").length,
    mixed: qualified.filter((item) => item.stance === "mixed").length,
    positive: qualified.filter((item) => item.stance === "positive").length,
  };
  const distribution = {
    negative: roundToFive((counts.negative / sampleCount) * 100),
    mixed: roundToFive((counts.mixed / sampleCount) * 100),
    positive: roundToFive((counts.positive / sampleCount) * 100),
  };
  const summaryLabel =
    counts.positive / sampleCount >= 0.6
      ? "mostly-positive"
      : counts.negative / sampleCount >= 0.6
        ? "mostly-negative"
        : "mixed";

  return {
    communities,
    confidence: strong ? "strong" : "moderate",
    distribution,
    firsthandCount,
    observations: qualified,
    sampleCount,
    status: strong ? "strong-pattern" : "publishable-pattern",
    summaryLabel,
    topic,
    uniqueAuthors,
  };
}

const germanySnapshot: CommunityResearchSnapshot = {
  collectedCount: 22,
  entityName: "Germany",
  entitySlug: "germany",
  entityType: "country",
  methodVersion: "community-signal-v1",
  observationEnd: "2026-07-20",
  observationStart: "2025-07-20",
  platforms: ["Reddit"],
  researchedAt: "2026-07-20",
  sourceCorpusUrl:
    "https://www.reddit.com/search/?q=international%20student%20Germany%20computer%20science%20masters",
  observations: [
    {
      authorKey: "author-cost-1",
      community: "r/studying_in_germany",
      engagement: 183,
      firsthand: false,
      id: "reddit-germany-cost-2027",
      postedAt: "2026-07-10",
      relevant: true,
      stance: "negative",
      topic: "financial-pressure",
      url: "https://www.reddit.com/r/studying_in_germany/comments/1usvdlq/",
    },
    {
      authorKey: "author-cost-2",
      community: "r/studyinGermany",
      engagement: 256,
      firsthand: false,
      id: "reddit-germany-financing-pressure",
      postedAt: "2026-07-01",
      relevant: true,
      stance: "negative",
      topic: "financial-pressure",
      url: "https://www.reddit.com/r/studyinGermany/comments/1ukl19a/",
    },
    {
      authorKey: "author-support-1",
      community: "r/studying_in_germany",
      engagement: 81,
      firsthand: false,
      id: "reddit-germany-asta-support",
      postedAt: "2026-07-09",
      relevant: true,
      stance: "mixed",
      topic: "administration-and-support",
      url: "https://www.reddit.com/r/studying_in_germany/comments/1urln7x/",
    },
    {
      authorKey: "author-admission-1",
      community: "r/studying_in_germany",
      engagement: 4,
      firsthand: true,
      id: "reddit-germany-application-overload",
      postedAt: "2025-09-01",
      relevant: true,
      stance: "mixed",
      topic: "administration-and-support",
      url: "https://www.reddit.com/r/studying_in_germany/comments/1n5u8f4/",
    },
  ],
};

export function getCommunityResearchSnapshot(
  entityType: CommunityResearchSnapshot["entityType"],
  entitySlug: string,
) {
  if (entityType === "country" && entitySlug === "germany") return germanySnapshot;
  return null;
}

