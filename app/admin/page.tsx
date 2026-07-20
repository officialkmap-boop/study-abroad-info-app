import Link from "next/link";
import { getExternalSourceSnapshots } from "@/lib/external-source-snapshots.server";
import {
  getCatalogStats,
  getLaunchMetrics,
  launchChecklist,
  requiredEnvKeys,
} from "@/lib/launch-ops";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  const catalogStats = getCatalogStats();
  const launchMetrics = getLaunchMetrics();
  const externalSourceSnapshots = getExternalSourceSnapshots();

  return (
    <section className="page-shell py-12 md:py-16">
      <div className="mb-8 max-w-3xl">
        <span className="section-label">Launch ops</span>
        <h1 className="display-copy mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Internal launch surfaces for review, moderation, and readiness.
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
          This internal area tracks the operational scaffolding behind the public
          marketplace: source freshness, moderation, consultancy verification,
          and environment readiness.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {launchMetrics.map((metric) => (
          <article key={metric.label} className="reading-panel rounded-[2rem] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              {metric.label}
            </p>
            <p className="display-copy mt-3 text-4xl font-semibold">{metric.value}</p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{metric.note}</p>
          </article>
        ))}
        <article className="reading-panel rounded-[2rem] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Catalog coverage
          </p>
          <p className="display-copy mt-3 text-4xl font-semibold">
            {catalogStats.universities}
          </p>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            {catalogStats.destinations} destinations, about{" "}
            {catalogStats.averageUniversitiesPerDestination} universities per
            country on average.
          </p>
        </article>
        <article className="reading-panel rounded-[2rem] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Scraped snapshots
          </p>
          <p className="display-copy mt-3 text-4xl font-semibold">
            {externalSourceSnapshots.length}
          </p>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            Official source snapshots now back the public method page and the
            admin review surface.
          </p>
        </article>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="reading-panel rounded-[2rem] p-6">
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/sources" className="chip">
              Source queue
            </Link>
            <Link href="/admin/community" className="chip">
              Moderation queue
            </Link>
            <Link href="/admin/consultancies" className="chip">
              Consultancy claims
            </Link>
          </div>

          <h2 className="display-copy mt-6 text-3xl font-semibold">
            Launch checklist
          </h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--foreground)]">
            {launchChecklist.map((item) => (
              <li
                key={item}
                className="rounded-[1.4rem] border border-[var(--line)] bg-white px-4 py-3"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="reading-panel rounded-[2rem] p-6">
          <h2 className="display-copy text-3xl font-semibold">
            Environment readiness
          </h2>
          <div className="mt-5 space-y-3">
            {requiredEnvKeys.map((item) => (
              <div
                key={item.key}
                className="rounded-[1.4rem] border border-[var(--line)] bg-white px-4 py-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold">{item.key}</p>
                  <span className="chip">
                    {item.requiredForLaunch ? "Required" : "Optional"}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                  {item.purpose}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
