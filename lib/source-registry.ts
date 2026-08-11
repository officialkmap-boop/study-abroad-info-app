import {
  evaluateFreshness,
  summarizeCoverage,
  type CoverageSummary,
  type FreshnessStatus,
  type LatestCheckStatus,
  type RefreshRisk,
  type SourceAuthority,
  type SourceFact,
} from "@/lib/fact-ledger";
import type { ExternalSourceSnapshot } from "@/lib/external-source-snapshots";

export type RegisteredSource = SourceFact & {
  changeState?: "initial" | "unchanged" | "changed" | "check-failed";
  contentHash?: string;
  highlights: string[];
  pageTitle: string;
  reviewedAt?: string;
  reviewedContentHash?: string;
  whyItMatters: string;
};

export type SourceReviewItem = RegisteredSource & {
  action: string;
  dueAt: string;
  status: FreshnessStatus;
};

const policyTerms = ["visa", "permit", "work rule", "work restriction", "graduate visa"];
const highRiskTerms = ["fee", "cost", "tuition", "scholarship", "funding", "admission", "deadline"];

function getRefreshRisk(topic: string): RefreshRisk {
  const normalizedTopic = topic.toLowerCase();

  if (policyTerms.some((term) => normalizedTopic.includes(term))) {
    return "critical";
  }

  if (highRiskTerms.some((term) => normalizedTopic.includes(term))) {
    return "high";
  }

  return "standard";
}

function getAuthority(url: string): SourceAuthority {
  const normalizedUrl = url.toLowerCase();

  if (
    normalizedUrl.includes(".gov") ||
    normalizedUrl.includes("make-it-in-germany") ||
    normalizedUrl.includes("migrationsverket") ||
    normalizedUrl.includes("homeaffairs.gov") ||
    normalizedUrl.includes("canada.ca")
  ) {
    return "government";
  }

  if (normalizedUrl.includes("daad") || normalizedUrl.includes("scholarship")) {
    return "scholarship-owner";
  }

  return "official-destination";
}

function getLatestCheckStatus(status?: string): LatestCheckStatus {
  if (status === "ok" || status === "http-403" || status === "http-404" || status === "error") {
    return status;
  }

  return "pending";
}

function getEffectiveChangeState(snapshot: ExternalSourceSnapshot) {
  if (snapshot.scrapeStatus === "ok" && snapshot.contentHash) {
    if (snapshot.reviewedContentHash === snapshot.contentHash) {
      return "unchanged" as const;
    }

    return snapshot.reviewedContentHash ? "changed" : "initial";
  }

  return snapshot.changeState;
}

function reviewAction(
  status: FreshnessStatus,
  changeState?: RegisteredSource["changeState"],
) {
  if (changeState === "initial") {
    return "No reviewed baseline exists for this source. Review the official content before it can support a public fact.";
  }

  if (changeState === "changed") {
    return "Source content changed. Compare the new snapshot and approve or reject each affected claim.";
  }

  if (status === "needs-review") {
    return "Latest fetch failed or has not completed. Confirm the source before publishing a new claim.";
  }

  if (status === "stale") {
    return "The verification window expired. Recheck the official source before relying on this fact.";
  }

  return "Verification is due soon. Refresh this source in the next scheduled run.";
}

function reviewPriority(status: FreshnessStatus) {
  if (status === "needs-review") return 0;
  if (status === "stale") return 1;
  if (status === "due") return 2;
  return 3;
}

export function buildSourceRegistry(
  snapshots: ExternalSourceSnapshot[],
): RegisteredSource[] {
  return snapshots.map((snapshot) => ({
    authority: getAuthority(snapshot.url),
    changeState: getEffectiveChangeState(snapshot),
    country: snapshot.country,
    contentHash: snapshot.contentHash,
    highlights: snapshot.highlights,
    id: snapshot.id,
    lastSuccessfulCheckAt: snapshot.lastScrapedAt,
    latestCheckAt: snapshot.latestScrapeGeneratedAt ?? snapshot.lastScrapedAt,
    latestCheckStatus: getLatestCheckStatus(snapshot.scrapeStatus),
    pageTitle: snapshot.scrapedTitle || snapshot.pageTitle,
    reviewedAt: snapshot.reviewedAt,
    reviewedContentHash: snapshot.reviewedContentHash,
    refreshRisk: getRefreshRisk(snapshot.topic),
    topic: snapshot.topic,
    url: snapshot.url,
    whyItMatters: snapshot.whyItMatters,
  }));
}

export function buildSourceReviewQueue(
  sources: RegisteredSource[],
  now: Date = new Date(),
): SourceReviewItem[] {
  return sources
    .map((source) => {
      const freshness = evaluateFreshness(source, now);
      const status: FreshnessStatus =
        source.changeState === "changed" || source.changeState === "initial"
          ? "needs-review"
          : freshness.status;

      return {
        ...source,
        action: reviewAction(status, source.changeState),
        dueAt: freshness.dueAt,
        status,
      };
    })
    .filter((source) => source.status !== "verified")
    .sort((left, right) => reviewPriority(left.status) - reviewPriority(right.status));
}

export function canPublishSourceFact(
  source: RegisteredSource,
  now: Date = new Date(),
) {
  return source.changeState !== "changed" &&
    source.changeState !== "initial" &&
    evaluateFreshness(source, now).canSupportPublicFact;
}

export function summarizeSourceCoverage(
  sources: RegisteredSource[],
  now: Date = new Date(),
): CoverageSummary {
  return summarizeCoverage(
    sources.map((source) =>
      source.changeState === "changed" || source.changeState === "initial"
        ? { ...source, latestCheckStatus: "pending" as const }
        : source,
    ),
    now,
  );
}
