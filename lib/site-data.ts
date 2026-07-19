export type SourceRecord = {
  label: string;
  url: string;
  type: "Official" | "Portal" | "Community";
  note: string;
  lastVerifiedAt: string;
};

export type UniversityListing = {
  name: string;
  city: string;
  note: string;
};

export type EvidenceQuote = {
  id: string;
  sourceKind: "Community Seed" | "Reddit" | "Facebook";
  publicUsername: string;
  postedAt: string;
  topic: string;
  quote: string;
  sourceUrl?: string;
  moderationStatus: "approved" | "pending";
};

export type DestinationProfile = {
  slug: string;
  name: string;
  region: string;
  overview: string;
  banglaSummary: string;
  bestFitProfiles: string[];
  admissionRoute: string[];
  tuitionBand: string;
  livingBand: string;
  annualCostBDT: {
    annualLow: number | null;
    annualHigh: number | null;
    monthlyLow: number | null;
    monthlyHigh: number | null;
    snapshotDate: string;
  };
  scholarshipsNote: string;
  visaBasics: string;
  workReality: string;
  consultancyNotes: string;
  lastVerifiedAt: string;
  tags: string[];
  universities: UniversityListing[];
  sourceCards: SourceRecord[];
  evidence: EvidenceQuote[];
};

export type ScholarshipListing = {
  slug: string;
  name: string;
  destinationSlug: string;
  destinationName: string;
  degree: "Undergraduate" | "Masters" | "PhD" | "Mixed";
  coverage: string;
  deadline: string;
  englishRequirement: string;
  fitSignal: string;
  summary: string;
  details: string[];
  watchOut: string;
  whatToPrepare: string;
  officialUrl: string;
  lastVerifiedAt: string;
};

export type CommunityPost = {
  id: string;
  slug: string;
  type:
    | "Question"
    | "Visa Timeline"
    | "Accommodation Review"
    | "Consultancy Experience"
    | "Scholarship Win"
    | "Country Update";
  title: string;
  destinationSlug: string;
  destinationName: string;
  authorHandle: string;
  createdAt: string;
  moderationStatus: "approved" | "pending" | "flagged";
  summary: string;
  excerpt: string;
  promotedToEvidence: boolean;
  sourceUrl?: string;
};

export type ConsultancyProfile = {
  slug: string;
  name: string;
  city: string;
  countriesServed: string[];
  services: string[];
  feeRange: string;
  verificationStatus: string;
  claimStatus: string;
  website: string;
  contactLabel: string;
  evidenceBackedNotes: string[];
  moderationFlags: string[];
};

export type MethodSection = {
  title: string;
  body: string;
};

const snapshotDate = "April 16, 2026";

