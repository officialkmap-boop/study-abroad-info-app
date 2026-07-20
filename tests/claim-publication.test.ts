import assert from "node:assert/strict";
import test from "node:test";

import {
  evaluateClaimPublication,
  validateDerivedDecisionValue,
  type SourceClaim,
  type SourceFact,
} from "@/lib/fact-ledger";

const source: SourceFact = {
  authority: "government",
  country: "Canada",
  id: "ca-study-funds",
  lastSuccessfulCheckAt: "2026-07-19T00:00:00.000Z",
  latestCheckAt: "2026-07-19T00:00:00.000Z",
  latestCheckStatus: "ok",
  refreshRisk: "critical",
  topic: "Student visa financial requirements",
  url: "https://www.canada.ca/",
};

const claim: SourceClaim<number> = {
  applicantScope: "International study-permit applicants",
  currency: "CAD",
  entityId: "canada",
  field: "visa-funds",
  id: "ca-study-funds-value",
  licenseStatus: "display-allowed",
  locator: "Financial support section",
  reviewStatus: "human-reviewed",
  reviewedAt: "2026-07-19T00:00:00.000Z",
  reviewer: "editor@example.com",
  sourceId: source.id,
  value: 1,
};

test("claim publication requires a current source, human review, and display permission", () => {
  const now = new Date("2026-07-20T00:00:00.000Z");

  assert.deepEqual(evaluateClaimPublication(claim, source, now), {
    canDisplayValue: true,
    reason: "display-allowed",
  });
  assert.equal(
    evaluateClaimPublication(
      { ...claim, licenseStatus: "link-only" },
      source,
      now,
    ).canDisplayValue,
    false,
  );
  assert.equal(
    evaluateClaimPublication({ ...claim, reviewStatus: "draft" }, source, now)
      .canDisplayValue,
    false,
  );
});

test("expired claims and stale sources cannot support a displayed value", () => {
  const now = new Date("2026-07-30T00:00:00.000Z");

  assert.equal(
    evaluateClaimPublication(
      { ...claim, effectiveTo: "2026-07-25T00:00:00.000Z" },
      source,
      now,
    ).reason,
    "invalid-effective-date",
  );
  assert.equal(evaluateClaimPublication(claim, source, now).reason, "source-not-publishable");
});

test("derived values keep a formula, as-of date, and complete claim lineage", () => {
  assert.equal(
    validateDerivedDecisionValue(
      {
        asOf: "2026-07-20T00:00:00.000Z",
        formula: "local amount multiplied by reviewed FX rate",
        id: "ca-funds-bdt",
        inputClaimIds: [claim.id],
        label: "Visa funds in BDT",
        value: 1,
      },
      [claim],
    ),
    true,
  );
  assert.equal(
    validateDerivedDecisionValue(
      {
        asOf: "2026-07-20T00:00:00.000Z",
        formula: "local amount multiplied by reviewed FX rate",
        id: "ca-funds-bdt",
        inputClaimIds: ["missing-claim"],
        label: "Visa funds in BDT",
        value: 1,
      },
      [claim],
    ),
    false,
  );
});
