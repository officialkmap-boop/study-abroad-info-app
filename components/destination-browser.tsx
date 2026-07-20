"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { CountryShortlistButton } from "@/components/country-shortlist-button";
import { SavedCountryShortlist } from "@/components/saved-country-shortlist";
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
import {
  formatBdtCompact,
  getBudgetAssessment,
  getCountryResearch,
  getTuitionFact,
} from "@/lib/country-research";

gsap.registerPlugin(useGSAP);

type DestinationBrowserProps = {
  destinations: DestinationProfile[];
  initialBudget?: number;
  initialLevel?: StudyLevel;
  initialPriority?: PrioritySlug;
  initialSubject?: string;
  initialTrack?: StudyTrackSlug;
};

const budgetOptions = [
  { label: "Any budget", value: 0 },
  { label: "Up to BDT 18L", value: 1800000 },
  { label: "Up to BDT 25L", value: 2500000 },
  { label: "Up to BDT 35L", value: 3500000 },
  { label: "Stretch above BDT 35L", value: 5000000 },
];

export function DestinationBrowser({
  destinations,
  initialBudget = 0,
  initialLevel = "Masters",
  initialPriority = "affordability",
  initialSubject = "",
  initialTrack = "business",
}: DestinationBrowserProps) {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All regions");
  const [budget, setBudget] = useState(initialBudget);
  const [track, setTrack] = useState<StudyTrackSlug>(initialTrack);
  const [subject, setSubject] = useState(initialSubject);
  const [level, setLevel] = useState<StudyLevel>(initialLevel);
  const [priority, setPriority] = useState<PrioritySlug>(initialPriority);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const deferredQuery = useDeferredValue(query);
  const activeTrack = useMemo(
    () => studyTracks.find((option) => option.slug === track) ?? studyTracks[0],
    [track],
  );
  const availableSubjects = activeTrack.subjectExamples;

  const regions = useMemo(
    () => ["All regions", ...new Set(destinations.map((item) => item.region))],
    [destinations],
  );

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();

    return destinations
      .map((destination) => {
        const insight = getCountryTrackInsight(
          destination,
          track,
          priority,
          level,
          subject,
        );
        const research = getCountryResearch(destination.slug);
        if (!research) return null;
        const assessment = getBudgetAssessment(destination.slug, level, budget);
        const fitsBudget = assessment.status === "plausible";
        const withinBudget = fitsBudget;
        const qMatch =
          !q ||
          destination.name.toLowerCase().includes(q) ||
          destination.overview.toLowerCase().includes(q) ||
          destination.tags.some((tag) => tag.toLowerCase().includes(q));
        const regionMatch =
          region === "All regions" || destination.region === region;
        return {
          destination,
          insight,
          assessment,
          research,
          fitsBudget,
          withinBudget,
          visible: qMatch && regionMatch,
        };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item?.visible));
  }, [budget, deferredQuery, destinations, level, priority, region, subject, track]);

  const compareItems = useMemo(
    () =>
      selectedSlugs
        .map((slug) => filtered.find((item) => item.destination.slug === slug))
        .filter(
          (item): item is (typeof filtered)[number] =>
            Boolean(item),
        ),
    [filtered, selectedSlugs],
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const destinationCards = gsap.utils.toArray<HTMLElement>(
          "[data-destination-card]",
          scopeRef.current,
        );

        if (destinationCards.length) {
          gsap.from(destinationCards, {
            y: 20,
            autoAlpha: 0,
            duration: 0.55,
            stagger: 0.05,
            ease: "power2.out",
            clearProps: "opacity,visibility,transform",
          });
        }
      });
    },
    {
      scope: scopeRef,
      dependencies: [deferredQuery, region, budget, track, subject, level, priority, selectedSlugs.join("|")],
      revertOnUpdate: true,
    },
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
    <div ref={scopeRef} className="space-y-6">
      <section className="reading-panel rounded-[2rem] p-5 md:p-6">
        <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr_0.8fr_0.9fr]">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Search by country, subject, or concern
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try Germany, MBA, CSE, scholarship, or PR"
              className="soft-field"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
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
            <span className="text-sm font-semibold text-[var(--muted)]">
              Study track
            </span>
            <select
              value={track}
              onChange={(event) => {
                const nextTrack = event.target.value as StudyTrackSlug;
                const nextSubjects =
                  studyTracks.find((option) => option.slug === nextTrack)
                    ?.subjectExamples ?? [];
                setTrack(nextTrack);
                setSubject((current) =>
                  nextSubjects.includes(current) ? current : "",
                );
              }}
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
            <span className="text-sm font-semibold text-[var(--muted)]">
              Priority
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
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-[0.9fr_0.9fr_0.9fr_0.7fr]">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Exact subject
            </span>
            <select
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              className="soft-field"
            >
              <option value="">Any subject in this track</option>
              {availableSubjects.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Region
            </span>
            <select
              value={region}
              onChange={(event) => setRegion(event.target.value)}
              className="soft-field"
            >
              {regions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-[var(--muted)]">
              Budget lens
            </span>
            <select
              value={budget}
              onChange={(event) => setBudget(Number(event.target.value))}
              className="soft-field"
            >
              {budgetOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <div className="rounded-[1.2rem] border border-[var(--line)] bg-white px-4 py-4">
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              Working lens
            </p>
            <p className="mt-2 text-sm leading-7 text-[var(--foreground)]">
              Compare sourced country-level costs and rules first. Programme fees,
              entry requirements and deadlines stay clearly marked when institution-specific.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="chip">{filtered.length} launch routes shown</span>
          <span className="chip">Select up to 3 to compare</span>
          {subject ? <span className="chip">Exact subject: {subject}</span> : null}
          <span className="chip">Use country pages to open current programme, cost, scholarship, and policy sources</span>
        </div>
      </section>

      {compareItems.length >= 2 ? (
        <section className="reading-panel rounded-[2rem] p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="section-label">Compare</span>
              <h2 className="display-copy mt-4 text-3xl font-semibold">
                See the shortlist side by side before you open more tabs
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={{
                  pathname: "/compare/countries",
                  query: {
                    ...(budget > 0 ? { budget } : {}),
                    level,
                    priority,
                    slugs: selectedSlugs.join(","),
                    ...(subject ? { subject } : {}),
                    track,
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
            {compareItems.map(({ destination, insight, assessment, research }) => (
              <article
                key={destination.slug}
                className="rounded-[1.6rem] border border-[var(--line)] bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="display-copy text-2xl font-semibold">
                    {destination.name}
                  </h3>
                  <span className="chip">{insight.fitBand}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {insight.summary}
                </p>

                <div className="mt-4 space-y-3 text-sm">
                  <div className="rounded-[1.2rem] border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                      Budget lens
                    </p>
                    <p className="mt-2 font-semibold">
                      {assessment.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[var(--foreground)]">
                      {assessment.planningFloorBdt
                        ? `${formatBdtCompact(assessment.planningFloorBdt)} sourced floor before programme-specific charges and contingency.`
                        : assessment.explanation}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                      Programme review
                    </p>
                    <p className="mt-2 leading-7">
                      {insight.subjectLens}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                      Family lens
                    </p>
                    <p className="mt-2 leading-7">{insight.familyLens}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                      Scholarship and work lens
                    </p>
                    <p className="mt-2 leading-7">{insight.scholarshipLens}</p>
                    <p className="mt-2 leading-7 text-[var(--muted)]">{insight.workLens}</p>
                    <a href={research.work.sourceUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold underline">Official work source</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <SavedCountryShortlist
        destinations={destinations}
        budget={budget}
        level={level}
        priority={priority}
        track={track}
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map(({ destination, insight, assessment, research }) => {
          const isSelected = selectedSlugs.includes(destination.slug);

          return (
            <article
              key={destination.slug}
              data-destination-card
              className="reading-panel panel-link rounded-[2rem] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="chip">{destination.region}</span>
                <span className="text-sm font-semibold text-[var(--muted)]">
                  Checked {research.costs.proofOfFunds.checkedAt}
                </span>
              </div>
              <h2 className="display-copy mt-5 text-3xl font-semibold">
                {destination.name}
              </h2>
              <p className="mt-3 text-base leading-7 text-[var(--foreground)]">
                {insight.summary}
              </p>

              <div className="mt-4 grid gap-3">
                <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                    Programme review
                  </p>
                  <p className="mt-2 text-sm leading-7">
                    {insight.subjectLens}
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                    Budget view
                  </p>
                  <p className="mt-2 font-semibold">
                    {assessment.label}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    {assessment.planningFloorBdt
                      ? `${formatBdtCompact(assessment.planningFloorBdt)} sourced floor; add programme-specific charges and contingency.`
                      : assessment.explanation}
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-[var(--line)] bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Country evidence</p>
                  <p className="mt-2 text-sm leading-7"><strong>Tuition:</strong> {getTuitionFact(research, level).display}</p>
                  <p className="mt-2 text-sm leading-7"><strong>Living/funds:</strong> {research.costs.living.display}</p>
                  <p className="mt-2 text-sm leading-7"><strong>Work:</strong> {research.work.display}</p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                {insight.priorityLens}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={{
                    pathname: `/destinations/${destination.slug}`,
                    query: {
                      track,
                      level,
                      priority,
                      ...(budget > 0 ? { budget } : {}),
                      ...(subject ? { subject } : {}),
                    },
                  }}
                  className="cta-primary cta-sm"
                >
                  Review country page
                </Link>
                <CountryShortlistButton slug={destination.slug} compact />
                <button
                  type="button"
                  onClick={() => toggleCompare(destination.slug)}
                  className="cta-secondary cta-sm"
                >
                  {isSelected ? "Remove from compare" : "Add to compare"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
