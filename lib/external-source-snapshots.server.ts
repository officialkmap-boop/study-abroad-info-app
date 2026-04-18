import "server-only";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { DestinationProfile, SourceRecord } from "@/lib/site-data";
import {
  getExternalSourceSnapshots as getSeedExternalSourceSnapshots,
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

    return {
      ...snapshot,
      scrapeStatus: scraped.status,
      scrapedTitle: scraped.title || snapshot.pageTitle,
      scrapedDescription: scraped.description || "",
      scrapedSnippet: scraped.snippet || "",
      latestScrapeGeneratedAt: artifact.generatedAt,
      lastScrapedAt: artifact.generatedAt,
    } satisfies ExternalSourceSnapshot;
  });
}

export function getExternalSourceSnapshots() {
  return mergeScrapedSnapshotData();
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
  const snapshots = getExternalSourceSnapshotsForDestination(destinationSlug);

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
