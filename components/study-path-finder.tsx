"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CountryShortlistButton } from "@/components/country-shortlist-button";
import { UniversityShortlistButton } from "@/components/university-shortlist-button";
import {
  getStudyTracksForLevel,
  isTrackAvailableForLevel,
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
  getLocalizedPriorityDescription,
  getLocalizedPriorityLabel,
  getLocalizedSubjectLabel,
  getLocalizedTrackLabel,
  getLocalizedTrackShortLabel,
  getMainCopy,
} from "@/lib/main-copy";
import {
  buildRecommendationResult,
  type StudyProfile,
} from "@/lib/recommendation-view";
import type { DestinationProfile } from "@/lib/site-data";

type StudyPathFinderProps = {
  destinations: DestinationProfile[];
  locale: Locale;
};

type StepKey = "level" | "track" | "subject" | "budget" | "priority";

type JourneySelections = {
  budget: number | null;
  level: StudyLevel | null;
  priority: PrioritySlug | null;
  subject: string;
  track: StudyTrackSlug | null;
};

const orderedSteps: StepKey[] = [
  "level",
  "track",
  "subject",
  "budget",
  "priority",
];

const budgetBands = [
  { value: 1800000, en: "Under BDT 18 lakh", bn: "BDT ?? ????? ????" },
  { value: 2500000, en: "Under BDT 25 lakh", bn: "BDT ?? ????? ????" },
  { value: 3500000, en: "Under BDT 35 lakh", bn: "BDT ?? ????? ????" },
  { value: 5000000, en: "I can stretch higher", bn: "??? ?????? ????? ????" },
];

function findFirstIncompleteStep(selections: JourneySelections): StepKey {
  if (!selections.level) {
    return "level";
  }

  if (!selections.track) {
    return "track";
  }

  if (!selections.subject) {
    return "subject";
  }

  if (!selections.budget) {
    return "budget";
  }

  if (!selections.priority) {
    return "priority";
  }

  return "priority";
}

