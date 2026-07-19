import assert from "node:assert/strict";
import test from "node:test";

import {
  buildRealityCheckNextActions,
  getValidSelectedDestinationSlugs,
} from "../lib/reality-check-links";
import {
  buildShortlistNextActions,
  normalizeShortlistBudget,
} from "../lib/shortlist-links";

test("Reality Check carries the selected profile into every next decision action", () => {
  const actions = buildRealityCheckNextActions(
    {
      compareCountriesHref:
        "/compare/countries?budget=2500000&level=Masters&priority=career&slugs=canada%2Cuk&subject=AI&track=computer-science",
      countries: [{ slug: "canada" }],
      shortlistHref:
        "/shortlist?budget=2500000&level=Masters&priority=career&subject=AI&track=computer-science",
    },
    { budget: 2_500_000 },
    [
      { name: "Canada", slug: "canada" },
      { name: "United Kingdom", slug: "uk" },
    ],
    ["canada", "uk"],
  );

  assert.equal(actions.compareHref, "/compare/countries?budget=2500000&level=Masters&priority=career&slugs=canada%2Cuk&subject=AI&track=computer-science");
  assert.equal(
    actions.shortlistHref,
    "/shortlist?budget=2500000&level=Masters&priority=career&subject=AI&track=computer-science&slugs=canada%2Cuk",
  );
  assert.equal(actions.costPlannerHref, "/cost-planner?budget=2500000&destination=canada");
  assert.equal(actions.scholarshipsHref, "/scholarships?destination=Canada");
});

test("Reality Check preserves a destination even when scholarship evidence is unavailable", () => {
  const actions = buildRealityCheckNextActions(
    {
      compareCountriesHref: "/compare/countries?slugs=germany",
      countries: [{ slug: "germany" }],
      shortlistHref: "/shortlist",
    },
    { budget: 1_800_000 },
    [{ name: "Germany", slug: "germany" }],
    ["germany"],
  );

  assert.equal(actions.scholarshipsHref, "/scholarships?destination=Germany");
});

test("Reality Check only preselects comparison and destination actions after student choice", () => {
  const actions = buildRealityCheckNextActions(
    {
      compareCountriesHref:
        "/compare/countries?budget=2500000&level=Masters&priority=career&track=computer-science",
      countries: [{ slug: "germany" }, { slug: "canada" }],
      shortlistHref: "/shortlist",
    },
    { budget: 2_500_000 },
    [
      { name: "Germany", slug: "germany" },
      { name: "Canada", slug: "canada" },
    ],
    ["canada", "germany"],
  );

  assert.equal(
    actions.compareHref,
    "/compare/countries?budget=2500000&level=Masters&priority=career&track=computer-science&slugs=canada%2Cgermany",
  );
  assert.equal(actions.costPlannerHref, "/cost-planner?budget=2500000&destination=canada");
  assert.equal(actions.scholarshipsHref, "/scholarships?destination=Canada");
});

test("Reality Check leaves comparison, cost, and scholarships neutral before a student chooses routes", () => {
  const actions = buildRealityCheckNextActions(
    {
      compareCountriesHref:
        "/compare/countries?budget=2500000&level=Masters&priority=career&track=computer-science",
      countries: [{ slug: "germany" }, { slug: "canada" }],
      shortlistHref: "/shortlist",
    },
    { budget: 2_500_000 },
    [
      { name: "Germany", slug: "germany" },
      { name: "Canada", slug: "canada" },
    ],
  );

  assert.equal(
    actions.compareHref,
    "/compare/countries?budget=2500000&level=Masters&priority=career&track=computer-science",
  );
  assert.equal(actions.costPlannerHref, "/cost-planner?budget=2500000");
  assert.equal(actions.scholarshipsHref, "/scholarships");
});

test("shortlist handoff accepts only three unique launch destinations", () => {
  assert.deepEqual(
    getValidSelectedDestinationSlugs(
      ["canada,unknown,uk", "canada,germany,australia,usa"],
      ["germany", "canada", "uk", "australia", "usa"],
    ),
    ["canada", "uk", "germany"],
  );
});

test("shortlist starts with a neutral budget unless a supported band is supplied", () => {
  assert.equal(normalizeShortlistBudget(undefined), 0);
  assert.equal(normalizeShortlistBudget("2500000"), 2_500_000);
  assert.equal(normalizeShortlistBudget("9999999"), 0);
  assert.equal(normalizeShortlistBudget("Infinity"), 0);
});

test("shortlist next actions carry only the first selected launch destination", () => {
  const actions = buildShortlistNextActions({
    budget: 1_800_000,
    destinations: [
      { name: "Germany", slug: "germany" },
      { name: "Canada", slug: "canada" },
    ],
    selectedSlugs: ["canada", "unknown", "germany"],
  });

  assert.equal(actions.costPlannerHref, "/cost-planner?budget=1800000&destination=canada");
  assert.equal(actions.scholarshipsHref, "/scholarships?destination=Canada");
});

test("shortlist next actions stay neutral without a selected destination or budget", () => {
  const actions = buildShortlistNextActions({
    budget: 0,
    destinations: [{ name: "Germany", slug: "germany" }],
    selectedSlugs: [],
  });

  assert.equal(actions.costPlannerHref, "/cost-planner");
  assert.equal(actions.scholarshipsHref, "/scholarships");
});
