import assert from "node:assert/strict";
import test from "node:test";
import {
  buildSourceRegistry,
  buildSourceReviewQueue,
  canPublishSourceFact,
  summarizeSourceCoverage,
} from "@/lib/source-registry";

test("source registry assigns tighter freshness to visa and work-rule sources", () => {
  const sources = buildSourceRegistry([
    {
      country: "United Kingdom",
      id: "uk-visa",
      lastScrapedAt: "2026-07-18T00:00:00.000Z",
      pageTitle: "Student visa overview",
      sourceType: "Official",
      topic: "Student visa financial requirement",
      url: "https://example.gov/uk-visa",
      whyItMatters: "Financial proof changes matter.",
      highlights: [],
      scrapeStatus: "ok",
    },
    {
      country: "Sweden",
      id: "se-fees",
      lastScrapedAt: "2026-07-18T00:00:00.000Z",
      pageTitle: "Fees and costs",
      sourceType: "Official",
      topic: "Fees and monthly living budget",
      url: "https://example.gov/se-fees",
      whyItMatters: "Budget planning.",
      highlights: [],
      scrapeStatus: "ok",
    },
  ]);

  assert.equal(sources[0].refreshRisk, "critical");
  assert.equal(sources[1].refreshRisk, "high");
});

test("review queue prioritises a failed source above an otherwise current one", () => {
  const queue = buildSourceReviewQueue(
    buildSourceRegistry([
      {
        country: "Germany",
        id: "de-daad",
        lastScrapedAt: "2026-07-18T00:00:00.000Z",
        pageTitle: "DAAD side jobs",
        sourceType: "Official",
        topic: "Student work rules",
        url: "https://example.org/de-work",
        whyItMatters: "Work rules.",
        highlights: [],
        scrapeStatus: "http-403",
        latestScrapeGeneratedAt: "2026-07-19T00:00:00.000Z",
      },
      {
        country: "Australia",
        id: "au-visa",
        lastScrapedAt: "2026-07-18T00:00:00.000Z",
        pageTitle: "Student visa",
        sourceType: "Official",
        topic: "Student visa requirement",
        url: "https://example.org/au-visa",
        whyItMatters: "Visa rules.",
        highlights: [],
        scrapeStatus: "ok",
      },
    ]),
    new Date("2026-07-19T00:00:00.000Z"),
  );

  assert.equal(queue[0].id, "de-daad");
  assert.equal(queue[0].status, "needs-review");
  assert.match(queue[0].action, /failed/i);
});

test("a successfully fetched source with changed content still enters review", () => {
  const queue = buildSourceReviewQueue(
    buildSourceRegistry([
      {
        country: "Canada",
        id: "ca-work",
        lastScrapedAt: "2026-07-19T00:00:00.000Z",
        pageTitle: "Work off campus",
        sourceType: "Official",
        topic: "Student work rules",
        url: "https://example.org/ca-work",
        whyItMatters: "Work rules.",
        highlights: [],
        scrapeStatus: "ok",
        changeState: "changed",
      },
    ]),
    new Date("2026-07-19T00:00:00.000Z"),
  );

  assert.equal(queue[0].status, "needs-review");
  assert.match(queue[0].action, /changed/i);
});

test("changed source content is excluded from public-ready coverage until reviewed", () => {
  const coverage = summarizeSourceCoverage(
    buildSourceRegistry([
      {
        country: "Canada",
        id: "ca-work",
        lastScrapedAt: "2026-07-19T00:00:00.000Z",
        pageTitle: "Work off campus",
        sourceType: "Official",
        topic: "Student work rules",
        url: "https://example.org/ca-work",
        whyItMatters: "Work rules.",
        highlights: [],
        scrapeStatus: "ok",
        changeState: "changed",
      },
    ]),
    new Date("2026-07-19T00:00:00.000Z"),
  );

  assert.equal(coverage.verified, 0);
  assert.equal(coverage.needsReview, 1);
  assert.equal(coverage.readyForPublicUse, false);
});

