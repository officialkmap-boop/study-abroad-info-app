import assert from "node:assert/strict";
import test from "node:test";

import {
  calculateFinancialExposure,
  calculateFirstYearBdt,
  convertToBdt,
  getFundingDifference,
  readBdtAmount,
} from "@/lib/cost-plan";

test("Cost Planner only counts positive finite BDT inputs", () => {
  assert.equal(readBdtAmount("2500000"), 2_500_000);
  assert.equal(readBdtAmount("0"), 0);
  assert.equal(readBdtAmount("-100"), 0);
  assert.equal(readBdtAmount("not-a-number"), 0);
  assert.equal(readBdtAmount("Infinity"), 0);
});

test("Cost Planner derives BDT from a user-supplied local-currency rate", () => {
  assert.equal(convertToBdt("1000", "150"), 150_000);
  assert.equal(convertToBdt("1000", ""), 0);
});

test("financial exposure separates spending, deposits, and liquidity evidence", () => {
  assert.deepEqual(
    calculateFinancialExposure({
      applicationFees: "100",
      deposits: "500",
      exchangeRateBdt: "150",
      living: "10000",
      proofFunds: "12000",
      travelAndSetup: "1000",
      tuition: "15000",
      visaAndInsurance: "800",
    }),
    {
      depositExposureBdt: 75_000,
      liquidityEvidenceBdt: 1_800_000,
      studyCostBdt: 4_035_000,
      totalCashExposureBdt: 4_110_000,
    },
  );
});

test("Cost Planner totals only the tuition, living, and setup figures entered", () => {
  assert.equal(
    calculateFirstYearBdt({
      tuition: "1200000",
      living: "800000",
      setup: "150000",
    }),
    2_150_000,
  );
});

test("Cost Planner reports only an arithmetic funding difference", () => {
  assert.equal(getFundingDifference(2_150_000, 2_500_000), 350_000);
  assert.equal(getFundingDifference(2_150_000, 2_000_000), -150_000);
  assert.equal(getFundingDifference(0, 2_500_000), null);
  assert.equal(getFundingDifference(2_150_000, 0), null);
});
