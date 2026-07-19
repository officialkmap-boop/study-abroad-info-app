"use client";

import { useMemo, useState } from "react";
import {
  calculateFirstYearBdt,
  getFundingDifference,
  readBdtAmount,
} from "@/lib/cost-plan";
import type { OfficialResearchRoute } from "@/lib/public-source-snapshot";
import type { DestinationProfile } from "@/lib/site-data";

type CostResearchRoute = Pick<
  OfficialResearchRoute,
  "label" | "reviewStatus" | "url"
>;

type CostPlannerDestination = Pick<DestinationProfile, "name" | "slug"> & {
  sourceCards: CostResearchRoute[];
  programmeSearchSources: CostResearchRoute[];
};

type CostPlannerProps = {
  destinations: CostPlannerDestination[];
  initialDestinationSlug?: string;
  initialFamilyBudget?: number;
};

function formatBDT(value: number) {
  return `BDT ${value.toLocaleString("en-BD")}`;
}

export function CostPlanner({
  destinations,
  initialDestinationSlug,
  initialFamilyBudget,
}: CostPlannerProps) {
  const hasInitialDestination = destinations.some(
    (destination) => destination.slug === initialDestinationSlug,
  );
  const [destinationSlug, setDestinationSlug] = useState(
    hasInitialDestination ? initialDestinationSlug! : "",
  );
  const [tuition, setTuition] = useState("");
  const [living, setLiving] = useState("");
  const [setup, setSetup] = useState("");
  const [familyBudget, setFamilyBudget] = useState(
    initialFamilyBudget ? String(initialFamilyBudget) : "",
  );

  const selectedDestination = destinations.find(
    (destination) => destination.slug === destinationSlug,
  );
  const total = useMemo(
    () => calculateFirstYearBdt({ tuition, living, setup }),
    [living, setup, tuition],
  );
  const budget = readBdtAmount(familyBudget);
  const fundingDifference = getFundingDifference(total, budget);
  const hasInputs = total > 0;

  return (
    <div className="space-y-6">
      <section className="reading-panel rounded-[2rem] p-6">
        <span className="section-label">Your verified-input plan</span>
        <h2 className="display-copy mt-4 text-3xl font-semibold">
          Build a first-year BDT total from the numbers you can verify today.
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-[var(--muted)]">
          StudyJatra does not publish a generic BDT range while its source inputs
          are awaiting human review. Enter the current programme fee and city
          costs you have checked instead. This calculator never treats expected
          part-time income or a possible scholarship as guaranteed funding.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-semibold text-[var(--muted)]">
            Destination
            <select
              value={destinationSlug}
              onChange={(event) => setDestinationSlug(event.target.value)}
              className="soft-field mt-2"
            >
              <option value="">Choose a destination</option>
              {destinations.map((destination) => (
                <option key={destination.slug} value={destination.slug}>
                  {destination.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            Family funding available for year one (BDT)
            <input
              inputMode="numeric"
              min="0"
              onChange={(event) => setFamilyBudget(event.target.value)}
              placeholder="For example: 2500000"
              type="number"
              value={familyBudget}
              className="soft-field mt-2"
            />
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            Current programme tuition and mandatory fees (BDT)
            <input
              inputMode="numeric"
              min="0"
              onChange={(event) => setTuition(event.target.value)}
              placeholder="Enter a current official/programme quote"
              type="number"
              value={tuition}
              className="soft-field mt-2"
            />
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)]">
            12-month housing and living plan (BDT)
            <input
              inputMode="numeric"
              min="0"
              onChange={(event) => setLiving(event.target.value)}
              placeholder="Enter a city-level planning amount"
              type="number"
              value={living}
              className="soft-field mt-2"
            />
          </label>
          <label className="block text-sm font-semibold text-[var(--muted)] md:col-span-2">
            Insurance, visa, travel, deposit, and other setup costs (BDT)
            <input
              inputMode="numeric"
              min="0"
              onChange={(event) => setSetup(event.target.value)}
              placeholder="Enter only costs you can explain to your family"
              type="number"
              value={setup}
              className="soft-field mt-2"
            />
          </label>
        </div>
      </section>

      <section className="signal-panel rounded-[2rem] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
          First-year plan
        </p>
        <p className="display-copy mt-3 text-4xl font-semibold">
          {hasInputs ? formatBDT(total) : "Add verified inputs"}
        </p>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--foreground)]">
          {hasInputs
            ? "This total is arithmetic over the values you entered, not a StudyJatra cost claim."
            : "Start with a programme fee quote and a city-level living estimate; leave unknown values blank until you can verify them."}
        </p>
        {fundingDifference !== null ? (
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            {fundingDifference >= 0
              ? `${formatBDT(fundingDifference)} remains before a contingency buffer.`
              : `${formatBDT(Math.abs(fundingDifference))} is still unfunded before a contingency buffer.`}
          </p>
        ) : null}
      </section>

      <section className="rounded-[2rem] border border-[var(--line)] bg-white p-6">
        <h2 className="display-copy text-2xl font-semibold">Official sources to open before entering a figure</h2>
        <p className="mt-3 leading-7 text-[var(--muted)]">
          These links passed an automated availability check. A research-only label
          means the page content still awaits human review and supports navigation,
          not a StudyJatra claim. Use your chosen university&apos;s current fee page and
          an attributable city-level cost source before entering a figure.
        </p>
        {selectedDestination?.sourceCards.length ? (
          <div className="mt-5 flex flex-wrap gap-3">
            {selectedDestination.sourceCards.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="cta-secondary cta-sm"
              >
                {source.label} · {source.reviewStatus === "human-reviewed"
                  ? "human reviewed"
                  : "research only"} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            {selectedDestination
              ? "No successful, current official source route is available for this destination."
              : "Choose a destination to see its checked official research routes."}
          </p>
        )}
      </section>

      <section className="rounded-[2rem] border border-[var(--line)] bg-white p-6">
        <h2 className="display-copy text-2xl font-semibold">
          Official programme and fee search
        </h2>
        <p className="mt-3 leading-7 text-[var(--muted)]">
          Start with a currently checked national or admissions directory, then open
          the individual university&apos;s current programme page before entering tuition
          or mandatory fees.
        </p>
        {selectedDestination?.programmeSearchSources.length ? (
          <div className="mt-5 flex flex-wrap gap-3">
            {selectedDestination.programmeSearchSources.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="cta-secondary cta-sm"
              >
                {source.label} · {source.reviewStatus === "human-reviewed"
                  ? "human reviewed"
                  : "research only"} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            {selectedDestination
              ? `No successful, current official programme-search route is available for ${selectedDestination.name}.`
              : "Choose a destination to see its official programme-search routes."}
          </p>
        )}
      </section>
    </div>
  );
}
