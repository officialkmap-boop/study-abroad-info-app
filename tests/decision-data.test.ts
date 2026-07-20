import test from "node:test";
import assert from "node:assert/strict";
import { getStudyTracksForLevel } from "@/lib/decision-data";

test("undergraduate users do not see MBA-only study lanes", () => {
  const trackSlugs = getStudyTracksForLevel("Undergraduate").map(
    (track) => track.slug,
  );

  assert.equal(trackSlugs.includes("mba"), false);
  assert.equal(trackSlugs.includes("business"), true);
});

test("masters users can still see MBA study lanes", () => {
  const trackSlugs = getStudyTracksForLevel("Masters").map(
    (track) => track.slug,
  );

  assert.equal(trackSlugs.includes("mba"), true);
});
