import assert from "node:assert/strict";
import test from "node:test";
import {
  getCountryComputerScienceProgrammeResearch,
  getGermanyComputerScienceProgrammeResearch,
  getProgrammeEvidenceSnapshot,
  getProgrammeResearchFacts,
  getProgrammeSourceCards,
  getUniversityProgrammeResearch,
} from "../lib/university-programme-research";

test("Germany CS master's pilot has field-level official evidence", () => {
  const records = getGermanyComputerScienceProgrammeResearch();
  assert.equal(records.length, 4);

  for (const record of records) {
    assert.equal(record.track, "computer-science");
    assert.ok(record.specialisations.length >= 4);

    for (const [, fact] of getProgrammeResearchFacts(record)) {
      assert.match(fact.sourceUrl, /^https:\/\//);
      assert.match(fact.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
      assert.match(fact.reviewBy, /^\d{4}-\d{2}-\d{2}$/);
    }

    assert.ok(getProgrammeSourceCards(record).length >= 1);
  }
});

test("UK CS master's tranche publishes four complete field-level bundles", () => {
  const records = getCountryComputerScienceProgrammeResearch("UK");
  assert.deepEqual(
    records.map((record) => record.universityName),
    [
      "University of Sheffield",
      "University of Glasgow",
      "University of Manchester",
      "University of Southampton",
    ],
  );

  for (const record of records) {
    assert.equal(getProgrammeResearchFacts(record).length, 8);
    assert.ok(record.tuition.display.includes("GBP"));
    assert.match(record.tuition.effectiveAt ?? "", /2026/);
    assert.ok(getProgrammeSourceCards(record).length >= 1);

    const snapshot = getProgrammeEvidenceSnapshot(
      record.universityName,
      "computer-science",
    );
    assert.equal(snapshot?.status, "official-programme-evidence");
    assert.match(snapshot?.reviewBy ?? "", /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("Canada CS master's tranche publishes four decision-useful official bundles", () => {
  const records = getCountryComputerScienceProgrammeResearch("Canada");
  assert.deepEqual(
    records.map((record) => record.universityName),
    [
      "University of Toronto",
      "University of British Columbia",
      "University of Waterloo",
      "Memorial University of Newfoundland",
    ],
  );

  for (const record of records) {
    const facts = getProgrammeResearchFacts(record);
    assert.equal(facts.length, 8);
    assert.ok(record.tuition.display.includes("CAD"));
    assert.equal(record.tuition.status, "published");
    assert.equal(record.entryRequirements.status, "published");
    assert.ok(record.specialisations.length >= 4);
    assert.ok(getProgrammeSourceCards(record).length >= 1);

    const snapshot = getProgrammeEvidenceSnapshot(
      record.universityName,
      "computer-science",
    );
    assert.equal(snapshot?.status, "official-programme-evidence");
    assert.match(snapshot?.reviewBy ?? "", /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("Australia CS master's tranche publishes four dated official bundles", () => {
  const records = getCountryComputerScienceProgrammeResearch("Australia");
  assert.deepEqual(
    records.map((record) => record.universityName),
    [
      "Monash University",
      "UNSW Sydney",
      "University of Queensland",
      "Queensland University of Technology",
    ],
  );

  for (const record of records) {
    const facts = getProgrammeResearchFacts(record);
    assert.equal(facts.length, 8);
    assert.ok(record.tuition.display.includes("AUD"));
    assert.equal(record.tuition.status, "published");
    assert.equal(record.tuition.checkedAt, "2026-07-21");
    assert.equal(record.entryRequirements.status, "published");
    assert.ok(record.specialisations.length >= 4);
    assert.ok(getProgrammeSourceCards(record).length >= 1);

    const snapshot = getProgrammeEvidenceSnapshot(
      record.universityName,
      "computer-science",
    );
    assert.equal(snapshot?.status, "official-programme-evidence");
    assert.equal(snapshot?.checkedAt, "2026-07-21");
    assert.match(snapshot?.reviewBy ?? "", /^\d{4}-\d{2}-\d{2}$/);
  }

  const priorCanadaRecord = getUniversityProgrammeResearch(
    "University of Toronto",
    "computer-science",
  );
  assert.equal(priorCanadaRecord?.tuition.checkedAt, "2026-07-20");
});

test("USA CS master's tranche publishes four dated public-university bundles", () => {
  const records = getCountryComputerScienceProgrammeResearch("USA");
  assert.deepEqual(
    records.map((record) => record.universityName),
    [
      "Arizona State University",
      "University of Illinois Chicago",
      "University of Texas at Arlington",
      "University of Florida",
    ],
  );

  for (const record of records) {
    const facts = getProgrammeResearchFacts(record);
    assert.equal(facts.length, 8);
    assert.equal(record.institutionType, "Public university");
    assert.ok(record.tuition.display.includes("USD"));
    assert.equal(record.tuition.status, "published");
    assert.equal(record.tuition.checkedAt, "2026-07-21");
    assert.equal(record.entryRequirements.status, "published");
    assert.ok(record.specialisations.length >= 4);
    assert.ok(getProgrammeSourceCards(record).length >= 1);

    const snapshot = getProgrammeEvidenceSnapshot(
      record.universityName,
      "computer-science",
    );
    assert.equal(snapshot?.status, "official-programme-evidence");
    assert.equal(snapshot?.checkedAt, "2026-07-21");
    assert.match(snapshot?.reviewBy ?? "", /^\d{4}-\d{2}-\d{2}$/);
  }

  const priorAustraliaRecord = getUniversityProgrammeResearch(
    "Monash University",
    "computer-science",
  );
  assert.equal(priorAustraliaRecord?.tuition.checkedAt, "2026-07-21");
});

test("programme evidence is track-specific and preserves explicit unknowns", () => {
  assert.equal(
    getUniversityProgrammeResearch("Technical University of Munich", "engineering"),
    undefined,
  );

  const rwth = getUniversityProgrammeResearch(
    "RWTH Aachen University",
    "computer-science",
  );
  const fuBerlin = getUniversityProgrammeResearch(
    "Freie Universität Berlin",
    "computer-science",
  );

  assert.equal(rwth?.tuition.status, "unknown");
  assert.equal(fuBerlin?.application.status, "unknown");
});
