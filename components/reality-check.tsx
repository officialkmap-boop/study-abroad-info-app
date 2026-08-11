"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  getStudyTracksForLevel,
  priorityOptions,
  studyLevels,
  studyTracks,
  type PrioritySlug,
  type StudyLevel,
  type StudyTrackSlug,
} from "@/lib/decision-data";
import { formatBDT, type Locale } from "@/lib/locale";
import {
  getLocalizedLevelLabel,
  getLocalizedPriorityDescription,
  getLocalizedPriorityLabel,
  getLocalizedSubjectLabel,
  getLocalizedTrackLabel,
} from "@/lib/main-copy";
import {
  buildRecommendationResult,
  type RecommendationCountry,
  type StudyProfile,
} from "@/lib/recommendation-view";
import { buildDecisionOutcome } from "@/lib/decision-outcome";
import { buildRealityCheckNextActions } from "@/lib/reality-check-links";
import type { DestinationProfile } from "@/lib/site-data";

type RealityCheckProps = {
  destinations: DestinationProfile[];
  locale: Locale;
};

type FundingNeed = "must-have" | "important" | "not-needed";
type EnglishReadiness = "ready" | "booking" | "not-yet";
type Timeline = "next-intake" | "six-months" | "planning";
type StepKey =
  | "level"
  | "track"
  | "subject"
  | "budget"
  | "funding"
  | "readiness"
  | "english"
  | "timeline"
  | "priority";

type Selections = {
  budget: number | null;
  english: EnglishReadiness | null;
  funding: FundingNeed | null;
  level: StudyLevel | null;
  priority: PrioritySlug | null;
  subject: string;
  timeline: Timeline | null;
  track: StudyTrackSlug | null;
};

const steps: StepKey[] = [
  "level",
  "track",
  "subject",
  "budget",
  "funding",
  "english",
  "timeline",
  "priority",
];

const budgetBands = [
  { value: 1200000, en: "Up to BDT 12 lakh", bn: "সর্বোচ্চ ১২ লাখ টাকা" },
  { value: 1800000, en: "Up to BDT 18 lakh", bn: "সর্বোচ্চ ১৮ লাখ টাকা" },
  { value: 2500000, en: "Up to BDT 25 lakh", bn: "সর্বোচ্চ ২৫ লাখ টাকা" },
  { value: 3500000, en: "Up to BDT 35 lakh", bn: "সর্বোচ্চ ৩৫ লাখ টাকা" },
  { value: 5000000, en: "I can stretch higher", bn: "আরও বেশি সম্ভব" },
];

const fundingOptions: Array<{ value: FundingNeed; en: string; bn: string; detail: string }> = [
  {
    value: "must-have",
    en: "A scholarship is essential",
    bn: "স্কলারশিপ ছাড়া সম্ভব নয়",
    detail: "The plan only works if funding changes the cost meaningfully.",
  },
  {
    value: "important",
    en: "A scholarship would help",
    bn: "স্কলারশিপ পেলে ভালো হয়",
    detail: "The family can fund a route, but aid changes which option is sensible.",
  },
  {
    value: "not-needed",
    en: "Funding is not the main constraint",
    bn: "স্কলারশিপ মূল বাধা নয়",
    detail: "Cost still matters, but funding is not the deciding condition.",
  },
];

const englishOptions: Array<{ value: EnglishReadiness; en: string; bn: string; detail: string }> = [
  {
    value: "ready",
    en: "I already have my English-test result",
    bn: "ইংরেজি পরীক্ষার ফল আছে",
    detail: "You can move straight to university and scholarship requirements.",
  },
  {
    value: "booking",
    en: "I will sit the test soon",
    bn: "শিগগিরই পরীক্ষা দেব",
    detail: "Your route needs a realistic score and deadline plan before applications.",
  },
  {
    value: "not-yet",
    en: "I have not started the test process",
    bn: "এখনও শুরু করিনি",
    detail: "Treat English preparation as a first milestone, not a last-minute task.",
  },
];

const timelineOptions: Array<{ value: Timeline; en: string; bn: string; detail: string }> = [
  {
    value: "next-intake",
    en: "I am targeting the next intake",
    bn: "পরের ইনটেক লক্ষ্য",
    detail: "Deadlines and document readiness are now part of the decision.",
  },
  {
    value: "six-months",
    en: "I have around 6–12 months",
    bn: "প্রায় ৬–১২ মাস সময় আছে",
    detail: "You can still strengthen the profile and funding route deliberately.",
  },
  {
    value: "planning",
    en: "I am planning ahead",
    bn: "এখন শুধু পরিকল্পনা করছি",
    detail: "Use the time to test a route before spending on applications or agents.",
  },
];

