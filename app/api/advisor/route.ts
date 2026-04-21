import { NextResponse } from "next/server";
import { getDhakaDay, getRequestFingerprint } from "@/lib/request-identity";
import {
  destinationProfiles,
  scholarshipListings,
  type DestinationProfile,
  type ScholarshipListing,
} from "@/lib/site-data";
import { getSupabaseAdminClient } from "@/lib/supabase-admin";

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

const model = process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile";
const DAILY_CAP = 3;
const previewUsage = new Map<string, { day: string; count: number }>();

function getBudgetCeiling(rawBudget?: string) {
  if (!rawBudget) {
    return undefined;
  }

  const normalized = rawBudget.toLowerCase();

  if (normalized.includes("25")) {
    return 2500000;
  }

  if (normalized.includes("30")) {
    return 3000000;
  }

  if (normalized.includes("35")) {
    return 3500000;
  }

  if (normalized.includes("40")) {
    return 4000000;
  }

  const numeric = normalized.match(/\d+/g)?.join("");
  if (!numeric) {
    return undefined;
  }

  const value = Number(numeric);
  if (Number.isNaN(value)) {
    return undefined;
  }

  if (normalized.includes("lakh")) {
    return value * 100000;
  }

  if (value > 100000) {
    return value;
  }

  return value * 100000;
}

function scoreDestination(
  destination: DestinationProfile,
  question: string,
  focus?: string,
  budgetCeiling?: number,
) {
  let score = 0;
  const haystack = `${question} ${focus ?? ""}`.toLowerCase();

  if (haystack.includes(destination.name.toLowerCase())) {
    score += 6;
  }

  if (haystack.includes("scholar")) {
    if (
      ["germany", "south-korea", "sweden", "japan", "china"].includes(
        destination.slug,
      )
    ) {
      score += 3;
    }
  }

  if (haystack.includes("compare")) {
    score += 1;
  }

  if (haystack.includes("masters") && destination.tags.includes("Masters-ready")) {
    score += 2;
  }

  if (haystack.includes("research") || haystack.includes("phd")) {
    if (["usa", "germany", "japan"].includes(destination.slug)) {
      score += 3;
    }
  }

  if (
    haystack.includes("budget") ||
    haystack.includes("realistic") ||
    haystack.includes("afford")
  ) {
    const avgCost =
      (destination.annualCostBDT.annualLow + destination.annualCostBDT.annualHigh) /
      2;
    if (avgCost <= 2200000) {
      score += 3;
    } else if (avgCost <= 3000000) {
      score += 2;
    }
  }

  if (budgetCeiling) {
    if (destination.annualCostBDT.annualLow <= budgetCeiling) {
      score += 3;
    }
    if (destination.annualCostBDT.annualHigh > budgetCeiling) {
      score -= 1;
    }
  }

  return score;
}

function pickScholarships(destinations: DestinationProfile[]) {
  const slugs = new Set(destinations.map((destination) => destination.slug));
  return scholarshipListings.filter((scholarship) =>
    slugs.has(scholarship.destinationSlug),
  );
}

function buildFallbackAnswer(
  destinations: DestinationProfile[],
  scholarships: ScholarshipListing[],
  question: string,
  profile?: AdvisorRequest["profile"],
) {
  const lead = destinations[0];
  const runnerUp = destinations[1];
  const third = destinations[2];

  const verdict = lead
    ? `${lead.name} is the clearest first review based on your current question, with ${runnerUp?.name ?? "a second option"} and ${third?.name ?? "one more alternative"} as comparison paths.`
    : "There is not enough destination data matched to the question yet.";

  const bestFit = destinations.length
    ? destinations
        .slice(0, 3)
        .map(
          (destination) =>
            `- ${destination.name}: ${destination.overview} Watch the BDT range of ${destination.annualCostBDT.annualLow.toLocaleString()} to ${destination.annualCostBDT.annualHigh.toLocaleString()}.`,
        )
        .join("\n")
    : "- No strong fit surfaced from the current launch dataset.";

  const scholarshipLines = scholarships.length
    ? scholarships
        .slice(0, 3)
        .map(
          (scholarship) =>
            `- ${scholarship.name} (${scholarship.destinationName}): ${scholarship.fitSignal}`,
        )
        .join("\n")
    : "- No scholarship route matched the current shortlist.";

  const watchOuts = destinations.length
    ? destinations
        .slice(0, 2)
        .map((destination) => `- ${destination.name}: ${destination.visaBasics}`)
        .join("\n")
    : "- Verify official source pages before committing money or deadlines.";

  const nextSteps = [
    profile?.cgpa ? `- Pressure-test your profile against programs that fit a CGPA of ${profile.cgpa}.` : null,
    "- Open the official source cards for the top destination and top scholarship before you shortlist anything.",
    "- Use the cost planner to remove destinations that exceed your realistic BDT ceiling.",
    question.toLowerCase().includes("compare")
      ? "- Keep the shortlist to two or three destinations so the comparison stays honest."
      : "- Compare no more than three destinations at a time so the research stays manageable.",
  ]
    .filter(Boolean)
    .join("\n");

  return `Verdict\n${verdict}\n\nBest-fit options\n${bestFit}\n\nScholarships to inspect\n${scholarshipLines}\n\nWatch-outs\n${watchOuts}\n\nNext steps\n${nextSteps}`;
}

