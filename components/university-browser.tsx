"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { UniversityShortlistButton } from "@/components/university-shortlist-button";
import {
  parseUniversityShortlist,
  UNIVERSITY_SHORTLIST_EVENT,
  UNIVERSITY_SHORTLIST_KEY,
} from "@/lib/university-shortlist";
import type { UniversityProfile } from "@/lib/university-data";

type UniversityBrowserProps = {
  universities: UniversityProfile[];
  track: string;
  showDestinationFilter?: boolean;
};

const bandOptions = [
  "All bands",
  "Prestige pick",
  "Balanced option",
  "Value pick",
] as const;

export function UniversityBrowser({
  universities,
  track,
  showDestinationFilter = true,
}: UniversityBrowserProps) {
  const [query, setQuery] = useState("");
  const [band, setBand] = useState<(typeof bandOptions)[number]>("All bands");
  const [destination, setDestination] = useState("All countries");
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    const sync = () => {
      setSavedSlugs(
        parseUniversityShortlist(
          window.localStorage.getItem(UNIVERSITY_SHORTLIST_KEY),
        ),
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

    return universities.filter((university) => {
      const bandMatch = band === "All bands" || university.band === band;
      const destinationMatch =
        destination === "All countries" ||
        university.destinationName === destination;
      const queryMatch =
        !q ||
        university.name.toLowerCase().includes(q) ||
        university.destinationName.toLowerCase().includes(q) ||
        university.city.toLowerCase().includes(q) ||
        university.strongestSubjects.some((subject) =>
          subject.toLowerCase().includes(q),
        );

      return bandMatch && destinationMatch && queryMatch;
    });
  }, [band, deferredQuery, destination, universities]);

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
    <div className="space-y-6">
      <section className="reading-panel rounded-[2rem] p-5 md:p-6">
        <div
          className={`grid gap-4 ${
            showDestinationFilter
              ? "xl:grid-cols-[1.05fr_0.75fr_0.8fr]"
              : "md:grid-cols-[1.15fr_0.85fr]"
          }`}
        >
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Search by university, city, or subject
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try Munich, MBA, AI, or Public Health"
              className="soft-field"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Lens
            </span>
            <select
              value={band}
              onChange={(event) =>
                setBand(event.target.value as (typeof bandOptions)[number])
              }
              className="soft-field"
            >
              {bandOptions.map((option) => (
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

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="chip">{filtered.length} university options</span>
          <span className="chip">Track-aware shortlist</span>
          <span className="chip">Select up to 3 to compare</span>
          <span className="chip">Open each page for cost, work, and evidence</span>
          <span className="chip">{savedSlugs.length} saved for family review</span>
          {savedSlugs.length ? (
            <Link href="/shortlist" className="cta-secondary cta-sm">
              Open saved shortlist
            </Link>
          ) : null}
        </div>
      </section>

      {compareItems.length >= 2 ? (
        <section className="reading-panel rounded-[2rem] p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="section-label">Compare universities</span>
              <h2 className="display-copy mt-4 text-3xl font-semibold">
                Put the serious options on one screen before you decide
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={{
                  pathname: "/compare/universities",
                  query: {
                    track,
                    slugs: selectedSlugs.join(","),
                  },
                }}
                className="cta-primary cta-sm"
              >
                Open compare page
              </Link>
              <button
                type="button"
                onClick={() => setSelectedSlugs([])}
                className="cta-secondary cta-sm"
              >
                Clear compare
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {compareItems.map((university) => (
              <article
                key={university.slug}
                className="rounded-[1.5rem] border border-[var(--line)] bg-white p-5"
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
                <p className="mt-4 text-sm leading-7">{university.totalCostLabel}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {university.outcomeLens}
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <div className="grid gap-4 xl:grid-cols-2">
        {filtered.map((university) => (
          <article
            key={university.slug}
            className="reading-panel rounded-[1.9rem] p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="display-copy text-2xl font-semibold">
                  {university.name}
                </h2>
                <p className="text-sm text-[var(--muted)]">
                  {university.city} - {university.band}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="chip">{university.institutionType}</span>
                <span className="chip">{university.internationalStudentSignal}</span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7">{university.verdict}</p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {university.rankingLabel}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Strongest for: {university.strongestSubjects.join(", ")}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {university.totalCostLabel}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={{
                  pathname: `/universities/${university.slug}`,
                  query: { track },
                }}
                className="cta-primary cta-sm"
              >
                Open university page
              </Link>
              <Link
                href={{
                  pathname: `/destinations/${university.destinationSlug}`,
                  query: { track },
                }}
                className="cta-secondary cta-sm"
              >
                Open country page
              </Link>
              <button
                type="button"
                onClick={() => toggleCompare(university.slug)}
                className="cta-secondary cta-sm"
              >
                {selectedSlugs.includes(university.slug)
                  ? "Remove from compare"
                  : "Add to compare"}
              </button>
              <UniversityShortlistButton slug={university.slug} compact />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
