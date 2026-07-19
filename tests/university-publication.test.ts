import assert from "node:assert/strict";
import test from "node:test";
import { getLaunchUniversityProfiles } from "../lib/university-data";

test("launch university cards withhold static community and cost claims", () => {
  const universities = getLaunchUniversityProfiles();

  assert.ok(universities.length > 0);

  for (const university of universities) {
    assert.deepEqual(university.evidence, []);
    assert.deepEqual(university.sourceCards, []);
    assert.deepEqual(university.communityHighlights, []);
    assert.deepEqual(university.communitySourceCards, []);
    assert.match(university.totalCostLabel, /human source review/i);
    assert.match(university.workLens, /official student-work conditions/i);
  }
});

test("launch university cards publish review prompts instead of static fit or ranking claims", () => {
  const universities = getLaunchUniversityProfiles();

  for (const university of universities) {
    assert.equal(university.band, "Programme review required");
    assert.deepEqual(university.strongestSubjects, [
      "Confirm current official programme availability.",
    ]);
    assert.equal(university.institutionType, "Verify official university profile");
    assert.equal(university.rankingSnapshotLabel, "Ranking review required");
    assert.equal(university.note, "No university-specific assessment is published without current official evidence.");
  }
});
