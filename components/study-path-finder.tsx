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
    <div className="editorial-panel rounded-[2rem] border border-[var(--line-strong)] p-5 shadow-[0_24px_60px_rgba(18,24,18,0.08)] md:p-6">
      <div>
        <span className="section-label">Start with your path</span>
        <h2 className="display-copy mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
          Build a shortlist before another tab steals your attention.
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-8 text-[var(--muted)]">
          Tell the app what you want to study, what your family can realistically
          carry, and what matters most. We will turn that into a first shortlist
          you can actually discuss.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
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

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="chip">{level}</span>
        <span className="chip">{selectedTrack.shortLabel}</span>
        {activeSubject ? <span className="chip">{activeSubject}</span> : null}
        <span className="chip">{selectedPriority.label}</span>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        {shortlist.map(({ destination, insight, fitsBudget, withinBudget }) => (
          <article
            key={destination.slug}
            className="rounded-[1.6rem] border border-[var(--line)] bg-[var(--surface-strong)] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="chip">{insight.fitBand}</span>
              <span className="text-sm font-semibold text-[var(--muted)]">
                {withinBudget
                  ? "Inside budget"
                  : fitsBudget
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
            <div className="mt-3 rounded-[1.2rem] border border-[var(--line)] bg-white px-4 py-3 text-sm leading-7 text-[var(--foreground)]">
              {insight.decisionReasons.slice(0, 2).map((reason) => (
                <p key={reason}>- {reason}</p>
              ))}
            </div>
            <div className="mt-4 rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-3 text-sm leading-7 text-[var(--foreground)]">
              BDT {destination.annualCostBDT.annualLow.toLocaleString()} -{" "}
              {destination.annualCostBDT.annualHigh.toLocaleString()} per year
            </div>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              {withinBudget
                ? "This one stays inside the selected budget lens."
                : fitsBudget
                  ? "This one could work, but the money story needs tighter planning."
                  : "This one is more of a stretch unless the scholarship story improves."}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
        <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">
          These are first-look countries, not the final answer. The next screen
          should help you understand why they surfaced, what the family risk is,
          and which universities are worth opening first.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href={shortlistHref} className="cta-primary cta-sm">
            Build my shortlist
          </Link>
          <Link
            href={{
              pathname: "/destinations",
              query: { level, track, priority, budget, subject: activeSubject },
            }}
            className="cta-secondary cta-sm"
          >
            Browse all countries
          </Link>
        </div>
      </div>
    </div>
  );
}