export const destinationProfiles: DestinationProfile[] = [
  {
    slug: "germany",
    name: "Germany",
    region: "Europe",
    overview:
      "Germany works best for Bangladeshi students who want strong value, careful documentation, and a public-university path that can justify the effort.",
    banglaSummary:
      "জার্মানি সেই শিক্ষার্থীদের জন্য ভালো, যারা কম টিউশনে ভালো মানের মাস্টার্স বা রিসার্চ পথ চান এবং কাগজপত্র/প্রসেস ঠিকমতো সামলাতে পারেন।",
    bestFitProfiles: [
      "Cost-sensitive masters applicants who can stay organised.",
      "Students willing to compare city-level living costs before choosing a program.",
      "Applicants who care more about value and long-term fit than brand prestige alone.",
    ],
    admissionRoute: [
      "Shortlist programs by language, city, and total annual budget in BDT.",
      "Check each university page plus DAAD/program portals for academic and document requirements.",
      "Prepare financial proof and timing for visa and housing before final commitment.",
    ],
    tuitionBand:
      "Many public options keep tuition low, but total cost still depends on semester fees, blocked-fund readiness, and city choice.",
    livingBand:
      "Living costs vary sharply by city, so Berlin/Munich-style planning should not be treated the same as smaller cities.",
    annualCostBDT: {
      annualLow: 950000,
      annualHigh: 1800000,
      monthlyLow: 85000,
      monthlyHigh: 140000,
      snapshotDate,
    },
    scholarshipsNote:
      "DAAD-linked options and university-specific awards matter most when the academic story is clear and deadlines are tracked early.",
    visaBasics:
      "Students should treat visa timing and financial proof as a project, not a last-step formality.",
    workReality:
      "Part-time work can help with cash flow, but it should not be the main rescue plan for a weak budget.",
    consultancyNotes:
      "A good consultancy can help with document sequencing; a bad one can waste time by pushing generic university lists.",
    lastVerifiedAt: snapshotDate,
    tags: ["Value-focused", "Public universities", "Masters-ready"],
    universities: [
      {
        name: "Technical University of Munich",
        city: "Munich",
        note: "Strong pull for engineering and high-demand technical tracks.",
      },
      {
        name: "RWTH Aachen University",
        city: "Aachen",
        note: "Common shortlist candidate for technical and research-driven applicants.",
      },
      {
        name: "University of Freiburg",
        city: "Freiburg",
        note: "Worth reviewing when city fit and sustainability of living cost matter.",
      },
      {
        name: "Humboldt University of Berlin",
        city: "Berlin",
        note: "Useful when global-city energy and humanities or policy fit matter.",
      },
      {
        name: "University of Stuttgart",
        city: "Stuttgart",
        note: "Often relevant for automotive and engineering-minded applicants.",
      },
      {
        name: "University of Mannheim",
        city: "Mannheim",
        note: "Strong business and economics reference point for value conversations.",
      },
      {
        name: "Technical University of Berlin",
        city: "Berlin",
        note: "Strong technical option for students who want Berlin energy and engineering depth.",
      },
      {
        name: "Ludwig Maximilian University of Munich",
        city: "Munich",
        note: "Prestige-heavy comparison point with broad academic visibility.",
      },
      {
        name: "Freie Universität Berlin",
        city: "Berlin",
        note: "Strong humanities and social sciences reference point in Berlin.",
      },
      {
        name: "TU Darmstadt",
        city: "Darmstadt",
        note: "Technical benchmark that often matters for engineering and applied science shortlists.",
      },
      {
        name: "University of Bonn",
        city: "Bonn",
        note: "Useful for economics, math, and policy-minded students who want a serious German public option.",
      },
      {
        name: "University of Cologne",
        city: "Cologne",
        note: "Strong fit for business, economics, and social science comparisons.",
      },
      {
        name: "Karlsruhe Institute of Technology",
        city: "Karlsruhe",
        note: "Technical benchmark for students who care about engineering and computing depth.",
      },
      {
        name: "Heidelberg University",
        city: "Heidelberg",
        note: "Historic academic choice that works well when research reputation matters.",
      },
    ],
    sourceCards: [
      {
        label: "DAAD international study portal",
        url: "https://www.daad.de/en/",
        type: "Official",
        note: "Core scholarship and Germany-study guidance source.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Make it in Germany study guidance",
        url: "https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany",
        type: "Official",
        note: "Useful for process orientation and transition planning.",
        lastVerifiedAt: snapshotDate,
      },
    ],
    evidence: [
      {
        id: "de-1",
        sourceKind: "Community Seed",
        publicUsername: "bd_masters_journey",
        postedAt: "March 30, 2026",
        topic: "Housing",
        quote:
          "The university offer was manageable; finding a realistic housing plan early mattered more than I expected.",
        moderationStatus: "approved",
      },
      {
        id: "de-2",
        sourceKind: "Community Seed",
        publicUsername: "rahim_in_eu",
        postedAt: "April 10, 2026",
        topic: "Documentation",
        quote:
          "The process became easier once I treated every document as a checklist item with a deadline instead of relying on memory.",
        moderationStatus: "approved",
      },
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    region: "North America",
    overview:
      "Canada is attractive for structure and clarity, but the budgeting conversation has to be honest from the beginning or the path becomes stressful very quickly.",
    banglaSummary:
      "কানাডা তুলনামূলকভাবে গোছানো পথ দেয়, কিন্তু বাজেট ঠিকভাবে না ধরলে পুরো সিদ্ধান্তটাই ঝুঁকিপূর্ণ হয়ে যেতে পারে।",
    bestFitProfiles: [
      "Students with family-backed budgets and clear city/program targeting.",
      "Applicants who want a predictable information environment.",
      "Students who will compare provincial cost differences before applying.",
    ],
    admissionRoute: [
      "Choose destination province and city cost band first, then shortlist institutions.",
      "Verify tuition, intake timing, and scholarship details directly on official sources.",
      "Model a full-year cost before any final commitment.",
    ],
    tuitionBand:
      "Tuition is usually substantial, so value comes from disciplined program selection rather than broad applications.",
    livingBand:
      "Major-city living costs can dominate the budget and should be planned in BDT, not only in CAD.",
    annualCostBDT: {
      annualLow: 2400000,
      annualHigh: 4200000,
      monthlyLow: 130000,
      monthlyHigh: 220000,
      snapshotDate,
    },
    scholarshipsNote:
      "Institution-specific scholarships matter most, especially where they reduce the total cash burden rather than just application appeal.",
    visaBasics:
      "A realistic financial story and a coherent study path matter more than generic application volume.",
    workReality:
      "Part-time work should be treated as support, not as the main plan for surviving an expensive city.",
    consultancyNotes:
      "Students often need help filtering provinces and institutions, not just preparing generic admission files.",
    lastVerifiedAt: snapshotDate,
    tags: ["Structured path", "Budget-sensitive", "Province matters"],
    universities: [
      {
        name: "University of Alberta",
        city: "Edmonton",
        note: "Often examined by budget-conscious applicants comparing value against larger-city options.",
      },
      {
        name: "York University",
        city: "Toronto",
        note: "Useful example when comparing city-premium costs and broad program access.",
      },
      {
        name: "Memorial University of Newfoundland",
        city: "St. John's",
        note: "Frequently reviewed in value-focused shortlists.",
      },
      {
        name: "University of Toronto",
        city: "Toronto",
        note: "Top-brand benchmark that keeps the cost conversation serious.",
      },
      {
        name: "University of British Columbia",
        city: "Vancouver",
        note: "Common choice when global reputation and West Coast living both matter.",
      },
      {
        name: "McGill University",
        city: "Montreal",
        note: "Often weighed as a strong brand with a slightly softer value profile than Toronto.",
      },
      {
        name: "University of Waterloo",
        city: "Waterloo",
        note: "Important technical and co-op benchmark for Canadian comparison.",
      },
      {
        name: "McMaster University",
        city: "Hamilton",
        note: "Balanced public option often discussed for health and engineering paths.",
      },
      {
        name: "University of Calgary",
        city: "Calgary",
        note: "Useful Western Canada benchmark when value and city fit both matter.",
      },
      {
        name: "Western University",
        city: "London",
        note: "Often considered by applicants who want a recognized Canadian option with broad appeal.",
      },
      {
        name: "University of Ottawa",
        city: "Ottawa",
        note: "Strong public option for policy, law, and bilingual city comparisons.",
      },
      {
        name: "Queen's University",
        city: "Kingston",
        note: "Prestige-aware comparison point with a strong undergraduate and professional feel.",
      },
    ],
    sourceCards: [
      {
        label: "EduCanada",
        url: "https://www.educanada.ca/",
        type: "Official",
        note: "Official government portal for study options and planning.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "IRCC study in Canada guidance",
        url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html",
        type: "Official",
        note: "Official study permit and process reference.",
        lastVerifiedAt: snapshotDate,
      },
    ],
    evidence: [
      {
        id: "ca-1",
        sourceKind: "Community Seed",
        publicUsername: "toronto_msc_26",
        postedAt: "April 6, 2026",
        topic: "Budgeting",
        quote:
          "I should have compared city rent before I compared university rankings. That would have saved weeks.",
        moderationStatus: "approved",
      },
    ],
  },
  {
    slug: "uk",
    name: "United Kingdom",
    region: "Europe",
    overview:
      "The UK is a fast-moving destination for students who want a compact postgraduate timeline, but total cost pressure needs to be understood early.",
    banglaSummary:
      "যুক্তরাজ্যে এক বছরের মাস্টার্স অনেকের কাছে আকর্ষণীয়, কিন্তু কম সময় মানেই কম খরচ না—এই বিষয়টা আগে বুঝতে হবে।",
    bestFitProfiles: [
      "Applicants who value a shorter masters duration.",
      "Students who can manage higher upfront cost for a compressed pathway.",
      "Profiles with strong scholarship timing and application discipline.",
    ],
    admissionRoute: [
      "Filter by course length, city cost, and scholarship windows before brand comparisons.",
      "Use official program pages plus visa guidance to confirm admission and process details.",
      "Build a one-year total cost model instead of focusing only on tuition.",
    ],
    tuitionBand:
      "Tuition can be heavy, especially at branded universities and in large cities.",
    livingBand:
      "London and other high-demand cities can push total cost well beyond initial expectations.",
    annualCostBDT: {
      annualLow: 2600000,
      annualHigh: 4300000,
      monthlyLow: 150000,
      monthlyHigh: 240000,
      snapshotDate,
    },
    scholarshipsNote:
      "Prestige scholarships are competitive, so course-level and university-level funding should also be part of the shortlist.",
    visaBasics:
      "Visa documentation is straightforward only when finances, course choice, and timing are already coherent.",
    workReality:
      "Students should not overestimate how much part-time work will solve a high-cost city budget.",
    consultancyNotes:
      "The best help here is realistic filtering, not just aggressive admissions packaging.",
    lastVerifiedAt: snapshotDate,
    tags: ["Fast masters", "High total cost", "Scholarship-sensitive"],
    universities: [
      {
        name: "University of Birmingham",
        city: "Birmingham",
        note: "Useful comparison point when balancing prestige and city cost.",
      },
      {
        name: "University of Sheffield",
        city: "Sheffield",
        note: "Frequently considered by value-conscious applicants within the UK.",
      },
      {
        name: "University of Glasgow",
        city: "Glasgow",
        note: "Common shortlist option when city profile matters alongside program fit.",
      },
      {
        name: "University of Manchester",
        city: "Manchester",
        note: "A major-city brand reference point for business, engineering, and social sciences.",
      },
      {
        name: "University of Bristol",
        city: "Bristol",
        note: "Often reviewed when applicants want a respected UK option with strong subject depth.",
      },
      {
        name: "University of Nottingham",
        city: "Nottingham",
        note: "Useful when value and a balanced student-city feel matter together.",
      },
      {
        name: "University of Warwick",
        city: "Coventry",
        note: "Prestige reference point for business, economics, and quantitative fields.",
      },
      {
        name: "University of Leeds",
        city: "Leeds",
        note: "Common comparison point for students wanting subject strength and a large student base.",
      },
      {
        name: "Durham University",
        city: "Durham",
        note: "Prestige-heavy comparison point with a strong academic reputation.",
      },
      {
        name: "University of Southampton",
        city: "Southampton",
        note: "Technical and applied option that often enters balanced UK shortlists.",
      },
      {
        name: "University College London",
        city: "London",
        note: "Prestige-heavy London benchmark that families often compare early.",
      },
      {
        name: "Imperial College London",
        city: "London",
        note: "High-signal technical and quantitative option in the London market.",
      },
    ],
    sourceCards: [
      {
        label: "Study UK",
        url: "https://study-uk.britishcouncil.org/",
        type: "Official",
        note: "Official study planning and scholarship discovery hub.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "UK student visa guidance",
        url: "https://www.gov.uk/student-visa",
        type: "Official",
        note: "Primary visa and process page for students.",
        lastVerifiedAt: snapshotDate,
      },
    ],
    evidence: [
      {
        id: "uk-1",
        sourceKind: "Community Seed",
        publicUsername: "uk_masters_help",
        postedAt: "April 2, 2026",
        topic: "Total cost",
        quote:
          "The one-year structure felt efficient, but the monthly cash flow pressure was much higher than I expected before arrival.",
        moderationStatus: "approved",
      },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    region: "Asia-Pacific",
    overview:
      "Australia fits students who are outcome-focused, can manage a higher budget, and want to compare city opportunity against total cost carefully.",
    banglaSummary:
      "অস্ট্রেলিয়া তখনই ভালো সিদ্ধান্ত হয়, যখন আপনার লক্ষ্য পরিষ্কার এবং উচ্চ খরচ সামলানোর প্রস্তুতি থাকে।",
    bestFitProfiles: [
      "Students with clear study-to-career intent.",
      "Applicants who can compare cities by cost and opportunity.",
      "Families that can sustain a high budget without relying on uncertainty.",
    ],
    admissionRoute: [
      "Start with field, city, and affordability, then move to institution shortlisting.",
      "Check tuition, scholarship pages, and visa guidance from official sources.",
      "Compare total annual cost against realistic family funding strength.",
    ],
    tuitionBand:
      "Tuition is generally high, so value depends on outcome alignment and careful institution selection.",
    livingBand:
      "City cost can shift the total budget materially, especially in high-demand metro areas.",
    annualCostBDT: {
      annualLow: 2800000,
      annualHigh: 4600000,
      monthlyLow: 160000,
      monthlyHigh: 250000,
      snapshotDate,
    },
    scholarshipsNote:
      "University scholarships and faculty-level awards matter most when they materially reduce the cost, not just improve marketing appeal.",
    visaBasics:
      "Visa planning is smoother when the study reason, budget, and institution choice clearly fit together.",
    workReality:
      "Part-time work can support living costs, but it should not be used to justify an unaffordable plan.",
    consultancyNotes:
      "Students benefit most from consultancy help when it narrows choices instead of expanding them without discipline.",
    lastVerifiedAt: snapshotDate,
    tags: ["Career-led", "High budget", "City-sensitive"],
    universities: [
      {
        name: "Monash University",
        city: "Melbourne",
        note: "Strong brand pull with major-city cost considerations.",
      },
      {
        name: "University of Adelaide",
        city: "Adelaide",
        note: "Often compared in value discussions against larger-city institutions.",
      },
      {
        name: "Queensland University of Technology",
        city: "Brisbane",
        note: "Relevant for professional and applied-program comparisons.",
      },
      {
        name: "University of Melbourne",
        city: "Melbourne",
        note: "Prestige-heavy benchmark for Australian shortlists.",
      },
      {
        name: "UNSW Sydney",
        city: "Sydney",
        note: "High-recognition Sydney option that needs a careful cost check.",
      },
      {
        name: "University of Queensland",
        city: "Brisbane",
        note: "A strong comparison point when students want academic quality with more measured city pressure.",
      },
      {
        name: "University of Sydney",
        city: "Sydney",
        note: "Prestige benchmark with major-city cost and strong global brand value.",
      },
      {
        name: "Australian National University",
        city: "Canberra",
        note: "Academic-heavy reference point for policy, research, and social science paths.",
      },
      {
        name: "University of Western Australia",
        city: "Perth",
        note: "Strong west-coast benchmark with a different city-cost profile.",
      },
      {
        name: "RMIT University",
        city: "Melbourne",
        note: "Applied and design-heavy comparison point with practical appeal.",
      },
      {
        name: "University of Technology Sydney",
        city: "Sydney",
        note: "Applied Sydney option that many students compare for industry fit.",
      },
      {
        name: "Deakin University",
        city: "Melbourne",
        note: "Value-aware option with a practical, student-friendly reputation.",
      },
    ],
    sourceCards: [
      {
        label: "Study Australia",
        url: "https://www.studyaustralia.gov.au/",
        type: "Official",
        note: "Official study planning portal for Australia.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Student visa subclass 500",
        url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500",
        type: "Official",
        note: "Primary visa reference page for student entry.",
        lastVerifiedAt: snapshotDate,
      },
    ],
    evidence: [
      {
        id: "au-1",
        sourceKind: "Community Seed",
        publicUsername: "bd_in_melbourne",
        postedAt: "April 8, 2026",
        topic: "City choice",
        quote:
          "Comparing cities changed my decision more than comparing university names. The budget difference was real.",
        moderationStatus: "approved",
      },
    ],
  },
  {
    slug: "usa",
    name: "USA",
    region: "North America",
    overview:
      "The USA is strongest for applicants with a sharp academic story, careful fit-based shortlisting, and a real plan for funding rather than prestige chasing.",
    banglaSummary:
      "যুক্তরাষ্ট্রে সবচেয়ে বেশি সুযোগ মেলে তখনই, যখন আপনার প্রোফাইল, রিসার্চ ফিট এবং ফান্ডিং কৌশল পরিষ্কার থাকে।",
    bestFitProfiles: [
      "Research-driven applicants who care about funding and lab fit.",
      "Students who can write a clear academic story and shortlist intelligently.",
      "Applicants who will prioritise fit over random application volume.",
    ],
    admissionRoute: [
      "Group programs by funding probability and academic fit first.",
      "Confirm department-level expectations directly from official program pages.",
      "Use a shortlist strategy instead of prestige-driven scatter applications.",
    ],
    tuitionBand:
      "Tuition varies dramatically, so the difference between funded and unfunded paths is the main financial question.",
    livingBand:
      "City and campus model can change the total budget significantly.",
    annualCostBDT: {
      annualLow: 1800000,
      annualHigh: 5000000,
      monthlyLow: 120000,
      monthlyHigh: 280000,
      snapshotDate,
    },
    scholarshipsNote:
      "Assistantships, departmental funding, and fit-based scholarships matter more than generic scholarship lists.",
    visaBasics:
      "The overall story should be academically coherent, financially realistic, and aligned with the chosen institution.",
    workReality:
      "Work possibilities differ sharply and should never be used as the main reason a budget works on paper.",
    consultancyNotes:
      "Students should be careful of services that sell application quantity instead of fit quality.",
    lastVerifiedAt: snapshotDate,
    tags: ["Funding-first", "Research fit", "High variance"],
    universities: [
      {
        name: "Arizona State University",
        city: "Tempe",
        note: "Often reviewed for broad program access and applied pathways.",
      },
      {
        name: "University of Illinois Chicago",
        city: "Chicago",
        note: "Useful example when balancing city cost and public-university access.",
      },
      {
        name: "University of Texas at Arlington",
        city: "Arlington",
        note: "Frequently discussed in applied and budget-aware shortlists.",
      },
      {
        name: "University of California, Berkeley",
        city: "Berkeley",
        note: "Elite benchmark when brand and subject strength matter most.",
      },
      {
        name: "University of Michigan",
        city: "Ann Arbor",
        note: "Strong all-round public option with broad subject appeal.",
      },
      {
        name: "Purdue University",
        city: "West Lafayette",
        note: "Often attractive for engineering-focused value conversations.",
      },
      {
        name: "Carnegie Mellon University",
        city: "Pittsburgh",
        note: "High-signal benchmark for computer science and engineering discussions.",
      },
      {
        name: "Northeastern University",
        city: "Boston",
        note: "Useful for co-op and city-opportunity comparisons in the US.",
      },
      {
        name: "University of Wisconsin-Madison",
        city: "Madison",
        note: "Strong public option for engineering, business, and policy-minded applicants.",
      },
      {
        name: "University of North Carolina at Chapel Hill",
        city: "Chapel Hill",
        note: "High-trust public choice with strong public health and social-science value.",
      },
      {
        name: "University of California, Los Angeles",
        city: "Los Angeles",
        note: "Prestige-heavy West Coast benchmark with strong subject visibility.",
      },
      {
        name: "University of Florida",
        city: "Gainesville",
        note: "Broad public option that often enters value-conscious US shortlists.",
      },
    ],
    sourceCards: [
      {
        label: "EducationUSA",
        url: "https://educationusa.state.gov/",
        type: "Official",
        note: "Primary official study-planning source for the USA.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "US student visa guidance",
        url: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html",
        type: "Official",
        note: "Primary student visa process reference.",
        lastVerifiedAt: snapshotDate,
      },
    ],
    evidence: [
      {
        id: "us-1",
        sourceKind: "Community Seed",
        publicUsername: "funded_track_only",
        postedAt: "April 9, 2026",
        topic: "Application strategy",
        quote:
          "My shortlist improved once I removed programs that looked good but had no realistic funding path for my profile.",
        moderationStatus: "approved",
      },
    ],
  },
  {
    slug: "south-korea",
    name: "South Korea",
    region: "Asia-Pacific",
    overview:
      "South Korea can be compelling for students who want strong academic systems, clear scholarship routes, and an Asia-based study option with careful planning.",
    banglaSummary:
      "দক্ষিণ কোরিয়া তাদের জন্য ভালো, যারা স্কলারশিপ, গঠনমূলক সিস্টেম এবং এশিয়া-ভিত্তিক বিকল্প একসাথে খুঁজছেন।",
    bestFitProfiles: [
      "Students open to East Asian study environments and structured systems.",
      "Applicants who will compare language environment, scholarship path, and living cost together.",
      "Profiles who value official scholarship routes such as GKS-style opportunities.",
    ],
    admissionRoute: [
      "Check official Study in Korea resources and institution pages first.",
      "Filter universities by program language, city, and scholarship access.",
      "Plan admission and visa around the official calendar, not community rumours.",
    ],
    tuitionBand:
      "Tuition can be manageable relative to some Western destinations, especially when scholarships are realistic.",
    livingBand:
      "City choice still matters, particularly between Seoul-area costs and other locations.",
    annualCostBDT: {
      annualLow: 1700000,
      annualHigh: 3000000,
      monthlyLow: 95000,
      monthlyHigh: 170000,
      snapshotDate,
    },
    scholarshipsNote:
      "Government scholarship routes and university awards are often the most important funding levers.",
    visaBasics:
      "Applicants should rely on official Korean study and visa references instead of fast-moving social chatter.",
    workReality:
      "Students should evaluate work expectations conservatively and not assume immediate earning relief.",
    consultancyNotes:
      "A consultancy is useful only if it understands Korean university processes rather than recycling Europe/Canada playbooks.",
    lastVerifiedAt: snapshotDate,
    tags: ["Scholarship-friendly", "Asia option", "Structured system"],
    universities: [
      {
        name: "Seoul National University",
        city: "Seoul",
        note: "High-aspiration option worth studying for scholarship and competitiveness fit.",
      },
      {
        name: "Korea University",
        city: "Seoul",
        note: "Commonly reviewed for international-program pathways.",
      },
      {
        name: "Kyungpook National University",
        city: "Daegu",
        note: "Useful example when comparing cost and city profile beyond Seoul.",
      },
      {
        name: "Yonsei University",
        city: "Seoul",
        note: "Prestige reference point for Seoul-based applicants.",
      },
      {
        name: "Sungkyunkwan University",
        city: "Seoul",
        note: "High-signal Seoul option often tied to industry and technical pathways.",
      },
      {
        name: "Hanyang University",
        city: "Seoul",
        note: "Practical reputation option that many applicants use for engineering and design comparisons.",
      },
      {
        name: "POSTECH",
        city: "Pohang",
        note: "Research and engineering benchmark outside Seoul's main pressure loop.",
      },
      {
        name: "KAIST",
        city: "Daejeon",
        note: "Elite technical option for students who want a serious science and engineering reference point.",
      },
      {
        name: "Ewha Womans University",
        city: "Seoul",
        note: "Useful for applicants comparing international-facing campus culture and strong subject breadth.",
      },
      {
        name: "Sogang University",
        city: "Seoul",
        note: "Balanced Seoul benchmark with a strong reputation among many international applicants.",
      },
      {
        name: "University of Seoul",
        city: "Seoul",
        note: "Public Seoul option that many students compare for value and city access.",
      },
      {
        name: "Chung-Ang University",
        city: "Seoul",
        note: "Useful for applicants comparing media, business, and broad campus appeal in Seoul.",
      },
    ],
    sourceCards: [
      {
        label: "Study in Korea",
        url: "https://www.studyinkorea.go.kr/",
        type: "Official",
        note: "Official study planning and scholarship resource for Korea.",
        lastVerifiedAt: snapshotDate,
      },
    ],
    evidence: [
      {
        id: "kr-1",
        sourceKind: "Community Seed",
        publicUsername: "korea_admit_2026",
        postedAt: "March 28, 2026",
        topic: "Scholarship fit",
        quote:
          "Once I grouped universities by scholarship route and program language, the shortlist became much more realistic.",
        moderationStatus: "approved",
      },
    ],
  },
  {
    slug: "sweden",
    name: "Sweden",
    region: "Europe",
    overview:
      "Sweden suits students who want a highly organised study environment, strong English-taught options, and a realistic plan for tuition and living cost.",
    banglaSummary:
      "সুইডেন ভালো সিদ্ধান্ত হয় তখনই, যখন আপনি ইংরেজি-মাধ্যমে পড়াশোনা, পরিষ্কার সিস্টেম এবং বাস্তবসম্মত বাজেট—এই তিনটিই একসাথে ভাবেন।",
    bestFitProfiles: [
      "Students who want a highly structured English-medium environment.",
      "Applicants able to balance scholarship ambition with high living-cost realism.",
      "Students who care about academic quality and planning clarity.",
    ],
    admissionRoute: [
      "Use Study in Sweden and University Admissions as the first source pair.",
      "Filter programs by tuition, scholarship access, and city cost.",
      "Treat total annual cost planning as seriously as the admission process.",
    ],
    tuitionBand:
      "Tuition can be significant for many non-EU students, so scholarship and family planning matter early.",
    livingBand:
      "Living cost is substantial and should be modelled conservatively in BDT.",
    annualCostBDT: {
      annualLow: 2500000,
      annualHigh: 4200000,
      monthlyLow: 150000,
      monthlyHigh: 230000,
      snapshotDate,
    },
    scholarshipsNote:
      "Swedish Institute and university scholarships can materially change feasibility when timelines are watched closely.",
    visaBasics:
      "Students should confirm residence permit and university-admissions details from official sources only.",
    workReality:
      "Part-time work can support spending but should not be the main argument that makes the plan affordable.",
    consultancyNotes:
      "This destination rewards precise process support more than volume-driven consultancy selling.",
    lastVerifiedAt: snapshotDate,
    tags: ["English-friendly", "High quality", "Budget-aware"],
    universities: [
      {
        name: "Lund University",
        city: "Lund",
        note: "Frequently reviewed by scholarship-seeking applicants.",
      },
      {
        name: "KTH Royal Institute of Technology",
        city: "Stockholm",
        note: "Relevant for engineering and technical shortlists.",
      },
      {
        name: "Uppsala University",
        city: "Uppsala",
        note: "Common academic shortlist choice with strong international pull.",
      },
      {
        name: "Stockholm University",
        city: "Stockholm",
        note: "Strong academic reference point for social sciences and humanities.",
      },
      {
        name: "Chalmers University of Technology",
        city: "Gothenburg",
        note: "Important technical option with a strong innovation identity.",
      },
      {
        name: "Linköping University",
        city: "Linköping",
        note: "Often useful when value and technical fit both matter.",
      },
      {
        name: "University of Gothenburg",
        city: "Gothenburg",
        note: "Balanced Swedish option with broad academic appeal and city value context.",
      },
      {
        name: "Lulea University of Technology",
        city: "Lulea",
        note: "Technical option with a value-conscious city profile.",
      },
      {
        name: "Stockholm School of Economics",
        city: "Stockholm",
        note: "Prestige-heavy business benchmark in Sweden.",
      },
      {
        name: "Umea University",
        city: "Umea",
        note: "Value-aware option for students who want a calmer cost story and solid academic fit.",
      },
      {
        name: "Karolinska Institutet",
        city: "Stockholm",
        note: "Medical and health-science benchmark with strong international recognition.",
      },
      {
        name: "University of Borås",
        city: "Boras",
        note: "Value-friendly option with design, textiles, and applied study visibility.",
      },
    ],
    sourceCards: [
      {
        label: "Study in Sweden",
        url: "https://studyinsweden.se/",
        type: "Official",
        note: "Official Swedish study portal for international applicants.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "University Admissions Sweden",
        url: "https://www.universityadmissions.se/en/",
        type: "Official",
        note: "Main admissions portal and process reference.",
        lastVerifiedAt: snapshotDate,
      },
    ],
    evidence: [
      {
        id: "se-1",
        sourceKind: "Community Seed",
        publicUsername: "stockholm_track",
        postedAt: "April 5, 2026",
        topic: "Budget reality",
        quote:
          "My decision got clearer when I stopped reading costs in SEK and started looking at what they meant in BDT.",
        moderationStatus: "approved",
      },
    ],
  },
  {
    slug: "japan",
    name: "Japan",
    region: "Asia-Pacific",
    overview:
      "Japan is attractive for students who want a serious academic environment, strong government scholarship visibility, and a destination that rewards early planning.",
    banglaSummary:
      "জাপান তাদের জন্য উপযোগী, যারা পড়াশোনার মান, স্কলারশিপের স্পষ্টতা এবং আগেভাগে পরিকল্পনা—এই তিনটাকে গুরুত্ব দেন।",
    bestFitProfiles: [
      "Students open to Japan's academic culture and planning discipline.",
      "Applicants who want to explore MEXT-linked opportunities seriously.",
      "Profiles who compare cost, language environment, and scholarship route together.",
    ],
    admissionRoute: [
      "Start with Study in Japan and official scholarship references.",
      "Compare university language options, city costs, and scholarship paths.",
      "Treat document timing and funding proof as key early tasks.",
    ],
    tuitionBand:
      "Japan can be more manageable than some Western destinations when the shortlist and scholarship path are disciplined.",
    livingBand:
      "Living cost still varies by city, and students should not treat all locations like Tokyo.",
    annualCostBDT: {
      annualLow: 1800000,
      annualHigh: 3200000,
      monthlyLow: 100000,
      monthlyHigh: 180000,
      snapshotDate,
    },
    scholarshipsNote:
      "Government scholarship visibility makes early planning particularly important for strong-fit applicants.",
    visaBasics:
      "Use official Study in Japan and visa guidance to confirm each step rather than relying on summary threads.",
    workReality:
      "Part-time work may support spending, but a stable plan should still work without assuming ideal earnings.",
    consultancyNotes:
      "A consultancy should help with fit and deadlines; it should not replace direct reading of official Japanese sources.",
    lastVerifiedAt: snapshotDate,
    tags: ["Scholarship path", "Asia option", "Planning-heavy"],
    universities: [
      {
        name: "University of Tokyo",
        city: "Tokyo",
        note: "High-aspiration option often examined for research-focused applicants.",
      },
      {
        name: "Kyoto University",
        city: "Kyoto",
        note: "Strong academic signal for advanced study shortlists.",
      },
      {
        name: "Osaka University",
        city: "Osaka",
        note: "Commonly reviewed across science and engineering pathways.",
      },
      {
        name: "Tohoku University",
        city: "Sendai",
        note: "Research-heavy reference point outside the Tokyo spotlight.",
      },
      {
        name: "Nagoya University",
        city: "Nagoya",
        note: "Balanced academic option with a practical city profile.",
      },
      {
        name: "Hokkaido University",
        city: "Sapporo",
        note: "Useful when students want a different city environment and a calmer budget story.",
      },
      {
        name: "Waseda University",
        city: "Tokyo",
        note: "Strong brand option for business, social science, and international-facing applicants.",
      },
      {
        name: "Institute of Science Tokyo",
        city: "Tokyo",
        note: "Important technical benchmark for modern Japan-focused shortlists.",
      },
      {
        name: "Keio University",
        city: "Tokyo",
        note: "Prestige-heavy business and social science comparison point.",
      },
      {
        name: "University of Tsukuba",
        city: "Tsukuba",
        note: "Useful broad academic option when students want a more measured city profile.",
      },
      {
        name: "Tokyo Metropolitan University",
        city: "Tokyo",
        note: "Public Tokyo option that can matter in value-conscious shortlists.",
      },
      {
        name: "Osaka Metropolitan University",
        city: "Osaka",
        note: "City-based public option with a practical profile for urban Japan comparisons.",
      },
    ],
    sourceCards: [
      {
        label: "Study in Japan",
        url: "https://www.studyinjapan.go.jp/en/",
        type: "Official",
        note: "Official Japanese study planning resource.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "MEXT scholarship information",
        url: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",
        type: "Official",
        note: "Main official scholarship orientation source.",
        lastVerifiedAt: snapshotDate,
      },
    ],
    evidence: [
      {
        id: "jp-1",
        sourceKind: "Community Seed",
        publicUsername: "japan_bd_grad",
        postedAt: "April 1, 2026",
        topic: "Preparation",
        quote:
          "Japan made more sense once I stopped treating it as just a scholarship story and started comparing academic fit and city cost together.",
        moderationStatus: "approved",
      },
    ],
  },
  {
    slug: "china",
    name: "China",
    region: "Asia-Pacific",
    overview:
      "China is worth serious review for students who want a large university ecosystem, scholarship visibility, and an Asia-based option with broad program variety.",
    banglaSummary:
      "চীন বড় ইউনিভার্সিটি নেটওয়ার্ক, স্কলারশিপের সুযোগ এবং তুলনামূলকভাবে বৈচিত্র্যময় প্রোগ্রাম খোঁজেন—এমন শিক্ষার্থীদের জন্য গুরুত্বপূর্ণ বিকল্প।",
    bestFitProfiles: [
      "Students exploring scholarship-supported Asia pathways.",
      "Applicants who want a wide range of university and program options.",
      "Profiles comparing total cost and scholarship feasibility carefully.",
    ],
    admissionRoute: [
      "Start with official China-study portals and scholarship routes.",
      "Filter universities by city, program language, and total budget.",
      "Validate every scholarship and visa detail from current official references.",
    ],
    tuitionBand:
      "China can be cost-competitive for many applicants when scholarship options are realistic and university choice is disciplined.",
    livingBand:
      "Living cost depends on city, so students should compare major-city and secondary-city budgets separately.",
    annualCostBDT: {
      annualLow: 1400000,
      annualHigh: 2600000,
      monthlyLow: 85000,
      monthlyHigh: 150000,
      snapshotDate,
    },
    scholarshipsNote:
      "Government-linked and university-linked scholarship opportunities can materially shift affordability.",
    visaBasics:
      "Applicants should rely on current official portals rather than old student threads for process details.",
    workReality:
      "Students should plan on the basis of secured funding, not uncertain informal work assumptions.",
    consultancyNotes:
      "This destination needs consultancy help only if it improves document quality and destination fit rather than adding noise.",
    lastVerifiedAt: snapshotDate,
    tags: ["Scholarship option", "Broad ecosystem", "Asia pathway"],
    universities: [
      {
        name: "Tsinghua University",
        city: "Beijing",
        note: "High-competition reference point for top-end academic fit.",
      },
      {
        name: "Shanghai Jiao Tong University",
        city: "Shanghai",
        note: "Common academic benchmark for engineering and science paths.",
      },
      {
        name: "Xiamen University",
        city: "Xiamen",
        note: "Useful for comparing city profile and program mix outside the largest hubs.",
      },
      {
        name: "Peking University",
        city: "Beijing",
        note: "Elite capital-city benchmark for a wide range of academic paths.",
      },
      {
        name: "Zhejiang University",
        city: "Hangzhou",
        note: "Strong all-round technical and business option.",
      },
      {
        name: "Fudan University",
        city: "Shanghai",
        note: "High-visibility Shanghai option that often enters serious academic shortlists.",
      },
      {
        name: "Wuhan University",
        city: "Wuhan",
        note: "Strong academic reference point when students want a large Chinese university ecosystem.",
      },
      {
        name: "Nanjing University",
        city: "Nanjing",
        note: "Balanced benchmark for students comparing technical strength and city fit.",
      },
      {
        name: "Harbin Institute of Technology",
        city: "Harbin",
        note: "Technical benchmark for engineering-focused applicants.",
      },
      {
        name: "Sun Yat-sen University",
        city: "Guangzhou",
        note: "Broad academic option with a strong city and subject mix.",
      },
      {
        name: "Tongji University",
        city: "Shanghai",
        note: "Technical and urban benchmark that often enters serious China shortlists.",
      },
      {
        name: "Renmin University of China",
        city: "Beijing",
        note: "Policy, economics, and social-science benchmark with strong urban visibility.",
      },
    ],
    sourceCards: [
      {
        label: "Study in China",
        url: "https://www.studyinchina.edu.cn/",
        type: "Official",
        note: "Official study information portal for China.",
        lastVerifiedAt: snapshotDate,
      },
      {
        label: "Apply Study in China",
        url: "https://apply.studyinchina.edu.cn/",
        type: "Official",
        note: "Official application-oriented portal for China study planning.",
        lastVerifiedAt: snapshotDate,
      },
    ],
    evidence: [
      {
        id: "cn-1",
        sourceKind: "Community Seed",
        publicUsername: "china_scholar_path",
        postedAt: "April 7, 2026",
        topic: "Scholarship route",
        quote:
          "The options looked broad, but the shortlist only became manageable after I grouped universities by scholarship reality and city cost.",
        moderationStatus: "approved",
      },
    ],
  },
];

const launchDestinationSlugs = ["germany", "canada", "uk", "australia", "usa"] as const;

export function getLaunchDestinationProfiles() {
  return destinationProfiles
    .filter((destination) =>
      launchDestinationSlugs.includes(
        destination.slug as (typeof launchDestinationSlugs)[number],
      ),
    )
    .map((destination) => ({
      ...destination,
      // The seeded destination summaries contained unsupported fit and value
      // assertions. Public launch routes now publish only an evidence boundary.
      overview:
        "StudyJatra does not publish a destination assessment until current programme, cost, scholarship, and official-policy evidence is reviewed.",
      banglaSummary:
        "চূড়ান্ত সিদ্ধান্তের আগে বর্তমান প্রোগ্রাম, খরচ, স্কলারশিপ এবং অফিসিয়াল নীতিমালা যাচাই করুন।",
      bestFitProfiles: [],
      admissionRoute: [],
      consultancyNotes:
        "Consultancy support is optional. Verify any provider separately and keep official sources as the decision authority.",
      tags: ["Official evidence review required"],
      // These fields formerly carried static financial and policy claims. Public
      // routes now receive only review-safe guidance; the server supplies approved
      // official source cards separately.
      tuitionBand:
        "Confirm the current programme fee and mandatory charges directly with the university.",
      livingBand:
        "Build a city-level plan from current attributable living inputs before relying on a generic range.",
      scholarshipsNote:
        "Funding availability, value, eligibility, and deadlines must be confirmed on the current provider page.",
      visaBasics:
        "Confirm current visa requirements through approved official source cards.",
      workReality:
        "Confirm current student-work conditions through approved official source cards before including income in a plan.",
      lastVerifiedAt: "Review pending",
      sourceCards: [],
      // Seed quotes are not attributable public community evidence. Keep them
      // out of all launch routes until a moderator can verify a source trail.
      evidence: [] as EvidenceQuote[],
      // The former BDT ranges have no traceable source inputs or approved review
      // record. Never send those values into a public route until that evidence exists.
      annualCostBDT: {
        annualLow: null,
        annualHigh: null,
        monthlyLow: null,
        monthlyHigh: null,
        snapshotDate: "Human cost review required",
      },
    }));
}

export function getLaunchDestinationBySlug(slug: string) {
  return getLaunchDestinationProfiles().find((destination) => destination.slug === slug);
}

export const scholarshipListings: ScholarshipListing[] = [
  {
    slug: "daad-germany",
    name: "DAAD scholarship pathways",
    destinationSlug: "germany",
    destinationName: "Germany",
    degree: "Masters",
    coverage: "High-value funding depending on scheme",
    deadline: "Varies by scheme and intake",
    englishRequirement: "Program dependent",
    fitSignal: "Strong academics, clear study plan, and early preparation",
    summary:
      "DAAD is one of the few scholarship routes that can materially change the Germany plan, especially for master's and research-led applicants.",
    details: [
      "Typical master's funding is built around a monthly stipend, and many schemes also include travel support and insurance.",
      "DAAD is strongest for students who already have a coherent academic story, not for applicants still randomly browsing programs.",
      "The official calls matter a lot because benefits, subject focus, and deadline windows change by scheme.",
    ],
    watchOut:
      "Students often overestimate how many DAAD routes fit them. You should only go deeper if your subject, level, and timeline already look aligned.",
    whatToPrepare:
      "Prepare a focused study plan, strong academic documents, and a shortlist of target programs before opening the official call in detail.",
    officialUrl: "https://www.daad.de/en/",
    lastVerifiedAt: snapshotDate,
  },
  {
    slug: "germany-university-awards",
    name: "German university excellence awards",
    destinationSlug: "germany",
    destinationName: "Germany",
    degree: "Mixed",
    coverage: "Partial funding or fee support",
    deadline: "University-specific",
    englishRequirement: "Program dependent",
    fitSignal: "Applicants with a focused shortlist and strong profile fit",
    summary:
      "This is the right bucket for students who may not win a flagship scholarship but still need smaller awards, fee waivers, or excellence grants to make Germany believable.",
    details: [
      "Many German universities do not offer huge tuition scholarships because public tuition is already low, but partial support and excellence awards still exist.",
      "These awards often reward strong grades, motivation, or a clean program fit rather than broad leadership storytelling.",
      "They matter most when city cost or blocked-fund pressure is the real gap, not tuition alone.",
    ],
    watchOut:
      "Do not assume every university has meaningful cash support. Some listings sound generous but only cover a narrow slice of costs.",
    whatToPrepare:
      "Check the university's international office, funding pages, and the exact program page before spending time on the application.",
    officialUrl: "https://www.daad.de/en/",
    lastVerifiedAt: snapshotDate,
  },
  {
    slug: "canada-entrance-awards",
    name: "Canadian entrance scholarships",
    destinationSlug: "canada",
    destinationName: "Canada",
    degree: "Undergraduate",
    coverage: "Partial tuition relief",
    deadline: "Usually tied to application calendar",
    englishRequirement: "Institution-specific",
    fitSignal: "Strong grades and early filing",
    summary:
      "Canadian entrance awards are useful, but they rarely turn an unaffordable Canada plan into a cheap one on their own.",
    details: [
      "Most entrance scholarships are university-specific and often reward grades, leadership, or early application strength.",
      "These awards are especially relevant for undergraduate applicants, where even modest tuition relief can reshape the first-year total.",
      "The real decision is whether the award meaningfully changes the city-and-living-cost story, not just whether the scholarship sounds impressive.",
    ],
    watchOut:
      "Students often celebrate the scholarship headline and forget that Toronto- or Vancouver-level living costs can still dominate the budget.",
    whatToPrepare:
      "Prepare grades, activity proof, and your full university application early, because many entrance awards are automatic or deadline-sensitive.",
    officialUrl: "https://www.educanada.ca/",
    lastVerifiedAt: snapshotDate,
  },
  {
    slug: "chevening-uk",
    name: "Chevening scholarship",
    destinationSlug: "uk",
    destinationName: "United Kingdom",
    degree: "Masters",
    coverage: "High-value competitive scholarship",
    deadline: "Annual cycle",
    englishRequirement: "Check current official requirements",
    fitSignal: "Leadership story and a coherent study plan",
    summary:
      "Chevening is one of the few UK routes worth serious attention if the student has a strong leadership and career story, because it can fully transform the money equation.",
    details: [
      "Chevening is designed around fully funded eligible master's study plus access to professional and cultural networks in the UK.",
      "It is much more than a grade-only award. The profile, leadership signal, and post-study purpose usually matter heavily.",
      "For the right applicant, it makes even premium UK universities worth deeper review.",
    ],
    watchOut:
      "This is highly competitive and not a casual backup plan. If the leadership and career narrative are weak, the official site is still worth reading only after an honest profile check.",
    whatToPrepare:
      "Prepare your leadership story, university choices, references, and a clear explanation of why this UK degree fits your long-term plan.",
    officialUrl: "https://study-uk.britishcouncil.org/scholarships-funding",
    lastVerifiedAt: snapshotDate,
  },
  {
    slug: "australia-awards",
    name: "Australia Awards and university scholarships",
    destinationSlug: "australia",
    destinationName: "Australia",
    degree: "Masters",
    coverage: "Government or university funding support",
    deadline: "Scheme dependent",
    englishRequirement: "Provider-specific",
    fitSignal: "Applicants with strong fit and disciplined documentation",
    summary:
      "Australia Awards is one of the few scholarship routes that can make Australia realistic at scale, but it is selective and development-focused.",
    details: [
      "The official benefits typically include tuition, travel, health cover, establishment support, and a living-expense contribution.",
      "Australia Awards is strongest for applicants from eligible countries who can show leadership and a development-oriented reason for studying.",
      "University scholarships then matter as a second layer if the student misses the main government route.",
    ],
    watchOut:
      "This is not a casual tuition discount. It usually comes with country eligibility rules, return expectations, and a stronger public-interest profile than many students assume.",
    whatToPrepare:
      "Confirm country eligibility first, then gather your academic documents, leadership evidence, and a very clear reason for why this degree matters.",
    officialUrl: "https://www.studyaustralia.gov.au/",
    lastVerifiedAt: snapshotDate,
  },
  {
    slug: "funded-usa-research",
    name: "Funded US research routes",
    destinationSlug: "usa",
    destinationName: "USA",
    degree: "PhD",
    coverage: "Departmental funding, assistantships, or tuition support",
    deadline: "Department-specific",
    englishRequirement: "Institution-specific",
    fitSignal: "Research fit and professor/program alignment",
    summary:
      "For the US, the real scholarship story is usually funded research entry, not broad merit money. This is where PhD and serious research master's applicants should focus first.",
    details: [
      "Funding often comes through assistantships, tuition waivers, or department-backed packages tied to research fit.",
      "This route is strongest when the student already knows the field, the likely labs, and the faculty fit.",
      "A well-funded admit can make the US far more realistic than any partial merit award on a high-cost taught program.",
    ],
    watchOut:
      "If the applicant is still only university-shopping and has not narrowed the research fit, this route is not ready yet.",
    whatToPrepare:
      "Prepare a research-focused shortlist, faculty-alignment notes, statement of purpose, and proof that your background fits the program's actual work.",
    officialUrl: "https://educationusa.state.gov/",
    lastVerifiedAt: snapshotDate,
  },
  {
    slug: "gks-korea",
    name: "Korea government scholarship pathways",
    destinationSlug: "south-korea",
    destinationName: "South Korea",
    degree: "Mixed",
    coverage: "Government-backed scholarship route",
    deadline: "Official annual cycle",
    englishRequirement: "Program or scholarship specific",
    fitSignal: "Strong academic profile and disciplined preparation",
    summary:
      "GKS is one of the most important Korea routes because it can cover the major cost pillars that usually scare families away from Seoul or other Korean cities.",
    details: [
      "The Korean government frames GKS around tuition, airfare, Korean-language training, and monthly living support.",
      "There are undergraduate and graduate quotas, but the route is structured and competitive rather than casual.",
      "For a Bangladesh-based student, GKS is worth serious effort if Korea already looks like a genuine destination fit.",
    ],
    watchOut:
      "Students often see the scholarship name before they read the quota, timeline, and nomination logic. Do not go deep unless you are ready to follow the process carefully.",
    whatToPrepare:
      "Prepare transcripts, identity and nationality documents, recommendation materials, and a disciplined application timeline before the call opens.",
    officialUrl: "https://www.studyinkorea.go.kr/",
    lastVerifiedAt: snapshotDate,
  },
  {
    slug: "swedish-institute",
    name: "Swedish Institute and university scholarships",
    destinationSlug: "sweden",
    destinationName: "Sweden",
    degree: "Masters",
    coverage: "Competitive scholarship options",
    deadline: "Scheme-specific annual cycle",
    englishRequirement: "Program specific",
    fitSignal: "High-fit applicants who track deadlines closely",
    summary:
      "The Swedish Institute route is one of the few scholarship paths that can seriously change the Sweden decision for Bangladesh-based master's applicants.",
    details: [
      "The SI Scholarship for Global Professionals covers full tuition, a monthly living allowance, and a one-time travel grant.",
      "It is targeted at eligible-country applicants who can show work experience and leadership, not only grades.",
      "This means Sweden becomes much more realistic for a narrower but very relevant group of applicants.",
    ],
    watchOut:
      "Many students like Sweden but are not actually a fit for SI. If you do not have the required profile and eligible-country route, do not mistake the scholarship for a generic option.",
    whatToPrepare:
      "Check eligibility first, then prepare your work-experience proof, leadership evidence, and University Admissions timeline before diving into the official call.",
    officialUrl: "https://studyinsweden.se/",
    lastVerifiedAt: snapshotDate,
  },
  {
    slug: "mext-japan",
    name: "MEXT scholarship pathways",
    destinationSlug: "japan",
    destinationName: "Japan",
    degree: "Mixed",
    coverage: "Government scholarship support",
    deadline: "Official embassy or university calendar",
    englishRequirement: "Program dependent",
    fitSignal: "Applicants who can prepare early and follow official routes precisely",
    summary:
      "MEXT is one of the clearest Japan scholarship routes because it can cover tuition, provide a monthly allowance, and often include round-trip travel support.",
    details: [
      "The official MEXT overview shows different scholarship types for undergraduate, research, teacher training, and other routes.",
      "Tuition is exempted, and the scholarship includes monthly support and usually airfare depending on the route.",
      "This makes MEXT worth serious attention for students who already know they want Japan and can handle a structured process.",
    ],
    watchOut:
      "MEXT is not one scholarship for everyone. The application path, exam, age limit, and eligibility change by route, so you should only go deeper once your degree level is clear.",
    whatToPrepare:
      "Prepare a level-specific plan first: undergraduate, research, or other route, then gather embassy- or university-track documents accordingly.",
    officialUrl:
      "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",
    lastVerifiedAt: snapshotDate,
  },
  {
    slug: "china-gov-scholarships",
    name: "China scholarship and university funding routes",
    destinationSlug: "china",
    destinationName: "China",
    degree: "Mixed",
    coverage: "Government and university scholarship options",
    deadline: "Provider-specific",
    englishRequirement: "Program-specific",
    fitSignal: "Applicants who compare scholarship path and city cost together",
    summary:
      "China's scholarship story is broad enough to matter, but it only becomes useful when the student matches the right scholarship category to the right university and city.",
    details: [
      "Chinese scholarship routes often cover tuition and accommodation, and some also include a monthly living allowance and medical insurance.",
      "The stronger opportunity is not only the scholarship itself but the way a scholarship can make a city like Beijing, Shanghai, or Xiamen financially workable.",
      "This route is especially worth checking for students who already see China as a serious subject-and-budget match.",
    ],
    watchOut:
      "China has many funding channels and categories. Do not go deep unless you are ready to compare the provider, city, teaching language, and real living-cost trade-off together.",
    whatToPrepare:
      "Prepare a shortlist by city and program language first, then check whether the scholarship meaningfully changes the full annual budget.",
    officialUrl: "https://apply.studyinchina.edu.cn/",
    lastVerifiedAt: snapshotDate,
  },
];

export const communityPosts: CommunityPost[] = [
  {
    id: "post-germany-housing",
    slug: "germany-housing-checklist",
    type: "Accommodation Review",
    title: "What I wish I checked before choosing a German city",
    destinationSlug: "germany",
    destinationName: "Germany",
    authorHandle: "bd_masters_journey",
    createdAt: "April 11, 2026",
    moderationStatus: "approved",
    summary: "A practical note on why city-level housing planning matters more than many first-time applicants expect.",
    excerpt:
      "I assumed getting the offer was the hard part. In practice, housing and city-level cost planning changed the entire experience.",
    promotedToEvidence: true,
  },
  {
    id: "post-canada-budget",
    slug: "canada-budget-before-application",
    type: "Country Update",
    title: "Please calculate city rent before you apply widely to Canada",
    destinationSlug: "canada",
    destinationName: "Canada",
    authorHandle: "toronto_msc_26",
    createdAt: "April 8, 2026",
    moderationStatus: "approved",
    summary: "A reminder that province and city cost planning should happen before ranking-driven shortlisting.",
    excerpt:
      "My mistake was comparing institutions first and city affordability second. It should have been the other way around.",
    promotedToEvidence: true,
  },
  {
    id: "post-uk-cost",
    slug: "uk-one-year-masters-cost-reality",
    type: "Question",
    title: "Is a one-year UK masters really cheaper in practice?",
    destinationSlug: "uk",
    destinationName: "United Kingdom",
    authorHandle: "uk_masters_help",
    createdAt: "April 5, 2026",
    moderationStatus: "approved",
    summary: "Students discuss the difference between duration-based assumptions and real monthly cash pressure.",
    excerpt:
      "The shorter timeline helped, but the monthly cost pressure was much sharper than I expected before coming.",
    promotedToEvidence: false,
  },
  {
    id: "post-korea-scholarship",
    slug: "korea-scholarship-fit-first",
    type: "Scholarship Win",
    title: "Filtering Korea programs by scholarship access saved me time",
    destinationSlug: "south-korea",
    destinationName: "South Korea",
    authorHandle: "korea_admit_2026",
    createdAt: "April 3, 2026",
    moderationStatus: "approved",
    summary: "A student note on why scholarship access and language environment should be filtered early.",
    excerpt:
      "Once I grouped universities by scholarship route and program language, the shortlist became much more realistic.",
    promotedToEvidence: true,
  },
  {
    id: "post-sweden-bdt",
    slug: "sweden-bdt-cost-reality",
    type: "Country Update",
    title: "Convert Sweden costs into BDT before you fall in love with the option",
    destinationSlug: "sweden",
    destinationName: "Sweden",
    authorHandle: "stockholm_track",
    createdAt: "April 7, 2026",
    moderationStatus: "approved",
    summary: "A reminder that Sweden feels different once all costs are translated into a family budget lens.",
    excerpt:
      "My decision got clearer when I stopped reading costs in SEK and started looking at what they meant in BDT.",
    promotedToEvidence: true,
  },
  {
    id: "post-consultancy-review",
    slug: "consultancy-filtering-matters-more-than-promises",
    type: "Consultancy Experience",
    title: "A consultancy helped only after it stopped giving me generic lists",
    destinationSlug: "australia",
    destinationName: "Australia",
    authorHandle: "outcome_first_student",
    createdAt: "April 12, 2026",
    moderationStatus: "approved",
    summary: "A review focused on value of consultancy filtering instead of application volume.",
    excerpt:
      "The service only became useful when they helped narrow cities and outcomes instead of throwing every option at me.",
    promotedToEvidence: false,
  },
];

export const consultancyProfiles: ConsultancyProfile[] = [
  {
    slug: "north-gate-advisory",
    name: "North Gate Advisory",
    city: "Dhaka",
    countriesServed: ["Canada", "UK", "Australia"],
    services: ["Application review", "Document prep", "Shortlist support"],
    feeRange: "BDT 25,000 - 60,000 depending on package",
    verificationStatus: "Verified business profile",
    claimStatus: "Claimed",
    website: "https://example.com/north-gate-advisory",
    contactLabel: "Website",
    evidenceBackedNotes: [
      "Strongest when students already know their destination and need shortlist discipline.",
      "Needs more transparent city-by-city affordability guidance in public marketing.",
    ],
    moderationFlags: [],
  },
  {
    slug: "bridge-route-global",
    name: "Bridge Route Global",
    city: "Chattogram",
    countriesServed: ["Germany", "Sweden", "South Korea"],
    services: ["Document sequencing", "Visa prep", "Scholarship support"],
    feeRange: "BDT 20,000 - 50,000 depending on destination",
    verificationStatus: "Verification in review",
    claimStatus: "Claim requested",
    website: "https://example.com/bridge-route-global",
    contactLabel: "Website",
    evidenceBackedNotes: [
      "Frequently recommended for process-heavy destinations where documentation matters.",
    ],
    moderationFlags: ["Verification pending supporting documents"],
  },
  {
    slug: "atlas-student-pathways",
    name: "Atlas Student Pathways",
    city: "Dhaka",
    countriesServed: ["USA", "Canada", "Japan"],
    services: ["Profile assessment", "Application packaging", "Interview prep"],
    feeRange: "BDT 30,000 - 70,000 depending on level",
    verificationStatus: "Verified business profile",
    claimStatus: "Claimed",
    website: "https://example.com/atlas-student-pathways",
    contactLabel: "Website",
    evidenceBackedNotes: [
      "Most useful when students need honest fit-based filtering rather than very broad application volume.",
    ],
    moderationFlags: [],
  },
  {
    slug: "eastern-bridge-education",
    name: "Eastern Bridge Education",
    city: "Sylhet",
    countriesServed: ["China", "South Korea", "Australia"],
    services: ["Destination screening", "Scholarship guidance", "Visa planning"],
    feeRange: "BDT 18,000 - 45,000",
    verificationStatus: "Unverified public profile",
    claimStatus: "Unclaimed",
    website: "https://example.com/eastern-bridge-education",
    contactLabel: "Website",
    evidenceBackedNotes: [
      "Public profile created from repeat community mentions; direct verification not completed yet.",
    ],
    moderationFlags: ["Community evidence only until claimed"],
  },
];

export function getPublicConsultancyProfiles() {
  return consultancyProfiles.filter((profile) => {
    try {
      const hostname = new URL(profile.website).hostname.toLowerCase();

      return (
        hostname !== "example.com" &&
        profile.verificationStatus === "Verified business profile" &&
        profile.claimStatus === "Claimed" &&
        profile.moderationFlags.length === 0
      );
    } catch {
      return false;
    }
  });
}

export const methodSections: MethodSection[] = [
  {
    title: "How we rank sources",
    body:
      "Official government, embassy, scholarship, and university sources come first. Verified portals come second. Community evidence helps explain lived experience but never overrides official policy facts.",
  },
  {
    title: "How community evidence works",
    body:
      "Community posts go through moderation states before they are promoted into destination evidence. We look at recency, repeat patterns, and whether the post helps a student make a safer decision.",
  },
  {
    title: "How freshness is handled",
    body:
      "High-volatility content is reviewed much more often than static overviews. Deadline changes, visa updates, and scholarship notices should be checked more frequently than long-form destination explainers.",
  },
];

export const reportReasons: string[] = [
  "Incorrect official fact",
  "Stale scholarship deadline",
  "Misleading community evidence",
  "Consultancy profile issue",
  "Privacy or legal concern",
];

export function getDestinationBySlug(slug: string) {
  return destinationProfiles.find((destination) => destination.slug === slug);
}

export function getScholarshipsForDestination(destinationSlug: string) {
  return scholarshipListings.filter(
    (scholarship) => scholarship.destinationSlug === destinationSlug,
  );
}

export function getLaunchScholarshipListings() {
  const launchSlugs = new Set(getLaunchDestinationProfiles().map((destination) => destination.slug));

  return scholarshipListings.filter((scholarship) => launchSlugs.has(scholarship.destinationSlug));
}

export function getLaunchCommunityPosts() {
  const launchSlugs = new Set(getLaunchDestinationProfiles().map((destination) => destination.slug));

  return communityPosts.filter(
    (post) =>
      launchSlugs.has(post.destinationSlug) &&
      post.moderationStatus === "approved" &&
      typeof post.sourceUrl === "string" &&
      /^https:\/\//.test(post.sourceUrl),
  );
}

export function getCommunityPostBySlug(slug: string) {
  return getLaunchCommunityPosts().find((post) => post.slug === slug);
}

export function getConsultancyBySlug(slug: string) {
  return consultancyProfiles.find((consultancy) => consultancy.slug === slug);
}
