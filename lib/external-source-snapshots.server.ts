import "server-only";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import {
  buildSourceRegistry,
  buildSourceReviewQueue,
  canPublishSourceFact,
  summarizeSourceCoverage,
} from "@/lib/source-registry";
import { hasBlockedResponseSignal } from "@/lib/source-snapshot";
import {
  getLaunchDestinationProfiles,
  type DestinationProfile,
  type SourceRecord,
} from "@/lib/site-data";
import {
  getScholarshipSources,
  scholarshipSourceIds,
  type ScholarshipSource,
} from "@/lib/scholarship-sources";
import {
  getProgrammeSearchSources,
  programmeSearchSourceIds,
  type ProgrammeSearchSource,
} from "@/lib/programme-search-sources";
import {
  toCheckedOfficialResearchRoute,
  toPublicSourceSnapshot,
  type OfficialResearchRoute,
} from "@/lib/public-source-snapshot";
import {
  getSeedExternalSourceSnapshots,
  type ExternalSourceSnapshot,
  type ScrapeArtifact,
} from "@/lib/external-source-snapshots";

const scrapedSnapshotsPath = path.resolve(
  process.cwd(),
  "data",
  "external-source-snapshots.scraped.json",
);

const destinationCountryNames: Record<DestinationProfile["slug"], string> = {
  germany: "Germany",
  canada: "Canada",
  uk: "United Kingdom",
  australia: "Australia",
  usa: "United States",
  "south-korea": "South Korea",
  sweden: "Sweden",
  japan: "Japan",
  china: "China",
};

function readScrapeArtifact(): ScrapeArtifact | null {
  if (!existsSync(scrapedSnapshotsPath)) {
    return null;
  }

  try {
    return JSON.parse(readFileSync(scrapedSnapshotsPath, "utf8")) as ScrapeArtifact;
  } catch {
    return null;
  }
}

function mergeScrapedSnapshotData() {
  const artifact = readScrapeArtifact();
  const seedExternalSourceSnapshots = getSeedExternalSourceSnapshots();

  if (!artifact) {
    return seedExternalSourceSnapshots;
  }

  const scrapedById = new Map(artifact.results.map((result) => [result.id, result]));

  return seedExternalSourceSnapshots.map((snapshot) => {
    const scraped = scrapedById.get(snapshot.id);
    if (!scraped) {
      return snapshot;
    }

    const responseWasBlocked = hasBlockedResponseSignal(
      `${scraped.title} ${scraped.description} ${scraped.snippet}`,
    );
    const scrapeStatus = responseWasBlocked ? "error" : scraped.status;
    const changeState = responseWasBlocked ? "check-failed" : scraped.changeState;
    const hasReviewedCurrentContent =
      scrapeStatus === "ok" &&
      scraped.contentHash &&
      scraped.reviewedContentHash === scraped.contentHash;
    const effectiveChangeState = hasReviewedCurrentContent
      ? "unchanged"
      : changeState;
    const hasUnreviewedChange = effectiveChangeState === "changed";

    return {
      ...snapshot,
      scrapeStatus,
      // A changed fetch is evidence for an operator, not an automatic public update.
      // Keep the previously published source copy until the new version is reviewed.
      scrapedTitle: hasUnreviewedChange
        ? snapshot.pageTitle
        : scraped.title || snapshot.pageTitle,
      scrapedDescription: hasUnreviewedChange ? "" : scraped.description || "",
      scrapedSnippet: hasUnreviewedChange ? "" : scraped.snippet || "",
      latestScrapeGeneratedAt: artifact.generatedAt,
      contentHash: scraped.contentHash,
      previousContentHash: scraped.previousContentHash,
      reviewedContentHash: scraped.reviewedContentHash,
      reviewedAt: scraped.reviewedAt,
      changeState: effectiveChangeState,
      ...(scrapeStatus === "ok" && !hasUnreviewedChange
        ? { lastScrapedAt: artifact.generatedAt }
        : {}),
    } satisfies ExternalSourceSnapshot;
  });
}

export function getExternalSourceSnapshots() {
  return mergeScrapedSnapshotData();
}

export function getSourceRegistry() {
  return buildSourceRegistry(getExternalSourceSnapshots());
}

export function getSourceCoverage() {
  return summarizeSourceCoverage(getSourceRegistry());
}

export function getSourceReviewQueue() {
  return buildSourceReviewQueue(getSourceRegistry());
}

export function getExternalSourceSnapshotsForDestination(
  destinationSlug: DestinationProfile["slug"],
) {
  const country = destinationCountryNames[destinationSlug];

  if (!country) {
    return [];
  }

  return getExternalSourceSnapshots().filter((snapshot) => snapshot.country === country);
}

function canPublishSnapshot(snapshot: ExternalSourceSnapshot) {
  const [source] = buildSourceRegistry([snapshot]);

  return Boolean(source) && canPublishSourceFact(source);
}

