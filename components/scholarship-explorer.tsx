"use client";

import { useMemo, useState } from "react";
import type { ScholarshipListing } from "@/lib/site-data";

type ScholarshipExplorerProps = {
  scholarships: ScholarshipListing[];
};

export function ScholarshipExplorer({
  scholarships,
}: ScholarshipExplorerProps) {
  const [query, setQuery] = useState("");
  const [destination, setDestination] = useState("All");
  const [degree, setDegree] = useState("All");

  const filtered = useMemo(() => {
    return scholarships.filter((scholarship) => {
      const q = query.toLowerCase();
      const matchesQuery =
        scholarship.name.toLowerCase().includes(q) ||
        scholarship.fitSignal.toLowerCase().includes(q);
      const matchesDestination =
        destination === "All" || scholarship.destinationName === destination;
      const matchesDegree = degree === "All" || scholarship.degree === degree;
      return matchesQuery && matchesDestination && matchesDegree;
    });
  }, [degree, destination, query, scholarships]);

  const destinations = [
    "All",
    ...new Set(scholarships.map((scholarship) => scholarship.destinationName)),
  ];
  const degrees = [
    "All",
    ...new Set(scholarships.map((scholarship) => scholarship.degree)),
  ];

  return (
    <div className="space-y-6">
      <section className="reading-panel rounded-[2rem] p-5 md:p-6">
        <div className="grid gap-4 md:grid-cols-[1.5fr_0.8fr_0.7fr]">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Search scholarships
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by scholarship name or fit signal"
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
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Degree
            </span>
            <select
              value={degree}
              onChange={(event) => setDegree(event.target.value)}
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 outline-none"
            >
              {degrees.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <div className="grid gap-4">
        {filtered.map((scholarship) => (
          <article
            key={scholarship.slug}
            className="reading-panel rounded-[2rem] p-5 md:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="chip">{scholarship.destinationName}</span>
                  <span className="chip">{scholarship.degree}</span>
                </div>
                <h2 className="display-copy mt-4 text-2xl font-semibold">
                  {scholarship.name}
                </h2>
              </div>
              <span className="accent-pill">
                {scholarship.coverage}
              </span>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              <div className="rounded-[1.25rem] border border-[var(--line)] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Deadline
                </p>
                <p className="mt-2 text-sm leading-6">{scholarship.deadline}</p>
              </div>
              <div className="rounded-[1.25rem] border border-[var(--line)] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  English requirement
                </p>
                <p className="mt-2 text-sm leading-6">
                  {scholarship.englishRequirement}
                </p>
              </div>
              <div className="rounded-[1.25rem] border border-[var(--line)] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Last checked
                </p>
                <p className="mt-2 text-sm leading-6">
                  {scholarship.lastVerifiedAt}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              {scholarship.summary}
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <section className="rounded-[1.25rem] border border-[var(--line)] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Good fit for
                </p>
                <p className="mt-2 text-sm leading-7">{scholarship.fitSignal}</p>
              </section>
              <section className="rounded-[1.25rem] border border-[var(--line)] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  What to prepare first
                </p>
                <p className="mt-2 text-sm leading-7">{scholarship.whatToPrepare}</p>
              </section>
            </div>

            <div className="mt-5 rounded-[1.25rem] border border-[var(--line)] bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Why this is worth checking
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-7">
                {scholarship.details.map((detail) => (
                  <li key={detail}>- {detail}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-[1.25rem] border border-[rgba(155,61,45,0.18)] bg-[rgba(155,61,45,0.06)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--danger)]">
                Before you open the official page
              </p>
              <p className="mt-2 text-sm leading-7">{scholarship.watchOut}</p>
            </div>

            <a
              href={scholarship.officialUrl}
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
            No scholarships match the current filters.
          </div>
        ) : null}
      </div>
    </div>
  );
}
