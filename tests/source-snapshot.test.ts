import assert from "node:assert/strict";
import test from "node:test";
import {
  buildSnapshotVersion,
  createContentHash,
  isValidOfficialSourceResponse,
} from "@/lib/source-snapshot";

test("a successful scrape with changed content creates a reviewable change", () => {
  const result = buildSnapshotVersion({
    content: "New financial requirement: GBP 12,006.",
    previousContentHash: "previous-hash",
    reviewedContentHash: "previous-hash",
    status: "ok",
  });

  assert.equal(result.changeState, "changed");
  assert.equal(result.lastSuccessfulStatus, "ok");
  assert.notEqual(result.contentHash, "previous-hash");
});

test("a repeated changed source stays blocked until its current hash is reviewed", () => {
  const reviewedContent = "Current student visa policy";
  const changedContent = "Updated student visa policy";
  const reviewedContentHash = createContentHash(reviewedContent);
  const changed = buildSnapshotVersion({
    content: changedContent,
    previousContentHash: reviewedContentHash,
    reviewedContentHash,
    status: "ok",
  });
  const repeatedChanged = buildSnapshotVersion({
    content: changedContent,
    previousContentHash: changed.contentHash,
    reviewedContentHash,
    status: "ok",
  });
  const approved = buildSnapshotVersion({
    content: changedContent,
    previousContentHash: changed.contentHash,
    reviewedContentHash: changed.contentHash,
    status: "ok",
  });

  assert.equal(changed.changeState, "changed");
  assert.equal(repeatedChanged.changeState, "changed");
  assert.equal(approved.changeState, "unchanged");
});

test("a failed scrape does not replace the most recent successful content hash", () => {
  const result = buildSnapshotVersion({
    content: "Access denied",
    previousContentHash: "trusted-hash",
    status: "http-403",
  });

  assert.equal(result.changeState, "check-failed");
  assert.equal(result.contentHash, "trusted-hash");
  assert.equal(result.lastSuccessfulStatus, "preserved");
});

test("an anti-bot interstitial cannot count as an official source check", () => {
  assert.equal(
    isValidOfficialSourceResponse({
      title: "Radware Page",
      text: "This request has been blocked while we protect the website.",
      keywords: ["work", "student", "hours"],
    }),
    false,
  );
});

test("an official page needs an expected topic signal before the check succeeds", () => {
  assert.equal(
    isValidOfficialSourceResponse({
      title: "Student visa overview",
      text: "Students must show their CAS and meet the financial requirement.",
      keywords: ["CAS", "money", "work"],
    }),
    true,
  );
});
