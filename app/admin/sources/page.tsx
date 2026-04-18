import {
  getExternalSourceSnapshots,
  getExternalSourceScrapeArtifact,
} from "@/lib/external-source-snapshots.server";
import { sourceQueue } from "@/lib/launch-ops";

export const metadata = {
  title: "Admin Sources",
  robots: { index: false, follow: false },
};

export default function AdminSourcesPage() {
  const externalSourceSnapshots = getExternalSourceSnapshots();
  const scrapeArtifact = getExternalSourceScrapeArtifact();
  const snapshotByCountry = new Map(
    externalSourceSnapshots.map((snapshot) => [snapshot.country, snapshot]),
  );

  return (
    <section className="page-shell py-12 md:py-16">
      <div className="mb-8 max-w-3xl">
        <span className="section-label">Source queue</span>
        <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Review source freshness by destination and topic.
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
          Policy facts should come from official or vetted sources. This queue
          shows where freshness checks are due before public facts are treated as
          reliable.
        </p>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <div className="reading-panel rounded-[2rem] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Latest scrape
          </p>
          <p className="display-copy mt-3 text-2xl font-semibold">
            {scrapeArtifact?.generatedAt ? "Available" : "Seeded only"}
          </p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            {scrapeArtifact?.generatedAt ?? "No persisted scrape artifact found yet."}
          </p>
        </div>
        <div className="reading-panel rounded-[2rem] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Snapshot count
          </p>
          <p className="display-copy mt-3 text-2xl font-semibold">
            {externalSourceSnapshots.length}
          </p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            Official source snapshots currently powering the public method page.
          </p>
        </div>
        <div className="reading-panel rounded-[2rem] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Scrape status
          </p>
          <p className="display-copy mt-3 text-2xl font-semibold">
            {scrapeArtifact?.count ?? 0}
          </p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            The last run wrote the following number of source results to disk.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {sourceQueue.map((item) => (
          <article key={item.id} className="reading-panel rounded-[2rem] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="chip">{item.destination}</span>
                  <span className="chip">{item.tier}</span>
                  <span className="chip">{item.cadence}</span>
                </div>
                <h2 className="display-copy mt-4 text-2xl font-semibold">
                  {item.topic}
                </h2>
              </div>
              <span className="chip">{item.status}</span>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Last checked
                </p>
                <p className="mt-2 text-sm leading-6">{item.lastChecked}</p>
              </div>
              <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Next check
                </p>
                <p className="mt-2 text-sm leading-6">{item.nextCheck}</p>
              </div>
              <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Owner
                </p>
                <p className="mt-2 text-sm leading-6">{item.owner}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12">
        <div className="mb-5 max-w-3xl">
          <h2 className="display-copy text-3xl font-semibold">
            Scraped official snapshots
          </h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            These snapshots reflect the official pages behind the public country
            guidance. Re-scrape them whenever source wording or policy guidance
            changes.
          </p>
        </div>

        <div className="space-y-4">
          {externalSourceSnapshots.map((item) => {
            const relatedSnapshot = snapshotByCountry.get(item.country);

            return (
              <article key={item.id} className="reading-panel rounded-[2rem] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <span className="chip">{item.country}</span>
                      <span className="chip">{item.sourceType}</span>
                      <span className="chip">Scraped</span>
                    </div>
                    <h3 className="display-copy mt-4 text-2xl font-semibold">
                      {item.pageTitle}
                    </h3>
                  </div>
                  <span className="chip">{item.topic}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--foreground)]">
                  {item.whyItMatters}
                </p>
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4 text-sm leading-6 text-[var(--muted)]"
                    >
                      {highlight}
                    </div>
                  ))}
                </div>
                {relatedSnapshot?.scrapedSnippet ? (
                  <div className="mt-5 rounded-[1.2rem] border border-[var(--line)] bg-[var(--surface-2)] p-4 text-sm leading-6 text-[var(--muted)]">
                    Latest scrape snippet: {relatedSnapshot.scrapedSnippet}
                  </div>
                ) : null}
                <p className="mt-4 text-xs leading-6 text-[var(--muted)]">
                  {item.url} - Scraped {item.lastScrapedAt}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
