import assert from "node:assert/strict";
import test from "node:test";

import {
  consultancyClaims,
  getCatalogStats,
  getLaunchMetrics,
} from "../lib/launch-ops";

test("launch operations reports the actual published catalog and no seeded review records", () => {
  const catalog = getCatalogStats();
  const metrics = new Map(
    getLaunchMetrics().map((metric) => [metric.label, metric.value]),
  );

  assert.equal(catalog.destinations, 5);
  assert.ok(catalog.universities > 0);
  assert.equal(metrics.get("Launch destinations"), "5");
  assert.equal(metrics.get("Published community signals"), "0");
  assert.equal(metrics.get("Published consultancy profiles"), "0");
  assert.deepEqual(consultancyClaims, []);
});
