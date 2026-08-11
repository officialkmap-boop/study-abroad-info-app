import { NextResponse } from "next/server";
import {
  getOfficialSourceCardsForDestination,
  getPublishedScholarshipSources,
} from "@/lib/external-source-snapshots.server";
import { getExplicitAdvisorDestinations } from "@/lib/advisor-destination-selection";
import { getDhakaDay, getRequestFingerprint } from "@/lib/request-identity";
import {
  getLaunchDestinationProfiles,
  type DestinationProfile,
} from "@/lib/site-data";
import type { ScholarshipSource } from "@/lib/scholarship-sources";
import { consumeDailyLimit } from "@/lib/daily-rate-limit";
import { readPersistentQuotaResult } from "@/lib/persistent-quota";
import { getSupabaseAdminClient } from "@/lib/supabase-admin";
import {
  hasHosteverPersistence,
  recordAdvisorRequestWithQuota,
} from "@/lib/hostever-repository";
import { readBoundedJsonBody, readBoundedText } from "@/lib/user-input";

type AdvisorRequest = {
  question?: string;
  profile?: {
    budget?: string;
    cgpa?: string;
    focus?: string;
  };
};

type Citation = {
  label: string;
  url: string;
};

const DAILY_CAP = 3;
const QUESTION_MAX_LENGTH = 1200;
const PROFILE_FIELD_MAX_LENGTH = 120;
const REQUEST_MAX_BYTES = 12_000;
const previewUsage = new Map<string, { day: string; count: number }>();
const storageUnavailableResponse = {
  error:
    "Advisor storage is temporarily unavailable. No request was stored; please try again later.",
  mode: "unavailable",
};

function pickScholarships(destinations: DestinationProfile[]) {
  const countries = new Set(destinations.map((destination) => destination.name));

  return getPublishedScholarshipSources(destinations.map((destination) => destination.name)).filter((source) =>
    countries.has(source.destinationName),
  );
}

function buildFallbackAnswer(
  destinations: DestinationProfile[],
  scholarships: ScholarshipSource[],
  question: string,
  profile?: AdvisorRequest["profile"],
) {
  const lead = destinations[0];
  const runnerUp = destinations[1];
  const third = destinations[2];

  const verdict = lead
    ? `${lead.name}${runnerUp ? ` and ${runnerUp.name}` : ""}${third ? `, plus ${third.name}` : ""} ${destinations.length === 1 ? "was" : "were"} selected because ${destinations.length === 1 ? "it was" : "they were"} named in your question. This is research routing, not a country recommendation.`
    : "No launch destination was named in your question, so StudyJatra will not rank countries from profile labels. Start with Reality Check, then return with one or two destinations to inspect.";

  const researchRoutes = destinations.length
    ? destinations
        .slice(0, 3)
        .map(
          (destination) =>
            `- ${destination.name}: open the current official source cards, then compare programme, city-cost, scholarship, and visa/work evidence.`,
        )
        .join("\n")
    : "- Name up to three launch destinations, or use Reality Check to structure an evidence-first comparison.";

  const scholarshipLines = scholarships.length
    ? scholarships
        .slice(0, 3)
        .map(
          (scholarship) =>
            `- ${scholarship.title} (${scholarship.destinationName}): open the official provider page and confirm current funding, eligibility, and deadline details.`,
        )
        .join("\n")
    : "- No scholarship route matched the current shortlist.";

  const watchOuts = destinations.length
    ? destinations
        .slice(0, 2)
        .map((destination) => `- ${destination.name}: verify the current official visa and work rules before you spend money or use them in a budget.`)
        .join("\n")
    : "- Verify official source pages before committing money or deadlines.";

  const nextSteps = [
    profile?.cgpa ? `- Pressure-test your profile against programs that fit a CGPA of ${profile.cgpa}.` : null,
    "- Open the official source cards for the top destination and top scholarship before you shortlist anything.",
    "- Use the cost planner with current programme and city inputs before deciding whether a destination fits your BDT ceiling.",
    question.toLowerCase().includes("compare")
      ? "- Keep the shortlist to two or three destinations so the comparison stays honest."
      : "- Compare no more than three destinations at a time so the research stays manageable.",
  ]
    .filter(Boolean)
    .join("\n");

  return `Verdict\n${verdict}\n\nResearch routes\n${researchRoutes}\n\nScholarships to inspect\n${scholarshipLines}\n\nWatch-outs\n${watchOuts}\n\nNext steps\n${nextSteps}`;
}

function buildCitations(
  officialSourceCards: Array<{ label: string; url: string; lastVerifiedAt: string }>,
  scholarships: ScholarshipSource[],
): Citation[] {
  const citationMap = new Map<string, Citation>();

  for (const source of officialSourceCards.slice(0, 6)) {
    citationMap.set(source.url, {
      label: source.label,
      url: source.url,
    });
  }

  for (const scholarship of scholarships.slice(0, 2)) {
    citationMap.set(scholarship.url, {
      label: `${scholarship.title} - official source`,
      url: scholarship.url,
    });
  }

  return [...citationMap.values()].slice(0, 6);
}

