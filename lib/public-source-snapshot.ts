import type { ExternalSourceSnapshot } from "@/lib/external-source-snapshots";
import { evaluateFreshness } from "@/lib/fact-ledger";
import {
  buildSourceRegistry,
  canPublishSourceFact,
} from "@/lib/source-registry";

export type OfficialResearchRoute = {
  destinationName: string;
  id: string;
  label: string;
  lastCheckedAt: string;
  reviewStatus: "human-reviewed" | "research-only";
  topic: string;
  url: string;
};

// Static seed copy and automatically extracted excerpts are useful for internal
// review, but neither is a reviewed public fact. Public routes expose only a
// neutral prompt and the direct, current official source.
export function toPublicSourceSnapshot(
  snapshot: ExternalSourceSnapshot,
): ExternalSourceSnapshot {
  return {
    ...snapshot,
    pageTitle: snapshot.scrapedTitle || snapshot.pageTitle,
    scrapedSnippet: "",
    whyItMatters: `Use this current official source to verify ${snapshot.topic.toLowerCase()} for your own case.`,
    highlights: [
      "Open the official page to confirm the current requirements, eligibility, and timing.",
    ],
  };
}

// A successful URL check can help a student reach a primary source even while
// its content is waiting for editorial review. This DTO deliberately contains
// no extracted or seed claims. Changed, failed, or stale checks stay private.
export function toCheckedOfficialResearchRoute(
  snapshot: ExternalSourceSnapshot,
  now: Date = new Date(),
): OfficialResearchRoute | null {
  const [source] = buildSourceRegistry([snapshot]);

  if (
    !source ||
    snapshot.sourceType !== "Official" ||
    !snapshot.url.startsWith("https://") ||
    source.latestCheckStatus !== "ok" ||
    snapshot.changeState === "changed" ||
    snapshot.changeState === "check-failed" ||
    source.changeState === "changed" ||
    source.changeState === "check-failed"
  ) {
    return null;
  }

  const freshness = evaluateFreshness(source, now);
  if (freshness.status === "stale" || freshness.status === "needs-review") {
    return null;
  }

  const hasReviewedCurrentContent = Boolean(
    source.contentHash &&
      source.reviewedContentHash === source.contentHash &&
      canPublishSourceFact(source, now),
  );

  return {
    destinationName: snapshot.country,
    id: snapshot.id,
    label: snapshot.topic,
    lastCheckedAt: source.lastSuccessfulCheckAt,
    reviewStatus: hasReviewedCurrentContent
      ? "human-reviewed"
      : "research-only",
    topic: snapshot.topic,
    url: snapshot.url,
  };
}
