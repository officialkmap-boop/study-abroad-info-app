import assert from "node:assert/strict";
import test from "node:test";
import {
  buildUniversityShortlist,
  getUniversitySnapshotFreshness,
  parseUniversityShortlistEntries,
} from "../lib/university-shortlist";

test("saving an evidence-backed university preserves the field-review snapshot", () => {
  const entries = buildUniversityShortlist(
    [],
    "uk-university-of-sheffield",
    "add",
    {
      checkedAt: "2026-07-20",
      programmeName: "MSc Computer Science",
      reviewBy: "2026-08-19",
      status: "official-programme-evidence",
    },
  );

  assert.equal(entries[0]?.evidenceSnapshot?.programmeName, "MSc Computer Science");
  assert.match(entries[0]?.evidenceSnapshot?.savedAt ?? "", /^\d{4}-\d{2}-\d{2}T/);

  const reparsed = parseUniversityShortlistEntries(JSON.stringify(entries));
  assert.deepEqual(reparsed, entries);
});

test("shortlist freshness changes after the earliest field review date", () => {
  const snapshot = {
    checkedAt: "2026-07-20",
    programmeName: "MSc Computer Science",
    reviewBy: "2026-08-19",
    savedAt: "2026-07-20T00:00:00.000Z",
    status: "official-programme-evidence" as const,
  };

  assert.equal(
    getUniversitySnapshotFreshness(snapshot, new Date("2026-08-19T12:00:00Z")),
    "current",
  );
  assert.equal(
    getUniversitySnapshotFreshness(snapshot, new Date("2026-08-20T00:00:00Z")),
    "stale",
  );
  assert.equal(getUniversitySnapshotFreshness(undefined), "missing");
});