test("failed, changed, and unreviewed initial checks cannot support public facts", () => {
  const [failed, changed, initial, current] = buildSourceRegistry([
    {
      country: "Germany",
      id: "de-work",
      lastScrapedAt: "2026-07-18T00:00:00.000Z",
      pageTitle: "Study and work",
      sourceType: "Official",
      topic: "Student work rules",
      url: "https://example.org/de-work",
      whyItMatters: "Work rules.",
      highlights: [],
      scrapeStatus: "error",
    },
    {
      country: "Canada",
      id: "ca-work",
      lastScrapedAt: "2026-07-18T00:00:00.000Z",
      pageTitle: "Work off campus",
      sourceType: "Official",
      topic: "Student work rules",
      url: "https://example.org/ca-work",
      whyItMatters: "Work rules.",
      highlights: [],
      scrapeStatus: "ok",
      changeState: "changed",
    },
    {
      country: "United States",
      id: "us-research",
      lastScrapedAt: "2026-07-18T00:00:00.000Z",
      pageTitle: "Research your options",
      sourceType: "Official",
      topic: "Programme research",
      url: "https://example.org/us-research",
      whyItMatters: "Programme research.",
      highlights: [],
      scrapeStatus: "ok",
      changeState: "initial",
    },
    {
      country: "United Kingdom",
      id: "uk-visa",
      lastScrapedAt: "2026-07-18T00:00:00.000Z",
      pageTitle: "Student visa",
      sourceType: "Official",
      topic: "Student visa rules",
      url: "https://example.org/uk-visa",
      whyItMatters: "Visa rules.",
      highlights: [],
      scrapeStatus: "ok",
    },
  ]);
  const now = new Date("2026-07-19T00:00:00.000Z");

  assert.equal(canPublishSourceFact(failed, now), false);
  assert.equal(canPublishSourceFact(changed, now), false);
  assert.equal(canPublishSourceFact(initial, now), false);
  assert.equal(canPublishSourceFact(current, now), true);
});

test("an unchanged label without a matching reviewed hash cannot support a public fact", () => {
  const [source] = buildSourceRegistry([
    {
      country: "Canada",
      id: "ca-work",
      lastScrapedAt: "2026-07-19T00:00:00.000Z",
      pageTitle: "Work off campus",
      sourceType: "Official",
      topic: "Student work rules",
      url: "https://example.org/ca-work",
      whyItMatters: "Work rules.",
      highlights: [],
      scrapeStatus: "ok",
      changeState: "unchanged",
      contentHash: "current-but-unreviewed-hash",
    },
  ]);

  assert.equal(source.changeState, "initial");
  assert.equal(
    canPublishSourceFact(source, new Date("2026-07-19T00:00:00.000Z")),
    false,
  );
});

test("initial source content enters the human review queue", () => {
  const queue = buildSourceReviewQueue(
    buildSourceRegistry([
      {
        country: "United States",
        id: "us-research",
        lastScrapedAt: "2026-07-19T00:00:00.000Z",
        pageTitle: "Research your options",
        sourceType: "Official",
        topic: "Programme research",
        url: "https://example.org/us-research",
        whyItMatters: "Programme research.",
        highlights: [],
        scrapeStatus: "ok",
        changeState: "initial",
      },
    ]),
    new Date("2026-07-19T00:00:00.000Z"),
  );

  assert.equal(queue[0].status, "needs-review");
  assert.match(queue[0].action, /reviewed baseline/i);
});

test("a human-reviewed current hash unlocks a changed source without another scrape", () => {
  const [source] = buildSourceRegistry([
    {
      country: "Canada",
      id: "ca-work",
      lastScrapedAt: "2026-07-19T00:00:00.000Z",
      pageTitle: "Work off campus",
      sourceType: "Official",
      topic: "Student work rules",
      url: "https://example.org/ca-work",
      whyItMatters: "Work rules.",
      highlights: [],
      scrapeStatus: "ok",
      changeState: "changed",
      contentHash: "reviewed-current-hash",
      reviewedContentHash: "reviewed-current-hash",
    },
  ]);

  assert.equal(source.changeState, "unchanged");
  assert.equal(
    canPublishSourceFact(source, new Date("2026-07-19T00:00:00.000Z")),
    true,
  );
});
