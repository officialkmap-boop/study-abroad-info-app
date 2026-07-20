import assert from "node:assert/strict";
import test from "node:test";
import { getLaunchUniversityProfiles } from "../lib/university-data";

test("launch university cards separate programme evidence from community claims", () => {
  const universities = getLaunchUniversityProfiles("computer-science");

  assert.ok(universities.length > 0);

  for (const university of universities) {
    assert.deepEqual(university.evidence, []);
    assert.deepEqual(university.communityHighlights, []);
    assert.deepEqual(university.communitySourceCards, []);
    assert.match(university.workLens, /official student-work conditions/i);

    if (university.band === "Official programme evidence available") {
      assert.ok(university.sourceCards.length > 0);
      assert.doesNotMatch(university.totalCostLabel, /human source review/i);
    } else {
      assert.deepEqual(university.sourceCards, []);
      assert.match(university.totalCostLabel, /human source review/i);
    }
  }
});

test("launch university cards publish checked programme fields or review prompts", () => {
  const universities = getLaunchUniversityProfiles("computer-science");

  for (const university of universities) {
    assert.equal(university.rankingSnapshotLabel, "Ranking review required");

    if (university.band === "Official programme evidence available") {
      assert.equal(university.institutionType, "Public university");
      assert.ok(university.strongestSubjects.length >= 4);
      assert.match(university.note, /checked individually/i);
    } else {
      assert.deepEqual(university.strongestSubjects, [
        "Confirm current official programme availability.",
      ]);
      assert.equal(university.institutionType, "Verify official university profile");
      assert.equal(university.note, "No university-specific assessment is published without current official evidence.");
    }
  }
});
