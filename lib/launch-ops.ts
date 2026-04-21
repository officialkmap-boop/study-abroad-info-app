import { destinationProfiles } from "@/lib/site-data";

export type SourceQueueItem = {
  id: string;
  destination: string;
  topic: string;
  tier: "Tier 1" | "Tier 2" | "Tier 3";
  cadence: "72h" | "Weekly" | "Monthly";
  status: "ready" | "review" | "stale";
  lastChecked: string;
  nextCheck: string;
  owner: string;
};

export type ModerationQueueItem = {
  id: string;
  title: string;
  destination: string;
  type:
    | "Question"
    | "Visa Timeline"
    | "Accommodation Review"
    | "Consultancy Experience"
    | "Scholarship Win"
    | "Country Update";
  status:
    | "pending"
    | "approved"
    | "flagged"
    | "rejected"
    | "promoted-to-evidence";
  submittedAt: string;
  action: string;
};

export type ConsultancyClaim = {
  id: string;
  consultancy: string;
  city: string;
  status: "claimed" | "review" | "missing-docs";
  updatedAt: string;
  note: string;
};

export type LaunchMetric = {
  label: string;
  value: string;
  note: string;
};

export type EnvKey = {
  key: string;
  purpose: string;
  requiredForLaunch: boolean;
};

export const banglaSummaries: Record<string, string> = {
  germany:
    "জার্মানি তাদের জন্য ভালো, যারা কম টিউশনে ভালো মানের মাস্টার্স বা রিসার্চ পথ চান এবং কাগজপত্র ও প্রসেস গুছিয়ে সামলাতে পারেন।",
  canada:
    "কানাডা তুলনামূলকভাবে গুছানো পথ দেয়, কিন্তু বাজেট ঠিকভাবে না ধরলে পুরো সিদ্ধান্তটাই ঝুঁকিপূর্ণ হয়ে যেতে পারে।",
  uk: "যুক্তরাজ্যে এক বছরের মাস্টার্স অনেকের কাছে আকর্ষণীয়, কিন্তু কম সময় মানেই কম খরচ নয়, সেটা আগে বুঝতে হবে।",
  australia:
    "অস্ট্রেলিয়া তখনই ভালো সিদ্ধান্ত, যখন আপনার লক্ষ্য পরিষ্কার এবং উচ্চ খরচ সামলানোর প্রস্তুতি থাকে।",
  usa: "যুক্তরাষ্ট্রে সবচেয়ে বেশি সুযোগ মেলে তখনই, যখন আপনার প্রোফাইল, রিসার্চ ফিট এবং ফান্ডিং কৌশল পরিষ্কার থাকে।",
  "south-korea":
    "দক্ষিণ কোরিয়া তাদের জন্য ভালো, যারা স্কলারশিপ, সংগঠিত প্রসেস এবং এশিয়া-ভিত্তিক শক্তিশালী একাডেমিক পথ একসাথে দেখতে চান।",
  sweden:
    "সুইডেন ভালো বিকল্প, যদি আপনি উচ্চ মানের শিক্ষা চান এবং মোট খরচকে বিডিটি দৃষ্টিতে আগেই যাচাই করেন।",
  japan:
    "জাপান ভালো অপশন হতে পারে, যদি আপনি স্কলারশিপ পথ, একাডেমিক ফিট এবং শহরভিত্তিক খরচ একসাথে বিচার করেন।",
  china:
    "চীন বড় বিশ্ববিদ্যালয় নেটওয়ার্ক, স্কলারশিপ সুযোগ এবং তুলনামূলকভাবে বৈচিত্র্যময় প্রোগ্রাম খুঁজছেন এমন শিক্ষার্থীদের জন্য গুরুত্বপূর্ণ বিকল্প।",
};

export const launchMetrics: LaunchMetric[] = [
  {
    label: "Destination pages",
    value: "9",
    note: "All launch destinations follow the same comparison structure.",
  },
  {
    label: "Scholarship routes",
    value: "10",
    note: "Each record links back to an official scholarship source.",
  },
  {
    label: "Moderated community posts",
    value: "6",
    note: "Structured post types can be promoted into evidence after review.",
  },
  {
    label: "Consultancy profiles",
    value: "4",
    note: "Profiles show verification state, claim state, and evidence notes.",
  },
];

