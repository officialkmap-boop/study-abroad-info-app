import test from "node:test";
import assert from "node:assert/strict";
import { buildDecisionOutcome } from "@/lib/decision-outcome";
import type {
  RecommendationResult,
  StudyProfile,
} from "@/lib/recommendation-view";

const profile = (overrides: Partial<StudyProfile> = {}): StudyProfile => ({
  budget: 2500000,
  english: "ready",
  funding: "not-needed",
  level: "Masters",
  locale: "en",
  priority: "affordability",
  subject: "Computer Science",
  timeline: "planning",
  track: "computer-science",
  ...overrides,
});

const recommendation = (
  budgetStatuses: string[],
  tone: RecommendationResult["readiness"]["tone"] = "ready",
): RecommendationResult => ({
  compareCountriesHref: "/compare/countries",
  countryCountLine: "",
  countries: budgetStatuses.map((budgetStatus, index) => ({
    annualCostLine: "",
    budgetStatus,
    compareUniversitySlugs: [],
    detailHref: `/destinations/country-${index}`,
    familyBlock: { budget: "", caution: "", title: "" },
    fitBandLabel: "",
    name: `Country ${index}`,
    nextStep: "",
    region: "",
    slug: `country-${index}`,
    universities: [],
    whyFits: "",
  })),
  profileLine: "",
  readiness: { items: ["Check your timeline"], label: "", tone },
  shortlistHref: "/shortlist",
  surfacedBody: "",
  surfacedTitle: "",
});

test("returns proceed when a country clears the sourced planning floor", () => {
  const outcome = buildDecisionOutcome(
    recommendation(["Plausible for deeper research", "Funding gap likely"]),
    profile(),
  );

  assert.equal(outcome.verdict, "proceed");
  assert.equal(outcome.preferredCountrySlug, "country-0");
});

test("returns prepare when funding is mandatory even with a plausible route", () => {
  const outcome = buildDecisionOutcome(
    recommendation(["Plausible for deeper research"]),
    profile({ funding: "must-have" }),
  );

  assert.equal(outcome.verdict, "prepare");
  assert.match(outcome.blockerItems[0], /named scholarship/i);
});

test("returns pause when every route has a likely funding gap", () => {
  const outcome = buildDecisionOutcome(
    recommendation(["Funding gap likely", "Funding gap likely"]),
    profile(),
  );

  assert.equal(outcome.verdict, "pause");
  assert.equal(outcome.preferredCountrySlug, null);
});

test("returns evidence when affordability needs an exact programme quote", () => {
  const outcome = buildDecisionOutcome(
    recommendation(["Programme quote required"]),
    profile(),
  );

  assert.equal(outcome.verdict, "evidence");
  assert.equal(outcome.preferredCountrySlug, null);
});

test("does not call an unsupported route a proceed decision", () => {
  const outcome = buildDecisionOutcome(
    recommendation(["Needs current official evidence"]),
    profile(),
  );

  assert.equal(outcome.verdict, "evidence");
  assert.equal(outcome.preferredCountrySlug, null);
});
