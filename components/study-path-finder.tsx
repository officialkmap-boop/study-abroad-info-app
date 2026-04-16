"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import {
  getCountryTrackInsight,
  priorityOptions,
  studyLevels,
  studyTracks,
  type PrioritySlug,
  type StudyLevel,
  type StudyTrackSlug,
} from "@/lib/decision-data";
import type { DestinationProfile } from "@/lib/site-data";

type StudyPathFinderProps = {
  destinations: DestinationProfile[];
};

const budgetBands = [
  { label: "Under BDT 18 lakh", value: 1800000 },
  { label: "Under BDT 25 lakh", value: 2500000 },
  { label: "Under BDT 35 lakh", value: 3500000 },
  { label: "I can stretch higher", value: 5000000 },
];

export function StudyPathFinder({ destinations }: StudyPathFinderProps) {
  const [level, setLevel] = useState<StudyLevel>("Masters");
  const [track, setTrack] = useState<StudyTrackSlug>("business");
  const [priority, setPriority] = useState<PrioritySlug>("affordability");
  const [budget, setBudget] = useState(2500000);

  const deferredTrack = useDeferredValue(track);
  const deferredPriority = useDeferredValue(priority);

  const shortlist = useMemo(() => {
    return destinations
      .map((destination) => {
        const insight = getCountryTrackInsight(
          destination,
          deferredTrack,
          deferredPriority,
        );
        const budgetFit =
          destination.annualCostBDT.annualLow <= budget
            ? destination.annualCostBDT.annualHigh <= budget
              ? 2
              : 1
            : 0;
        const score = insight.score * 10 + budgetFit * 4;

        return { destination, insight, budgetFit, score };
      })
      .sort((left, right) => right.score - left.score)
      .slice(0, 3);
  }, [budget, deferredPriority, deferredTrack, destinations]);

  return (
    <div className="rounded-[2rem] border border-[var(--line-strong)] bg-[rgba(255,255,255,0.94)] p-5 shadow-[0_24px_60px_rgba(18,24,18,0.08)] md:p-6">
      <div>
        <span className="section-label">Start with your path</span>
        <h2 className="display-copy mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
          Start from your subject, budget, and future goal.
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-8 text-[var(--muted)]">
          Most students do not need more tabs. They need a calmer first
          shortlist. Tell the app what you want to study and what your family
          can realistically carry, then use the shortlist as your starting
          point.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--ink-soft)]">
            Study level
          </span>
          <select
            value={level}
            onChange={(event) => setLevel(event.target.value as StudyLevel)}
            className="soft-field"
          >
            {studyLevels.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--ink-soft)]">
            Study track
          </span>
          <select
            value={track}
            onChange={(event) =>
              setTrack(event.target.value as StudyTrackSlug)
            }
            className="soft-field"
          >
            {studyTracks.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--ink-soft)]">
            What matters most
          </span>
          <select
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as PrioritySlug)
            }
            className="soft-field"
          >
            {priorityOptions.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--ink-soft)]">
            Budget band
          </span>
          <select
            value={budget}
            onChange={(event) => setBudget(Number(event.target.value))}
            className="soft-field"
          >
            {budgetBands.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="chip">{level}</span>
        <span className="chip">
          {studyTracks.find((item) => item.slug === track)?.shortLabel}
        </span>
        <span className="chip">
          {priorityOptions.find((item) => item.slug === priority)?.label}
        </span>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        {shortlist.map(({ destination, insight, budgetFit }) => (
          <article
            key={destination.slug}
            className="rounded-[1.6rem] border border-[var(--line)] bg-[var(--surface-strong)] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="chip">{insight.fitBand}</span>
              <span className="text-sm font-semibold text-[var(--muted)]">
                {budgetFit === 2
                  ? "Inside budget"
                  : budgetFit === 1
                    ? "Needs careful planning"
                    : "Budget stretch"}
              </span>
            </div>
            <h3 className="display-copy mt-4 text-2xl font-semibold">
              {destination.name}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
              {insight.summary}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Best subject lanes: {insight.topSubjects.join(", ")}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {insight.priorityLens}
            </p>
            <div className="mt-4 rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-3 text-sm leading-7 text-[var(--foreground)]">
              BDT {destination.annualCostBDT.annualLow.toLocaleString()} -{" "}
              {destination.annualCostBDT.annualHigh.toLocaleString()} per year
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={{
                  pathname: `/destinations/${destination.slug}`,
                  query: {
                    level,
                    track,
                    priority,
                    budget,
                  },
                }}
                className="cta-primary cta-sm"
              >
                Review this path
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
        <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">
          This first pass is designed to reduce confusion, not to make the final
          decision for you. Use it to kill weak options early, then open the
          country page and compare the university picks with your family lens on.
        </p>
        <Link
          href={{
            pathname: "/destinations",
            query: { level, track, priority, budget },
          }}
          className="cta-secondary cta-sm"
        >
          Open the full shortlist
        </Link>
      </div>
    </div>
  );
}
