export type ScholarshipSourceSnapshot = {
  id: string;
  country: string;
  pageTitle: string;
  url: string;
  whyItMatters: string;
  highlights: string[];
  lastScrapedAt: string;
};

export type ScholarshipSource = {
  id: string;
  destinationName: string;
  title: string;
  url: string;
  whyItMatters: string;
  highlights: string[];
  lastCheckedAt: string;
};

export const scholarshipSourceIds = new Set([
  "de-daad-scholarships",
  "ca-international-scholarships",
  "uk-chevening-bangladesh",
  "au-scholarships",
  "us-finance-your-studies",
]);

export function getScholarshipSources(
  snapshots: ScholarshipSourceSnapshot[],
  destinationOrder?: string[],
): ScholarshipSource[] {
  const destinationRanks = new Map(
    destinationOrder?.map((destination, index) => [destination, index]) ?? [],
  );

  return snapshots
    .filter((snapshot) => scholarshipSourceIds.has(snapshot.id))
    .map((snapshot) => ({
      id: snapshot.id,
      destinationName: snapshot.country,
      title: snapshot.pageTitle,
      url: snapshot.url,
      whyItMatters: snapshot.whyItMatters,
      highlights: snapshot.highlights,
      lastCheckedAt: snapshot.lastScrapedAt,
    }))
    .sort(
      (left, right) =>
        (destinationRanks.get(left.destinationName) ?? Number.MAX_SAFE_INTEGER) -
        (destinationRanks.get(right.destinationName) ?? Number.MAX_SAFE_INTEGER),
    );
}