export async function POST(request: Request) {
  const body = await readBoundedJsonBody(request, REQUEST_MAX_BYTES);

  if (!body.ok) {
    return NextResponse.json(
      {
        error:
          body.reason === "too-large"
            ? "This request is too large. Keep the question and profile details concise."
            : body.reason === "unsupported-media-type"
              ? "Send the advisor request as application/json."
            : "Send a valid JSON request body.",
      },
      {
        status:
          body.reason === "too-large"
            ? 413
            : body.reason === "unsupported-media-type"
              ? 415
              : 400,
      },
    );
  }

  const payload = body.value as AdvisorRequest | null;
  const question = readBoundedText(payload?.question, QUESTION_MAX_LENGTH);
  const profile = {
    cgpa: readBoundedText(payload?.profile?.cgpa, PROFILE_FIELD_MAX_LENGTH) ?? undefined,
    budget: readBoundedText(payload?.profile?.budget, PROFILE_FIELD_MAX_LENGTH) ?? undefined,
    focus: readBoundedText(payload?.profile?.focus, PROFILE_FIELD_MAX_LENGTH) ?? undefined,
  };
  const requestId = crypto.randomUUID();

  if (!question) {
    return NextResponse.json(
      { error: `Ask a specific question of up to ${QUESTION_MAX_LENGTH} characters.` },
      { status: 400 },
    );
  }

  const clientKey = getRequestFingerprint(request);
  const today = getDhakaDay();
  const supabase = getSupabaseAdminClient();
  const hosteverPersistence = hasHosteverPersistence();
  const previewRateLimit = supabase || hosteverPersistence
    ? null
    : consumeDailyLimit(previewUsage, clientKey, today, DAILY_CAP);

  if (previewRateLimit && !previewRateLimit.allowed) {
    return NextResponse.json(
      {
        error:
          "The daily preview limit has been reached for this device. Try again tomorrow.",
        remainingQuestions: 0,
        requestId,
        mode: "preview",
      },
      { status: 429 },
    );
  }

  const launchDestinations = getLaunchDestinationProfiles();
  const shortlistedDestinations = getExplicitAdvisorDestinations(
    question,
    launchDestinations,
  ).slice(0, 3);
  const shortlistedScholarships = pickScholarships(shortlistedDestinations);
  const officialSourceCards = shortlistedDestinations.flatMap((destination) =>
    getOfficialSourceCardsForDestination(destination.slug),
  );
  const citations = buildCitations(
    officialSourceCards,
    shortlistedScholarships,
  );
  const sourceCheckedAt = officialSourceCards
    .map((source) => source.lastVerifiedAt)
    .sort()
    .at(-1) ?? "";

  const answer = buildFallbackAnswer(
    shortlistedDestinations,
    shortlistedScholarships,
    question,
    profile,
  );

  const mode = "source-linked-preview";
  const confidence = shortlistedDestinations.length
    ? "research routing only"
    : "no destination selected";
  let remainingQuestions = previewRateLimit?.remaining ?? 0;

  if (hosteverPersistence) {
    try {
      const quotaResult = await recordAdvisorRequestWithQuota({
        answer,
        citations,
        confidence,
        dailyCap: DAILY_CAP,
        day: today,
        fingerprintKey: clientKey,
        mode,
        profile,
        question,
        requestId,
      });

      if (!quotaResult.allowed) {
        return NextResponse.json(
          {
            error:
              "The daily preview limit has been reached for this device. Try again tomorrow.",
            remainingQuestions: 0,
            requestId,
            mode: "preview",
          },
          { status: 429 },
        );
      }

      remainingQuestions = Math.max(0, DAILY_CAP - quotaResult.usageCount);
    } catch {
      return NextResponse.json(storageUnavailableResponse, { status: 503 });
    }
  } else if (supabase) {
    const { data, error } = await supabase.rpc(
      "record_advisor_request_with_quota",
      {
        p_answer: answer,
        p_citations_json: citations,
        p_confidence: confidence,
        p_daily_cap: DAILY_CAP,
        p_day: today,
        p_fingerprint_key: clientKey,
        p_mode: mode,
        p_profile_json: profile,
        p_question: question,
        p_request_id: requestId,
      },
    );
    const quotaResult = readPersistentQuotaResult(data);

    if (error || !quotaResult) {
      return NextResponse.json(storageUnavailableResponse, { status: 503 });
    }

    if (!quotaResult.allowed) {
      return NextResponse.json(
        {
          error:
            "The daily preview limit has been reached for this device. Try again tomorrow.",
          remainingQuestions: 0,
          requestId,
          mode: "preview",
        },
        { status: 429 },
      );
    }

    remainingQuestions = Math.max(0, DAILY_CAP - quotaResult.usageCount);
  }

  return NextResponse.json({
    answer,
    citations,
    confidence,
    sourceCheckedAt,
    mode,
    notice: hosteverPersistence || supabase
      ? "Stored server-side for launch support. This preview cites current approved official sources; do not include sensitive personal information."
      : "Preview mode: requests are not synced across devices or accounts. Do not include sensitive personal information.",
    remainingQuestions,
    requestId,
  });
}
