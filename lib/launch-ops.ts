import { getLaunchDestinationProfiles } from "@/lib/site-data";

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

export function getLaunchMetrics(): LaunchMetric[] {
  const catalog = getCatalogStats();

  return [
    {
      label: "Launch destinations",
      value: String(catalog.destinations),
      note: "Only Germany, Canada, the United Kingdom, Australia, and the United States are published in the launch catalog.",
    },
    {
      label: "University cards",
      value: String(catalog.universities),
      note: "Cards are planning aids; programme facts and fees still require current provider checks.",
    },
    {
      label: "Published community signals",
      value: "0",
      note: "No seed content is published until it has attributable, reviewed source evidence.",
    },
    {
      label: "Published consultancy profiles",
      value: "0",
      note: "The optional directory remains disabled until profiles are independently verified.",
    },
  ];
}

// Consultancy claims must come from a real verification workflow.
// Do not seed the internal review workflow with fictional records.
export const consultancyClaims: ConsultancyClaim[] = [];

export const requiredEnvKeys: EnvKey[] = [
  {
    key: "NEXT_PUBLIC_SITE_URL",
    purpose: "Canonical URLs, sitemap, and metadata base URL.",
    requiredForLaunch: true,
  },
  {
    key: "DATABASE_URL",
    purpose: "Hostever PostgreSQL connection string for auth, reports, advisor usage, and shortlist persistence.",
    requiredForLaunch: true,
  },
  {
    key: "BETTER_AUTH_SECRET",
    purpose: "Server-only signing secret for Better Auth sessions and Google sign-in.",
    requiredForLaunch: true,
  },
  {
    key: "GOOGLE_CLIENT_ID",
    purpose: "Google OAuth client ID registered for the production callback path.",
    requiredForLaunch: true,
  },
  {
    key: "GOOGLE_CLIENT_SECRET",
    purpose: "Server-only Google OAuth client secret.",
    requiredForLaunch: true,
  },
  {
    key: "ADMIN_EMAILS",
    purpose: "Comma-separated admin allowlist for moderation and review screens.",
    requiredForLaunch: true,
  },
];

export const launchChecklist: string[] = [
  "Finish auth provider wiring before exposing moderation and advisor write actions publicly.",
  "Apply the Hostever PostgreSQL migrations in filename order before enabling sign-in or persistence in production.",
  "Review stored reports in the protected moderation inbox and keep student submissions out of the public fact ledger.",
  "Set stale-content alerts for visa notices, scholarship deadlines, and destination cost reviews.",
  "Verify canonical metadata and sitemap output after NEXT_PUBLIC_SITE_URL is set.",
  "Review all consultancy profiles against evidence and claim state before launch.",
];

export function getCatalogStats() {
  const launchDestinations = getLaunchDestinationProfiles();
  const destinations = launchDestinations.length;
  const universities = launchDestinations.reduce(
    (total, destination) => total + destination.universities.length,
    0,
  );

  return {
    destinations,
    universities,
    averageUniversitiesPerDestination: Math.round(universities / destinations),
  };
}
