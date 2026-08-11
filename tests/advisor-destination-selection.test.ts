import assert from "node:assert/strict";
import test from "node:test";

import { getExplicitAdvisorDestinations } from "../lib/advisor-destination-selection";

const destinations = [
  { slug: "germany", name: "Germany" },
  { slug: "canada", name: "Canada" },
  { slug: "uk", name: "United Kingdom" },
  { slug: "australia", name: "Australia" },
  { slug: "usa", name: "United States" },
];

test("advisor only routes countries explicitly named by the student", () => {
  assert.deepEqual(
    getExplicitAdvisorDestinations(
      "Compare Canada, the UK, and USA for my masters research.",
      destinations,
    ).map((destination) => destination.slug),
    ["canada", "uk", "usa"],
  );
});

test("advisor does not mistake the lowercase pronoun us for the United States", () => {
  assert.deepEqual(
    getExplicitAdvisorDestinations(
      "Can you help us make a shortlist without naming a country?",
      destinations,
    ),
    [],
  );
});
