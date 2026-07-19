"use client";

import { useMemo, useState } from "react";
import type { OfficialResearchRoute } from "@/lib/public-source-snapshot";

type ScholarshipExplorerProps = {
  destinationOptions: string[];
  initialDestination?: string;
  sources: OfficialResearchRoute[];
};

export function ScholarshipExplorer({
  destinationOptions,
  initialDestination,
  sources,
}: ScholarshipExplorerProps) {
  const [query, setQuery] = useState("");
  const [destination, setDestination] = useState(
    destinationOptions.includes(initialDestination ?? "")
      ? initialDestination!
      : "All",
  );

  const filtered = useMemo(() => {
    return sources.filter((source) => {
      const q = query.toLowerCase();
      const matchesQuery =
        source.label.toLowerCase().includes(q) ||
        source.topic.toLowerCase().includes(q);
      const matchesDestination =
        destination === "All" || source.destinationName === destination;
      return matchesQuery && matchesDestination;
    });
  }, [destination, query, sources]);

  const destinations = ["All", ...destinationOptions];

  return (
    <div className="space-y-6">
      <section className="reading-panel rounded-[2rem] p-5 md:p-6">
        <div className="grid gap-4 md:grid-cols-[1.5fr_0.8fr]">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Search scholarships
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search official scholarship routes"
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 outline-none"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Destination
            </span>
            <select
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 outline-none"
            >
              {destinations.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <div className="grid gap-4">
        {filtered.map((source) => (
          <article
            key={source.id}
            className="reading-panel rounded-[2rem] p-5 md:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="chip">{source.destinationName}</span>
                  <span className="chip">Official source</span>
                  <span className="chip">
                    {source.reviewStatus === "human-reviewed"
                      ? "Human reviewed"
                      : "Research only"}
                  </span>
                </div>
                <h2 className="display-copy mt-4 text-2xl font-semibold">
                  {source.label}
                </h2>
              </div>
              <span className="accent-pill">Official discovery route</span>
            </div>

            <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
              Open this official page to research the current scholarship options
              for your own study level and circumstances.
            </p>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <div className="rounded-[1.25rem] border border-[var(--line)] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Practical check
                </p>
                <p className="mt-2 text-sm leading-6">
                  Check the current award owner, eligible study level, applicant
                  country, and application route.
                </p>
              </div>
              <div className="rounded-[1.25rem] border border-[var(--line)] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Before adding it to your plan
                </p>
                <p className="mt-2 text-sm leading-6">
                  Confirm funding, eligibility, deadline, and documents on the
                  provider page. Do not budget an award before confirmation.
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Link successfully checked {source.lastCheckedAt}. This is a discovery
              route, not a funding promise. {source.reviewStatus === "research-only"
                ? "Its content is still awaiting human review, so StudyJatra is not asserting any award terms from it."
                : "Its current source version has completed human review."}
            </p>

            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-semibold"
            >
              Open official scholarship source
            </a>
          </article>
        ))}

        {filtered.length === 0 ? (
          <div className="reading-panel rounded-[2rem] p-6 text-[var(--muted)]">
            {destination === "All"
              ? "No checked scholarship discovery routes match the current filters."
              : `No successful, current official scholarship route is available for ${destination}. Check source review status before relying on funding.`}
          </div>
        ) : null}
      </div>
    </div>
  );
}