export function StudyPathFinder({
  destinations,
  locale,
}: StudyPathFinderProps) {
  const copy = getMainCopy(locale);
  const [selections, setSelections] = useState<JourneySelections>({
    budget: null,
    level: null,
    priority: null,
    subject: "",
    track: null,
  });
  const [activeStep, setActiveStep] = useState<StepKey>("level");

  const availableTracks = useMemo(
    () =>
      selections.level ? getStudyTracksForLevel(selections.level) : studyTracks,
    [selections.level],
  );

  const selectedTrack =
    availableTracks.find((track) => track.slug === selections.track) ?? null;
  const subjectOptions = selectedTrack?.subjectExamples ?? [];
  const completed = Boolean(
    selections.level &&
      selections.track &&
      selections.subject &&
      selections.budget &&
      selections.priority,
  );

  const profile = useMemo<StudyProfile | null>(() => {
    if (
      !selections.level ||
      !selections.track ||
      !selections.subject ||
      !selections.budget ||
      !selections.priority
    ) {
      return null;
    }

    return {
      budget: selections.budget,
      level: selections.level,
      locale,
      priority: selections.priority,
      subject: selections.subject,
      track: selections.track,
    };
  }, [locale, selections]);

  const recommendation = useMemo(
    () => (profile ? buildRecommendationResult(destinations, profile) : null),
    [destinations, profile],
  );
  const hasRecommendation = Boolean(recommendation);

  const chooseLevel = (level: StudyLevel) => {
    const trackStillValid = isTrackAvailableForLevel(
      selections.track ?? undefined,
      level,
    );

    setSelections((current) => ({
      ...current,
      level,
      subject: trackStillValid ? current.subject : "",
      track: trackStillValid ? current.track : null,
    }));
    setActiveStep("track");
  };

  const chooseTrack = (track: StudyTrackSlug) => {
    setSelections((current) => ({
      ...current,
      subject: "",
      track,
    }));
    setActiveStep("subject");
  };

  const chooseSubject = (subject: string) => {
    setSelections((current) => ({
      ...current,
      subject,
    }));
    setActiveStep("budget");
  };

  const chooseBudget = (budget: number) => {
    setSelections((current) => ({
      ...current,
      budget,
    }));
    setActiveStep("priority");
  };

  const choosePriority = (priority: PrioritySlug) => {
    setSelections((current) => ({
      ...current,
      priority,
    }));
    setActiveStep("priority");
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case "level":
        return (
          <div className="space-y-3">
            {studyLevels.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => chooseLevel(level)}
                className="journey-option journey-option-wide"
              >
                <span className="display-copy text-xl font-semibold">
                  {getLocalizedLevelLabel(level, locale)}
                </span>
              </button>
            ))}
          </div>
        );
      case "track":
        return (
          <div className="space-y-4">
            <p className="text-sm leading-7 text-[var(--muted)]">
              {locale === "bn"
                ? "?? ??????? ???? ???? ??? ???????????, ???? ??????? ?????? ??????"
                : "Only the study lanes that make sense for this level are shown here."}
            </p>
            <div className="space-y-3">
              {availableTracks.map((track) => (
                <button
                  key={track.slug}
                  type="button"
                  onClick={() => chooseTrack(track.slug)}
                  className="journey-option journey-option-card text-left"
                >
                  <span className="display-copy text-xl font-semibold">
                    {getLocalizedTrackLabel(track.slug, locale)}
                  </span>
                  <span className="mt-2 block text-sm leading-7 text-[var(--muted)]">
                    {locale === "bn"
                      ? `${track.subjectExamples.slice(0, 3).map((subject) => getLocalizedSubjectLabel(subject, locale)).join(", ")} - ?? ????? ?????????? ?????`
                      : `${track.subjectExamples.slice(0, 3).join(", ")} — best when this is closest to your real plan.`}
                  </span>
                </button>
              ))}
            </div>
          </div>
        );
      case "subject":
        return (
          <div className="space-y-3">
            {subjectOptions.map((subject) => (
              <button
                key={subject}
                type="button"
                onClick={() => chooseSubject(subject)}
                className="journey-option journey-option-card text-left"
              >
                <span className="display-copy text-xl font-semibold">
                  {getLocalizedSubjectLabel(subject, locale)}
                </span>
                <span className="mt-2 block text-sm leading-7 text-[var(--muted)]">
                  {locale === "bn"
                    ? "?? ??????? ???? ????? ???? ??????????? ?????? ?????"
                    : "This exact choice can change which countries rise or fall."}
                </span>
              </button>
            ))}
          </div>
        );
      case "budget":
        return (
          <div className="space-y-3">
            {budgetBands.map((band) => (
              <button
                key={band.value}
                type="button"
                onClick={() => chooseBudget(band.value)}
                className="journey-option journey-option-wide"
              >
                <span className="display-copy text-xl font-semibold">
                  {locale === "bn" ? band.bn : band.en}
                </span>
              </button>
            ))}
          </div>
        );
      case "priority":
        return (
          <div className="space-y-3">
            {priorityOptions.map((priority) => (
              <button
                key={priority.slug}
                type="button"
                onClick={() => choosePriority(priority.slug)}
                className="journey-option journey-option-card text-left"
              >
                <span className="display-copy text-xl font-semibold">
                  {getLocalizedPriorityLabel(priority.slug, locale)}
                </span>
                <span className="mt-2 block text-sm leading-7 text-[var(--muted)]">
                  {getLocalizedPriorityDescription(priority.slug, locale)}
                </span>
              </button>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  const stepMeta = {
    level: copy.home.steps.level,
    track: copy.home.steps.track,
    subject: copy.home.steps.subject,
    budget: copy.home.steps.budget,
    priority: copy.home.steps.priority,
  }[activeStep];

  const progressIndex = orderedSteps.indexOf(findFirstIncompleteStep(selections));

  return (
    <div
      className={
        hasRecommendation
          ? "grid gap-5 xl:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] xl:items-start"
          : "grid gap-5 xl:grid-cols-[minmax(0,1.18fr)_minmax(19rem,0.82fr)] xl:items-start"
      }
    >
      <article className="journey-shell rounded-[1.8rem] p-4 sm:p-5 md:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="section-label">
            {copy.common.step} {Math.min(progressIndex + 1, orderedSteps.length)}{" "}
            {copy.common.of} {orderedSteps.length}
          </span>
          <span className="chip">{copy.common.selected}</span>
        </div>

        <div className="mt-5 h-2 rounded-full bg-[rgba(57,48,39,0.08)]">
          <div
            className="h-full rounded-full bg-[linear-gradient(135deg,#b76528_0%,#d1915c_100%)] transition-[width] duration-300"
            style={{
              width: `${completed ? 100 : ((progressIndex + 1) / orderedSteps.length) * 100}%`,
            }}
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {selections.level ? (
            <button
              type="button"
              onClick={() => setActiveStep("level")}
              className="chip"
            >
              {getLocalizedLevelLabel(selections.level, locale)}
            </button>
          ) : null}
          {selections.track ? (
            <button
              type="button"
              onClick={() => setActiveStep("track")}
              className="chip"
            >
              {getLocalizedTrackShortLabel(selections.track, locale)}
            </button>
          ) : null}
          {selections.subject ? (
            <button
              type="button"
              onClick={() => setActiveStep("subject")}
              className="chip"
            >
              {getLocalizedSubjectLabel(selections.subject, locale)}
            </button>
          ) : null}
          {selections.budget ? (
            <button
              type="button"
              onClick={() => setActiveStep("budget")}
              className="chip"
            >
              {(locale === "bn"
                ? budgetBands.find((band) => band.value === selections.budget)?.bn
                : budgetBands.find((band) => band.value === selections.budget)?.en) ?? ""}
            </button>
          ) : null}
          {selections.priority ? (
            <button
              type="button"
              onClick={() => setActiveStep("priority")}
              className="chip"
            >
              {getLocalizedPriorityLabel(selections.priority, locale)}
            </button>
          ) : null}
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-[var(--line)] bg-[rgba(255,255,255,0.84)] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
            {stepMeta.title}
          </p>
          <p className="mt-3 text-sm leading-7 text-[var(--foreground)]/72">
            {stepMeta.hint}
          </p>
          <div className="mt-5">{renderStepContent()}</div>
        </div>
      </article>

      <article className="journey-results rounded-[1.8rem] p-4 sm:p-5 md:p-6">
        {recommendation ? (
          <div className="space-y-5">
            <div>
              <span className="section-label">{copy.home.resultEyebrow}</span>
              <h3 className="display-copy mt-4 text-[1.95rem] font-semibold leading-[1.05] md:text-[2.35rem]">
                {copy.home.resultTitle}
              </h3>
              <p className="mt-4 text-base leading-8 text-[var(--foreground)]/72">
                {copy.home.resultSubtitle}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="chip">{recommendation.profileLine}</span>
                <span className="chip">{recommendation.countryCountLine}</span>
              </div>
            </div>

            <div className="leaderboard-row rounded-[1.45rem] p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                {recommendation.surfacedTitle}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                {recommendation.surfacedBody}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href={recommendation.compareCountriesHref}
                className="cta-secondary cta-sm w-full sm:w-auto"
              >
                {copy.common.compareCountries}
              </Link>
              <Link
                href={recommendation.shortlistHref}
                className="cta-primary cta-sm w-full sm:w-auto"
              >
                {copy.common.openShortlist}
              </Link>
            </div>

            <div className="space-y-4">
              {recommendation.countries.map((country, index) => (
                <section
                  key={country.slug}
                  className="leaderboard-row rounded-[1.6rem] p-4 sm:p-5"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] text-sm font-semibold text-[var(--brand)]">
                          #{index + 1}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <h4 className="display-copy text-2xl font-semibold leading-[1.08]">
                              {country.name}
                            </h4>
                            <span className="chip">{country.fitBandLabel}</span>
                            <span className="chip">{country.budgetStatus}</span>
                          </div>
                          <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                            {country.whyFits}
                          </p>
                          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                            {country.annualCostLine}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:max-w-[18rem] lg:justify-end">
                        <Link
                          href={country.detailHref}
                          className="cta-primary cta-sm w-full sm:w-auto"
                        >
                          {copy.common.openCountryPage}
                        </Link>
                        <CountryShortlistButton
                          slug={country.slug}
                          compact
                          locale={locale}
                        />
                      </div>
                    </div>

                    <div className="rounded-[1.3rem] border border-[var(--line)] bg-[rgba(255,255,255,0.76)] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                        {copy.common.explainToFamily}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[var(--foreground)]">
                        {country.familyBlock.title}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                        {country.familyBlock.budget}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                        {country.familyBlock.caution}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[var(--foreground)]">
                        {country.nextStep}
                      </p>
                    </div>

                    <div>
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                          {copy.common.universityPicks}
                        </p>
                        <Link
                          href={{
                            pathname: "/compare/universities",
                            query: {
                              track: profile?.track,
                              slugs: country.compareUniversitySlugs.join(","),
                            },
                          }}
                          className="text-sm font-semibold text-[var(--brand)]"
                        >
                          {copy.common.compareUniversities}
                        </Link>
                      </div>
                      <div className="grid gap-3 lg:grid-cols-2">
                        {country.universities.map((university) => (
                          <article
                            key={university.slug}
                            className="rounded-[1.3rem] border border-[var(--line)] bg-[rgba(255,255,255,0.84)] p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h5 className="display-copy text-lg font-semibold">
                                {university.name}
                              </h5>
                              <span className="chip">{university.bandLabel}</span>
                            </div>
                            <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">
                              {university.fitReason}
                            </p>
                            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                              {university.rankingLine}
                            </p>
                            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                              {university.costLine}
                            </p>
                            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                              {university.scholarshipLine}
                            </p>
                            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                              <Link
                                href={{
                                  pathname: `/universities/${university.slug}`,
                                  query: { track: profile?.track },
                                }}
                                className="cta-secondary cta-sm w-full sm:w-auto"
                              >
                                {copy.common.openUniversityPage}
                              </Link>
                              <UniversityShortlistButton
                                slug={university.slug}
                                compact
                                locale={locale}
                              />
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              ))}
            </div>

            <p className="text-sm leading-7 text-[var(--muted)]">
              {copy.home.shortlistHandoff}
            </p>
          </div>
        ) : (
          <div className="flex h-full min-h-[18rem] flex-col justify-center rounded-[1.6rem] border border-dashed border-[rgba(57,48,39,0.16)] bg-[rgba(255,255,255,0.52)] p-6">
            <span className="section-label">{copy.home.resultEyebrow}</span>
            <h3 className="display-copy mt-5 max-w-[16ch] text-[2rem] font-semibold leading-[1.06]">
              {copy.home.placeholderTitle}
            </h3>
            <p className="mt-4 max-w-xl text-base leading-8 text-[var(--muted)]">
              {copy.home.placeholderBody}
            </p>
          </div>
        )}
      </article>
    </div>
  );
}
