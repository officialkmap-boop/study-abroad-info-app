import assert from "node:assert/strict";
import test from "node:test";

import { getProgrammeSearchSources } from "../lib/programme-search-sources";

test("only designated official programme-search routes are published", () => {
  const sources = getProgrammeSearchSources([
    {
      country: "Canada",
      id: "ca-educanada-programme-search",
      lastScrapedAt: "2026-07-19T12:00:00.000Z",
      pageTitle: "Find programs and costs",
      url: "https://www.educanada.ca/programs-programmes/index.aspx?lang=eng",
      whyItMatters: "Official search route.",
    },
    {
      country: "Canada",
      id: "ca-study-costs",
      lastScrapedAt: "2026-07-19T12:00:00.000Z",
      pageTitle: "Study costs",
      url: "https://www.educanada.ca/programs-programmes/education_cost-cout_education.aspx",
      whyItMatters: "Official cost route.",
    },
  ]);

  assert.deepEqual(sources, [
    {
      destinationName: "Canada",
      id: "ca-educanada-programme-search",
      lastCheckedAt: "2026-07-19T12:00:00.000Z",
      title: "Find programs and costs",
      url: "https://www.educanada.ca/programs-programmes/index.aspx?lang=eng",
      whyItMatters: "Official search route.",
    },
  ]);
});