function isLaunchDestinationSource(snapshot: ExternalSourceSnapshot) {
  const launchCountries = new Set(
    getLaunchDestinationProfiles().map(
      (destination) => destinationCountryNames[destination.slug],
    ),
  );

  return launchCountries.has(snapshot.country);
}

function getLaunchExternalSourceSnapshots() {
  return getExternalSourceSnapshots().filter(isLaunchDestinationSource);
}

export function getPublishedExternalSourceSnapshotsForDestination(
  destinationSlug: DestinationProfile["slug"],
) {
  return getExternalSourceSnapshotsForDestination(destinationSlug)
    .filter(canPublishSnapshot)
    .map(toPublicSourceSnapshot);
}

export function getPublishedExternalSourceSnapshots() {
  return getLaunchExternalSourceSnapshots()
    .filter(canPublishSnapshot)
    .map(toPublicSourceSnapshot);
}

function toCheckedResearchRoutes(snapshots: ExternalSourceSnapshot[]) {
  return snapshots
    .map((snapshot) => toCheckedOfficialResearchRoute(snapshot))
    .filter((route): route is OfficialResearchRoute => Boolean(route));
}

export function getCheckedOfficialResearchRoutes() {
  return toCheckedResearchRoutes(getLaunchExternalSourceSnapshots());
}

export function getCheckedOfficialResearchRoutesForDestination(
  destinationSlug: DestinationProfile["slug"],
) {
  return toCheckedResearchRoutes(
    getExternalSourceSnapshotsForDestination(destinationSlug),
  );
}

export function getCheckedScholarshipResearchRoutes(
  destinationOrder?: string[],
) {
  const destinationRanks = new Map(
    destinationOrder?.map((destination, index) => [destination, index]) ?? [],
  );

  return getCheckedOfficialResearchRoutes()
    .filter((route) => scholarshipSourceIds.has(route.id))
    .sort(
      (left, right) =>
        (destinationRanks.get(left.destinationName) ?? Number.MAX_SAFE_INTEGER) -
        (destinationRanks.get(right.destinationName) ?? Number.MAX_SAFE_INTEGER),
    );
}

export function getCheckedScholarshipResearchRoutesForDestination(
  destinationSlug: DestinationProfile["slug"],
) {
  return getCheckedOfficialResearchRoutesForDestination(destinationSlug).filter(
    (route) => scholarshipSourceIds.has(route.id),
  );
}

export function getCheckedProgrammeSearchRoutesForDestination(
  destinationSlug: DestinationProfile["slug"],
) {
  return getCheckedOfficialResearchRoutesForDestination(destinationSlug).filter(
    (route) => programmeSearchSourceIds.has(route.id),
  );
}

export function getPublishedScholarshipSources(
  destinationOrder?: string[],
): ScholarshipSource[] {
  return getScholarshipSources(
    getPublishedExternalSourceSnapshots(),
    destinationOrder,
  );
}

export function getPublishedScholarshipSourcesForDestination(
  destinationSlug: DestinationProfile["slug"],
) {
  const country = destinationCountryNames[destinationSlug];

  return country
    ? getPublishedScholarshipSources().filter(
        (source) => source.destinationName === country,
      )
    : [];
}

export function getPublishedProgrammeSearchSourcesForDestination(
  destinationSlug: DestinationProfile["slug"],
): ProgrammeSearchSource[] {
  return getProgrammeSearchSources(
    getPublishedExternalSourceSnapshotsForDestination(destinationSlug),
  );
}

export function getLaunchSourceCoverage() {
  return summarizeSourceCoverage(
    buildSourceRegistry(getLaunchExternalSourceSnapshots()),
  );
}

export function getLaunchSourceReviewQueue() {
  return buildSourceReviewQueue(
    buildSourceRegistry(getLaunchExternalSourceSnapshots()),
  );
}

function dedupeSourceCards(cards: SourceRecord[]) {
  const seen = new Set<string>();

  return cards.filter((card) => {
    if (seen.has(card.url)) {
      return false;
    }

    seen.add(card.url);
    return true;
  });
}

export function getOfficialSourceCardsForDestination(
  destinationSlug: DestinationProfile["slug"],
) {
  const snapshots = getPublishedExternalSourceSnapshotsForDestination(destinationSlug);

  return dedupeSourceCards(
    snapshots.map((snapshot) => ({
      label: snapshot.scrapedTitle || snapshot.pageTitle,
      url: snapshot.url,
      type: "Official" as const,
      note: snapshot.scrapedDescription || snapshot.whyItMatters,
      lastVerifiedAt: snapshot.lastScrapedAt,
    })),
  );
}

export function getExternalSourceScrapeArtifact() {
  return readScrapeArtifact();
}
