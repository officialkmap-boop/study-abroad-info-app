import assert from "node:assert/strict";
import test from "node:test";
import { getLaunchDestinationProfiles } from "../lib/site-data";

test("launch destinations do not expose an unreviewed generic BDT cost range", () => {
  const destinations = getLaunchDestinationProfiles();

  assert.equal(destinations.length, 5);

  for (const destination of destinations) {
    assert.equal(destination.annualCostBDT.annualLow, null);
    assert.equal(destination.annualCostBDT.annualHigh, null);
    assert.equal(destination.annualCostBDT.monthlyLow, null);
    assert.equal(destination.annualCostBDT.monthlyHigh, null);
    assert.equal(destination.annualCostBDT.snapshotDate, "Human cost review required");
  }
});
