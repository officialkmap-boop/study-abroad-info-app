import assert from "node:assert/strict";
import test from "node:test";

import {
  getAllCountryResearch,
  getBudgetAssessment,
  getScholarshipResearchRecords,
} from "../lib/country-research";

test("priority country facts retain field-level source and freshness metadata", () => {
  const countries = getAllCountryResearch();
  assert.equal(countries.length, 5);

  for (const country of countries) {
    for (const fact of [
      country.bdtRate,
      country.costs.tuitionUndergraduate,
      country.costs.tuitionPostgraduate,
      country.costs.living,
      country.costs.proofOfFunds,
      country.costs.visaFee,
      country.work,
      country.postStudy,
    ]) {
      assert.match(fact.sourceUrl, /^https:\/\//);
      assert.match(fact.checkedAt, /^2026-07-20$/);
      assert.ok(fact.display.length > 10);
      assert.match(fact.claimKind, /sourced-fact|institution-specific-unknown/);
      assert.equal(
        fact.publicationStatus,
        fact.claimKind === "institution-specific-unknown" ? "unknown" : "published",
      );
    }
  }
});

test("budget assessment distinguishes sourced floors from provider-specific tuition", () => {
  assert.equal(getBudgetAssessment("germany", "Masters", 2_500_000).status, "plausible");
  assert.equal(getBudgetAssessment("canada", "Masters", 2_500_000).status, "funding-gap");
  assert.equal(getBudgetAssessment("australia", "Masters", 2_500_000).status, "programme-quote-required");
  assert.equal(getBudgetAssessment("usa", "Undergraduate", 2_500_000).status, "programme-quote-required");
});

test("scholarship records expose eligibility, coverage, deadline, route and realism", () => {
  const records = getScholarshipResearchRecords();
  assert.equal(records.length, 5);
  for (const record of records) {
    assert.ok(record.bangladeshEligibility.length > 10);
    assert.ok(record.coverage.length > 10);
    assert.ok(record.deadline.length > 5);
    assert.ok(record.applicationRoute.length > 10);
    assert.ok(record.realism.length > 10);
    assert.match(record.sourceUrl, /^https:\/\//);
  }
});
