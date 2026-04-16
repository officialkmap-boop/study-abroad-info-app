"use client";

import { useMemo, useState } from "react";
import {
  getCountryTrackInsight,
  studyTracks,
  type StudyTrackSlug,
} from "@/lib/decision-data";
import type { DestinationProfile } from "@/lib/site-data";

type CostPlannerProps = {
  destinations: DestinationProfile[];
};

export function CostPlanner({ destinations }: CostPlannerProps) {
  const [budget, setBudget] = useState(2500000);
  const [track, setTrack] = useState<StudyTrackSlug>("business");
  const [scenario, setScenario] = useState<"minimum" | "realistic" | "comfortable">(
    "realistic",
  );

  const sorted = useMemo(() => {
    const scenarioMultiplier =
      scenario === "minimum" ? 0.94 : scenario === "comfortable" ? 1.12 : 1;

    return [...destinations]
      .map((destination) => {
        const insight = getCountryTrackInsight(destination, track, "affordability");
        const scenarioLow = Math.round(
          destination.annualCostBDT.annualLow * scenarioMultiplier,
        );
        const scenarioHigh = Math.round(
          destination.annualCostBDT.annualHigh * scenarioMultiplier,
        );

        return {
          destination,
          insight,
          scenarioLow,
          scenarioHigh,
        };
      })
      .sort((a, b) => a.scenarioLow - b.scenarioLow);
  }, [destinations, scenario, track]);

  return (
    <div className="space-y-6">
      <section className="reading-panel rounded-[2rem] p-6">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="section-label">Budget lens</span>
            <h2 className="display-copy mt-4 text-3xl font-semibold">
              Start with what your family can realistically carry for this subject path.
            </h2>
            <p className="mt-4 leading-7 text-[var(--muted)]">
              This page is meant to calm the shortlist down. Pick the subject
              lane first, then pressure-test whether the total BDT story still
              makes sense.
            </p>
          </div>
          <div className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold text-[var(--muted)]">
                Study track
                <select
                  value={track}
                  onChange={(event) =>
                    setTrack(event.target.value as StudyTrackSlug)
                  }
                  className="soft-field mt-2"
                >
                  {studyTracks.map((option) => (
                    <option key={option.slug} value={option.slug}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-semibold text-[var(--muted)]">
                Budget scenario
                <select
                  value={scenario}
                  onChange={(event) =>
                    setScenario(
                      event.target.value as
                        | "minimum"
                        | "realistic"
                        | "comfortable",
                    )
                  }
                  className="soft-field mt-2"
                >
                  <option value="minimum">Minimum survival budget</option>
                  <option value="realistic">Realistic student budget</option>
                  <option value="comfortable">Comfortable city budget</option>
                </select>
              </label>
            </div>

            <label className="mt-4 block text-sm font-semibold text-[var(--muted)]">
              Annual budget (BDT)
            </label>
            <input
              type="range"
              min={800000}
              max={5000000}
              step={100000}
              value={budget}
              onChange={(event) => setBudget(Number(event.target.value))}
              className="mt-4 w-full"
            />
            <div className="mt-3 flex items-center justify-between gap-4">
              <p className="display-copy text-3xl font-semibold">
                BDT {budget.toLocaleString()}
              </p>
              <p className="text-sm text-[var(--muted)]">
                FX snapshot: {destinations[0]?.annualCostBDT.snapshotDate}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4">
        {sorted.map(({ destination, insight, scenarioLow, scenarioHigh }) => {
          const withinBudget = budget >= scenarioLow;
          return (
            <article
              key={destination.slug}
              className="reading-panel rounded-[2rem] p-5 md:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <span className="chip">{destination.name}</span>
                    <span className="chip">{destination.region}</span>
                  </div>
                  <h3 className="display-copy mt-4 text-2xl font-semibold">
                    BDT {scenarioLow.toLocaleString()} -{" "}
                    {scenarioHigh.toLocaleString()}
                  </h3>
                </div>
                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    withinBudget
                      ? "accent-pill"
                      : "border border-[var(--line)] bg-white text-[var(--foreground)]"
                  }`}
                >
                  {withinBudget ? "Inside your current budget band" : "Likely above your current budget band"}
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {insight.summary}
              </p>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                    Best subject lanes
                  </p>
                  <p className="mt-2 text-sm leading-6">
                    {insight.topSubjects.join(", ")}
                  </p>
                </div>
                <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                    Family lens
                  </p>
                  <p className="mt-2 text-sm leading-6">{insight.familyLens}</p>
                </div>
                <div className="rounded-[1.2rem] border border-[var(--line)] bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                    Watch-out
                  </p>
                  <p className="mt-2 text-sm leading-6">{insight.watchOut}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
