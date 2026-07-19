import assert from "node:assert/strict";
import test from "node:test";

import {
  getDestinationResearchRoutes,
  getCountryTrackInsight,
  getDestinationOutcomeSnapshot,
  getFamilySummary,
  getStudentSelectedDestinationRoutes,
} from "../lib/decision-data";
import { getLaunchDestinationProfiles } from "../lib/site-data";

test("launch country outputs withhold unreviewed financial and policy claims", () => {
  for (const destination of getLaunchDestinationProfiles()) {
    const insight = getCountryTrackInsight(destination, "computer-science");
    const family = getFamilySummary(destination, "computer-science");
    const outcome = getDestinationOutcomeSnapshot(destination);

    assert.equal(destination.sourceCards.length, 0);
    assert.match(destination.overview, /does not publish a destination assessment/i);
    assert.match(destination.banglaSummary, /অফিসিয়াল/i);
    assert.match(destination.tuitionBand, /Confirm the current programme fee/i);
    assert.match(destination.livingBand, /city-level plan/i);
    assert.match(destination.visaBasics, /approved official source cards/i);
    assert.match(destination.workReality, /approved official source cards/i);
    assert.match(insight.workLens, /Confirm the current official rule/i);
    assert.match(family.outcomeLabel, /conditional/i);
    assert.match(outcome.payRange, /No earnings estimate is published/i);
  }
});

test("country fit output does not publish static score-derived recommendations", () => {
  for (const destination of getLaunchDestinationProfiles()) {
    const insight = getCountryTrackInsight(
      destination,
      "computer-science",
      "career",
      "Masters",
      "AI",
    );
    const family = getFamilySummary(destination, "computer-science");

    assert.equal(insight.fitBand, "Evidence review required");
    assert.equal(insight.score, 0);
    assert.deepEqual(insight.topSubjects, []);
    assert.match(insight.summary, /does not publish a country fit rating/i);
    assert.match(family.headline, /evidence review required/i);
  }
});

test("student-selected research routes preserve student choice instead of catalog order", () => {
  const routes = getDestinationResearchRoutes(getLaunchDestinationProfiles());
  const selected = getStudentSelectedDestinationRoutes(routes, [
    "usa",
    "germany",
    "usa",
    "canada",
    "uk",
  ]);

  assert.deepEqual(
    selected.map((route) => route.destination.slug),
    ["usa", "germany", "canada"],
  );
  assert.ok(selected.every((route) => route.score === 0));
});