function buildCitations(
  destinations: DestinationProfile[],
  scholarships: ScholarshipListing[],
): Citation[] {
  const citationMap = new Map<string, Citation>();

  for (const destination of destinations.slice(0, 3)) {
    for (const source of destination.sourceCards.slice(0, 2)) {
      citationMap.set(source.url, {
        label: `${destination.name} - ${source.label}`,
        url: source.url,
      });
    }
  }

  for (const scholarship of scholarships.slice(0, 2)) {
    citationMap.set(scholarship.officialUrl, {
      label: `${scholarship.name} - official source`,
      url: scholarship.officialUrl,
    });
  }

  return [...citationMap.values()].slice(0, 6);
}

export async function POST(request: Request) {
  const { question, profile } = (await request.json()) as AdvisorRequest;
  const requestId = crypto.randomUUID();

  if (!question?.trim()) {
    return NextResponse.json(
      { error: "Ask a specific question to use the advisor." },
      { status: 400 },
    );
  }

  const clientKey = getRequestFingerprint(request);
  const today = getDhakaDay();
  const supabase = getSupabaseAdminClient();
  let persistedUsageCount = 0;

  if (supabase) {
    const { data } = await supabase
      .from("advisor_usage")
      .select("count")
      .eq("fingerprint_key", clientKey)
      .eq("day", today)
      .maybeSingle();

    persistedUsageCount = data?.count ?? 0;
  }

  const usage = previewUsage.get(clientKey);
  const currentUsageCount = supabase
    ? persistedUsageCount
    : usage && usage.day === today
      ? usage.count
      : 0;

  if (currentUsageCount >= DAILY_CAP) {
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

  const budgetCeiling = getBudgetCeiling(profile?.budget);
  const rankedDestinations = [...destinationProfiles]
    .map((destination) => ({
      destination,
      score: scoreDestination(destination, question, profile?.focus, budgetCeiling),
    }))
    .sort((a, b) => b.score - a.score)
    .map((item) => item.destination);

  const shortlistedDestinations = rankedDestinations.slice(0, 3);
  const shortlistedScholarships = pickScholarships(shortlistedDestinations);
  const citations = buildCitations(
    shortlistedDestinations,
    shortlistedScholarships,
  );
  const lastVerified =
    shortlistedDestinations[0]?.lastVerifiedAt ?? destinationProfiles[0].lastVerifiedAt;

  let answer = buildFallbackAnswer(
    shortlistedDestinations,
    shortlistedScholarships,
    question,
    profile,
  );

  if (process.env.GROQ_API_KEY) {
    const context = shortlistedDestinations
      .map(
        (destination) =>
          `${destination.name}: ${destination.overview} Tuition: ${destination.tuitionBand} Living: ${destination.livingBand} Scholarships: ${destination.scholarshipsNote} Visa: ${destination.visaBasics} Work: ${destination.workReality}`,
      )
      .join("\n");

    const scholarshipContext = shortlistedScholarships
      .map(
        (scholarship) =>
          `${scholarship.name} (${scholarship.destinationName}) - ${scholarship.coverage} - ${scholarship.fitSignal} - ${scholarship.officialUrl}`,
      )
      .join("\n");

    const systemPrompt = `You are StudyJatra, a grounded study-abroad assistant for Bangladeshi students.
Use only the supplied context.
Do not invent visa rules, deadlines, or scholarships.
Return plain text with these headings exactly:
Verdict
Best-fit options
Scholarships to inspect
Watch-outs
Next steps

Student profile:
CGPA: ${profile?.cgpa ?? "Not supplied"}
Budget: ${profile?.budget ?? "Not supplied"}
Target: ${profile?.focus ?? "Not supplied"}

Destination context:
${context}

Scholarship context:
${scholarshipContext}`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: question },
        ],
      }),
    });

    if (response.ok) {
      const data = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const groqAnswer = data.choices?.[0]?.message?.content?.trim();
      if (groqAnswer) {
        answer = groqAnswer;
      }
    }
  }

  const nextCount = usage && usage.day === today ? usage.count + 1 : 1;
  const nextPersistedCount = currentUsageCount + 1;
  const mode = process.env.GROQ_API_KEY ? "model-preview" : "heuristic-preview";

  if (supabase) {
    await supabase.from("advisor_usage").upsert(
      {
        fingerprint_key: clientKey,
        day: today,
        count: nextPersistedCount,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "fingerprint_key,day" },
    );

    await supabase.from("advisor_requests").insert({
      id: requestId,
      question: question.trim(),
      profile_json: profile ?? {},
      answer,
      confidence:
        shortlistedDestinations.length >= 3
          ? "medium"
          : "low - expand the dataset before relying on this answer",
      citations_json: citations,
      mode,
      fingerprint_key: clientKey,
    });
  } else {
    previewUsage.set(clientKey, { day: today, count: nextCount });
  }

  return NextResponse.json({
    answer,
    citations,
    confidence:
      shortlistedDestinations.length >= 3 ? "medium" : "low - expand the dataset before relying on this answer",
    lastVerified,
    mode,
    notice: supabase
      ? "Stored server-side for launch support. Account-based history and device sync are still coming next."
      : "Preview mode: advisor history and usage are not synced across devices or accounts yet.",
    remainingQuestions: Math.max(
      0,
      DAILY_CAP - (supabase ? nextPersistedCount : nextCount),
    ),
    requestId,
  });
}