export const sourceQueue: SourceQueueItem[] = [
  {
    id: "src-de-visa",
    destination: "Germany",
    topic: "Visa notices and embassy-facing document flow",
    tier: "Tier 1",
    cadence: "72h",
    status: "ready",
    lastChecked: "April 15, 2026",
    nextCheck: "April 18, 2026",
    owner: "Founding editor",
  },
  {
    id: "src-ca-cost",
    destination: "Canada",
    topic: "Provincial cost and study permit guidance",
    tier: "Tier 1",
    cadence: "Weekly",
    status: "review",
    lastChecked: "April 14, 2026",
    nextCheck: "April 21, 2026",
    owner: "Country reviewer",
  },
  {
    id: "src-kr-scholarship",
    destination: "South Korea",
    topic: "GKS-linked scholarship guidance",
    tier: "Tier 1",
    cadence: "Weekly",
    status: "ready",
    lastChecked: "April 13, 2026",
    nextCheck: "April 20, 2026",
    owner: "Scholarship reviewer",
  },
  {
    id: "src-se-deadline",
    destination: "Sweden",
    topic: "University admissions calendar and scholarship timing",
    tier: "Tier 1",
    cadence: "72h",
    status: "stale",
    lastChecked: "April 9, 2026",
    nextCheck: "April 12, 2026",
    owner: "Launch ops",
  },
  {
    id: "src-jp-community",
    destination: "Japan",
    topic: "Community evidence review for scholarship planning threads",
    tier: "Tier 3",
    cadence: "Weekly",
    status: "review",
    lastChecked: "April 12, 2026",
    nextCheck: "April 19, 2026",
    owner: "Community moderator",
  },
  {
    id: "src-us-funding",
    destination: "United States",
    topic: "Assistantship and funding path checks for applied programs",
    tier: "Tier 1",
    cadence: "Weekly",
    status: "review",
    lastChecked: "April 15, 2026",
    nextCheck: "April 22, 2026",
    owner: "Funding reviewer",
  },
  {
    id: "src-uk-calendar",
    destination: "United Kingdom",
    topic: "Admissions calendar, deadline shifts, and scholarship windows",
    tier: "Tier 1",
    cadence: "72h",
    status: "ready",
    lastChecked: "April 16, 2026",
    nextCheck: "April 19, 2026",
    owner: "Country reviewer",
  },
  {
    id: "src-au-work",
    destination: "Australia",
    topic: "Visa and part-time work guidance updates",
    tier: "Tier 1",
    cadence: "Weekly",
    status: "review",
    lastChecked: "April 14, 2026",
    nextCheck: "April 21, 2026",
    owner: "Launch ops",
  },
  {
    id: "src-cn-scholarship",
    destination: "China",
    topic: "Scholarship application and program-language checks",
    tier: "Tier 1",
    cadence: "Weekly",
    status: "ready",
    lastChecked: "April 13, 2026",
    nextCheck: "April 20, 2026",
    owner: "Scholarship reviewer",
  },
];

export const moderationQueue: ModerationQueueItem[] = [
  {
    id: "mod-1",
    title: "What I wish I checked before choosing a German city",
    destination: "Germany",
    type: "Accommodation Review",
    status: "promoted-to-evidence",
    submittedAt: "April 11, 2026",
    action: "Keep live and re-check every month.",
  },
  {
    id: "mod-2",
    title: "Is a one-year UK masters really cheaper in practice?",
    destination: "United Kingdom",
    type: "Question",
    status: "approved",
    submittedAt: "April 5, 2026",
    action: "Keep public, do not treat as policy fact.",
  },
  {
    id: "mod-3",
    title: "A consultancy helped only after it stopped giving me generic lists",
    destination: "Australia",
    type: "Consultancy Experience",
    status: "flagged",
    submittedAt: "April 12, 2026",
    action: "Request more evidence before keeping allegations visible.",
  },
  {
    id: "mod-4",
    title: "How I compared Canadian cities before picking a university",
    destination: "Canada",
    type: "Country Update",
    status: "approved",
    submittedAt: "April 14, 2026",
    action: "Keep public and refresh on the next review cycle.",
  },
  {
    id: "mod-5",
    title: "Why my UK shortlist changed after I modelled rent in BDT",
    destination: "United Kingdom",
    type: "Accommodation Review",
    status: "promoted-to-evidence",
    submittedAt: "April 15, 2026",
    action: "Keep live and link to the cost-planning flow.",
  },
  {
    id: "mod-6",
    title: "Chinese scholarship timing was harder than I expected",
    destination: "China",
    type: "Scholarship Win",
    status: "pending",
    submittedAt: "April 16, 2026",
    action: "Verify before promoting to evidence.",
  },
];

