import {
  getExternalSourceScrapeArtifact,
  getSourceCoverage,
  getSourceRegistry,
  getSourceReviewQueue,
} from "@/lib/external-source-snapshots.server";
import { getProgrammeResearchReviewQueue } from "@/lib/university-programme-research";

export const metadata = {
  title: "Admin Sources",
  robots: { index: false, follow: false },
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
}

export default function AdminSourcesPage() {
  const scrapeArtifact = getExternalSourceScrapeArtifact();
  const sourceCoverage = getSourceCoverage();
  const sourceRegistry = getSourceRegistry();
  const sourceReviewQueue = getSourceReviewQueue();
  const programmeReviewQueue = getProgrammeResearchReviewQueue();

  return (
    <section className="page-shell py-12 md:py-16">
      <div className="mb-8 max-w-3xl">
        <span className="section-label">Evidence operations</span>
        <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Source facts are refreshed by risk, not by a blind calendar.
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
          A successful fetch with an approved baseline can support a source. New,
          changed, or failed checks enter review; a failed fetch never replaces the
          last trusted version.
        </p>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          Review happens in the refresh pull request: independently check the
          official page, then set the entry&apos;s <code>reviewedContentHash</code> to
          its current <code>contentHash</code>. After reviewing the page, use
          <code>npm run approve:official-source -- --id &lt;source-id&gt; --confirm-official-review</code>
          in that pull request. Matching hashes are the only approval signal this
          public-data gate accepts.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Verified now", sourceCoverage.verified, "Sources within their freshness window."],
          ["Due soon", sourceCoverage.due, "Still public, but scheduled for the next run."],
          ["Stale", sourceCoverage.stale, "Past the permitted verification window."],
          ["Needs review", sourceCoverage.needsReview, "New, failed, changed, or incomplete checks cannot support public claims."],
        ].map(([label, value, note]) => (
          <article key={label} className="reading-panel rounded-[2rem] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              {label}
            </p>
            <p className="display-copy mt-3 text-3xl font-semibold">{value}</p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{note}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-[1.6rem] border border-[var(--line)] bg-white p-5 text-sm leading-7 text-[var(--muted)]">
        Last refresh: {scrapeArtifact?.generatedAt ? formatDate(scrapeArtifact.generatedAt) : "No saved refresh yet"}.{" "}
        {sourceCoverage.total} registered official sources. Public-ready coverage: {sourceCoverage.readyForPublicUse ? "complete" : "review required"}.
      </div>

      <section className="mt-12">
        <div className="mb-5 max-w-3xl">
          <span className="section-label">Review queue</span>
          <h2 className="display-copy mt-4 text-3xl font-semibold">
            Resolve new, changed, failed, and expiring sources before expanding claims.
          </h2>
        </div>

        {sourceReviewQueue.length ? (
          <div className="space-y-4">
            {sourceReviewQueue.map((item) => (
              <article key={item.id} className="reading-panel rounded-[2rem] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <span className="chip">{item.country}</span>
                      <span className="chip">{item.refreshRisk}</span>
                      <span className="chip">{item.status}</span>
                    </div>
                    <h3 className="display-copy mt-4 text-2xl font-semibold">{item.pageTitle}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.topic}</p>
                  </div>
                  <span className="chip">{item.authority}</span>
                </div>
                <p className="mt-5 text-sm leading-7">{item.action}</p>
                {(item.changeState === "initial" || item.changeState === "changed") && item.contentHash ? (
                  <p className="mt-3 rounded-[1rem] border border-[var(--line)] bg-white px-4 py-3 font-mono text-xs leading-6 text-[var(--muted)]">
                    Current content hash for pull-request review: {item.contentHash}
                  </p>
                ) : null}
                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Last verified</p>
                    <p className="mt-2 text-sm">{formatDate(item.lastSuccessfulCheckAt)}</p>
                  </div>
                  <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Next deadline</p>
                    <p className="mt-2 text-sm">{formatDate(item.dueAt)}</p>
                  </div>
                  <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Latest check</p>
                    <p className="mt-2 text-sm">{item.latestCheckStatus}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="reading-panel rounded-[1.6rem] p-5 text-[var(--muted)]">
            No sources need attention. Keep the scheduled refresh job running.
          </p>
        )}
      </section>

      <section className="mt-12">
        <div className="mb-5 max-w-3xl">
          <span className="section-label">Programme-field queue</span>
          <h2 className="display-copy mt-4 text-3xl font-semibold">
            Recheck deadlines, fees, deposits, and other dated programme facts.
          </h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            This queue is generated from the review date attached to every
            published university field. Recheck the official page, update the
            field-level checked and review dates, and keep explicit unknowns when
            the university still does not publish a stable answer.
          </p>
        </div>

        {programmeReviewQueue.length ? (
          <div className="space-y-4">
            {programmeReviewQueue.map((item) => (
              <article
                key={`${item.universityName}:${item.sourceUrl}:${item.reviewBy}`}
                className="reading-panel rounded-[2rem] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <span className="chip">{item.country}</span>
                      <span className="chip">{item.status}</span>
                      <span className="chip">review by {item.reviewBy}</span>
                    </div>
                    <h3 className="display-copy mt-4 text-2xl font-semibold">
                      {item.universityName}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {item.programmeName} · {item.fields.join(", ")}
                    </p>
                  </div>
                  <a
                    href={item.sourceUrl}
                    className="cta-secondary cta-sm"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open {item.sourceTitle}
                  </a>
                </div>
                <p className="mt-4 text-sm leading-7">
                  Last checked {item.checkedAt}. Confirm that the displayed fields
                  still match this official source before extending their review date.
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="reading-panel rounded-[1.6rem] p-5 text-[var(--muted)]">
            No programme fields are overdue or due within 30 days.
          </p>
        )}
      </section>

      <section className="mt-12">
        <div className="mb-5 max-w-3xl">
          <span className="section-label">Source registry</span>
          <h2 className="display-copy mt-4 text-3xl font-semibold">
            The evidence behind public guidance.
          </h2>
        </div>

        <div className="space-y-4">
          {sourceRegistry.map((item) => (
            <article key={item.id} className="reading-panel rounded-[2rem] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <span className="chip">{item.country}</span>
                    <span className="chip">{item.authority}</span>
                    <span className="chip">{item.refreshRisk}</span>
                    <span className="chip">latest check: {item.latestCheckStatus}</span>
                  </div>
                  <h3 className="display-copy mt-4 text-2xl font-semibold">{item.pageTitle}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.topic}</p>
                </div>
                <a href={item.url} className="cta-secondary cta-sm" target="_blank" rel="noreferrer">
                  Open source
                </a>
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--foreground)]">{item.whyItMatters}</p>
              <p className="mt-4 text-xs leading-6 text-[var(--muted)]">
                Last successful verification: {formatDate(item.lastSuccessfulCheckAt)}
              </p>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
