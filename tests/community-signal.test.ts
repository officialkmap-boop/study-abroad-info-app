import assert from "node:assert/strict";
import test from "node:test";
import {
  aggregateCommunitySignal,
  canCommunityEvidenceSupportField,
  type CommunityObservation,
} from "../lib/community-signal";

function observation(
  id: string,
  authorKey: string,
  community: string,
  stance: CommunityObservation["stance"],
  engagement = 1,
): CommunityObservation {
  return {
    authorKey,
    community,
    engagement,
    firsthand: true,
    id,
    postedAt: "2026-07-01",
    relevant: true,
    stance,
    topic: "housing",
    url: `https://www.reddit.com/r/${community}/comments/${id}/`,
  };
}

test("community signals withhold percentages for a thin sample", () => {
  const result = aggregateCommunitySignal("housing", [
    observation("one", "author-one", "one", "negative", 5000),
    observation("two", "author-two", "two", "positive", 1),
  ]);

  assert.equal(result.status, "limited-evidence");
  assert.equal(result.distribution, null);
  assert.equal(result.summaryLabel, "not-calculated");
});

test("community aggregation deduplicates repeat authors and ignores engagement weighting", () => {
  const result = aggregateCommunitySignal("housing", [
    observation("one", "repeat-author", "one", "negative", 100000),
    observation("two", "repeat-author", "two", "negative", 100000),
    observation("three", "author-three", "two", "positive"),
    observation("four", "author-four", "one", "positive"),
    observation("five", "author-five", "two", "positive"),
    observation("six", "author-six", "one", "positive"),
  ]);

  assert.equal(result.sampleCount, 5);
  assert.equal(result.status, "publishable-pattern");
  assert.equal(result.summaryLabel, "mostly-positive");
  assert.deepEqual(result.distribution, { negative: 20, mixed: 0, positive: 80 });
});

test("community evidence cannot establish official or legal fields", () => {
  for (const field of [
    "tuition",
    "visa-rule",
    "legal-work-limit",
    "application-deadline",
    "admission-requirement",
    "refund-rule",
  ]) {
    assert.equal(canCommunityEvidenceSupportField(field), false);
  }

  assert.equal(canCommunityEvidenceSupportField("housing-experience"), true);
});

