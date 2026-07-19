export type SourceAuthority =
  | "government"
  | "university"
  | "scholarship-owner"
  | "official-destination"
  | "community";

export type RefreshRisk = "critical" | "high" | "standard" | "evergreen";

export type LatestCheckStatus = "ok" | "http-403" | "http-404" | "error" | "pending";

export type FreshnessStatus = "verified" | "due" | "stale" | "needs-review";

export type SourceFact = {
  id: string;
  authority: SourceAuthority;
  country: string;
  lastSuccessfulCheckAt: string;
  latestCheckAt: string;
  latestCheckStatus: LatestCheckStatus;
  refreshRisk: RefreshRisk;
  topic: string;
  url: string;
};

export type FreshnessResult = {
  canSupportPublicFact: boolean;
  dueAt: string;
  lastVerifiedAt: string;
  status: FreshnessStatus;
};

export type CoverageSummary = {
  due: number;
  needsReview: number;
  readyForPublicUse: boolean;
  stale: number;
  total: number;
  verified: number;
};

const refreshPolicies: Record<RefreshRisk, { maxAgeDays: number; dueAfterDays: number }> = {
  critical: { maxAgeDays: 7, dueAfterDays: 5 },
  high: { maxAgeDays: 30, dueAfterDays: 24 },
  standard: { maxAgeDays: 60, dueAfterDays: 48 },
  evergreen: { maxAgeDays: 180, dueAfterDays: 144 },
};

const millisecondsPerDay = 24 * 60 * 60 * 1000;

function toDate(value: string) {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function addDays(value: Date, days: number) {
  return new Date(value.getTime() + days * millisecondsPerDay);
}

export function getRefreshPolicy(refreshRisk: RefreshRisk) {
  return refreshPolicies[refreshRisk];
}

export function evaluateFreshness(
  source: SourceFact,
  now: Date = new Date(),
): FreshnessResult {
  const lastSuccessfulCheck = toDate(source.lastSuccessfulCheckAt);
  const policy = getRefreshPolicy(source.refreshRisk);

  if (!lastSuccessfulCheck || source.latestCheckStatus !== "ok") {
    return {
      canSupportPublicFact: false,
      dueAt: lastSuccessfulCheck
        ? addDays(lastSuccessfulCheck, policy.maxAgeDays).toISOString()
        : source.latestCheckAt,
      lastVerifiedAt: source.lastSuccessfulCheckAt,
      status: "needs-review",
    };
  }

  const ageInDays = (now.getTime() - lastSuccessfulCheck.getTime()) / millisecondsPerDay;
  const dueAt = addDays(lastSuccessfulCheck, policy.maxAgeDays).toISOString();

  if (ageInDays > policy.maxAgeDays) {
    return {
      canSupportPublicFact: false,
      dueAt,
      lastVerifiedAt: source.lastSuccessfulCheckAt,
      status: "stale",
    };
  }

  if (ageInDays >= policy.dueAfterDays) {
    return {
      canSupportPublicFact: true,
      dueAt,
      lastVerifiedAt: source.lastSuccessfulCheckAt,
      status: "due",
    };
  }

  return {
    canSupportPublicFact: true,
    dueAt,
    lastVerifiedAt: source.lastSuccessfulCheckAt,
    status: "verified",
  };
}

export function summarizeCoverage(
  sources: SourceFact[],
  now: Date = new Date(),
): CoverageSummary {
  const results = sources.map((source) => evaluateFreshness(source, now));
  const count = (status: FreshnessStatus) =>
    results.filter((result) => result.status === status).length;

  return {
    due: count("due"),
    needsReview: count("needs-review"),
    readyForPublicUse: results.every((result) => result.canSupportPublicFact),
    stale: count("stale"),
    total: results.length,
    verified: count("verified"),
  };
}
