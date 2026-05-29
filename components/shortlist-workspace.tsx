"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { CountryShortlistButton } from "@/components/country-shortlist-button";
import { SavedCountryShortlist } from "@/components/saved-country-shortlist";
import { SavedUniversityShortlist } from "@/components/saved-university-shortlist";
import {
  buildUniversityDecisionCards,
  getFamilySummary,
  getRankedDestinationMatches,
  getStudyTrack,
  normalizeLevel,
  normalizePriority,
  normalizeTrack,
  priorityOptions,
  studyLevels,
  studyTracks,
  type PrioritySlug,
  type StudyLevel,
  type StudyTrackSlug,
} from "@/lib/decision-data";
import { type Locale } from "@/lib/locale";
import {
  getLocalizedLevelLabel,
  getLocalizedPriorityLabel,
  getLocalizedSubjectLabel,
  getLocalizedTrackShortLabel,
  getMainCopy,
} from "@/lib/main-copy";
import type { DestinationProfile } from "@/lib/site-data";
import { getUniversityTrackOfficialInsight } from "@/lib/university-track-official-insights";
import { getUniversityProfiles } from "@/lib/university-data";

gsap.registerPlugin(useGSAP);

type ShortlistWorkspaceProps = {
  destinations: DestinationProfile[];
  initialBudget: number;
  initialLevel: StudyLevel;
  initialPriority: PrioritySlug;
  initialSubject?: string;
  initialTrack: StudyTrackSlug;
  locale: Locale;
};

const budgetOptions = [
  { label: "Any budget", value: 0 },
  { label: "Under BDT 18 lakh", value: 1800000 },
  { label: "Under BDT 25 lakh", value: 2500000 },
  { label: "Under BDT 35 lakh", value: 3500000 },
  { label: "Stretch above BDT 35 lakh", value: 5000000 },
];

