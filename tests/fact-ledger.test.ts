import assert from "node:assert/strict";
import test from "node:test";
import {
  evaluateFreshness,
  getRefreshPolicy,
  summarizeCoverage,
  type SourceFact,
} from "@/lib/fact-ledger";

const referenceDate = new Date("2026-07-19T00:00:00.000Z");

function source(overrides: Partial<SourceFact> = {}): SourceFact {
  return {
    id: "uk-visa",
    authority: "government",
    country: "United Kingdom",
    lastSuccessfulCheckAt: "2026-07-11T00:00:00.000Z",
    latestCheckAt: "2026-07-11T00:00:00.000Z",
    latestCheckStatus: "ok",
    refreshRisk: "critical",
    topic: "Student visa financial requirement",
    url: "https://example.gov/visa",
    ...overrides,
  };
}

test("critical policy facts become stale after their seven-day verification window", () => {
  const result = evaluateFreshness(source(), referenceDate);

  assert.equal(getRefreshPolicy("critical").maxAgeDays, 7);
  assert.equal(result.status, "stale");
  assert.equal(result.canSupportPublicFact, false);
});

test("a failed current fetch keeps the previous successful check but requires review", () => {
  const result = evaluateFreshness(
    source({
      lastSuccessfulCheckAt: "2026-07-18T00:00:00.000Z",
      latestCheckAt: "2026-07-19T00:00:00.000Z",
      latestCheckStatus: "http-403",
    }),
    referenceDate,
  );

  assert.equal(result.status, "needs-review");
  assert.equal(result.canSupportPublicFact, false);
  assert.equal(result.lastVerifiedAt, "2026-07-18T00:00:00.000Z");
});

test("coverage summary separates verified and review-required sources", () => {
  const summary = summarizeCoverage(
    [
      source({ id: "de-work", country: "Germany", refreshRisk: "standard" }),
      source({
        id: "cn-scholarship",
        country: "China",
        latestCheckStatus: "error",
      }),
    ],
    referenceDate,
  );

  assert.equal(summary.total, 2);
  assert.equal(summary.verified, 1);
  assert.equal(summary.needsReview, 1);
  assert.equal(summary.readyForPublicUse, false);
});
