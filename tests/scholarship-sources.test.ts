import assert from "node:assert/strict";
import test from "node:test";
import { getScholarshipSources } from "../lib/scholarship-sources";

test("only designated official launch scholarship routes are published", () => {
  const sources = getScholarshipSources([
    {
      id: "de-daad-scholarships",
      country: "Germany",
      pageTitle: "Scholarships & Funding",
      url: "https://www.daad.de/en/studying-in-germany/scholarships/",
      whyItMatters: "Official scholarship discovery route.",
      highlights: ["Use the current database."],
      lastScrapedAt: "2026-07-19T00:00:00.000Z",
    },
    {
      id: "unreviewed-university-award",
      country: "Germany",
      pageTitle: "Unreviewed award",
      url: "https://example.edu/award",
      whyItMatters: "Do not publish this.",
      highlights: [],
      lastScrapedAt: "2026-07-19T00:00:00.000Z",
    },
  ]);

  assert.deepEqual(sources, [
    {
      id: "de-daad-scholarships",
      destinationName: "Germany",
      title: "Scholarships & Funding",
      url: "https://www.daad.de/en/studying-in-germany/scholarships/",
      whyItMatters: "Official scholarship discovery route.",
      highlights: ["Use the current database."],
      lastCheckedAt: "2026-07-19T00:00:00.000Z",
    },
  ]);
});

test("scholarship sources follow the selected destination order", () => {
  const sources = getScholarshipSources(
    [
      {
        id: "uk-chevening-bangladesh",
        country: "United Kingdom",
        pageTitle: "Chevening in Bangladesh",
        url: "https://www.chevening.org/scholarship/bangladesh/",
        whyItMatters: "Official UK scholarship discovery route.",
        highlights: [],
        lastScrapedAt: "2026-07-19T00:00:00.000Z",
      },
      {
        id: "ca-international-scholarships",
        country: "Canada",
        pageTitle: "Scholarships for international applicants",
        url: "https://www.educanada.ca/scholarships-bourses/non_can/index.aspx?lang=eng",
        whyItMatters: "Official Canadian scholarship discovery route.",
        highlights: [],
        lastScrapedAt: "2026-07-19T00:00:00.000Z",
      },
    ],
    ["Canada", "United Kingdom"],
  );

  assert.deepEqual(
    sources.map((source) => source.destinationName),
    ["Canada", "United Kingdom"],
  );
});
