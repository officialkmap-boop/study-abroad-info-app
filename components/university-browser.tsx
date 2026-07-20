"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { UniversityShortlistButton } from "@/components/university-shortlist-button";
import {
  parseUniversityShortlistEntries,
  UNIVERSITY_SHORTLIST_EVENT,
  UNIVERSITY_SHORTLIST_KEY,
} from "@/lib/university-shortlist";
import type { UniversityProfile } from "@/lib/university-data";

type UniversityBrowserProps = {
  universities: UniversityProfile[];
  track: string;
  showDestinationFilter?: boolean;
};

const reviewOptions = ["All review states", "Programme review required"] as const;

export function UniversityBrowser({
  universities,
  track,
  showDestinationFilter = true,
}: UniversityBrowserProps) {
  const [query, setQuery] = useState("");
  const [reviewState, setReviewState] = useState<(typeof reviewOptions)[number]>(
    "All review states",
  );
  const [destination, setDestination] = useState("All countries");
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    const sync = () => {
      setSavedSlugs(
        parseUniversityShortlistEntries(
          window.localStorage.getItem(UNIVERSITY_SHORTLIST_KEY),
        ).map((item) => item.slug),
      );
    };

    sync();
    window.addEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(UNIVERSITY_SHORTLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const destinations = useMemo(
    () => ["All countries", ...new Set(universities.map((item) => item.destinationName))],
    [universities],
  );

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();

    return universities
      .map((university, index) => ({ university, index }))
      .filter(({ university }) => {
        const reviewMatch =
          reviewState === "All review states" || university.band === reviewState;
        const destinationMatch =
          destination === "All countries" ||
          university.destinationName === destination;
        const queryMatch =
          !q ||
          university.name.toLowerCase().includes(q) ||
          university.destinationName.toLowerCase().includes(q) ||
          university.city.toLowerCase().includes(q);

        return reviewMatch && destinationMatch && queryMatch;
      })
      .sort((left, right) => left.index - right.index)
      .map(({ university }) => university);
  }, [deferredQuery, destination, reviewState, universities]);

  const compareItems = useMemo(
    () =>
      selectedSlugs
        .map((slug) => filtered.find((item) => item.slug === slug))
        .filter((item): item is UniversityProfile => Boolean(item)),
    [filtered, selectedSlugs],
  );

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

  return (
    <div className="space-y-8">
      <section className="signal-panel rounded-[1.6rem] p-4 sm:p-5 md:rounded-[2rem] md:p-7">
        <div
          className={`grid gap-4 ${
            showDestinationFilter
              ? "xl:grid-cols-[1.1fr_0.78fr_0.9fr_0.82fr]"
              : "xl:grid-cols-[1.2fr_0.8fr_0.88fr]"
          }`}
        >
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Search by university or city
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try Munich or Toronto"
              className="soft-field"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Review state
            </span>
            <select
              value={reviewState}
              onChange={(event) =>
                setReviewState(event.target.value as (typeof reviewOptions)[number])
              }
              className="soft-field"
            >
              {reviewOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          {showDestinationFilter ? (
            <label className="space-y-2">
              <span className="text-sm font-semibold text-[var(--muted)]">
                Country
              </span>
              <select
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
                className="soft-field"
              >
                {destinations.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 md:mt-5">
          <span className="chip">{filtered.length} university options</span>
          <span className="chip">Official programme review required</span>
          <span className="chip">Select up to 3 to compare</span>
          <span className="chip">{savedSlugs.length} saved for family review</span>
          {savedSlugs.length ? (
            <Link href="/shortlist" className="cta-secondary cta-sm w-full sm:w-auto">
              Open saved shortlist
            </Link>
          ) : null}
        </div>

        <div className="mt-4 rounded-[1.25rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4 text-sm leading-7 text-[var(--muted)] md:mt-5 md:rounded-[1.5rem] md:p-5 md:leading-8">
          University cards are planning prompts, not verified programme profiles.
          Open the university&apos;s official page to confirm current programme,
          admissions, funding, and ranking details before saving a final choice.
        </div>
      </section>

      {compareItems.length >= 2 ? (
        <section className="leaderboard-row rounded-[1.6rem] p-4 sm:p-5 md:rounded-[2rem] md:p-7">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div>
              <span className="section-label">Compare universities</span>
              <h2 className="display-copy mt-5 text-3xl font-semibold leading-[1.1]">
                Put the serious options on one screen before you decide
              </h2>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link
                href={{
                  pathname: "/compare/universities",
                  query: {
                    track,
                    slugs: selectedSlugs.join(","),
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

          <div className="mt-6 grid gap-4 lg:mt-7 lg:gap-5 lg:grid-cols-3">
            {compareItems.map((university) => (
              <article
                key={university.slug}
                className="leaderboard-row rounded-[1.25rem] p-4 sm:p-5 md:rounded-[1.5rem]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="display-copy text-2xl font-semibold">
                    {university.name}
                  </h3>
                  <span className="chip">{university.band}</span>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {university.destinationName} - {university.city}
                </p>
                <p className="mt-4 text-sm leading-8">{university.totalCostLabel}</p>
                <p className="mt-3 text-sm leading-8 text-[var(--muted)]">
                  {university.outcomeLens}
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <div className="grid gap-4 md:gap-5 xl:grid-cols-2">
        {filtered.map((university, index) => (
            <article
              key={university.slug}
              className="leaderboard-row rounded-[1.45rem] p-4 sm:p-5 md:rounded-[1.95rem] md:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[1.2rem] border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] text-sm font-semibold text-[var(--brand)]">
                    #{index + 1}
                  </div>
                  <div>
                    <p className="kicker-stat">Listed option</p>
                    <h2 className="display-copy text-[1.7rem] font-semibold leading-[1.08] sm:text-2xl">
                      {university.name}
                    </h2>
                    <p className="text-sm text-[var(--muted)]">
                      {university.city} - {university.destinationName} - {university.band}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="chip">Planning profile</span>
                </div>
              </div>

              <div className="mt-5 grid gap-4 xl:mt-6 xl:gap-5 xl:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <span className="chip">{university.institutionType}</span>
                    <span className="chip">
                      {university.internationalStudentSignal}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-8">{university.verdict}</p>
                  <div className="mt-4 rounded-[1.3rem] border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                      Ranking verification
                    </p>
                    <p className="mt-2 text-sm leading-8 text-[var(--muted)]">
                      Check current publisher and university pages before using a
                      ranking in your decision.
                    </p>
                  </div>

                  <p className="mt-5 text-sm leading-8 text-[var(--muted)]">
                    Programme review: {university.strongestSubjects.join(", ")}
                  </p>
                  <p className="mt-3 text-sm leading-8 text-[var(--muted)]">
                    {university.totalCostLabel}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="rounded-[1.3rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                      Location and city reality
                    </p>
                    <p className="mt-2 text-sm leading-8">{university.locationLine}</p>
                    <p className="mt-2 text-sm leading-8 text-[var(--muted)]">
                      {university.weatherSummary}
                    </p>
                    <p className="mt-2 text-sm leading-8 text-[var(--muted)]">
                      {university.cityKnownFor}
                    </p>
                    <p className="mt-2 text-sm leading-8 text-[var(--muted)]">
                      {university.cityWorkMarket}
                    </p>
                  </div>

                  <div className="rounded-[1.35rem] border border-dashed border-[var(--line)] bg-[rgba(255,255,255,0.68)] p-4 text-sm leading-8 text-[var(--muted)]">
                    This is a planning shortlist prompt. Confirm current programme,
                    admissions, funding, and ranking details on the university&apos;s
                    official pages before making a final decision.
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={{
                    pathname: `/universities/${university.slug}`,
                    query: { track },
                  }}
                  className="cta-primary cta-sm w-full sm:w-auto"
                >
                  Open university page
                </Link>
                <Link
                  href={{
                    pathname: `/destinations/${university.destinationSlug}`,
                    query: { track },
                  }}
                  className="cta-secondary cta-sm w-full sm:w-auto"
                >
                  Open country page
                </Link>
                <button
                  type="button"
                  onClick={() => toggleCompare(university.slug)}
                  className="cta-secondary cta-sm w-full sm:w-auto"
                >
                  {selectedSlugs.includes(university.slug)
                    ? "Remove from compare"
                    : "Add to compare"}
                </button>
                <UniversityShortlistButton
                  slug={university.slug}
                  compact
                  evidenceSnapshot={university.programmeEvidenceSnapshot}
                />
              </div>
            </article>
        ))}
      </div>
    </div>
  );
}
