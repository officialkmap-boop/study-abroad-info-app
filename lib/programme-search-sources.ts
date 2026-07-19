export type ProgrammeSearchSnapshot = {
  country: string;
  id: string;
  lastScrapedAt: string;
  pageTitle: string;
  url: string;
  whyItMatters: string;
};

export type ProgrammeSearchSource = {
  destinationName: string;
  id: string;
  lastCheckedAt: string;
  title: string;
  url: string;
  whyItMatters: string;
};

export const programmeSearchSourceIds = new Set([
  "de-daad-programme-search",
  "ca-educanada-programme-search",
  "uk-ucas-course-search",
  "au-course-search",
  "us-educationusa-research-options",
]);

export function getProgrammeSearchSources(
  snapshots: ProgrammeSearchSnapshot[],
): ProgrammeSearchSource[] {
  return snapshots
    .filter((snapshot) => programmeSearchSourceIds.has(snapshot.id))
    .map((snapshot) => ({
      destinationName: snapshot.country,
      id: snapshot.id,
      lastCheckedAt: snapshot.lastScrapedAt,
      title: snapshot.pageTitle,
      url: snapshot.url,
      whyItMatters: snapshot.whyItMatters,
    }));
}
