import { MotionReveal } from "@/components/motion-reveal";
import {
  getCheckedOfficialResearchRoutes,
  getPublishedExternalSourceSnapshots,
  getLaunchSourceCoverage,
  getLaunchSourceReviewQueue,
} from "@/lib/external-source-snapshots.server";
import { methodSections } from "@/lib/site-data";

export const metadata = {
  title: "Sources & Method",
};

export default function SourcesAndMethodPage() {
  const externalSourceSnapshots = getPublishedExternalSourceSnapshots();
  const officialResearchRoutes = getCheckedOfficialResearchRoutes();
  const sourceCoverage = getLaunchSourceCoverage();
  const sourceReviewQueue = getLaunchSourceReviewQueue();

  return (
    <MotionReveal>
      <section className="page-shell py-12 md:py-16">
        <div className="mx-auto max-w-5xl rounded-[2rem]">
          <div data-motion-item data-motion-accent>
            <span className="section-label">Sources & method</span>
            <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              How StudyJatra handles facts, freshness, and community evidence.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--muted)]">
              Students should know where each decision-supporting detail comes from,
              how it is ranked, and why community stories are shown differently from
              official rules.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.95fr]">
            <div className="space-y-5">
              {methodSections.map((section) => (
                <article
                  key={section.title}
                  data-motion-item
                  className="reading-panel rounded-[2rem] p-6"
                >
                  <h2 className="display-copy text-2xl font-semibold">
                    {section.title}
                  </h2>
                  <p className="mt-4 leading-7 text-[var(--muted)]">
                    {section.body}
                  </p>
                </article>
              ))}

              <article data-motion-item className="reading-panel rounded-[2rem] p-6">
                <h2 className="display-copy text-2xl font-semibold">
                  Community aggregation safeguards
                </h2>
                <p className="mt-4 leading-7 text-[var(--muted)]">
                  Community signals are a separate evidence class. One author counts
                  once per topic, duplicate links are removed, upvotes never determine
                  sentiment, and only topic-relevant observations enter the denominator.
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--foreground)]">
                  <li>• Fewer than 5 independent observations or fewer than 2 communities: limited evidence, with no percentage.</li>
                  <li>• 5-11 independent observations across at least 2 communities: publishable pattern with moderate confidence.</li>
                  <li>• 12 or more observations across at least 3 communities: strong pattern, still not a population survey.</li>
                  <li>• Tuition, visa rules, work limits, deadlines, admission requirements, refunds, and scholarship values always require official evidence.</li>
                </ul>
                <p className="mt-4 rounded-[1.2rem] border border-[var(--line)] bg-white p-3 text-sm leading-6 text-[var(--muted)]">
                  StudyJatra links to public discussions instead of republishing usernames or long comment text. Production-scale Reddit use also requires compliance review against Reddit&apos;s current API, attribution, privacy, and removal terms.
                </p>
              </article>

              <article data-motion-item className="reading-panel rounded-[2rem] p-6">
                <h2 className="display-copy text-2xl font-semibold">
                  Scraped official snapshots
                </h2>
                <p className="mt-4 leading-7 text-[var(--muted)]">
                  These are the currently publishable official checks behind country
                  guidance. A new, failed, or changed check is withheld here and remains
                  in the human review queue until the underlying claim is checked again.
                </p>
                <p className="mt-3 rounded-[1.2rem] border border-[var(--line)] bg-white p-3 text-sm leading-6 text-[var(--foreground)]">
                  {sourceCoverage.verified} sources are within their verification
                  window. {sourceCoverage.needsReview + sourceCoverage.stale} need
                  review before they support new public claims.
                </p>

                <div className="mt-5 space-y-3">
                  {externalSourceSnapshots.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold">{item.country}</p>
                          <p className="text-sm text-[var(--muted)]">
                            {item.pageTitle}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className="chip">{item.sourceType}</span>
                          {item.scrapeStatus ? (
                            <span className="chip">
                              latest scrape {item.scrapeStatus}
                            </span>
                          ) : null}
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-[var(--foreground)]">
                        {item.whyItMatters}
                      </p>
                      {item.scrapedSnippet ? (
                        <div className="mt-3 rounded-[1.2rem] border border-[var(--line)] bg-[var(--surface-2)] p-3 text-xs leading-6 text-[var(--muted)]">
                          {item.scrapedSnippet}
                        </div>
                      ) : null}
                      <ul className="mt-3 space-y-2 text-sm leading-6 text-[var(--muted)]">
                        {item.highlights.map((highlight) => (
                          <li key={highlight}>• {highlight}</li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs leading-6 text-[var(--muted)]">
                        <span>{item.topic}</span>
                        <span>
                          {item.scrapeStatus === "ok"
                            ? `Successfully checked ${item.lastScrapedAt}`
                            : `Latest check attempted ${item.latestScrapeGeneratedAt ?? item.lastScrapedAt}`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {officialResearchRoutes.some(
                  (route) => route.reviewStatus === "research-only",
                ) ? (
                  <div className="mt-6 border-t border-[var(--line)] pt-5">
                    <h3 className="display-copy text-xl font-semibold">
                      Checked links awaiting content review
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                      These links passed an availability check, but StudyJatra is not
                      publishing their extracted content as fact. Changed, failed,
                      blocked, and stale checks are excluded even from this list.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {officialResearchRoutes
                        .filter((route) => route.reviewStatus === "research-only")
                        .map((route) => (
                          <a
                            key={route.id}
                            href={route.url}
                            target="_blank"
                            rel="noreferrer"
                            className="chip text-[var(--brand)]"
                          >
                            {route.destinationName}: {route.label} · research only
                            <span aria-hidden="true"> ↗</span>
                          </a>
                        ))}
                    </div>
                  </div>
                ) : null}
              </article>
            </div>

            <article data-motion-item className="reading-panel rounded-[2rem] p-6">
              <h2 className="display-copy text-2xl font-semibold">
                Freshness queue at launch
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                High-volatility topics such as visa notices, deadline shifts, and
                scholarship announcements need more frequent checks than evergreen
                destination explainers.
              </p>

              <div className="mt-5 space-y-3">
                {sourceReviewQueue.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-semibold">{item.country}</p>
                      <span className="chip">{item.status}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[var(--foreground)]">
                      {item.topic}
                    </p>
                    <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
                      {item.refreshRisk} risk - Check due {item.dueAt}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </MotionReveal>
  );
}