export function ShortlistWorkspace({
  destinations,
  initialBudget,
  initialLevel,
  initialPriority,
  initialSubject = "",
  initialTrack,
  locale,
}: ShortlistWorkspaceProps) {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const copy = getMainCopy(locale);
  const [budget, setBudget] = useState(initialBudget);
  const [level, setLevel] = useState<StudyLevel>(initialLevel);
  const [priority, setPriority] = useState<PrioritySlug>(initialPriority);
  const [subject, setSubject] = useState(initialSubject);
  const [track, setTrack] = useState<StudyTrackSlug>(initialTrack);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const deferredBudget = useDeferredValue(budget);
  const deferredPriority = useDeferredValue(priority);
  const deferredTrack = useDeferredValue(track);
  const selectedTrack = getStudyTrack(track);
  const subjectOptions = selectedTrack.subjectExamples;
  const activeSubject = subjectOptions.includes(subject) ? subject : "";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set("level", level);
    params.set("track", track);
    params.set("priority", priority);

    if (budget > 0) {
      params.set("budget", String(budget));
    } else {
      params.delete("budget");
    }

    if (activeSubject) {
      params.set("subject", activeSubject);
    } else {
      params.delete("subject");
    }

    window.history.replaceState(
      null,
      "",
      params.toString() ? `?${params.toString()}` : window.location.pathname,
    );
  }, [activeSubject, budget, level, priority, track]);

  const ranked = useMemo(
    () =>
      getRankedDestinationMatches(
        destinations,
        deferredTrack,
        deferredPriority,
        deferredBudget,
        level,
        activeSubject,
      ),
    [activeSubject, deferredBudget, deferredPriority, deferredTrack, destinations, level],
  );

  const topDestinations = ranked.slice(0, 5);
  const allUniversities = getUniversityProfiles(track);
  const shortlistTrackCoverage = topDestinations.map(({ destination, ...rest }) => {
    const cards = buildUniversityDecisionCards(destination, track).slice(0, 9);
    const trackBackedCards = cards
      .map((card) => ({
        card,
        trackInsight: getUniversityTrackOfficialInsight(card.name, track),
      }))
      .filter((item) => item.trackInsight);

    return {
      destination,
      ...rest,
      trackBackedCount: trackBackedCards.length,
      trackBackedNames: trackBackedCards.slice(0, 3).map((item) => item.card.name),
    };
  });
  const topFamilies = topDestinations.slice(0, 3).map(({ destination }) => ({
    destination,
    summary: getFamilySummary(destination, track),
  }));
  const universityHighlights = topDestinations
    .slice(0, 3)
    .flatMap(({ destination }) =>
      buildUniversityDecisionCards(destination, track)
        .slice(0, 2)
        .map((card) => ({
          ...card,
          country: destination.name,
          destinationSlug: destination.slug,
          trackInsight: getUniversityTrackOfficialInsight(card.name, track),
        })),
    );

  const compareItems = selectedSlugs
    .map((slug) => topDestinations.find((item) => item.destination.slug === slug))
    .filter((item): item is (typeof topDestinations)[number] => Boolean(item));

  const budgetLabel =
    locale === "bn"
      ? budget === 0
        ? "যেকোনো বাজেট"
        : budget === 1800000
          ? "BDT ১৮ লাখের নিচে"
          : budget === 2500000
            ? "BDT ২৫ লাখের নিচে"
            : budget === 3500000
              ? "BDT ৩৫ লাখের নিচে"
              : "BDT ৩৫ লাখের ওপরে টানতে হবে"
      : budgetOptions.find((option) => option.value === budget)?.label ??
        "Custom budget lens";
  const localizedBudgetOptions = budgetOptions.map((option) => ({
    ...option,
    localizedLabel:
      locale === "bn"
        ? option.value === 0
          ? "যেকোনো বাজেট"
          : option.value === 1800000
            ? "BDT ১৮ লাখের নিচে"
            : option.value === 2500000
              ? "BDT ২৫ লাখের নিচে"
              : option.value === 3500000
                ? "BDT ৩৫ লাখের নিচে"
                : "BDT ৩৫ লাখের ওপরে টানতে হবে"
        : option.label,
  }));

  const toggleCompare = (slug: string) => {
    setSelectedSlugs((current) => {
      if (current.includes(slug)) {
        return current.filter((item) => item !== slug);
      }

      if (current.length >= 3) {
        return [...current.slice(1), slug];
      }

      return [...current, slug];
    });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-shortlist-section]", {
          y: 30,
          autoAlpha: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
        });

        gsap.from("[data-country-card]", {
          y: 24,
          autoAlpha: 0,
          duration: 0.58,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "opacity,visibility,transform",
        });
      });
    },
    {
      scope: scopeRef,
      dependencies: [budget, level, priority, subject, track, selectedSlugs.join("|")],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={scopeRef} className="space-y-10">
      <section
        className="signal-panel rounded-[1.7rem] p-4 sm:p-5 md:rounded-[2.3rem] md:p-10"
        data-shortlist-section
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="section-label">{copy.shortlist.eyebrow}</span>
          <span className="chip">{getLocalizedLevelLabel(level, locale)}</span>
          <span className="chip">{getLocalizedTrackShortLabel(track, locale)}</span>
          <span className="chip">{getLocalizedPriorityLabel(priority, locale)}</span>
          {activeSubject ? (
            <span className="chip">{getLocalizedSubjectLabel(activeSubject, locale)}</span>
          ) : null}
        </div>

        <h1 className="display-copy mt-4 text-[2.15rem] font-semibold tracking-tight leading-[1.02] md:mt-5 md:text-6xl">
          {copy.shortlist.title}
        </h1>
        <p className="hero-subcopy mt-4 md:mt-5">
          {copy.shortlist.intro}
        </p>

        <div className="mt-6 grid gap-3 md:mt-8 md:gap-4 md:grid-cols-2 xl:grid-cols-5">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--ink-soft)]">
              {locale === "bn" ? "স্টাডি লেভেল" : "Study level"}
            </span>
            <select
              value={level}
              onChange={(event) => setLevel(normalizeLevel(event.target.value))}
              className="soft-field"
            >
              {studyLevels.map((option) => (
                <option key={option}>{getLocalizedLevelLabel(option, locale)}</option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--ink-soft)]">
              {locale === "bn" ? "স্টাডি ট্র্যাক" : "Study track"}
            </span>
            <select
              value={track}
              onChange={(event) => setTrack(normalizeTrack(event.target.value))}
              className="soft-field"
            >
              {studyTracks.map((option) => (
                <option key={option.slug} value={option.slug}>
                  {locale === "bn"
                    ? getLocalizedTrackShortLabel(option.slug, locale)
                    : option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--ink-soft)]">
              {locale === "bn" ? "নির্দিষ্ট সাবজেক্ট" : "Exact subject"}
            </span>
            <select
              value={activeSubject}
              onChange={(event) => setSubject(event.target.value)}
              className="soft-field"
            >
              <option value="">
                {locale === "bn" ? "এই ট্র্যাকের যেকোনো সাবজেক্ট" : "Any subject in this track"}
              </option>
              {subjectOptions.map((option) => (
                <option key={option} value={option}>
                  {getLocalizedSubjectLabel(option, locale)}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--ink-soft)]">
              {locale === "bn" ? "সবচেয়ে গুরুত্বপূর্ণ কী" : "What matters most"}
            </span>
            <select
              value={priority}
              onChange={(event) =>
                setPriority(normalizePriority(event.target.value))
              }
              className="soft-field"
            >
              {priorityOptions.map((option) => (
                <option key={option.slug} value={option.slug}>
                  {getLocalizedPriorityLabel(option.slug, locale)}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--ink-soft)]">
              {locale === "bn" ? "বাজেট লেন্স" : "Budget lens"}
            </span>
            <select
              value={budget}
              onChange={(event) => setBudget(Number(event.target.value))}
              className="soft-field"
            >
              {localizedBudgetOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.localizedLabel}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 grid gap-3 lg:mt-8 lg:gap-4 lg:grid-cols-3">
          <div className="leaderboard-row rounded-[1.2rem] p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              {copy.shortlist.surfacedTitle}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
              {copy.shortlist.surfacedBody}
            </p>
          </div>
          <div className="leaderboard-row rounded-[1.2rem] p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              {copy.shortlist.budgetTitle}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
              {budgetLabel}. The app keeps this visible so the ranking never gets
              treated as the whole decision.
            </p>
          </div>
          <div className="leaderboard-row rounded-[1.2rem] p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              {copy.shortlist.subjectTitle}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
              {activeSubject
                ? `${activeSubject} is refining the shortlist context inside the ${selectedTrack.shortLabel.toLowerCase()} lane.`
                : `You are currently comparing countries at the ${selectedTrack.shortLabel.toLowerCase()} track level.`}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-8">
          <Link href="/destinations" className="cta-secondary cta-sm w-full sm:w-auto">
            Browse all countries
          </Link>
          <Link
            href={{
              pathname: "/universities",
              query: { track },
            }}
            className="cta-secondary cta-sm w-full sm:w-auto"
          >
            Browse all universities
          </Link>
        </div>
      </section>

      {compareItems.length >= 2 ? (
        <section
          className="signal-panel rounded-[2rem] p-6 md:p-8"
          data-shortlist-section
        >
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div>
              <span className="section-label">Country compare</span>
              <h2 className="display-copy mt-4 text-3xl font-semibold">
                Put the serious country options on one screen
              </h2>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link
                href={{
                  pathname: "/compare/countries",
                  query: {
                    ...(budget > 0 ? { budget } : {}),
                    level,
                    priority,
                    slugs: selectedSlugs.join(","),
                    ...(activeSubject ? { subject: activeSubject } : {}),
                    track,
                  },
                }}
                className="cta-primary cta-sm w-full sm:w-auto"
              >
                Open compare page
              </Link>
              <button
                type="button"
                onClick={() => setSelectedSlugs([])}
                className="cta-secondary cta-sm w-full sm:w-auto"
              >
                Clear compare
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {compareItems.map(({ destination, insight, withinBudget, fitsBudget }) => (
              <article
                key={destination.slug}
                className="leaderboard-row rounded-[1.7rem] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="display-copy text-2xl font-semibold">
                    {destination.name}
                  </h3>
                  <span className="chip">{insight.fitBand}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                  {insight.summary}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  BDT {destination.annualCostBDT.annualLow.toLocaleString()} -{" "}
                  {destination.annualCostBDT.annualHigh.toLocaleString()} yearly
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {withinBudget
                    ? "Comfortable budget fit."
                    : fitsBudget
                      ? "Possible with discipline."
                      : "Needs a stronger money story."}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  Best lanes: {insight.topSubjects.join(", ")}
                </p>
                <div className="mt-3 rounded-[1.2rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] px-4 py-3 text-sm leading-7 text-[var(--foreground)]">
                  {insight.decisionReasons.slice(0, 2).map((reason) => (
                    <p key={reason}>- {reason}</p>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {insight.scholarshipLens}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {insight.workLens}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--danger)]">
                  {insight.watchOut}
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section data-shortlist-section>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <span className="section-label">Country shortlist</span>
            <h2 className="display-copy mt-4 text-4xl font-semibold tracking-tight">
              Five countries worth opening first
            </h2>
            <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
              These are the options that survive the subject lens, the budget
              lens, and your current priority. The goal here is to narrow
              confidently, not to admire every possible option.
            </p>
          </div>
          <span className="chip">{topDestinations.length} strong first-look countries</span>
        </div>

        <div className="grid gap-4 md:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {shortlistTrackCoverage.map(
            ({
              destination,
              insight,
              withinBudget,
              fitsBudget,
              trackBackedCount,
              trackBackedNames,
            }) => (
            <article
              key={destination.slug}
              data-country-card
              className="leaderboard-row rounded-[1.45rem] p-4 sm:p-5 md:rounded-[2rem] md:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="chip">{insight.fitBand}</span>
                <span className="text-sm font-semibold text-[var(--muted)]">
                  {withinBudget
                    ? "Comfortable budget fit"
                    : fitsBudget
                      ? "Possible with discipline"
                      : "Budget stretch"}
                </span>
              </div>

              <h3 className="display-copy mt-4 text-[2rem] font-semibold sm:mt-5 sm:text-3xl">
                {destination.name}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--foreground)] sm:mt-3">
                {insight.summary}
              </p>

              <div className="mt-4 grid gap-3">
                <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                    First-year cost lens
                  </p>
                  <p className="mt-2 text-sm leading-7">
                    BDT {destination.annualCostBDT.annualLow.toLocaleString()} -{" "}
                    {destination.annualCostBDT.annualHigh.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                    Strongest lanes
                  </p>
                  <p className="mt-2 text-sm leading-7">
                    {insight.topSubjects.join(", ")}
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                    What matters under this lens
                  </p>
                  <p className="mt-2 text-sm leading-7">{insight.priorityLens}</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {insight.subjectLens}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    {insight.levelLens}
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                    Official {selectedTrack.shortLabel} proof
                  </p>
                  <p className="mt-2 text-sm leading-7">
                    {trackBackedCount
                      ? `${trackBackedCount} university picks in this country already have official ${selectedTrack.shortLabel.toLowerCase()} program signals.`
                      : `This country still looks promising, but the official ${selectedTrack.shortLabel.toLowerCase()} program layer is thinner here right now.`}
                  </p>
                  {trackBackedNames.length ? (
                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                      First names to trust-check: {trackBackedNames.join(", ")}.
                    </p>
                  ) : null}
                </div>
              </div>

              <p className="mt-4 text-sm leading-7 text-[var(--danger)]">
                {insight.watchOut}
              </p>

              <div className="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:flex-wrap">
                <Link
                  href={{
                    pathname: `/destinations/${destination.slug}`,
                    query: { budget, level, priority, subject: activeSubject, track },
                  }}
                  className="cta-primary cta-sm w-full sm:w-auto"
                >
                  Open country scorecard
                </Link>
                <CountryShortlistButton slug={destination.slug} compact />
                <button
                  type="button"
                  onClick={() => toggleCompare(destination.slug)}
                  className="cta-secondary cta-sm w-full sm:w-auto"
                >
                  {selectedSlugs.includes(destination.slug)
                    ? "Remove from compare"
                    : "Add to compare"}
                </button>
              </div>
            </article>
          ),
          )}
        </div>
      </section>

      <section data-shortlist-section>
        <SavedCountryShortlist
          destinations={destinations}
          budget={budget}
          level={level}
          locale={locale}
          priority={priority}
          subject={activeSubject}
          track={track}
        />
      </section>

      <section data-shortlist-section>
        <div className="mb-6 max-w-3xl">
          <span className="section-label">Family summary</span>
          <h2 className="display-copy mt-4 text-4xl font-semibold tracking-tight">
            The simpler version for a parent, sponsor, or hard conversation
          </h2>
        </div>

        <div className="grid gap-4 lg:gap-5 lg:grid-cols-3">
          {topFamilies.map(({ destination, summary }) => (
            <article
              key={destination.slug}
              className="leaderboard-row rounded-[1.45rem] p-4 sm:p-5 md:rounded-[1.9rem] md:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="display-copy text-2xl font-semibold">
                  {destination.name}
                </h3>
                <span className="chip">{destination.region}</span>
              </div>
              <p className="mt-4 text-sm leading-7">{summary.headline}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {summary.totalCostLabel}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {summary.outcomeLabel}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--danger)]">
                {summary.caution}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section data-shortlist-section>
        <div className="mb-6 max-w-3xl">
          <span className="section-label">University first-look</span>
          <h2 className="display-copy mt-4 text-4xl font-semibold tracking-tight">
            Six universities to inspect before you open the full explorer
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {universityHighlights.map((item) => (
            <article
              key={`${item.country}-${item.name}`}
              className="leaderboard-row rounded-[1.35rem] p-4 sm:p-5 md:rounded-[1.7rem]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-[var(--muted)]">
                    {item.country} - {item.city}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="chip">{item.band}</span>
                  {item.trackInsight ? (
                    <span className="chip">Official {selectedTrack.shortLabel} signal</span>
                  ) : null}
                </div>
              </div>
              <p className="mt-4 text-sm leading-7">
                Strongest for: {item.strongestSubjects.join(", ")}
              </p>
              {item.trackInsight ? (
                <div className="mt-3 rounded-[1.2rem] border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] px-4 py-3 text-sm leading-7 text-[var(--foreground)]">
                  {item.trackInsight.summary}
                </div>
              ) : null}
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {item.costLens}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {item.outcomeLens}
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:flex-wrap">
                <Link
                  href={{
                    pathname: `/universities/${item.destinationSlug}-${item.name
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-+|-+$/g, "")}`,
                    query: { track },
                  }}
                  className="cta-primary cta-sm w-full sm:w-auto"
                >
                  Open university page
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section data-shortlist-section>
        <SavedUniversityShortlist
          universities={allUniversities}
          track={track}
          locale={locale}
        />
      </section>

      <section
        className="signal-panel rounded-[1.6rem] p-4 sm:p-5 md:rounded-[2rem] md:p-8"
        data-shortlist-section
      >
        <div className="max-w-3xl">
          <span className="section-label">Support tools</span>
          <h2 className="display-copy mt-4 text-3xl font-semibold">
            Use these only after the shortlist starts making sense
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--muted)]">
            Student evidence and the advisor should support the decision, not
            replace it. Once the shortlist feels honest, these tools help you
            pressure-test it.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/advisor" className="cta-secondary cta-sm w-full sm:w-auto">
            Ask the advisor
          </Link>
          <Link href="/community" className="cta-secondary cta-sm w-full sm:w-auto">
            Read student evidence
          </Link>
        </div>
      </section>
    </div>
  );
}
