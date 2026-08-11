import assert from "node:assert/strict";
import test from "node:test";

import { buildRecommendationResult } from "../lib/recommendation-view";
import { getLaunchDestinationProfiles } from "../lib/site-data";

test("Reality Check differentiates sourced planning floors from institution-specific unknowns", () => {
  const recommendation = buildRecommendationResult(getLaunchDestinationProfiles(), {
    budget: 2_500_000,
    english: "not-yet",
    funding: "must-have",
    level: "Masters",
    locale: "en",
    priority: "affordability",
    timeline: "next-intake",
    track: "computer-science",
  });

  assert.ok(recommendation.countries.length > 0);
  assert.equal(recommendation.countries.length, 5);
  assert.doesNotMatch(recommendation.compareCountriesHref, /(?:\?|&)slugs=/);

  const lines = new Set(recommendation.countries.map((country) => country.annualCostLine));
  assert.ok(lines.size >= 3);
  assert.ok(recommendation.countries.some((country) => /Sourced planning floor: BDT/.test(country.annualCostLine)));
  assert.ok(recommendation.countries.some((country) => /Tuition:.*Living\/funds:/.test(country.annualCostLine)));

  for (const country of recommendation.countries) {
    assert.match(country.familyBlock.budget, /current fee and city-cost inputs/i);
    assert.match(country.familyBlock.caution, /Do not treat this as a .* fit until current city-cost and work evidence is verified/i);
    assert.doesNotMatch(country.familyBlock.caution, /fit feels strong/i);
    assert.match(country.whyFits, /budget|programme quote|programme cost|family funding/i);
    assert.doesNotMatch(country.whyFits, /admission likely|visa guaranteed/i);
  }

  assert.match(recommendation.surfacedBody, /This is not a fit score/i);
  assert.equal(recommendation.readiness.tone, "warning");
  assert.match(recommendation.readiness.label, /blockers/i);
  assert.ok(recommendation.readiness.items.some((item) => /English-test/i.test(item)));
  assert.ok(recommendation.readiness.items.some((item) => /deposit/i.test(item)));
});
