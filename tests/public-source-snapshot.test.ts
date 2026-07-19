import assert from "node:assert/strict";
import test from "node:test";

import {
  toCheckedOfficialResearchRoute,
  toPublicSourceSnapshot,
} from "../lib/public-source-snapshot";

const seedSnapshot = {
  country: "Canada",
  highlights: ["Static commentary that is not a public fact."],
  id: "ca-work",
  lastScrapedAt: "2026-07-19T00:00:00.000Z",
  pageTitle: "Work off campus",
  sourceType: "Official" as const,
  topic: "Off-campus work",
  url: "https://www.canada.ca/example",
  whyItMatters: "Static commentary that is not a public fact.",
};

test("public source snapshots replace seed commentary and raw excerpts with a neutral checked-source prompt", () => {
  const source = toPublicSourceSnapshot({
    ...seedSnapshot,
    scrapedSnippet: "Eligible students can work under current permit conditions.",
  });

  assert.match(source.whyItMatters, /Use this current official source to verify off-campus work/i);
  assert.equal(source.scrapedSnippet, "");
  assert.deepEqual(source.highlights, [
    "Open the official page to confirm the current requirements, eligibility, and timing.",
  ]);
  assert.doesNotMatch(source.whyItMatters, /Static commentary/i);
});

test("public source snapshots do not fall back to unreviewed seed highlights", () => {
  const source = toPublicSourceSnapshot(seedSnapshot);

  assert.deepEqual(source.highlights, [
    "Open the official page to confirm the current requirements, eligibility, and timing.",
  ]);
});

test("a current successful initial check becomes a claim-free research route", () => {
  const route = toCheckedOfficialResearchRoute(
    {
      ...seedSnapshot,
      changeState: "initial",
      contentHash: "current-hash",
      latestScrapeGeneratedAt: "2026-07-19T00:00:00.000Z",
      scrapeStatus: "ok",
      scrapedSnippet: "An unreviewed factual excerpt must not cross the boundary.",
    },
    new Date("2026-07-20T00:00:00.000Z"),
  );

  assert.deepEqual(route, {
    destinationName: "Canada",
    id: "ca-work",
    label: "Off-campus work",
    lastCheckedAt: "2026-07-19T00:00:00.000Z",
    reviewStatus: "research-only",
    topic: "Off-campus work",
    url: "https://www.canada.ca/example",
  });
  assert.equal("highlights" in route!, false);
  assert.equal("pageTitle" in route!, false);
  assert.equal("scrapedSnippet" in route!, false);
  assert.equal("whyItMatters" in route!, false);
});

test("a matching reviewed hash marks the official route as human reviewed", () => {
  const route = toCheckedOfficialResearchRoute(
    {
      ...seedSnapshot,
      changeState: "unchanged",
      contentHash: "reviewed-hash",
      reviewedContentHash: "reviewed-hash",
      scrapeStatus: "ok",
    },
    new Date("2026-07-20T00:00:00.000Z"),
  );

  assert.equal(route?.reviewStatus, "human-reviewed");
});

test("changed, failed, and stale official checks cannot become research routes", () => {
  const now = new Date("2026-07-20T00:00:00.000Z");
  const current = {
    ...seedSnapshot,
    contentHash: "current-hash",
    scrapeStatus: "ok",
  };

  assert.equal(
    toCheckedOfficialResearchRoute({ ...current, changeState: "changed" }, now),
    null,
  );
  assert.equal(
    toCheckedOfficialResearchRoute(
      { ...current, changeState: "check-failed", scrapeStatus: "error" },
      now,
    ),
    null,
  );
  assert.equal(
    toCheckedOfficialResearchRoute(
      {
        ...current,
        changeState: "initial",
        lastScrapedAt: "2026-05-01T00:00:00.000Z",
        topic: "Student work rules",
      },
      now,
    ),
    null,
  );
});
