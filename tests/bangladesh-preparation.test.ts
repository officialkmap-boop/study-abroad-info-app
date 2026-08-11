import assert from "node:assert/strict";
import test from "node:test";
import {
  getBangladeshFundingPreparation,
  getBangladeshPreparationItems,
} from "../lib/bangladesh-preparation";
import { getProgrammeResearchReviewQueue } from "../lib/university-programme-research";

test("all launch countries publish dated Bangladesh sponsor guidance", () => {
  for (const slug of ["uk", "germany", "canada", "australia", "usa"]) {
    const guidance = getBangladeshFundingPreparation(slug);
    assert.ok(guidance);
    assert.equal(guidance.checkedAt, "2026-07-21");
    assert.equal(guidance.reviewBy, "2026-08-20");
    assert.match(guidance.sourceUrl, /^https:\/\//);
    assert.ok(guidance.evidenceRule.length > 80);
    assert.ok(guidance.timingRule.length > 80);
  }
});

test("the preparation sequence covers application, payment, and visa stages", () => {
  const items = getBangladeshPreparationItems();
  assert.ok(items.length >= 7);
  assert.deepEqual(
    new Set(items.map((item) => item.stage)),
    new Set(["Before application", "Before paying", "Before visa"]),
  );
  assert.equal(new Set(items.map((item) => item.id)).size, items.length);
});

test("programme operations queue groups fields by official source and review date", () => {
  const queue = getProgrammeResearchReviewQueue(
    new Date("2026-08-18T12:00:00Z"),
  );
  assert.ok(queue.length > 0);
  assert.ok(queue.some((item) => item.fields.length > 1));
  assert.ok(queue.every((item) => item.status === "due-soon"));

  const overdue = getProgrammeResearchReviewQueue(
    new Date("2026-08-21T12:00:00Z"),
  );
  assert.ok(overdue.some((item) => item.status === "overdue"));
  assert.ok(
    overdue.some(
      (item) =>
        item.universityName === "Arizona State University" &&
        item.fields.includes("Application fee"),
    ),
  );
});
