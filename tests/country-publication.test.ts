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

test("launch country outputs publish checked country facts while keeping programme facts explicit", () => {
  for (const destination of getLaunchDestinationProfiles()) {
    const insight = getCountryTrackInsight(destination, "computer-science");
    const family = getFamilySummary(destination, "computer-science");
    const outcome = getDestinationOutcomeSnapshot(destination);

    assert.equal(destination.sourceCards.length, 0);
    assert.doesNotMatch(destination.overview, /does not publish a destination assessment/i);
    assert.match(destination.tuitionBand, /Undergraduate.*Postgraduate/i);
    assert.ok(destination.livingBand.length > 20);
    assert.ok(destination.visaBasics.length > 20);
    assert.ok(destination.workReality.length > 20);
    assert.ok(insight.workLens.length > 20);
    assert.ok(family.outcomeLabel.length > 20);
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

    assert.match(insight.fitBand, /Country evidence available|Programme quote required/);
    assert.equal(insight.score, 0);
    assert.deepEqual(insight.topSubjects, ["AI"]);
    assert.doesNotMatch(insight.summary, /does not publish a country fit rating/i);
    assert.match(family.headline, /Germany|Canada|United Kingdom|Australia|USA/);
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