export const consultancyClaims: ConsultancyClaim[] = [
  {
    id: "claim-1",
    consultancy: "North Gate Advisory",
    city: "Dhaka",
    status: "claimed",
    updatedAt: "April 12, 2026",
    note: "Business profile verified and owner responded to evidence notes.",
  },
  {
    id: "claim-2",
    consultancy: "Bridge Route Global",
    city: "Chattogram",
    status: "review",
    updatedAt: "April 15, 2026",
    note: "Verification documents under manual review.",
  },
  {
    id: "claim-3",
    consultancy: "Eastern Bridge Education",
    city: "Sylhet",
    status: "missing-docs",
    updatedAt: "April 10, 2026",
    note: "Public profile remains unverified until claim documents arrive.",
  },
];

export const requiredEnvKeys: EnvKey[] = [
  {
    key: "NEXT_PUBLIC_SITE_URL",
    purpose: "Canonical URLs, sitemap, and metadata base URL.",
    requiredForLaunch: true,
  },
  {
    key: "NEXT_PUBLIC_SUPABASE_URL",
    purpose: "Supabase project URL for auth, reports, advisor usage, and shortlist persistence.",
    requiredForLaunch: true,
  },
  {
    key: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    purpose: "Supabase browser key for account-backed sync and sign-in flows.",
    requiredForLaunch: true,
  },
  {
    key: "SUPABASE_SERVICE_ROLE_KEY",
    purpose: "Server-side persistence for reports, advisor usage, and launch operations.",
    requiredForLaunch: true,
  },
  {
    key: "GROQ_API_KEY",
    purpose: "Bounded advisor generation when live model access is enabled.",
    requiredForLaunch: false,
  },
  {
    key: "GROQ_MODEL",
    purpose: "Optional override for the Groq model used by the advisor.",
    requiredForLaunch: false,
  },
  {
    key: "ADMIN_EMAILS",
    purpose: "Comma-separated admin allowlist for moderation and review screens.",
    requiredForLaunch: true,
  },
  {
    key: "GOOGLE_CLIENT_ID",
    purpose: "Google sign-in configuration for production auth.",
    requiredForLaunch: true,
  },
  {
    key: "GOOGLE_CLIENT_SECRET",
    purpose: "Google sign-in secret for production auth.",
    requiredForLaunch: true,
  },
  {
    key: "SMTP_FROM",
    purpose: "Transactional sender used for magic-link or moderation emails.",
    requiredForLaunch: true,
  },
  {
    key: "SMTP_URL",
    purpose: "SMTP transport for sign-in and report-confirmation emails.",
    requiredForLaunch: true,
  },
  {
    key: "SENTRY_DSN",
    purpose: "Runtime error monitoring for launch support.",
    requiredForLaunch: false,
  },
];

export const launchChecklist: string[] = [
  "Finish auth provider wiring before exposing moderation and advisor write actions publicly.",
  "Connect report submissions to a persistent moderation inbox.",
  "Set stale-content alerts for visa notices, scholarship deadlines, and destination cost reviews.",
  "Verify canonical metadata and sitemap output after NEXT_PUBLIC_SITE_URL is set.",
  "Review all consultancy profiles against evidence and claim state before launch.",
];

export function getCatalogStats() {
  const destinations = destinationProfiles.length;
  const universities = destinationProfiles.reduce(
    (total, destination) => total + destination.universities.length,
    0,
  );

  return {
    destinations,
    universities,
    averageUniversitiesPerDestination: Math.round(universities / destinations),
  };
}
