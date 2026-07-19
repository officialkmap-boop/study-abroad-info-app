import assert from "node:assert/strict";
import test from "node:test";

import { buildRecommendationResult } from "../lib/recommendation-view";
import { getLaunchDestinationProfiles } from "../lib/site-data";

test("Reality Check recommendations do not publish a static country cost range", () => {
  const recommendation = buildRecommendationResult(getLaunchDestinationProfiles(), {
    budget: 2_500_000,
    level: "Masters",
    locale: "en",
    priority: "affordability",
    track: "computer-science",
  });

  assert.ok(recommendation.countries.length > 0);
  assert.equal(recommendation.countries.length, 5);
  assert.doesNotMatch(recommendation.compareCountriesHref, /(?:\?|&)slugs=/);

  for (const country of recommendation.countries) {
    assert.match(country.annualCostLine, /^Cost plan: build one from current fee and city-cost inputs$/);
    assert.doesNotMatch(country.annualCostLine, /BDT|\d/);
    assert.match(country.familyBlock.budget, /current fee and city-cost inputs/i);
    assert.match(country.familyBlock.caution, /Do not treat this as a .* fit until current city-cost and work evidence is verified/i);
    assert.doesNotMatch(country.familyBlock.caution, /fit feels strong/i);
    assert.match(country.whyFits, /review current programme, cost, scholarship, and official-policy evidence/i);
    assert.doesNotMatch(country.whyFits, /looks like a|strong fit|good fit/i);
  }

  assert.match(recommendation.surfacedBody, /This is not a fit score/i);
});
