"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import {
  getPriorityOption,
  getRankedDestinationMatches,
  getStudyTrack,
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
  const [subject, setSubject] = useState("");

  const deferredTrack = useDeferredValue(track);
  const deferredPriority = useDeferredValue(priority);
  const selectedTrack = getStudyTrack(track);
  const selectedPriority = getPriorityOption(priority);
  const subjectOptions = selectedTrack.subjectExamples;
  const activeSubject = subjectOptions.includes(subject) ? subject : "";

  const shortlist = useMemo(() => {
    return getRankedDestinationMatches(
      destinations,
      deferredTrack,
      deferredPriority,
      budget,
      level,
      activeSubject,
    ).slice(0, 3);
  }, [activeSubject, budget, deferredPriority, deferredTrack, destinations, level]);

  const shortlistHref = {
    pathname: "/shortlist",
    query: {
      budget,
      level,
      priority,
      subject: activeSubject,
      track,
    },
  };

  return (
    <div className="signal-panel rounded-[1.6rem] p-4 sm:p-5 md:rounded-[2rem] md:p-7">
      <div className="reading-measure-wide">
        <span className="section-label">Start with your path</span>
        <h2 className="display-copy mt-4 text-[1.9rem] font-semibold leading-[1.08] md:mt-5 md:text-[2.55rem]">
          Build a shortlist before another tab steals your attention.
        </h2>
        <p className="mt-4 text-[0.98rem] leading-7 text-[var(--muted)] md:mt-5 md:text-base md:leading-8">
          Tell the app what you want to study, what your family can realistically
          carry, and what matters most. We will turn that into a first shortlist
          you can actually discuss.
        </p>
      </div>

      <div className="mt-6 grid gap-3 md:mt-8 md:gap-4 md:grid-cols-2 xl:grid-cols-5">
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
            Exact subject
          </span>
          <select
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className="soft-field"
          >
            <option value="">Any subject in this track</option>
            {subjectOptions.map((option) => (
              <option key={option} value={option}>
                {option}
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

      <div className="mt-4 flex flex-wrap gap-2 md:mt-5">
        <span className="chip">{level}</span>
        <span className="chip">{selectedTrack.shortLabel}</span>
        {activeSubject ? <span className="chip">{activeSubject}</span> : null}
        <span className="chip">{selectedPriority.label}</span>
      </div>

      <div className="mt-6 grid gap-3 md:mt-8 md:gap-4">
        {shortlist.map(({ destination, insight, fitsBudget, withinBudget }, index) => (
          <article
            key={destination.slug}
            className="leaderboard-row rounded-[1.35rem] p-4 sm:p-5 md:rounded-[1.7rem] md:p-6"
          >
            <div className="flex flex-col gap-4 sm:gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] text-sm font-semibold text-[var(--brand)] sm:h-11 sm:w-11">
                  #{index + 1}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="display-copy text-[1.7rem] font-semibold leading-[1.08] sm:text-2xl">
                      {destination.name}
                    </h3>
                    <span className="chip">{insight.fitBand}</span>
                  </div>
                  <p className="mt-2 max-w-3xl text-sm leading-7 text-[var(--foreground)] sm:mt-3 sm:leading-8">
                    {insight.summary}
                  </p>
                </div>
              </div>

              <div className="rounded-[1.1rem] border border-[var(--line)] bg-[rgba(255,255,255,0.72)] px-4 py-3 text-sm font-semibold text-[var(--muted)] sm:self-start lg:min-w-[220px]">
                {withinBudget
                  ? "Inside budget"
                  : fitsBudget
                    ? "Needs careful planning"
                    : "Budget stretch"}
              </div>
            </div>

            <div className="mt-4 grid gap-3 xl:mt-5 xl:gap-4 xl:grid-cols-[1.15fr_0.85fr]">
              <div className="rounded-[1.2rem] border border-[var(--line)] bg-[rgba(255,255,255,0.7)] px-4 py-4 text-sm leading-8 text-[var(--foreground)]">
                {insight.decisionReasons.slice(0, 2).map((reason) => (
                  <p key={reason}>- {reason}</p>
                ))}
              </div>

              <div className="space-y-3">
                <div className="rounded-[1.2rem] border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] px-4 py-3 text-sm leading-7 text-[var(--foreground)]">
                  BDT {destination.annualCostBDT.annualLow.toLocaleString()} -{" "}
                  {destination.annualCostBDT.annualHigh.toLocaleString()} per year
                </div>
                <p className="text-sm leading-7 text-[var(--muted)]">
                  Best subject lanes: {insight.topSubjects.join(", ")}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-4xl text-sm leading-7 text-[var(--muted)] sm:mt-5 sm:leading-8">
              {withinBudget
                ? "This one stays inside the selected budget lens."
                : fitsBudget
                  ? "This one could work, but the money story needs tighter planning."
                  : "This one is more of a stretch unless the scholarship story improves."}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-[var(--line)] pt-5 sm:mt-8 sm:pt-6 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <p className="max-w-2xl text-sm leading-8 text-[var(--muted)]">
          These are first-look countries, not the final answer. The next screen
          should help you understand why they surfaced, what the family risk is,
          and which universities are worth opening first.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href={shortlistHref} className="cta-primary cta-sm w-full sm:w-auto">
            Build my shortlist
          </Link>
          <Link
            href={{
              pathname: "/destinations",
              query: { level, track, priority, budget, subject: activeSubject },
            }}
            className="cta-secondary cta-sm w-full sm:w-auto"
          >
            Browse all countries
          </Link>
        </div>
      </div>
    </div>
  );
}