function getRouteStatus(
  country: RecommendationCountry,
  funding: FundingNeed,
) {
  const tone = country.budgetStatus === "Plausible for deeper research"
    ? "ready" as const
    : country.budgetStatus === "Funding gap likely"
      ? "risk" as const
      : "careful" as const;
  return {
    label: country.budgetStatus,
    tone,
    note: funding === "must-have"
      ? "Funding is unresolved until a named award confirms eligibility, value and terms. Do not pay a deposit on a scholarship-dependent plan."
      : "Use the sourced floor as a screen, then replace every programme-specific unknown with an official quote.",
  };
}

function toneClass(tone: "ready" | "careful" | "warning" | "risk") {
  if (tone === "ready") return "border-[rgba(41,102,79,0.18)] bg-[rgba(41,102,79,0.08)] text-[#29664f]";
  if (tone === "careful") return "border-[rgba(183,101,40,0.18)] bg-[rgba(183,101,40,0.09)] text-[var(--brand)]";
  if (tone === "warning") return "border-[rgba(154,95,27,0.18)] bg-[rgba(154,95,27,0.09)] text-[#8d5518]";
  return "border-[rgba(176,77,52,0.18)] bg-[rgba(176,77,52,0.08)] text-[var(--danger)]";
}

function getDecisionPresentation(
  verdict: "proceed" | "prepare" | "pause" | "evidence",
  locale: Locale,
) {
  if (locale === "bn") {
    const copy = {
      proceed: {
        label: "এখন যাচাই করুন",
        title: "একটি পথ এখন আরও যাচাই করার মতো",
        body: "আপনার বাজেট ও প্রস্তুতি অন্তত একটি গবেষণা-পথকে পরের ধাপে নেওয়ার মতো দেখাচ্ছে।",
        action: "এই পথের প্রমাণ দেখুন",
      },
      prepare: {
        label: "আগে প্রস্তুতি নিন",
        title: "পথটি সম্ভব, কিন্তু কিছু বাধা আগে বন্ধ করতে হবে",
        body: "আবেদন বা টাকা খরচ করার আগে প্রস্তুতির ঘাটতিগুলো পূরণ করুন।",
        action: "প্রথম বাধাটি ঠিক করুন",
      },
      pause: {
        label: "এখন থামুন",
        title: "বর্তমান বাজেটে এগোনো নিরাপদ নয়",
        body: "কম খরচের পথ, বেশি সময়, অথবা নিশ্চিত ফান্ডিং ছাড়া এই আবেদন শুরু করবেন না।",
        action: "বাজেটের পথ ঠিক করুন",
      },
      evidence: {
        label: "আরও প্রমাণ দরকার",
        title: "এই সিদ্ধান্তের জন্য নির্দিষ্ট প্রোগ্রামের তথ্য দরকার",
        body: "জাতীয় খরচের তথ্য যথেষ্ট নয়। আগে অফিসিয়াল প্রোগ্রাম কোট এবং শর্ত যাচাই করুন।",
        action: "প্রমাণ যাচাই করুন",
      },
    } as const;
    return copy[verdict];
  }

  const copy = {
    proceed: {
      label: "Proceed with evidence",
      title: "One route deserves your next hour",
      body: "Your budget and readiness make at least one research route plausible. Verify the programme before spending money.",
      action: "Open the route evidence",
    },
    prepare: {
      label: "Prepare before applying",
      title: "The route may work, but blockers come first",
      body: "Close the named readiness or funding gaps before you submit an application or pay a deposit.",
      action: "Fix the first blocker",
    },
    pause: {
      label: "Pause this route",
      title: "The current budget does not clear the evidence floor",
      body: "Do not apply on hope. Rework the budget, timeline, or funding route before committing family money.",
      action: "Rework the budget",
    },
    evidence: {
      label: "Verify more evidence",
      title: "A programme-specific quote is required before deciding",
      body: "National cost signals are not enough for this route. Confirm the exact programme, fee, and policy first.",
      action: "Verify programme evidence",
    },
  } as const;
  return copy[verdict];
}

