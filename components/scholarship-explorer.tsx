"use client";

import { useMemo, useState } from "react";
import type { ScholarshipResearchRecord } from "@/lib/country-research";

type ScholarshipExplorerProps = {
  destinationOptions: string[];
  initialDestination?: string;
  records: ScholarshipResearchRecord[];
};

export function ScholarshipExplorer({ destinationOptions, initialDestination, records }: ScholarshipExplorerProps) {
  const [query, setQuery] = useState("");
  const [destination, setDestination] = useState(
    destinationOptions.includes(initialDestination ?? "") ? initialDestination! : "All",
  );
  const destinations = ["All", ...destinationOptions];
  const filtered = useMemo(() => records.filter((record) => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || [record.name, record.studyLevel, record.coverage, record.bangladeshEligibility]
      .some((value) => value.toLowerCase().includes(q));
    const matchesDestination = destination === "All" || record.countrySlug === destination;
    return matchesQuery && matchesDestination;
  }), [destination, query, records]);

  return (
    <div className="space-y-6">
      <section className="reading-panel rounded-[2rem] p-5 md:p-6">
        <div className="grid gap-4 md:grid-cols-[1.5fr_0.8fr]">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">Search award, level, coverage or eligibility</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try master's, Bangladesh, tuition or assistantship" className="soft-field" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">Destination</span>
            <select value={destination} onChange={(event) => setDestination(event.target.value)} className="soft-field">
              {destinations.map((option) => <option key={option} value={option}>{option === "All" ? option : option.toUpperCase()}</option>)}
            </select>
          </label>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        {filtered.map((record) => (
          <article key={`${record.countrySlug}-${record.name}`} className="reading-panel rounded-[2rem] p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="chip">{record.countrySlug.toUpperCase()}</span>
                  <span className="chip">{record.type === "named-award" ? "Named award" : "Official research route"}</span>
                  <span className="chip">Checked {record.checkedAt}</span>
                </div>
                <h2 className="display-copy mt-4 text-2xl font-semibold">{record.name}</h2>
              </div>
            </div>
            <dl className="mt-5 grid gap-3 text-sm leading-7">
              <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4"><dt className="font-semibold">Study level</dt><dd className="mt-1 text-[var(--muted)]">{record.studyLevel}</dd></div>
              <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4"><dt className="font-semibold">Bangladesh eligibility</dt><dd className="mt-1 text-[var(--muted)]">{record.bangladeshEligibility}</dd></div>
              <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4"><dt className="font-semibold">Coverage</dt><dd className="mt-1 text-[var(--muted)]">{record.coverage}</dd></div>
              <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4"><dt className="font-semibold">Deadline/status</dt><dd className="mt-1 text-[var(--muted)]">{record.deadline}</dd></div>
              <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4"><dt className="font-semibold">Application route</dt><dd className="mt-1 text-[var(--muted)]">{record.applicationRoute}</dd></div>
              <div className="rounded-[1.2rem] border border-[rgba(155,61,45,0.18)] bg-[rgba(155,61,45,0.06)] p-4"><dt className="font-semibold">Funding realism</dt><dd className="mt-1 text-[var(--muted)]">{record.realism}</dd></div>
            </dl>
            <a href={record.sourceUrl} target="_blank" rel="noreferrer" className="cta-secondary cta-sm mt-5">Open official source ↗</a>
          </article>
        ))}
        {filtered.length === 0 ? <p className="reading-panel rounded-[2rem] p-6 text-[var(--muted)]">No evidence-backed record matches these filters.</p> : null}
      </div>
    </div>
  );
}
