import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

function readProjectFile(relativePath: string) {
  return readFileSync(path.join(process.cwd(), relativePath), "utf8");
}

test("country research interfaces do not retain score or ranking controls", () => {
  const browser = readProjectFile("components/destination-browser.tsx");
  const savedShortlist = readProjectFile("components/saved-country-shortlist.tsx");
  const destinationPage = readProjectFile("app/destinations/[slug]/page.tsx");

  assert.doesNotMatch(browser, /Track-level ranking/);
  assert.doesNotMatch(browser, /const score\s*=/);
  assert.doesNotMatch(browser, /\.sort\(/);
  assert.doesNotMatch(savedShortlist, /Open country scorecard/);
  assert.doesNotMatch(destinationPage, /Country scorecard/);
  assert.doesNotMatch(destinationPage, /Planning estimate/);
});

test("public comparison metadata describes evidence checks, not unsupported realities", () => {
  const comparisonPage = readProjectFile("app/compare/countries/page.tsx");
  const universityComparisonPage = readProjectFile("app/compare/universities/page.tsx");
  const universityPage = readProjectFile("app/universities/[slug]/page.tsx");
  const destinationUniversitiesPage = readProjectFile(
    "app/destinations/[slug]/universities/page.tsx",
  );

  assert.doesNotMatch(comparisonPage, /work difficulty|housing and living pressure|long-term realism/);
  assert.match(comparisonPage, /current official source routes/i);
  assert.match(universityComparisonPage, /programme, cost, scholarship, and official-policy research prompts/i);
  assert.match(universityPage, /official programme, cost, scholarship, and policy research prompts/i);
  assert.match(destinationUniversitiesPage, /current programme, cost, scholarship, and policy checks/i);
});

test("advisor copy labels destination mentions as research routes, not fit results", () => {
  const advisorRoute = readProjectFile("app/api/advisor/route.ts");

  assert.doesNotMatch(advisorRoute, /Best-fit options/);
  assert.match(advisorRoute, /Research routes/);
});

test("sitemap omits unsupported page modification timestamps", () => {
  const sitemap = readProjectFile("app/sitemap.ts");

  assert.doesNotMatch(sitemap, /lastModified\s*:/);
});

test("the core journey exposes checked official links as research-only routes", () => {
  const destinationPage = readProjectFile("app/destinations/[slug]/page.tsx");
  const comparisonPage = readProjectFile("app/compare/countries/page.tsx");
  const scholarshipsPage = readProjectFile("app/scholarships/page.tsx");
  const costPlannerPage = readProjectFile("app/cost-planner/page.tsx");
  const destinationUniversitiesPage = readProjectFile(
    "app/destinations/[slug]/universities/page.tsx",
  );

  assert.match(destinationPage, /getCheckedOfficialResearchRoutesForDestination/);
  assert.match(comparisonPage, /getCheckedOfficialResearchRoutesForDestination/);
  assert.match(scholarshipsPage, /getCheckedScholarshipResearchRoutes/);
  assert.match(costPlannerPage, /getCheckedProgrammeSearchRoutesForDestination/);
  assert.match(destinationUniversitiesPage, /getCheckedProgrammeSearchRoutesForDestination/);

  for (const page of [
    destinationPage,
    comparisonPage,
    scholarshipsPage,
    destinationUniversitiesPage,
  ]) {
    assert.match(page, /research-only|research only/i);
  }
});

test("country comparison hands each option into cost and scholarship checks", () => {
  const comparisonPage = readProjectFile("app/compare/countries/page.tsx");

  assert.match(comparisonPage, /pathname: "\/cost-planner"/);
  assert.match(comparisonPage, /destination: destination\.slug/);
  assert.match(comparisonPage, /Build cost plan/);
  assert.match(comparisonPage, /pathname: "\/scholarships"/);
  assert.match(comparisonPage, /destination: destination\.name/);
  assert.match(comparisonPage, /Check scholarships/);
});