export function RealityCheck({ destinations, locale }: RealityCheckProps) {
  const [activeStep, setActiveStep] = useState<StepKey>("level");
  const [comparisonSlugs, setComparisonSlugs] = useState<string[]>([]);
  const [shareState, setShareState] = useState<"idle" | "copied">("idle");
  const stepHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const resultHeadingRef = useRef<HTMLElement | null>(null);
  const [selections, setSelections] = useState<Selections>({
    budget: null,
    english: null,
    funding: null,
    level: null,
    priority: null,
    subject: "",
    timeline: null,
    track: null,
  });

  const availableTracks = useMemo(
    () => (selections.level ? getStudyTracksForLevel(selections.level) : studyTracks),
    [selections.level],
  );
  const selectedTrack = availableTracks.find((track) => track.slug === selections.track);
  const complete = Boolean(
    selections.budget &&
      selections.english &&
      selections.funding &&
      selections.level &&
      selections.priority &&
      selections.subject &&
      selections.timeline &&
      selections.track,
  );
  const profile = useMemo<StudyProfile | null>(() => {
    if (!complete || !selections.level || !selections.track || !selections.priority || !selections.budget) {
      return null;
    }
    return {
      budget: selections.budget,
      english: selections.english ?? undefined,
      funding: selections.funding ?? undefined,
      level: selections.level,
      locale,
      priority: selections.priority,
      subject: selections.subject,
      timeline: selections.timeline ?? undefined,
      track: selections.track,
    };
  }, [complete, locale, selections]);
  const recommendation = useMemo(
    () => (profile ? buildRecommendationResult(destinations, profile) : null),
    [destinations, profile],
  );
  const nextActions = useMemo(
    () =>
      recommendation && profile
        ? buildRealityCheckNextActions(recommendation, profile, destinations, comparisonSlugs)
        : null,
    [comparisonSlugs, destinations, profile, recommendation],
  );
  const decision = useMemo(
    () =>
      recommendation && profile
        ? buildDecisionOutcome(recommendation, profile)
        : null,
    [profile, recommendation],
  );
  const currentStepNumber = complete
    ? steps.length
    : steps.indexOf(activeStep) + 1;
  const progress = currentStepNumber - 1;

  useEffect(() => {
    const target = complete && recommendation
      ? resultHeadingRef.current
      : stepHeadingRef.current;

    if (!target) return;

    const frame = window.requestAnimationFrame(() => {
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
      target.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activeStep, complete, recommendation]);

  const chooseLevel = (level: StudyLevel) => {
    setSelections((current) => ({
      ...current,
      level,
      subject: "",
      track: null,
    }));
    setActiveStep("track");
  };

  const chooseTrack = (track: StudyTrackSlug) => {
    setSelections((current) => ({ ...current, subject: "", track }));
    setActiveStep("subject");
  };

  const chooseSubject = (subject: string) => {
    setSelections((current) => ({ ...current, subject }));
    setActiveStep("budget");
  };

  const sharePlan = async () => {
    if (!recommendation || !profile) return;
    const text = `My StudyJatra Reality Check\n${recommendation.profileLine}\nBudget: BDT ${formatBDT(profile.budget, locale)}\nLaunch routes to investigate: ${recommendation.countries.map((country) => country.name).join(", ")}\nCheck sources before committing money: ${window.location.origin}/sources-and-method`;
    try {
      if (navigator.share) {
        await navigator.share({ text, title: "My StudyJatra Reality Check" });
      } else {
        await navigator.clipboard.writeText(text);
        setShareState("copied");
        window.setTimeout(() => setShareState("idle"), 2500);
      }
    } catch {
      // A cancelled share should not interrupt the user's planning flow.
    }
  };

  const reset = () => {
    setSelections({
      budget: null,
      english: null,
      funding: null,
      level: null,
      priority: null,
      subject: "",
      timeline: null,
      track: null,
    });
    setComparisonSlugs([]);
    setActiveStep("level");
    setShareState("idle");
  };

  const toggleComparison = (slug: string) => {
    setComparisonSlugs((current) => {
      if (current.includes(slug)) {
        return current.filter((item) => item !== slug);
      }

      return current.length >= 3 ? current : [...current, slug];
    });
  };

  const stepMeta: Record<string, { title: string; hint: string }> = {
    level: {
      title: locale === "bn" ? "কোন স্তরে পড়তে চান?" : "What do you want to study?",
      hint: locale === "bn" ? "ডিগ্রি স্তর আগে ঠিক করলে ভুল পথ বাদ দেওয়া সহজ হয়।" : "Start with the degree level so the wrong routes disappear early.",
    },
    track: {
      title: locale === "bn" ? "বিষয় ও সাবজেক্ট" : "Choose your subject lane",
      hint: locale === "bn" ? "আপনি যে বিষয়ে সত্যি পড়তে চান সেটিই বেছে নিন।" : "Choose what you genuinely want to study, not the course an agent happens to sell.",
    },
    budget: {
      title: locale === "bn" ? "পরিবারের বাস্তব বাজেট" : "Set the family’s real budget",
      hint: locale === "bn" ? "এটি প্রথম বছরের মোট খরচের সীমা, শুধু টিউশন নয়।" : "This is a first-year total-cost ceiling, not tuition alone.",
    },
    funding: {
      title: locale === "bn" ? "স্কলারশিপ কতটা দরকার?" : "How necessary is funding?",
      hint: locale === "bn" ? "স্কলারশিপকে নিশ্চিত ধরে নেওয়ার আগে বাস্তবতা বুঝুন।" : "Do not treat a scholarship as guaranteed before you see eligibility and competition.",
    },
    readiness: {
      title: locale === "bn" ? "প্রস্তুতি ও সময়" : "Check readiness before applying",
      hint: locale === "bn" ? "ইংরেজি পরীক্ষা ও ইনটেক সময়সীমা সিদ্ধান্তের অংশ।" : "English testing and intake timing are decision inputs, not late admin work.",
    },
    priority: {
      title: locale === "bn" ? "এখন আপনার প্রধান অগ্রাধিকার" : "Choose the decision lens",
      hint: locale === "bn" ? "একটি বাস্তব অগ্রাধিকার উত্তরকে সৎ রাখে।" : "One honest priority keeps the recommendation from becoming a brochure.",
    },
  };

  Object.assign(stepMeta, {
    subject: {
      title: "Choose the closest subject",
      hint: "Pick the closest subject so the research lane stays specific.",
    },
    english: {
      title: "Check English-test readiness",
      hint: "Your test status changes which intake timeline is honest.",
    },
    timeline: {
      title: "Choose your timeline",
      hint: "Choose a timeline your English, documents, and funding can support.",
    },
  });

  const chooseEnglish = (english: EnglishReadiness) => {
    setSelections((current) => ({ ...current, english }));
    setActiveStep("timeline");
  };

  const chooseTimeline = (timeline: Timeline) => {
    setSelections((current) => ({ ...current, timeline }));
    setActiveStep("priority");
  };

  const optionButton = "journey-option journey-option-card text-left";

  const renderStep = () => {
    if (activeStep === "level") {
      return <div className="grid gap-3 sm:grid-cols-2">{studyLevels.map((level) => <button key={level} type="button" onClick={() => chooseLevel(level)} className={optionButton}><span className="display-copy text-xl font-semibold">{getLocalizedLevelLabel(level, locale)}</span></button>)}</div>;
    }
    if (activeStep === "subject") {
      return selectedTrack ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {selectedTrack.subjectExamples.map((subject) => (
            <button
              key={subject}
              type="button"
              onClick={() => chooseSubject(subject)}
              className={`${optionButton} ${selections.subject === subject ? "border-[rgba(183,101,40,0.32)] bg-[rgba(183,101,40,0.06)]" : ""}`}
            >
              <span className="font-semibold">{getLocalizedSubjectLabel(subject, locale)}</span>
            </button>
          ))}
        </div>
      ) : null;
    }
    if (activeStep === "english") {
      return <div className="space-y-3">{englishOptions.map((option) => <button key={option.value} type="button" onClick={() => chooseEnglish(option.value)} className={`${optionButton} ${selections.english === option.value ? "border-[rgba(183,101,40,0.32)] bg-[rgba(183,101,40,0.06)]" : ""}`}><span className="font-semibold">{locale === "bn" ? option.bn : option.en}</span><span className="mt-1 block text-sm leading-6 text-[var(--muted)]">{option.detail}</span></button>)}</div>;
    }
    if (activeStep === "timeline") {
      return <div className="space-y-3">{timelineOptions.map((option) => <button key={option.value} type="button" onClick={() => chooseTimeline(option.value)} className={`${optionButton} ${selections.timeline === option.value ? "border-[rgba(183,101,40,0.32)] bg-[rgba(183,101,40,0.06)]" : ""}`}><span className="font-semibold">{locale === "bn" ? option.bn : option.en}</span><span className="mt-1 block text-sm leading-6 text-[var(--muted)]">{option.detail}</span></button>)}</div>;
    }
    if (activeStep === "track") {
      if (!selections.track || !selections.subject) {
        return <div className="space-y-5"><div className="grid gap-3">{availableTracks.map((track) => <button key={track.slug} type="button" onClick={() => chooseTrack(track.slug)} className={`${optionButton} ${selections.track === track.slug ? "border-[rgba(183,101,40,0.32)] bg-[rgba(183,101,40,0.06)]" : ""}`}><span className="display-copy text-xl font-semibold">{getLocalizedTrackLabel(track.slug, locale)}</span><span className="mt-2 block text-sm leading-6 text-[var(--muted)]">{track.subjectExamples.slice(0, 4).map((subject) => getLocalizedSubjectLabel(subject, locale)).join(" · ")}</span></button>)}</div>{selectedTrack ? <div className="border-t border-[var(--line)] pt-5"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">{locale === "bn" ? "সবচেয়ে কাছের সাবজেক্ট" : "Closest subject"}</p><div className="mt-3 grid gap-3 sm:grid-cols-2">{selectedTrack.subjectExamples.map((subject) => <button key={subject} type="button" onClick={() => chooseSubject(subject)} className={`${optionButton} ${selections.subject === subject ? "border-[rgba(183,101,40,0.32)] bg-[rgba(183,101,40,0.06)]" : ""}`}><span className="font-semibold">{getLocalizedSubjectLabel(subject, locale)}</span></button>)}</div></div> : null}</div>;
      }
      return null;
    }
    if (activeStep === "budget") {
      return <div className="grid gap-3 sm:grid-cols-2">{budgetBands.map((band) => <button key={band.value} type="button" onClick={() => { setSelections((current) => ({ ...current, budget: band.value })); setActiveStep("funding"); }} className={optionButton}><span className="display-copy text-xl font-semibold">{locale === "bn" ? band.bn : band.en}</span><span className="mt-2 block text-sm leading-6 text-[var(--muted)]">{locale === "bn" ? "প্রথম বছরের সব খরচসহ" : "Including tuition, living, insurance and setup costs"}</span></button>)}</div>;
    }
    if (activeStep === "funding") {
      return <div className="space-y-3">{fundingOptions.map((option) => <button key={option.value} type="button" onClick={() => { setSelections((current) => ({ ...current, funding: option.value })); setActiveStep("english"); }} className={optionButton}><span className="display-copy text-xl font-semibold">{locale === "bn" ? option.bn : option.en}</span><span className="mt-2 block text-sm leading-6 text-[var(--muted)]">{option.detail}</span></button>)}</div>;
    }
    if (activeStep === "readiness") {
      return <div className="space-y-6"><div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">{locale === "bn" ? "ইংরেজি পরীক্ষা" : "English-test readiness"}</p><div className="mt-3 grid gap-3">{englishOptions.map((option) => <button key={option.value} type="button" onClick={() => chooseEnglish(option.value)} className={`${optionButton} ${selections.english === option.value ? "border-[rgba(183,101,40,0.32)] bg-[rgba(183,101,40,0.06)]" : ""}`}><span className="font-semibold">{locale === "bn" ? option.bn : option.en}</span><span className="mt-1 block text-sm leading-6 text-[var(--muted)]">{option.detail}</span></button>)}</div></div><div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">{locale === "bn" ? "সময়" : "Timeline"}</p><div className="mt-3 grid gap-3">{timelineOptions.map((option) => <button key={option.value} type="button" onClick={() => chooseTimeline(option.value)} className={`${optionButton} ${selections.timeline === option.value ? "border-[rgba(183,101,40,0.32)] bg-[rgba(183,101,40,0.06)]" : ""}`}><span className="font-semibold">{locale === "bn" ? option.bn : option.en}</span><span className="mt-1 block text-sm leading-6 text-[var(--muted)]">{option.detail}</span></button>)}</div></div></div>;
    }
    return <div className="space-y-3">{priorityOptions.map((priority) => <button key={priority.slug} type="button" onClick={() => setSelections((current) => ({ ...current, priority: priority.slug }))} className={`${optionButton} ${selections.priority === priority.slug ? "border-[rgba(183,101,40,0.32)] bg-[rgba(183,101,40,0.06)]" : ""}`}><span className="display-copy text-xl font-semibold">{getLocalizedPriorityLabel(priority.slug, locale)}</span><span className="mt-2 block text-sm leading-6 text-[var(--muted)]">{getLocalizedPriorityDescription(priority.slug, locale)}</span></button>)}</div>;
  };

  const selectionChips = [
    selections.level ? getLocalizedLevelLabel(selections.level, locale) : null,
    selections.track ? getLocalizedTrackLabel(selections.track, locale) : null,
    selections.subject ? getLocalizedSubjectLabel(selections.subject, locale) : null,
    selections.budget ? `BDT ${formatBDT(selections.budget, locale)}` : null,
    selections.funding ? fundingOptions.find((option) => option.value === selections.funding)?.en : null,
    selections.english ? englishOptions.find((option) => option.value === selections.english)?.en : null,
    selections.timeline ? timelineOptions.find((option) => option.value === selections.timeline)?.en : null,
    selections.priority ? getLocalizedPriorityLabel(selections.priority, locale) : null,
  ].filter(Boolean);
  const preferredCountry = decision?.preferredCountrySlug
    ? recommendation?.countries.find(
        (country) => country.slug === decision.preferredCountrySlug,
      )
    : null;
  const decisionPresentation = decision
    ? getDecisionPresentation(decision.verdict, locale)
    : null;
  const decisionActionHref = decision
    ? decision.verdict === "proceed" && preferredCountry
      ? preferredCountry.detailHref
      : decision.verdict === "evidence"
        ? nextActions?.compareHref
        : nextActions?.costPlannerHref
    : null;
  const needsComparison = decision?.verdict === "evidence";

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,0.88fr)_minmax(24rem,1.12fr)] xl:items-start">
      <article className="journey-shell rounded-[1.9rem] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="section-label">{locale === "bn" ? "বাস্তবতা যাচাই" : "Reality Check"}</span>
          <span className="chip">{locale === "bn" ? `ধাপ ${Math.min(progress + 1, steps.length)} / ${steps.length}` : `Step ${Math.min(progress + 1, steps.length)} of ${steps.length}`}</span>
        </div>
        <div className="mt-5 h-2 rounded-full bg-[rgba(57,48,39,0.08)]"><div className="h-full rounded-full bg-[linear-gradient(135deg,#b76528_0%,#d1915c_100%)] transition-[width] duration-300" style={{ width: `${complete ? 100 : ((progress + 1) / steps.length) * 100}%` }} /></div>
        {selectionChips.length ? <div className="mt-5 flex flex-wrap gap-2">{selectionChips.map((chip) => <span key={chip} className="chip">{chip}</span>)}</div> : null}
        <div className="mt-6 rounded-[1.5rem] border border-[var(--line)] bg-[rgba(255,255,255,0.84)] p-5">
          <h2 ref={stepHeadingRef} tabIndex={-1} className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">{stepMeta[activeStep].title}</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--foreground)]/72">{stepMeta[activeStep].hint}</p>
          <div className="mt-5">{renderStep()}</div>
        </div>
        {activeStep !== "level" ? <button type="button" onClick={() => setActiveStep(steps[Math.max(0, steps.indexOf(activeStep) - 1)])} className="mt-5 text-sm font-semibold text-[var(--brand)]">{locale === "bn" ? "আগের ধাপে যান" : "Go back one step"}</button> : null}
      </article>

      <article ref={resultHeadingRef} tabIndex={-1} aria-live="polite" className="journey-results rounded-[1.9rem] p-5 sm:p-6">
        {recommendation && profile ? <div className="space-y-5">
          {decision && decisionPresentation ? <section className={`rounded-[1.5rem] border p-5 ${toneClass(decision.verdict === "proceed" ? "ready" : decision.verdict === "pause" ? "risk" : decision.verdict === "evidence" ? "careful" : "warning")}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="section-label">{decisionPresentation.label}</span>
              {preferredCountry ? <span className="chip">{preferredCountry.name}</span> : null}
            </div>
            <h2 className="display-copy mt-4 max-w-[18ch] text-[2rem] font-semibold leading-[1.05] md:text-[2.6rem]">{decisionPresentation.title}</h2>
            <p className="mt-3 max-w-2xl text-base leading-8 text-[var(--foreground)]/80">{decisionPresentation.body}</p>
            {decision.blockerItems.length ? <ul className="mt-4 space-y-2 text-sm leading-6 text-[var(--foreground)]/80">{decision.blockerItems.slice(0, 3).map((item) => <li key={item}>• {item}</li>)}</ul> : null}
            {decisionActionHref ? <Link href={decisionActionHref} className="cta-primary mt-5 inline-flex">{decisionPresentation.action}</Link> : null}
          </section> : null}
          <div>
            <span className="section-label">{locale === "bn" ? "আপনার পারিবারিক পরিকল্পনা" : "Your family decision plan"}</span>
            <h2 className="display-copy mt-4 max-w-[18ch] text-[2rem] font-semibold leading-[1.05] md:text-[2.6rem]">{locale === "bn" ? "যে পথগুলো আগে যাচাই করা উচিত" : "The routes worth checking before you spend money."}</h2>
            <p className="mt-4 text-base leading-8 text-[var(--foreground)]/72">{recommendation.surfacedBody}</p>
            <div className="mt-4 flex flex-wrap gap-2"><span className="chip">{recommendation.profileLine}</span><span className="chip">{locale === "bn" ? "পরিবারের বাজেট" : "Family budget"}: BDT {formatBDT(profile.budget, locale)}</span></div>
          </div>
          <div className="rounded-[1.4rem] border border-[rgba(176,77,52,0.14)] bg-[rgba(176,77,52,0.055)] p-4"><p className="text-sm font-semibold text-[var(--foreground)]">{locale === "bn" ? "এটি ভর্তি, ভিসা বা স্কলারশিপের নিশ্চয়তা নয়।" : "This is not an admission, visa, or scholarship guarantee."}</p><p className="mt-2 text-sm leading-6 text-[var(--muted)]">{locale === "bn" ? "এটি আপনার বাজেট, লক্ষ্য ও প্রস্তুতির ভিত্তিতে কোন পথে আগে সময় দেওয়া উচিত তা দেখায়।" : "It shows where to invest research time based on budget, priorities and readiness."}</p></div>
          <section className={`rounded-[1.4rem] border p-4 ${toneClass(recommendation.readiness.tone)}`}>
            <p className="text-sm font-semibold">{recommendation.readiness.label}</p>
            <ul className="mt-3 space-y-2 text-sm leading-6">
              {recommendation.readiness.items.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </section>
          <div className="space-y-4">{recommendation.countries.map((country, index) => {
            const destination = destinations.find((item) => item.slug === country.slug);
            const status = getRouteStatus(country, selections.funding ?? "important");
            const sources = destination?.sourceCards.slice(0, 2) ?? [];
            return <section key={country.slug} className="leaderboard-row rounded-[1.6rem] p-4 sm:p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div className="flex min-w-0 items-start gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[rgba(183,101,40,0.14)] bg-[rgba(183,101,40,0.08)] text-sm font-semibold text-[var(--brand)]">{index + 1}</div><div><div className="flex flex-wrap items-center gap-2"><h3 className="display-copy text-2xl font-semibold leading-[1.08]">{country.name}</h3><span className={`rounded-full border px-3 py-1 text-xs font-semibold ${toneClass(status.tone)}`}>{status.label}</span></div><p className="mt-3 text-sm leading-7 text-[var(--foreground)]">{country.whyFits}</p></div></div><Link href={country.detailHref} className="cta-secondary cta-sm">{locale === "bn" ? "দেশের তথ্য" : "See country"}</Link></div><div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="rounded-[1.2rem] border border-[var(--line)] bg-white/70 p-3"><p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">{locale === "bn" ? "খরচের পরিকল্পনা" : "Cost plan"}</p><p className="mt-2 text-sm font-semibold">{country.annualCostLine}</p></div><div className="rounded-[1.2rem] border border-[var(--line)] bg-white/70 p-3"><p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">{locale === "bn" ? "বাস্তবতা" : "Reality check"}</p><p className="mt-2 text-sm leading-6 text-[var(--foreground)]">{status.note}</p></div></div><div className="mt-3 rounded-[1.2rem] border border-[var(--line)] bg-white/65 p-3"><p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">{locale === "bn" ? "পরিবারের সাথে আলোচনা" : "Explain at home"}</p><p className="mt-2 text-sm leading-6 text-[var(--foreground)]">{country.familyBlock.budget}</p><p className="mt-2 text-sm leading-6 text-[var(--muted)]">{country.familyBlock.caution}</p></div>{sources.length ? <div className="mt-3"><p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">{locale === "bn" ? "অফিশিয়াল সোর্স" : "Official sources"}</p><div className="mt-2 flex flex-wrap gap-2">{sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="chip text-[var(--brand)]">{source.label} <span aria-hidden="true">↗</span></a>)}</div><p className="mt-2 text-xs text-[var(--muted)]">{locale === "bn" ? "ডেটা যাচাই:" : "Data verified:"} {destination?.lastVerifiedAt}</p></div> : null}</section>;
          })}</div>
          {needsComparison ? <section className="rounded-[1.4rem] border border-[var(--line)] bg-white/65 p-4">
            <p className="text-sm font-semibold">Choose the countries you want to compare.</p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              The numbered list is catalog order, not a fit or value ranking. Select two or three routes yourself before opening the comparison.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {recommendation.countries.map((country) => (
                <button
                  key={country.slug}
                  type="button"
                  onClick={() => toggleComparison(country.slug)}
                  className={`cta-secondary cta-sm ${comparisonSlugs.includes(country.slug) ? "border-[var(--brand)] bg-[var(--brand-soft)]" : ""}`}
                >
                  {comparisonSlugs.includes(country.slug) ? "Selected: " : "Add: "}
                  {country.name}
                </button>
              ))}
            </div>
          </section> : null}
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {needsComparison ? <Link href={nextActions!.compareHref} className="cta-secondary cta-sm w-full sm:w-auto">{locale === "bn" ? "দেশ তুলনা করুন" : "Compare countries"}</Link> : null}
            <Link href={nextActions!.costPlannerHref} className="cta-secondary cta-sm w-full sm:w-auto">{locale === "bn" ? "খরচের পরিকল্পনা করুন" : "Build cost plan"}</Link>
            <Link href={nextActions!.scholarshipsHref} className="cta-secondary cta-sm w-full sm:w-auto">{locale === "bn" ? "স্কলারশিপ দেখুন" : "Check scholarships"}</Link>
            <Link href={nextActions!.shortlistHref} className="cta-secondary cta-sm w-full sm:w-auto">{locale === "bn" ? "শর্টলিস্ট খুলুন" : "Open shortlist"}</Link>
            <button type="button" onClick={sharePlan} className="cta-secondary cta-sm w-full sm:w-auto">{shareState === "copied" ? (locale === "bn" ? "কপি হয়েছে" : "Plan copied") : (locale === "bn" ? "পরিবারের সাথে শেয়ার করুন" : "Share with family")}</button>
            <Link href="/sources-and-method" className="cta-secondary cta-sm w-full sm:w-auto">{locale === "bn" ? "সোর্স ও পদ্ধতি" : "See sources and method"}</Link>
            <button type="button" onClick={reset} className="cta-secondary cta-sm w-full sm:w-auto">{locale === "bn" ? "নতুন করে শুরু" : "Start again"}</button>
          </div>
        </div> : <div className="flex min-h-[28rem] flex-col justify-center rounded-[1.6rem] border border-dashed border-[rgba(57,48,39,0.16)] bg-[rgba(255,255,255,0.52)] p-6"><span className="section-label">{locale === "bn" ? "আপনার উত্তর" : "Your answer"}</span><h2 className="display-copy mt-5 max-w-[16ch] text-[2rem] font-semibold leading-[1.06]">{locale === "bn" ? "আগে বাস্তবতা, পরে আবেদন।" : "Reality before application."}</h2><p className="mt-4 max-w-xl text-base leading-8 text-[var(--muted)]">{locale === "bn" ? "আটটি সৎ উত্তর দিন। তারপর আমরা একটি প্রমাণভিত্তিক সিদ্ধান্ত এবং পরের কাজটি দেখাব।" : "Answer eight honest questions. Then get one evidence-led decision and the next action to take."}</p><div className="mt-6 space-y-3 text-sm leading-7 text-[var(--foreground)]"><p>• {locale === "bn" ? "BDT-তে প্রথম বছরের যাচাইযোগ্য পরিকল্পনা" : "A verified-input first-year BDT plan"}</p><p>• {locale === "bn" ? "স্কলারশিপ নির্ভরতার সতর্কতা" : "Scholarship-dependency warning"}</p><p>• {locale === "bn" ? "পরিবারের জন্য সহজ ব্যাখ্যা" : "A plain explanation for your family"}</p><p>• {locale === "bn" ? "অফিশিয়াল সোর্স লিংক" : "Links back to official sources"}</p></div></div>}
      </article>
    </div>
  );
}
